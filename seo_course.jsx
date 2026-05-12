import { useState, useEffect, useRef } from "react";
import { BookOpen, ChevronRight, ChevronLeft, CheckCircle, XCircle, Award, Menu, X, Zap, Target, Search, Star } from "lucide-react";

const CHAPTERS = [
  {
    id: 1, title: "O que é SEO", subtitle: "Entendendo o campo e como a indústria funciona hoje", group: "Visão Geral",
    content: [
      { type: "intro", text: "Antes de escrever uma única palavra de conteúdo otimizado, você precisa entender o que o SEO é de verdade, e o que ele definitivamente não é. Muita gente começa com a ideia errada e isso custa tempo e esforço." },
      { type: "h2", text: "A definição simples" },
      { type: "p", text: "SEO (Search Engine Optimization) é o conjunto de práticas que aumenta a quantidade e a qualidade de visitantes que chegam ao seu site através dos resultados orgânicos (não pagos) dos buscadores. 'Orgânico' é a palavra-chave aqui: SEO não é anúncio. É conquista." },
      { type: "term", term: "Resultado Orgânico", def: "Links que aparecem nos buscadores de forma natural, sem pagamento direto por clique. São conquistados por relevância, autoridade e qualidade, não por orçamento de mídia." },
      { type: "p", text: "Pense assim: quando você pesquisa algo no Google, aparece uma lista de links. Os primeiros, com o símbolo 'Patrocinado', são anúncios pagos (Google Ads). Todos os outros, abaixo, são resultados orgânicos. O SEO trabalha para colocar seu conteúdo nesses resultados orgânicos, de preferência nas primeiras posições." },
      { type: "term", term: "SERP", def: "Search Engine Results Page: a página que o Google exibe após uma pesquisa. Inclui resultados orgânicos, anúncios, featured snippets, mapas, imagens e outros elementos." },
      { type: "h2", text: "Por que as primeiras posições importam tanto?" },
      { type: "p", text: "Os números são brutais. O primeiro resultado orgânico do Google recebe em média 27% de todos os cliques de uma pesquisa. O segundo, cerca de 15%. O décimo, menos de 3%. A partir da segunda página, é território deserto: quase ninguém chega lá." },
      { type: "example", text: "Exemplo prático: imagine um site de receitas que aparece na posição 1 para 'bolo de cenoura com cobertura'. Esse site recebe centenas de visitas diárias por essa única busca, sem pagar nada por isso. Agora imagine chegar na posição 8: o mesmo conteúdo, mas com 90% menos tráfego." },
      { type: "h2", text: "Como a indústria funciona" },
      { type: "p", text: "O SEO é uma indústria multibilionária. Empresas de todos os tamanhos investem em equipes e ferramentas para melhorar seu posicionamento. Dentro dessas equipes, existem diferentes especialidades: SEO Técnico (que cuida da saúde do site), Link Building (que conquista autoridade), e Content Strategy/Writing, que é onde você vai trabalhar." },
      { type: "term", term: "SEO Técnico", def: "A área do SEO focada na infraestrutura do site: velocidade, indexabilidade, estrutura de URLs, dados estruturados. É o 'encanamento' que permite que o conteúdo funcione bem." },
      { type: "term", term: "Content Writer SEO", def: "O profissional que cria e otimiza conteúdo para ranquear nos buscadores, combinando habilidade de escrita com entendimento de palavras-chave, intenção de busca e boas práticas on-page." },
      { type: "callout", text: "Como content writer, você não precisa ser especialista em código ou infraestrutura. Mas precisa entender o suficiente sobre o ecossistema SEO para colaborar bem com as equipes técnicas. Capisce?" },
      { type: "h2", text: "O que o Google quer (realmente)" },
      { type: "p", text: "O objetivo do Google é simples: entregar o resultado mais relevante e confiável para cada pesquisa. O buscador ganha dinheiro com publicidade, e só consegue manter esse negócio se as pessoas continuarem confiando nele. Por isso, o algoritmo é treinado para premiar conteúdo genuinamente útil e punir tentativas de manipulação." },
      { type: "keypoints", points: ["SEO = aumentar tráfego orgânico (não pago) através dos buscadores", "As primeiras posições concentram a maioria absoluta dos cliques", "O campo tem especialidades: técnico, links, conteúdo; você atua principalmente em conteúdo", "O Google premia relevância e confiabilidade genuínas, não truques"] }
    ],
    quiz: [
      { q: "O que diferencia um resultado orgânico de um resultado pago no Google?", options: ["O resultado orgânico aparece sempre acima do pago", "O resultado orgânico é conquistado por relevância, sem pagamento direto por clique", "O resultado orgânico é marcado com a palavra 'Patrocinado'", "O resultado orgânico é exclusivo para grandes empresas"], correct: 1, explanation: "Resultados orgânicos são conquistados pelo mérito do conteúdo: relevância, autoridade e qualidade, sem que o site pague diretamente por cada clique." },
      { q: "Aproximadamente quantos % dos cliques vão para o primeiro resultado orgânico do Google?", options: ["5%", "10%", "27%", "50%"], correct: 2, explanation: "Estudos de CTR mostram que o primeiro resultado orgânico recebe cerca de 27% de todos os cliques. Isso cai drasticamente nas posições seguintes." },
      { q: "SERP significa:", options: ["Search Engine Ranking Position", "Search Engine Results Page", "Site Engagement Rate Protocol", "Structured Entry for Result Pages"], correct: 1, explanation: "SERP = Search Engine Results Page. É o nome técnico para a página de resultados que o Google exibe após uma pesquisa." },
      { q: "Qual é a responsabilidade principal de um content writer SEO?", options: ["Configurar o servidor e garantir velocidade do site", "Criar e otimizar conteúdo para ranquear, equilibrando escrita e boas práticas de SEO", "Construir backlinks de outros sites", "Gerenciar campanhas de Google Ads"], correct: 1, explanation: "O content writer SEO foca na criação e otimização de conteúdo. SEO Técnico e Link Building são especialidades diferentes." }
    ]
  },
  {
    id: 2, title: "Como os Buscadores Funcionam", subtitle: "Crawling, indexação e ranqueamento: o essencial para writers", group: "Visão Geral",
    content: [
      { type: "intro", text: "Você não precisa ser engenheiro para entender como o Google funciona. Mas entender o processo básico de como ele descobre, armazena e classifica conteúdo vai mudar a forma como você escreve." },
      { type: "h2", text: "Os três estágios: Crawl, Index, Rank" },
      { type: "p", text: "O processo do Google tem três fases distintas. Cada uma é uma condição para a próxima. Se seu conteúdo falha em qualquer etapa, ele não ranqueia." },
      { type: "h2", text: "1. Crawling: Descoberta" },
      { type: "p", text: "O Google usa robôs chamados crawlers para navegar pela web continuamente. O principal deles é o Googlebot. Esses robôs seguem links de página em página, descobrindo novos conteúdos e revisitando os já conhecidos." },
      { type: "term", term: "Googlebot", def: "O crawler (robô) do Google. Ele visita páginas da web, lê o conteúdo e segue os links que encontra, mapeando continuamente a internet." },
      { type: "example", text: "Analogia: imagine o Googlebot como um leitor incansável que visita bilhões de páginas por dia. Quando chega a uma página nova, ele lê o texto, vê as imagens, e segue todos os links, como se clicasse em cada um para explorar mais." },
      { type: "p", text: "Para um writer, isso significa: seus artigos precisam estar linkados a partir de algum lugar. Links internos, aqueles que você coloca dentro dos seus próprios artigos apontando para outras páginas do mesmo site, ajudam o Googlebot a navegar e descobrir seu conteúdo." },
      { type: "h2", text: "2. Indexação: Armazenamento" },
      { type: "p", text: "Depois de visitar uma página, o Googlebot envia as informações para um enorme banco de dados chamado de 'índice do Google'. Quando você pesquisa algo, o Google busca nesse índice, não na web em tempo real." },
      { type: "term", term: "Índice do Google", def: "O banco de dados gigantesco onde o Google armazena informações sobre todos os conteúdos que seus crawlers já visitaram. Apenas o que está no índice pode aparecer nos resultados de busca." },
      { type: "callout", text: "Se uma página não está indexada, ela simplesmente não existe para o Google, por mais bem escrita que seja. O Google Search Console mostra quais páginas do seu site estão indexadas." },
      { type: "h2", text: "3. Ranqueamento: Classificação" },
      { type: "p", text: "O Google usa centenas de sinais para decidir qual página merece aparecer em qual posição. Os principais: relevância (o conteúdo responde bem à pesquisa?), autoridade (o site é confiável na área?) e experiência (o usuário teve uma boa experiência?)." },
      { type: "example", text: "Exemplo real: dois artigos sobre 'como fazer pão caseiro'. O primeiro tem 400 palavras, sem subtítulos. O segundo tem 1.800 palavras, cobre ingredientes, técnica, variações, erros comuns. O segundo ranqueia melhor, não por ter mais palavras, mas por ser mais útil." },
      { type: "keypoints", points: ["Crawling: o Googlebot descobre seu conteúdo seguindo links", "Indexação: o conteúdo é armazenado no banco de dados do Google", "Ranqueamento: centenas de sinais determinam a posição nos resultados", "Links internos ajudam o Googlebot a encontrar seu conteúdo", "Conteúdo não indexado = invisível para o Google"] }
    ],
    quiz: [
      { q: "Qual é a função do Googlebot?", options: ["Exibir anúncios nas páginas de resultado", "Navegar pela web, ler conteúdo e seguir links para mapear a internet", "Avaliar a velocidade de carregamento dos sites", "Indexar apenas sites com certificado SSL"], correct: 1, explanation: "O Googlebot é o crawler do Google: um robô que visita páginas, lê o conteúdo e segue os links que encontra. É a primeira etapa para qualquer conteúdo aparecer nos resultados." },
      { q: "O que é o Índice do Google?", options: ["A lista de sites penalizados pelo Google", "A página de resultados exibida para o usuário", "O banco de dados onde o Google armazena informações sobre páginas visitadas", "O ranking oficial dos 100 melhores sites do mundo"], correct: 2, explanation: "O índice do Google é um gigantesco banco de dados com informações sobre todas as páginas que seus crawlers visitaram. Quando você pesquisa, o Google busca nesse índice, não na web em tempo real." },
      { q: "Por que links internos importam para SEO?", options: ["Porque o Google cobra por links internos clicados", "Porque ajudam o Googlebot a navegar e descobrir mais páginas do seu site", "Porque substituem a necessidade de backlinks externos", "Porque aumentam automaticamente o ranking da página linkada"], correct: 1, explanation: "Links internos criam caminhos para o Googlebot navegar pelo seu site. Uma página sem nenhum link apontando para ela pode não ser descoberta, independente da qualidade do conteúdo." },
      { q: "Qual é a ordem correta do processo do Google?", options: ["Indexação → Crawling → Ranqueamento", "Ranqueamento → Indexação → Crawling", "Crawling → Indexação → Ranqueamento", "Indexação → Ranqueamento → Crawling"], correct: 2, explanation: "O processo sempre segue essa ordem: 1) Crawling (descoberta), 2) Indexação (armazenamento), 3) Ranqueamento (classificação)." }
    ]
  },
  {
    id: 3, title: "SEO Técnico e Link Building", subtitle: "Noções básicas, anchor text e as principais técnicas de construção de links", group: "Visão Geral",
    content: [
      { type: "intro", text: "Como writer, você não vai configurar servidores nem construir links ativamente. Mas entender esses dois pilares do SEO vai fazer você ser um profissional mais completo e um colaborador mais eficiente." },
      { type: "h2", text: "SEO Técnico: o que é e por que você precisa saber" },
      { type: "p", text: "O SEO Técnico trata da saúde estrutural do site: os aspectos que afetam a capacidade do Google de rastrear, indexar e entender seu conteúdo. É o trabalho de devs e engenheiros de SEO, mas writers precisam conhecer os fundamentos." },
      { type: "term", term: "Core Web Vitals", def: "Conjunto de métricas do Google que medem a experiência do usuário: velocidade de carregamento (LCP), responsividade (INP) e estabilidade visual (CLS). São fatores de ranqueamento." },
      { type: "callout", text: "Como writer, sua contribuição para o SEO Técnico: não use imagens gigantes sem compressão, evite incorporar vídeos pesados diretamente no texto, e sempre forneça textos alternativos (alt text) para imagens." },
      { type: "h2", text: "Estrutura de URLs e Slugs" },
      { type: "p", text: "A URL de um artigo importa. Uma URL como 'site.com/blog/como-fazer-bolo-de-cenoura' é melhor que 'site.com/post?id=4729': é legível, descritiva e inclui a palavra-chave. Na maioria dos casos, o writer define o slug ao publicar um artigo." },
      { type: "term", term: "Slug", def: "A parte final e identificadora de uma URL. Em 'site.com/blog/seo-para-iniciantes', o slug é 'seo-para-iniciantes'. Deve ser curto, descritivo e incluir a palavra-chave principal." },
      { type: "h2", text: "Link Building: autoridade conquistada" },
      { type: "p", text: "Backlinks são links de outros sites apontando para o seu. O Google interpreta isso como votos de confiança: se sites respeitados linkam para você, você provavelmente tem conteúdo de qualidade. Quantidade e qualidade dos backlinks são dos sinais de ranqueamento mais poderosos que existem." },
      { type: "term", term: "Backlink", def: "Um link de outro site apontando para o seu. Backlinks de sites relevantes e com autoridade são um dos sinais mais fortes de ranqueamento para o Google." },
      { type: "term", term: "Domain Rating (DR) / Domain Authority (DA)", def: "Métricas de ferramentas como Ahrefs (DR) e Moz (DA) que estimam a autoridade geral de um domínio com base nos backlinks que ele recebe. Quanto maior, maior a autoridade percebida." },
      { type: "example", text: "Exemplo: um artigo sobre 'como tratar ansiedade' em um blog que recebe links do UOL e sites de hospitais vai ranquear muito melhor do que o mesmo artigo em um site sem backlinks, mesmo que o conteúdo seja idêntico." },
      { type: "h2", text: "Anchor Text: o texto que carrega o link" },
      { type: "p", text: "Anchor text é o texto clicável de um link. Para o Google, ele é um sinal adicional sobre o tema da página que está sendo linkada. Existem quatro tipos principais e cada um tem um papel diferente em uma estratégia de links." },
      { type: "term", term: "Anchor Text Exato", def: "Usa a keyword exata da página de destino. Ex: o link 'melhores laptops para programadores' aponta para um artigo sobre esse tema. Poderoso, mas excesso pode parecer manipulação para o Google." },
      { type: "term", term: "Anchor Text de Marca", def: "Usa o nome da empresa ou site. Ex: 'Ahrefs', 'Techcrunch'. É o tipo mais natural e seguro, muito comum em citações editoriais." },
      { type: "term", term: "Anchor Text Genérico", def: "Termos vagos como 'clique aqui', 'saiba mais', 'neste artigo'. Passam pouco contexto ao Google sobre o conteúdo da página linkada. Devem ser evitados em links internos sempre que possível." },
      { type: "h2", text: "Guest Posting e Digital PR" },
      { type: "p", text: "Guest posting é a prática de escrever artigos para outros sites do seu nicho em troca de um backlink. É uma das técnicas mais eficientes e escaláveis: você entrega valor editorial para o site parceiro, e ganha autoridade de volta para o seu." },
      { type: "p", text: "Digital PR é a criação de conteúdos jornalísticos, pesquisas originais e dados exclusivos que outros sites querem citar. Em vez de pedir links, você os atrai organicamente porque o conteúdo tem valor informativo real. Um survey com dados de mercado, por exemplo, pode gerar dezenas de links editoriais de portais relevantes." },
      { type: "callout", text: "Para writers: guest posting e digital PR são as técnicas de link building onde sua habilidade de escrita tem impacto direto na estratégia de autoridade do site." },
      { type: "keypoints", points: ["SEO Técnico cuida da saúde estrutural do site; relevante para writers em: imagens, slugs, alt text", "Anchor text descritivo ajuda o Google a entender o contexto do link; evite 'clique aqui'", "Guest posting: escreva para outros sites e conquiste backlinks com qualidade editorial", "Digital PR: crie dados e pesquisas originais que outros sites queiram citar organicamente", "Backlinks de sites com alta autoridade (DR/DA) têm mais peso no ranqueamento"] }
    ],
    quiz: [
      { q: "O que são Core Web Vitals?", options: ["Palavras-chave centrais de um site", "Métricas do Google que avaliam a experiência do usuário (velocidade, responsividade, estabilidade)", "O conjunto de backlinks mais importantes de um domínio", "As páginas principais de um site (home, sobre, contato)"], correct: 1, explanation: "Core Web Vitals são métricas criadas pelo Google para medir a qualidade da experiência do usuário: LCP (velocidade), INP (responsividade) e CLS (estabilidade visual). São fatores de ranqueamento." },
      { q: "Qual tipo de anchor text é mais indicado para links internos?", options: ["Genérico, como 'clique aqui' ou 'saiba mais'", "Descritivo, usando palavras que refletem o conteúdo da página de destino", "Sempre o nome da empresa ou marca", "Aleatório, para não parecer artificial ao Google"], correct: 1, explanation: "Anchor text descritivo transmite contexto ao Google sobre o conteúdo da página linkada. 'clique aqui' não diz nada; 'ferramentas de SEO para iniciantes' diz tudo." },
      { q: "O que é Guest Posting como técnica de link building?", options: ["Convidar outros escritores para publicar no seu site sem remuneração", "Escrever artigos para outros sites do seu nicho em troca de um backlink", "Comprar links em sites de terceiros para ganhar autoridade rápida", "Publicar o mesmo artigo em múltiplos sites simultaneamente"], correct: 1, explanation: "Guest posting é escrever conteúdo editorial de qualidade para outros sites relevantes do seu nicho. Em troca, você recebe um backlink. É uma das técnicas mais eficientes e legítimas de link building." },
      { q: "O que é Digital PR no contexto de link building?", options: ["Gerenciar perfis de redes sociais para gerar tráfego indireto", "Criar pesquisas, dados e conteúdos jornalísticos que outros sites queiram citar organicamente", "Distribuir press releases pagos em portais de notícias", "Publicar anúncios em veículos de imprensa digital"], correct: 1, explanation: "Digital PR é a produção de conteúdo com valor informativo genuíno, como surveys e estudos originais, que atraem links editoriais de forma natural." }
    ]
  },
  {
    id: 4, title: "Ferramentas Essenciais", subtitle: "GSC, GA4, Ahrefs e Semrush: o que um writer precisa saber", group: "Visão Geral",
    content: [
      { type: "intro", text: "SEO sem dados é achismo. As ferramentas certas transformam intuição em estratégia. Como writer, você vai usar algumas mais do que outras, mas conhecer todas te torna mais valioso para qualquer equipe." },
      { type: "h2", text: "As duas bases de dados fundamentais" },
      { type: "p", text: "Antes de mergulhar nas ferramentas pagas, é preciso conhecer as duas fontes de dados gratuitas e oficiais do Google. GSC e GA4 são complementares: uma foca em busca e SEO, a outra em comportamento de usuário. Juntas, formam a base analítica de qualquer estratégia séria." },
      { type: "h2", text: "Google Search Console (GSC): dados de busca" },
      { type: "p", text: "O GSC é gratuito, oficial do Google, e provavelmente a ferramenta mais importante que existe para SEO. Ele mostra como o Google enxerga seu site: quais páginas estão indexadas, quais erros existem, e, crucialmente, quais pesquisas estão trazendo cliques para cada página." },
      { type: "term", term: "Impressões", def: "No GSC, o número de vezes que seu site apareceu nos resultados de busca, mesmo que o usuário não tenha clicado. Impressões altas com cliques baixos indicam oportunidade de melhoria de título e meta description." },
      { type: "term", term: "CTR (Click-Through Rate)", def: "A porcentagem de impressões que resultam em cliques. CTR de 5% significa que, a cada 100 vezes que sua página apareceu, 5 pessoas clicaram. Influenciado principalmente pelo título e meta description." },
      { type: "term", term: "Queries (Search Terms)", def: "As palavras exatas que as pessoas digitaram no Google e encontraram seu site. No GSC, é possível ver quais queries geram mais impressões e cliques para cada página." },
      { type: "example", text: "Uso prático: você publicou um artigo sobre 'café coado'. No GSC, vê que ele aparece muito para 'tempo de preparo café coado', mas o artigo não menciona isso diretamente. Isso é uma dica de ouro: adicionar essa informação pode aumentar o CTR e as posições." },
      { type: "h2", text: "Google Analytics 4 (GA4): comportamento de usuário" },
      { type: "p", text: "Enquanto o GSC mostra como você é encontrado, o GA4 mostra o que acontece depois que o usuário chega. É a ferramenta de análise de comportamento: como as pessoas navegam, quanto tempo ficam, onde saem, quais páginas convertem melhor." },
      { type: "term", term: "Sessões e Usuários", def: "No GA4, sessões representam visitas ao site; usuários representam pessoas distintas. A diferença entre as duas métricas revela se você está atraindo visitantes novos ou recorrentes." },
      { type: "term", term: "Engagement Time (Tempo de Engajamento)", def: "Quanto tempo o usuário ficou ativamente interagindo com a página. É a métrica que substitui o antigo 'tempo na página' no GA4, e é mais precisa porque filtra abas abertas mas não acessadas." },
      { type: "p", text: "Para writers, o GA4 é valioso para entender qual conteúdo retém leitores (alto engagement time) e qual perde a atenção rapidamente. Um artigo com alto tráfego mas baixo engagement time provavelmente não está entregando o que o título promete." },
      { type: "callout", text: "Resumo prático: use GSC para entender como o Google enxerga seu conteúdo e quais termos trazem tráfego. Use GA4 para entender o que os usuários fazem depois que chegam. Um alimenta o outro." },
      { type: "h2", text: "Ahrefs" },
      { type: "p", text: "Ahrefs é uma ferramenta paga que é o padrão da indústria para pesquisa de palavras-chave, análise de backlinks e pesquisa competitiva. Para writers, as funcionalidades mais usadas são o Keyword Explorer e o Content Explorer." },
      { type: "term", term: "KD (Keyword Difficulty)", def: "Métrica do Ahrefs (0-100) que estima o quanto é difícil ranquear na primeira página do Google para uma palavra-chave. Quanto mais alta, mais autoridade e backlinks você vai precisar." },
      { type: "term", term: "Content Gap", def: "Análise que mostra palavras-chave para as quais os concorrentes ranqueiam, mas você não. Uma das melhores formas de descobrir oportunidades de conteúdo." },
      { type: "h2", text: "Semrush" },
      { type: "p", text: "O Semrush é concorrente direto do Ahrefs, com funcionalidades similares mas com algumas diferenças na interface e nos dados. Muitas equipes usam ambas porque se complementam. O Semrush tem uma ferramenta de auditoria de conteúdo particularmente boa." },
      { type: "keypoints", points: ["GSC: dados de busca e SEO, gratuito e oficial do Google", "GA4: comportamento do usuário após chegar ao site (engajamento, navegação, conversões)", "GSC + GA4 são as duas bases de dados fundamentais de qualquer estratégia", "Ahrefs: padrão da indústria para keywords, backlinks e análise de concorrentes", "Content Gap mostra o que os concorrentes cobrem que você ainda não cobre"] }
    ],
    quiz: [
      { q: "Qual é a diferença principal entre GSC e GA4?", options: ["GSC é pago; GA4 é gratuito", "GSC foca em dados de busca e indexação; GA4 foca em comportamento do usuário após chegar ao site", "GSC é para mobile; GA4 é para desktop", "GSC mostra tráfego pago; GA4 mostra tráfego orgânico"], correct: 1, explanation: "GSC e GA4 são complementares: o GSC mostra como você é encontrado (queries, impressões, CTR, indexação), enquanto o GA4 mostra o que acontece depois (engajamento, navegação, conversões)." },
      { q: "O que são 'queries' no Google Search Console?", options: ["Erros técnicos encontrados pelo Googlebot", "As pesquisas exatas que trouxeram pessoas ao seu site", "O número total de páginas indexadas", "Links externos apontando para seu site"], correct: 1, explanation: "Queries (Search Terms) são as palavras e frases exatas que os usuários digitaram no Google e resultaram em impressões ou cliques para o seu site. São uma fonte valiosa de insights para otimização." },
      { q: "O que o Engagement Time do GA4 mede?", options: ["Quantas páginas o usuário visitou em uma sessão", "Quanto tempo o usuário ficou ativamente interagindo com a página", "A velocidade de carregamento da página", "O número de conversões por visita"], correct: 1, explanation: "Engagement Time é o tempo que o usuário passou ativamente interagindo com a página. Um engagement time baixo pode indicar que o conteúdo não está entregando o que o título promete." },
      { q: "O que é uma análise de Content Gap?", options: ["Uma auditoria de conteúdo duplicado dentro do seu próprio site", "Uma análise que identifica keywords para as quais os concorrentes ranqueiam, mas você não", "Um relatório de palavras-chave que perderam volume de busca", "A comparação entre o tamanho do seu conteúdo e o dos concorrentes"], correct: 1, explanation: "Content Gap identifica oportunidades: keywords que seus concorrentes já cobrem e ranqueiam, mas que você ainda não abordou. É uma das formas mais eficientes de descobrir pautas com potencial real." }
    ]
  },
  {
    id: 5, title: "SEO em 2026", subtitle: "IA, AI Overviews, GEO e AEO: o que muda para quem produz conteúdo", group: "Visão Geral",
    content: [
      { type: "intro", text: "O SEO está passando pela maior transformação desde o surgimento do Google. Entender o que está mudando não é opcional: é a diferença entre construir uma carreira sólida ou dominar técnicas que já estão sendo superadas." },
      { type: "h2", text: "AI Overviews: o Google gerando respostas diretas" },
      { type: "p", text: "Os AI Overviews (anteriormente chamados de SGE) são resumos gerados por IA que o Google exibe no topo dos resultados para muitas pesquisas. Em vez de uma lista de links, o usuário recebe uma resposta direta. Isso muda completamente a dinâmica de tráfego." },
      { type: "term", term: "AI Overviews", def: "Respostas geradas por IA que o Google exibe diretamente na SERP, compilando informações de múltiplas fontes. Podem reduzir cliques para resultados orgânicos em buscas informacionais simples." },
      { type: "p", text: "O impacto nos writers: buscas simples agora têm muito menos cliques disponíveis. Por outro lado, o conteúdo citado dentro dos AI Overviews ganha visibilidade enorme. O jogo mudou: você quer ser a fonte que o Google cita, não apenas ranquear na posição 3." },
      { type: "h2", text: "GEO: Generative Engine Optimization" },
      { type: "p", text: "GEO é a prática de otimizar conteúdo para ser citado por sistemas de IA generativa: ChatGPT, Perplexity, Gemini, AI Overviews. Diferente do SEO tradicional (que otimiza para o algoritmo do buscador), o GEO otimiza para modelos de linguagem." },
      { type: "term", term: "GEO (Generative Engine Optimization)", def: "Conjunto de práticas que aumentam a probabilidade de um conteúdo ser citado ou referenciado por sistemas de IA generativa, como ChatGPT, Perplexity e os AI Overviews do Google." },
      { type: "p", text: "As práticas de GEO mais eficazes para writers: usar declarações claras e factuais que podem ser facilmente citadas; incluir dados, estatísticas e fontes confiáveis; estruturar o conteúdo com definições explícitas de termos; ter autoridade reconhecível." },
      { type: "h2", text: "AEO: Answer Engine Optimization" },
      { type: "p", text: "AEO é a prática de otimizar conteúdo para responder a perguntas de forma direta, da forma como os 'answer engines' preferem. Na prática, isso significa estruturar o conteúdo em formato de pergunta e resposta, com respostas concisas logo abaixo de cada pergunta." },
      { type: "term", term: "AEO (Answer Engine Optimization)", def: "Prática de estruturar o conteúdo para ser extraído por sistemas que buscam respostas diretas: assistentes de voz, featured snippets, AI Overviews. Foco em clareza, objetividade e estrutura de Q&A." },
      { type: "example", text: "Exemplo de AEO: em vez de começar um parágrafo sobre fotossíntese com contexto e histórico, você começa com: 'Fotossíntese é o processo pelo qual plantas convertem luz solar, água e CO₂ em glicose e oxigênio.' Direto, citável, perfeito para uma IA extrair como resposta." },
      { type: "callout", text: "A mensagem para writers: aprenda GEO e AEO como extensões naturais do seu trabalho, não como substituições. Estruture respostas claras, inclua dados verificáveis, e escreva com autoridade sobre o que você realmente conhece." },
      { type: "keypoints", points: ["AI Overviews resumem respostas na SERP: menos cliques para buscas simples, mais visibilidade para fontes citadas", "GEO = otimizar para ser citado por ChatGPT, Perplexity, Gemini e AI Overviews", "AEO = estruturar conteúdo em Q&A direto para ser extraído como resposta", "Conteúdo com dados, definições claras e autoridade real é favorecido por IAs", "Fundamentos de qualidade continuam: GEO e AEO são extensões, não substituições"] }
    ],
    quiz: [
      { q: "O que são os AI Overviews do Google?", options: ["Uma ferramenta de análise de conteúdo com IA", "Resumos gerados por IA exibidos no topo da SERP respondendo diretamente às pesquisas", "O algoritmo principal de ranqueamento do Google desde 2024", "Anúncios personalizados gerados por inteligência artificial"], correct: 1, explanation: "AI Overviews são respostas geradas por IA que o Google exibe no topo dos resultados. Podem reduzir cliques para orgânicos em buscas informacionais, mas quem é citado ganha visibilidade enorme." },
      { q: "O que diferencia GEO de SEO tradicional?", options: ["GEO foca em velocidade de carregamento; SEO foca em conteúdo", "GEO otimiza para ser citado por IAs generativas; SEO otimiza para o algoritmo dos buscadores", "GEO é para sites de comércio eletrônico; SEO é para blogs", "GEO usa apenas dados estruturados; SEO usa texto"], correct: 1, explanation: "SEO tradicional otimiza para o algoritmo do Google ranquear sua página. GEO otimiza para que sistemas de IA como ChatGPT, Perplexity e Gemini citem e referenciem seu conteúdo." },
      { q: "Qual estrutura de conteúdo é mais favorecida pela AEO?", options: ["Textos longos sem divisões, em formato de ensaio", "Conteúdo em formato de pergunta e resposta, com respostas diretas logo abaixo de cada questão", "Apenas conteúdo em vídeo com transcrição automática", "Listas sem numeração com keywords repetidas"], correct: 1, explanation: "AEO favorece conteúdo estruturado em Q&A: uma pergunta clara seguida de uma resposta concisa e direta. Esse formato facilita a extração por sistemas de IA e assistentes de voz." },
      { q: "Qual prática de escrita ajuda tanto no GEO quanto no AEO?", options: ["Repetir a keyword principal no mínimo 10 vezes", "Incluir dados verificáveis, definições claras e declarações factuais diretas", "Usar apenas parágrafos longos sem subtítulos", "Evitar citar fontes externas para manter o usuário no site"], correct: 1, explanation: "Conteúdo com dados verificáveis, definições explícitas e declarações factuais claras é mais fácil de ser extraído e citado por IAs, favorecendo tanto o GEO quanto o AEO." }
    ]
  },
  {
    id: 6, title: "Palavras-chave", subtitle: "Como pesquisar, avaliar e escolher a keyword certa para cada peça", group: "CONTENT WRITING",
    content: [
      { type: "intro", text: "Pesquisa de palavras-chave é a base de toda estratégia de conteúdo SEO. Se você acerta aqui, o resto do trabalho tem direção. Se erra, você pode escrever conteúdo excelente que ninguém encontra." },
      { type: "h2", text: "O que é uma palavra-chave (keyword)" },
      { type: "p", text: "Uma keyword não é apenas uma palavra. É a representação da intenção de uma pesquisa. 'café' é uma palavra. 'como fazer café coado em casa' é uma keyword: ela carrega um objetivo claro, um usuário específico, e um tipo de conteúdo esperado." },
      { type: "term", term: "Short-tail Keywords", def: "Palavras-chave curtas (1-2 palavras), com alto volume de busca e alta competição. Ex: 'café', 'receitas', 'SEO'. Difíceis de ranquear para sites sem autoridade." },
      { type: "term", term: "Long-tail Keywords", def: "Palavras-chave mais específicas (3+ palavras), com volume menor mas intenção mais clara e muito mais fáceis de ranquear. Ex: 'como fazer café coado sem coador'. São o pão e manteiga de sites novos." },
      { type: "example", text: "Analogia: short-tail keywords são como pescar no oceano com uma rede: você compete com todos. Long-tail keywords são como pescar em um lago específico com isca certa: menos peixes, mas muito mais chance de pegar." },
      { type: "h2", text: "As três métricas essenciais" },
      { type: "p", text: "Ao avaliar uma keyword, você analisa três números principais: Volume (quantas buscas por mês), KD (Keyword Difficulty, quão difícil é ranquear), e CPC (Cost Per Click, o valor que anunciantes pagam por clique, indicador de valor comercial)." },
      { type: "term", term: "Volume de Busca", def: "Estimativa mensal de quantas vezes uma keyword é pesquisada. Varia muito: 'SEO' tem centenas de milhares; 'como fazer bolo de cenoura sem glúten para diabéticos' tem muito menos, mas quem busca, busca com intenção clara." },
      { type: "term", term: "CPC (Cost Per Click)", def: "Quanto anunciantes do Google Ads pagam por clique em uma keyword. Um CPC alto indica que a keyword tem alto valor comercial: interessante para sites que vendem algo relacionado." },
      { type: "h2", text: "O processo de pesquisa na prática" },
      { type: "p", text: "Passo 1: comece com uma keyword seed, o tema central do seu conteúdo. Passo 2: coloque no Ahrefs ou Semrush e explore sugestões relacionadas. Passo 3: filtre por KD adequado ao seu site (sites novos: KD abaixo de 20; sites com alguma autoridade: KD abaixo de 40). Passo 4: verifique a intenção de busca dos resultados atuais." },
      { type: "term", term: "Keyword Seed", def: "A palavra ou frase inicial usada como ponto de partida para uma pesquisa de palavras-chave. A partir dela, as ferramentas geram centenas de variações e sugestões relacionadas." },
      { type: "h2", text: "Keyword Cannibalization: o erro silencioso" },
      { type: "p", text: "Cannibalization acontece quando dois ou mais artigos do mesmo site competem pela mesma keyword. Resultado: o Google fica confuso sobre qual ranquear, e ambos ficam em posições piores do que qualquer um ficaria sozinho." },
      { type: "term", term: "Keyword Cannibalization", def: "Quando múltiplas páginas do mesmo site competem pela mesma keyword principal. Divide a autoridade e confunde o Google sobre qual página priorizar. Normalmente, ambas ranqueiam mal." },
      { type: "callout", text: "Regra prática: um artigo, uma keyword primária. Você pode incluir keywords secundárias e relacionadas no mesmo artigo, mas o foco principal de cada peça deve ser único dentro do site." },
      { type: "keypoints", points: ["Keywords representam intenção de busca, não apenas palavras isoladas", "Long-tail keywords: menos volume, mais conversão, mais fáceis de ranquear", "Avalie: Volume (demanda), KD (dificuldade), CPC (valor comercial)", "Sites novos devem mirar KD abaixo de 20; sites com autoridade podem tentar KD abaixo de 40", "Cada artigo deve ter uma keyword primária única para evitar cannibalization"] }
    ],
    quiz: [
      { q: "Por que long-tail keywords são geralmente melhores para sites novos?", options: ["Porque têm volume de busca maior", "Porque têm menor competição e intenção mais clara, facilitando o ranqueamento inicial", "Porque o Google não monitora long-tail keywords", "Porque são indexadas mais rapidamente pelo Googlebot"], correct: 1, explanation: "Long-tail keywords têm menos concorrência (KD mais baixo) e representam usuários com intenção mais específica, o que facilita tanto o ranqueamento quanto a conversão." },
      { q: "Um site novo sem autoridade deve mirar keywords com KD de quanto?", options: ["KD acima de 70", "KD entre 40 e 60", "KD abaixo de 20", "KD não importa para sites novos"], correct: 2, explanation: "Sites sem autoridade de domínio têm pouca chance de ranquear para keywords competitivas. A estratégia correta é começar com KD baixo (abaixo de 20), construir autoridade e tráfego, e depois mirar keywords mais difíceis." },
      { q: "O que é Keyword Cannibalization?", options: ["Usar a mesma keyword em mais de um parágrafo do mesmo artigo", "Quando múltiplas páginas do mesmo site competem pela mesma keyword principal", "Copiar keywords de sites concorrentes", "Usar uma keyword muito competitiva para um site pequeno"], correct: 1, explanation: "Cannibalization acontece quando dois ou mais artigos do mesmo site têm a mesma keyword principal. O Google divide a autoridade entre eles: ambas ficam em posições piores." },
      { q: "O que o CPC (Cost Per Click) indica para um content writer?", options: ["Quantas palavras o artigo deve ter", "O valor comercial da keyword: quanto anunciantes pagam por ela", "A velocidade de indexação da página", "O número de cliques que a keyword vai trazer"], correct: 1, explanation: "CPC alto indica que anunciantes pagam caro por aquela keyword, o que significa que ela tem valor comercial elevado." }
    ]
  },
  {
    id: 7, title: "Intenção de Busca", subtitle: "O conceito mais importante do SEO moderno", group: "CONTENT WRITING",
    content: [
      { type: "intro", text: "Se você só aprender uma coisa neste curso, que seja esta: acertar a intenção de busca é mais importante do que qualquer outra técnica de SEO. É o pré-requisito para tudo mais funcionar." },
      { type: "h2", text: "O que é intenção de busca" },
      { type: "p", text: "Intenção de busca (search intent) é o objetivo real por trás de uma pesquisa. Quando alguém pesquisa no Google, não está apenas buscando palavras: está buscando um resultado. O Google é muito bom em identificar isso, e ranqueia o conteúdo que melhor corresponde a essa intenção." },
      { type: "example", text: "Exemplo simples: 'bolo de chocolate'. Parece uma keyword simples, mas a intenção é 'receita': o usuário quer fazer um bolo. Um artigo que explica a história do bolo de chocolate não vai ranquear bem para essa keyword, por mais bem escrito que seja. Formato errado = intenção errada = sem ranqueamento." },
      { type: "h2", text: "Os 4 tipos de intenção de busca" },
      { type: "term", term: "1. Informacional", def: "O usuário quer aprender algo. Ex: 'o que é SEO', 'como funciona o ciclo da água', 'sintomas de gripe'. Conteúdo ideal: artigos explicativos, guias, tutoriais." },
      { type: "term", term: "2. Navegacional", def: "O usuário quer encontrar um site ou página específica. Ex: 'facebook login', 'Ahrefs pricing', 'Gmail'. O conteúdo ideal para esse usuário é o próprio site que ele quer. Difícil competir." },
      { type: "term", term: "3. Transacional", def: "O usuário quer comprar ou realizar uma ação. Ex: 'comprar iPhone 15 barato', 'assinar Netflix'. Conteúdo ideal: páginas de produto, landing pages de conversão." },
      { type: "term", term: "4. Investigação Comercial", def: "O usuário pesquisa antes de comprar. Ex: 'melhor notebook para programar 2026', 'Ahrefs vs Semrush'. Conteúdo ideal: comparativos, reviews, listas de melhores." },
      { type: "h2", text: "Como identificar a intenção de busca" },
      { type: "p", text: "A forma mais simples e mais confiável: pesquise a keyword no Google e analise os 5 primeiros resultados orgânicos. O Google já fez o trabalho de descobrir qual tipo de conteúdo satisfaz aquela intenção. Pergunte-se: são artigos? Vídeos? Páginas de produto? Listas? Guias? Que formato predomina?" },
      { type: "callout", text: "Regra de ouro: antes de escrever qualquer coisa, pesquise a keyword no Google. O que aparece nos primeiros resultados é o gabarito. Seu conteúdo precisa corresponder àquele formato e profundidade, ou superá-lo." },
      { type: "keypoints", points: ["Intenção de busca = o objetivo real por trás de uma pesquisa", "4 tipos: Informacional, Navegacional, Transacional, Investigação Comercial", "O formato do conteúdo deve corresponder à intenção: texto nem sempre é a resposta certa", "Método prático: pesquise a keyword e analise os top 5 resultados orgânicos", "Conteúdo excelente com intenção errada não ranqueia, sem exceção"] }
    ],
    quiz: [
      { q: "Qual é a intenção de busca de alguém que pesquisa 'Ahrefs vs Semrush'?", options: ["Informacional: quer saber o que são essas ferramentas", "Navegacional: quer acessar um dos dois sites", "Transacional: quer comprar uma das ferramentas agora", "Investigação Comercial: está pesquisando antes de decidir qual assinar"], correct: 3, explanation: "Pesquisas de comparação ('X vs Y', 'melhor X para Y') são de Investigação Comercial: o usuário está considerando uma compra ou decisão e quer informação para escolher. O conteúdo ideal é um comparativo detalhado." },
      { q: "Qual é a forma mais eficiente de identificar a intenção de busca de uma keyword?", options: ["Usar o Keyword Planner do Google Ads para ver o tipo de anúncio", "Pesquisar a keyword no Google e analisar o formato e tipo dos top 5 resultados orgânicos", "Perguntar para o time de marketing qual é a intenção", "Verificar o volume de busca: keywords com mais volume sempre são informacionais"], correct: 1, explanation: "A SERP é o gabarito mais confiável. O Google já processou milhões de dados para entender qual tipo de conteúdo satisfaz aquela intenção. Os primeiros resultados mostram o formato esperado: artigo, lista, produto, vídeo." },
      { q: "Um blog publicou um artigo informativo sobre 'comprar notebook gamer' mas não consegue ranquear. Qual é o problema mais provável?", options: ["O artigo não tem keywords suficientes no texto", "A intenção de busca é transacional/comercial, mas o conteúdo é informativo: formato errado", "O artigo é muito longo para o Google indexar", "O site precisa de mais anúncios para ranquear"], correct: 1, explanation: "Pesquisas com intenção transacional ('comprar X') precisam de páginas de produto ou comparativos, não de artigos informativos gerais. O formato incompatível com a intenção é uma das razões mais comuns de falha de ranqueamento." },
      { q: "Alguém pesquisa 'como tirar mancha de vinho do sofá'. Qual é a intenção?", options: ["Transacional", "Navegacional", "Informacional", "Investigação Comercial"], correct: 2, explanation: "Buscas com 'como', 'o que é', 'por que', 'quando' quase sempre indicam intenção informacional. O usuário quer aprender um processo. O conteúdo ideal é um tutorial ou guia passo a passo." }
    ]
  },
  {
    id: 8, title: "SEO On-Page", subtitle: "Title tags, meta descriptions, headings e otimização estratégica no texto", group: "CONTENT WRITING",
    content: [
      { type: "intro", text: "SEO On-Page é o que você controla diretamente em cada artigo que publica. É onde o trabalho do writer mais aparece, e onde a maioria dos iniciantes comete os mesmos erros." },
      { type: "h2", text: "Title Tag: o elemento mais importante" },
      { type: "p", text: "A title tag é o título que aparece nos resultados do Google (em azul, clicável) e na aba do navegador. É diferente do H1 do artigo, embora frequentemente sejam parecidos. A title tag é fator de ranqueamento direto e influencia fortemente o CTR." },
      { type: "term", term: "Title Tag", def: "O título HTML da página, que aparece nos resultados do Google e na aba do navegador. Deve incluir a keyword principal (de preferência no início), ter entre 50-60 caracteres, e ser atraente para cliques." },
      { type: "example", text: "Exemplo de title tag bem otimizada: 'Como Fazer Pão Caseiro: Receita Simples para Iniciantes'. Keyword principal no início, benefício claro, dentro do limite de caracteres. Ruim: 'Receita de pão | Blog da Maria | Confira também nossas outras receitas'." },
      { type: "h2", text: "Meta Description: não é fator de ranqueamento, mas importa" },
      { type: "p", text: "A meta description é o texto descritivo que aparece abaixo do título nos resultados do Google. O Google não usa para ranquear diretamente, mas influencia o CTR, porque é o que convence o usuário a clicar. Um bom CTR melhora seu ranqueamento indiretamente." },
      { type: "term", term: "Meta Description", def: "Descrição curta da página (155-160 caracteres) exibida nos resultados do Google. Deve resumir o conteúdo de forma atraente, incluir a keyword principal e ter um call-to-action implícito." },
      { type: "term", term: "CTA (Call to Action)", def: "Qualquer elemento que convida o usuário a realizar uma ação específica: 'Leia o guia completo', 'Descubra como', 'Veja os melhores exemplos'. Em meta descriptions, um CTA implícito aumenta o CTR; em artigos, direciona o leitor para a próxima etapa." },
      { type: "h2", text: "Hierarquia de Headings: H1, H2, H3" },
      { type: "p", text: "Headings são a estrutura do seu artigo. Cada página deve ter um único H1, o título principal do artigo, que geralmente inclui a keyword principal. Os H2s são as seções principais. Os H3s são subseções dentro de H2s. O Google usa essa hierarquia para entender o tema coberto." },
      { type: "term", term: "H1", def: "O título principal de um artigo. Deve aparecer uma única vez por página, incluir a keyword principal e deixar claro do que trata o conteúdo." },
      { type: "callout", text: "Erro comum: usar H2s ou H3s apenas por estética sem considerar a hierarquia semântica. O Google lê a estrutura de headings para entender o que é mais importante na página." },
      { type: "h2", text: "Keyword Placement: onde e como usar a keyword" },
      { type: "p", text: "Regra geral: inclua a keyword principal no H1, nos primeiros 100 palavras do texto, em pelo menos um H2, e naturalmente ao longo do conteúdo. Mas, e isso é crucial, escreva para o leitor, não para o algoritmo. Use variações e sinônimos naturalmente." },
      { type: "term", term: "LSI Keywords", def: "Termos semanticamente relacionados à keyword principal. Ex: para 'bolo de chocolate', LSI keywords incluem 'cacau', 'massa', 'cobertura', 'receita', 'forno'. O Google usa esses termos para entender o contexto do conteúdo." },
      { type: "h2", text: "Links Internos e Alt Text" },
      { type: "p", text: "Links internos conectam artigos relacionados do mesmo site, distribuindo autoridade e ajudando o Googlebot a navegar. Ao escrever, identifique oportunidades de linkar para outros artigos relevantes com anchor text descritivo (nunca 'clique aqui')." },
      { type: "term", term: "Alt Text", def: "Descrição textual de uma imagem, inserida no atributo alt do HTML. Serve para acessibilidade (leitores de tela) e SEO (o Google lê alt text para entender o conteúdo da imagem). Deve ser descritivo e incluir a keyword quando relevante." },
      { type: "keypoints", points: ["Title Tag: 50-60 caracteres, keyword no início, influencia ranqueamento e CTR", "Meta Description: não rankeia diretamente, mas influencia cliques com um CTA implícito", "CTA: direciona a ação do usuário, tanto na SERP quanto dentro do artigo", "Um H1 por página; H2s para seções principais; H3s para subseções", "Links internos com anchor text descritivo distribuem autoridade no site"] }
    ],
    quiz: [
      { q: "Qual é o tamanho ideal de uma title tag?", options: ["20-30 caracteres", "50-60 caracteres", "80-100 caracteres", "Mais de 120 caracteres"], correct: 1, explanation: "Title tags com 50-60 caracteres são exibidas completamente nos resultados do Google. Títulos muito curtos perdem espaço de comunicação; muito longos são cortados com '...' e perdem impacto." },
      { q: "O que é um CTA e por que importa no SEO On-Page?", options: ["Um tipo de dado estruturado para rich snippets", "Um elemento que convida o usuário a realizar uma ação, aumentando engajamento e CTR", "A sigla para Core Technical Attributes", "Uma ferramenta de análise de conversões do GA4"], correct: 1, explanation: "CTA (Call to Action) é qualquer elemento que direciona o usuário a uma ação. Em meta descriptions, um CTA implícito aumenta o CTR na SERP. Dentro dos artigos, CTAs guiam o leitor para a próxima etapa." },
      { q: "Quantos H1s um artigo deve ter?", options: ["Nenhum: H1 é redundante com o title tag", "Um único H1", "Dois ou três, distribuídos ao longo do texto", "Quantos forem necessários para organizar o conteúdo"], correct: 1, explanation: "Cada página deve ter um único H1, o título principal do conteúdo. Múltiplos H1s confundem o Google sobre qual é o tema principal. A hierarquia correta é: um H1, múltiplos H2s, H3s dentro de H2s." },
      { q: "O que é alt text e por que importa para SEO?", options: ["O texto alternativo exibido quando o vídeo não carrega", "A descrição textual de uma imagem que ajuda o Google a entendê-la e melhora acessibilidade", "O título que aparece quando o mouse passa sobre um link", "O texto de backup exibido quando o JavaScript está desativado"], correct: 1, explanation: "Alt text é a descrição textual de uma imagem inserida no código HTML. O Google não 'vê' imagens como humanos: ele lê o alt text para entender o que elas mostram. Também é essencial para acessibilidade." }
    ]
  },
  {
    id: 9, title: "SEO de Conteúdo", subtitle: "Como estruturar artigos que ranqueiam, E-E-A-T e content refresh", group: "CONTENT WRITING",
    content: [
      { type: "intro", text: "Escrever para SEO vai muito além de inserir keywords. É sobre criar o conteúdo mais completo, útil e confiável sobre um tema, de uma forma que tanto o usuário quanto o Google reconheçam como tal." },
      { type: "h2", text: "E-E-A-T: o framework de qualidade do Google" },
      { type: "p", text: "E-E-A-T significa Experience, Expertise, Authoritativeness e Trustworthiness. É o framework que o Google usa para avaliar a qualidade de um conteúdo, especialmente para temas que afetam a vida das pessoas (saúde, finanças, segurança)." },
      { type: "term", term: "E-E-A-T", def: "Experience (Experiência), Expertise (Especialização), Authoritativeness (Autoridade) e Trustworthiness (Confiabilidade). O framework do Google para avaliar a qualidade e credibilidade do conteúdo." },
      { type: "p", text: "Na prática, como writer, você demonstra E-E-A-T: citando fontes confiáveis com links para elas, incluindo exemplos baseados em experiência real, tendo uma bio de autor que demonstra especialidade, evitando afirmações sem embasamento, e sendo transparente sobre limitações." },
      { type: "h2", text: "Estrutura de um artigo que ranqueia" },
      { type: "p", text: "Artigos bem-sucedidos no SEO geralmente seguem uma estrutura: introdução que captura atenção e define o que o leitor vai ganhar; seções organizadas por H2s que cobrem os subtópicos esperados; exemplos práticos dentro de cada seção; elementos de escaneabilidade (listas, tabelas, callouts); e uma conclusão com síntese e CTA." },
      { type: "example", text: "Pesquise 'como investir em renda fixa' e veja os primeiros resultados. Provavelmente cobrem: o que é renda fixa, tipos disponíveis, como escolher, quanto investir, vantagens e riscos. Isso é o 'gabarito': os subtópicos que o Google sabe que os usuários esperam ver cobertos." },
      { type: "h2", text: "Profundidade vs. Extensão" },
      { type: "p", text: "Um erro comum: confundir artigos longos com artigos bons. O que importa é profundidade: cobrir todos os ângulos relevantes de um tema, com informação real e útil. Um artigo de 800 palavras denso pode superar um de 3.000 palavras cheio de fluff." },
      { type: "term", term: "Fluff", def: "Texto sem substância incluído apenas para aumentar o número de palavras. O Google penaliza conteúdo ralo. Exemplos: introduções longas antes de chegar ao ponto, repetição da mesma informação com palavras diferentes." },
      { type: "h2", text: "Featured Snippets: a posição zero" },
      { type: "p", text: "Featured Snippets são os boxes que aparecem acima dos resultados orgânicos respondendo diretamente a uma pergunta. Para conquistar um, estruture a resposta de forma direta: faça a pergunta como H2/H3 e responda nos primeiros 2-3 parágrafos abaixo, de forma concisa (40-60 palavras)." },
      { type: "term", term: "Featured Snippet", def: "Caixa destacada que aparece no topo da SERP (posição 0) com uma resposta direta extraída de uma página. Tipos: parágrafo, lista numerada, tabela. Capturar snippets aumenta significativamente o CTR." },
      { type: "h2", text: "Content Refresh: otimizar o que já existe" },
      { type: "p", text: "Conteúdo publicado não é estático. Os melhores resultados em SEO frequentemente vêm de atualizar artigos existentes, não de publicar sempre algo novo. Um artigo que está na posição 8 pode chegar à posição 3 com uma boa atualização: novas informações, cobertura de subtópicos que faltavam, e otimização de title e meta." },
      { type: "callout", text: "Estratégia comprovada: use o GSC para identificar artigos com muitas impressões mas CTR ou posição baixa. Esses são candidatos perfeitos para content refresh: o Google já considera o conteúdo relevante, mas algo precisa melhorar." },
      { type: "keypoints", points: ["E-E-A-T: demonstre experiência, especialidade, autoridade e confiabilidade", "Cubra todos os subtópicos esperados: pesquise os top 5 resultados como gabarito", "Profundidade importa mais que extensão; fluff prejudica, não ajuda", "Featured Snippets: resposta direta e concisa logo abaixo de uma pergunta em heading", "Content Refresh de artigos existentes frequentemente supera publicar conteúdo novo"] }
    ],
    quiz: [
      { q: "O que significa E-E-A-T?", options: ["Easy, Engaging, Accurate, Tested", "Experience, Expertise, Authoritativeness, Trustworthiness", "Engagement, Exits, Actions, Traffic", "Edits, Errors, Audits, Tags"], correct: 1, explanation: "E-E-A-T = Experience (Experiência), Expertise (Especialização), Authoritativeness (Autoridade), Trustworthiness (Confiabilidade). É o framework do Google para avaliar a qualidade e credibilidade de um conteúdo." },
      { q: "O que é 'fluff' no contexto de conteúdo SEO?", options: ["Conteúdo muito técnico para o público-alvo", "Texto sem substância incluído apenas para aumentar o número de palavras", "Erros gramaticais que prejudicam a leitura", "Conteúdo duplicado de outros sites"], correct: 1, explanation: "Fluff é texto vazio que não acrescenta informação útil: introduções longas demais, repetições, conclusões que apenas repetem o que foi dito. O Google penaliza conteúdo ralo." },
      { q: "Qual é a melhor estratégia para conquistar um Featured Snippet?", options: ["Ter o site mais antigo da categoria", "Incluir a keyword no mínimo 20 vezes no artigo", "Fazer a pergunta como heading e responder de forma direta e concisa logo abaixo", "Publicar conteúdo com mais de 5.000 palavras"], correct: 2, explanation: "Featured Snippets são extraídos de respostas diretas e concisas. A estrutura ideal: H2 com a pergunta + resposta de 40-60 palavras logo abaixo. O Google extrai exatamente esse trecho para exibir na SERP." },
      { q: "Por que Content Refresh é tão importante quanto criar conteúdo novo?", options: ["Porque o Google penaliza conteúdo novo publicado com frequência", "Porque atualizar artigos existentes frequentemente melhora rankings sem custo de criação do zero", "Porque o Google só indexa atualizações, não conteúdo novo", "Porque artigos novos nunca aparecem no Featured Snippet"], correct: 1, explanation: "Artigos existentes já têm histórico de indexação, backlinks acumulados e dados no GSC. Atualizar um artigo na posição 8 pode levá-lo à posição 3 com muito menos esforço do que criar algo do zero." }
    ]
  },
  {
    id: 10, title: "Escrita para SEO vs. para o Leitor", subtitle: "Como equilibrar os dois, o que o Google premia em 2026, e os erros de iniciante", group: "CONTENT WRITING",
    content: [
      { type: "intro", text: "A tensão entre 'escrever para o Google' e 'escrever para o leitor' é um falso dilema. Em 2026, o Google ficou tão bom em entender linguagem natural que o melhor SEO é simplesmente escrever muito bem. Mas há nuances que todo writer precisa dominar." },
      { type: "h2", text: "Keyword stuffing: o erro que nunca some" },
      { type: "p", text: "Keyword stuffing é a prática de inserir a keyword repetidamente de forma forçada. Era uma técnica que funcionou nos anos 2000. Hoje, o Google identifica e penaliza isso, e mais importante: os leitores percebem e abandonam a página." },
      { type: "term", term: "Keyword Stuffing", def: "Prática de inserir uma keyword repetida e artificialmente em um texto, comprometendo a legibilidade. Penalizado pelo Google desde o Panda (2011). Exemplo: 'Se você quer saber sobre bolo de chocolate, esta receita de bolo de chocolate é a melhor receita de bolo de chocolate disponível.'" },
      { type: "example", text: "Escreva 'como preparar café coado' como se estivesse explicando para um amigo inteligente. Use 'café', 'preparo', 'método', 'coador', 'temperatura', naturalmente. Isso é keyword density saudável: a keyword aparece onde faz sentido, cercada de contexto real." },
      { type: "h2", text: "O Helpful Content Update" },
      { type: "p", text: "Em 2022 e 2023, o Google lançou uma série de atualizações chamadas Helpful Content Update. O objetivo: penalizar conteúdo criado 'para os buscadores', otimizado mecanicamente mas sem valor real, e premiar conteúdo criado genuinamente para ajudar pessoas." },
      { type: "term", term: "Helpful Content Update", def: "Série de atualizações do Google (2022-2024) que penalizou sites com conteúdo de baixo valor criado em massa e fortaleceu o ranqueamento de conteúdo genuinamente útil e original." },
      { type: "p", text: "O que o Google considera 'helpful content': responde diretamente ao que o usuário buscou, demonstra conhecimento real (E-E-A-T), tem perspectiva original ou análise própria, e satisfaz o usuário: ele não precisa voltar ao Google para buscar mais informação." },
      { type: "h2", text: "Conteúdo raso: o maior problema do SEO moderno" },
      { type: "p", text: "Com IA gerando texto em escala, a internet está inundada de conteúdo que parece completo mas não acrescenta nada de novo. O Google está cada vez melhor em detectar isso. Para um writer que quer construir uma carreira, a saída é a oposta: profundidade real, perspectiva original, exemplos que só existem porque você pesquisou, viveu ou entrevistou alguém." },
      { type: "h2", text: "Os erros clássicos de iniciantes" },
      { type: "p", text: "Os erros mais comuns de quem começa: 1) Escrever sobre o tema em vez de para a intenção de busca. 2) Copiar a estrutura dos concorrentes sem adicionar nada novo. 3) Negligenciar title tag e meta description. 4) Publicar sem links internos. 5) Nunca revisar artigos publicados com base nos dados do GSC." },
      { type: "h2", text: "O checklist do writer SEO antes de publicar" },
      { type: "list", items: ["A keyword principal está no H1 e nos primeiros 100 palavras?", "A title tag tem 50-60 caracteres e inclui a keyword?", "A meta description tem 155-160 caracteres e tem um CTA implícito?", "O artigo cobre todos os subtópicos que os top 5 resultados cobrem?", "Existem links internos para outros artigos relevantes do site?", "Todas as imagens têm alt text descritivo?", "O conteúdo demonstra conhecimento real, não é apenas uma síntese genérica?", "A intenção de busca está sendo atendida pelo formato e pelo conteúdo?"] },
      { type: "callout", text: "A habilidade mais valiosa de um content writer SEO em 2026: escrever de forma que pareça que foi escrita por um humano especialista, porque foi. IA pode ajudar na produção; especialidade humana é o diferencial que ranqueia." },
      { type: "keypoints", points: ["Keyword stuffing prejudica leitura e é penalizado: use keywords naturalmente", "Helpful Content Update premia conteúdo genuinamente útil, penaliza conteúdo para robôs", "Conteúdo raso é o maior risco em 2026: profundidade e originalidade são o diferencial", "Cinco erros mais comuns: intenção errada, sem originalidade, title/meta descuidados, sem links internos, sem revisão com dados", "Use o checklist antes de publicar: 8 verificações que separam o bom do medíocre"] }
    ],
    quiz: [
      { q: "O que é keyword stuffing e qual é o risco?", options: ["Usar muitas keywords diferentes no mesmo artigo, sem risco moderno", "Inserir a keyword principal de forma repetida e artificial: penalizado pelo Google e prejudicial à leitura", "Usar keywords de cauda muito longa em artigos curtos", "Colocar keywords apenas no início do texto"], correct: 1, explanation: "Keyword stuffing é a repetição forçada e artificial de uma keyword, comprometendo a legibilidade. Desde o Google Panda (2011), é penalizado. Além disso, leitores percebem e abandonam o texto." },
      { q: "O que o Helpful Content Update do Google penalizou?", options: ["Sites com muitos anúncios na página inicial", "Conteúdo criado mecanicamente para buscadores, sem valor real para leitores", "Sites com artigos de mais de 3.000 palavras", "Conteúdo que não usa dados estruturados (Schema markup)"], correct: 1, explanation: "O Helpful Content Update (2022-2024) penalizou especialmente sites que produziam conteúdo em massa otimizado superficialmente, sem profundidade, perspectiva original ou utilidade real." },
      { q: "Qual é um dos erros mais comuns de writers iniciantes em SEO?", options: ["Escrever artigos muito detalhados sobre o tema", "Usar muitos exemplos práticos no texto", "Publicar sem links internos para outros artigos relevantes do site", "Incluir muitas fontes externas confiáveis"], correct: 2, explanation: "Links internos são negligenciados por iniciantes mas são essenciais: distribuem autoridade pelo site, ajudam o Googlebot a navegar, e mantêm os usuários no site por mais tempo." },
      { q: "Em 2026, qual é o maior diferencial de um content writer SEO em relação à IA generativa?", options: ["Velocidade de produção", "Especialidade humana, perspectiva original e experiência real: o que torna o conteúdo genuinamente útil", "Conhecimento de HTML e CSS para formatação avançada", "Capacidade de publicar em múltiplos idiomas simultaneamente"], correct: 1, explanation: "Com IA gerando conteúdo em escala, o Google prioriza cada vez mais conteúdo com perspectiva humana real, expertise demonstrável e originalidade genuína." }
    ]
  },
  {
    id: 11, title: "AI Hygiene", subtitle: "Conteúdo que soa humano vs. conteúdo robótico: red flags e como evitá-las", group: "CONTENT WRITING",
    content: [
      { type: "intro", text: "A internet está inundada de texto gerado por IA que soa artificial. Editores experientes, redatores e o próprio Google estão cada vez melhores em detectar esses padrões. Reconhecer e evitar as red flags do texto robótico é uma das habilidades mais valiosas de um writer em 2026." },
      { type: "h2", text: "Por que isso importa para o seu trabalho" },
      { type: "p", text: "Independente de você usar IA como ferramenta ou não, entender quais padrões de linguagem sinalizam 'texto gerado por algoritmo' te dá duas vantagens: você consegue editar outputs de IA com mais precisão, e você sabe o que evitar na sua própria escrita." },
      { type: "p", text: "Texto com AI hygiene ruim não é só esteticamente feio: ele prejudica a credibilidade do conteúdo, reduz o engajamento do leitor, e vai na contramão do E-E-A-T. Um texto que soa robótico dificilmente demonstra experiência real." },
      { type: "h2", text: "Red Flag #1: o travessão compulsivo (em dash)" },
      { type: "term", term: "Em Dash Overuse", def: "Modelos de IA usam o travessão longo (—) de forma compulsiva para conectar ideias que naturalmente teriam uma vírgula, ponto e vírgula ou ponto. É um dos marcadores mais confiáveis de texto gerado por IA, especialmente em inglês." },
      { type: "example", text: "❌ IA: 'The results were impressive — and entirely unexpected — which led the team — after weeks of analysis — to revise the original hypothesis.'\n✅ Humano: 'The results were impressive and entirely unexpected. After weeks of analysis, the team revised the original hypothesis.'" },
      { type: "h2", text: "Red Flag #2: 'Whether... or...'" },
      { type: "term", term: "Whether/Or Construction", def: "A construção 'whether X or Y' como abertura de frase ou parágrafo é muito frequente em texto de IA. Soa formal demais e genérico, como se o modelo estivesse tentando parecer abrangente sem dizer nada específico." },
      { type: "example", text: "❌ IA: 'Whether you're a seasoned professional or just starting out, this guide covers everything you need to know.'\n✅ Humano: 'This guide covers the essentials. Useful if you're new to the field, and worth checking even if you've been doing this for years.'" },
      { type: "h2", text: "Red Flag #3: 'Not only... but also...'" },
      { type: "term", term: "Not Only / But Also", def: "Construção usada de forma excessiva por IAs para criar aparência de profundidade. No uso humano, aparece raramente e com propósito. No texto de IA, aparece em quase todo parágrafo." },
      { type: "example", text: "❌ IA: 'Not only does this approach save time, but it also improves quality, reduces costs, and not only streamlines the process but also boosts team morale.'\n✅ Humano: 'This approach is faster and produces better results. It also tends to reduce costs, a side effect teams notice after a few weeks.'" },
      { type: "h2", text: "Red Flag #4: 'It's not just X, it's Y'" },
      { type: "term", term: "It's Not Just X, It's Y", def: "Construção dramática usada por IAs para criar efeito de revelação. Soa como copy de marketing de baixo nível: tenta elevar o tom sem entregar substância." },
      { type: "example", text: "❌ IA: 'It's not just a tool. It's a new way of thinking about productivity. It's not just about efficiency, it's about transformation.'\n✅ Humano: 'The tool changed how our team plans sprints. Within two weeks, we cut planning meetings from three hours to forty-five minutes.'" },
      { type: "h2", text: "Outros padrões a evitar" },
      { type: "list", items: ["'In today's fast-paced [landscape/world/era]...' como abertura de parágrafo", "'Delve into', 'dive deep', 'unpack' usados para descrever o próprio artigo", "Overuse de 'crucial', 'pivotal', 'game-changing', 'transformative'", "Parágrafos que começam com 'It's important to note that...' ou 'It's worth mentioning that...'", "Conclusões que repetem tudo com o prefixo 'In conclusion' ou 'To summarize'"] },
      { type: "h2", text: "O que torna um texto genuinamente humano" },
      { type: "p", text: "Texto humano tem especificidade. Em vez de 'this approach improves results', um humano escreve 'we went from 12% open rate to 31% in six weeks'. Em vez de 'there are many factors to consider', um humano escolhe os dois ou três que realmente importam e os explica com detalhe real." },
      { type: "p", text: "Texto humano também tem ritmo variado: frases curtas ao lado de frases longas, mudanças de tom, escolhas de palavras que revelam um ponto de vista. IA tende a manter um tom uniforme e levemente pomposo do início ao fim." },
      { type: "callout", text: "A regra mais simples de AI hygiene: se você pode trocar a frase por qualquer outro texto sobre qualquer outro assunto e ela ainda faria sentido, é genérico demais. Texto humano bom não sobrevive a esse teste. Capisce?" },
      { type: "keypoints", points: ["Em dash compulsivo é um dos marcadores mais confiáveis de texto de IA em inglês", "'Whether... or...', 'not only... but also...', 'it's not just X, it's Y': construções a evitar", "Especificidade é o melhor antídoto: números reais, exemplos concretos, detalhes verificáveis", "Ritmo variado e ponto de vista claro são características do texto humano que IA imita mal", "Ao editar outputs de IA, priorize remover as fórmulas genéricas antes de ajustar o tom"] }
    ],
    quiz: [
      { q: "Por que o uso excessivo de em dashes (—) é um sinal de texto gerado por IA?", options: ["Porque em dashes são proibidos em publicações online", "Porque modelos de IA usam o travessão compulsivamente onde um humano usaria vírgula, ponto e vírgula ou ponto final", "Porque em dashes prejudicam a indexação pelo Google", "Porque o em dash não existe em português e indica texto traduzido automaticamente"], correct: 1, explanation: "Modelos de IA usam o travessão longo com frequência desproporcional em inglês, especialmente para conectar ideias que naturalmente seriam separadas por pontuação mais simples. É um dos marcadores mais consistentes de texto gerado por algoritmo." },
      { q: "O que torna a construção 'not only X but also Y' uma red flag de AI hygiene?", options: ["É gramaticalmente incorreta em inglês formal", "Aparece raramente no texto humano mas de forma compulsiva no texto de IA, criando aparência de profundidade sem substância", "É uma construção exclusiva de textos acadêmicos fora do contexto de SEO", "Prejudica a escaneabilidade do conteúdo por leitores"], correct: 1, explanation: "No uso humano, 'not only... but also...' aparece com propósito e parcimônia. No texto de IA, aparece em quase todo parágrafo como tentativa de parecer analítico. O excesso é o sinal." },
      { q: "Qual é o melhor antídoto para conteúdo que soa robótico?", options: ["Usar sinônimos variados para as palavras mais comuns", "Adicionar mais emojis e elementos visuais ao texto", "Substituir frases genéricas por especificidade real: números, exemplos concretos e detalhes verificáveis", "Escrever frases mais curtas com menos cláusulas"], correct: 2, explanation: "Especificidade é o que mais diferencia texto humano de texto de IA. Em vez de 'this improves results', escreva 'open rate went from 12% to 31% in six weeks'. Detalhes concretos que só existem com pesquisa real são quase impossíveis de simular." },
      { q: "Qual dessas frases de abertura é a red flag mais típica de texto de IA?", options: ["'Aqui está o que você precisa saber sobre copywriting em 2026.'", "'In today's fast-paced digital landscape, content creation has never been more important.'", "'I tested five different headline formulas over three months. Here's what actually worked.'", "'Most SEO guides skip this step. It's the one that makes the biggest difference.'"], correct: 1, explanation: "'In today's fast-paced [X] landscape' é uma das aberturas mais características de texto de IA: genérica, pomposa e intercambiável com qualquer assunto. As outras opções têm especificidade ou voz que sinalizam autoria humana." }
    ]
  }
];

const groupColors = { "Visão Geral": "#64748b", "CONTENT WRITING": "#f59e0b" };

function ContentBlock({ block }) {
  switch (block.type) {
    case "intro":
      return <p style={{ fontSize: "1.0625rem", lineHeight: "1.85", color: "#94a3b8", fontStyle: "italic", borderLeft: "3px solid #f59e0b", paddingLeft: "1.25rem", marginBottom: "2rem" }}>{block.text}</p>;
    case "h2":
      return <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#f1f5f9", marginTop: "2.25rem", marginBottom: "0.75rem", fontFamily: "'DM Serif Display', serif" }}>{block.text}</h2>;
    case "p":
      return <p style={{ fontSize: "0.9375rem", lineHeight: "1.85", color: "#c8d3de", marginBottom: "1.125rem" }}>{block.text}</p>;
    case "term":
      return (
        <div style={{ background: "rgba(245,158,11,0.07)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: "10px", padding: "0.875rem 1.125rem", marginBottom: "1.125rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.375rem" }}>
            <span style={{ background: "#f59e0b", color: "#000", fontSize: "0.6rem", fontWeight: 800, padding: "2px 6px", borderRadius: "4px", letterSpacing: "0.06em", textTransform: "uppercase" }}>Termo</span>
            <span style={{ color: "#fbbf24", fontWeight: 700, fontSize: "0.9375rem" }}>{block.term}</span>
          </div>
          <p style={{ color: "#94a3b8", fontSize: "0.875rem", lineHeight: "1.65", margin: 0 }}>{block.def}</p>
        </div>
      );
    case "example":
      return (
        <div style={{ background: "rgba(99,102,241,0.07)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: "10px", padding: "0.875rem 1.125rem", marginBottom: "1.125rem" }}>
          <span style={{ background: "#6366f1", color: "#fff", fontSize: "0.6rem", fontWeight: 800, padding: "2px 6px", borderRadius: "4px", letterSpacing: "0.06em", textTransform: "uppercase", display: "inline-block", marginBottom: "0.375rem" }}>Exemplo</span>
          <p style={{ color: "#a5b4fc", fontSize: "0.875rem", lineHeight: "1.7", margin: 0, whiteSpace: "pre-line" }}>{block.text}</p>
        </div>
      );
    case "callout":
      return (
        <div style={{ background: "rgba(52,211,153,0.06)", border: "1px solid rgba(52,211,153,0.2)", borderRadius: "10px", padding: "0.875rem 1.125rem", marginBottom: "1.125rem", display: "flex", gap: "0.75rem" }}>
          <Star size={16} style={{ color: "#34d399", flexShrink: 0, marginTop: "2px" }} />
          <p style={{ color: "#86efac", fontSize: "0.875rem", lineHeight: "1.7", margin: 0 }}>{block.text}</p>
        </div>
      );
    case "list":
      return (
        <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.5rem 0" }}>
          {block.items.map((item, i) => (
            <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem", padding: "0.5rem 0", borderBottom: i < block.items.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
              <CheckCircle size={14} style={{ color: "#f59e0b", flexShrink: 0, marginTop: "3px" }} />
              <span style={{ color: "#c8d3de", fontSize: "0.875rem", lineHeight: "1.6" }}>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "keypoints":
      return (
        <div style={{ background: "rgba(15,23,42,0.5)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "1.125rem 1.375rem", marginTop: "2.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.875rem" }}>
            <Zap size={14} style={{ color: "#f59e0b" }} />
            <span style={{ color: "#f59e0b", fontWeight: 700, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>Pontos-Chave</span>
          </div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {block.points.map((pt, i) => (
              <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                <span style={{ color: "#f59e0b", fontWeight: 700, fontSize: "0.8rem", minWidth: "1.125rem", marginTop: "1px" }}>→</span>
                <span style={{ color: "#94a3b8", fontSize: "0.875rem", lineHeight: "1.5" }}>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    default: return null;
  }
}

function QuizSection({ quiz, chapterId, onComplete, alreadyDone, savedScore }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(alreadyDone);
  const [score, setScore] = useState(savedScore || 0);

  function select(qi, oi) { if (submitted) return; setAnswers(prev => ({ ...prev, [qi]: oi })); }
  function submit() {
    if (Object.keys(answers).length < quiz.length) return;
    let s = 0;
    quiz.forEach((q, i) => { if (answers[i] === q.correct) s++; });
    setScore(s); setSubmitted(true); onComplete(s);
  }
  const allAnswered = Object.keys(answers).length === quiz.length;

  return (
    <div>
      <div style={{ marginBottom: "1.75rem" }}>
        <h3 style={{ fontSize: "1.0625rem", fontWeight: 700, color: "#f1f5f9", marginBottom: "0.25rem" }}>Quiz de Fixação</h3>
        <p style={{ color: "#64748b", fontSize: "0.8125rem" }}>{quiz.length} perguntas · Múltipla escolha</p>
      </div>
      {quiz.map((q, qi) => {
        const isCorrect = answers[qi] === q.correct;
        return (
          <div key={qi} style={{ marginBottom: "1.75rem", background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "12px", padding: "1.25rem" }}>
            <p style={{ fontWeight: 600, color: "#e2e8f0", marginBottom: "0.875rem", lineHeight: "1.6", fontSize: "0.9rem" }}>
              <span style={{ color: "#f59e0b", marginRight: "0.5rem" }}>{qi + 1}.</span>{q.q}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4375rem" }}>
              {q.options.map((opt, oi) => {
                let bg = "rgba(255,255,255,0.025)", border = "1px solid rgba(255,255,255,0.08)", color = "#94a3b8";
                if (answers[qi] === oi && !submitted) { bg = "rgba(245,158,11,0.1)"; border = "1px solid rgba(245,158,11,0.4)"; color = "#fbbf24"; }
                if (submitted && oi === q.correct) { bg = "rgba(52,211,153,0.1)"; border = "1px solid rgba(52,211,153,0.4)"; color = "#34d399"; }
                if (submitted && answers[qi] === oi && oi !== q.correct) { bg = "rgba(248,113,113,0.1)"; border = "1px solid rgba(248,113,113,0.4)"; color = "#f87171"; }
                return (
                  <button key={oi} onClick={() => select(qi, oi)} style={{ background: bg, border, borderRadius: "8px", padding: "0.6875rem 0.875rem", textAlign: "left", cursor: submitted ? "default" : "pointer", color, fontSize: "0.875rem", lineHeight: "1.5", transition: "all 0.15s", display: "flex", alignItems: "center", gap: "0.625rem" }}>
                    <span style={{ minWidth: "1.125rem", fontWeight: 700, fontSize: "0.75rem", opacity: 0.7 }}>{String.fromCharCode(65+oi)})</span>
                    <span style={{ flex: 1 }}>{opt}</span>
                    {submitted && oi === q.correct && <CheckCircle size={14} style={{ flexShrink: 0 }} />}
                    {submitted && answers[qi] === oi && oi !== q.correct && <XCircle size={14} style={{ flexShrink: 0 }} />}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <div style={{ marginTop: "0.75rem", padding: "0.625rem 0.875rem", background: isCorrect ? "rgba(52,211,153,0.05)" : "rgba(248,113,113,0.05)", borderRadius: "8px", borderLeft: `3px solid ${isCorrect ? "#34d399" : "#f87171"}` }}>
                <p style={{ color: isCorrect ? "#86efac" : "#fca5a5", fontSize: "0.8125rem", lineHeight: "1.6", margin: 0 }}>
                  <strong>{isCorrect ? "✓ Correto! " : "✗ Incorreto. "}</strong>{q.explanation}
                </p>
              </div>
            )}
          </div>
        );
      })}
      {!submitted ? (
        <button onClick={submit} disabled={!allAnswered} style={{ background: allAnswered ? "#f59e0b" : "#1e293b", color: allAnswered ? "#000" : "#475569", border: "none", borderRadius: "10px", padding: "0.8125rem 2rem", fontWeight: 700, fontSize: "0.9rem", cursor: allAnswered ? "pointer" : "not-allowed", transition: "all 0.2s", width: "100%" }}>
          {allAnswered ? "Enviar Respostas →" : `Responda todas as ${quiz.length} perguntas para continuar`}
        </button>
      ) : (
        <div style={{ background: score === quiz.length ? "rgba(52,211,153,0.07)" : "rgba(245,158,11,0.07)", border: `1px solid ${score === quiz.length ? "rgba(52,211,153,0.25)" : "rgba(245,158,11,0.25)"}`, borderRadius: "12px", padding: "1.375rem", textAlign: "center" }}>
          <p style={{ fontSize: "1.875rem", fontWeight: 800, color: score === quiz.length ? "#34d399" : "#f59e0b", marginBottom: "0.25rem" }}>{score}/{quiz.length}</p>
          <p style={{ color: "#94a3b8", fontSize: "0.875rem" }}>
            {score === quiz.length ? "Bravissimo! Hai capito tutto." : score >= Math.ceil(quiz.length * 0.75) ? "Molto bene! Só pequenos ajustes." : "Revise o capítulo para reforçar os pontos que escaparam."}
          </p>
        </div>
      )}
    </div>
  );
}

export default function SEOCourse() {
  const [current, setCurrent] = useState(0);
  const [view, setView] = useState("content");
  const [completed, setCompleted] = useState({});
  const [scores, setScores] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showCompletion, setShowCompletion] = useState(false);
  const contentRef = useRef(null);

  const chapter = CHAPTERS[current];
  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
  const totalPossible = CHAPTERS.reduce((a, c) => a + c.quiz.length, 0);
  const completedCount = Object.keys(completed).length;
  const allDone = completedCount === CHAPTERS.length;

  useEffect(() => { if (contentRef.current) contentRef.current.scrollTop = 0; }, [current, view]);

  function handleQuizComplete(chId, score) {
    const newCompleted = { ...completed, [chId]: true };
    const newScores = { ...scores, [chId]: score };
    setScores(newScores); setCompleted(newCompleted);
    if (Object.keys(newCompleted).length === CHAPTERS.length) setTimeout(() => setShowCompletion(true), 600);
  }

  function goTo(idx) { setCurrent(idx); setView("content"); }

  if (showCompletion) {
    const pct = Math.round((totalScore / totalPossible) * 100);
    return (
      <div style={{ minHeight: "100vh", background: "#111827", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif", padding: "2rem" }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=DM+Serif+Display&display=swap');* { box-sizing: border-box; margin: 0; padding: 0; }`}</style>
        <div style={{ maxWidth: "520px", width: "100%", textAlign: "center" }}>
          <div style={{ width: "72px", height: "72px", background: "rgba(245,158,11,0.12)", border: "2px solid rgba(245,158,11,0.35)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.25rem" }}>
            <Award size={32} style={{ color: "#f59e0b" }} />
          </div>
          <p style={{ color: "#f59e0b", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Bravo, Matteo!</p>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "2.25rem", color: "#f1f5f9", marginBottom: "0.75rem" }}>Corso Completato</h1>
          <p style={{ color: "#64748b", fontSize: "1rem", lineHeight: "1.7", marginBottom: "2.25rem" }}>Você completou os {CHAPTERS.length} capítulos do mini-curso. Agora você tem a base real para escrever conteúdo que ranqueia.</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.875rem", marginBottom: "2.25rem" }}>
            {[{ label: "Capítulos", value: `${completedCount}/${CHAPTERS.length}` }, { label: "Pontuação", value: `${totalScore}/${totalPossible}` }, { label: "Acerto", value: `${pct}%` }].map(m => (
              <div key={m.label} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "1.125rem 1rem" }}>
                <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#f59e0b", marginBottom: "0.25rem" }}>{m.value}</div>
                <div style={{ fontSize: "0.75rem", color: "#64748b" }}>{m.label}</div>
              </div>
            ))}
          </div>
          <button onClick={() => { setShowCompletion(false); setCurrent(0); setView("content"); }} style={{ background: "#f59e0b", color: "#000", border: "none", borderRadius: "10px", padding: "0.8125rem 2rem", fontWeight: 700, fontSize: "0.9rem", cursor: "pointer" }}>
            Rivedere il Corso
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#111827", display: "flex", fontFamily: "'DM Sans', sans-serif", color: "#f1f5f9" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=DM+Serif+Display&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
        .ch-btn:hover { background: rgba(255,255,255,0.05) !important; }
        .icon-btn:hover { background: rgba(255,255,255,0.08) !important; }
        .tab-btn:hover { background: rgba(255,255,255,0.05) !important; }
        .next-btn:hover { opacity: 0.85; }
      `}</style>

      <div style={{ width: sidebarOpen ? "268px" : "0", minWidth: sidebarOpen ? "268px" : "0", background: "#0f172a", borderRight: "1px solid rgba(255,255,255,0.07)", display: "flex", flexDirection: "column", transition: "all 0.22s ease", overflow: "hidden", flexShrink: 0 }}>
        <div style={{ padding: "1.375rem 1.125rem 0.875rem", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
            <div style={{ width: "28px", height: "28px", background: "rgba(245,158,11,0.14)", borderRadius: "7px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Search size={14} style={{ color: "#f59e0b" }} />
            </div>
            <span style={{ fontWeight: 800, fontSize: "0.875rem", color: "#f1f5f9", letterSpacing: "-0.01em" }}>SEO Foundations</span>
          </div>
          <p style={{ fontSize: "0.7rem", color: "#f59e0b", fontStyle: "italic", marginBottom: "1rem", opacity: 0.65 }}>Buongiorno, Matteo 🤌</p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.4rem" }}>
            <span style={{ fontSize: "0.7rem", color: "#334155", fontWeight: 500 }}>Progresso do curso</span>
            <span style={{ fontSize: "0.7rem", color: "#f59e0b", fontWeight: 700 }}>{completedCount}/{CHAPTERS.length}</span>
          </div>
          <div style={{ height: "3px", background: "rgba(255,255,255,0.06)", borderRadius: "3px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${(completedCount / CHAPTERS.length) * 100}%`, background: "linear-gradient(90deg, #d97706, #f59e0b)", borderRadius: "3px", transition: "width 0.4s ease" }} />
          </div>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "0.625rem 0" }}>
          {["Visão Geral", "CONTENT WRITING"].map(group => (
            <div key={group}>
              <div style={{ padding: "0.5rem 1.125rem 0.3rem", fontSize: "0.625rem", fontWeight: 700, color: groupColors[group], textTransform: "uppercase", letterSpacing: "0.1em" }}>{group}</div>
              {CHAPTERS.filter(c => c.group === group).map(c => {
                const idx = CHAPTERS.indexOf(c);
                const isActive = current === idx;
                const isDone = completed[c.id];
                return (
                  <button key={c.id} className="ch-btn" onClick={() => goTo(idx)} style={{ width: "100%", background: isActive ? "rgba(245,158,11,0.08)" : "transparent", border: "none", borderLeft: `2px solid ${isActive ? "#f59e0b" : "transparent"}`, padding: "0.5625rem 1.125rem 0.5625rem 1rem", textAlign: "left", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.5rem", transition: "all 0.15s" }}>
                    {isDone ? <CheckCircle size={12} style={{ color: "#34d399", flexShrink: 0 }} /> : <div style={{ width: "12px", height: "12px", borderRadius: "50%", border: `1.5px solid ${isActive ? "#f59e0b" : "rgba(255,255,255,0.14)"}`, flexShrink: 0 }} />}
                    <span style={{ fontSize: "0.78125rem", color: isActive ? "#fbbf24" : isDone ? "#475569" : "#8899a6", fontWeight: isActive ? 600 : 400, lineHeight: "1.4", flex: 1 }}>{c.title}</span>
                    {isDone && scores[c.id] !== undefined && <span style={{ fontSize: "0.65rem", color: "#1e293b", fontWeight: 600 }}>{scores[c.id]}/{c.quiz.length}</span>}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ padding: "0.75rem 1.375rem", borderBottom: "1px solid rgba(255,255,255,0.07)", display: "flex", alignItems: "center", gap: "0.875rem", background: "rgba(15,23,42,0.85)", backdropFilter: "blur(10px)", position: "sticky", top: 0, zIndex: 10 }}>
          <button className="icon-btn" onClick={() => setSidebarOpen(s => !s)} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "7px", padding: "0.4375rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b", flexShrink: 0, transition: "all 0.15s" }}>
            {sidebarOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: "0.625rem", color: "#334155", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "1px" }}>Cap. {chapter.id} · {chapter.group}</div>
            <h1 style={{ fontSize: "0.875rem", fontWeight: 700, color: "#f1f5f9", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{chapter.title}</h1>
          </div>
          <div style={{ display: "flex", gap: "0.4375rem", flexShrink: 0 }}>
            <button className="icon-btn" onClick={() => { if (current > 0) goTo(current - 1); }} disabled={current === 0} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "7px", padding: "0.4375rem 0.75rem", cursor: current > 0 ? "pointer" : "not-allowed", display: "flex", alignItems: "center", gap: "0.3rem", color: current > 0 ? "#64748b" : "#1e293b", fontSize: "0.75rem", fontWeight: 500, transition: "all 0.15s" }}>
              <ChevronLeft size={14} /> Anterior
            </button>
            <button className="next-btn" onClick={() => { if (current < CHAPTERS.length - 1) goTo(current + 1); }} disabled={current === CHAPTERS.length - 1} style={{ background: current < CHAPTERS.length - 1 ? "rgba(245,158,11,0.13)" : "rgba(255,255,255,0.03)", border: `1px solid ${current < CHAPTERS.length - 1 ? "rgba(245,158,11,0.3)" : "rgba(255,255,255,0.06)"}`, borderRadius: "7px", padding: "0.4375rem 0.75rem", cursor: current < CHAPTERS.length - 1 ? "pointer" : "not-allowed", display: "flex", alignItems: "center", gap: "0.3rem", color: current < CHAPTERS.length - 1 ? "#f59e0b" : "#1e293b", fontSize: "0.75rem", fontWeight: 600, transition: "all 0.15s" }}>
              Próximo <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div ref={contentRef} style={{ flex: 1, overflowY: "auto", padding: "2.25rem 1.75rem 4rem" }}>
          <div style={{ maxWidth: "700px", margin: "0 auto" }}>
            <div style={{ marginBottom: "2.25rem" }}>
              <p style={{ fontSize: "0.6875rem", color: "#334155", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.5rem" }}>Capítulo {chapter.id} de {CHAPTERS.length}</p>
              <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "1.875rem", color: "#f1f5f9", lineHeight: "1.2", marginBottom: "0.5rem" }}>{chapter.title}</h2>
              <p style={{ color: "#475569", fontSize: "0.875rem" }}>{chapter.subtitle}</p>
            </div>

            <div style={{ display: "flex", gap: "0.3rem", marginBottom: "2rem", background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "9px", padding: "0.2rem" }}>
              {[{ id: "content", label: "Conteúdo", Icon: BookOpen }, { id: "quiz", label: `Quiz  ·  ${chapter.quiz.length} perguntas`, Icon: Target }].map(tab => (
                <button key={tab.id} className="tab-btn" onClick={() => setView(tab.id)} style={{ flex: 1, background: view === tab.id ? "rgba(255,255,255,0.07)" : "transparent", border: "none", borderRadius: "7px", padding: "0.5625rem 0.875rem", cursor: "pointer", color: view === tab.id ? "#e2e8f0" : "#475569", fontWeight: view === tab.id ? 600 : 400, fontSize: "0.8125rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.4rem", transition: "all 0.15s" }}>
                  <tab.Icon size={13} />
                  {tab.label}
                  {tab.id === "quiz" && completed[chapter.id] && <CheckCircle size={12} style={{ color: "#34d399" }} />}
                </button>
              ))}
            </div>

            {view === "content" ? (
              <div>
                {chapter.content.map((block, i) => <ContentBlock key={i} block={block} />)}
                <div style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                  <button onClick={() => setView("quiz")} style={{ background: "#f59e0b", color: "#000", border: "none", borderRadius: "9px", padding: "0.75rem 1.75rem", fontWeight: 700, fontSize: "0.875rem", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    Fare il Quiz <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            ) : (
              <QuizSection quiz={chapter.quiz} chapterId={chapter.id} onComplete={(s) => handleQuizComplete(chapter.id, s)} alreadyDone={!!completed[chapter.id]} savedScore={scores[chapter.id]} />
            )}
          </div>
        </div>

        <div style={{ padding: "0.625rem 1.375rem", borderTop: "1px solid rgba(255,255,255,0.07)", display: "flex", alignItems: "center", gap: "1.25rem", background: "rgba(15,23,42,0.6)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <CheckCircle size={12} style={{ color: "#34d399" }} />
            <span style={{ fontSize: "0.75rem", color: "#334155" }}>{completedCount} concluídos</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <Award size={12} style={{ color: "#f59e0b" }} />
            <span style={{ fontSize: "0.75rem", color: "#334155" }}>{totalScore}/{totalPossible} pontos</span>
          </div>
          {allDone && (
            <button onClick={() => setShowCompletion(true)} style={{ marginLeft: "auto", background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", borderRadius: "7px", padding: "0.3125rem 0.75rem", color: "#f59e0b", fontSize: "0.75rem", fontWeight: 600, cursor: "pointer" }}>
              Ver Resultado Final →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
