/**
 * Worker de l'assistant PDF local : héberge le moteur WebLLM (téléchargement
 * du modèle, inférence sur la carte graphique via WebGPU) hors du fil
 * principal, pour que l'interface reste réactive pendant le chargement et la
 * génération. La page (`AssistantPdf.tsx`) communique avec ce fichier via
 * `CreateWebWorkerMLCEngine`, qui reproduit ici le protocole de messages
 * attendu par `WebWorkerMLCEngineHandler` — aucune logique métier ici, tout
 * l'assemblage des prompts et l'analyse des réponses vivent dans
 * `src/lib/assistant.ts`, testable sans worker ni navigateur.
 */
import { WebWorkerMLCEngineHandler } from '@mlc-ai/web-llm'

let handler: WebWorkerMLCEngineHandler | undefined

self.onmessage = (msg: MessageEvent) => {
  if (!handler) {
    handler = new WebWorkerMLCEngineHandler()
  }
  handler.onmessage(msg)
}
