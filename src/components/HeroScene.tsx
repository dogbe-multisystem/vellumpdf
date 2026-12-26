import { useEffect, useRef } from 'react'
import type * as ThreeNS from 'three'

/**
 * Scène 3D du bandeau d'accueil.
 *
 * Remplace le décor vectoriel de HeroArt par des feuillets de vélin en volume,
 * flottant lentement en éventail devant une lumière verte profonde — même
 * composition que le SVG, en trois dimensions. HeroArt reste monté juste en
 * dessous (voir Home.tsx) : ce canvas se pose par-dessus dès que le premier
 * rendu est prêt, et sert de repli tant que Three.js n'est pas chargé, si
 * WebGL est absent, ou si l'utilisateur préfère un mouvement réduit (dans ce
 * cas ce composant ne monte rien du tout).
 *
 * Le module `three` n'est importé qu'à l'exécution (jamais au chargement du
 * bundle initial) et seulement si les deux conditions ci-dessus sont
 * remplies — ni les visiteurs « reduced motion » ni ceux sans WebGL ne
 * paient son poids.
 */

type Three = typeof ThreeNS

/**
 * WebGL disponible et, si on l'exige, accéléré par le matériel.
 *
 * Un contexte WebGL rendu par le processeur (SwiftShader dans Chrome sans GPU,
 * llvmpipe sous Linux, machines virtuelles, robots d'audit comme PageSpeed)
 * existe bel et bien, mais chaque image de cette scène lui coûte des
 * centaines de millisecondes : la boucle d'animation occupait alors le fil
 * principal en continu (31 s de blocage mesurées par PageSpeed le
 * 16.09.2026, contre 40 ms avec un GPU). Dans ce cas, HeroArt — le même
 * décor en SVG — reste seul affiché ; Three.js n'est même pas téléchargé.
 */
function webglUtilisable(exigerAcceleration: boolean): boolean {
  try {
    const canvas = document.createElement('canvas')
    const options = { failIfMajorPerformanceCaveat: exigerAcceleration }
    const gl = (canvas.getContext('webgl2', options) ?? canvas.getContext('webgl', options)) as
      | WebGLRenderingContext
      | null
    if (!gl) return false
    // La pose figée (page de capture, trois images) tolère un rendu logiciel :
    // c'est précisément ainsi que l'image de partage est produite en headless.
    if (!exigerAcceleration) return true
    // failIfMajorPerformanceCaveat refuse déjà les rendus logiciels connus du
    // navigateur ; le nom du moteur, quand il est exposé, sert de second filet.
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const moteur = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return !/swiftshader|llvmpipe|softpipe|software|mesa offscreen|basic render/i.test(moteur)
  } catch {
    return false
  }
}

/** Au-delà, la sonde elle-même est trop lente pour qu'un décor 3D ait un sens. */
const DELAI_SONDE_MS = 4000

/**
 * Même question que webglUtilisable, mais posée dans un worker
 * (src/lib/webglProbe.worker.ts) : la création d'un contexte WebGL sur une
 * machine sans GPU bloquait le fil principal 2,5 s rien que pour apprendre
 * qu'il ne fallait pas monter la scène. Sans worker ni OffscreenCanvas
 * (navigateurs anciens), on retombe sur la sonde synchrone.
 */
function sonderWebgl(exigerAcceleration: boolean): Promise<boolean> {
  if (!exigerAcceleration) return Promise.resolve(webglUtilisable(false))
  if (typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined') {
    return Promise.resolve(webglUtilisable(true))
  }
  return new Promise((resolve) => {
    let worker: Worker
    try {
      worker = new Worker(new URL('../lib/webglProbe.worker.ts', import.meta.url), {
        type: 'module',
      })
    } catch {
      resolve(webglUtilisable(true))
      return
    }
    const conclure = (accelere: boolean) => {
      window.clearTimeout(minuteur)
      worker.terminate()
      resolve(accelere)
    }
    const minuteur = window.setTimeout(() => conclure(false), DELAI_SONDE_MS)
    worker.onmessage = (event: MessageEvent<unknown>) => conclure(event.data === true)
    // Worker qui ne démarre pas (OffscreenCanvas sans WebGL, CSP…) : la sonde
    // synchrone tranche, comme sur un navigateur ancien.
    worker.onerror = () => {
      window.clearTimeout(minuteur)
      worker.terminate()
      resolve(webglUtilisable(true))
    }
  })
}

/**
 * Budget par image, en millisecondes. Au-delà, sur la durée d'observation, la
 * machine ne suit pas : on fige la pose sur la dernière image rendue (le
 * canvas reste affiché, simplement immobile) et on libère le fil principal.
 * 24 ms laisse passer un appareil qui tient 40 images/s ; un rendu logiciel
 * passé entre les mailles de webglUtilisable() dépasse 100 ms.
 */
const BUDGET_IMAGE_MS = 24
/** Images observées avant de statuer — les deux premières (compilation des shaders) sont ignorées. */
const IMAGES_OBSERVEES = 8

/** Exécute `fn` quand le navigateur est inactif, sans jamais attendre plus de `delai` ms. */
function quandInactif(fn: () => void, delai: number): () => void {
  // Safari n'a pas requestIdleCallback : un court délai en tient lieu.
  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(fn, { timeout: delai })
    return () => window.cancelIdleCallback(id)
  }
  const id = window.setTimeout(fn, Math.min(delai, 300))
  return () => window.clearTimeout(id)
}

/** Rectangle aux coins doux, centré à l'origine. */
function roundedRectShape(THREE: Three, width: number, height: number, radius: number) {
  const shape = new THREE.Shape()
  const w = width / 2
  const h = height / 2
  const r = Math.min(radius, w, h)
  shape.moveTo(-w + r, -h)
  shape.lineTo(w - r, -h)
  shape.quadraticCurveTo(w, -h, w, -h + r)
  shape.lineTo(w, h - r)
  shape.quadraticCurveTo(w, h, w - r, h)
  shape.lineTo(-w + r, h)
  shape.quadraticCurveTo(-w, h, -w, h - r)
  shape.lineTo(-w, -h + r)
  shape.quadraticCurveTo(-w, -h, -w + r, -h)
  shape.closePath()
  return shape
}

/**
 * Anneau (rectangle troué) le long du contour du feuillet, légèrement extrudé
 * plutôt que plat : ce relief donne au filet doré des facettes qui accrochent
 * la lumière (une simple face plane ne renvoie qu'un reflet uniforme, terne).
 */
function frameGeometry(
  THREE: Three,
  width: number,
  height: number,
  radius: number,
  thickness: number,
  depth: number,
) {
  const outer = roundedRectShape(THREE, width, height, radius)
  const inner = roundedRectShape(
    THREE,
    width - thickness * 2,
    height - thickness * 2,
    Math.max(radius - thickness, 0.001),
  )
  outer.holes.push(inner)
  const geometry = new THREE.ExtrudeGeometry(outer, {
    depth,
    bevelEnabled: true,
    bevelThickness: depth * 0.4,
    bevelSize: depth * 0.4,
    bevelSegments: 2,
    curveSegments: 8,
  })
  geometry.translate(0, 0, -depth / 2)
  return geometry
}

/** Halo radial vert profond, en repli de fond (moins cher qu'un plan éclairé). */
function haloTexture(THREE: Three) {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  const gradient = ctx.createRadialGradient(
    size * 0.72,
    size * 0.36,
    0,
    size * 0.72,
    size * 0.36,
    size * 0.78,
  )
  gradient.addColorStop(0, '#41684e')
  gradient.addColorStop(0.5, '#1c3526')
  gradient.addColorStop(1, '#0a1c13')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

interface SheetConfig {
  x: number
  y: number
  z: number
  rotZ: number
  rotY: number
  scale: number
  dim: boolean
  front?: boolean
}

/**
 * Éventail des feuillets, du plus lointain au plus proche — même logique que
 * HeroArt, ouvert un peu plus largement (rotations et écart en x accrus) pour
 * que la pile lise mieux en volume. Seuls les deux feuillets les plus
 * lointains restent « dim » (légèrement grisés, jamais assombris) — les
 * suivants gardent la teinte crème pleine pour rester lisibles.
 */
const SHEETS: SheetConfig[] = [
  { x: -0.88, y: 0.4, z: -1.5, rotZ: -0.33, rotY: -0.21, scale: 0.74, dim: true },
  { x: -0.57, y: 0.26, z: -1.05, rotZ: -0.21, rotY: -0.15, scale: 0.82, dim: true },
  { x: -0.29, y: 0.13, z: -0.62, rotZ: -0.11, rotY: -0.09, scale: 0.89, dim: false },
  { x: -0.04, y: 0.02, z: -0.22, rotZ: -0.04, rotY: -0.04, scale: 0.95, dim: false },
  { x: 0.2, y: -0.07, z: 0.22, rotZ: 0.025, rotY: 0.02, scale: 1.0, dim: false },
  { x: 0.4, y: -0.14, z: 0.62, rotZ: 0.06, rotY: 0.05, scale: 1.05, dim: false, front: true },
]

const SHEET_WIDTH = 1.62
const SHEET_HEIGHT = 2.18
const SHEET_RADIUS = 0.1
const SHEET_THICKNESS = 0.045
/** Filet doré : plus épais (0.045 au lieu de 0.03) et en léger relief. */
const FRAME_THICKNESS = 0.045
const FRAME_DEPTH = SHEET_WIDTH * 0.006
/**
 * Agrandissement global de la pile : sans lui le feuillet avant ne couvre
 * qu'environ 40 % de la hauteur de la carte OG (1200×630). Ce facteur porte
 * sa hauteur projetée à ~55 %, conformément au SVG d'origine où le feuillet
 * domine largement le cadrage.
 */
const FAN_SCALE = 1.4

/** Durée du fondu d'apparition du canvas par-dessus le décor vectoriel. */
const FONDU_MS = 550

function mountScene(
  THREE: Three,
  container: HTMLElement,
  fallbackSize: [number, number] = [1280, 640],
  staticPose = false,
): () => void {
  // preserveDrawingBuffer : sans lui, un outil de capture externe (Chrome
  // headless --screenshot, qui grappille le compositeur à son propre rythme,
  // pas au moment précis du rendu) peut obtenir un tampon vidé — le canvas
  // paraît alors transparent et laisse voir HeroArt en dessous, y compris
  // quand la scène 3D s'est bien montée et a bien dessiné une image.
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.outputColorSpace = THREE.SRGBColorSpace
  // Pas de tone mapping : sur cette scène, ACES/Reinhard écrasent le crème
  // clair vers un gris-vert terne. Le rendu linéaire (défaut de Three)
  // conserve la couleur crème du matériau telle qu'autorisée.
  renderer.toneMapping = THREE.NoToneMapping

  const canvas = renderer.domElement
  canvas.style.position = 'absolute'
  canvas.style.inset = '0'
  canvas.style.width = '100%'
  canvas.style.height = '100%'
  // Fondu d'apparition : le canvas est opaque et se pose sur HeroArt, donc un
  // passage sec de 0 à 1 se voit comme un changement de décor — c'est le
  // « l'ancien héros apparaît brièvement » signalé le 11.09.2026. Une
  // transition courte transforme ce saut en fondu enchaîné entre deux
  // compositions qui sont déjà les mêmes.
  //
  // Piège à ne pas réapprendre : sur un onglet en arrière-plan (ou un
  // navigateur headless sans focus réel), les transitions CSS restent gelées
  // à leur valeur de départ, ce qui laissait autrefois le canvas invisible en
  // permanence. Deux protections plutôt qu'une renonciation au fondu — la
  // pose figée de la page de capture n'en reçoit aucune, et un minuteur
  // (les minuteurs, eux, continuent de s'exécuter) retire la transition une
  // fois le fondu écoulé, ce qui force l'état final quoi qu'il arrive.
  canvas.style.opacity = '0'
  if (!staticPose) canvas.style.transition = `opacity ${FONDU_MS}ms ease-out`
  container.appendChild(canvas)

  const scene = new THREE.Scene()
  scene.background = haloTexture(THREE)
  // Le brouillard ne doit qu'estomper l'arrière-plan lointain, jamais les
  // feuillets eux-mêmes. Avec FAN_SCALE=1.4 ils vivent entre z≈-2.1 et
  // z≈0.87, donc à 8.1-11.1 unités de la caméra : le début du brouillard est
  // repoussé au-delà de ce nouvel intervalle.
  scene.fog = new THREE.Fog(0x0d241a, 12, 20)

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 30)
  camera.position.set(0, 0.15, 9)
  camera.lookAt(0, 0, 0)

  // Éclairage : chaude en haut à droite, froide faible en repoussoir, or en
  // contre-jour pour détacher les bords — cf. consigne « key / fill / rim ».
  // L'ambiante verte est réduite au minimum (juste de quoi garder du détail
  // dans les creux) : à intensité forte elle teintait tout le papier en kaki.
  const ambient = new THREE.AmbientLight(0xfff8ea, 0.35)
  const hemi = new THREE.HemisphereLight(0xfffaf0, 0x1b3326, 1.25)
  const key = new THREE.DirectionalLight(0xfff6e4, 2.4)
  key.position.set(4.2, 5, 5.5)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.camera.near = 1
  key.shadow.camera.far = 14
  key.shadow.camera.left = -3.5
  key.shadow.camera.right = 3.5
  key.shadow.camera.top = 3.5
  key.shadow.camera.bottom = -3.5
  key.shadow.bias = -0.0025
  key.shadow.radius = 3
  const fill = new THREE.DirectionalLight(0x9db8c9, 0.25)
  fill.position.set(-5, 1.5, 3)
  const rim = new THREE.DirectionalLight(0xd9bc82, 1.0)
  rim.position.set(-2.6, 1.2, -6)
  scene.add(ambient, hemi, key, fill, rim)

  // Sol invisible : ne fait que recevoir l'ombre portée entre les feuillets.
  const shadowCatcher = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 9),
    new THREE.ShadowMaterial({ opacity: 0.35 }),
  )
  shadowCatcher.position.z = -2.2
  shadowCatcher.receiveShadow = true
  scene.add(shadowCatcher)

  const fan = new THREE.Group()
  fan.position.x = 1.7
  fan.scale.setScalar(FAN_SCALE)
  scene.add(fan)

  const bevelThickness = 0.008
  const vellumGeometry = new THREE.ExtrudeGeometry(
    roundedRectShape(THREE, SHEET_WIDTH, SHEET_HEIGHT, SHEET_RADIUS),
    { depth: SHEET_THICKNESS, bevelEnabled: true, bevelThickness, bevelSize: 0.008, bevelSegments: 2, curveSegments: 10 },
  )
  vellumGeometry.translate(0, 0, -SHEET_THICKNESS / 2)
  // Face avant réelle, bombé du biseau compris — le filet doré et les
  // lignes de texte se posent juste devant, jamais dessous.
  const frontZ = SHEET_THICKNESS / 2 + bevelThickness

  const frameGeom = frameGeometry(
    THREE,
    SHEET_WIDTH,
    SHEET_HEIGHT,
    SHEET_RADIUS,
    FRAME_THICKNESS,
    FRAME_DEPTH,
  )

  const barGeometryWide = new THREE.PlaneGeometry(0.86, 0.05)
  const barGeometryTitle = new THREE.PlaneGeometry(0.6, 0.075)
  const inkMaterial = new THREE.MeshBasicMaterial({
    color: 0x0d241a,
    transparent: true,
    opacity: 0.24,
  })
  const inkMaterialTitle = new THREE.MeshBasicMaterial({
    color: 0x0d241a,
    transparent: true,
    opacity: 0.75,
  })

  interface Sheet {
    group: ThreeNS.Group
    baseY: number
    baseRotZ: number
    phase: number
    speed: number
  }

  const sheets: Sheet[] = SHEETS.map((cfg, i) => {
    const group = new THREE.Group()
    group.position.set(cfg.x, cfg.y, cfg.z)
    group.rotation.set(0, cfg.rotY, cfg.rotZ)
    group.scale.setScalar(cfg.scale)

    // Crème réel, jamais plus sombre que #d9d0bb même sur les feuillets
    // lointains (« dim ») — l'ancien kaki venait d'un ton de base trop grisé
    // combiné à une ambiante verte trop forte, corrigée plus haut.
    const creme = cfg.dim ? 0xe3dcc9 : 0xfbf7ee
    const vellumMaterial = new THREE.MeshPhysicalMaterial({
      color: creme,
      roughness: 0.55,
      metalness: 0,
      sheen: 0.4,
      sheenRoughness: 0.55,
      sheenColor: new THREE.Color(0xfff3df),
      clearcoat: 0.15,
      clearcoatRoughness: 0.25,
      // Légère émissivité crème : évite que la lumière verte de la scène
      // n'assombrisse le papier vers le kaki, sans le rendre auto-lumineux.
      emissive: new THREE.Color(0x4a4232),
      emissiveIntensity: cfg.dim ? 0.34 : 0.48,
    })
    const sheetMesh = new THREE.Mesh(vellumGeometry, vellumMaterial)
    sheetMesh.castShadow = true
    sheetMesh.receiveShadow = true
    group.add(sheetMesh)

    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4b25c,
      emissive: 0x6b5520,
      emissiveIntensity: cfg.dim ? 0.28 : 0.4,
      roughness: 0.3,
      metalness: 0.9,
      side: THREE.DoubleSide,
    })
    const frameMesh = new THREE.Mesh(frameGeom, goldMaterial)
    frameMesh.position.z = frontZ
    group.add(frameMesh)

    // Lignes de « texte » suggérées, uniquement sur le feuillet du dessus.
    if (cfg.front) {
      const title = new THREE.Mesh(barGeometryTitle, inkMaterialTitle)
      title.position.set(-0.34, 0.68, frontZ + 0.004)
      group.add(title)

      const lineOffsets = [0.46, 0.32, 0.18, 0.02]
      lineOffsets.forEach((y, idx) => {
        const bar = new THREE.Mesh(barGeometryWide, inkMaterial)
        const width = idx % 2 === 0 ? 0.86 : 0.68
        bar.scale.x = width / 0.86
        bar.position.set(-0.34 + (width - 0.86) / 2, y, frontZ + 0.004)
        group.add(bar)
      })
    }

    fan.add(group)
    return {
      group,
      baseY: cfg.y,
      baseRotZ: cfg.rotZ,
      phase: i * 1.3,
      speed: 0.55 + i * 0.07,
    }
  })

  // Repli si le conteneur n'a pas encore de taille mesurable (mesuré à 0 par
  // certains moteurs de capture headless alors que le rendu réel, lui, a une
  // taille correcte) : la fenêtre, puis une taille de bandeau plausible —
  // jamais un canvas 1×1 qui rendrait la scène invisible. ResizeObserver
  // corrige ensuite dès qu'une vraie mesure est disponible.
  function measure(): [number, number] {
    const w = container.clientWidth
    const h = container.clientHeight
    if (w > 4 && h > 4) return [w, h]
    if (window.innerWidth > 4 && window.innerHeight > 4) {
      return [window.innerWidth, Math.max(window.innerHeight * 0.7, 480)]
    }
    return fallbackSize
  }

  // Position horizontale de la pile. Exprimée en unités de la scène, elle
  // tombait toujours au même nombre de pixels du centre de l'écran, quelle
  // que soit la largeur du texte : sur un écran large mais peu haut (portable
  // 1536 × 810), les feuillets passaient derrière la phrase de marque et le
  // paragraphe (signalé le 26.10.2026). On mesure donc la colonne de texte et
  // on pousse la pile à sa droite, avec une marge ; jamais plus à gauche que
  // la position d'origine.
  const POSITION_X_MIN = 1.7
  const MARGE_TEXTE_PX = 32
  let positionX = POSITION_X_MIN
  // Bord gauche de la pile par rapport à son centre, en unités de la scène,
  // mesuré sur le plan z = 0 : les feuillets du fond, plus éloignés, se
  // projettent plus près du centre, l'estimation est donc prudente.
  fan.updateMatrixWorld(true)
  const bordGauche = new THREE.Box3().setFromObject(fan).min.x - fan.position.x
  const texte = staticPose
    ? null
    : container.closest('section')?.querySelector<HTMLElement>('[data-hero-texte]') ?? null

  /** Bord du texte le plus proche des feuillets, en pixels depuis le bord du canvas côté texte. */
  function finDuTexte(): number | null {
    if (!texte) return null
    const cadre = container.getBoundingClientRect()
    const rtl = document.documentElement.dir === 'rtl'
    let fin = 0
    // Étendue réelle des glyphes (un paragraphe occupe toute la colonne, son
    // texte non) : une plage par enfant de la colonne.
    for (const enfant of Array.from(texte.children)) {
      const plage = document.createRange()
      plage.selectNodeContents(enfant)
      const r = plage.getBoundingClientRect()
      if (r.width === 0) continue
      // En arabe, le décor est retourné en miroir (index.css) : le texte, à
      // droite de l'écran, est alors à gauche dans le repère du canvas.
      fin = Math.max(fin, rtl ? cadre.right - r.left : r.right - cadre.left)
    }
    return fin || null
  }

  function resize() {
    const [width, height] = measure()
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    const fin = finDuTexte()
    if (fin === null) {
      positionX = POSITION_X_MIN
      return
    }
    // Pixels par unité de la scène sur le plan z = 0, à la distance de la caméra.
    const pxParUnite = height / (2 * Math.tan(((camera.fov / 2) * Math.PI) / 180) * camera.position.z)
    const voulu = (fin + MARGE_TEXTE_PX - width / 2) / pxParUnite - bordGauche
    // Écran trop étroit pour tout loger : le feuillet avant reste visible
    // pour l'essentiel (son bord droit peut sortir du cadre), quitte à frôler
    // le texte.
    const maximum = width / 2 / pxParUnite - 1
    positionX = Math.max(POSITION_X_MIN, Math.min(voulu, maximum))
  }
  resize()

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(container)
  // Le texte change de largeur sans que le canvas bouge (chargement des
  // polices, changement de langue) : on le surveille aussi.
  if (texte) resizeObserver.observe(texte)

  // Parallaxe souris discrète, amortie.
  const pointer = { x: 0, y: 0 }
  const pointerTarget = { x: 0, y: 0 }
  function onPointerMove(event: PointerEvent) {
    const rect = container.getBoundingClientRect()
    pointerTarget.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    pointerTarget.y = ((event.clientY - rect.top) / rect.height) * 2 - 1
  }
  window.addEventListener('pointermove', onPointerMove, { passive: true })

  let running = false
  let rafId = 0
  let ready = false
  const clockStart = performance.now()

  let frameCount = 0
  // Coût cumulé des images observées (hors deux premières) : si la moyenne
  // dépasse le budget, la scène se fige — voir BUDGET_IMAGE_MS.
  let coutObserve = 0
  let fige = false
  function frame() {
    frameCount += 1
    // Pose figée (page de capture) : trois rendus suffisent, puis on arrête la
    // boucle pour que la capture headless (temps virtuel) puisse se terminer.
    if (!fige && (!staticPose || frameCount < 3)) rafId = requestAnimationFrame(frame)
    const t = staticPose ? 0 : (performance.now() - clockStart) / 1000
    const debut = performance.now()

    pointer.x += (pointerTarget.x - pointer.x) * 0.04
    pointer.y += (pointerTarget.y - pointer.y) * 0.04

    for (const sheet of sheets) {
      sheet.group.position.y = sheet.baseY + Math.sin(t * sheet.speed + sheet.phase) * 0.045
      sheet.group.rotation.z =
        sheet.baseRotZ + Math.sin(t * sheet.speed * 0.6 + sheet.phase) * 0.014
    }

    fan.rotation.y = Math.sin(t * 0.055) * 0.05 + pointer.x * 0.045
    fan.rotation.x = pointer.y * -0.02
    fan.position.x = positionX + pointer.x * 0.08

    renderer.render(scene, camera)

    if (!staticPose && !fige && frameCount > 2 && frameCount <= IMAGES_OBSERVEES + 2) {
      coutObserve += performance.now() - debut
      if (frameCount === IMAGES_OBSERVEES + 2 && coutObserve / IMAGES_OBSERVEES > BUDGET_IMAGE_MS) {
        fige = true
        cancelAnimationFrame(rafId)
      }
    }

    if (!ready) {
      ready = true
      // Synchrone, jamais via requestAnimationFrame : un onglet en arrière-
      // plan (ou un navigateur headless sans focus réel) peut suspendre le
      // rAF indéfiniment, ce qui laissait le canvas bloqué à opacité 0 et
      // HeroArt visible en permanence en dessous.
      canvas.style.opacity = '1'
      if (!staticPose) {
        // Filet de sécurité : si la transition n'a pas couru (onglet gelé),
        // la retirer fige le canvas à sa valeur finale au lieu de le laisser
        // transparent.
        window.setTimeout(() => {
          canvas.style.transition = 'none'
          canvas.style.opacity = '1'
        }, FONDU_MS + 250)
      }
    }
  }

  function start() {
    if (running || fige) return
    running = true
    frame()
  }
  function stop() {
    running = false
    cancelAnimationFrame(rafId)
  }

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries.some((entry) => entry.isIntersecting)
      if (visible && !document.hidden) start()
      else stop()
    },
    { threshold: 0.05 },
  )
  intersectionObserver.observe(container)

  function onVisibilityChange() {
    if (document.hidden) stop()
    else start()
  }
  document.addEventListener('visibilitychange', onVisibilityChange)

  start()

  return () => {
    stop()
    resizeObserver.disconnect()
    intersectionObserver.disconnect()
    window.removeEventListener('pointermove', onPointerMove)
    document.removeEventListener('visibilitychange', onVisibilityChange)

    scene.traverse((object) => {
      const mesh = object as ThreeNS.Mesh
      if ((mesh as ThreeNS.Mesh).isMesh) {
        mesh.geometry?.dispose()
        const material = mesh.material
        if (Array.isArray(material)) material.forEach((m) => m.dispose())
        else material?.dispose()
      }
    })
    vellumGeometry.dispose()
    frameGeom.dispose()
    barGeometryWide.dispose()
    barGeometryTitle.dispose()
    inkMaterial.dispose()
    inkMaterialTitle.dispose()
    ;(scene.background as ThreeNS.Texture | null)?.dispose?.()
    renderer.dispose()
    if (canvas.parentElement === container) container.removeChild(canvas)
  }
}

interface HeroSceneProps {
  /**
   * Taille de repli si le conteneur n'a pas encore de taille mesurable ET
   * que `window.innerWidth` non plus (voir `measure()` dans mountScene).
   * La page de capture /og-3d passe ses 1200×630 exacts pour garantir le
   * bon cadrage même dans ce cas limite ; le bandeau d'accueil garde le
   * repli générique.
   */
  fallbackSize?: [number, number]
  /** Pose figée sans animation (page de capture de l'image de partage). */
  staticPose?: boolean
}

export default function HeroScene({ fallbackSize, staticPose }: HeroSceneProps = {}) {
  // Capture de vérification : ?static=1 fige la pose sur n'importe quelle page.
  const forceStatic =
    staticPose || (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('static'))
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    let cancelled = false
    let cleanup: (() => void) | undefined

    const monter = () => {
      if (cancelled) return
      sonderWebgl(!forceStatic).then((accelere) => {
        if (cancelled || !accelere) return
        return import('three').then((THREE) => {
          if (cancelled) return
          try {
            cleanup = mountScene(THREE, container, fallbackSize, forceStatic)
          } catch (err) {
            // Un échec de montage (pilote WebGL capricieux, contexte perdu tôt,
            // etc.) ne doit jamais faire planter la page : HeroArt reste seul
            // visible, exactement comme pour un navigateur sans WebGL.
            console.error('[HeroScene] montage impossible, repli sur HeroArt', err)
          }
        })
      })
    }

    // Le décor 3D est un agrément : il attend que la page soit interactive
    // (texte, boutons, polices) et que le navigateur soit inactif avant de
    // télécharger Three.js. Sur la page de capture, la pose figée se monte
    // tout de suite — le temps virtuel du navigateur headless n'a pas
    // d'inactivité à offrir.
    let annuler: () => void = () => undefined
    if (forceStatic) monter()
    else annuler = quandInactif(monter, 1500)

    return () => {
      cancelled = true
      annuler()
      cleanup?.()
    }
    // fallbackSize n'est lu qu'au montage (scène lourde à ne jamais
    // reconstruire) : Home.tsx ne le passe pas (repli générique constant),
    // Og3d.tsx passe un littéral [1200, 630] stable en pratique.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
