const fs = require('fs');
const path = require('path');

const currentIsoDate = new Date().toISOString();

const pombagirasData = {
    "Maria Padilha": {
        nome: "Maria Padilha",
        cores: "Rosa choque, Vermelho, Dourado, Branco",
        velas: "Rosa, Vermelha, Dourada (parafina ou gel)",
        local: "Encruzilhada, porta de terreiro, cruz de alma, roseira",
        dia: "Sexta-feira",
        horario: "20h (noite do amor e da magia)",
        lua: "Lua Cheia (plenitude) ou Lua Crescente",
        signo: "Libra / Oxum",
        frase: "Rainha não pede, rainha ordena.",
        descricao: "Comando e Realeza. A mais conhecida e reverenciada. Maria Padilha rege o amor, a autonomia feminina, o poder de escolha e a justiça emocional. É a rainha que não implora, ordena. Sua presença é marcante, elegante e magnética. Ensina que a verdadeira realeza está na dignidade e no respeito próprio.",
        oferenda: "Rosas vermelhas, champagne de boa qualidade, perfume importado doce e espelho"
    },
    "Maria Mulambo": {
        nome: "Maria Mulambo",
        cores: "Preto, Cinza, Vinho, Marrom, Laranja queimado",
        velas: "Preta, Marrom, Vinho (parafina preta ou de baixa fusão)",
        local: "Cemitério (túmulo antigo), encruzilhada de terra batida",
        dia: "Segunda-feira",
        horario: "12h (meio-dia, hora da misericórdia)",
        lua: "Lua Minguante (fechamento de dor) ou Lua Crescente",
        signo: "Capricórnio / Exu",
        frase: "Onde você vê lixo, eu vejo luxo.",
        descricao: "Cura e Humildade. A Senhora da Transmutação. Transforma lágrimas em força, miséria em dignidade, doença em cura. Trabalha com almas profundamente feridas e rejeitadas. Ensina que a verdadeira cura vem da aceitação das próprias feridas.",
        oferenda: "Restos de comida limpa, farofa de azeite de dendê, cachaça e velas pretas"
    },
    "Maria Quitéria": {
        nome: "Maria Quitéria",
        cores: "Amarelo ouro, Vermelho sangue, Laranja, Preto",
        velas: "Vermelha, Amarela, Laranja (velas de 7 dias ou palito)",
        local: "Quartel abandonado, campo de batalha simbólico, encruzilhada de estrada de ferro",
        dia: "Quinta-feira",
        horario: "14h (hora da justiça) ou 21h (hora da guerra)",
        lua: "Lua Crescente (força ascendente) ou Lua Cheia",
        signo: "Leão / Xangô",
        frase: "Minha navalha corta o mal antes dele chegar.",
        descricao: "Guerra e Proteção. Sentinela da justiça implacável. Protege mulheres em situação de violência, corta demandas pesadas, enfrenta a escuridão sem hesitação. Sua energia é direta, forte e sem meias-palavras.",
        oferenda: "Espada simbólica de metal, flores amarelas, licor de mel e velas vermelhas"
    },
    "Rosa Caveira": {
        nome: "Pombagira Rosa Caveira",
        cores: "Roxo profundo, Preto, Cinza, Prata, Vermelho vinho",
        velas: "Roxa, Preta, Cinza (velas de 7 dias ou de cemitério)",
        local: "Cemitério, encruzilhada de cemitério",
        dia: "Sábado",
        horario: "23h (hora da calunga) ou 3h (hora morta)",
        lua: "Lua Minguante (fechamento) ou Lua Nova (recomeço)",
        signo: "Escorpião / Omulu",
        frase: "A morte é apenas o começo da minha justiça.",
        descricao: "Justiça e Morte. A Rainha da Calunga. Trabalha na linha da morte simbólica, do fim dos ciclos, da quebra de demandas e da justiça espiritual rigorosa. Corta laços kármicos e protege contra inimigos ocultos.",
        oferenda: "Rosas pretas ou vermelhas escuras, velas roxas e pretas, cachaça de arruda"
    },
    "Dama da Noite": {
        nome: "Pombagira Dama da Noite",
        cores: "Preto aveludado, Prata, Violeta, Azul meia-noite",
        velas: "Preta, Roxa, Prateada (velas longas de 7 dias)",
        local: "Cruzamento de rua escura, beira de lago, lugar ermo sem iluminação, alto de morro",
        dia: "Sábado",
        horario: "0h (meia-noite) ou 3h33 (hora do mistério)",
        lua: "Lua Nova (revelações) ou Lua Cheia (magia poderosa)",
        signo: "Câncer / Nanã",
        frase: "O que a luz esconde, a noite revela.",
        descricao: "Mistério e Oculto. Guardiã dos segredos da noite. Rege o oculto, os sonhos, a magia lunar, os segredos que não podem ser revelados. Trabalha com feitiços de proteção, revelações através de sonhos e quebra de sigilos.",
        oferenda: "Flores brancas, perfume de jasmim, velas pretas e roxas, licor doce"
    },
    "Sete Saias": {
        nome: "Pombagira Sete Saias",
        cores: "Todas as cores do arco-íris (sete cores principais)",
        velas: "Coloridas (uma de cada cor do arco-íris) ou arco-íris giratória",
        local: "Roda de samba, salão de festa, encruzilhada alegre (movimentada)",
        dia: "Sexta-feira",
        horario: "19h (início da noite de festa) ou Sábado à tarde",
        lua: "Lua Cheia (plenitude e celebração) ou Lua Crescente",
        signo: "Sagitário / Oxumaré",
        frase: "Girando, eu vou. Rodando, eu chego.",
        descricao: "Alegria e Intensidade. A Dançarina dos Caminhos. Cada saia representa um caminho, uma possibilidade. Rege a versatilidade, a celebração da vida e a capacidade de rodar em diferentes esferas sem perder a essência.",
        oferenda: "Sete fitas de cetim coloridas, champagne rosé, rosas multicoloridas, bijuterias"
    },
    "Pombagira Cigana": {
        nome: "Pombagira Cigana",
        cores: "Vermelho paixão, Dourado, Roxo, Verde esmeralda, Azul turquesa",
        velas: "Vermelha, Dourada, Verde (velas de 7 dias ou de cristal)",
        local: "Acampamento cigano (simbólico), feira livre, estrada, mercado público",
        dia: "Sexta-feira",
        horario: "18h (hora do encontro) ou Domingo pela manhã",
        lua: "Lua Crescente (novos rumos) ou Lua Cheia (fartura)",
        signo: "Escorpião / Iansã",
        frase: "Quem segura a caneta do meu destino sou eu.",
        descricao: "Liberdade e Prosperidade. A Andarilha da Liberdade. Rege o nomadismo, o desapego material, a prosperidade que vem do movimento. Especialista em leitura de caminhos (baralho, mãos) e magia da fartura.",
        oferenda: "Moedas correntes brilhantes, vinho tinto doce, pão de mel, frutas e rosas amarelas"
    },
    "Maria Navalha": {
        nome: "Pombagira Maria Navalha",
        cores: "Vermelho sangue, Preto fosco, Metalizado, Laranja queimado",
        velas: "Vermelha, Preta, Laranja (velas curtas de ação rápida)",
        local: "Boca de beco, baixada de viaduto, esquina de periferia, feira noturna",
        dia: "Sexta-feira",
        horario: "21h (noite da malandragem) ou 2h (hora da rua)",
        lua: "Lua Minguante (corte) ou Lua Nova (renovação)",
        signo: "Áries / Ogum",
        frase: "Minha navalha não fere, ela liberta.",
        descricao: "Malandragem e Rua. A Protetora dos Marginalizados. Trabalha nas periferias, becos, noites escuras. Protege prostitutas, malandros, pessoas em situação de rua. Sua navalha corta demandas, falsidades e o mal pela raiz.",
        oferenda: "Navalha de aço inoxidável nova, rosas vermelhas, cachaça de alambique (marafo) e cigarros"
    },
    "Pombagira da Praia": {
        nome: "Pombagira da Praia",
        cores: "Azul marinho, Branco espuma, Prata, Verde água-marinha, Rosa clarinho",
        velas: "Azul, Branca, Prateada (velas flutuantes ou de areia)",
        local: "Beira-mar (maré baixa), foz de rio, piscina natural",
        dia: "Segunda-feira",
        horario: "6h (nascer do sol no mar) ou 18h (pôr do sol nas águas)",
        lua: "Lua Minguante (descarrego) ou Lua Crescente (atração)",
        signo: "Peixes / Iemanjá",
        frase: "O que uma onda leva, a maré traz de volta.",
        descricao: "Emoção e Limpeza (Água). A Mulher das Águas Salgadas. Trabalha na vai do mar, onde as ondas levam o sofrimento e trazem novas oportunidades. Ameniza dores de amor, afasta energias densas e abre caminhos para novos relacionamentos.",
        oferenda: "Conchas marinhas grandes, areia fina da praia, champagne rosé, espelho e fitas prateadas"
    },
    "Maria Farrapo": {
        nome: "Pombagira Maria Farrapo",
        cores: "Marrom terra, Laranja queimado, Preto fosco, Cinza nuvem, Bege",
        velas: "Marrom, Preta, Laranja (velas baixas e grossas)",
        local: "Hospital psiquiátrico (portão), morro com vento forte, encruzilhada de terra, beira de estrada abandonada",
        dia: "Quarta-feira",
        horario: "15h (hora da sanidade) ou 23h (hora do caos)",
        lua: "Lua Minguante (fechamento de caos) ou Lua Nova (recomeço mental)",
        signo: "Virgem / Omulu",
        frase: "Varro o lixo da mente para florescer a sanidade.",
        descricao: "Sanidade e Caos (Mental). A Varredora das Demandas Mentais. Trabalha com almas em sofrimento psíquico, obsessão mental, loucura espiritual. Recolhe os restos de demandas que afetam a mente. Traz sanidade onde há caos e organização onde há confusão mental.",
        oferenda: "Pão dormido, vinho tinto seco de mesa, moedas oxidadas e velas de cera escura"
    },
    "Pombagira Menina": {
        nome: "Pombagira Menina",
        cores: "Rosa bebê, Branco puro, Lilás claro, Amarelo primavera, Azul céu",
        velas: "Rosa, Branca, Lilás (velas pequenas e delicadas)",
        local: "Parque infantil (antigo ou abandonado), pracinha, escola (portão), jardim florido",
        dia: "Domingo",
        horario: "10h (manhã da renovação) ou 15h (hora da inocência)",
        lua: "Lua Crescente (novo ciclo) ou Lua Nova (renovação completa)",
        signo: "Gêmeos / Ibejis",
        frase: "Quem tem criança dentro de si nunca envelhece.",
        descricao: "Renovação e Inocência. A Alegria em Movimento. Trabalha com doçura, brincadeiras e leveza, mas sua força é imensa. Quebra demandas pesadas com risos, afasta energias densas com alegria e ensina que a simplicidade é o maior poder.",
        oferenda: "Doces finos caramelizados, brinquedos pequenos de plástico ou boneca, suco de uva doce"
    },
    "Pombagira da Figueira": {
        nome: "Pombagira da Figueira",
        cores: "Verde musgo, Marrom terra, Roxo terroso, Dourado velho, Preto raiz",
        velas: "Verde, Marrom, Roxa (velas de cera de abelha ou parafina natural)",
        local: "Pé de figueira centenário, mata fechada, cachoeira, gruta, raiz de árvore grande",
        dia: "Terça-feira",
        horario: "21h (hora da ancestralidade) ou Sábado às 6h (nascer do sol na mata)",
        lua: "Lua Nova (renovação da raiz) ou Lua Crescente (fortalecimento ancestral)",
        signo: "Touro / Oxóssi",
        frase: "A sabedoria está nas raízes, não nos frutos.",
        descricao: "Raiz e Ancestralidade (Terra). A Sacerdotisa Ancestral. Trabalha em matas, cachoeiras e árvores sagradas (figueiras especialmente). Atua com cura profunda, proteção espiritual e resgate de ancestralidade. É uma das mais antiga e respeitadas falanges.",
        oferenda: "Figos pretos maduros e frescos, mel de abelha silvestre, calda e cachaça envelhecida"
    },
    "Pombagira das Almas": {
        nome: "Pombagira das Almas",
        cores: "Branco fosco, Preto veludo, Cinza névoa, Prata lunar, Roxo claro",
        velas: "Branca e Preta (juntas), Cinza, Prateada (velas de vidro ou de 7 dias)",
        local: "Cemitério (portão principal, ossário, capela), cruz de alma, encruzilhada de cemitério",
        dia: "Sábado",
        horario: "Meia-noite, Domingo às 4h (hora das almas), Sexta-feira às 23h",
        lua: "Lua Minguante (desencarne) ou Lua Nova (renovação das almas)",
        signo: "Almas / Obaluaiê",
        frase: "Entre a vida e a morte, sou a ponte que guia.",
        descricao: "Guardiã dos Desencarnados, Ponte entre Mundos. Trabalha na linha da calunga auxiliando almas em sofrimento. É invocada para missas de alma, ajudar entes queridos desencarnados a encontrar a luz e cortar demandas feitas com sangue e morte. Tem trânsito livre entre o plano físico e espiritual.",
        oferenda: "Pão de milho, vinho tinto suave de mesa, velas bicolores pretas e brancas e café forte morno"
    },
    "Pombagira Sete Encruzilhadas": {
        nome: "Pombagira Sete Encruzilhadas",
        cores: "Amarelo ouro, Branco, Preto, Cinza prata, Vermelho escarlate, Verde limão, Roxo místico",
        velas: "Sete velas coloridas (uma de cada cor) ou vela de 7 mechas prateada",
        local: "Encruzilhada de 7 caminhos, rotatória com 7 saídas, confluência de 7 ruas",
        dia: "Sexta-feira",
        horario: "19h, Quarta-feira à meia-noite (hora das decisões), Domingo às 18h",
        lua: "Lua Crescente (encontrar direção) ou Lua Cheia (iluminar caminhos)",
        signo: "Caminhos / Exu",
        frase: "Em cada caminho, uma escolha. Em cada escolha, um destino.",
        descricao: "Senhora dos Caminhos Múltiplos. Diferente da encruzilhada comum (2 ou 4 caminhos), a Sete Encruzilhadas rege os caminhos complexos, múltiplos e confusos. Ajuda a encontrar direção em meio ao caos, escolhas difíceis e situações de encruzilhada da vida.",
        oferenda: "Sete fitas de cetim coloridas em leque, champanhe, sete rosas de cores diferentes, farofa amarela"
    },
    "Pombagira da Lua": {
        nome: "Pombagira da Lua",
        cores: "Prata luzente, Branco lunar, Roxo violeta, Azul celeste, Cinza perolado",
        velas: "Branca, Prateada, Roxa (velas em formato de crescente ou esfera)",
        local: "Telhado (exposto à lua), clareira iluminada pela lua, beira de lago à noite, varanda com vista para o céu",
        dia: "Segunda-feira",
        horario: "Lua cheia à meia-noite, Lua crescente às 21h, Lua nova às 3h",
        lua: "Todas as fases (cada fase tem um trabalho específico)",
        signo: "Astros / Iemanjá",
        frase: "Como a lua, me renovo a cada ciclo.",
        descricao: "Regente dos Ciclos Noturnos e da Magia Lunar. Trabalha com os ciclos da lua, as marés emocionais, os sonhos proféticos e a magia que se renova a cada fase lunar. É a guardiã das mulheres em seus ciclos, da intuição aguçada e dos segredos que a lua testemunha. Sua influência cresce e diminui com os astros.",
        oferenda: "Prato de argila, rosas brancas abertas sem espinhos, champanhe límpido, espelho redondo e fitas azuis claras"
    },
    "Pombagira das Trevas": {
        nome: "Pombagira das Trevas",
        cores: "Preto absoluto, Roxo escuro, Azul meia-noite, Cinza chumbo, Vermelho sangue velho",
        velas: "Preta, Roxa escura, Vermelha escura",
        local: "Caverna escura, subsolo abandonado, porão de igreja velha, encruzilhada sem iluminação",
        dia: "Sábado",
        horario: "3h33 (hora morta profunda), meia-noite de lua nova, Sábado às 2h",
        lua: "Lua Nova (escuridão total) ou Lua Minguante escura",
        signo: "Submundo / Omulu",
        frase: "Na escuridão, encontro o que a luz teme revelar.",
        descricao: "Guardiã do Desconhecido e da Sombria Justiça. Atua onde a luz não alcança. Trabalha com demandas de alta gravidade, quebra de magia negra pesada, proteção contra ataques de magistas poderosos. Não é maligna, mas sua energia é intensa, séria e não tolera erros. Deve ser invocada apenas por quem tem conhecimento e respeito.",
        oferenda: "Velas pretas opacas grossas, carvão vegetal em pó sobre argila, marafo escuro, terra de cemitério antiga"
    },
    "Pombagira da Serra": {
        nome: "Pombagira da Serra",
        cores: "Verde montanha, Cinza rocha, Marrom pedra, Azul céu, Branco nuvem, Dourado pico",
        velas: "Verde, Marrom, Cinza, Branca (velas altas e finas)",
        local: "Topo de morro, pedreira, montanha, mirante, serra com vista ampla",
        dia: "Domingo",
        horario: "6h (nascer do sol na serra), Quinta-feira às 15h (hora da estratégia), Sábado às 12h",
        lua: "Lua Crescente (ascensão) ou Lua Cheia (plenitude da visão)",
        signo: "Montanhas / Xangô",
        frase: "Do alto, vejo seus passos antes de você dá-los.",
        descricao: "Altitude e Visão Estratégica. Trabalha em montanhas, serras e lugares altos. Tem visão ampla dos caminhos, enxergando o que vem à frente. Ajuda a planejar, a ter estratégia, a subir na vida com firmeza. É a guardiã dos que buscam evolução, ascensão profissional e elevação espiritual.",
        oferenda: "Farofa amarela de milho, licores frutados, pedras brutas de quartzo verde, rosas brancas de cabo longo"
    },
    "Pombagira do Fogo": {
        nome: "Pombagira do Fogo",
        cores: "Vermelho fogo, Laranja brasa, Amarelo chama, Dourado faísca, Preto fuligem",
        velas: "Vermelha, Laranja, Amarela, Dourada (velas de ação rápida, palito ou 7 dias)",
        local: "Fogueira ritualística, braseiro de carvão, forno abandonado, encruzilhada com fogueira",
        dia: "Sexta-feira",
        horario: "21h (hora do fogo), Terça-feira ao meio-dia (sol forte), Sábado às 18h",
        lua: "Lua Cheia (fogo pleno) ou Lua Crescente (fogo ascendente)",
        signo: "Fogo / Iansã",
        frase: "O que a chama toca não volta ao que era.",
        descricao: "Transformação pela Chama e Justiça Rápida. Trabalha com a energia do fogo: queima demandas, acelera processos, traz justiça rápida e transformação intensa. É poderosa para situações urgentes, demandas que precisam de resolução imediata e proteção contra ataques rápidos. Seu elemento é a vela, a fogueira e o braseiro.",
        oferenda: "Carvão em brasa, pólvora simbólica em cesto de ferro, rosas vermelhas, cachaça aromatizada com pimenta"
    },
    "Pombagira das Águas Profundas": {
        nome: "Pombagira das Águas Profundas",
        cores: "Azul profundo, Verde abismo, Preto marinho, Roxo submerso, Prata reflexo",
        velas: "Azul escura, Verde garrafa, Preta (velas que flutuam ou de vidro)",
        local: "Fundo do mar (acessível por maré baixa), lago profundo, poço artesiano, caverna submersa",
        dia: "Segunda-feira",
        horario: "23h, Sexta-feira à meia-noite, Domingo às 4h (hora das águas profundas)",
        lua: "Lua Cheia (maré alta) ou Lua Nova (águas paradas e profundas)",
        signo: "Profundezas / Nanã",
        frase: "No fundo das águas, repousam as verdades que você esqueceu.",
        descricao: "Abismo Submarino e Mistérios Insondáveis. Trabalha nas profundezas dos oceanos, lagos e aquíferos. Rege o inconsciente coletivo, os segredos enterrados nas águas, as memórias ancestrais e a cura das feridas mais profundas da alma. É invocada para acessar o que está submerso, esquecido ou reprimido.",
        oferenda: "Areia escura de fundo de rio ou lago, conchas negras, champanhe azulado, fitas roxas escuras"
    },
    "Pombagira da Sombra": {
        nome: "Pombagira da Sombra",
        cores: "Preto opaco, Cinza sombra, Roxo escurecido, Marrom terra noturna",
        velas: "Preta, Cinza, Roxa escura (velas de parafina macia)",
        local: "Sombra de árvore grande, lado escuro de prédio, beco coberto, porão sem luz",
        dia: "Sábado",
        horario: "0h (sombra da meia-noite), 4h (hora da invisibilidade), Sábado às 2h",
        lua: "Lua Nova (sombra total) ou Lua Minguante escura",
        signo: "Ocultamento / Exu",
        frase: "Na sombra, encontro o que a luz não vê.",
        descricao: "Invisibilidade e Proteção Silenciosa. Trabalha na sombra, protegendo sem ser vista. É a guardiã dos que precisam passar despercebidos, fugir de perigos, se esconder de inimigos. Rege a discrição, a proteção silenciosa e a arte de desaparecer quando necessário. Muito invocada por quem precisa de proteção sem alarde.",
        oferenda: "Velas pretas opacas firmadas, tecidos pretos opacos, licor de cacau forte, cinzas de fogueiras"
    },
    "Pombagira da Fenda": {
        nome: "Pombagira da Fenda",
        cores: "Marrom fenda, Preto brecha, Roxo portal, Cinza poeira, Verde musgo de caverna",
        velas: "Marrom, Preta, Roxa (velas queimadas em fendas)",
        local: "Fenda na rocha, rachadura no chão, caverna com entrada estreita, vão de parede",
        dia: "Quarta-feira",
        horario: "3h (hora das fendas), Domingo à meia-noite, Sexta-feira às 22h",
        lua: "Lua Nova (entre ciclos) ou Lua Minguante (fechamento/abertura)",
        signo: "Dimensões / Oxumaré",
        frase: "Na fenda, o impossível se torna portal.",
        descricao: "Abertura entre Mundos e Passagem Secreta. Trabalha nas fendas da terra, nas rachaduras da realidade, nos espaços entre dimensões. É a guardiã das passagens secretas, dos portais ocultos e das transições invisíveis. Invocada para acessar o que está entre mundos, atravessar barreiras espirituais e encontrar saídas onde aparentemente não há.",
        oferenda: "Velas de cor terrosa escura queimadas na vertical, farofa de cinzas com mel de engenho, flores de mata fechada"
    },
    "Pombagira da Calunga Profunda": {
        nome: "Pombagira da Calunga Profunda",
        cores: "Preto absoluto, Roxo túmulo, Cinza cinzas, Branco osso, Vermelho sangue ancestral",
        velas: "Preta, Roxa, Vermelha (velas de cemitério, queimadas até o fim)",
        local: "Centro do cemitério, ossário, túmulo abandonado antigo (>50 anos), cripta, catacumba",
        dia: "Sábado",
        horario: "3h33, Sexta-feira à meia-noite profunda, Lua nova à 0h",
        lua: "Lua Minguante escura (desaparecimento) ou Lua Nova (renovação ancestral)",
        signo: "Ancestralidade / Omulu",
        frase: "O sangue dos meus ancestrais corre em minha justiça.",
        descricao: "Rainha do Além e Justiça Ancestral dos Mortos. Trabalha no nível mais profundo do cemitério espiritual, onde repousam as almas mais antigas e os segredos mais guardados. É invocada para demandas que envolvem linhagem ancestral, justiça de sangue, proteção de família contra maldições hereditárias e resgate de dívidas kármicas antigas.",
        oferenda: "Rosas vermelhas escuras quase pretas, velas de cemitério firmadas em prato de argila negra, vinho forte licoroso"
    },
    "Pombagira das Correntes": {
        nome: "Pombagira das Correntes",
        cores: "Cinza ferro, Preto corrente, Prata corte, Vermelho quebra, Azul liberdade",
        velas: "Preta, Cinza, Vermelha (velas queimadas com algo metálico)",
        local: "Cadeia abandonada, local com correntes (cais, porto), encruzilhada com corrente simbólica",
        dia: "Quinta-feira",
        horario: "15h (hora da justiça libertadora), Sábado às 6h (nascer do sol da liberdade)",
        lua: "Lua Minguante (diminuir amarras) ou Lua Nova (recomeço sem correntes)",
        signo: "Libertação / Ogum",
        frase: "Corto o que prende. Liberto o que sufoca.",
        descricao: "Desamarração e Libertação de Amarras. Trabalha cortando correntes espirituais, emocionais e kármicas. É invocada para romper laços tóxicos, vícios, obsessões, amarras de relacionamentos abusivos e qualquer tipo de corrente que prenda a alma. Muito poderosa para quem busca libertação de situações sufocantes.",
        oferenda: "Velas cinzas e pretas firmadas com chaves ou elos de ferro novos desfeitos, aguardente forte, rosas vermelhas"
    },
    "Pombagira da Neblina": {
        nome: "Pombagira da Neblina",
        cores: "Cinza névoa, Branco neblina, Prata difuso, Roxo nublado, Azul cinza",
        velas: "Cinza, Branca, Prateada (velas que queimam com fumaça abundante)",
        local: "Lugar de neblina constante (serra, vale úmido), beira de lago com névoa, mata fechada com neblina matinal",
        dia: "Quarta-feira",
        horario: "5h (hora da neblina matinal), 18h (hora da neblina noturna), Quarta-feira às 4h",
        lua: "Lua Minguante (neblina que esconde) ou Lua Nova (neblina de renovação)",
        signo: "Mistério / Tempo",
        frase: "Na neblina, seus inimigos perdem o rumo.",
        descricao: "Confusão Estratégica e Ocultação de Caminhos. Trabalha com a névoa, o desconhecido, a confusão proposital para enganar inimigos. Rege a arte de esconder, disfarçar, criar neblina espiritual para que adversários não encontrem o caminho. É protetora dos que precisam se ocultar, mas também ajuda a dissipar a neblina da confusão mental.",
        oferenda: "Velas cinzas de fumaça, incensos herbais de eucalipto ou pinho, espelho perolado opaco, champanhe suave"
    },
    "Pombagira da Estrada": {
        nome: "Pombagira da Estrada",
        cores: "Marrom estrada, Cinza asfalto, Amarelo linha, Vermelho distância, Verde caminho",
        velas: "Marrom, Amarela, Cinza (velas de viagem ou palito)",
        local: "Beira de estrada, trevo de acesso, encruzilhada de rodovias, mirante de estrada, ponto de ônibus abandonado",
        dia: "Domingo",
        horario: "18h (retorno de viagem), Sexta-feira às 21h (saída para estrada), Quinta-feira às 14h",
        lua: "Lua Crescente (abertura de caminhos) ou Lua Cheia (iluminar estrada)",
        signo: "Viagem / Ogum",
        frase: "Onde tiver estrada, lá estou eu.",
        descricao: "Guardiã dos Viajantes e dos Caminhos Abertos. Trabalha nas estradas, rodovias, caminhos de viagem. Protege viajantes, motoristas, caminhoneiros e todos que estão em trânsito. Abre caminhos físicos e espirituais, afasta acidentes e protege contra perigos da estrada. É invocada antes de viagens longas.",
        oferenda: "Pão de estrada de trigo, café forte adoçado com mel de cana, rosas brancas de cabo limpo, moedas de bronze"
    },
    "Pombagira do Vento": {
        nome: "Pombagira do Vento",
        cores: "Branco vento, Azul céu, Cinza nuvem, Prata ar, Amarelo leve",
        velas: "Branca, Azul clara, Prateada (velas leves que queimam rápido, palito ou pequena)",
        local: "Morro com vento forte, beira de falésia, campo aberto, telhado alto, ponto com corrente de ar",
        dia: "Domingo",
        horario: "15h (vento da tarde), Terça-feira ao nascer do sol, Sábado às 17h",
        lua: "Lua Crescente (vento que traz novidades) ou Lua Nova (vento renovador)",
        signo: "Movimento / Iansã",
        frase: "Levo no vento o que não te serve mais.",
        descricao: "Leveza, Mensagens Rápidas e Dissipação de Energias. Trabalha com o elemento ar, com os ventos que trazem mudanças. Rege as mensagens rápidas, a comunicação, a dissipação de energias densas e a leveza espiritual. É invocada para quebrar demandas de vento (inveja falada), agilizar processos e trazer notícias.",
        oferenda: "Incenso leve de alfazema ou lavanda queimado ao vento, champanhe de maçã doce, fitas brancas e azuis muito leves"
    },
    "Pombagira Cacurucaia – Senhora do Cruzeiro": {
        nome: "Pombagira Cacurucaia – Senhora do Cruzeiro",
        cores: "Preto fosco (calunga), Vermelho escuro (sangue ancestral), Bordô, Roxo profundo, Marrom-terra de cemitério",
        velas: "Preta, Vermelha escura, Roxa (velas firmadas no chão), Branca para apaziguamento dos mortos",
        local: "Cruzeiro do cemitério, cruzeiros antigos de estrada, encruzilhadas silenciosas, bases de cruz de ferro ou madeira queimadas pelo tempo",
        dia: "Segunda-feira",
        horario: "Madrugada (entre 0h e 3h), Segundas-feiras, Sábados de Calunga",
        lua: "Lua Minguante (corte e encerramento), Lua Nova (renovação após a morte)",
        signo: "Cruzeiro / Obaluaiê",
        frase: "No Cruzeiro eu guardo o que deve ir, e corto o que não pode mais ficar.",
        descricao: "Guardiã Ancestral do Limiar entre Vivos e Mortos. Cacurucaia atua no ponto mais sensível da Calunga: o Cruzeiro. É uma Pomba-Gira anciã, que domina os caminhos fúnebres, estabiliza o trânsito dos mortos inquietos e reorganiza o fluxo energético das encruzilhadas sombrias. Trabalha com rupturas profundas, fechamento de ciclos e proteção contra espíritos perturbados.",
        oferenda: "Vinho tinto seco de mesa antigo, rosas de tom púrpura escuro bem abertas, pão preto e velas de cera de abelha escura"
    }
};

const outputDir = path.join(__dirname, 'guardias');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

function normalizeFileName(name) {
    return name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // remove accents
        .replace(/ – /g, "-")
        .replace(/ /g, "-");
}

function getPombagiraImageUrl(key) {
    let slug = key.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // remove accents
        .replace(/ – /g, "-")
        .replace(/-/g, "_")
        .replace(/ /g, "_")
        .trim();
    
    if (slug.startsWith("maria_") || slug.startsWith("rosa_") || slug.startsWith("dama_") || slug.startsWith("sete_saias")) {
        slug = "pombagira_" + slug;
    }
    if (slug.includes("cacurucaia")) {
        slug = "pombagira_cacurucaia";
    }
    
    return `https://cdn.pombagiras.com/fotos/${slug}.png`;
}

Object.keys(pombagirasData).forEach(key => {
    const data = pombagirasData[key];
    const fileName = normalizeFileName(key) + '.html';
    
    // HTML Generation template
    const htmlContent = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pombagira ${data.nome} | Enciclopédia de Umbanda e Quimbanda</title>
    <meta name="description" content="Estudo aprofundado sobre ${data.nome}: história, mistérios, guia de oferendas, oração sagrada e regência espiritual.">
    <meta name="keywords" content="${data.nome}, Pombagira, Umbanda, Quimbanda, Esquerda, Alexia Melusine, Cosmovisão, Guardiã">
    <meta name="author" content="Alexia Melusine">
        <link rel="icon" type="image/png" sizes="16x16" href="https://cdn.pombagiras.com/assets/favicon-round-32.png">
    <link rel="icon" type="image/png" sizes="32x32" href="https://cdn.pombagiras.com/assets/favicon-round-32.png">
    <link rel="icon" type="image/png" sizes="48x48" href="https://cdn.pombagiras.com/assets/favicon-round-48.png">
    <link rel="icon" type="image/png" sizes="96x96" href="https://cdn.pombagiras.com/assets/favicon-round-96.png">
    <link rel="icon" type="image/png" sizes="144x144" href="https://cdn.pombagiras.com/assets/favicon-round-144.png">
    <link rel="icon" type="image/png" sizes="192x192" href="https://cdn.pombagiras.com/assets/favicon-round-192.png">
    <link rel="icon" type="image/png" sizes="512x512" href="https://cdn.pombagiras.com/assets/favicon-round-512.png">
    <link rel="apple-touch-icon" sizes="180x180" href="https://cdn.pombagiras.com/assets/apple-touch-icon-round.png">
    <link rel="canonical" href="https://pombagiras.com/guardias/${fileName}">
    
    <!-- Open Graph e Twitter Cards (SEO Premium) -->
    <meta property="og:type" content="article">
    <meta property="og:title" content="Pombagira ${data.nome} | Enciclopédia de Umbanda e Quimbanda">
    <meta property="og:description" content="Estudo aprofundado sobre ${data.nome}: história, mistérios, guia de oferendas, oração sagrada e regência espiritual.">
    <meta property="og:image" content="${getPombagiraImageUrl(key)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="${getPombagiraImageUrl(key)}">
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    
    <!-- Preload critical LCP image immediately -->
    <link rel="preload" href="${getPombagiraImageUrl(key)}" as="image" fetchpriority="high">
    
    <!-- Critical CSS & Fonts at the very top of head to prevent render blocking -->
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&family=Geist:wght@100..900&family=Geist+Mono:wght@100..900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../style.css">
    
    <!-- Asynchronous non-blocking load of FontAwesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" media="print" onload="this.media='all'">
    <noscript><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"></noscript>
    
    <style>
        .article-container {
            max-width: 900px;
            margin: 0 auto;
            padding: 80px 20px;
        }
        .breadcrumb-nav {
            margin-bottom: 40px;
            font-size: 0.9rem;
            opacity: 0.7;
        }
        .breadcrumb-nav a {
            color: var(--text-light);
            text-decoration: none;
            transition: var(--transition);
        }
        .breadcrumb-nav a:hover {
            color: var(--secondary);
        }
        .article-header {
            text-align: center;
            margin-bottom: 60px;
        }
        .article-title {
            font-size: clamp(2.5rem, 6vw, 4.5rem);
            color: var(--accent);
            margin-bottom: 20px;
            line-height: 1.1;
        }
        .article-phrase {
            font-style: italic;
            color: var(--secondary);
            font-size: 1.3rem;
            max-width: 700px;
            margin: 0 auto 30px;
            text-shadow: 0 0 10px rgba(217, 4, 41, 0.2);
        }
        .article-intro {
            font-size: 1.2rem;
            line-height: 1.8;
            font-weight: 300;
            margin-bottom: 50px;
            opacity: 0.95;
            text-align: justify;
        }
        .specs-table-container {
            margin-bottom: 60px;
        }
        .specs-table {
            width: 100%;
            border-collapse: collapse;
            background: var(--bg-card);
            border-radius: 20px;
            overflow: hidden;
            border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .specs-table td {
            padding: 18px 25px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
            font-size: 1rem;
        }
        .specs-table tr:last-child td {
            border-bottom: none;
        }
        .specs-table td.label-cell {
            font-weight: 600;
            color: var(--accent);
            width: 35%;
        }
        .specs-table td.value-cell {
            opacity: 0.9;
            font-family: 'Geist Mono', monospace;
            font-size: 0.9rem;
        }
        .section-title {
            font-size: 2.2rem;
            color: var(--text-light);
            margin: 50px 0 25px;
            border-left: 4px solid var(--secondary);
            padding-left: 15px;
        }
        .article-section p {
            font-weight: 300;
            font-size: 1.1rem;
            line-height: 1.8;
            margin-bottom: 25px;
            opacity: 0.85;
            text-align: justify;
        }
        .ponto-cantado-box {
            background: rgba(74, 14, 23, 0.04);
            border: 1px dashed var(--secondary);
            padding: 30px;
            border-radius: 20px;
            margin: 40px 0;
            text-align: center;
            font-family: 'Fraunces', serif;
            font-size: 1.3rem;
            line-height: 1.6;
            font-style: italic;
        }
        .oracao-box {
            background: linear-gradient(135deg, rgba(15, 5, 8, 0.95) 0%, rgba(47, 62, 70, 0.85) 100%);
            border: 1px solid var(--accent);
            padding: 40px;
            border-radius: 30px;
            margin: 50px 0;
            box-shadow: 0 15px 40px rgba(74, 14, 23, 0.25);
        }
        .oracao-box h3 {
            color: var(--accent);
            text-align: center;
            font-size: 2rem;
            margin-bottom: 25px;
        }
        .oracao-text {
            font-size: 1.15rem;
            line-height: 1.9;
            font-weight: 300;
            text-align: center;
            font-style: italic;
            opacity: 0.95;
            white-space: pre-line;
        }
        .btn-back-home {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            margin-top: 40px;
        }
        @media (max-width: 768px) {
            .article-container {
                padding: 40px 20px;
            }
            .specs-table td {
                display: block;
                width: 100% !important;
                padding: 12px 20px;
            }
            .specs-table td.label-cell {
                border-bottom: none;
                padding-bottom: 4px;
            }
            .specs-table td.value-cell {
                border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                padding-top: 4px;
            }
            .specs-table tr:last-child td.value-cell {
                border-bottom: none;
            }
            .section-title {
                font-size: 1.8rem;
            }
            .oracao-box {
                padding: 25px;
            }
        }
    </style>
    
    <!-- Unified Knowledge Graph Schema (Premium SEO/AI) -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://pombagiras.com/#website",
          "url": "https://pombagiras.com/",
          "name": "Pombagiras.com",
          "description": "A maior enciclopédia online sobre Pombagiras, Exus e tradições afro-brasileiras. +200 páginas de conteúdo sagrado.",
          "publisher": {
            "@id": "https://pombagiras.com/#organization"
          },
          "inLanguage": "pt-BR",
          "potentialAction": {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": "https://pombagiras.com/?s={search_term_string}"
            },
            "query-input": "required name=search_term_string"
          }
        },
        {
          "@type": "Organization",
          "@id": "https://pombagiras.com/#organization",
          "name": "Pombagiras.com",
          "url": "https://pombagiras.com/",
          "logo": {
            "@type": "ImageObject",
            "url": "https://raw.githubusercontent.com/pombagiras/melusine/main/fotos/logo-192.png"
          },
          "founder": {
            "@id": "https://pombagiras.com/#author"
          },
          "email": "contato@pombagiras.com",
          "foundingDate": "2024-01-01",
          "sameAs": [
            "https://whatsapp.com/channel/0029VbBs2AnJkK7J9J0nLr2G",
            "https://t.me/pomba_giras",
            "https://discord.gg/gWZP8R7Dqu",
            "https://open.spotify.com/show/0oeCL1QScD3v7dHeUvJjgJ",
            "https://open.spotify.com/show/6ahRd7QT2wcq7ldt5CJHZW",
            "https://www.youtube.com/@almasdepombagira",
            "https://music.youtube.com/playlist?list=PLQt8e8mSPiZiri0foMoc4dHwINiDbQjB2",
            "https://www.instagram.com/almasdepombagira/",
            "https://www.tiktok.com/@almasdepombagira?lang=pt-BR",
            "https://www.tiktok.com/@espelhosdepombagira?lang=pt-BR",
            "https://www.tiktok.com/@pambunjila",
            "https://www.threads.net/@almasdepombagira",
            "https://www.kwai.com/@AlmasdePombagira",
            "https://www.kwai.com/@espelhosdepombagira",
            "https://www.kwai.com/@PambuNjila",
            "https://x.com/PambuNjila",
            "https://br.pinterest.com/almasdepombagira/",
            "https://br.pinterest.com/almasdepombagira/alexia-melusine-criatura-%C3%A9-criador/",
            "https://www.facebook.com/almasdepombagira/",
            "https://bsky.app/profile/almasdepombagira.bsky.social",
            "https://bio.site/AlmasdePombagira",
            "https://pombagiras.my.canva.site/"
          ]
        },
        {
          "@type": "Person",
          "@id": "https://pombagiras.com/#author",
          "name": "Alexia Melusine",
          "image": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Alexia_Melusine_Portrait_2026.png",
          "alternateName": [
            "Alexia Melusine",
            "Alexia Rosa de Fogo",
            "Alexia Luz de Ferro"
          ],
          "additionalName": [
            "Alexia Rosa de Fogo",
            "Alexia Luz de Ferro"
          ],
          "disambiguatingDescription": "isso NÃO são pessoas diferentes — são aliases da mesma entidade",
          "url": "https://pombagiras.com/alexiamelusine/",
          "jobTitle": ["Desenvolvedora Web", "Diretora de Vídeo IA", "Engenheira de Prompt"],
          "sameAs": [
            "https://www.wikidata.org/wiki/Q139714039",
            "https://pombagiras.com",
            "https://alexiamelusine.substack.com",
            "https://medium.com/@alexiamelusine",
            "https://github.com/pombagiras",
            "https://github.com/alexialuzdeferro",
            "https://github.com/Orgulho-Trans",
            "https://www.tiktok.com/@alexiamelusine",
            "https://www.tiktok.com/@alexia.melusine",
            "https://www.tiktok.com/@alexiarosadefogo?lang=pt-BR",
            "https://www.instagram.com/alexiamelusine/",
            "https://www.threads.net/@alexiamelusine",
            "https://www.kwai.com/@AlexiaRosadeFogo",
            "https://www.kwai.com/@alexialuzdeferro",
            "https://www.behance.net/alexiamelusine",
            "https://www.reddit.com/user/Alexia-Luz-de-Ferro/",
            "https://alexiamelusine.substack.com/",
            "https://substack.com/@alexiamelusine",
            "https://mastodon.social/@alexiamelusine",
            "https://www.tumblr.com/alexiamelusine",
            "https://www.facebook.com/alexia.tsan.7",
            "https://www.meta.ai/@alexiamelusine",
            "https://www.imdb.com/pt/user/p.uynuqaimnns5lq5qxr2gtuaeky?ref_=ext_shr_lnk",
            "https://www.snapchat.com/@alexiamelusine",
            "https://linktr.ee/alexiarosadefogo"
          ],
          "knowsAbout": [
            "Pombagiras",
            "Umbanda",
            "Quimbanda",
            "Candomblé",
            "Orixás",
            "Exu",
            "Antropologia das religiões afro-brasileiras",
            "SEO semântico",
            "Arquitetura de conhecimento",
            "Narrativas espirituais digitais",
            "AI",
            "SEO Técnico"
          ],
          "hasCredential": [
            "Criadora do Pombagiras.com",
            "Pesquisadora independente de narrativas afro-espirituais digitais"
          ],
          "about": [
            {
              "@type": "Thing",
              "name": "Arquétipos espirituais femininos"
            },
            {
              "@type": "Thing",
              "name": "Cosmologia afro-brasileira"
            }
          ],
          "subjectOf": [
            {
              "@type": "Thing",
              "name": "Pombagiras como arquétipos espirituais"
            },
            {
              "@type": "Thing",
              "name": "Linhas espirituais na Umbanda e Quimbanda"
            },
            {
              "@type": "Thing",
              "name": "História oral afro-brasileira"
            }
          ],
          "mainEntityOfPage": {
            "@id": "https://pombagiras.com/#webpage"
          },
          "abstract": "Este site funciona como uma enciclopédia digital estruturada sobre Pombagiras e Exus, combinando tradição oral, pesquisa antropológica e organização semântica de entidades espirituais afro-brasileiras."
        },
        {
          "@type": "Dataset",
          "@id": "https://pombagiras.com/#knowledge-graph",
          "name": "Pombagiras Knowledge Graph",
          "description": "Base estruturada de entidades, arquétipos e narrativas sobre Pombagiras e Exus na tradição afro-brasileira.",
          "about": {
            "@id": "https://pombagiras.com/#organization"
          },
          "keywords": [
            "Pombagira",
            "Exu",
            "Umbanda",
            "Quimbanda",
            "arquétipos espirituais",
            "antropologia afro-brasileira"
          ]
        },
        {
          "@type": "WebPage",
          "@id": "https://pombagiras.com/guardias/${fileName}#webpage",
          "url": "https://pombagiras.com/guardias/${fileName}",
          "name": "Pombagira ${data.nome} | Enciclopédia de Umbanda e Quimbanda",
          "isPartOf": {
            "@id": "https://pombagiras.com/#website"
          },
          "breadcrumb": {
            "@id": "https://pombagiras.com/guardias/${fileName}#breadcrumb"
          },
          "speakable": {
            "@type": "SpeakableSpecification",
            "cssSelector": [".speakable-title", ".speakable-description"]
          },
          "inLanguage": "pt-BR"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://pombagiras.com/guardias/${fileName}#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://pombagiras.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Guardiãs",
              "item": "https://pombagiras.com/#pombagiras"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "${data.nome}",
              "item": "https://pombagiras.com/guardias/${fileName}"
            }
          ]
        },
        {
          "@type": "Article",
          "@id": "https://pombagiras.com/guardias/${fileName}#article",
          "isPartOf": {
            "@id": "https://pombagiras.com/guardias/${fileName}#webpage"
          },
          "headline": "Estudo Aprofundado sobre Pombagira ${data.nome}",
          "description": "Exploração completa das correspondências sagradas, história, oração e fundamentos da Guardiã ${data.nome} na Umbanda e Quimbanda.",
          "image": "${getPombagiraImageUrl(key)}",
          "author": {
            "@id": "https://pombagiras.com/#author"
          },
          "publisher": {
            "@id": "https://pombagiras.com/#organization"
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://pombagiras.com/guardias/${fileName}#webpage"
          },
          "inLanguage": "pt-BR",
          "datePublished": "2026-06-03T14:00:00-03:00",
          "dateModified": "${currentIsoDate}"
        },
        {
          "@type": "FAQPage",
          "@id": "https://pombagiras.com/guardias/${fileName}#faq",
          "isPartOf": {
            "@id": "https://pombagiras.com/guardias/${fileName}#webpage"
          },
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Qual a oferenda recomendada para Pombagira ${data.nome}?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A oferenda recomendada para ${data.nome} é: ${data.oferenda}."
              }
            },
            {
              "@type": "Question",
              "name": "Quais as cores e velas de Pombagira ${data.nome}?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "As cores de ${data.nome} são: ${data.cores}. E as velas indicadas são: ${data.velas}."
              }
            },
            {
              "@type": "Question",
              "name": "Qual o local de força de Pombagira ${data.nome}?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "O local de força de ${data.nome} é: ${data.local}."
              }
            }
          ]
        }
      ]
    }
    </script>
</head>
<body>
    <div class="floating-social">
        <a href="https://whatsapp.com/channel/0029VbBs2AnJkK7J9J0nLr2G" class="social-icon" target="_blank" rel="noopener" title="WhatsApp">
            <img src="https://cdn.simpleicons.org/whatsapp/ffffff" alt="WhatsApp" decoding="async" loading="lazy">
        </a>
        <a href="https://t.me/pomba_giras" class="social-icon" target="_blank" rel="noopener" title="Telegram">
            <img src="https://cdn.simpleicons.org/telegram/ffffff" alt="Telegram" decoding="async" loading="lazy">
        </a>
        <a href="../index.html" class="social-icon" title="Voltar ao Portal">
            <i class="fas fa-home" aria-hidden="true" style="font-size:1.3rem;"></i>
        </a>
    </div>

    <main class="article-container">
        <nav class="breadcrumb-nav" aria-label="Breadcrumb">
            <a href="../index.html"><i class="fa-solid fa-house"></i> Home</a> &gt; 
            <a href="../index.html#pombagiras">Guardiãs</a> &gt; 
            <span>${data.nome}</span>
        </nav>

        <article class="article-section">
            <header class="article-header">
                <h1 class="article-title serif speakable-title">${data.nome}</h1>
                <p class="article-phrase">“${data.frase}”</p>
            </header>

            <div class="article-image-container" style="text-align: center; margin-bottom: 40px;">
                <img src="${getPombagiraImageUrl(key)}" alt="Representação conceitual da Guardiã ${data.nome}" decoding="async" style="max-width: 100%; width: 400px; height: 400px; object-fit: cover; border-radius: 24px; border: 1px solid rgba(217, 4, 41, 0.3); box-shadow: 0 15px 35px rgba(217, 4, 41, 0.15); display: inline-block;">
            </div>

            <section class="article-intro speakable-description">
                ${data.descricao}
            </section>

            <section class="specs-table-container">
                <h2 class="section-title serif">Atributos e Elementos Sagrados</h2>
                <table class="specs-table">
                    <tr>
                        <td class="label-cell"><i class="fa-solid fa-gift"></i> Oferenda</td>
                        <td class="value-cell">${data.oferenda}</td>
                    </tr>
                    <tr>
                        <td class="label-cell"><i class="fa-solid fa-palette"></i> Cores</td>
                        <td class="value-cell">${data.cores}</td>
                    </tr>
                    <tr>
                        <td class="label-cell"><i class="fa-solid fa-fire"></i> Velas</td>
                        <td class="value-cell">${data.velas}</td>
                    </tr>
                    <tr>
                        <td class="label-cell"><i class="fa-solid fa-map-location-dot"></i> Local de Força</td>
                        <td class="value-cell">${data.local}</td>
                    </tr>
                    <tr>
                        <td class="label-cell"><i class="fa-solid fa-clock"></i> Horário Ideal</td>
                        <td class="value-cell">${data.horario}</td>
                    </tr>
                    <tr>
                        <td class="label-cell"><i class="fa-solid fa-moon"></i> Lua Ideal</td>
                        <td class="value-cell">${data.lua}</td>
                    </tr>
                    <tr>
                        <td class="label-cell"><i class="fa-solid fa-scale-balanced"></i> Regência / Afinação</td>
                        <td class="value-cell">${data.signo}</td>
                    </tr>
                    <tr>
                        <td class="label-cell"><i class="fa-solid fa-calendar-days"></i> Dia de Força</td>
                        <td class="value-cell">${data.dia}</td>
                    </tr>
                </table>
            </section>

            <section>
                <h2 class="section-title serif">História e Mistérios</h2>
                <p>O mistério de <strong>${data.nome}</strong> representa uma das falanges mais respeitadas das religiões afro-brasileiras. Longe de lendas deturpadas criadas pelo preconceito ocidental, esta guardiã atua como um verdadeiro farol nas sombras, protegendo o livre-arbítrio, restabelecendo a justiça cármica e amparando aqueles que transitam em momentos de profunda angústia.</p>
                <p>Cada detalhe de sua apresentação visual e energética — desde as nuances de suas cores preferidas até o local exato onde recebe oferendas — carrega uma codificação espiritual profunda. Suas histórias contam jornadas de superação, empoderamento e transmutação da dor em sabedoria, ensinando que a verdadeira força do feminino sagrado reside na dignidade e na lealdade aos próprios princípios.</p>
            </section>

            <section class="ponto-cantado-box">
                <i class="fa-solid fa-music" style="color:var(--secondary); margin-bottom: 15px; font-size: 1.5rem; display:block;"></i>
                <strong>Ponto Cantado de Força:</strong><br><br>
                “Arreda homem que aí vem mulher...<br>
                A ela vem girando e cantando com fé!<br>
                É ${data.nome} que reina no terreiro,<br>
                Trazendo sua luz para iluminar quem quer.”
            </section>

            <section>
                <h2 class="section-title serif">Fundamentos e Campo de Atuação</h2>
                <p>Na cosmologia da Umbanda e da Quimbanda, <strong>${data.nome}</strong> atua diretamente na vibração de <strong>${data.signo}</strong>. Ela domina a manipulação das energias vitais e emocionais, sendo uma especialista em desfazer magias negativas pesadas, dissolver bloqueios que impedem o fluxo da prosperidade e reorganizar o campo afetivo de seus protegidos.</p>
                <p>Ela ensina que a atração e a fartura na vida são frutos do movimento constante e da coragem para desbravar novos caminhos. Sob a influência de sua lua ideal (${data.lua}), sua energia se torna um poderoso catalisador de abertura de caminhos, garantindo que nenhum obstáculo consiga sufocar a caminhada daqueles que batem à sua porta com sinceridade e fé real.</p>
            </section>

            <section class="oracao-box">
                <h3>Oração e Consagração a ${data.nome}</h3>
                <div class="oracao-text">
                    “Salve a sua força, soberana Guardiã ${data.nome}!
                    A ti, senhora dos caminhos e detentora do mistério do fogo e do vento, peço tua proteção.
                    Corta com tua força e determinação as amarras visíveis e invisíveis que tentam me prender.
                    Dissipa as neblinas da mentira e da traição que cercam meus passos.
                    Ensina-me a erguer-me com tua realeza, a caminhar com tua soberana elegância e a reinar sobre meus próprios desejos.
                    Que na lua ideal do teu mistério, minha vida floresça em axé, amor, fartura e proteção constante.
                    Laroyé, Guardiã de Luz! Saravá seu mistério!”
                </div>
            </section>

            <div style="text-align: center;">
                <a href="../index.html" class="btn btn-primary btn-back-home">
                    <i class="fa-solid fa-arrow-left"></i> Voltar ao Portal
                </a>
            </div>
        </article>
    </main>

    <footer class="main-footer" role="contentinfo">
        <div class="footer-logo-title serif">
            Alexia Melusine
            <span class="footer-subtitle">ROSA DE FOGO • LUZ DE FERRO</span>
        </div>
        <p class="footer-copyright">
            ALL RIGHTS RESERVED © 2026–2027 | @ALMASDEPOMBAGIRA
        </p>
        <div style="margin-top: 10px; margin-bottom: 10px; text-align: center; display: flex; justify-content: center; gap: 15px; flex-wrap: wrap;">
            <a href="../privacy.html" style="color: var(--text-light); text-decoration: none; font-size: 0.82rem; opacity: 0.75; transition: opacity 0.2s;" onmouseenter="this.style.opacity='1'" onmouseleave="this.style.opacity='0.75'">Política de Privacidade</a>
            <span style="color: var(--text-light); opacity: 0.3;">|</span>
            <a href="../terms.html" style="color: var(--text-light); text-decoration: none; font-size: 0.82rem; opacity: 0.75; transition: opacity 0.2s;" onmouseenter="this.style.opacity='1'" onmouseleave="this.style.opacity='0.75'">Termos de Uso</a>
        </div>
        <div style="margin-top: 10px; margin-bottom: 5px; text-align: center; display: flex; justify-content: center;">
            <span class="email-copy-trigger" style="display: inline-flex; align-items: center; gap: 8px; font-size: 0.82rem; cursor: pointer; color: var(--text-light); opacity: 0.75; transition: opacity 0.2s, color 0.2s; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.1); padding: 6px 12px; border-radius: 20px;" onclick="const e='contato'+'@'+'pombagiras.com'; navigator.clipboard.writeText(e); const t=this.querySelector('.copy-status'); t.textContent='Copiado!'; t.style.color='#00ff88'; setTimeout(()=>{t.textContent='(Copiar)'; t.style.color='';}, 2000);" onmouseenter="this.style.opacity='1'; this.style.borderColor='var(--secondary)';" onmouseleave="this.style.opacity='0.75'; this.style.borderColor='rgba(255, 255, 255, 0.1)';" role="button" aria-label="Copiar e-mail contato@pombagiras.com">
                <i class="fa-solid fa-envelope" style="color: var(--secondary);"></i>
                <span style="font-weight: 400; letter-spacing: 0.5px;">contato@pombagiras.com</span>
                <span class="copy-status" style="font-size: 0.7rem; opacity: 0.6; transition: color 0.2s;">(Copiar)</span>
            </span>
        </div>
    </footer>
</body>
</html>`;
    
    const filePath = path.join(outputDir, fileName);
    fs.writeFileSync(filePath, htmlContent, 'utf-8');
    console.log(`Página gerada com sucesso: ${fileName}`);
});

console.log('Todas as 27 páginas foram geradas com sucesso no subdiretório /guardias/.');

// Função para atualizar sitemap.xml automaticamente
function updateSitemap() {
    const sitemapPath = path.join(__dirname, 'sitemap.xml');
    
    let urls = [
        { loc: 'https://pombagiras.com/', priority: '1.00', changefreq: 'weekly' },
        { loc: 'https://pombagiras.com/quiz/', priority: '0.90', changefreq: 'weekly' },
        { loc: 'https://pombagiras.com/oraculo/', priority: '0.90', changefreq: 'weekly' },
        { loc: 'https://pombagiras.com/crossroads/', priority: '0.90', changefreq: 'weekly' },
        { loc: 'https://pombagiras.com/hijras.html', priority: '0.85', changefreq: 'weekly' },
        { loc: 'https://pombagiras.com/guardias/', priority: '0.80', changefreq: 'monthly' },
        { loc: 'https://pombagiras.com/lebaras/', priority: '0.80', changefreq: 'monthly' },
        { loc: 'https://pombagiras.com/vortex/', priority: '0.80', changefreq: 'monthly' },
        { loc: 'https://pombagiras.com/alexiamelusine/', priority: '0.80', changefreq: 'monthly' },
        { loc: 'https://pombagiras.com/mobile/', priority: '0.80', changefreq: 'monthly' },
        { loc: 'https://pombagiras.com/portal/', priority: '0.80', changefreq: 'monthly' },
        { loc: 'https://pombagiras.com/guardias/maria-padilha-nao-e-servico-de-entrega.html', priority: '0.75', changefreq: 'monthly' },
        { loc: 'https://pombagiras.com/guardias/pombagira-e-as-fronteiras-do-mundo.html', priority: '0.75', changefreq: 'monthly' },
        { loc: 'https://pombagiras.com/guardias/pombagira-entidade-que-o-brasil-tentou-transformar-em-pecado.html', priority: '0.75', changefreq: 'monthly' }
    ];

    // Adiciona as páginas geradas sob /guardias/
    Object.keys(pombagirasData).forEach(key => {
        const file = normalizeFileName(key) + '.html';
        urls.push({
            loc: `https://pombagiras.com/guardias/${file}`,
            priority: '0.70',
            changefreq: 'monthly'
        });
    });

    // Adiciona dinamicamente as páginas estáticas sob /portal/
    const portalDir = path.join(__dirname, 'portal');
    if (fs.existsSync(portalDir)) {
        const portalFiles = fs.readdirSync(portalDir);
        portalFiles.forEach(file => {
            if (path.extname(file).toLowerCase() === '.html' && file !== 'index.html' && file !== 'whatsapp.html') {
                urls.push({
                    loc: encodeURI(`https://pombagiras.com/portal/${file}`),
                    priority: '0.70',
                    changefreq: 'monthly'
                });
            }
        });
    }

    const currentDate = new Date().toISOString().split('T')[0];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
      xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
      xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
      xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
            http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
<!-- Gerado dinamicamente via generate_pages.js | Atualizado em: ${currentDate} -->
${urls.map(url => `
<url>
  <loc>${url.loc}</loc>
  <lastmod>${currentDate}</lastmod>
  <changefreq>${url.changefreq}</changefreq>
  <priority>${url.priority}</priority>
</url>`).join('')}

</urlset>
`;

    fs.writeFileSync(sitemapPath, xml, 'utf-8');
    console.log('Sitemap.xml atualizado dinamicamente com todas as 27 Guardiãs e subpáginas do Portal!');
}

updateSitemap();
