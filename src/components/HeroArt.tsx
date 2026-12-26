/**
 * Décor du bandeau d'accueil.
 *
 * Composition vectorielle originale : des feuillets de vélin en perspective,
 * cerclés d'un filet doré, posés sur une lumière profonde. Dessinée plutôt que
 * photographiée — le rendu reste net à toute résolution, pèse quelques kilo-
 * octets, et n'engage aucun droit d'auteur tiers.
 */
export function HeroArt() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        {/* Halo de lumière derrière les feuillets */}
        <radialGradient id="halo" cx="72%" cy="38%" r="52%">
          <stop offset="0%" stopColor="#2c4936" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#14291d" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0d241a" stopOpacity="0" />
        </radialGradient>

        {/* Papier : crème très légèrement dégradé */}
        <linearGradient id="vellum" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#fbf8f1" />
          <stop offset="100%" stopColor="#e9e0cd" />
        </linearGradient>
        <linearGradient id="vellumDim" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#efe7d6" />
          <stop offset="100%" stopColor="#d6cbb2" />
        </linearGradient>

        {/* Filet doré */}
        <linearGradient id="or" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d9bc82" />
          <stop offset="50%" stopColor="#c2a05c" />
          <stop offset="100%" stopColor="#96753d" />
        </linearGradient>

        {/* Ombre portée douce */}
        <filter id="ombre" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow
            dx="0"
            dy="18"
            stdDeviation="26"
            floodColor="#04120c"
            floodOpacity="0.55"
          />
        </filter>

        {/* Grain discret, pour éviter l'aplat numérique. Tuile PNG de 40 px
            répétée plutôt qu'un filtre feTurbulence : le bruit fractal était
            recalculé sur toute la surface du bandeau à chaque repeint, ce qui
            coûtait plusieurs secondes de fil principal aux machines sans
            accélération graphique (audit PageSpeed du 16.09.2026). */}
        <pattern id="grain" patternUnits="userSpaceOnUse" width="40" height="40">
          <image href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAAAAACpleexAAAE00lEQVR42g2RhZWFMAAEUyySoAGCOwR3hw/F3k0D+2YHOHI48PAuBb/hqcahOIIGqmL+rkW97xu+bkJe56ofkKxILsXaru5JFZq6x75QLbDmOy2fyvhw0ib1beNUwXwYqLaL/HPXxGqhSCNld+U84ka4V/X53Y47e23egCuFDzKzeYT8OttDPd2JtQTf6LGpp3RizmuHJW1GCMI3R0oSVuYn3fFbmUvkTV+gy0iV9VFn8qdRicXIESj9rnak+Ue7Ydr49D3e6arCf4SsD3kMtUQR3ZYXAFPL/8YdC1+tC+SeeK2fieIvT7PMRrKwuRvJnlkpAKsVvjyX7F7Yw4vmHyl8xTv0sjyo2+vdde4/fBl3CLZLx0XurSx7mhnBc+sl1+r5SBf0DLta1nUPkw3eBQb0jGJwLjvOPjU+exdda5iGG1oVRWLlJr0GubvbDIyeXFUSy1zrIBSbFL/4fjWWaBY19sYhZfRI/OalI2juIro/KpVyQdk3OdSWOS5ZlbNuFSvemYqiys5D+EDFG9jkDoEmFbvDxOloS/FsJrS8MmrMxfeRCj+JBCIxTBw4GjHURvsUD3kZRl8mn5TqmxB+uTI+urLEFIRuhD0HrT7rVmmysIFbdBaF4ql/AiL/W6q5/zf7gekmoVzSOp8dZPLXrMbQZHt0EdT+dEheMWXcKjI7IHHFYogK4VVs93axa1ZCJ9X0LpZwDLvSCtPMSIQR3EM85uXzhdSeNd3Fz7esvRR6/CMxsN8+Eis8Gp8AvHS0WmO2uFRVzIQhvls5BvfZmqcyboAykw7YoAcDELmRHDZcyNp2r6Om+O3yuJxfG+zOmsvW2g0ydz8LoH28zheVip3Wz32x99RcyzQPOmI5qfeF4Ekqvmd7UE5GTpj0ghst0VjAbcvIBX/EWHdN34Y0/wUwm6wDcF0/YNjKLhm22e5qicn43JyEWZtyaymsNE0PscI2QBlrpfCmiRloGmyQvBXEl9q7p+YnLr6ef3nIKkwOpiS0VznyAkd8XMbZ3ScU8cJsFvFhGLwN9OPd/PEmEPhntHrZMGPq4MM/44+99j78qkpbEb9GSbdLw2vlgK8kJYtcyybbNpBwMOysGkNRGRSo0Suv9MTdk1iqADaQ6lbIMXxy1fhjtzcKoq3QAtPd/61qX5po0Z8v+GnINIJwSGL7d7+sxMXLfmVNzsDwLn5pYpyCLsvFBIR7nYffnqLq4JhT0mtuWGypJ0Ufz7soQLtocED0E7QMU9qp6QzPZ2SFURlstAw2z+L8m4YIEX2M/z/iZuAukT+FmLms7UehlmP7uLGe6mT/LKHLO1XPo5FvZRDyGtvKEb/wapgsn7OKSHGxOhRbytnjGjy+mygCg4CJvOgTq10LvOO27ytG/JJhv0yw428Z20fG1R8hFwAuhRdP8AZb1zfdjiPbMjumzax7e/WQvXUhW9IjOAGJ71zKVeba7Hs+5NZwXif1z7NFFIe7YkRw4LKqdIASfwIkHdKEKF8SVZeitJuMrfwd4y4ej2WZtemTjQCcGKphyNbXYAeGxKCFPlzCkHICk323/iQ+91m6yAPc3g2GPn3VpCXHMTJC3y6dp3G+K3Ma4dp10G7mdkA0+WpnQ4078yqDkXCGYyX3JRqUcDYja7Qj3t7qz/sD0TkYgSZN/YwAAAAASUVORK5CYII=" width="40" height="40" />
        </pattern>
      </defs>

      <rect width="1440" height="720" fill="#0d241a" />
      <rect width="1440" height="720" fill="url(#halo)" />

      {/* Feuillets, du plus lointain au plus proche */}
      <g filter="url(#ombre)">
        <g transform="translate(1006 108) rotate(-13) skewY(6)" opacity="0.5">
          <rect width="262" height="356" rx="8" fill="url(#vellumDim)" />
          <rect
            x="1"
            y="1"
            width="260"
            height="354"
            rx="7"
            fill="none"
            stroke="url(#or)"
            strokeOpacity="0.5"
          />
        </g>

        <g transform="translate(922 156) rotate(-6) skewY(3)" opacity="0.78">
          <rect width="278" height="378" rx="8" fill="url(#vellumDim)" />
          <rect
            x="1"
            y="1"
            width="276"
            height="376"
            rx="7"
            fill="none"
            stroke="url(#or)"
            strokeOpacity="0.6"
          />
          <g fill="#0d241a" opacity="0.1">
            <rect x="30" y="52" width="150" height="9" rx="4" />
            <rect x="30" y="82" width="216" height="6" rx="3" />
            <rect x="30" y="100" width="200" height="6" rx="3" />
          </g>
        </g>

        {/* Feuillet principal, net et lisible */}
        <g transform="translate(838 196) rotate(2)">
          <rect width="300" height="404" rx="10" fill="url(#vellum)" />
          <rect
            x="1"
            y="1"
            width="298"
            height="402"
            rx="9"
            fill="none"
            stroke="url(#or)"
            strokeWidth="1.5"
          />
          {/* Coin corné, clin d'œil au document */}
          <path d="M300 0 L300 46 L254 0 Z" fill="#0d241a" opacity="0.07" />

          {/* Lignes de texte suggérées */}
          <g fill="#0d241a">
            <rect x="34" y="58" width="150" height="12" rx="6" opacity="0.82" />
            <rect x="34" y="96" width="232" height="7" rx="3.5" opacity="0.24" />
            <rect x="34" y="115" width="214" height="7" rx="3.5" opacity="0.24" />
            <rect x="34" y="134" width="228" height="7" rx="3.5" opacity="0.24" />
            <rect x="34" y="153" width="176" height="7" rx="3.5" opacity="0.24" />
          </g>

          {/* Bande caviardée — la signature du produit */}
          <rect x="34" y="186" width="150" height="17" rx="3" fill="#0d241a" />
          <rect
            x="34"
            y="186"
            width="150"
            height="17"
            rx="3"
            fill="none"
            stroke="#b91c1c"
            strokeOpacity="0.55"
          />

          <g fill="#0d241a">
            <rect x="34" y="220" width="222" height="7" rx="3.5" opacity="0.24" />
            <rect x="34" y="239" width="196" height="7" rx="3.5" opacity="0.24" />
          </g>

          {/* Sceau doré */}
          <circle cx="240" cy="332" r="30" fill="url(#or)" opacity="0.22" />
          <circle
            cx="240"
            cy="332"
            r="30"
            fill="none"
            stroke="url(#or)"
            strokeWidth="1.5"
          />
          <path
            d="M226 332 l9 10 l19 -21"
            fill="none"
            stroke="#96753d"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Trait de signature manuscrite */}
          <path
            d="M40 356 c22 -18 40 12 58 -4 c14 -12 26 10 44 2"
            fill="none"
            stroke="#1c3526"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.55"
          />
        </g>
      </g>

      {/* Voile pour préserver la lisibilité du texte à gauche */}
      <rect
        width="1440"
        height="720"
        fill="url(#voile)"
        style={{ mixBlendMode: 'normal' }}
      />
      <defs>
        <linearGradient id="voile" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0d241a" stopOpacity="0.97" />
          <stop offset="42%" stopColor="#0d241a" stopOpacity="0.82" />
          <stop offset="70%" stopColor="#0d241a" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#0d241a" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      <rect
        width="1440"
        height="720"
        fill="url(#grain)"
        opacity="0.045"
        style={{ mixBlendMode: 'overlay' }}
      />
    </svg>
  )
}
