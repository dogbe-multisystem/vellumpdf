/**
 * node-forge n'expose de types que pour son entrée complète, laquelle tire
 * TLS, SSH, ed25519 et le journal — inutiles ici et lourds dans le lot. On
 * importe donc les seuls sous-modules nécessaires au PKCS#12, en réutilisant
 * les types de l'entrée principale.
 */
declare module 'node-forge/lib/forge.js' {
  import forge from 'node-forge'
  export default forge
}
declare module 'node-forge/lib/pkcs12.js' {
  const rien: unknown
  export default rien
}
declare module 'node-forge/lib/md.all.js' {
  const rien: unknown
  export default rien
}
