/**
 * Métadonnées des pages en portugais (title, description, h1, resume), même
 * ordre et mêmes chemins canoniques français que les blocs de seo.ts. Tenu à
 * part pour que seo.ts ne dépasse pas une taille lisible.
 */
import type { PageSeoDraft } from './seo.ts'

export const pagesSeoPtDraft: PageSeoDraft[] = [
  {
    path: '/mentions-legales',
    title: 'Aviso legal do VellumPDF — editor, hospedagem, direito',
    description:
      'Quem edita o VellumPDF, onde o site está hospedado, o que acontece com os seus documentos e que direito se aplica. Editor estabelecido em Carouge, Genebra.',
    h1: 'Aviso legal',
    resume:
      'O VellumPDF é editado pela DOGBE MULTISYSTEM, empresa individual estabelecida em Carouge, cantão de Genebra. Esta página indica a identidade completa do editor, o endereço postal, o endereço de contato, o provedor de hospedagem do site e o direito aplicável. Os documentos processados com o VellumPDF não são transmitidos nem armazenados: só os arquivos do próprio site ficam hospedados.',
  },
  {
    path: '/conditions',
    title: 'Condições gerais do VellumPDF — licença Cabinet, Suíça',
    description:
      'O que inclui a licença anual VellumPDF Cabinet, como ela é renovada e rescindida, o que o editor garante. Direito suíço, foro em Genebra.',
    h1: 'Condições gerais',
    resume:
      'As condições gerais de vellumpdf.ch regem o uso gratuito das ferramentas de PDF e a licença anual VellumPDF Cabinet: conteúdo da licença, preço em francos suíços cobrado pela Stripe, renovação anual com possibilidade de rescisão a qualquer momento antes do vencimento e sem custos, entrega por via eletrônica, limitação de responsabilidade ao valor da licença e foro em Genebra. O editor é a DOGBE MULTISYSTEM, empresa individual estabelecida em Carouge.',
  },
  {
    path: '',
    title: 'VellumPDF — PDF grátis, 100 % privado',
    description:
      'Ferramentas de PDF gratuitas e ilimitadas no seu navegador: juntar, ocultar, assinar, OCR. Os seus documentos nunca saem do seu dispositivo.',
    h1: 'Ferramentas PDF grátis',
    resume:
      'O VellumPDF é um conjunto de ferramentas de PDF cujo processamento acontece inteiramente no navegador do usuário. Juntar, dividir, converter, reconhecer texto, ocultar, assinar, criptografar e alterar o texto existente são executados localmente: nenhum arquivo é transmitido, salvo ou consultado por um servidor. As ferramentas são gratuitas, sem limite de tamanho e sem precisar criar uma conta.',
  },
  {
    path: '/outils',
    title: 'Ferramentas de PDF gratuitas e locais — VellumPDF',
    description:
      'Organize, converta, edite, proteja e otimize os seus PDF. Cada ferramenta funciona no seu navegador: sem envio de arquivos, sem espera, sem conta.',
    h1: 'Todas as ferramentas, nenhuma concessão.',
    resume:
      'O conjunto cobre a organização de páginas, a conversão, a edição, a proteção e a otimização de documentos PDF. Cada ferramenta é executada localmente no navegador, sem envio de arquivos nem cadastro.',
  },
  {
    path: '/tarifs',
    title: 'Preços: grátis para todos, licença opcional — VellumPDF',
    description:
      'Ferramentas gratuitas e ilimitadas. O VellumPDF Cabinet acrescenta a declaração de processamento local, a instalação em rede interna e suporte por escrito.',
    h1: 'Gratuito para você. Pago para quem precisa comprovar.',
    resume:
      'Todas as ferramentas do VellumPDF são gratuitas, sem cota e sem conta, porque o processamento acontece no dispositivo do usuário e não gera nenhum custo de servidor. A oferta paga, destinada a organizações sujeitas ao sigilo profissional, oferece uma declaração escrita de processamento local para o registro de atividades de tratamento (LPD/RGPD), uma versão instalável na rede interna, a identidade visual do cliente e suporte por escrito.',
  },
  {
    path: '/confidentialite',
    title: 'Privacidade: os seus arquivos ficam com você — VellumPDF',
    description:
      'O VellumPDF processa os PDF no seu navegador. Sem envio de arquivos, sem servidor, sem conservação. Verificável em dez segundos na aba Rede.',
    h1: 'Os seus documentos não nos dizem respeito.',
    resume:
      'As ferramentas do VellumPDF são escritas em JavaScript e WebAssembly, executadas pelo navegador do usuário. O programa viaja até o usuário, nunca o contrário: o documento permanece no dispositivo dele. Essa arquitetura elimina qualquer transferência de dados para um terceiro e pode ser verificada observando a aba Rede das ferramentas de desenvolvedor durante um processamento.',
  },
  {
    path: '/attestation',
    title: 'Ficha de tratamento de PDF para o registro RGPD — VellumPDF',
    description:
      'Gere grátis uma ficha que descreve o processamento local dos seus PDF, para incluir no seu registro. Produzida no seu navegador, em segundos.',
    h1: 'Um registro exige uma resposta.',
    resume:
      'Esta página gera uma ficha de tratamento que descreve o uso do VellumPDF: operações executadas localmente, nenhum destinatário, nenhuma transferência para fora da Suíça, nenhuma conservação. O documento é gerado no navegador e pode ser incluído no registro de atividades de tratamento. Ele descreve o funcionamento da ferramenta e não constitui nem aconselhamento jurídico nem uma certificação.',
  },
  {
    path: '/faq',
    title: 'Perguntas frequentes — VellumPDF',
    description:
      'Os seus arquivos são enviados a um servidor? É mesmo gratuito? A ocultação é definitiva? As respostas, sem rodeios.',
    h1: 'Tudo o que você se pergunta.',
    resume:
      'As respostas às perguntas comuns sobre o processamento local, a gratuidade, os limites de tamanho, o funcionamento off-line, a ocultação definitiva e o reconhecimento de texto sem serviços externos.',
  },
  {
    path: '/metiers/avocats',
    title: 'Ferramentas de PDF para advogados e cartórios — VellumPDF',
    description:
      'Oculte um documento, compare dois contratos, assine uma escritura sem que nada saia do escritório. Processamento local, compatível com o sigilo.',
    h1: 'O sigilo profissional não se terceiriza.',
    resume:
      'Os escritórios que usam uma suíte de PDF on-line comum confiam os documentos dos clientes a um fornecedor externo, o que constitui um tratamento de dados que precisa ser documentado. O VellumPDF executa a ocultação, a junção de processos, a comparação de versões e a assinatura diretamente no posto de trabalho, o que elimina esse tratamento por um terceiro. O VellumPDF não é aconselhamento jurídico nem uma certificação e não substitui o registro do escritório.',
  },
  {
    path: '/metiers/fiduciaires',
    title: 'Ferramentas de PDF para fiduciárias e contadores — VellumPDF',
    description:
      'Processe cinquenta faturas de uma vez, reconheça o texto de comprovantes digitalizados, arquive — sem que os dados financeiros saiam do escritório.',
    h1: 'As contas dos seus clientes ficam em casa.',
    resume:
      'As fiduciárias lidam com grandes volumes de documentos nominativos e financeiros. O VellumPDF permite o processamento em lote, o reconhecimento de texto, a compressão e a extração de páginas no posto de trabalho, sem enviar arquivos a um fornecedor. O VellumPDF não oferece aconselhamento jurídico nem uma certificação.',
  },
  {
    path: '/metiers/ressources-humaines',
    title: 'Ferramentas de PDF para RH e folha de pagamento — VellumPDF',
    description:
      'Holerites, atestados de trabalho, dossiês de candidatura: oculte, corrija e proteja sem enviar esses dados pessoais a um serviço on-line.',
    h1: 'O dossiê de RH mais discreto é aquele que não vai a lugar nenhum.',
    resume:
      'Os departamentos de RH lidam com dados pessoais sensíveis. O VellumPDF permite ocultar um dossiê, corrigir um atestado de trabalho, dividir um lote de holerites e proteger um envio, tudo no posto de trabalho, sem transmissão a um fornecedor externo.',
  },
  {
    path: '/metiers/sante',
    title: 'Ferramentas de PDF para consultórios e seguros — VellumPDF',
    description:
      'Oculte um laudo antes de enviá-lo, torne pesquisável um laudo digitalizado, monte um prontuário — sem que nenhum dado de saúde saia do consultório.',
    h1: 'O sigilo médico não termina na porta do consultório.',
    resume:
      'Os dados de saúde estão entre os mais sensíveis. O VellumPDF executa a ocultação, o reconhecimento de texto, a montagem e a proteção de documentos no dispositivo do profissional, sem transmissão a um serviço externo. O VellumPDF não oferece nenhum conselho médico nem certificação.',
  },
  {
    path: '/etude',
    title: 'Para onde vão os seus PDF? Medição de rede — VellumPDF',
    description:
      'Depositamos um mesmo PDF no iLovePDF, no PDF2Go e no PDF24 registrando o tráfego de rede: o arquivo sai já no depósito, para servidores alemães.',
    h1: 'Para onde vão os seus PDF?',
    resume:
      'Estudo de medição de rede feito em 29 de agosto de 2026 a partir da Suíça. Um mesmo PDF de teste sintético foi depositado na ferramenta de compressão de vários serviços de PDF on-line, em um navegador instrumentado que registrava cada requisição de saída. Resultados: o iLovePDF transmite o arquivo para api110.ilovepdf.com (OVH, Alemanha) já no depósito, antes de qualquer clique; o PDF2Go para www12.pdf2go.com (Hetzner, Nuremberg) com uma requisição simultânea ao Microsoft Clarity; o PDF24 para filetools14.pdf24.org (Hetzner, Nuremberg) apesar do aviso «Secure» exibido. O Smallpdf não pôde ser medido com este método e não entra na conclusão. O VellumPDF, no mesmo teste, não emite nenhuma requisição de rede: o processamento é executado no dispositivo. A exclusão anunciada por esses serviços acontece depois da transmissão, não no lugar dela.',
  },
  {
    path: '/alternatives',
    title: 'Alternativa ao iLovePDF, Smallpdf e Adobe — VellumPDF',
    description:
      'Os mesmos gestos — juntar, comprimir, converter, assinar — mas os seus arquivos nunca saem do seu dispositivo. Comparação honesta com as suítes on-line.',
    h1: 'As mesmas ferramentas. Outro caminho para os seus arquivos.',
    resume:
      'Esta página compara o VellumPDF com as suítes de PDF on-line — iLovePDF, Smallpdf, Adobe Acrobat on-line, PDF24. A diferença não é a qualidade, mas a arquitetura: esses serviços enviam o arquivo aos seus servidores e depois o apagam após um prazo, enquanto o VellumPDF executa o processamento no navegador, no dispositivo, sem transmissão. Consequências: sem conta, sem cota, sem marca d’água, funcionamento off-line e uma verificação possível simplesmente desligando a conexão.',
  },
  {
    path: '/bourse',
    title: 'Dossiê de bolsa em PDF: ocultar, juntar, entregar — VellumPDF',
    description:
      'Um extrato bancário diz mais que o saldo pedido. Oculte o que não é pedido, reúna os documentos de cada pessoa em um único PDF, cumpra o prazo. Grátis.',
    h1: 'Para uma bolsa, primeiro é preciso mostrar a conta bancária.',
    resume:
      'Bolsa de estudos, auxílio-moradia, subsídio cantonal: o formulário pede apenas um saldo ou uma linha e, para comprová-lo, exige um extrato bancário completo, a declaração de imposto dos pais, às vezes uma sentença de divórcio. Os documentos vêm de várias pessoas, em vários formatos, com um prazo cantonal que não se prorroga. Esses três casos se resolvem no navegador, sem conta e sem cota — e nada disso sai do seu dispositivo.',
  },
  {
    path: '/memoire',
    title: 'TCC em PDF/A: juntar, numerar, converter — VellumPDF',
    description:
      'Corpo, anexos, declaração assinada: um único arquivo, uma paginação contínua, um sumário correto e o PDF/A que a biblioteca exige. Grátis, sem conta.',
    h1: 'A entrega do TCC é amanhã de manhã, em um único PDF/A.',
    resume:
      'O corpo do texto, os anexos, a declaração de autenticidade assinada e o certificado de estágio digitalizado: quatro documentos redigidos em momentos diferentes, que precisam ser reunidos em um único arquivo antes do envio. A secretaria ou a biblioteca costuma pedir um PDF/A para o arquivamento, uma paginação contínua e um sumário que corresponda às páginas reais — três exigências que um editor de texto não resolve sozinho. Tudo isso acontece aqui no navegador, sem conta e sem enviar nada a um servidor.',
  },
  {
    path: '/logement',
    title: 'Dossiê de aluguel em PDF, pronto para reenviar — VellumPDF',
    description:
      'Documento de identidade fotografado torto, dez imobiliárias para enviar, um tamanho máximo por e-mail. Endireite, reúna, oculte o que sobra. Grátis.',
    h1: 'Um dossiê de aluguel se prepara uma vez e se envia dez vezes.',
    resume:
      'Na Suíça, o mesmo dossiê de aluguel é enviado a várias imobiliárias em poucos dias: documento de identidade, holerites, certidão do registro de execuções, às vezes uma declaração do empregador. Esses documentos são sensíveis, precisam caber em um único PDF abaixo de um tamanho preciso, e se preparam de uma vez por todas em vez de a cada envio. Três momentos concretos, resolvidos no navegador — os seus documentos não vão a lugar nenhum.',
  },
  {
    path: '/candidature',
    title: 'Dossiê de candidatura em PDF: recusado, a juntar — VellumPDF',
    description:
      'O portal recusa o seu dossiê? Comprima, divida abaixo do limite, reúna os documentos em um único PDF e oculte o que sobra. Grátis, sem conta.',
    h1: 'O portal recusa o seu dossiê às 23h40.',
    resume:
      'Candidatura, bolsa, admissão, pedido de estágio ou de moradia: três recusas se repetem sem parar nas plataformas de envio — o arquivo é volumoso demais, só um PDF é aceito quando há vários documentos, ou é pedido esconder informações não solicitadas. O VellumPDF resolve os três no navegador, sem conta e sem cota: compressão, divisão abaixo de um limite medido e não estimado, junção na ordem exigida, numeração de páginas, ocultação que remove de verdade o texto do arquivo produzido e conversão para PDF/A quando o envio exige. Os comprovantes não saem do dispositivo.',
  },
  {
    path: '/etudiants',
    title: 'PDF grátis para estudantes, sem conta nem cota — VellumPDF',
    description:
      'Comprima um trabalho pesado, um TCC com anexos, torne pesquisável uma apostila digitalizada. Grátis, sem cadastro, e nada sai do seu dispositivo.',
    h1: 'A entrega da meia-noite não deveria depender de um servidor.',
    resume:
      'O VellumPDF reúne ferramentas de PDF gratuitas, sem conta, sem cota diária e sem marca d’água, pensadas para as situações reais de um estudante: um envio que recusa um arquivo pesado demais, anexos a juntar na véspera de uma entrega, uma apostila digitalizada em que a busca não funciona. O processamento é executado no navegador, o que explica a ausência de limites: não há nenhum servidor a financiar. O TCC, as apostilas e o contrato de estágio permanecem no dispositivo do estudante.',
  },
  {
    path: '/ecoles',
    title: 'PDF para escolas e professores, sem enviar arquivos — VellumPDF',
    description:
      'Anonimize uma prova, imprima duas páginas por folha, monte o dossiê de um aluno. Nada a instalar: nenhum dado de aluno sai da máquina.',
    h1: 'As provas dos seus alunos não precisam sair da escola.',
    resume:
      'O VellumPDF coloca ferramentas de PDF à disposição de uma escola sem instalar nada nos computadores: basta um navegador atualizado, mesmo em máquinas bloqueadas. Os documentos dos alunos — boletins, atestados, fichas de matrícula, avaliações — são processados localmente, o que elimina a transferência a um fornecedor e, portanto, o operador que seria preciso incluir no registro de atividades de tratamento. As ferramentas são gratuitas e sem cota; a licença Cabinet acrescenta uma declaração escrita e uma instalação na rede interna.',
  },
  {
    path: '/outils/lire',
    title: 'Abrir um PDF grátis, sem enviá-lo — VellumPDF',
    description:
      'Leitor de PDF gratuito que abre os seus documentos no navegador: zoom, rotação, busca, impressão, senha. Nenhum arquivo é enviado a um servidor.',
    h1: 'Ler um PDF',
    resume:
      'O VellumPDF abre um documento PDF diretamente no navegador, sem programa a instalar nem conta a criar: páginas exibidas uma a uma, miniaturas de navegação, zoom, ajuste à largura ou à página inteira, rotação da visualização e busca de texto em todo o documento. Os arquivos protegidos por senha abrem digitando-a, e o documento original pode ser impresso ou baixado como está. A abertura e a exibição são calculadas pelo seu dispositivo: o arquivo não é enviado, salvo nem consultado por um servidor.',
  },
  {
    path: '/outils/formulaire',
    title: 'Preencher um formulário PDF grátis, sem enviá-lo — VellumPDF',
    description:
      'Complete os campos de um formulário PDF no seu navegador e depois bloqueie as respostas. Os seus dados pessoais nunca saem do seu dispositivo.',
    h1: 'Preencher um formulário PDF',
    resume:
      'O VellumPDF abre os campos de um formulário PDF — texto, caixas, botões de opção, listas suspensas — e permite completá-los diretamente no navegador. Uma opção bloqueia depois as respostas, para que o documento enviado não possa mais ser alterado. Formulários administrativos, contratos, questionários de RH: os dados digitados ficam no seu dispositivo, nenhum servidor os vê passar.',
  },
  {
    path: '/outils/modifier-texte',
    title: 'Editar o texto de um PDF grátis, sem enviá-lo — VellumPDF',
    description:
      'Corrija o texto já escrito em um PDF: clique em um trecho e reescreva-o. O texto anterior é removido de verdade do arquivo. Grátis, no seu navegador.',
    h1: 'Editar o texto de um PDF',
    resume:
      'O VellumPDF permite corrigir o texto existente de um documento PDF sem programa a instalar. Cada trecho detectado fica editável: você clica nele, reescreve, e o texto original é removido do arquivo produzido em vez de simplesmente coberto. O processamento acontece inteiramente no seu navegador: o documento nunca é transmitido a um servidor.',
  },
  {
    path: '/outils/caviarder',
    title: 'Ocultar texto em PDF de verdade, grátis — VellumPDF',
    description:
      'Ocultar texto em um PDF é remover o texto do arquivo, não cobri-lo com um retângulo preto. O VellumPDF faz isso no seu navegador, sem envio nem conta.',
    h1: 'Ocultar texto em um PDF',
    resume:
      'Ocultar texto em um PDF consiste em remover um trecho, não em cobri-lo com um retângulo preto: é o que o VellumPDF faz, inteiramente no navegador. Sobre a pré-visualização de cada página, você desenha um retângulo sobre a zona a esconder e confirma: o texto indicado desaparece do arquivo produzido, algo que um simples copiar e colar sobre a zona escurecida basta para comprovar. Um modo por padrão também propõe detectar de uma vez IBAN, número AVS, e-mail, telefone ou datas a ocultar, com revisão antes da confirmação. Um documento digitalizado é ocultado da mesma forma; a detecção automática, por outro lado, precisa de uma camada de texto, obtida se necessário pelo reconhecimento de caracteres. O arquivo nunca sai do seu dispositivo.',
  },
  {
    path: '/outils/ocr',
    title: 'OCR de PDF grátis, sem enviar o arquivo — VellumPDF',
    description:
      'OCR de PDF: o reconhecimento de texto torna o documento pesquisável e copiável, em mais de cem idiomas, grego, cirílico, árabe e chinês incluídos.',
    h1: 'Reconhecimento de texto (OCR)',
    resume:
      'Fazer o OCR de um documento é devolver a ele um texto que pode ser pesquisado e copiado: o VellumPDF faz isso a partir de um PDF digitalizado ou de uma simples foto em formato JPG ou PNG. O motor de reconhecimento é executado no navegador, com os seus arquivos hospedados no domínio do VellumPDF em vez de em um serviço de inteligência artificial externo, e produz um PDF pesquisável que mantém a diagramação original. São oferecidos mais de cem idiomas: francês, alemão, italiano, inglês, espanhol e português são servidos pelo VellumPDF, os demais (polonês, grego, russo, árabe, chinês, japonês…) baixam o modelo uma vez, no primeiro uso, do repositório público do projeto Tesseract; a camada de texto do PDF pesquisável vale para todas as escritas, e uma porcentagem de confiança acompanha o resultado, para sinalizar uma digitalização torta ou de baixa qualidade. O processamento é feito documento por documento; o arquivo não sai do seu dispositivo.',
  },
  {
    path: '/outils/deverrouiller',
    title: 'Desbloquear um PDF protegido, grátis — VellumPDF',
    description:
      'Remova a senha e as restrições de um PDF ao qual você tem acesso legítimo. Processamento local, sem enviar o arquivo.',
    h1: 'Desbloquear um PDF',
    resume:
      'Esta ferramenta remove a criptografia e as restrições de um documento PDF cuja senha você conhece ou do qual é o titular legítimo. A operação é feita no seu navegador, sem que o arquivo seja transmitido a um servidor.',
  },
  {
    path: '/outils/fusionner',
    title: 'Juntar PDF grátis, sem enviar arquivos — VellumPDF',
    description:
      'Junte PDF, imagens JPG ou PNG e arquivos Word ou Excel em um único PDF, na ordem escolhida. Grátis e ilimitado, sem que nada saia do seu dispositivo.',
    h1: 'Juntar PDF',
    resume:
      'Juntar, combinar ou mesclar vários PDF em um único documento serve para reunir um dossiê de candidatura, faturas ou digitalizações dispersas. No VellumPDF, deposite os seus arquivos, reordene-os com as setas da lista — ou ordene-os automaticamente por nome ou por data — e obtenha um único PDF nessa ordem. Não há limite de tamanho imposto, nem fila de espera, nem conta a criar, porque a montagem é calculada pelo seu próprio dispositivo em vez de por um servidor remoto. O arquivo resultante não mantém os metadados nem os marcadores dos documentos originais; recrie-os se precisar.',
  },
  {
    path: '/outils/pdf-a',
    title: 'Converter um PDF em PDF/A grátis, localmente — VellumPDF',
    description:
      'Conversão PDF/A-2B para arquivamento de longo prazo, em dois modos: conforme (norma ISO 19005-2 validada com o veraPDF) ou fiel, com o texto preservado.',
    h1: 'Converter para PDF/A',
    resume:
      'O VellumPDF prepara um documento para o arquivamento de longo prazo em formato PDF/A-2B, à escolha entre o modo conforme — páginas rasterizadas, conformidade ISO 19005-2 validada com o veraPDF — ou o modo fiel, que preserva o texto sem garantir a conformidade. A conversão é feita no seu dispositivo, sem que nenhum arquivo seja enviado a um servidor.',
  },
  {
    path: '/outils/monter-un-dossier',
    title: 'Montar um dossiê em PDF grátis, localmente — VellumPDF',
    description:
      'Reúna os seus documentos em um único PDF: página de rosto, sumário, paginação, marcadores e o tamanho máximo do portal. Nada sai do seu dispositivo.',
    h1: 'Montar um dossiê',
    resume:
      'O VellumPDF monta os documentos de um dossiê de candidatura, bolsa ou moradia em um único documento: cada peça é convertida em PDF — PDF, foto de celular, arquivo Word, Excel ou PowerPoint — e colocada na ordem escolhida, depois de uma página de rosto e, a partir de duas peças, de um sumário que dá o número de página real de cada uma. As páginas são numeradas, um marcador é colocado por documento, e o título é escrito nos metadados. Um perfil de portal aplica depois a sua restrição: se o arquivo ultrapassar o tamanho máximo registrado, o VellumPDF o comprime em níveis e indica qual escolheu; se faltar um documento obrigatório, ele se recusa a gerar o arquivo até que você peça explicitamente. Cada requisito de portal exibido indica o endereço da página onde foi lido e a data do levantamento. Tudo acontece no seu navegador: nenhum documento é enviado a um servidor.',
  },
  {
    path: '/outils/couper-en-deux',
    title: 'Dividir as páginas de um PDF ao meio, grátis — VellumPDF',
    description:
      'Separe as páginas duplas de um livro ou caderno digitalizado em páginas simples. Esquerda/direita ou em cima/embaixo, texto intacto, sem enviar nada.',
    h1: 'Dividir páginas ao meio',
    resume:
      'Um livro ou caderno digitalizado aberto gera uma página PDF que contém duas. O VellumPDF corta cada página em duas metades, esquerda e direita ou em cima e embaixo, na ordem de leitura escolhida, e pode cortar só as páginas em paisagem para deixar inteira uma capa digitalizada sozinha. Nenhuma imagem é recalculada: cada metade mantém o conteúdo original, o texto continua selecionável e o arquivo não sai do seu dispositivo.',
  },
  {
    path: '/outils/optimiser-web',
    title: 'Otimizar um PDF para a web (linearizar), grátis — VellumPDF',
    description:
      'Linearize um PDF para que a primeira página apareça num site antes do fim do download. Sem perda e sem enviar o arquivo.',
    h1: 'Otimizar um PDF para a web',
    resume:
      'Um PDF publicado num site costuma ser baixado inteiro antes de a primeira página aparecer. A linearização, também chamada «Fast Web View», reordena o arquivo para que o visualizador mostre a primeira página desde os primeiros bytes. O VellumPDF aplica-a com o qpdf, executado no seu navegador, e compacta o arquivo sem mexer no conteúdo, no texto nem nos marcadores.',
  },
  {
    path: '/outils/compresser',
    title: 'Comprimir PDF grátis, sem enviar o arquivo — VellumPDF',
    description:
      'Comprima um PDF e reduza o tamanho dele, no nível de qualidade que você escolher. Processamento local e gratuito: os seus arquivos não saem do dispositivo.',
    h1: 'Comprimir um PDF',
    resume:
      'Reduzir o tamanho de um PDF costuma servir para enviá-lo por e-mail ou cumprir o limite de um formulário on-line. O VellumPDF oferece quatro níveis: «Recomendado», o ajuste padrão, só recomprime as imagens pesadas demais e mantém o texto selecionável; «Leve» regrava o arquivo sem perda; «Equilibrado» e «Máximo» rasterizam cada página como imagem JPEG, o que reduz mais o peso, mas deixa o texto não selecionável — útil para uma digitalização, menos para um documento de texto. Ao contrário das ferramentas on-line comuns, nenhum arquivo é enviado a um servidor: comprimir um PDF de graça acontece inteiramente no seu navegador, sem conta nem limite de tamanho imposto.',
  },
  {
    path: '/outils/diviser',
    title: 'Dividir um PDF grátis, por intervalos de páginas — VellumPDF',
    description:
      'Divida um PDF por intervalos de páginas, página a página, em blocos regulares ou em páginas ímpares e pares. Processamento local, grátis e ilimitado.',
    h1: 'Dividir um PDF',
    resume:
      'O VellumPDF divide um documento PDF em vários arquivos distintos segundo os intervalos de páginas que você indicar, por exemplo páginas 1 a 3 em um arquivo e 4 a 10 em outro. Cada intervalo produz um PDF limpo, pronto para baixar na hora. A divisão é feita no seu navegador, sem transferir o documento a um servidor.',
  },
  {
    path: '/outils/extraire-pages',
    title: 'Extrair páginas de um PDF grátis — VellumPDF',
    description:
      'Selecione as páginas a manter em um PDF longo e exporte-as para um novo documento. Processamento totalmente local: nenhum arquivo passa por um servidor.',
    h1: 'Extrair páginas de um PDF',
    resume:
      'Esta ferramenta permite escolher, em um documento PDF às vezes volumoso, só as páginas úteis e exportá-las para um novo arquivo. A seleção é feita indicando as páginas antes de exportar. A extração é calculada pelo seu navegador, sem envio prévio do documento original.',
  },
  {
    path: '/outils/supprimer-pages',
    title: 'Excluir páginas de um PDF grátis — VellumPDF',
    description:
      'Escolha as páginas a retirar de um PDF; as demais são mantidas na ordem. Processamento local, grátis e ilimitado, sem transferir o arquivo.',
    h1: 'Excluir páginas de um PDF',
    resume:
      'Esta ferramenta permite indicar as páginas de um documento PDF que você deseja retirar, seja uma única página ou vários intervalos. As páginas restantes mantêm a ordem original no arquivo produzido. A exclusão é calculada no seu navegador, sem envio prévio do documento.',
  },
  {
    path: '/outils/organiser',
    title: 'Organizar páginas de um PDF grátis — VellumPDF',
    description:
      'Organize um PDF: reordene ou exclua as páginas a partir das miniaturas e depois exporte. Grátis, no seu navegador, sem enviar o arquivo.',
    h1: 'Organizar páginas de um PDF',
    resume:
      'Organizar um PDF, com o VellumPDF, significa reordenar ou retirar páginas a partir das miniaturas em vez de às cegas por um número de página. Cada página aparece em pré-visualização; ela é arrastada para o novo lugar ou movida com duas setas, um botão a gira um quarto de volta, outro insere uma página em branco e um último a retira, e uma página retirada continua visível em cinza até a exportação, onde ainda pode ser restaurada. Essa organização visual evita adivinhar o conteúdo de uma página só pela posição no documento. Só duplicar uma página exige outra ferramenta. A reordenação é calculada localmente, no seu navegador, sem transferir o arquivo nem criar uma conta.',
  },
  {
    path: '/outils/pivoter',
    title: 'Girar páginas de um PDF grátis — VellumPDF',
    description:
      'Endireite uma digitalização torta ou uma página de cabeça para baixo: gire o documento inteiro ou só as páginas escolhidas. Grátis, local, em segundos.',
    h1: 'Girar um PDF',
    resume:
      'Esta ferramenta gira as páginas de um PDF em 90°, 180° ou 270°, no documento inteiro ou só em uma seleção de páginas — útil depois de uma digitalização mal orientada. A rotação é aplicada na hora no navegador e o arquivo produzido fica pronto para baixar. Nada é enviado a um servidor.',
  },
  {
    path: '/outils/redimensionner',
    title: 'Redimensionar um PDF grátis, para A4 — VellumPDF',
    description:
      'Converta um PDF A3 em A4, ou padronize todas as páginas no mesmo formato — do A0 ao A6, Letter ou sob medida. Grátis, no seu navegador.',
    h1: 'Redimensionar um PDF',
    resume:
      'Redimensionar um PDF escala todas as páginas para que compartilhem um formato único — do A0 ao A6, Letter, um formato sob medida ou uma escala personalizada —, o que permite, por exemplo, converter um PDF A3 em A4 antes de imprimi-lo em uma impressora de escritório. O conteúdo de cada página é escalado nas mesmas proporções e depois centralizado com margens iguais, sem ser esticado nem cortado; a orientação retrato ou paisagem segue por padrão a de cada página, ou é imposta a todas. Esta ferramenta é especialmente útil para padronizar um documento com páginas heterogêneas antes de imprimir. O cálculo é feito inteiramente no seu navegador, de graça e sem transferência a um servidor.',
  },
  {
    path: '/outils/livret',
    title: 'Criar um livreto em PDF grátis, on-line — VellumPDF',
    description:
      'Coloque duas ou quatro páginas de um PDF em cada folha, para imprimir um documento gastando menos papel. Processamento local, grátis e ilimitado.',
    h1: 'Criar um livreto',
    resume:
      'Esta ferramenta agrupa duas ou quatro páginas de um documento PDF em cada folha impressa, na ordem certa para uma encadernação em livreto. O número de folhas necessárias para a impressão diminui na mesma medida. A diagramação é calculada no seu navegador, sem enviar o documento a um servidor.',
  },
  {
    path: '/outils/poster',
    title: 'Imprimir um PDF como pôster, grátis — VellumPDF',
    description:
      'Distribua uma página de PDF em uma grade de folhas A4, A3 ou Letter para imprimir e colar, com sobreposição e marcas de corte. Local, grátis.',
    h1: 'Imprimir como pôster',
    resume:
      'O VellumPDF amplia uma página de PDF e a distribui em várias folhas A4, A3 ou Letter, que são montadas depois da impressão para obter um cartaz de grande formato — útil sem uma impressora de grande formato à mão. Uma sobreposição ajustável entre as folhas facilita a colagem, e marcas de corte opcionais indicam onde cortar e como orientar cada folha. O cálculo é feito no seu navegador, sem enviar o documento a um servidor.',
  },
  {
    path: '/outils/imprimerie',
    title: 'Preparar um PDF para a gráfica, grátis — VellumPDF',
    description:
      'Acrescente sangria, marcas de corte e de registro a um PDF antes de enviá-lo à gráfica. TrimBox e BleedBox ajustados automaticamente. Local, grátis.',
    h1: 'Preparar para a gráfica',
    resume:
      'Esta ferramenta acrescenta a um documento PDF os elementos que uma gráfica profissional espera: uma sangria da largura escolhida, marcas de corte em cada canto da página e, opcionalmente, marcas de registro e uma barra de cores. As zonas TrimBox e BleedBox do arquivo são definidas automaticamente, além do MediaBox ampliado. Todo o cálculo acontece no seu navegador, sem transmitir o documento a um serviço on-line.',
  },
  {
    path: '/outils/pdf-vers-images',
    title: 'Converter PDF em imagens PNG ou JPG, grátis — VellumPDF',
    description:
      'Exporte cada página de um PDF como imagem PNG ou JPG, no nível de qualidade que você escolher, reunidas em um arquivo ZIP. Conversão local e gratuita.',
    h1: 'PDF para imagens',
    resume:
      'O VellumPDF transforma cada página de um PDF em um arquivo de imagem PNG ou JPG, com três níveis de qualidade disponíveis conforme o uso previsto, do envio rápido à impressão. O resultado é entregue em um arquivo ZIP pronto para baixar. A conversão é executada no seu navegador, sem passar por um serviço de conversão on-line.',
  },
  {
    path: '/outils/extraire-images',
    title: 'Extrair as imagens de um PDF grátis — VellumPDF',
    description:
      'Recupere todas as imagens integradas a um PDF, cada uma exportada como arquivo separado em um ZIP. Processamento local, grátis e ilimitado.',
    h1: 'Extrair as imagens de um PDF',
    resume:
      'Esta ferramenta percorre um documento PDF e recupera cada imagem integrada a ele, para exportá-la como arquivo separado em vez de deixá-la presa ao documento. As imagens extraídas são reunidas em um arquivo ZIP pronto para baixar. A extração é feita no seu navegador, sem transmitir o PDF a um servidor.',
  },
  {
    path: '/outils/images-vers-pdf',
    title: 'Converter JPG e PNG em PDF grátis — VellumPDF',
    description:
      'Reúna várias fotos ou digitalizações JPG e PNG em um único documento PDF, na ordem que você escolher. Grátis, ilimitado, processado localmente.',
    h1: 'Imagem para PDF',
    resume:
      'Esta ferramenta reúne vários arquivos de imagem, JPG ou PNG, em um único documento PDF bem ordenado — prático para enviar uma série de fotos ou digitalizações como um só arquivo. Você arrasta as imagens, ajusta a ordem e obtém o PDF. Tudo acontece no seu navegador, sem transferência a um serviço externo.',
  },
  {
    path: '/outils/pdf-vers-texte',
    title: 'Extrair o texto de um PDF em .txt, grátis — VellumPDF',
    description:
      'Recupere todo o texto contido em um PDF, página por página, em um arquivo .txt reutilizável. Extração local, sem enviar o documento on-line.',
    h1: 'PDF para texto',
    resume:
      'O VellumPDF extrai o texto de um documento PDF e o entrega em um arquivo .txt, organizado página por página, para reutilizá-lo em um editor de texto ou em outra ferramenta. A extração se baseia no texto realmente presente no arquivo, sem recorrer a um serviço de inteligência artificial externo. O processamento é feito inteiramente no seu navegador.',
  },
  {
    path: '/outils/compter-mots',
    title: 'Contar palavras em PDF, grátis e online — VellumPDF',
    description:
      'Conte as palavras e os caracteres (com ou sem espaços) de um PDF, página a página ou num intervalo de páginas. Grátis, sem cadastro, nada é enviado.',
    h1: 'Contar palavras em PDF',
    resume:
      'A VellumPDF conta as palavras de um PDF, os seus caracteres com e sem espaços e as suas páginas, e estima o tempo de leitura e de apresentação oral. A contagem é mostrada página a página e pode ser limitada a um intervalo, para deixar de fora a capa ou a bibliografia de uma tese. Uma palavra é contada como num processador de texto, e o chinês, o japonês ou o tailandês são divididos em palavras pelo dicionário do navegador. O PDF é lido no seu navegador e não é enviado para lado nenhum.',
  },
  {
    path: '/outils/pdf-vers-markdown',
    title: 'Converter um PDF em Markdown, grátis — VellumPDF',
    description:
      'Transforme um PDF em um arquivo Markdown estruturado: os títulos são deduzidos do tamanho da fonte do documento. Processamento local, grátis, sem envio.',
    h1: 'PDF para Markdown',
    resume:
      'O VellumPDF analisa a formatação de um PDF — tamanho das fontes, hierarquia visual — para deduzir uma estrutura de títulos e produzir um arquivo Markdown bem organizado, em vez de um simples bloco de texto. O resultado é reutilizado diretamente em um editor de documentação ou em um gerador de sites estáticos. A conversão é feita inteiramente no seu navegador.',
  },
  {
    path: '/outils/assistant',
    title: 'Resumir um PDF grátis, localmente — VellumPDF',
    description:
      'Resuma um PDF, faça uma pergunta a ele ou traduza um trecho: um pequeno modelo de linguagem que funciona no seu dispositivo, sem enviar o documento.',
    h1: 'Assistente de PDF local',
    resume:
      'O VellumPDF baixa uma vez, no seu navegador, um pequeno modelo de linguagem que depois responde inteiramente no seu dispositivo: resumo, resposta a uma pergunta, extração de datas e valores, tradução de um trecho. O documento nunca é enviado a um servidor; só o modelo, anunciado com o tamanho antes do clique que o baixa, vem de outro lugar. A qualidade continua sendo a de um modelo pequeno, não a de um jurista.',
  },
  {
    path: '/outils/transfert-appareils',
    title: 'Do celular para o computador: transferir um PDF — VellumPDF',
    description:
      'Envie um PDF ou uma digitalização do celular para o computador lendo um código QR: o arquivo vai direto de um aparelho ao outro, sem servidor nem e-mail.',
    h1: 'Do celular para o computador',
    resume:
      'O VellumPDF exibe um código QR em um dispositivo; o outro o lê com a câmera, e os dois navegadores abrem uma conexão direta (WebRTC) pela qual os arquivos passam nos dois sentidos. Só duas pequenas mensagens de pareamento, criptografadas com uma chave que o nosso servidor nunca vê, passam por vellumpdf.ch. Cada arquivo recebido é conferido pela impressão digital SHA-256. Recomenda-se a mesma rede Wi-Fi: algumas redes bloqueiam as conexões diretas.',
  },
  {
    path: '/outils/editer',
    title: 'Anotar um PDF grátis, on-line — VellumPDF',
    description:
      'Acrescente texto, destaque um trecho, desenhe livremente ou carimbe uma imagem em um PDF, diretamente no navegador. Grátis, sem instalação.',
    h1: 'Anotar um PDF',
    resume:
      'Esta ferramenta permite escrever sobre um PDF como com uma caneta: acrescentar texto em um ponto preciso, destacar um trecho, traçar um desenho à mão livre ou colocar uma imagem como carimbo. Não há nenhum programa a instalar, a anotação é feita na tela. O documento anotado é gerado no seu navegador, sem passar por um servidor.',
  },
  {
    path: '/outils/filigrane',
    title: 'Colocar marca d’água em um PDF grátis — VellumPDF',
    description:
      'Coloque uma marca d’água de texto ou imagem nas páginas de um PDF: posição, mosaico, tamanho, opacidade, ângulo, cor e fonte ajustáveis. Local, grátis.',
    h1: 'Colocar uma marca d’água',
    resume:
      'O VellumPDF coloca uma marca d’água de texto ou imagem (um logotipo, um carimbo) em todas as páginas de um documento PDF ou nas que você escolher, com controle total sobre a posição ou o mosaico, o tamanho, a opacidade, o ângulo, a cor, a fonte e a camada, por cima ou por baixo do conteúdo. Útil para marcar um rascunho ou um documento confidencial antes de divulgá-lo. A marca d’água é incorporada no seu navegador, sem enviar o documento.',
  },
  {
    path: '/outils/superposer',
    title: 'Sobrepor dois PDF grátis, on-line — VellumPDF',
    description:
      'Aplique um segundo PDF por cima ou por baixo de cada página do primeiro: papel timbrado, fundo de página ou moldura. Processamento local, grátis.',
    h1: 'Sobrepor dois PDF',
    resume:
      'Sobrepor dois PDF aplica o segundo documento sobre cada página do primeiro, por cima ou por baixo à sua escolha, para reproduzir o efeito de um papel timbrado pré-impresso, de um fundo de página ou de uma moldura decorativa. No modo «repetir a primeira página», a mesma camada é aplicada ao documento inteiro, qualquer que seja o número de páginas; no modo «página por página», a camada acompanha página a página. O fundo convém mais por baixo, uma moldura ou uma menção mais por cima, para continuar visível. Os dois arquivos PDF são processados inteiramente no seu navegador, de graça e sem envio a um servidor.',
  },
  {
    path: '/outils/numeroter',
    title: 'Numerar as páginas de um PDF grátis — VellumPDF',
    description:
      'Acrescente uma numeração de páginas a um PDF: seis posições, formato personalizado, fonte, cor, margem e páginas frente a frente. Grátis, local.',
    h1: 'Numerar páginas',
    resume:
      'Esta ferramenta acrescenta números de página a um documento PDF, com seis posições em cima ou embaixo, um formato personalizável, fonte, cor, margem, uma primeira e uma última página ajustáveis e o modo de páginas frente a frente — como faria uma gráfica profissional. A numeração é calculada e inserida diretamente no seu navegador. Nenhum arquivo é enviado a um servidor.',
  },
  {
    path: '/outils/signer',
    title: 'Assinar um PDF grátis, sem imprimir — VellumPDF',
    description:
      'Desenhe a sua assinatura com o mouse ou o dedo e posicione-a com precisão na página de um PDF, sem imprimir nem digitalizar. Grátis, processado localmente.',
    h1: 'Assinar um PDF',
    resume:
      'Assinar um PDF on-line, com o VellumPDF, não exige nem imprimir nem digitalizar: você desenha a sua assinatura na tela, com o mouse, o dedo ou uma caneta, e depois a posiciona com precisão na página. A assinatura é integrada ao arquivo diretamente no navegador, página por página, e o documento nunca passa por um servidor externo. O fundo da tela onde você desenha não aparece no PDF final: só o traço é mantido, com fundo transparente. Esta assinatura manuscrita não tem o valor de uma assinatura eletrônica qualificada; para isso, use «Assinar com certificado».',
  },
  {
    path: '/outils/qr-facture',
    title: 'Fatura QR suíça grátis, sem enviar nada — VellumPDF',
    description:
      'Crie uma fatura QR suíça ou acrescente a secção de pagamento à sua fatura PDF: IBAN, QR-IBAN, referência QR ou RF. Grátis e sem enviar nada.',
    h1: 'Fatura QR suíça',
    resume:
      'O VellumPDF cria a secção de pagamento de uma fatura QR suíça, com recibo e código QR, segundo os Swiss Payment Standards: endereços estruturados, IBAN ou QR-IBAN verificado, referência QR de 27 dígitos ou referência de credor «RF» calculada a partir do seu número de fatura, e valor opcional em CHF ou EUR. É acrescentada à sua fatura PDF ou forma uma página à parte. Os seus dados bancários não saem do seu dispositivo.',
  },
  {
    path: '/outils/creer-facture',
    title: 'Criar fatura suíça com fatura QR, grátis — VellumPDF',
    description:
      'Crie uma fatura suíça online: linhas, IVA de 8.1 %, total e secção de pagamento com fatura QR no fim da página. Grátis, sem registo, nada é enviado.',
    h1: 'Criar uma fatura suíça com fatura QR',
    resume:
      'O VellumPDF cria uma fatura suíça completa em PDF: os seus dados no cabeçalho, a morada do cliente na janela de um envelope C5, uma tabela de linhas, o IVA calculado por taxa (8.1 %, 3.8 %, 2.6 % ou 0 %), o total arredondado a 5 cêntimos, se o desejar, e a secção de pagamento com fatura QR no fim da última página, conforme os Swiss Payment Standards. A referência é derivada do número da fatura. A fatura pode ser redigida em inglês, francês, alemão ou italiano, e tudo é calculado no seu navegador.',
  },
  {
    path: '/outils/creer-formulaire',
    title: 'Criar um formulário PDF preenchível grátis — VellumPDF',
    description:
      'Transforme um PDF em formulário preenchível: texto, caixas, listas, datas, assinatura. Detecção automática de campos, sem enviar o arquivo.',
    h1: 'Criar um formulário PDF',
    resume:
      'O VellumPDF transforma um PDF, ou uma página em branco, em um formulário preenchido na tela: campos de texto de uma ou várias linhas, caixas de seleção, botões de escolha única, listas suspensas, campos de data e áreas de assinatura. Um botão encontra sozinho as sequências de sublinhados ou de pontos, as linhas, as caixinhas e os quadros vazios de um formulário para imprimir, e dá a cada campo o nome do seu rótulo. Cada campo pode ser ajustado: nome, obrigatório, dica, valor padrão, tamanho do texto, número máximo de caracteres, um caractere por caixa. O resultado é um formulário PDF padrão, preenchido no Acrobat Reader, na pré-visualização do macOS ou nos navegadores; o documento nunca sai do aparelho.',
  },
  {
    path: '/outils/metadonnees',
    title: 'Alterar os metadados de um PDF grátis — VellumPDF',
    description:
      'Consulte, altere ou apague o título, o autor, o assunto, as palavras-chave e os metadados XMP de um PDF antes de divulgá-lo. Local, grátis.',
    h1: 'Metadados de um PDF',
    resume:
      'Esta ferramenta mostra os metadados de um documento PDF — título, autor, assunto, palavras-chave — e permite corrigi-los ou apagá-los antes de compartilhar o arquivo, por exemplo para remover o nome de um autor ou de um programa que ficou por descuido. A alteração é feita no seu navegador, sem transmitir o documento a um terceiro.',
  },
  {
    path: '/outils/proteger',
    title: 'Proteger um PDF com senha, grátis — VellumPDF',
    description:
      'Criptografe um PDF em AES-256 com uma senha e restrinja, se precisar, a impressão, a cópia ou a edição. Localmente, sem enviar o arquivo.',
    h1: 'Proteger um PDF',
    resume:
      'O VellumPDF criptografa um documento PDF com uma senha, segundo o padrão AES-256, e mostra em tempo real a força da senha escolhida enquanto você digita. Depois de protegido, o arquivo não abre mais sem essa senha. A criptografia é calculada no seu navegador: nem o documento nem a senha são transmitidos a um servidor.',
  },
  {
    path: '/outils/nettoyer',
    title: 'Limpar um PDF grátis, sem enviá-lo — VellumPDF',
    description:
      'Remove o JavaScript incorporado, as ações automáticas ao abrir e as associadas aos links de um PDF. Processamento local, grátis, sem envio.',
    h1: 'Limpar um PDF',
    resume:
      'O VellumPDF inspeciona um documento PDF e remove o código JavaScript incorporado, as ações programadas para serem executadas ao abrir e as associadas aos links clicáveis — mecanismos às vezes usados com fins maliciosos. O conteúdo visível do documento não é alterado, só esses elementos ativos são removidos. A análise e a limpeza são feitas diretamente no seu navegador.',
  },
  {
    path: '/outils/comparer',
    title: 'Comparar dois PDF grátis, on-line — VellumPDF',
    description:
      'Deposite duas versões de um mesmo documento e veja o que mudou, palavra por palavra no modo texto ou imagem por imagem no modo visual.',
    h1: 'Comparar dois PDF',
    resume:
      'Esta ferramenta compara duas versões de um documento PDF e aponta o que foi acrescentado, alterado ou removido, com dois modos de leitura: uma comparação palavra por palavra para o texto, uma comparação imagem por imagem para a diagramação. As diferenças são destacadas diretamente nas páginas. Os dois arquivos são processados no seu navegador, sem envio a um servidor.',
  },
  {
    path: '/outils/lot',
    title: 'Processar vários PDF grátis, em lote — VellumPDF',
    description:
      'Aplique a mesma marca d’água, rotação ou compressão a um lote inteiro de PDF e baixe o resultado em um único arquivo. Processamento local.',
    h1: 'Processamento em lote',
    resume:
      'O VellumPDF aplica uma mesma operação — marca d’água, rotação ou compressão — a vários documentos PDF de uma vez, o que evita repetir o gesto arquivo por arquivo. O resultado é entregue em um único arquivo compactado, pronto para baixar. Mesmo com dezenas de arquivos, o processamento continua local, no seu navegador.',
  },
  {
    path: '/outils/chaine',
    title: 'Criar uma cadeia de processamento de PDF, grátis — VellumPDF',
    description:
      'Monte uma receita de etapas (endireitar, comprimir, numerar, PDF/A…) e aplique-a a dezenas de arquivos. Receita guardada, exportável. Processamento local.',
    h1: 'Cadeia de processamento',
    resume:
      'O VellumPDF permite montar uma receita, uma lista ordenada de etapas escolhidas entre as operações do aplicativo, e depois aplicá-la a vários documentos PDF de uma vez, em vez de uma única operação como no processamento em lote. A receita é guardada no navegador, renomeada, exportada em um pequeno arquivo de texto compartilhável e importada de novo em outro lugar. Cada arquivo com falha é sinalizado pelo nome junto com a etapa que falhou, nunca misturado aos que deram certo. O processamento, mesmo com uma centena de arquivos, continua local, no seu navegador.',
  },
  {
    path: '/outils/rogner',
    title: 'Cortar as margens de um PDF grátis — VellumPDF',
    description:
      'Corte as margens de um PDF em todas as páginas, com uma pré-visualização ao vivo do resultado antes de exportar. Grátis, ilimitado, no seu navegador.',
    h1: 'Cortar um PDF',
    resume:
      'Esta ferramenta corta as margens de um documento PDF em todas as páginas, com uma pré-visualização ao vivo que mostra o resultado antes de confirmar — prático para remover uma borda de digitalização inútil ou ajustar uma diagramação. O corte é calculado no seu navegador. Nenhum arquivo é enviado a um servidor durante a operação.',
  },
  {
    path: '/outils/aplatir',
    title: 'Achatar um PDF on-line, grátis e sem envio — VellumPDF',
    description:
      'Achatar um PDF funde formulários e anotações à página: nada mais pode ser editado e tudo aparece igual em qualquer lugar. Grátis, no seu navegador.',
    h1: 'Achatar um PDF',
    resume:
      'Achatar um PDF funde os campos de formulário preenchidos e as anotações ao conteúdo de cada página, para produzir um documento fixo em que nada mais pode ser alterado, desmarcado ou movido por engano — o uso clássico do achatamento de um PDF antes de arquivar um formulário completo. A operação é aplicada de uma vez ao arquivo inteiro e feita inteiramente no seu navegador, sem envio a um servidor; um PDF protegido por senha precisa ser desbloqueado antes. Achatar um PDF não é o mesmo que protegê-lo: copiar o texto e imprimir continuam possíveis. O resultado não é reversível, guarde o original se o formulário ainda precisar ser alterado.',
  },
  {
    path: '/outils/reparer',
    title: 'Reparar um PDF danificado, grátis, on-line — VellumPDF',
    description:
      'Reconstrói a estrutura interna de um PDF danificado — tabela de referências refeita — para que ele volte a abrir. Processamento local, grátis.',
    h1: 'Reparar um PDF',
    resume:
      'O VellumPDF analisa um PDF que não abre mais ou exibe um erro e reconstrói a tabela de referências internas dele para produzir de novo um arquivo válido. O conteúdo recuperável — texto e imagens — é preservado na medida do possível durante a operação. O reparo é feito inteiramente no seu navegador, sem enviar o documento danificado a um servidor.',
  },
  {
    path: '/outils/ameliorer-scan',
    title: 'Melhorar a qualidade de um PDF digitalizado — VellumPDF',
    description:
      'Torne legível uma digitalização borrada ou uma foto: sem sombras, fundo branco, texto mais nítido, página endireitada. Grátis, sem enviar o arquivo.',
    h1: 'Melhorar a qualidade de um PDF digitalizado',
    resume:
      'Uma página fotografada na sombra, uma digitalização borrada ou uma fotocópia fraca voltam a ser legíveis, e você vê o resultado antes de gerá-lo. A ferramenta estima a cor do papel área por área e devolve cada uma ao branco, enquanto um ajuste comum de contraste escurece a parte sombreada. As fotos e os blocos de cor impressos na página são preservados. O processamento é feito inteiramente no seu navegador, sem que nenhuma página seja enviada a um servidor.',
  },
  {
    path: '/outils/pages-blanches',
    title: 'Excluir as páginas em branco de um PDF, grátis — VellumPDF',
    description:
      'Detecte as páginas vazias de um PDF digitalizado e exclua-as de uma vez. Sensibilidade ajustável para ignorar o ruído do scanner. Grátis e local.',
    h1: 'Excluir as páginas em branco',
    resume:
      'O VellumPDF examina cada página de um PDF digitalizado, mede a proporção da superfície realmente tintada ignorando uma faixa nas bordas — onde um alimentador deixa uma sombra ou uma borda escura — e apresenta as páginas vazias já marcadas em uma grade de miniaturas. Um controle de sensibilidade desloca o limite entre «página em branco» e «página quase vazia», e cada caixa pode ser alterada à mão antes de exportar. As páginas mantidas são copiadas como estão, sem rasterizar nem recomprimir: o texto, a qualidade e o tamanho originais ficam intactos. Tudo é calculado pelo seu navegador, nenhuma página é enviada a um servidor.',
  },
  {
    path: '/outils/pages-en-double',
    title: 'Detectar páginas duplicadas em um PDF, grátis — VellumPDF',
    description:
      'Encontre as páginas digitalizadas duas vezes em um PDF e mantenha só um exemplar. Comparação visual e textual, tolerância ajustável. Grátis, sem envio.',
    h1: 'Detectar páginas duplicadas',
    resume:
      'O VellumPDF calcula uma impressão visual de cada página — uma assinatura de 64 bits deduzida das frequências baixas da imagem, insensível ao ruído do scanner e a um deslocamento de alguns milímetros — e depois agrupa as páginas cujas impressões coincidem. Quando o documento tem uma camada de texto, ela também é comparada, o que evita confundir dois exemplares de um mesmo formulário preenchidos de forma diferente. Os grupos são exibidos lado a lado: a primeira ocorrência é mantida, as seguintes são propostas para exclusão e continuam podendo ser desmarcadas. O arquivo produzido mantém as páginas originais sem recomprimi-las, e a análise é feita inteiramente no seu navegador.',
  },
  {
    path: '/outils/redresser',
    title: 'Endireitar um PDF digitalizado torto, grátis — VellumPDF',
    description:
      'Endireite as páginas digitalizadas tortas, deitadas ou de cabeça para baixo, página por página e sem rasterizar. Grátis, no navegador, sem envio.',
    h1: 'Endireitar um PDF digitalizado',
    resume:
      'O VellumPDF determina o sentido de leitura de cada página de uma digitalização: a distribuição das linhas de texto indica primeiro se a página está deitada ou em pé; para distinguir o sentido certo do invertido, o reconhecimento de texto lê uma faixa da página nos dois sentidos e fica com o veredito mais seguro. A rotação proposta aparece em cada miniatura, já aplicada na pré-visualização, e um clique a gira mais um quarto de volta. A correção é registrada no PDF como uma instrução de exibição: nada é rasterizado, não há perda de qualidade e a operação continua reversível. Uma página sem texto — foto, ilustração, página em branco — não oferece nenhuma linha a medir e fica sem mudanças. O motor de reconhecimento é servido pelo próprio VellumPDF e executado no seu dispositivo: o documento nunca é transmitido. A inclinação de uma digitalização levemente torta é medida com precisão de um vigésimo de grau e corrigida girando o conteúdo da página dentro do PDF, sem transformá-lo em imagem.',
  },
  {
    path: '/outils/scanner',
    title: 'Digitalizar em PDF grátis com o celular — VellumPDF',
    description:
      'Fotografe as suas páginas com a câmera do celular e obtenha um PDF de várias páginas, sem aplicativo nem envio do arquivo a um servidor.',
    h1: 'Digitalizar com a câmera',
    resume:
      'O VellumPDF transforma a câmera do seu celular ou do seu computador em um scanner: cada página fotografada é acrescentada a uma lista que você pode reordenar ou retocar antes de gerar o PDF. Uma opção limpa automaticamente o fundo e o contraste das fotos, como um scanner de verdade. Se a câmera não estiver disponível, a importação direta de uma foto a substitui. Nenhuma imagem sai do seu dispositivo: todo o processamento acontece no navegador.',
  },
  {
    path: '/outils/rechercher',
    title: 'Procurar uma palavra em vários PDF, grátis — VellumPDF',
    description:
      'Indexe uma pasta de PDF no seu navegador e procure um nome, um valor ou uma data em todos os arquivos ao mesmo tempo. Nada é enviado, grátis.',
    h1: 'Pesquisar em vários PDF',
    resume:
      'O VellumPDF lê o texto de cada página de uma pasta de PDF depositada no navegador e o organiza em um índice IndexedDB, próprio desse dispositivo. Uma busca que ignora maiúsculas e acentos localiza depois um nome, um valor ou uma data em todos os documentos ao mesmo tempo, com um trecho destacado por página. O índice contém só o texto: os arquivos em si nunca são copiados, muito menos enviados a um servidor, e um botão o apaga por completo quando você quiser. Uma página sem texto — uma digitalização não reconhecida — é contada e sinalizada em vez de ignorada em silêncio.',
  },
  {
    path: '/outils/pdf-vers-word',
    title: 'Converter PDF em Word grátis, sem enviar — VellumPDF',
    description:
      'Converta um PDF em Word editável: títulos, parágrafos, negrito e itálico deduzidos do texto. Conversão local e gratuita, sem enviar o arquivo.',
    h1: 'PDF para Word',
    resume:
      'O VellumPDF converte um documento PDF em um arquivo Word (.docx) diretamente editável no Word, no LibreOffice ou no Pages. A ferramenta recupera o texto do documento e deduz dele uma estrutura — níveis de título detectados pelo tamanho da fonte, parágrafos recompostos, negrito e itálico mantidos — e separa cada página do PDF com uma quebra de página. Trata-se de uma exportação do conteúdo e não de uma cópia da diagramação: colunas, tabelas, imagens e posicionamento exato não são reproduzidos. A conversão é calculada pelo seu navegador, o arquivo não é enviado nem salvo.',
  },
  {
    path: '/outils/pdf-vers-excel',
    title: 'Converter PDF em Excel grátis, localmente — VellumPDF',
    description:
      'Extraia as tabelas de um PDF para um arquivo Excel (.xlsx) ou CSV, uma planilha por página, separador à escolha. Detecção local e grátis, sem envio.',
    h1: 'PDF para Excel',
    resume:
      'O VellumPDF localiza as tabelas de um documento PDF a partir da posição dos textos na página — os espaços que se repetem de uma linha para outra desenham as colunas — e as reproduz em uma pasta de trabalho Excel (.xlsx), uma planilha por página, ou em um arquivo CSV com o separador esperado pelo Excel. Os valores escritos no padrão suíço, como 1’234.50, são reconhecidos como números; os valores ambíguos ficam como texto em vez de serem mal convertidos. Uma pré-visualização mostra as linhas detectadas antes do download, e um documento sem grade regular pode ser exportado linha por linha. Tudo é calculado no seu dispositivo.',
  },
  {
    path: '/outils/pdf-vers-powerpoint',
    title: 'PDF para PowerPoint grátis, sem enviar nada — VellumPDF',
    description:
      'Converta um PDF em PowerPoint (.pptx): um slide fiel por página, com o texto nas anotações. Grátis e sem enviar o arquivo.',
    h1: 'PDF para PowerPoint',
    resume:
      'O VellumPDF transforma cada página escolhida de um PDF num slide de PowerPoint no formato da página, como imagem nítida: fontes, gráficos e diagramação ficam idênticos. O texto não é editável no slide, mas é copiado nas anotações do apresentador, onde continua legível e pesquisável. Tudo é calculado no seu navegador, sem servidor.',
  },
  {
    path: '/outils/office-vers-pdf',
    title: 'Converter Word ou Excel em PDF grátis — VellumPDF',
    description:
      'Transforme os seus arquivos .docx, .xlsx e .pptx em PDF com texto selecionável, no seu navegador. Grátis, sem conta, sem enviar o documento.',
    h1: 'Office para PDF',
    resume:
      'O VellumPDF converte um documento Word (.docx), uma pasta de trabalho Excel (.xlsx) ou uma apresentação PowerPoint (.pptx) em PDF sem passar por um servidor. O arquivo é lido tal como foi escrito — parágrafos, títulos, negrito e itálico, listas, tabelas, imagens, planilhas, slides — e recomposto em um PDF com texto de verdade: selecionável, pesquisável e leve, nunca uma captura de tela das páginas. A diagramação é reconstruída, não copiada: uma carta, um relatório, uma planilha ou uma apresentação simples saem fiéis, um modelo complexo se desloca. Os cabeçalhos e rodapés aparecem em cada página, com os números de página; as notas são reunidas no fim; o que não é mantido — gráficos, formas flutuantes — é listado depois da conversão em vez de omitido. Os formatos antigos .doc, .xls e .ppt não são compatíveis: é preciso salvá-los antes no formato atual. Vários arquivos podem ser convertidos de uma vez e recuperados em um ZIP. Também são aceitos os formatos OpenDocument do LibreOffice (.odt, .ods, .odp), o Markdown e o texto simples.',
  },
  {
    path: '/outils/odt-vers-pdf',
    title: 'Converter ODT para PDF grátis (LibreOffice) — VellumPDF',
    description:
      'Converta arquivos .odt, .ods e .odp em PDF com texto selecionável, cabeçalhos, rodapés e marcadores incluídos. Grátis, sem enviar nada.',
    h1: 'ODT para PDF',
    resume:
      'O VellumPDF converte um texto (.odt), uma planilha (.ods) ou uma apresentação (.odp) no formato OpenDocument, o do LibreOffice, OpenOffice e Collabora, em PDF, sem instalar programas nem enviar o arquivo. Estilos, títulos, listas numeradas, tabelas, imagens e links são lidos no documento e recompostos em um PDF com texto de verdade, selecionável e pesquisável. Os cabeçalhos e rodapés, com os números de página, são mantidos; as notas de rodapé são reunidas no fim; os títulos viram marcadores. Gráficos, fórmulas e formas desenhadas não são mantidos: o que falta é listado depois da conversão.',
  },
  {
    path: '/outils/markdown-vers-pdf',
    title: 'Converter Markdown para PDF grátis — VellumPDF',
    description:
      'Converta um arquivo .md ou Markdown colado em PDF: títulos como marcadores, tabelas, código, listas de tarefas, links clicáveis. Sem enviar nada.',
    h1: 'Markdown para PDF',
    resume:
      'O VellumPDF diagrama em PDF um arquivo Markdown (.md), ou um texto colado, direto no navegador. A sintaxe do GitHub é entendida: títulos, listas e listas de tarefas, tabelas alinhadas, citações, blocos de código em fonte monoespaçada, texto tachado, links clicáveis. Você escolhe o tamanho do papel (A4, Letter, A5), a orientação, as margens, a fonte (Helvetica, Times, Courier), o tamanho do texto e a numeração das páginas; os títulos viram os marcadores do PDF. As imagens citadas por um caminho são incluídas se você as soltar com o arquivo; as imagens on-line não são baixadas.',
  },
  {
    path: '/outils/nettoyer-texte-ia',
    title: 'Limpar texto do ChatGPT ou de uma IA, de graça — VellumPDF',
    description:
      'Remova caracteres invisíveis, restos de Markdown, rastreadores utm e frases de chatbot de um texto de IA. Cada correção pode ser desfeita. Grátis, sem envio.',
    h1: 'Limpar texto de IA',
    resume:
      'O VellumPDF limpa um texto copiado do ChatGPT, do Claude, do Gemini ou do Copilot, direto no navegador. Ele remove os caracteres invisíveis (espaços de largura zero, hifens condicionais, marcas de direção de escrita), substitui os espaços especiais fora do lugar e as letras cirílicas ou gregas escondidas em palavras latinas, apaga os restos de Markdown (#, **, marcadores), as referências a fontes órfãs como 【4:0†source】 ou [1], os parâmetros de rastreamento como utm_source=chatgpt.com, as etiquetas de fontes copiadas com a resposta e as frases de abertura ou de encerramento do chatbot. Cada correção é listada e pode ser desfeita com um clique. As construções frequentes nas IAs são destacadas como indícios, sem pontuação: nenhuma porcentagem de «escrito por uma IA» é exibida, porque esses detectores erram demais.',
  },
  {
    path: '/outils/epub-vers-pdf',
    title: 'Converter EPUB em PDF grátis — VellumPDF',
    description:
      'Converta um livro digital EPUB em um PDF paginado: capítulos, imagens, sumário como marcadores. Grátis, sem enviar o livro.',
    h1: 'EPUB para PDF',
    resume:
      'O VellumPDF converte um livro digital no formato EPUB em um PDF paginado, direto no navegador. Os capítulos são mantidos na ordem de leitura, com títulos, parágrafos, listas, tabelas, imagens e links; o sumário do livro vira o sumário clicável do PDF. Você escolhe o formato (A5 por padrão, como um livro de bolso, ou A4 e Letter), a orientação, as margens, a fonte (Times, Helvetica, Courier), o tamanho do texto e a numeração das páginas. O layout próprio da editora não é mantido, e um livro protegido por DRM não pode ser convertido. O arquivo não sai do seu dispositivo.',
  },
  {
    path: '/outils/rtf-vers-pdf',
    title: 'Converter RTF em PDF grátis — VellumPDF',
    description:
      'Converta um documento RTF do WordPad, TextEdit ou Word em um PDF com texto de verdade: formatação, tabelas, imagens. Grátis, sem enviar.',
    h1: 'RTF para PDF',
    resume:
      'O VellumPDF converte um documento no formato RTF (Rich Text Format), o do WordPad, do TextEdit e de muitos programas de gestão, em PDF, sem instalar programas nem enviar o arquivo. O documento é lido tal como foi escrito — fontes, negrito, itálico, sublinhado, cores, alinhamentos, recuos, listas, tabelas simples, imagens e links — e recomposto em um PDF com texto de verdade, selecionável e pesquisável. O layout é reconstruído: uma carta ou uma nota saem fiéis, uma diagramação elaborada se desloca. Vários arquivos podem ser convertidos de uma vez.',
  },
  {
    path: '/outils/numerotation-bates',
    title: 'Numeração Bates grátis para os seus PDF — VellumPDF',
    description:
      'Aplique um carimbo Bates contínuo (prefixo + contador) em um ou vários PDF, para a produção de documentos. Processamento local, grátis, sem envio.',
    h1: 'Numeração Bates',
    resume:
      'O VellumPDF aplica um identificador Bates contínuo — prefixo, contador com número fixo de dígitos, sufixo opcional — em cada página de um ou vários PDF, na ordem em que você organiza os seus documentos. O contador continua sem interrupção de um arquivo para o seguinte, como exige uma produção de documentos em um escritório de advocacia, e uma pré-visualização mostra o primeiro e o último número de cada arquivo antes de confirmar. A numeração é calculada diretamente no seu navegador: os seus documentos, às vezes confidenciais, nunca passam por um servidor.',
  },
  {
    path: '/outils/diviser-par-taille',
    title: 'Dividir um PDF por tamanho (MB), grátis — VellumPDF',
    description:
      'Divida um PDF em várias partes abaixo de um tamanho máximo (5, 10, 20, 25 MB), para contornar os limites dos anexos. Processamento local.',
    h1: 'Dividir um PDF por tamanho',
    resume:
      'O VellumPDF divide um PDF volumoso em vários arquivos, cada um abaixo do tamanho máximo que você escolher, em MB — 10 MB por padrão, o limite mais comum para um anexo de e-mail. Cada parte é medida no arquivo realmente exportado, não estimada, e entregue em um arquivo ZIP com o número de páginas e o peso de cada parte. Uma página isolada pesada demais para caber sozinha abaixo do limite forma a sua própria parte e é sinalizada. A divisão é calculada no seu navegador, sem que o documento saia do seu dispositivo.',
  },
  {
    path: '/outils/signets',
    title: 'Marcadores de PDF grátis: sumário clicável — VellumPDF',
    description:
      'Leia, renomeie e reorganize os marcadores de um PDF, ou crie um sumário do zero. Grátis, no seu navegador, sem nenhum envio.',
    h1: 'Marcadores e sumário de um PDF',
    resume:
      'O VellumPDF abre o sumário de um documento PDF e o torna editável: cada marcador pode ser renomeado, apontado para outra página, recuado um nível, movido ou excluído. Um documento sem sumário parte de uma lista vazia, à qual você acrescenta as suas próprias entradas para obter um esquema clicável — prático em um relatório, um TCC ou um contrato de várias dezenas de páginas. O arquivo salvo mantém o texto, as imagens e as fontes: só a árvore de marcadores é reescrita. Tanto a leitura quanto a escrita são feitas no seu dispositivo, o documento nunca é transmitido a um servidor.',
  },
  {
    path: '/outils/table-des-matieres',
    title: 'Criar um sumário de PDF grátis — VellumPDF',
    description:
      'O VellumPDF detecta os títulos de um PDF pelo tamanho da fonte e pela numeração, propõe uma hierarquia editável e a grava como marcadores e página impressa.',
    h1: 'Criar um sumário',
    resume:
      'O VellumPDF analisa a camada de texto de um PDF para detectar os títulos: tamanho de fonte maior que o corpo do texto, negrito, numeração («1.», «1.2», «Artigo 3»), posição no alto da página. Daí surge uma hierarquia de dois ou três níveis, totalmente editável — renomear, mudar de nível, excluir, acrescentar uma entrada — antes de ser gravada no documento como marcadores clicáveis. Uma opção acrescenta ainda, no início do arquivo, uma página de sumário impressa com cada título e o número da página, deslocado conforme as páginas inseridas. A análise e a gravação são feitas inteiramente no seu navegador.',
  },
  {
    path: '/outils/pieces-jointes',
    title: 'Gerenciar os anexos de um PDF, grátis — VellumPDF',
    description:
      'Liste, extraia, acrescente ou retire os arquivos integrados a um PDF (nome, peso, tipo, descrição). Processamento totalmente local, sem envio.',
    h1: 'Anexos do PDF',
    resume:
      'O VellumPDF lê o mecanismo de anexos de um PDF (o que as faturas eletrônicas ou os dossiês jurídicos usam para incorporar os seus anexos) e monta a lista: nome, peso, tipo e descrição de cada arquivo. Cada documento é extraído individualmente ou todos juntos em um ZIP; novos arquivos, de qualquer tipo, são acrescentados simplesmente depositando-os, e um anexo existente é retirado com um clique. Nada é enviado a um servidor: tanto a leitura quanto a escrita do PDF acontecem no seu dispositivo.',
  },
  {
    path: '/outils/inspecter',
    title: 'Verificar um PDF antes de enviar, grátis — VellumPDF',
    description:
      'Ocultação malfeita, versões anteriores, metadados, links com rastreadores, vestígios de IA, scripts: um relatório antes de enviar um PDF. Nada sai do aparelho.',
    h1: 'Verificação antes do envio',
    resume:
      'Antes de enviar um PDF, o VellumPDF diz, em um único relatório, o que o documento revela sem que o autor saiba, sem alterar nada: texto ainda legível sob um retângulo preto, versões anteriores mantidas por um salvamento incremental e o texto que continham, metadados (autor, aplicativo, datas), links com rastreadores (parâmetros de campanha, identificadores de clique, links reescritos por um filtro de e-mail), vestígios técnicos de um assistente de IA, JavaScript e ações automáticas, texto invisível ou fora da página, anexos, campos de formulário, camadas opcionais, anotações e seus autores, criptografia. Nenhuma pontuação de «escrito por uma IA» é calculada. Cada ponto leva à ferramenta do VellumPDF que o corrige, e o relatório pode ser baixado em PDF com a impressão digital SHA-256 do arquivo verificado. A verificação é feita inteiramente no seu navegador: o documento nunca é enviado.',
  },
  {
    path: '/outils/accessibilite',
    title: 'Verificar a acessibilidade de um PDF, grátis — VellumPDF',
    description:
      'Relatório ponto por ponto: título, idioma, texto real ou digitalização, etiquetas, textos alternativos, contraste, restrições. Nada é alterado nem enviado.',
    h1: 'Verificação de acessibilidade',
    resume:
      'O VellumPDF lê um PDF e diz o que uma pessoa cega vai perceber dele: se o documento tem um título e pede para exibi-lo, se declara o idioma, se contém texto real ou só a imagem de uma digitalização, se está etiquetado para um leitor de tela, se as imagens têm texto alternativo, se os títulos estão hierarquizados, se os campos de formulário têm uma descrição, se o contraste atinge a razão de 4,5:1 exigida pela WCAG 2.1 e se as restrições permitem a extração de texto para fins de acessibilidade. Cada ponto em vermelho leva à ferramenta do VellumPDF que o corrige quando existe uma; o relatório termina com a lista do que não é verificado e é baixado como arquivo de texto. A análise é feita inteiramente no seu navegador: o documento nunca é transmitido a um servidor.',
  },
  {
    path: '/outils/inventaire',
    title: 'Inventário de PDF grátis, exportar CSV e Excel — VellumPDF',
    description:
      'Deposite vários PDF e obtenha uma tabela-resumo (páginas, tamanho, formato, autor, criptografia, texto, anexos), exportável em CSV ou Excel. Local.',
    h1: 'Inventário de PDF',
    resume:
      'O VellumPDF analisa vários PDF de uma vez e extrai uma tabela: número de páginas, peso, formato da página, título, autor, data de criação, presença de criptografia, presença de uma camada de texto e número de anexos. A tabela é exportada em CSV ou em uma pasta de trabalho Excel, prático para organizar um lote de documentos recebidos ou arquivados. Cada arquivo é lido diretamente pelo seu navegador, sem transferência a um servidor.',
  },
  {
    path: '/outils/niveaux-de-gris',
    title: 'Converter um PDF em tons de cinza, grátis — VellumPDF',
    description:
      'Passe um PDF colorido para tons de cinza e imprima mais barato: resolução à escolha, pré-visualização antes/depois. Processamento local, sem envio.',
    h1: 'Converter um PDF em tons de cinza',
    resume:
      'O VellumPDF retira a cor de um documento PDF calculando a luminância percebida de cada pixel, o método que preserva os contrastes originais — um logotipo verde e um fundo azul não acabam no mesmo cinza. São oferecidas três resoluções, de 150 dpi para a leitura na tela a 300 dpi para uma impressão profissional, com uma pré-visualização antes/depois da primeira página. O documento produzido é formado por imagens: o texto deixa de ser selecionável, e um reconhecimento de caracteres permite torná-lo pesquisável de novo. A conversão é calculada pelo seu navegador, sem enviar o arquivo a um servidor.',
  },
  {
    path: '/outils/retirer-filigrane',
    title: 'Remover a marca d’água de um PDF, grátis — VellumPDF',
    description:
      'Elimine uma marca d’água sobreposta a um PDF — carimbos, avisos «RASCUNHO», blocos repetidos — sem enviar nada. Grátis e local.',
    h1: 'Remover a marca d’água de um PDF',
    resume:
      'Remover a marca d’água de um PDF, com o VellumPDF, consiste em localizar o que está sobreposto ao documento — carimbos, camadas chamadas «Rascunho» ou «Marca d’água», blocos repetidos de forma idêntica em quase todas as páginas — e depois retirá-lo do fluxo de conteúdo. Cada elemento detectado aparece com o texto e as páginas afetadas: você marca o que deve ser removido, e uma pré-visualização antes/depois confirma o resultado antes do download. Uma marca d’água fundida na imagem de um documento digitalizado já não pode ser separada nem removida. A análise é calculada no seu navegador, sem envio a um servidor, para documentos sobre os quais você detém os direitos.',
  },
  {
    path: '/outils/signer-certificat',
    title: 'Assinar com certificado digital, grátis — VellumPDF',
    description:
      'Assine um PDF com o seu certificado (.p12/.pfx): assinatura PAdES calculada no navegador. Assinatura eletrônica avançada — nunca qualificada ZertES/eIDAS.',
    h1: 'Assinar com certificado',
    resume:
      'Esta ferramenta assina um PDF com o certificado que você mesmo fornece — um arquivo .p12 ou .pfx protegido por senha — analisado inteiramente no seu navegador graças ao WebCrypto; a chave privada e a senha nunca saem da página e são apagadas da memória depois que a assinatura é aplicada. O resultado é uma verdadeira assinatura criptográfica PAdES-B-B, um CMS/SignedData destacado em SHA-256 integrado ao PDF, com uma aparência visível opcional na página que você escolher (nome, data, motivo, local). Um carimbo de tempo RFC 3161 (PAdES-B-T) está disponível como opção, desativada por padrão: só um resumo de 32 bytes da assinatura passa então para uma autoridade de carimbo de tempo, retransmitido por vellumpdf.ch — nunca o documento em si. Com o seu próprio certificado, o resultado é uma assinatura eletrônica avançada, e não uma assinatura qualificada no sentido da lei suíça sobre a assinatura eletrônica (ZertES) ou do regulamento europeu eIDAS: uma assinatura qualificada exige um certificado qualificado hospedado em um dispositivo seguro — cartão com chip, HSM ou um prestador de confiança qualificado como Swisscom, SwissSign ou QuoVadis — que um navegador não consegue produzir a partir de um arquivo .p12. Esta ferramenta é adequada para documentos internos, correspondência ou contratos sem exigência de forma específica, não para atos sujeitos à forma escrita do direito suíço.',
  },
  {
    path: '/outils/verifier-signature',
    title: 'Verificar a assinatura de um PDF, grátis — VellumPDF',
    description:
      'O VellumPDF lê cada assinatura de um PDF: signatário, datas, algoritmo, integridade do conteúdo assinado — sem validar a cadeia de certificação. Local.',
    h1: 'Verificar uma assinatura',
    resume:
      'O VellumPDF localiza cada campo de assinatura de um PDF e detalha, para cada um: o nome e a organização do signatário lidos no certificado, a autoridade emissora, o período de validade do certificado, a hora de assinatura indicada no documento e, se presente, o carimbo de tempo RFC 3161 com o nome da autoridade de carimbo, além do algoritmo de impressão digital usado. A ferramenta verifica se a assinatura criptográfica corresponde de fato ao intervalo de bytes assinado — ou seja, se o documento permaneceu intacto para essa assinatura — e indica se bytes foram acrescentados depois desse intervalo, o que aponta um documento alterado após a assinatura por atualização incremental, sem nunca falar em falsificação. O perfil da assinatura é informado: PAdES ou o antigo formato PKCS#7. Limite assumido: um navegador não dispõe de um repositório de autoridades de confiança, por isso a cadeia de certificação não pode ser validada em relação a uma lista de autoridades reconhecidas — a ferramenta indica então que a cadeia não pôde ser verificada, nunca que seja inválida. Todo o cálculo é feito no seu dispositivo, sem enviar o documento.',
  },
  {
    path: '/rectangle-noir',
    title: 'O retângulo preto não esconde nada — VellumPDF',
    description:
      'Deposite um PDF ocultado com um retângulo preto: o VellumPDF mostra, no seu navegador, o texto ainda legível embaixo. Grátis, sem conta, sem enviar nada.',
    h1: 'O retângulo preto não esconde nada.',
    resume:
      'Um retângulo preto colocado sobre um nome, uma nota ou um valor não remove o texto do arquivo: é um desenho acrescentado por cima, executado depois do texto, que continua selecionável e copiável embaixo. Esta página demonstra isso no seu próprio documento: ela detecta as zonas escuras, verifica na renderização que são realmente opacas e depois mostra o texto que ainda se esconde embaixo delas. A análise é calculada pelo navegador, sem envio a um servidor, e o resultado leva à ocultação que remove de verdade a camada de texto.',
  },
]
