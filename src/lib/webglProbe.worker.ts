/**
 * Sonde WebGL exécutée dans un worker (voir HeroScene.tsx).
 *
 * Créer un contexte WebGL coûte quelques millisecondes avec un GPU, mais
 * plusieurs secondes quand le navigateur n'a qu'un rendu logiciel
 * (SwiftShader, llvmpipe, machines virtuelles, robots d'audit) : sur le fil
 * principal, c'était 2,5 s de blocage mesurées avant même d'avoir décidé de
 * ne pas afficher la scène 3D. Ici, la question « ce navigateur a-t-il un
 * vrai GPU ? » se règle hors du fil principal ; la page reste réactive
 * pendant ce temps, quelle que soit la réponse.
 *
 * Réponse : `true` si WebGL est disponible ET accéléré par le matériel.
 */
const options = { failIfMajorPerformanceCaveat: true }
let accelere = false
try {
  const canvas = new OffscreenCanvas(1, 1)
  const gl = (canvas.getContext('webgl2', options) ?? canvas.getContext('webgl', options)) as
    | WebGLRenderingContext
    | null
  if (gl) {
    // failIfMajorPerformanceCaveat refuse déjà les rendus logiciels connus du
    // navigateur ; le nom du moteur, quand il est exposé, sert de second filet.
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const moteur = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''
    accelere = !/swiftshader|llvmpipe|softpipe|software|mesa offscreen|basic render/i.test(moteur)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
} catch {
  accelere = false
}
postMessage(accelere)
