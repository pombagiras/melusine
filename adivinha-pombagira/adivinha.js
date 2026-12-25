(function () {
  'use strict';

  // ================= DATA =================
  // 34 Pombagiras (ids 0-33), NA MESMA ORDEM do quiz e da Carta do Dia.
  // Cada entrada: nome, epiteto, foto (CDN ou local), descricao curta, 3 tags, url da
  // pagina da entidade e as 3 pistas do jogo. As pistas foram retiradas dos
  // artigos publicados de cada guardiã (verificação 25/12/2026, 34/34 artigos
  // e 34/34 fotos com HTTP 200). Nenhuma pista contém o nome da guardiã.
  // Epiteto, descricao e tags são os do quiz (texto aprovado).

  const POMBAGIRAS = [
    {
      id: 0,
      nome: 'Maria Padilha',
      epiteto: 'A Rainha das Encruzilhadas',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_maria_padilha.png',
      desc: 'Comanda com luxo, magnetismo e uma vontade que não pede licença. Onde ela pisa, o poder muda de mãos.',
      tags: ['Poder', 'Sedução', 'Comando'],
      url: 'https://pombagiras.com/maria-padilha/',
      pistas: [
        'Rege o amor, a autonomia feminina e o poder de escolha com dignidade.',
        'Suas cores são rosa choque, vermelho carmesim, dourado, branco e preto.',
        'O espelho é seu portal que rebate o mau-olhado e a inveja à origem.'
      ]
    },
    {
      id: 1,
      nome: 'Maria Mulambo',
      epiteto: 'A Guardiã dos Esquecidos',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_maria_mulambo.png',
      desc: 'Veste o que sobrou e protege quem o mundo descartou. Sua força mora na lealdade silenciosa.',
      tags: ['Proteção', 'Lealdade', 'Raiz'],
      url: 'https://pombagiras.com/maria-mulambo/',
      pistas: [
        'Transforma lágrimas em força, miséria em dignidade e doença em cura.',
        'Foi coroada rainha dos excluídos depois de ser atirada ao lixo.',
        'Sua agulha dourada remenda o perispírito ferido e costura a alma.'
      ]
    },
    {
      id: 2,
      nome: 'Maria Quitéria',
      epiteto: 'A Guerreira da Justiça',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_maria_quiteria.png',
      desc: 'Não foge da briga quando a causa é justa. Coragem é o idioma que ela fala melhor.',
      tags: ['Coragem', 'Justiça', 'Fogo'],
      url: 'https://pombagiras.com/maria-quiteria/',
      pistas: [
        'Sentinela da justiça que protege mulheres em situação de violência.',
        'Sua espada corta laços de vampirismo energético e correntes de feitiço.',
        'Alistou-se como Soldado Medeiros e foi condecorada por D. Pedro I.'
      ]
    },
    {
      id: 3,
      nome: 'Rosa Caveira',
      epiteto: 'A Senhora dos Mistérios',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_rosa_caveira.png',
      desc: 'Caminha entre a vida e a morte sem medo de nenhuma das duas. Transforma o que toca.',
      tags: ['Mistério', 'Transformação', 'Profundeza'],
      url: 'https://pombagiras.com/rosa-caveira/',
      pistas: [
        'Rainha da Calunga que corta laços kármicos e protege de inimigos ocultos.',
        'Uma roseira vermelha nasceu sobre sua cova e jamais secou.',
        'Seu símbolo é a flor vermelha sobre o crânio branco da verdade nua.'
      ]
    },
    {
      id: 4,
      nome: 'Dama da Noite',
      epiteto: 'A Sedutora das Sombras',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_dama_da_noite.png',
      desc: 'Espera a escuridão para agir, porque é nela que enxerga com mais clareza.',
      tags: ['Mistério', 'Estratégia', 'Sedução'],
      url: 'https://pombagiras.com/dama-da-noite/',
      pistas: [
        'Reina sobre os portais da madrugada e guarda o sono dos justos.',
        'Seu espelho de prata reflete a maldade de volta ao agressor.',
        'A flor que lhe dá nome só exala perfume depois do pôr do sol.'
      ]
    },
    {
      id: 5,
      nome: 'Sete Saias',
      epiteto: 'A Dona dos Sete Véus',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_sete_saias.png',
      desc: 'Cada camada esconde uma verdade diferente. Quem acha que a conhece, só viu a primeira saia.',
      tags: ['Camadas', 'Enigma', 'Versatilidade'],
      url: 'https://pombagiras.com/sete-saias/',
      pistas: [
        'Sua dança girando em festa corta a tristeza que pesa na alma.',
        'Cada cor da sua roupa guarda um domínio da vida humana.',
        'Seu leque perfumado dispersa pensamentos obsessivos e fluidos de tristeza.'
      ]
    },
    {
      id: 6,
      nome: 'Pombagira Cigana',
      epiteto: 'A Livre da Estrada',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_cigana.png',
      desc: 'Não pertence a lugar nenhum além do caminho. Lê o destino como quem lê um mapa velho.',
      tags: ['Liberdade', 'Intuição', 'Movimento'],
      url: 'https://pombagiras.com/cigana/',
      pistas: [
        'Nômade livre, ela ensina que cada pessoa é autora da própria sina.',
        'Seu baralho de 36 lâminas revela armadilhas e abre caminhos bloqueados.',
        'Ouro que circula atrai fartura; reter moeda por medo atrai miséria.'
      ]
    },
    {
      id: 7,
      nome: 'Maria Navalha',
      epiteto: 'A que Corta o Destino',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_maria_navalha.png',
      desc: 'Decide rápido e corta sem dó o que já não serve. Proteção afiada, sem meio-termo.',
      tags: ['Decisão', 'Defesa', 'Precisão'],
      url: 'https://pombagiras.com/maria-navalha/',
      pistas: [
        'Guardiã da rua, ela protege quem a sociedade rejeitou e marginalizou.',
        'Sua lâmina corta demandas, falsidades e o mal pela raiz.',
        'Ela usa chapéu panamá e bebe cerveja clara bem gelada na consulta.'
      ]
    },
    {
      id: 8,
      nome: 'Pombagira da Praia',
      epiteto: 'A Filha das Ondas',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_da_praia.png',
      desc: 'Leva embora o que pesa e devolve leveza na maré seguinte. Cura como o mar cura.',
      tags: ['Purificação', 'Leveza', 'Acolhimento'],
      url: 'https://pombagiras.com/praia/',
      pistas: [
        'Sentinela da beira-mar, ela governa o encontro entre a terra e o mar.',
        'O sal do mar queima teias de obsessores e dissolve as dores da alma.',
        'Como a maré que recua, ela ensina a soltar quem já partiu.'
      ]
    },
    {
      id: 9,
      nome: 'Maria Farrapo',
      epiteto: 'A Humilde de Coração Forte',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_maria_farapo.png',
      desc: 'Não precisa de trono para reinar. Sua simplicidade é a prova mais dura de força.',
      tags: ['Simplicidade', 'Resistência', 'Humildade'],
      url: 'https://pombagiras.com/maria-farrapo/',
      pistas: [
        'Ela varre a confusão mental e devolve a lucidez a quem perdeu o eixo.',
        'Sua vassoura de palha desintegra pensamentos doentios e afasta obsessores.',
        'Sua saia de tiras recolhe o que estava disperso na mente humana.'
      ]
    },
    {
      id: 10,
      nome: 'Pombagira Menina',
      epiteto: 'A Travessa de Riso Fácil',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_menina.png',
      desc: 'Brinca com o que assusta os outros e vira qualquer jogo a seu favor com um sorriso.',
      tags: ['Travessura', 'Charme', 'Leveza'],
      url: 'https://pombagiras.com/menina/',
      pistas: [
        'Ela quebra demandas com o riso e a gargalhada sagrada.',
        'Suas cores são rosa bebê, dourado, lilás e branco pérola.',
        'Ela não é criança nem Erê: é uma sentinela adulta da Esquerda.'
      ]
    },
    {
      id: 11,
      nome: 'Pombagira da Figueira',
      epiteto: 'A Raiz Ancestral',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_da_figueira.png',
      desc: 'Ligada às raízes mais fundas, guarda sabedoria que vem de antes de você nascer.',
      tags: ['Ancestralidade', 'Sabedoria', 'Natureza'],
      url: 'https://pombagiras.com/figueira/',
      pistas: [
        'Ela trabalha nas matas, junto às árvores e às raízes sagradas.',
        'Sua cura vem das folhas, da seiva e da medicina das plantas.',
        'Seu santuário ficava aos pés de uma árvore gigante na mata.'
      ]
    },
    {
      id: 12,
      nome: 'Pombagira das Almas',
      epiteto: 'A Ponte entre os Mundos',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_das_almas.png',
      desc: 'Conduz os que partiram e pacifica os que ficaram. Onde há luto, ela abre caminho.',
      tags: ['Resgate', 'Luto', 'Paz'],
      url: 'https://pombagiras.com/das-almas/',
      pistas: [
        'Ela conduz quem parte na travessia entre os mundos.',
        'Seu posto de comando é o cruzeiro central do cemitério.',
        'A segunda-feira é o seu dia sagrado, das velas brancas e da água.'
      ]
    },
    {
      id: 13,
      nome: 'Pombagira das Sete Encruzilhadas',
      epiteto: 'A Senhora dos Caminhos Múltiplos',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_sete_encruzilhadas.png',
      desc: 'Governa as sete vias do destino e não deixa nenhuma escolha sem resposta. Quem se perde, ela encontra.',
      tags: ['Caminhos', 'Escolha', 'Destino'],
      url: 'https://pombagiras.com/sete-encruzilhadas/',
      pistas: [
        'Ela governa o labirinto dos cruzamentos onde as vias se encontram.',
        'Escolher um caminho exige renunciar aos outros seis.',
        'Seus elementos são moedas douradas e chaves de ferro.'
      ]
    },
    {
      id: 14,
      nome: 'Pombagira da Lua',
      epiteto: 'A Senhora das Marés',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_da_lua.png',
      desc: 'Muda com as fases e mexe com as marés de dentro. Cura o feminino e vê o que a luz do dia esconde.',
      tags: ['Ciclos', 'Emoção', 'Clarividência'],
      url: 'https://pombagiras.com/da-lua/',
      pistas: [
        'Ela rege as marés psíquicas e as emoções do inconsciente.',
        'Cada fase do ciclo ativa uma faceta diferente do seu trabalho.',
        'Na fase minguante, ela corta demandas e encerra ciclos tóxicos.'
      ]
    },
    {
      id: 15,
      nome: 'Pombagira das Trevas',
      epiteto: 'A Guardiã dos Limiares',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_das_trevas.png',
      desc: 'Guarda a porta entre a luz e o abismo. Justiça oculta, blindagem certa — ninguém a atravessa sem permissão.',
      tags: ['Blindagem', 'Justiça', 'Profundeza'],
      url: 'https://pombagiras.com/das-trevas/',
      pistas: [
        'Ela vigia em silêncio onde a luz direta não consegue penetrar.',
        'Seu ponto de força fica na entrada de grutas, cemitérios antigos e matas fechadas.',
        'Ela quebra magias pesadas e contém obsessores nos limiares mais profundos.'
      ]
    },
    {
      id: 16,
      nome: 'Pombagira da Serra',
      epiteto: 'A Senhora dos Cumes',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_da_serra.png',
      desc: 'Vê tudo de cima e não se abala com nada. Firmeza de quem subiu e sabe o caminho de volta.',
      tags: ['Visão', 'Firmeza', 'Altura'],
      url: 'https://pombagiras.com/da-serra/',
      pistas: [
        'Ela enxerga de longe os movimentos de aliados e adversários antes de tudo.',
        'Seu ponto de força fica nos cumes, mirantes elevados, platôs e pedreiras.',
        'Ela se apoia num cajado rústico, símbolo do apoio e da retidão moral.'
      ]
    },
    {
      id: 17,
      nome: 'Pombagira do Fogo',
      epiteto: 'A Chama que Purifica',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_do_fogo.png',
      desc: 'Queima o que prende e purifica o que fica. Justiça rápida, sem rodeios e sem cinzas.',
      tags: ['Fogo', 'Purificação', 'Justiça'],
      url: 'https://pombagiras.com/do-fogo/',
      pistas: [
        'Ela queima demandas, acelera processos e traz justiça rápida e transformação intensa.',
        'Suas cores são vermelho, laranja brasa, amarelo chama e dourado faísca.',
        'Sua máxima diz que o que a chama toca não volta ao que era.'
      ]
    },
    {
      id: 18,
      nome: 'Pombagira das Águas Profundas',
      epiteto: 'A Senhora das Profundezas',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_das_aguas_profundas.png',
      desc: 'Mergulha onde ninguém desce e traz de volta o que estava submerso. Cura as feridas que nem tu sabias que tinhas.',
      tags: ['Profundeza', 'Cura', 'Inconsciente'],
      url: 'https://pombagiras.com/aguas-profundas/',
      pistas: [
        'Ela habita as fossas oceânicas, onde a luz solar nunca penetrou.',
        'Ela cura traumas reprimidos e memórias afogadas no inconsciente profundo.',
        'Seu símbolo é a ostra com a pérola negra, nascida de um grão de areia.'
      ]
    },
    {
      id: 19,
      nome: 'Pombagira da Sombra',
      epiteto: 'O Manto Protetor',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_da_sombra.png',
      desc: 'Veste a sombra como manto e protege em silêncio. Quem a tem ao lado, ninguém vê — e ninguém toca.',
      tags: ['Sombra', 'Proteção', 'Silêncio'],
      url: 'https://pombagiras.com/da-sombra/',
      pistas: [
        'Ela ensina que a verdadeira força espiritual floresce na penumbra e no silêncio.',
        'Ela estende um manto de invisibilidade que oculta o devoto de olhares hostis.',
        'Ela guia o consulente até os porões da própria mente.'
      ]
    },
    {
      id: 20,
      nome: 'Pombagira da Fenda',
      epiteto: 'A Senhora das Brechas',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_da_fenda.png',
      desc: 'Abre portas onde não há parede. Quando tudo parece sem saída, ela já encontrou a brecha.',
      tags: ['Saída', 'Portal', 'Estratégia'],
      url: 'https://pombagiras.com/da-fenda/',
      pistas: [
        'Ela abre saídas onde todos os caminhos parecem bloqueados.',
        'Suas cores são marrom, preto, roxo, cinza e verde musgo.',
        'Seu objeto sagrado é um geodo de ametista partido ao meio.'
      ]
    },
    {
      id: 21,
      nome: 'Pombagira da Calunga',
      epiteto: 'O Repouso das Almas',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_da_calunga_profunda.png',
      desc: 'Guarda o descanso dos que partiram e dissolve as dívidas antigas. Na terra santa, tudo encontra repouso.',
      tags: ['Repouso', 'Terra', 'Transmutação'],
      url: 'https://pombagiras.com/calunga/',
      pistas: [
        'Ela governa o subsolo sagrado do cemitério, onde a matéria se dissolve.',
        'Ela cura traumas herdados da família e dissolve dívidas de linhagem.',
        'Seu cetro de ébano faz cessar todo tumulto espiritual onde toca o chão.'
      ]
    },
    {
      id: 22,
      nome: 'Pombagira das Correntes',
      epiteto: 'A que Rompe as Correntes',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_das_correntes.png',
      desc: 'Corta as amarras que ninguém vê e devolve a liberdade a quem a perdeu. Nenhuma prisão resiste a ela.',
      tags: ['Libertação', 'Quebra', 'Liberdade'],
      url: 'https://pombagiras.com/correntes/',
      pistas: [
        'Ela quebra amarras, corta vínculos tóxicos e destrói prisões astrais.',
        'Ela é a padroeira de mulheres que romperam relações abusivas.',
        'Na sua origem, ela libertou dezenas de irmãos de senzala na forja.'
      ]
    },
    {
      id: 23,
      nome: 'Pombagira da Neblina',
      epiteto: 'A Senhora das Brumas',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_da_neblina.png',
      desc: 'Esconde quem ama e confunde quem persegue. Na bruma, só ela enxerga com clareza.',
      tags: ['Ocultação', 'Bruma', 'Discernimento'],
      url: 'https://pombagiras.com/da-neblina/',
      pistas: [
        'Ela protege com invisibilidade, fazendo o protegido sumir dos radares do agressor.',
        'Ela dissipa a névoa mental e devolve lucidez e clareza interior.',
        'Seu momento sagrado é a madrugada, das 4h às 6h, na alvorada.'
      ]
    },
    {
      id: 24,
      nome: 'Pombagira da Estrada',
      epiteto: 'A Guardiã dos Viajantes',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_da_estrada.png',
      desc: 'Protege quem viaja e abre os caminhos antes de chegares. Na estrada, ela vai sempre à frente.',
      tags: ['Viagem', 'Proteção', 'Caminhos'],
      url: 'https://pombagiras.com/estrada/',
      pistas: [
        'Ela protege viajantes, motoristas e caminhoneiros em todos os trajetos.',
        'Ela guiou uma comitiva perdida pelo sertão numa noite de temporal.',
        'Seu pedágio é único: fé e respeito ao próximo que também viaja.'
      ]
    },
    {
      id: 25,
      nome: 'Pombagira do Vento',
      epiteto: 'A Mensageira das Brisas',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_do_vento.png',
      desc: 'Leva as palavras longe e traz as respostas de volta. Leve como a brisa, impossível de prender.',
      tags: ['Vento', 'Palavra', 'Leveza'],
      url: 'https://pombagiras.com/vento/',
      pistas: [
        'Guarda o ar e as mensagens que viajam rápidas pelo mundo.',
        'Desmancha fofocas e maldições faladas antes de chegarem ao destino.',
        'Rege as quatro correntes: norte, sul, leste e oeste.'
      ]
    },
    {
      id: 26,
      nome: 'Pombagira Cacurucaia',
      epiteto: 'A Anciã do Cruzeiro',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_cacurucaia.png',
      desc: 'A mais velha das guardiãs, com a sabedoria de quem já viu tudo. Quem a escuta, não se perde.',
      tags: ['Ancestralidade', 'Sabedoria', 'Almas'],
      url: 'https://pombagiras.com/cacurucaia/',
      pistas: [
        'É uma anciã sábia que guarda o cruzeiro das almas.',
        'Acolhe quem atravessa o luto e ensina o desapego.',
        'Apoia-se num cajado rústico e fuma cachimbo de barro.'
      ]
    },
    {
      id: 27,
      nome: 'Pombagira Mirongueira',
      epiteto: 'A Guardiã da Mironga',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_mirongueira.png',
      desc: 'Desmancha o feitiço antes de ele te tocar. A magia dela é a resposta para a magia dos outros.',
      tags: ['Magia', 'Mironga', 'Desmanche'],
      url: 'https://pombagiras.com/mirongueira/',
      pistas: [
        'Conhece as ervas, os pós e as rezas da magia antiga.',
        'Desmancha demandas antes de o mal chegar à porta.',
        'Seu nome foi registrado por Reginaldo Prandi em 1996.'
      ]
    },
    {
      id: 28,
      nome: 'Pombagira Baronesa',
      epiteto: 'A Guardiã da Nobreza',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_baronesa.png',
      desc: 'Resolve com elegância o que os outros resolvem com gritos. As portas abrem-se para ela sem ela precisar de pedir.',
      tags: ['Nobreza', 'Elegância', 'Diplomacia'],
      url: 'https://pombagiras.com/baronesa/',
      pistas: [
        'Guarda a nobreza, a elegância e a diplomacia dos salões.',
        'Abre portas altas que o dinheiro e a força não abrem.',
        'Em certas linhagens, ela é um título, não uma entidade à parte.'
      ]
    },
    {
      id: 29,
      nome: 'Pombagira do Lodo',
      epiteto: 'A Guardiã da Transmutação',
      img: 'https://cdn.pombagiras.com/fotos/pombagira_do_lodo.png',
      desc: 'Tira do lodo o que há de mais puro e cura o que parecia perdido. Onde tudo decanta, ela transforma.',
      tags: ['Transmutação', 'Cura', 'Limiar'],
      url: 'https://pombagiras.com/lodo/',
      pistas: [
        'Guarda o pântano e as águas escuras da margem.',
        'Decanta o que estava impuro e devolve a água limpa.',
        'Seu momento sagrado é o sábado às 18h, dia de Nanã.'
      ]
    },
    {
      id: 30,
      nome: 'Rosa Negra',
      epiteto: 'A Soberana da Calunga',
      img: '/rosa-negra/rosa-negra-md.webp',
      desc: 'Reina sem prender ninguém. Desfaz amarras, guarda a dignidade e é luz onde a rosa floresce.',
      tags: ['Dignidade', 'Liberdade', 'Profundeza'],
      url: 'https://pombagiras.com/rosa-negra/',
      pistas: [
        'Tem um dia só seu no calendário de Porto Alegre: 8 de março, por lei municipal.',
        'A narrativa que a acompanha fala de uma mulher escravizada na Bahia que se vingou e depois passou a desfazer amarras.',
        'Não é a Rosa Preta nem a Rosa Caveira: três nomes, três registos diferentes.'
      ]
    },
    {
      id: 31,
      nome: 'Madalena',
      epiteto: 'A Cigana de Amarelo e Ouro',
      img: '/madalena/madalena-md.webp',
      desc: 'Acolhe sem se curvar. Dança, canta e guarda quem procura caminho com leveza e firmeza.',
      tags: ['Acolhimento', 'Leveza', 'Liberdade'],
      url: 'https://pombagiras.com/madalena/',
      pistas: [
        'Em Planaltina chamam-lhe Madá, de vestido amarelo ornamentado e detalhes dourados.',
        'Em Corumbá é saudada em festa com um ponto que diz: você é meu bem querer.',
        'O ponto do caixão de veludo não é dela: pertence a Maria Farrapo.'
      ]
    },
    {
      id: 32,
      nome: 'Pavana',
      epiteto: 'A Rainha da Casa',
      img: '/pavana/pavana-md.webp',
      desc: 'Chegou no Carnaval e ficou para a vida. Defende quem a procura, sem preço e sem medo.',
      tags: ['Defesa', 'Festa', 'Memória'],
      url: 'https://pombagiras.com/pavana/',
      pistas: [
        'Manifestou-se pela primeira vez num baile de Carnaval, quando a sua médium tinha doze anos.',
        'Consultava de duas em duas semanas, sem cobrar dinheiro: champanhe, cigarros e uma rosa bastavam.',
        'Vestido e turbante vermelhos, rosa e tridente na mão, taça de champanhe rosado.'
      ]
    },
    {
      id: 33,
      nome: 'Maléva',
      epiteto: 'A Guardiã de Capuz',
      img: '/maleva/maleva-md.webp',
      desc: 'Presença discreta e firme. Guarda sem alarde, com a luz pequena de quem não se perde.',
      tags: ['Silêncio', 'Firmeza', 'Mistério'],
      url: 'https://pombagiras.com/maleva/',
      pistas: [
        'É uma das dez Pombagiras cultuadas num terreiro de Bocaiuva, no norte de Minas.',
        'Uma fotografia de dissertação regista a sua manifestação de roupa longa e escura, com capuz.',
        'Não tem biografia documentada — e esta enciclopédia recusa-se a inventar uma.'
      ]
    }
  ];

  // ================= EXCLUSÕES DE DISTRATORES =================
  // Três pistas usam uma palavra que também é o nome de outra guardiã, mas
  // com outro sentido (o artigo usa-a assim): na Rosa Caveira, «Calunga» é o
  // cemitério; na Cacurucaia, «cruzeiro das almas» é o lugar; no Vento,
  // «correntes» são os quatro rumos. Nesses três dias, a guardiã homónima
  // NÃO pode aparecer entre as 4 opções, para a pista não virar armadilha.
  // (Com a regra dos «3 seguintes», nenhuma delas apareceria de qualquer
  // forma — isto é uma blindagem explícita, não uma correção.)
  const EXCLUIDAS = {
    3: [21],   // Rosa Caveira -> sem Pombagira da Calunga
    26: [12],  // Cacurucaia -> sem Pombagira das Almas
    25: [22],  // Vento -> sem Pombagira das Correntes
    30: [3],   // Rosa Negra -> sem Rosa Caveira
    31: [9]    // Madalena -> sem Maria Farrapo
  };

  // ================= LÓGICA DA DATA =================
  // A guardiã do dia é determinística pela data em America/Sao_Paulo:
  // índice = (dias desde 1970-01-01 + 7) % POMBAGIRAS.length.
  // O +7 é de propósito: a Carta do Dia usa dias % POMBAGIRAS.length, e sem o
  // desvio as duas páginas mostrariam a mesma guardiã no mesmo dia — e a Carta
  // revela o nome e a foto, o que estragaria o jogo.
  // Vetores de teste (N=34): 2026-12-25 -> (20812 + 7) % 34 = 11 -> Pombagira da Figueira;
  // 2027-01-13 -> 30 -> Rosa Negra; 2027-01-16 -> 33 -> Maléva.

  function dayParts() {
    const fmt = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric', month: 'numeric', day: 'numeric'
    });
    const parts = {};
    fmt.formatToParts(new Date()).forEach(p => { parts[p.type] = p.value; });
    return { ano: parseInt(parts.year, 10), mes: parseInt(parts.month, 10), dia: parseInt(parts.day, 10) };
  }

  function dayIndex(ano, mes, dia) {
    return Math.floor(Date.UTC(ano, mes - 1, dia) / 86400000);
  }

  function guardianIndex(ano, mes, dia) {
    return (dayIndex(ano, mes, dia) + 7) % POMBAGIRAS.length;
  }

  function todayGuardian() {
    const p = dayParts();
    return { idx: guardianIndex(p.ano, p.mes, p.dia), dayIdx: dayIndex(p.ano, p.mes, p.dia) };
  }

  // Baralha de forma determinística (mesmo dia -> mesma ordem para todos).
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // 4 opções: a certa + as 3 seguintes na ordem da lista (cíclico), sem as
  // excluídas do dia; depois baralhadas com a semente do dia.
  function pickOptions(idx, dayIdx) {
    const excluidas = EXCLUIDAS[idx] || [];
    const ids = [idx];
    let k = 1;
    while (ids.length < 4) {
      const cand = (idx + k) % POMBAGIRAS.length;
      if (excluidas.indexOf(cand) === -1 && ids.indexOf(cand) === -1) ids.push(cand);
      k++;
    }
    const rand = mulberry32(dayIdx);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = ids[i]; ids[i] = ids[j]; ids[j] = tmp;
    }
    return ids;
  }

  function pointsForStage(stage) {
    return 3 - stage; // pista 1 -> 3 pontos, pista 2 -> 2, pista 3 -> 1
  }

  // ================= STATE =================

  const state = {
    idx: -1,
    dayIdx: 0,
    options: [],
    stage: 0,       // 0, 1 ou 2 = pista a mostrar
    points: 0,
    over: false,
    answering: false
  };

  // ================= DOM ELEMENTS =================

  const elGame = document.getElementById('screen-game');
  const elResult = document.getElementById('screen-result');
  const elDate = document.getElementById('jogoDate');
  const elEyebrow = document.getElementById('pistaEyebrow');
  const elPista = document.getElementById('pistaText');
  const elHint = document.getElementById('pistaHint');
  const elOptions = document.getElementById('optionsList');
  const elResultImg = document.getElementById('resultImg');
  const elResultName = document.getElementById('resultName');
  const elResultEpithet = document.getElementById('resultEpithet');
  const elResultDesc = document.getElementById('resultDesc');
  const elResultTags = document.getElementById('resultTags');
  const elResultScore = document.getElementById('resultScore');
  const elBtnEntity = document.getElementById('btnEntity');
  const elBtnShare = document.getElementById('btnShare');

  // ================= UTILS =================

  function placeholderSVG(nome) {
    const initials = nome
      .split(' ')
      .map(w => w[0])
      .join('')
      .slice(0, 2);
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='400'>
      <rect width='100%' height='100%' fill='%233B424B'/>
      <text x='50%' y='52%' font-family='Georgia,serif' font-size='72' fill='%23B5863A' text-anchor='middle'>${initials}</text>
    </svg>`;
    return 'data:image/svg+xml,' + encodeURIComponent(svg).replace(/'/g, '%27');
  }

  // ================= JOGO =================

  function renderStage() {
    const p = POMBAGIRAS[state.idx];
    state.answering = false;
    elEyebrow.textContent = `Pista ${state.stage + 1} de 3`;
    elPista.textContent = p.pistas[state.stage];
    if (elHint) elHint.textContent = 'escolhe um nome — ou usa as teclas 1 a 4';

    elOptions.innerHTML = '';
    const letras = ['A', 'B', 'C', 'D'];

    state.options.forEach((pid, i) => {
      const g = POMBAGIRAS[pid];
      const btn = document.createElement('button');
      btn.className = 'option';
      btn.setAttribute('data-pid', pid);

      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = letras[i];

      const txt = document.createElement('span');
      txt.textContent = g.nome;

      btn.appendChild(tag);
      btn.appendChild(txt);
      btn.addEventListener('click', () => chooseOption(btn, pid));

      elOptions.appendChild(btn);
    });
  }

  function chooseOption(btn, pid) {
    if (state.answering || state.over) return;
    state.answering = true;

    if (pid === state.idx) {
      state.points = pointsForStage(state.stage);
      btn.classList.add('chosen');
      setTimeout(() => showResult(true), 620);
      return;
    }

    btn.classList.add('wrong');
    btn.disabled = true;
    const remaining = state.options.filter(id => id !== pid);
    state.options = remaining;

    if (state.stage < 2) {
      setTimeout(() => {
        state.stage++;
        renderStage();
      }, 900);
    } else {
      state.points = 0;
      setTimeout(() => showResult(false), 900);
    }
  }

  // ================= RESULTADO =================

  function showResult(won) {
    const p = POMBAGIRAS[state.idx];
    state.over = true;

    elResultImg.src = p.img;
    elResultImg.alt = p.nome;
    elResultImg.onerror = function () {
      this.onerror = null;
      this.src = placeholderSVG(p.nome);
    };

    elResultName.textContent = p.nome;
    elResultEpithet.textContent = p.epiteto;
    elResultDesc.textContent = p.desc;

    elResultTags.innerHTML = '';
    p.tags.forEach(t => {
      const s = document.createElement('span');
      s.textContent = t;
      elResultTags.appendChild(s);
    });

    if (won) {
      const palavra = state.points === 1 ? 'ponto' : 'pontos';
      const pista = state.stage === 0 ? 'à primeira pista' : (state.stage === 1 ? 'na 2.ª pista' : 'na 3.ª pista');
      elResultScore.textContent = `Acertaste ${pista} — ${state.points} ${palavra}.`;
    } else {
      elResultScore.textContent = `Não foi desta vez — era a ${p.nome}. 0 pontos.`;
    }

    if (elBtnEntity) {
      elBtnEntity.href = p.url;
      elBtnEntity.textContent = `Conhecer a ${p.nome}`;
    }

    if (elBtnShare) {
      const text = won
        ? `Adivinhei a Pombagira do dia com ${state.points} ${state.points === 1 ? 'ponto' : 'pontos'}! Consegues adivinhar a de hoje? https://pombagiras.com/adivinha-pombagira/`
        : `Não adivinhei a Pombagira de hoje — era a ${p.nome}. Consegues adivinhar a de amanhã? https://pombagiras.com/adivinha-pombagira/`;
      elBtnShare.href = 'https://wa.me/?text=' + encodeURIComponent(text);
    }

    elGame.hidden = true;
    elResult.hidden = false;

    window._lastResult = p;
  }

  // ================= INIT =================

  function init() {
    const t = todayGuardian();
    state.idx = t.idx;
    state.dayIdx = t.dayIdx;
    state.options = pickOptions(state.idx, state.dayIdx);

    const fmt = new Intl.DateTimeFormat('pt-PT', {
      timeZone: 'America/Sao_Paulo',
      day: 'numeric', month: 'long', year: 'numeric'
    });
    elDate.textContent = 'Hoje, ' + fmt.format(new Date());

    renderStage();

    // Teclado 1 a 4 responde às opções visíveis.
    document.addEventListener('keydown', function (e) {
      if (elGame.hidden) return;
      const idx = { '1': 0, '2': 1, '3': 2, '4': 3 }[e.key];
      if (idx !== undefined) {
        const opts = elOptions.querySelectorAll('.option:not([disabled])');
        if (opts[idx]) opts[idx].click();
      }
    });
  }

  // Run on DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Gancho de teste (o quiz já expõe window._lastResult): permite simular
  // datas e verificar a rotação, as opções e a pontuação sem abrir a página.
  if (typeof window !== 'undefined') {
    window._adivinhaTest = {
      dayIndex: dayIndex,
      guardianIndex: guardianIndex,
      pickOptions: pickOptions,
      pointsForStage: pointsForStage,
      total: POMBAGIRAS.length,
      debug: function () {
        return { idx: state.idx, stage: state.stage, points: state.points, options: state.options.slice(), over: state.over };
      }
    };
  }
})();
