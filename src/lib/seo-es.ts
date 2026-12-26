/**
 * Métadonnées des pages en espagnol (title, description, h1, resume), même
 * ordre et mêmes chemins canoniques français que les blocs de seo.ts. Tenu à
 * part pour que seo.ts ne dépasse pas une taille lisible.
 */
import type { PageSeoDraft } from './seo.ts'

export const pagesSeoEsDraft: PageSeoDraft[] = [
  {
    path: '/mentions-legales',
    title: 'Aviso legal de VellumPDF — editor, alojamiento, derecho',
    description:
      'Quién edita VellumPDF, dónde está alojado el sitio, qué ocurre con sus documentos y qué derecho se aplica. Editor establecido en Carouge, cantón de Ginebra.',
    h1: 'Aviso legal',
    resume:
      'VellumPDF está editado por DOGBE MULTISYSTEM, empresa individual establecida en Carouge, cantón de Ginebra. Esta página indica la identidad completa del editor, su dirección postal, su dirección de contacto, el proveedor de alojamiento del sitio y el derecho aplicable. Los documentos tratados con VellumPDF no se transmiten ni se almacenan: solo se alojan los archivos del propio sitio.',
  },
  {
    path: '/conditions',
    title: 'Condiciones generales de VellumPDF — licencia Cabinet, Suiza',
    description:
      'Qué incluye la licencia anual VellumPDF Cabinet, cómo se renueva y se rescinde, qué garantiza el editor. Derecho suizo, fuero en Ginebra.',
    h1: 'Condiciones generales',
    resume:
      'Las condiciones generales de vellumpdf.ch regulan el uso gratuito de las herramientas PDF y la licencia anual VellumPDF Cabinet: contenido de la licencia, precio en francos suizos cobrado mediante Stripe, renovación anual con posibilidad de rescisión en cualquier momento antes del vencimiento y sin gastos, entrega por vía electrónica, limitación de responsabilidad al importe de la licencia y fuero en Ginebra. El editor es DOGBE MULTISYSTEM, empresa individual establecida en Carouge.',
  },
  {
    path: '',
    title: 'VellumPDF — PDF gratis, 100 % privado',
    description:
      'Herramientas PDF gratuitas e ilimitadas en su navegador: unir, censurar, firmar, OCR. Sus documentos nunca salen de su dispositivo.',
    h1: 'Herramientas PDF gratis',
    resume:
      'VellumPDF es un conjunto de herramientas PDF cuyo procesamiento se realiza íntegramente en el navegador del usuario. Unir, dividir, convertir, reconocer texto, censurar, firmar, cifrar y modificar el texto existente se ejecutan localmente: ningún archivo se transmite, se guarda ni es consultado por un servidor. Las herramientas son gratuitas, sin límite de tamaño y sin necesidad de crear una cuenta.',
  },
  {
    path: '/outils',
    title: 'Herramientas PDF gratuitas y locales — VellumPDF',
    description:
      'Organice, convierta, edite, proteja y optimice sus PDF. Cada herramienta funciona en su navegador: sin subir archivos, sin espera, sin cuenta.',
    h1: 'Todas las herramientas, cero concesiones.',
    resume:
      'El conjunto cubre la organización de páginas, la conversión, la edición, la protección y la optimización de documentos PDF. Cada herramienta se ejecuta localmente en el navegador, sin subir archivos ni registrarse.',
  },
  {
    path: '/tarifs',
    title: 'Precios: gratis para todos, licencia opcional — VellumPDF',
    description:
      'Las herramientas son gratuitas e ilimitadas. VellumPDF Cabinet añade el certificado de tratamiento local, la instalación en red interna y soporte por escrito.',
    h1: 'Gratis para usted. De pago para quien deba demostrarlo.',
    resume:
      'Todas las herramientas de VellumPDF son gratuitas, sin cuota y sin cuenta, porque el procesamiento se realiza en el dispositivo del usuario y no genera ningún coste de servidor. La oferta de pago, destinada a organizaciones sujetas al secreto profesional, ofrece un certificado escrito de tratamiento local para el registro de actividades de tratamiento (LPD/RGPD), una versión instalable en la red interna, la identidad visual del cliente y soporte por escrito.',
  },
  {
    path: '/confidentialite',
    title: 'Privacidad: sus archivos no salen de su dispositivo — VellumPDF',
    description:
      'VellumPDF procesa los PDF en su navegador. Sin subir archivos, sin servidor, sin conservación. Verificable en diez segundos en la pestaña Red.',
    h1: 'Sus documentos no son asunto nuestro.',
    resume:
      'Las herramientas de VellumPDF están escritas en JavaScript y WebAssembly, ejecutadas por el navegador del usuario. El programa viaja hasta el usuario, nunca al revés: el documento permanece en su dispositivo. Esta arquitectura elimina toda transferencia de datos hacia un tercero y puede verificarse observando la pestaña Red de las herramientas de desarrollador durante un procesamiento.',
  },
  {
    path: '/attestation',
    title: 'Ficha de tratamiento PDF para su registro LPD/RGPD — VellumPDF',
    description:
      'Genere gratis una ficha que describe el tratamiento local de sus PDF, para incorporar a su registro. Producida en su navegador, en segundos.',
    h1: 'Un registro exige una respuesta.',
    resume:
      'Esta página genera una ficha de tratamiento que describe el uso de VellumPDF: operaciones ejecutadas localmente, ningún destinatario, ninguna transferencia fuera de Suiza, ninguna conservación. El documento se genera en el navegador y puede incorporarse al registro de actividades de tratamiento. Describe el funcionamiento de la herramienta y no constituye ni asesoramiento jurídico ni una certificación.',
  },
  {
    path: '/faq',
    title: 'Preguntas frecuentes — VellumPDF',
    description:
      '¿Se envían sus archivos a un servidor? ¿Es realmente gratis? ¿La censura es definitiva? Las respuestas, sin rodeos.',
    h1: 'Todo lo que se pregunta.',
    resume:
      'Las respuestas a las preguntas habituales sobre el tratamiento local, la gratuidad, los límites de tamaño, el funcionamiento sin conexión, la censura definitiva y el reconocimiento de texto sin servicios externos.',
  },
  {
    path: '/metiers/avocats',
    title: 'Herramientas PDF para bufetes y notarías — VellumPDF',
    description:
      'Censure un documento, compare dos contratos, firme un acta sin que nada salga del bufete. Tratamiento local, compatible con el secreto profesional.',
    h1: 'El secreto profesional no se externaliza.',
    resume:
      'Los bufetes que utilizan una suite PDF en línea clásica confían los documentos de sus clientes a un proveedor externo, lo que constituye un tratamiento de datos que debe documentarse. VellumPDF ejecuta la censura, la unión de expedientes, la comparación de versiones y la firma directamente en el puesto de trabajo, lo que elimina ese tratamiento por un tercero. VellumPDF no es un asesoramiento jurídico ni una certificación y no sustituye el registro del bufete.',
  },
  {
    path: '/metiers/fiduciaires',
    title: 'Herramientas PDF para asesorías contables — VellumPDF',
    description:
      'Procese cincuenta facturas a la vez, reconozca el texto de justificantes escaneados, archive — sin que los datos financieros salgan de la asesoría.',
    h1: 'Las cuentas de sus clientes se quedan en casa.',
    resume:
      'Las asesorías manejan grandes volúmenes de documentos nominativos y financieros. VellumPDF permite el procesamiento por lotes, el reconocimiento de texto, la compresión y la extracción de páginas en el puesto de trabajo, sin subir archivos a un proveedor. VellumPDF no ofrece asesoramiento jurídico ni una certificación.',
  },
  {
    path: '/metiers/ressources-humaines',
    title: 'Herramientas PDF para RR. HH. y nóminas — VellumPDF',
    description:
      'Nóminas, certificados de trabajo, expedientes de candidatura: censure, corrija y proteja sin enviar estos datos personales a un servicio en línea.',
    h1: 'El expediente de RR. HH. más discreto es el que no va a ninguna parte.',
    resume:
      'Los departamentos de RR. HH. manejan datos personales sensibles. VellumPDF permite censurar un expediente, corregir un certificado de trabajo, dividir un lote de nóminas y proteger un envío, todo ello en el puesto de trabajo, sin transmisión a un proveedor externo.',
  },
  {
    path: '/metiers/sante',
    title: 'Herramientas PDF para consultas médicas y seguros — VellumPDF',
    description:
      'Censure un informe antes de enviarlo, haga buscable un informe escaneado, arme un expediente — sin que ningún dato de salud salga de la consulta.',
    h1: 'El secreto médico no se detiene en la puerta de la consulta.',
    resume:
      'Los datos de salud están entre los más sensibles. VellumPDF ejecuta la censura, el reconocimiento de texto, el ensamblado y la protección de documentos en el dispositivo del profesional, sin transmisión a un servicio externo. VellumPDF no ofrece ningún consejo médico ni certificación.',
  },
  {
    path: '/etude',
    title: '¿Adónde van sus PDF? Medición de red — VellumPDF',
    description:
      'Depositamos un mismo PDF en iLovePDF, PDF2Go y PDF24 registrando el tráfico de red: el archivo sale nada más depositarlo, hacia servidores alemanes.',
    h1: '¿Adónde van sus PDF?',
    resume:
      'Estudio de medición de red realizado el 29 de agosto de 2026 desde Suiza. Se depositó un mismo PDF de prueba sintético en la herramienta de compresión de varios servicios PDF en línea, en un navegador instrumentado que registraba cada solicitud saliente. Resultados: iLovePDF transmite el archivo a api110.ilovepdf.com (OVH, Alemania) nada más depositarlo, antes de cualquier clic; PDF2Go a www12.pdf2go.com (Hetzner, Núremberg) con una solicitud simultánea a Microsoft Clarity; PDF24 a filetools14.pdf24.org (Hetzner, Núremberg) a pesar del indicativo «Secure» mostrado. Smallpdf no pudo medirse con este método y no se incluye en la conclusión. VellumPDF, en la misma prueba, no emite ninguna solicitud de red: el procesamiento se ejecuta en el dispositivo. La eliminación anunciada por estos servicios se produce después de la transmisión, no en su lugar.',
  },
  {
    path: '/alternatives',
    title: 'Alternativa a iLovePDF, Smallpdf y Adobe — VellumPDF',
    description:
      'Los mismos gestos — unir, comprimir, convertir, firmar — pero sus archivos nunca salen de su dispositivo. Comparación honesta con las suites PDF en línea.',
    h1: 'Las mismas herramientas. Otro camino para sus archivos.',
    resume:
      'Esta página compara VellumPDF con las suites PDF en línea — iLovePDF, Smallpdf, Adobe Acrobat en línea, PDF24. La diferencia no es la calidad sino la arquitectura: estos servicios suben el archivo a sus servidores y luego lo eliminan tras un plazo, mientras que VellumPDF ejecuta el procesamiento en el navegador, en el dispositivo, sin transmisión. Consecuencias: sin cuenta, sin cuota, sin marca de agua, funcionamiento sin conexión, y una verificación posible simplemente cortando la conexión.',
  },
  {
    path: '/bourse',
    title: 'Expediente de beca en PDF: ocultar, unir, presentar — VellumPDF',
    description:
      'Un extracto bancario dice más que el saldo pedido. Censure lo que no se pide, reúna los documentos de cada persona en un solo PDF, cumpla el plazo. Gratis.',
    h1: 'Para una beca, primero hay que enseñar la cuenta bancaria.',
    resume:
      'Beca de estudios, ayuda a la vivienda, subsidio cantonal: el formulario solo pide un saldo o una línea, y exige para probarlo un extracto bancario completo, un aviso de tasación de los padres, a veces una sentencia de divorcio. Los documentos proceden de varias personas, en varios formatos, con un plazo cantonal que no se prorroga. Estos tres casos se resuelven en el navegador, sin cuenta y sin cuota — y nada de esto sale de su dispositivo.',
  },
  {
    path: '/memoire',
    title: 'La memoria en PDF/A: unir, numerar, convertir — VellumPDF',
    description:
      'Cuerpo, anexos, declaración firmada: un solo archivo, una paginación continua, un índice correcto y el PDF/A que exige la biblioteca. Gratis, sin cuenta.',
    h1: 'La memoria se entrega mañana por la mañana, en un solo PDF/A.',
    resume:
      'El cuerpo del texto, los anexos, la declaración de autenticidad firmada y el certificado de prácticas escaneado: cuatro documentos redactados en momentos distintos, que hay que reunir en un solo archivo antes del envío. La secretaría o la biblioteca suele pedir un PDF/A para el archivo, una paginación continua y un índice que corresponda a las páginas reales — tres exigencias que un procesador de texto no resuelve por sí solo. Todo esto ocurre aquí en el navegador, sin cuenta y sin enviar nada a un servidor.',
  },
  {
    path: '/logement',
    title: 'Expediente de alquiler en PDF, listo para reenviar — VellumPDF',
    description:
      'Documento de identidad fotografiado torcido, diez agencias a las que enviarlo, un tamaño máximo por correo. Enderece, reúna, oculte lo que sobra. Gratis.',
    h1: 'Un expediente de alquiler se prepara una vez y se envía diez.',
    resume:
      'En Suiza, el mismo expediente de alquiler se envía a varias agencias inmobiliarias en pocos días: documento de identidad, nóminas, extracto del registro de ejecuciones, a veces un certificado del empleador. Estos documentos son sensibles, deben caber en un solo PDF bajo un tamaño preciso, y se preparan una vez por todas en lugar de en cada envío. Tres momentos concretos, resueltos en el navegador — sus documentos no van a ninguna parte.',
  },
  {
    path: '/candidature',
    title: 'Expediente de candidatura en PDF: rechazado, a unir — VellumPDF',
    description:
      '¿El portal rechaza su expediente? Comprima, divida por debajo del límite, reúna los documentos en un solo PDF y oculte lo que sobra. Gratis, sin cuenta.',
    h1: 'El portal rechaza su expediente a las 23:40.',
    resume:
      'Candidatura, beca, admisión, solicitud de prácticas o de vivienda: tres rechazos se repiten sin cesar en las plataformas de envío — el archivo es demasiado voluminoso, solo se acepta un PDF cuando hay varios documentos, o se pide ocultar información no solicitada. VellumPDF resuelve los tres en el navegador, sin cuenta y sin cuota: compresión, división por debajo de un límite medido y no estimado, unión en el orden exigido, numeración de páginas, censura que elimina realmente el texto del archivo producido, y conversión a PDF/A cuando el envío lo exige. Los justificantes no salen del dispositivo.',
  },
  {
    path: '/etudiants',
    title: 'PDF gratis para estudiantes, sin cuenta ni cuota — VellumPDF',
    description:
      'Comprima un trabajo pesado, una memoria con sus anexos, haga buscable un apunte escaneado. Gratis, sin registro, y sus archivos no van a ninguna parte.',
    h1: 'La entrega de medianoche no debería depender de un servidor.',
    resume:
      'VellumPDF reúne herramientas PDF gratuitas, sin cuenta, sin cuota diaria y sin marca de agua, pensadas para las situaciones reales de un estudiante: un envío que rechaza un archivo demasiado pesado, anexos que unir la víspera de una entrega, un apunte escaneado en el que la búsqueda no funciona. El procesamiento se ejecuta en el navegador, lo que explica la ausencia de límites: no hay ningún servidor que financiar. La memoria, los apuntes y el contrato de prácticas permanecen en el dispositivo del estudiante.',
  },
  {
    path: '/ecoles',
    title: 'PDF para escuelas y docentes, sin subir archivos — VellumPDF',
    description:
      'Anonimice un examen, imprima dos páginas por hoja, arme un expediente de alumno. Nada que instalar: ningún dato de alumno sale de la máquina.',
    h1: 'Los exámenes de sus alumnos no tienen que salir del centro.',
    resume:
      'VellumPDF pone herramientas PDF a disposición de un centro escolar sin instalar nada en los equipos: basta un navegador actualizado, incluso en máquinas bloqueadas. Los documentos de los alumnos — boletines, certificados, expedientes de inscripción, evaluaciones — se procesan localmente, lo que elimina la transferencia a un proveedor y, por tanto, el encargado del tratamiento que habría que inscribir en el registro de actividades de tratamiento. Las herramientas son gratuitas y sin cuota; la licencia Cabinet añade un certificado escrito y una instalación en la red interna.',
  },
  {
    path: '/outils/lire',
    title: 'Abrir un PDF gratis, sin subirlo — VellumPDF',
    description:
      'Lector PDF gratuito que abre sus documentos en el navegador: zoom, rotación, búsqueda, impresión, contraseña. Ningún archivo se envía a un servidor.',
    h1: 'Leer un PDF',
    resume:
      'VellumPDF abre un documento PDF directamente en el navegador, sin programa que instalar ni cuenta que crear: páginas mostradas una a una, miniaturas de navegación, zoom, ajuste al ancho o a la página completa, rotación de la vista y búsqueda de texto en todo el documento. Los archivos protegidos con contraseña se abren introduciéndola, y el documento original puede imprimirse o descargarse tal cual. La apertura y la visualización las calcula su dispositivo: el archivo no se sube, no se guarda ni es consultado por un servidor.',
  },
  {
    path: '/outils/formulaire',
    title: 'Rellenar un formulario PDF gratis, sin enviarlo — VellumPDF',
    description:
      'Complete los campos de un formulario PDF en su navegador y bloquee después sus respuestas. Sus datos personales nunca salen de su dispositivo.',
    h1: 'Rellenar un formulario PDF',
    resume:
      'VellumPDF abre los campos de un formulario PDF — texto, casillas, botones de opción, listas desplegables — y le permite completarlos directamente en el navegador. Una opción bloquea después las respuestas, para que el documento enviado ya no pueda modificarse. Formularios administrativos, contratos, cuestionarios de RR. HH.: los datos introducidos permanecen en su dispositivo, ningún servidor los ve pasar.',
  },
  {
    path: '/outils/modifier-texte',
    title: 'Editar el texto de un PDF gratis, sin enviarlo — VellumPDF',
    description:
      'Corrija el texto ya escrito en un PDF: haga clic en un pasaje y reescríbalo. El texto anterior se elimina realmente del archivo. Gratis, en su navegador.',
    h1: 'Editar el texto de un PDF',
    resume:
      'VellumPDF permite corregir el texto existente de un documento PDF sin programa que instalar. Cada pasaje detectado se vuelve editable: hace clic en él, lo reescribe, y el texto original se elimina del archivo producido en lugar de simplemente cubrirse. El procesamiento tiene lugar íntegramente en su navegador: el documento nunca se transmite a un servidor.',
  },
  {
    path: '/outils/caviarder',
    title: 'Censurar un PDF de verdad y gratis — VellumPDF',
    description:
      'Censurar un PDF es eliminar el texto del archivo, no cubrirlo con un rectángulo negro. VellumPDF lo hace en su navegador, sin envío ni cuenta.',
    h1: 'Censurar un PDF',
    resume:
      'Censurar un PDF consiste en eliminar un pasaje, no en cubrirlo con un rectángulo negro: eso es lo que hace VellumPDF, íntegramente en el navegador. Sobre la vista previa de cada página, dibuja un rectángulo sobre la zona a ocultar y confirma: el texto señalado desaparece del archivo producido, algo que un simple copiar y pegar sobre la zona ennegrecida basta para comprobar. Un modo por patrón también propone detectar de una vez IBAN, número AVS, correo, teléfono o fechas a censurar, con revisión previa a la confirmación. Un documento escaneado se censura del mismo modo; la detección automática, en cambio, necesita una capa de texto, obtenida si hace falta mediante reconocimiento de caracteres. El archivo nunca sale de su dispositivo.',
  },
  {
    path: '/outils/ocr',
    title: 'OCR de PDF gratis, sin enviarlo — VellumPDF',
    description:
      'OCR de documentos PDF: el reconocimiento de texto hace el documento buscable y copiable, en más de cien idiomas, griego, cirílico, árabe y chino incluidos.',
    h1: 'Reconocimiento de texto (OCR)',
    resume:
      'Hacer el OCR de un documento es devolverle un texto que se puede buscar y copiar: VellumPDF lo hace a partir de un PDF escaneado o de una simple foto en formato JPG o PNG. El motor de reconocimiento se ejecuta en el navegador, con sus archivos alojados en el dominio de VellumPDF en lugar de en un servicio de inteligencia artificial externo, y produce un PDF buscable que conserva el maquetado original. Se ofrecen más de cien idiomas: el francés, el alemán, el italiano, el inglés, el español y el portugués los sirve VellumPDF, los demás (polaco, griego, ruso, árabe, chino, japonés…) descargan su modelo una vez, en el primer uso, desde el repositorio público del proyecto Tesseract; la capa de texto del PDF buscable vale para todas las escrituras, y un porcentaje de confianza acompaña el resultado, para señalar un escaneo torcido o de baja calidad. El procesamiento se hace documento por documento; el archivo no sale de su dispositivo.',
  },
  {
    path: '/outils/deverrouiller',
    title: 'Desbloquear un PDF protegido, gratis — VellumPDF',
    description:
      'Elimine la contraseña y las restricciones de un PDF al que tiene acceso legítimo. Tratamiento local, sin subir el archivo.',
    h1: 'Desbloquear un PDF',
    resume:
      'Esta herramienta elimina el cifrado y las restricciones de un documento PDF cuya contraseña conoce o del que es el titular legítimo. La operación se realiza en su navegador, sin que el archivo se transmita a un servidor.',
  },
  {
    path: '/outils/fusionner',
    title: 'Unir PDF gratis, sin subir archivos — VellumPDF',
    description:
      'Una PDF, imágenes JPG o PNG y archivos Word o Excel en un solo PDF, en el orden elegido. Gratis e ilimitado, sin que nada salga de su dispositivo.',
    h1: 'Unir PDF',
    resume:
      'Unir, combinar o ensamblar varios PDF en un solo documento sirve para agrupar un expediente de candidatura, facturas o escaneos dispersos. En VellumPDF, deposite sus archivos, reordénelos con las flechas de la lista — u ordénelos automáticamente por nombre o por fecha — y obtenga un único PDF en ese orden. No hay límite de tamaño impuesto, ni cola de espera, ni cuenta que crear, porque el ensamblado lo calcula su propio dispositivo en lugar de un servidor remoto. El archivo resultante no conserva los metadatos ni los marcadores de los documentos originales; recréelos si los necesita.',
  },
  {
    path: '/outils/pdf-a',
    title: 'Convertir un PDF a PDF/A gratis, en local — VellumPDF',
    description:
      'Conversión PDF/A-2B para archivado a largo plazo, en dos modos: conforme (norma ISO 19005-2 validada con veraPDF) o fiel, con el texto preservado.',
    h1: 'Convertir a PDF/A',
    resume:
      'VellumPDF prepara un documento para el archivado a largo plazo en formato PDF/A-2B, a elegir entre el modo conforme — páginas rasterizadas, conformidad ISO 19005-2 validada con veraPDF — o el modo fiel, que preserva el texto sin garantizar la conformidad. La conversión se realiza en su dispositivo, sin que ningún archivo se envíe a un servidor.',
  },
  {
    path: '/outils/monter-un-dossier',
    title: 'Armar un expediente PDF gratis, en local — VellumPDF',
    description:
      'Reúna sus documentos en un solo PDF: portada, índice, paginación, marcadores y el tamaño máximo del portal. Nada sale de su dispositivo.',
    h1: 'Armar un expediente',
    resume:
      'VellumPDF ensambla los documentos de un expediente de candidatura, beca o vivienda en un único documento: cada pieza se convierte a PDF — PDF, foto tomada con el teléfono, archivo Word, Excel o PowerPoint — y se coloca en el orden elegido, tras una portada y, a partir de dos piezas, un índice que da el número de página real de cada una. Las páginas se numeran, se coloca un marcador por documento, y el título se escribe en los metadatos. Un perfil de portal aplica después su restricción: si el archivo supera el tamaño máximo registrado, VellumPDF lo comprime por niveles e indica cuál eligió; si falta un documento obligatorio, se niega a generar el archivo hasta que lo pida explícitamente. Cada requisito de portal mostrado indica la dirección de la página donde se leyó y la fecha del registro. Todo ocurre en su navegador: ningún documento se envía a un servidor.',
  },
  {
    path: '/outils/couper-en-deux',
    title: 'Dividir las páginas de un PDF por la mitad, gratis — VellumPDF',
    description:
      'Separe las páginas dobles de un libro o cuaderno escaneado en páginas simples. Izquierda/derecha o arriba/abajo, texto intacto, sin subir nada.',
    h1: 'Dividir páginas por la mitad',
    resume:
      'Un libro o un cuaderno escaneado abierto produce una página PDF que contiene dos. VellumPDF corta cada página en dos mitades, izquierda y derecha o arriba y abajo, en el orden de lectura elegido, y puede cortar solo las páginas horizontales para dejar entera una portada escaneada sola. No se recalcula ninguna imagen: cada mitad conserva el contenido original, el texto sigue siendo seleccionable y el archivo no sale de su dispositivo.',
  },
  {
    path: '/outils/optimiser-web',
    title: 'Optimizar un PDF para la web (linealizar), gratis — VellumPDF',
    description:
      'Linealice un PDF para que la primera página aparezca en un sitio antes de que termine la descarga. Sin pérdida y sin subir el archivo.',
    h1: 'Optimizar un PDF para la web',
    resume:
      'Un PDF publicado en un sitio suele descargarse entero antes de que aparezca la primera página. La linealización, también llamada «Fast Web View», reordena el archivo para que el visor muestre la primera página desde los primeros bytes. VellumPDF la aplica con qpdf, que se ejecuta en su navegador, y compacta el archivo sin tocar el contenido, el texto ni los marcadores.',
  },
  {
    path: '/outils/compresser',
    title: 'Comprimir un PDF gratis, sin enviarlo — VellumPDF',
    description:
      'Comprima un PDF y reduzca su tamaño, con el nivel de calidad que elija. Tratamiento local y gratuito: sus archivos no salen del dispositivo.',
    h1: 'Comprimir un PDF',
    resume:
      'Reducir el tamaño de un PDF suele servir para enviarlo por correo o cumplir el límite de un formulario en línea. VellumPDF ofrece cuatro niveles: «Recomendado», el ajuste por defecto, solo recomprime las imágenes demasiado pesadas y mantiene el texto seleccionable; «Ligero» reescribe el archivo sin pérdida; «Equilibrado» y «Máximo» rasterizan cada página como imagen JPEG, lo que reduce más el peso pero vuelve el texto no seleccionable — útil para un escaneo, menos para un documento de texto. A diferencia de las herramientas en línea habituales, ningún archivo se envía a un servidor: comprimir un PDF gratis se realiza íntegramente en su navegador, sin cuenta ni límite de tamaño impuesto.',
  },
  {
    path: '/outils/diviser',
    title: 'Dividir un PDF gratis, por rangos de páginas — VellumPDF',
    description:
      'Divida un PDF por intervalos de páginas, página a página, en bloques regulares o en páginas impares y pares. Tratamiento local, gratis e ilimitado.',
    h1: 'Dividir un PDF',
    resume:
      'VellumPDF divide un documento PDF en varios archivos distintos según los rangos de páginas que usted indique, por ejemplo páginas 1 a 3 en un archivo y 4 a 10 en otro. Cada rango produce un PDF limpio y descargable de inmediato. La división se realiza en su navegador, sin transferir el documento a un servidor.',
  },
  {
    path: '/outils/extraire-pages',
    title: 'Extraer páginas de un PDF gratis — VellumPDF',
    description:
      'Seleccione las páginas a conservar en un PDF largo y expórtelas a un nuevo documento. Tratamiento totalmente local: ningún archivo pasa por un servidor.',
    h1: 'Extraer páginas de un PDF',
    resume:
      'Esta herramienta permite elegir, en un documento PDF a veces voluminoso, solo las páginas útiles y exportarlas a un nuevo archivo. La selección se hace visualmente, página por página, antes de exportar. La extracción la calcula su navegador, sin envío previo del documento original.',
  },
  {
    path: '/outils/supprimer-pages',
    title: 'Eliminar páginas de un PDF gratis — VellumPDF',
    description:
      'Elija las páginas a retirar de un PDF; las demás se conservan en orden. Tratamiento local, gratis e ilimitado, sin transferir el archivo.',
    h1: 'Eliminar páginas de un PDF',
    resume:
      'Esta herramienta muestra las páginas de un documento PDF y le permite marcar las que desea retirar, ya sea una sola página o varios rangos. Las páginas restantes conservan su orden original en el archivo producido. La eliminación se calcula en su navegador, sin envío previo del documento.',
  },
  {
    path: '/outils/organiser',
    title: 'Organizar páginas de un PDF gratis — VellumPDF',
    description:
      'Organice un PDF: reordene o elimine sus páginas desde sus miniaturas, luego exporte. Gratis, en su navegador, sin enviar el archivo.',
    h1: 'Organizar páginas de un PDF',
    resume:
      'Organizar un PDF, con VellumPDF, significa reordenar o retirar páginas desde sus miniaturas en lugar de a ciegas por un número de página. Cada página se muestra en vista previa; se arrastra a su nuevo lugar o se mueve con dos flechas, un botón la gira un cuarto de vuelta, otro inserta una página en blanco y un último la retira, y una página retirada sigue visible en gris hasta la exportación, donde aún puede restaurarse. Esta organización visual evita adivinar el contenido de una página solo por su posición en el documento. Solo duplicar una página requiere otra herramienta. El reordenamiento se calcula localmente, en su navegador, sin transferir el archivo ni crear una cuenta.',
  },
  {
    path: '/outils/pivoter',
    title: 'Rotar páginas de un PDF gratis — VellumPDF',
    description:
      'Enderece un escaneo torcido o una página al revés: rote todo el documento o solo las páginas elegidas. Gratis, local, en segundos.',
    h1: 'Rotar un PDF',
    resume:
      'Esta herramienta rota las páginas de un PDF 90°, 180° o 270°, en todo el documento o en una selección de páginas únicamente — útil tras un escaneo mal orientado. La rotación se aplica al instante en el navegador y el archivo producido queda listo para descargar. No se envía nada a un servidor.',
  },
  {
    path: '/outils/redimensionner',
    title: 'Redimensionar un PDF gratis, a formato A4 — VellumPDF',
    description:
      'Convierta un PDF A3 en A4, o uniformice todas sus páginas al mismo formato — del A0 al A6, Letter o a medida. Gratis, en su navegador.',
    h1: 'Redimensionar un PDF',
    resume:
      'Redimensionar un PDF escala todas sus páginas para que compartan un formato único — del A0 al A6, Letter, un formato a medida o una escala personalizada —, lo que permite por ejemplo convertir un PDF A3 en A4 antes de imprimirlo en una impresora de oficina. El contenido de cada página se escala en las mismas proporciones y luego se centra con márgenes iguales, sin estirarse ni recortarse; la orientación vertical u horizontal sigue por defecto la de cada página, o se impone a todas. Esta herramienta resulta especialmente útil para uniformizar un documento con páginas heterogéneas antes de imprimir. El cálculo se hace íntegramente en su navegador, gratis y sin transferencia a un servidor.',
  },
  {
    path: '/outils/livret',
    title: 'Crear un folleto PDF gratis, en línea — VellumPDF',
    description:
      'Coloque dos o cuatro páginas de un PDF en cada hoja, para imprimir un documento consumiendo menos papel. Tratamiento local, gratis e ilimitado.',
    h1: 'Crear un folleto',
    resume:
      'Esta herramienta agrupa dos o cuatro páginas de un documento PDF en cada hoja impresa, en el orden adecuado para una encuadernación en folleto. El número de hojas necesarias para la impresión disminuye en consecuencia. La maquetación se calcula en su navegador, sin enviar el documento a un servidor.',
  },
  {
    path: '/outils/poster',
    title: 'Imprimir un PDF en póster, gratis — VellumPDF',
    description:
      'Reparta una página de PDF en una cuadrícula de hojas A4, A3 o Letter para imprimir y pegar, con solape y marcas de corte. Local, gratis.',
    h1: 'Imprimir en póster',
    resume:
      'VellumPDF amplía una página de PDF y la reparte en varias hojas A4, A3 o Letter, que se ensamblan tras la impresión para obtener un cartel de gran formato — útil sin una impresora de gran formato a mano. Un solape ajustable entre las hojas facilita el pegado, y unas marcas de corte opcionales indican dónde cortar y cómo orientar cada hoja. El cálculo se hace en su navegador, sin enviar el documento a un servidor.',
  },
  {
    path: '/outils/imprimerie',
    title: 'Preparar un PDF para imprenta, gratis — VellumPDF',
    description:
      'Añada sangrado, marcas de corte y de registro a un PDF antes de enviarlo a la imprenta. TrimBox y BleedBox ajustados automáticamente. Local, gratis.',
    h1: 'Preparar para imprenta',
    resume:
      'Esta herramienta añade a un documento PDF los elementos que espera una imprenta profesional: un sangrado del ancho elegido, marcas de corte en cada esquina de página, y de forma opcional marcas de registro y una barra de colores. Las zonas TrimBox y BleedBox del archivo se definen automáticamente, además del MediaBox ampliado. Todo el cálculo tiene lugar en su navegador, sin transmitir el documento a un servicio en línea.',
  },
  {
    path: '/outils/pdf-vers-images',
    title: 'Convertir un PDF a imágenes PNG o JPG, gratis — VellumPDF',
    description:
      'Exporte cada página de un PDF como imagen PNG o JPG, con el nivel de calidad que elija, agrupadas en un archivo ZIP. Conversión local, gratuita.',
    h1: 'PDF a imágenes',
    resume:
      'VellumPDF transforma cada página de un PDF en un archivo de imagen PNG o JPG, con tres niveles de calidad disponibles según el uso previsto, desde el envío rápido hasta la impresión. El resultado se entrega en un archivo ZIP listo para descargar. La conversión se ejecuta en su navegador, sin pasar por un servicio de conversión en línea.',
  },
  {
    path: '/outils/extraire-images',
    title: 'Extraer las imágenes de un PDF gratis — VellumPDF',
    description:
      'Recupere todas las imágenes integradas en un PDF, cada una exportada como archivo aparte en un ZIP. Tratamiento local, gratis e ilimitado.',
    h1: 'Extraer las imágenes de un PDF',
    resume:
      'Esta herramienta recorre un documento PDF y recupera cada imagen integrada en él, para exportarla como archivo aparte en lugar de dejarla prisionera del documento. Las imágenes extraídas se agrupan en un archivo ZIP listo para descargar. La extracción se realiza en su navegador, sin transmitir el PDF a un servidor.',
  },
  {
    path: '/outils/images-vers-pdf',
    title: 'Convertir JPG y PNG a PDF gratis — VellumPDF',
    description:
      'Reúna varias fotos o escaneos JPG y PNG en un solo documento PDF, en el orden que elija. Gratis, ilimitado, procesado localmente.',
    h1: 'Imagen a PDF',
    resume:
      'Esta herramienta reúne varios archivos de imagen, JPG o PNG, en un único documento PDF correctamente ordenado — práctico para enviar una serie de fotos o escaneos como un solo archivo. Arrastra sus imágenes, ajusta el orden, obtiene el PDF. Todo ocurre en su navegador, sin transferencia a un servicio externo.',
  },
  {
    path: '/outils/pdf-vers-texte',
    title: 'Extraer el texto de un PDF a .txt, gratis — VellumPDF',
    description:
      'Recupere todo el texto contenido en un PDF, página por página, en un archivo .txt reutilizable. Extracción local, sin enviar el documento en línea.',
    h1: 'PDF a texto',
    resume:
      'VellumPDF extrae el texto de un documento PDF y lo entrega en un archivo .txt, organizado página por página, para reutilizarlo en un procesador de texto u otra herramienta. La extracción se basa en el texto realmente presente en el archivo, sin recurrir a un servicio de inteligencia artificial externo. El procesamiento se hace íntegramente en su navegador.',
  },
  {
    path: '/outils/compter-mots',
    title: 'Contar palabras en un PDF, gratis y online — VellumPDF',
    description:
      'Cuente las palabras y los caracteres (con o sin espacios) de un PDF, página por página o en un rango de páginas. Gratis, sin registro, no se envía nada.',
    h1: 'Contar palabras en un PDF',
    resume:
      'VellumPDF cuenta las palabras de un PDF, sus caracteres con y sin espacios y sus páginas, y estima el tiempo de lectura y de exposición oral. El recuento se muestra página por página y puede limitarse a un rango, para dejar fuera la portada o la bibliografía de una tesis. Una palabra se cuenta como en un procesador de texto, y el chino, el japonés o el tailandés se dividen en palabras con el diccionario del navegador. El PDF se lee en su navegador y no se envía a ninguna parte.',
  },
  {
    path: '/outils/pdf-vers-markdown',
    title: 'Convertir un PDF a Markdown, gratis — VellumPDF',
    description:
      'Transforme un PDF en un archivo Markdown estructurado: los títulos se deducen del tamaño de fuente del documento. Tratamiento local, gratis, sin subirlo.',
    h1: 'PDF a Markdown',
    resume:
      'VellumPDF analiza el formato de un PDF — tamaño de las fuentes, jerarquía visual — para deducir una estructura de títulos y producir un archivo Markdown correctamente organizado, en lugar de un simple bloque de texto plano. El resultado se reutiliza directamente en un editor de documentación o un generador de sitios estáticos. La conversión se realiza íntegramente en su navegador.',
  },
  {
    path: '/outils/assistant',
    title: 'Resumir un PDF gratis, en local — VellumPDF',
    description:
      'Resuma un PDF, hágale una pregunta o traduzca un pasaje: un pequeño modelo de lenguaje que funciona en su dispositivo, sin enviar el documento.',
    h1: 'Asistente PDF local',
    resume:
      'VellumPDF descarga una vez, en su navegador, un pequeño modelo de lenguaje que después responde enteramente en su dispositivo: resumen, respuesta a una pregunta, extracción de fechas e importes, traducción de un pasaje. El documento nunca se envía a un servidor; solo el modelo, anunciado con su tamaño antes del clic que lo descarga, proviene de otro sitio. La calidad sigue siendo la de un modelo pequeño, no la de un jurista.',
  },
  {
    path: '/outils/transfert-appareils',
    title: 'Del teléfono a la computadora: transferir un PDF — VellumPDF',
    description:
      'Envíe un PDF o un escaneo de su teléfono a su computadora leyendo un código QR: el archivo va directamente de un dispositivo a otro, sin servidor ni correo.',
    h1: 'Del teléfono a la computadora',
    resume:
      'VellumPDF muestra un código QR en un dispositivo; el otro lo lee con su cámara, y ambos navegadores abren una conexión directa (WebRTC) por la que los archivos pasan en los dos sentidos. Solo dos pequeños mensajes de enlace, cifrados con una clave que nuestro servidor nunca ve, transitan por vellumpdf.ch. Cada archivo recibido se comprueba con su huella SHA-256. Se recomienda la misma red Wi-Fi: algunas redes bloquean las conexiones directas.',
  },
  {
    path: '/outils/editer',
    title: 'Anotar un PDF gratis, en línea — VellumPDF',
    description:
      'Añada texto, resalte un pasaje, dibuje libremente o estampe una imagen sobre un PDF, directamente en el navegador. Gratis, sin instalación.',
    h1: 'Anotar un PDF',
    resume:
      'Esta herramienta permite escribir sobre un PDF como con un bolígrafo: añadir texto en un punto preciso, resaltar un pasaje, trazar un dibujo a mano alzada o colocar una imagen a modo de sello. No hay ningún programa que instalar, la anotación se hace en pantalla. El documento anotado se genera en su navegador, sin pasar por un servidor.',
  },
  {
    path: '/outils/filigrane',
    title: 'Añadir una marca de agua a un PDF gratis — VellumPDF',
    description:
      'Coloque una marca de agua de texto o imagen en las páginas de un PDF: posición, mosaico, tamaño, opacidad, ángulo, color y fuente ajustables. Local, gratis.',
    h1: 'Añadir una marca de agua',
    resume:
      'VellumPDF coloca una marca de agua de texto o imagen (un logotipo, un sello) en todas las páginas de un documento PDF o en las que usted elija, con control total sobre la posición o el mosaico, el tamaño, la opacidad, el ángulo, el color, la fuente y la capa, encima o debajo del contenido. Útil para marcar un borrador o un documento confidencial antes de difundirlo. La marca de agua se incrusta en su navegador, sin enviar el documento.',
  },
  {
    path: '/outils/superposer',
    title: 'Superponer dos PDF gratis, en línea — VellumPDF',
    description:
      'Aplique un segundo PDF por encima o por debajo de cada página del primero: papel con membrete, fondo de página o marco. Tratamiento local, gratis.',
    h1: 'Superponer dos PDF',
    resume:
      'Superponer dos PDF aplica el segundo documento sobre cada página del primero, por encima o por debajo según su elección, para reproducir el efecto de un papel con membrete preimpreso, un fondo de página o un marco decorativo. En el modo «repetir la primera página», la misma capa se aplica a todo el documento, sea cual sea su número de páginas; en el modo «página a página», la capa sigue página por página. El fondo conviene más por debajo, un marco o una mención más bien por encima, para seguir siendo visible. Ambos archivos PDF se procesan íntegramente en su navegador, gratis y sin envío a un servidor.',
  },
  {
    path: '/outils/numeroter',
    title: 'Numerar las páginas de un PDF gratis — VellumPDF',
    description:
      'Añada una numeración de páginas a un PDF: seis posiciones, formato personalizado, fuente, color, margen y páginas enfrentadas. Gratis, local.',
    h1: 'Numerar páginas',
    resume:
      'Esta herramienta añade números de página a un documento PDF, con seis posiciones arriba o abajo, un formato personalizable, fuente, color, margen, una primera y una última página ajustables y el modo de páginas enfrentadas — como haría un impresor profesional. La numeración se calcula e inserta directamente en su navegador. Ningún archivo se envía a un servidor.',
  },
  {
    path: '/outils/signer',
    title: 'Firmar un PDF gratis, sin imprimir — VellumPDF',
    description:
      'Dibuje su firma con el mouse o el dedo y colóquela con precisión en la página de un PDF, sin imprimir ni escanear. Gratis, tratado localmente.',
    h1: 'Firmar un PDF',
    resume:
      'Firmar un PDF en línea, con VellumPDF, no requiere ni imprimir ni escanear: dibuja su firma en la pantalla, con el mouse, el dedo o el lápiz óptico, y luego la coloca con precisión en la página. La firma se integra en el archivo directamente en el navegador, página a página, y el documento nunca pasa por un servidor externo. El fondo del lienzo donde dibuja no aparece en el PDF final: solo se conserva el trazo, con un fondo transparente. Esta firma manuscrita no tiene el valor de una firma electrónica cualificada; para eso, use «Firmar con certificado».',
  },
  {
    path: '/outils/qr-facture',
    title: 'Factura QR suiza gratis, sin subir nada — VellumPDF',
    description:
      'Cree una factura QR suiza o añada la sección de pago a su factura PDF: IBAN, QR-IBAN, referencia QR o RF. Gratis y sin enviar nada.',
    h1: 'Factura QR suiza',
    resume:
      'VellumPDF crea la sección de pago de una factura QR suiza, con recibo y código QR, según los Swiss Payment Standards: direcciones estructuradas, IBAN o QR-IBAN comprobado, referencia QR de 27 cifras o referencia de acreedor «RF» calculada a partir de su número de factura, e importe opcional en CHF o EUR. Se añade a su factura PDF o forma una página aparte. Sus datos bancarios no salen de su dispositivo.',
  },
  {
    path: '/outils/creer-facture',
    title: 'Crear factura suiza con factura QR, gratis — VellumPDF',
    description:
      'Cree una factura suiza online: líneas, IVA 8.1 %, total y sección de pago con factura QR al pie de la página. Gratis, sin registro, no se sube nada.',
    h1: 'Crear una factura suiza con factura QR',
    resume:
      'VellumPDF crea una factura suiza completa en PDF: sus datos en el encabezado, la dirección del cliente en la ventanilla de un sobre C5, una tabla de líneas, el IVA calculado por tipo (8.1 %, 3.8 %, 2.6 % o 0 %), el total redondeado a 5 céntimos si lo desea y la sección de pago con factura QR al pie de la última página, conforme a los Swiss Payment Standards. La referencia se deriva del número de factura. La factura puede redactarse en inglés, francés, alemán o italiano, y todo se calcula en su navegador.',
  },
  {
    path: '/outils/creer-formulaire',
    title: 'Crear un formulario PDF rellenable gratis — VellumPDF',
    description:
      'Convierta un PDF en un formulario rellenable: texto, casillas, listas, fechas, firma. Detección automática de campos, sin enviar el archivo.',
    h1: 'Crear un formulario PDF',
    resume:
      'VellumPDF convierte un PDF, o una página en blanco, en un formulario que se rellena en pantalla: campos de texto de una o varias líneas, casillas, botones de opción única, listas desplegables, campos de fecha y zonas de firma. Un botón localiza por sí solo las series de guiones bajos o de puntos, las líneas, las casillas pequeñas y los recuadros vacíos de un formulario para imprimir, y nombra cada campo según su etiqueta. Cada campo se ajusta: nombre, obligatorio, información sobre herramientas, valor predeterminado, tamaño del texto, número máximo de caracteres, un carácter por casilla. El resultado es un formulario PDF estándar que rellenan Acrobat Reader, la vista previa de macOS o los navegadores; el documento nunca sale del dispositivo.',
  },
  {
    path: '/outils/metadonnees',
    title: 'Modificar los metadatos de un PDF gratis — VellumPDF',
    description:
      'Consulte, modifique o borre el título, el autor, el asunto, las palabras clave y los metadatos XMP de un PDF antes de difundirlo. Local, gratis.',
    h1: 'Metadatos de un PDF',
    resume:
      'Esta herramienta muestra los metadatos de un documento PDF — título, autor, asunto, palabras clave — y permite corregirlos o borrarlos antes de compartir el archivo, por ejemplo para retirar el nombre de un autor o de un programa que quedó por descuido. La modificación se realiza en su navegador, sin transmitir el documento a un tercero.',
  },
  {
    path: '/outils/proteger',
    title: 'Proteger un PDF con contraseña, gratis — VellumPDF',
    description:
      'Cifre un PDF en AES-256 con una contraseña y restrinja, si hace falta, la impresión, la copia o la modificación. En local, sin enviar el archivo.',
    h1: 'Proteger un PDF',
    resume:
      'VellumPDF cifra un documento PDF con una contraseña, según el estándar AES-256, y muestra en tiempo real la solidez de la contraseña elegida mientras la escribe. Una vez protegido, el archivo ya no se abre sin esa contraseña. El cifrado se calcula en su navegador: ni el documento ni la contraseña se transmiten a un servidor.',
  },
  {
    path: '/outils/nettoyer',
    title: 'Limpiar un PDF gratis, sin enviarlo — VellumPDF',
    description:
      'Elimina el JavaScript incrustado, las acciones automáticas al abrir y las asociadas a los enlaces de un PDF. Tratamiento local, gratis, sin enviarlo.',
    h1: 'Limpiar un PDF',
    resume:
      'VellumPDF inspecciona un documento PDF y elimina el código JavaScript incrustado, las acciones programadas para ejecutarse al abrirlo y las asociadas a los enlaces en los que se puede hacer clic — mecanismos a veces usados con fines maliciosos. El contenido visible del documento no se modifica, solo se eliminan estos elementos activos. El análisis y la limpieza se realizan directamente en su navegador.',
  },
  {
    path: '/outils/comparer',
    title: 'Comparar dos PDF gratis, en línea — VellumPDF',
    description:
      'Deposite dos versiones de un mismo documento y detecte lo que ha cambiado, palabra por palabra en modo texto o imagen por imagen en modo visual.',
    h1: 'Comparar dos PDF',
    resume:
      'Esta herramienta compara dos versiones de un documento PDF y señala lo que se ha añadido, modificado o eliminado, con dos modos de lectura: una comparación palabra por palabra para el texto, una comparación imagen por imagen para el maquetado. Las diferencias se resaltan directamente sobre las páginas. Ambos archivos se procesan en su navegador, sin enviarlos a un servidor.',
  },
  {
    path: '/outils/lot',
    title: 'Procesar varios PDF gratis, por lotes — VellumPDF',
    description:
      'Aplique la misma marca de agua, rotación o compresión a todo un lote de PDF, y descargue el resultado en un solo archivo. Tratamiento local.',
    h1: 'Procesamiento por lotes',
    resume:
      'VellumPDF aplica una misma operación, marca de agua, rotación o compresión, a varios documentos PDF a la vez, lo que evita repetir la maniobra archivo por archivo. El resultado se entrega en un único archivo comprimido, listo para descargar. Incluso con decenas de archivos, el procesamiento sigue siendo local, en su navegador.',
  },
  {
    path: '/outils/chaine',
    title: 'Crear una cadena de procesamiento PDF, gratis — VellumPDF',
    description:
      'Componga una receta de pasos (enderezar, comprimir, numerar, PDF/A…) y aplíquela a decenas de archivos. Receta guardada, exportable. Tratamiento local.',
    h1: 'Cadena de procesamiento',
    resume:
      'VellumPDF permite componer una receta, una lista ordenada de pasos elegidos entre las operaciones de la aplicación, y luego aplicarla a varios documentos PDF a la vez, en lugar de una sola operación como el procesamiento por lotes. La receta se guarda en el navegador, se renombra, se exporta a un pequeño archivo de texto compartible y se vuelve a importar en otro lugar. Cada archivo fallido se señala por su nombre junto con el paso que falló, nunca mezclado con los que tuvieron éxito. El procesamiento, incluso con un centenar de archivos, sigue siendo local, en su navegador.',
  },
  {
    path: '/outils/rogner',
    title: 'Recortar los márgenes de un PDF gratis — VellumPDF',
    description:
      'Recorte los márgenes de un PDF en todas las páginas, con una vista previa en directo del resultado antes de exportar. Gratis, ilimitado, en su navegador.',
    h1: 'Recortar un PDF',
    resume:
      'Esta herramienta recorta los márgenes de un documento PDF en todas sus páginas, con una vista previa en directo que muestra el resultado antes de confirmar — práctico para retirar un borde de escaneo inútil o ajustar un maquetado. El recorte se calcula en su navegador. Ningún archivo se envía a un servidor durante la operación.',
  },
  {
    path: '/outils/aplatir',
    title: 'Aplanar un PDF en línea, gratis y sin envíos — VellumPDF',
    description:
      'Aplanar un PDF fusiona formularios y anotaciones con la página: nada queda ya editable y todo se ve igual en cualquier lugar. Gratis, en su navegador.',
    h1: 'Aplanar un PDF',
    resume:
      'Aplanar un PDF fusiona los campos de formulario rellenados y las anotaciones con el contenido de cada página, para producir un documento fijo donde ya nada puede modificarse, desmarcarse o moverse por error — el uso clásico del aplanado de un PDF antes de archivar un formulario completado. La operación se aplica de una vez a todo el archivo y se realiza íntegramente en su navegador, sin enviarlo a un servidor; un PDF protegido con contraseña debe desbloquearse antes. Aplanar un PDF no es lo mismo que protegerlo: copiar el texto e imprimir siguen siendo posibles. El resultado no es reversible, conserve el original si el formulario aún debe modificarse.',
  },
  {
    path: '/outils/reparer',
    title: 'Reparar un PDF dañado, gratis, en línea — VellumPDF',
    description:
      'Reconstruye la estructura interna de un PDF dañado — tabla de referencias rehecha — para que vuelva a abrirse. Tratamiento local, gratis.',
    h1: 'Reparar un PDF',
    resume:
      'VellumPDF analiza un PDF que ya no se abre o muestra un error, y reconstruye su tabla de referencias internas para producir un archivo de nuevo válido. El contenido recuperable — texto e imágenes — se preserva en la medida de lo posible durante la operación. La reparación se realiza íntegramente en su navegador, sin enviar el documento dañado a un servidor.',
  },
  {
    path: '/outils/ameliorer-scan',
    title: 'Mejorar la calidad de un PDF escaneado o borroso, gratis — VellumPDF',
    description:
      'Mejore la calidad de un PDF escaneado, borroso o fotografiado: sin sombras, fondo blanco, texto más nítido, página enderezada. Gratis, sin enviar el archivo.',
    h1: 'Mejorar la calidad de un PDF escaneado',
    resume:
      'Una página fotografiada con sombra, un escaneo borroso o una fotocopia pálida vuelven a ser legibles, y usted ve el resultado antes de generarlo. La herramienta estima el color del papel zona por zona y devuelve cada una al blanco, mientras que un ajuste de contraste corriente ennegrece la parte oscura. Las fotos y los bloques de color impresos en la página se conservan. El tratamiento se realiza íntegramente en su navegador, sin que ninguna página se envíe a un servidor.',
  },
  {
    path: '/outils/pages-blanches',
    title: 'Eliminar las páginas en blanco de un PDF, gratis — VellumPDF',
    description:
      'Detecte las páginas vacías de un PDF escaneado y elimínelas de una vez. Sensibilidad ajustable para ignorar el ruido del escáner. Gratis y local.',
    h1: 'Eliminar las páginas en blanco',
    resume:
      'VellumPDF examina cada página de un PDF escaneado, mide la proporción de su superficie realmente entintada ignorando una franja en los bordes — donde un alimentador deja una sombra o un borde oscuro — y presenta las páginas vacías ya marcadas en una cuadrícula de miniaturas. Un control de sensibilidad desplaza el límite entre «página en blanco» y «página casi vacía», y cada casilla se puede modificar a mano antes de exportar. Las páginas conservadas se copian tal cual, sin rasterizar ni recomprimir: el texto, la calidad y el tamaño originales quedan intactos. Todo lo calcula su navegador, ninguna página se envía a un servidor.',
  },
  {
    path: '/outils/pages-en-double',
    title: 'Detectar páginas duplicadas en un PDF, gratis — VellumPDF',
    description:
      'Encuentre las páginas escaneadas dos veces en un PDF y conserve solo un ejemplar. Comparación visual y textual, tolerancia ajustable. Gratis, sin subirlo.',
    h1: 'Detectar páginas duplicadas',
    resume:
      'VellumPDF calcula una huella visual de cada página — una firma de 64 bits deducida de las frecuencias bajas de la imagen, insensible al ruido del escáner y a un desplazamiento de unos milímetros — y luego agrupa las páginas cuyas huellas coinciden. Cuando el documento tiene una capa de texto, esta también se compara, lo que evita confundir dos ejemplares de un mismo formulario rellenados de forma distinta. Los grupos se muestran uno junto a otro: se conserva la primera aparición, las siguientes se proponen para eliminar y siguen pudiendo desmarcarse. El archivo producido conserva las páginas originales sin recomprimirlas, y el análisis se realiza íntegramente en su navegador.',
  },
  {
    path: '/outils/redresser',
    title: 'Enderezar un PDF escaneado torcido, gratis — VellumPDF',
    description:
      'Enderece las páginas escaneadas torcidas, giradas o al revés, página por página y sin rasterizar. Gratis, en su navegador, sin subir nada.',
    h1: 'Enderezar un PDF escaneado',
    resume:
      'VellumPDF determina el sentido de lectura de cada página de un escaneo: la distribución de las líneas de texto indica primero si la página está tumbada o en pie, y luego la forma en que la tinta se reparte dentro de las líneas indica si está del derecho o al revés; solo en caso de duda, el reconocimiento de texto decide entre las dos posibilidades. La rotación propuesta se muestra en cada miniatura, ya aplicada en la vista previa, y un clic la gira un cuarto de vuelta más. La corrección se inscribe en el PDF como una instrucción de visualización: nada se rasteriza, no se pierde calidad y la operación sigue siendo reversible. Una página sin texto — foto, ilustración, página en blanco — no ofrece ninguna línea que medir y queda sin cambios. Los modelos de reconocimiento y el renderizado se sirven desde su dispositivo: el documento nunca se transmite. La inclinación de un escaneo ligeramente torcido se mide con una precisión de una vigésima de grado y se corrige girando el contenido de la página dentro del PDF, sin convertirlo en imagen.',
  },
  {
    path: '/outils/scanner',
    title: 'Escanear un PDF gratis con el teléfono — VellumPDF',
    description:
      'Fotografíe sus páginas con la cámara de su teléfono y obtenga un PDF de varias páginas, sin aplicación ni envío del archivo a un servidor.',
    h1: 'Escanear con la cámara',
    resume:
      'VellumPDF convierte la cámara de su teléfono o computadora en un escáner: cada página fotografiada se añade a una lista que puede reordenar o retocar antes de generar el PDF. Una opción limpia automáticamente el fondo y el contraste de las fotos, como un escáner real. Si la cámara no está disponible, la importación directa de una foto la sustituye. Ninguna imagen sale de su dispositivo: todo el procesamiento tiene lugar en el navegador.',
  },
  {
    path: '/outils/rechercher',
    title: 'Buscar una palabra en varios PDF, gratis — VellumPDF',
    description:
      'Indexe una carpeta de PDF en su navegador y busque un nombre, un importe o una fecha en todos los archivos a la vez. Nada se envía, gratis.',
    h1: 'Buscar en varios PDF',
    resume:
      'VellumPDF lee el texto de cada página de una carpeta de PDF depositada en el navegador y lo organiza en un índice IndexedDB, propio de ese dispositivo. Una búsqueda insensible a mayúsculas y acentos localiza después un nombre, un importe o una fecha en todos los documentos a la vez, con un fragmento resaltado por página. El índice solo contiene el texto: los archivos en sí nunca se copian, y mucho menos se envían a un servidor, y un botón lo borra por completo cuando lo desee. Una página sin texto — un escaneo no reconocido — se cuenta y se señala en lugar de ignorarse en silencio.',
  },
  {
    path: '/outils/pdf-vers-word',
    title: 'Convertir un PDF a Word gratis, sin enviarlo — VellumPDF',
    description:
      'Convierta un PDF a Word editable: títulos, párrafos, negrita y cursiva deducidos del texto. Conversión local y gratuita, sin enviar el archivo.',
    h1: 'PDF a Word',
    resume:
      'VellumPDF convierte un documento PDF en un archivo Word (.docx) directamente editable en Word, LibreOffice o Pages. La herramienta recupera el texto del documento y deduce de él una estructura — niveles de título detectados por el tamaño de fuente, párrafos recompuestos, negrita y cursiva conservadas — y separa cada página del PDF con un salto de página. Se trata de una exportación del contenido y no de una copia del maquetado: columnas, tablas, imágenes y posicionamiento exacto no se reproducen. La conversión la calcula su navegador, el archivo no se sube ni se guarda.',
  },
  {
    path: '/outils/pdf-vers-excel',
    title: 'Convertir un PDF a Excel gratis, en local — VellumPDF',
    description:
      'Extraiga las tablas de un PDF a un archivo Excel (.xlsx) o CSV, una hoja por página, separador a elegir. Detección local y gratis, sin subir nada.',
    h1: 'PDF a Excel',
    resume:
      'VellumPDF localiza las tablas de un documento PDF a partir de la posición de los textos en la página — los espacios que se repiten de una línea a otra dibujan las columnas — y las reproduce en un libro Excel (.xlsx), una hoja por página, o en un archivo CSV con el separador esperado por Excel. Los importes escritos con coma decimal, como 1234,50, se reconocen como números; los valores ambiguos se dejan como texto en lugar de convertirse mal. Una vista previa muestra las filas detectadas antes de la descarga, y un documento sin cuadrícula regular puede exportarse línea por línea. Todo se calcula en su dispositivo.',
  },
  {
    path: '/outils/pdf-vers-powerpoint',
    title: 'PDF a PowerPoint gratis, sin subir nada — VellumPDF',
    description:
      'Convierta un PDF a PowerPoint (.pptx): una diapositiva fiel por página, con el texto en las notas. Gratis y sin enviar el archivo.',
    h1: 'PDF a PowerPoint',
    resume:
      'VellumPDF convierte cada página elegida de un PDF en una diapositiva de PowerPoint con el formato de la página, como imagen nítida: fuentes, gráficos y maquetación quedan idénticos. El texto no se puede editar en la diapositiva, pero se copia en las notas del orador, donde sigue siendo legible y buscable. Todo se calcula en su navegador, sin servidor.',
  },
  {
    path: '/outils/office-vers-pdf',
    title: 'Convertir Word o Excel a PDF gratis — VellumPDF',
    description:
      'Transforme sus archivos .docx, .xlsx y .pptx en PDF con texto seleccionable, en su navegador. Gratis, sin cuenta, sin subir el documento.',
    h1: 'Office a PDF',
    resume:
      'VellumPDF convierte un documento Word (.docx), un libro Excel (.xlsx) o una presentación PowerPoint (.pptx) en PDF sin pasar por un servidor. El archivo se lee tal como está escrito — párrafos, títulos, negrita y cursiva, listas, tablas, imágenes, hojas de cálculo, diapositivas — y se recompone en un PDF con texto real: seleccionable, buscable y ligero, nunca una captura de pantalla de las páginas. El maquetado se reconstruye y no se copia: una carta, un informe, una tabla o una presentación sobria salen fieles, una plantilla compleja se mueve. Los encabezados y pies de página aparecen en cada página, con los números de página; las notas se agrupan al final; lo que no se conserva — gráficos, formas flotantes — se lista tras la conversión en lugar de omitirse. Los formatos antiguos .doc, .xls y .ppt no son compatibles: hay que volver a guardarlos antes en el formato actual. Varios archivos pueden convertirse de una vez y recuperarse en un ZIP. También se aceptan los formatos OpenDocument de LibreOffice (.odt, .ods, .odp), el Markdown y el texto plano.',
  },
  {
    path: '/outils/odt-vers-pdf',
    title: 'Convertir ODT a PDF gratis (LibreOffice) — VellumPDF',
    description:
      'Convierta archivos .odt, .ods y .odp en PDF con texto seleccionable, encabezados, pies de página y marcadores incluidos. Gratis, sin subir nada.',
    h1: 'ODT a PDF',
    resume:
      'VellumPDF convierte un texto (.odt), una hoja de cálculo (.ods) o una presentación (.odp) en formato OpenDocument, el de LibreOffice, OpenOffice y Collabora, en PDF, sin instalar programas ni enviar el archivo. Estilos, títulos, listas numeradas, tablas, imágenes y enlaces se leen en el documento y se recomponen en un PDF con texto real, seleccionable y buscable. Los encabezados y pies de página, con los números de página, se conservan; las notas al pie se agrupan al final; los títulos se convierten en marcadores. Los gráficos, las fórmulas y las formas dibujadas no se conservan: lo que falta se enumera tras la conversión.',
  },
  {
    path: '/outils/markdown-vers-pdf',
    title: 'Convertir Markdown a PDF gratis — VellumPDF',
    description:
      'Convierta un archivo .md o Markdown pegado en PDF: títulos como marcadores, tablas, código, listas de tareas, enlaces pulsables. Sin enviar nada.',
    h1: 'Markdown a PDF',
    resume:
      'VellumPDF compone en PDF un archivo Markdown (.md), o un texto pegado, directamente en el navegador. Se entiende la sintaxis de GitHub: títulos, listas y listas de tareas, tablas alineadas, citas, bloques de código en fuente monoespaciada, texto tachado, enlaces pulsables. Usted elige el tamaño del papel (A4, Letter, A5), la orientación, los márgenes, la fuente (Helvetica, Times, Courier), el tamaño del texto y la numeración de páginas; los títulos se convierten en los marcadores del PDF. Las imágenes citadas por una ruta se incluyen si las suelta con el archivo; las imágenes en línea no se descargan.',
  },
  {
    path: '/outils/nettoyer-texte-ia',
    title: 'Limpiar un texto de IA: quitar rastros de ChatGPT — VellumPDF',
    description:
      'Quite caracteres invisibles, restos de Markdown, rastreadores utm y frases de chatbot de un texto de IA. Cada corrección se deshace. Gratis, sin enviar nada.',
    h1: 'Limpiar un texto de IA',
    resume:
      'VellumPDF limpia un texto copiado de ChatGPT, Claude, Gemini o Copilot, directamente en el navegador. Quita los caracteres invisibles (espacios de ancho cero, guiones blandos, marcas de dirección de escritura), sustituye los espacios especiales mal colocados y las letras cirílicas o griegas coladas en palabras latinas, borra los restos de Markdown (#, **, viñetas), las referencias a fuentes huérfanas como 【4:0†source】 o [1], los parámetros de seguimiento como utm_source=chatgpt.com, las etiquetas de fuentes copiadas con la respuesta y las frases de bienvenida o de cierre del chatbot. Cada corrección queda en una lista y se deshace con un clic. Las expresiones frecuentes en las IA se resaltan como indicios, sin puntuación: no se muestra ningún porcentaje de «escrito por una IA», porque esos detectores se equivocan demasiado a menudo.',
  },
  {
    path: '/outils/epub-vers-pdf',
    title: 'Convertir EPUB a PDF gratis — VellumPDF',
    description:
      'Convierta un libro electrónico EPUB en un PDF paginado: capítulos, imágenes, índice como marcadores. Gratis, sin enviar el libro.',
    h1: 'EPUB a PDF',
    resume:
      'VellumPDF convierte un libro electrónico en formato EPUB en un PDF paginado, directamente en el navegador. Los capítulos se conservan en orden de lectura, con sus títulos, párrafos, listas, tablas, imágenes y enlaces; el índice del libro se convierte en el índice con enlaces del PDF. Usted elige el formato (A5 por defecto, como un libro de bolsillo, o A4 y Letter), la orientación, los márgenes, la fuente (Times, Helvetica, Courier), el tamaño del texto y la numeración de las páginas. El diseño propio de la editorial no se conserva, y un libro protegido con DRM no se puede convertir. El archivo no sale de su dispositivo.',
  },
  {
    path: '/outils/rtf-vers-pdf',
    title: 'Convertir RTF a PDF gratis — VellumPDF',
    description:
      'Convierta un documento RTF de WordPad, TextEdit o Word en un PDF con texto real: formato, tablas, imágenes. Gratis, sin subir el archivo.',
    h1: 'RTF a PDF',
    resume:
      'VellumPDF convierte un documento en formato RTF (Rich Text Format), el de WordPad, TextEdit y muchos programas de gestión, en PDF, sin instalar programas ni enviar el archivo. El documento se lee tal como está escrito — fuentes, negrita, cursiva, subrayado, colores, alineaciones, sangrías, listas, tablas sencillas, imágenes y enlaces — y se vuelve a componer en un PDF con texto real, seleccionable y buscable. El diseño se reconstruye: una carta o una nota salen fieles, una maqueta elaborada se desplaza. Se pueden convertir varios archivos a la vez.',
  },
  {
    path: '/outils/numerotation-bates',
    title: 'Numeración Bates gratis para sus PDF — VellumPDF',
    description:
      'Coloque un sello Bates continuo (prefijo + contador) en uno o varios PDF, para la producción de documentos. Tratamiento local, gratis, sin enviar nada.',
    h1: 'Numeración Bates',
    resume:
      'VellumPDF coloca un identificador Bates continuo — prefijo, contador de cifras fijas, sufijo opcional — en cada página de uno o varios PDF, en el orden en que clasifica sus documentos. El contador continúa sin interrupción de un archivo al siguiente, como exige una producción de documentos en un bufete de abogados, y una vista previa muestra el primer y el último número de cada archivo antes de confirmar. La numeración se calcula directamente en su navegador: sus documentos, a veces confidenciales, nunca pasan por un servidor.',
  },
  {
    path: '/outils/diviser-par-taille',
    title: 'Dividir un PDF por tamaño (MB), gratis — VellumPDF',
    description:
      'Divida un PDF en varias partes por debajo de un tamaño máximo (5, 10, 20, 25 MB), para superar los límites de los adjuntos. Tratamiento local.',
    h1: 'Dividir un PDF por tamaño',
    resume:
      'VellumPDF divide un PDF voluminoso en varios archivos, cada uno por debajo del tamaño máximo que usted elija, en MB — 10 MB por defecto, el límite más habitual para un adjunto de correo. Cada parte se mide sobre el archivo realmente exportado, no se estima, y se entrega en un archivo ZIP con el número de páginas y el peso de cada parte. Una página aislada demasiado pesada para caber sola bajo el límite forma su propia parte y queda señalada. La división se calcula en su navegador, sin que el documento salga de su dispositivo.',
  },
  {
    path: '/outils/signets',
    title: 'Marcadores PDF gratis: índice con enlaces — VellumPDF',
    description:
      'Lea, renombre y reorganice los marcadores de un PDF, o cree un índice desde cero. Gratis, en su navegador, sin ningún envío.',
    h1: 'Marcadores e índice de un PDF',
    resume:
      'VellumPDF abre el índice de un documento PDF y lo hace modificable: cada marcador puede renombrarse, apuntar a otra página, sangrarse un nivel, moverse o eliminarse. Un documento sin índice parte de una lista vacía, a la que usted añade sus propias entradas para obtener un esquema con enlaces — práctico en un informe, una memoria o un contrato de varias decenas de páginas. El archivo guardado conserva su texto, sus imágenes y sus fuentes: solo se reescribe el árbol de marcadores. Tanto la lectura como la escritura se hacen en su dispositivo, el documento nunca se transmite a un servidor.',
  },
  {
    path: '/outils/table-des-matieres',
    title: 'Crear un índice de PDF gratis — VellumPDF',
    description:
      'VellumPDF detecta los títulos de un PDF por el tamaño de fuente y su numeración, propone una jerarquía editable y la escribe como marcadores y página impresa.',
    h1: 'Crear un índice',
    resume:
      'VellumPDF analiza la capa de texto de un PDF para detectar sus títulos: tamaño de fuente mayor que el cuerpo del texto, negrita, numeración («1.», «1.2», «Artículo 3»), posición en la parte superior de la página. De ahí surge una jerarquía de dos o tres niveles, totalmente editable — renombrar, cambiar de nivel, eliminar, añadir una entrada — antes de escribirse en el documento como marcadores con enlaces. Una opción añade además, al inicio del archivo, una página de índice impresa con cada título y su número de página, desplazado según las páginas insertadas. El análisis y la escritura se hacen íntegramente en su navegador.',
  },
  {
    path: '/outils/pieces-jointes',
    title: 'Gestionar los adjuntos de un PDF, gratis — VellumPDF',
    description:
      'Liste, extraiga, añada o retire los archivos integrados en un PDF (nombre, peso, tipo, descripción). Tratamiento totalmente local, sin envíos.',
    h1: 'Adjuntos del PDF',
    resume:
      'VellumPDF lee el mecanismo de adjuntos de un PDF (el que usan las facturas electrónicas o los expedientes jurídicos para incorporar sus anexos) y elabora su lista: nombre, peso, tipo y descripción de cada archivo. Cada documento se extrae individualmente o todos juntos en un ZIP; nuevos archivos, de cualquier tipo, se añaden con solo depositarlos, y un adjunto existente se retira con un clic. Nada se envía a un servidor: tanto la lectura como la escritura del PDF ocurren en su dispositivo.',
  },
  {
    path: '/outils/inspecter',
    title: 'Control de un PDF antes de enviarlo, gratis — VellumPDF',
    description:
      'Censura fallida, versiones anteriores, metadatos, enlaces con rastreadores, restos de IA, scripts: un informe antes de enviar un PDF. Nada sale del dispositivo.',
    h1: 'Control antes del envío',
    resume:
      'Antes de enviar un PDF, VellumPDF le dice en un solo informe lo que el documento revela sin que su autor lo sepa, sin modificar nada: texto todavía legible bajo un rectángulo negro, versiones anteriores conservadas por un guardado incremental y el texto que contenían, metadatos (autor, aplicación, fechas), enlaces con rastreadores (parámetros de campaña, identificadores de clic, enlaces reescritos por un filtro de correo), restos técnicos de un asistente de IA, JavaScript y acciones automáticas, texto invisible o fuera de la página, adjuntos, campos de formulario, capas opcionales, anotaciones y sus autores, cifrado. No se calcula ninguna puntuación «escrito por una IA». Cada punto enlaza con la herramienta de VellumPDF que lo corrige, y el informe se descarga en PDF con la huella SHA-256 del archivo controlado. El control se realiza íntegramente en su navegador: el documento nunca se envía.',
  },
  {
    path: '/outils/accessibilite',
    title: 'Comprobar la accesibilidad de un PDF, gratis — VellumPDF',
    description:
      'Informe punto por punto: título, idioma, texto real o escaneo, etiquetas, textos alternativos, contraste, restricciones. Nada se modifica ni se envía.',
    h1: 'Control de accesibilidad',
    resume:
      'VellumPDF lee un PDF y dice lo que una persona invidente percibirá de él: si el documento tiene un título y pide mostrarlo, si declara su idioma, si contiene texto real o solo la imagen de un escaneo, si está etiquetado para un lector de pantalla, si sus imágenes tienen texto alternativo, si sus títulos están jerarquizados, si sus campos de formulario tienen una descripción, si su contraste alcanza el ratio de 4,5:1 exigido por WCAG 2.1, y si sus restricciones permiten la extracción de texto con fines de accesibilidad. Cada punto en rojo enlaza con la herramienta de VellumPDF que lo corrige cuando existe una; el informe termina con la lista de lo que no comprueba, y se descarga como archivo de texto. El análisis se realiza íntegramente en su navegador: el documento nunca se transmite a un servidor.',
  },
  {
    path: '/outils/inventaire',
    title: 'Inventario de PDF gratis, exportar CSV y Excel — VellumPDF',
    description:
      'Deposite varios PDF y obtenga una tabla resumen (páginas, tamaño, formato, autor, cifrado, texto, adjuntos), exportable a CSV o Excel. Local.',
    h1: 'Inventario de PDF',
    resume:
      'VellumPDF analiza varios PDF a la vez y extrae una tabla: número de páginas, peso, formato de página, título, autor, fecha de creación, presencia de cifrado, presencia de una capa de texto y número de adjuntos. La tabla se exporta a CSV o a un libro Excel, práctico para clasificar un lote de documentos recibidos o archivados. Cada archivo lo lee directamente su navegador, sin transferencia a un servidor.',
  },
  {
    path: '/outils/niveaux-de-gris',
    title: 'Convertir un PDF a escala de grises, gratis — VellumPDF',
    description:
      'Pase un PDF en color a escala de grises para imprimir más barato: resolución a elegir, vista previa antes/después. Tratamiento local, sin subir nada.',
    h1: 'Convertir un PDF a escala de grises',
    resume:
      'VellumPDF retira el color de un documento PDF calculando la luminancia percibida de cada píxel, el método que preserva los contrastes originales — un logo verde y un fondo azul no acaban en el mismo gris. Se ofrecen tres resoluciones, de 150 ppp para la lectura en pantalla a 300 ppp para una impresión profesional, con una vista previa antes/después de la primera página. El documento producido está formado por imágenes: su texto deja de ser seleccionable, y un reconocimiento de caracteres permite volver a hacerlo buscable. La conversión la calcula su navegador, sin enviar el archivo a un servidor.',
  },
  {
    path: '/outils/retirer-filigrane',
    title: 'Quitar la marca de agua de un PDF, gratis — VellumPDF',
    description:
      'Elimine una marca de agua superpuesta a un PDF — sellos, avisos «BORRADOR», bloques repetidos — sin subir nada. Gratis y local.',
    h1: 'Quitar la marca de agua de un PDF',
    resume:
      'Quitar la marca de agua de un PDF, con VellumPDF, consiste en localizar lo que está superpuesto al documento — sellos, capas llamadas «Borrador» o «Marca de agua», bloques repetidos de forma idéntica en casi todas las páginas — y luego eliminarlo del flujo de contenido. Cada elemento detectado se muestra con su texto y las páginas afectadas: usted marca lo que debe eliminarse o quitarse, y una vista previa antes/después confirma el resultado antes de la descarga. Una marca de agua fusionada en la imagen de un documento escaneado ya no puede separarse ni quitarse. El análisis se calcula en su navegador, sin envío a un servidor, para documentos sobre los que usted tiene los derechos.',
  },
  {
    path: '/outils/signer-certificat',
    title: 'Firmar con certificado electrónico, gratis — VellumPDF',
    description:
      'Firme un PDF con su certificado (.p12/.pfx): firma PAdES calculada en su navegador. Firma electrónica avanzada — nunca cualificada ZertES/eIDAS.',
    h1: 'Firmar con certificado',
    resume:
      'Esta herramienta firma un PDF con el certificado que usted mismo aporta — un archivo .p12 o .pfx protegido por contraseña — analizado íntegramente en su navegador gracias a WebCrypto; la clave privada y la contraseña nunca salen de la página y se borran de la memoria una vez colocada la firma. El resultado es una verdadera firma criptográfica PAdES-B-B, un CMS/SignedData desprendido en SHA-256 integrado en el PDF, con una apariencia visible opcional en la página que elija (nombre, fecha, motivo, lugar). Un sellado de tiempo RFC 3161 (PAdES-B-T) está disponible como opción, desactivada por defecto: solo un resumen de 32 bytes de la firma transita entonces hacia una autoridad de sellado de tiempo, retransmitido por vellumpdf.ch — nunca el documento en sí. Con su propio certificado, el resultado es una firma electrónica avanzada, y no una firma cualificada en el sentido de la ley suiza sobre la firma electrónica (ZertES) o del reglamento europeo eIDAS: una firma cualificada exige un certificado cualificado alojado en un dispositivo seguro — tarjeta chip, HSM o un proveedor de confianza cualificado como Swisscom, SwissSign o QuoVadis — que un navegador no puede producir a partir de un archivo .p12. Esta herramienta es adecuada para documentos internos, correspondencia o contratos sin exigencia de forma particular, no para actos sujetos a la forma escrita del derecho suizo.',
  },
  {
    path: '/outils/verifier-signature',
    title: 'Verificar la firma de un PDF, gratis — VellumPDF',
    description:
      'VellumPDF lee cada firma de un PDF: firmante, fechas, algoritmo, integridad del contenido firmado — sin validar la cadena de certificación. Local, gratis.',
    h1: 'Verificar una firma',
    resume:
      'VellumPDF localiza cada campo de firma de un PDF y detalla, para cada uno: el nombre y la organización del firmante leídos en el certificado, la autoridad emisora, el periodo de validez del certificado, la hora de firma indicada en el documento y, si está presente, el sellado de tiempo RFC 3161 con el nombre de la autoridad de sellado, así como el algoritmo de huella utilizado. La herramienta comprueba si la firma criptográfica corresponde realmente al rango de bytes firmado — es decir, si el documento permaneció intacto para esa firma — y señala si se añadieron bytes después de ese rango, lo que indica un documento modificado tras la firma mediante actualización incremental, sin hablar nunca de falsificación. Se precisa el perfil de firma: PAdES o el antiguo formato PKCS#7. Límite asumido: un navegador no dispone de un almacén de autoridades de confianza, por lo que la cadena de certificación no puede validarse frente a una lista de autoridades reconocidas — la herramienta indica entonces que la cadena no pudo verificarse, nunca que sea inválida. Todo el cálculo se hace en su dispositivo, sin enviar el documento.',
  },
  {
    path: '/rectangle-noir',
    title: 'El rectángulo negro no esconde nada — VellumPDF',
    description:
      'Deposite un PDF censurado con rectángulo negro: VellumPDF muestra, en su navegador, el texto aún legible debajo. Gratis, sin cuenta, sin enviar nada.',
    h1: 'El rectángulo negro no esconde nada.',
    resume:
      'Un rectángulo negro colocado sobre un nombre, una nota o un importe no elimina el texto del archivo: es un dibujo añadido encima, ejecutado después del texto, que sigue siendo seleccionable y copiable debajo. Esta página lo demuestra sobre su propio documento: detecta las zonas oscuras, comprueba en el renderizado que son realmente opacas y luego muestra el texto que aún se esconde bajo ellas. El análisis lo calcula el navegador, sin enviarlo a un servidor, y el resultado remite a la censura que sí elimina de verdad la capa de texto.',
  },
]
