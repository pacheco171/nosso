/* =========================================================================
   EDITE SÓ ESTE ARQUIVO.
   Depois abra o index.html no navegador (ou publique na internet).
   ========================================================================= */

window.DADOS = {
  // ── Nomes ──────────────────────────────────────────────────────────────
  ele: "Enzzo",
  ela: "Duda",

  // ── Data em que vocês começaram (AAAA-MM-DD) ───────────────────────────
  // O contador conta a partir daqui.
  inicio: "2026-09-04",

  // ── Texto pequeno embaixo do contador ──────────────────────────────────
  legendaContador: "desde o dia que a gente assumiu",

  // ── Capa ───────────────────────────────────────────────────────────────
  // Se existir fotos/capa.jpg ela vira o fundo da capa.
  // Senão, a primeira foto da galeria é usada.
  legendaCapa: "a gente, do jeito que eu mais gosto",

  // ── Seção só dela ──────────────────────────────────────────────────────
  tituloEla: "Só você",
  fraseEla:
    "Tem foto sua que eu não consigo olhar sem rir: língua pra fora, cara de brava pro espelho, máscara de skincare no rosto. E tem as que eu não consigo olhar sem parar um pouco — você na rua de noite, virando pra trás com aquele sorriso. É engraçada, é linda, e ainda cozinha como se tivesse visita em casa todo dia. Eu tenho tudo isso junto, todos os dias.",
  // As fotos dessa seção ficam em: fotos/dela/
  legendaEla: "Flávia — meu bem, meu amor.",

  // ── Momentos: cada foto com a história dela logo embaixo ───────────────
  // "fotos" são os números dos arquivos da pasta fotos/ (1 = fotos/1.jpg).
  // Cada momento aceita de 1 a 4 fotos + data, título e texto; o texto
  // aparece junto das fotos, nunca numa seção separada no fim do site.
  tituloMomentos: "Nossas fotos",
  notaGaleria: "Cada momento com a história dele logo embaixo. Toque em qualquer foto para ver de pertinho.",
  momentos: [
    {
      data: "2026-08-16",
      titulo: "O segundo encontro",
      texto: "A primeira foto da gente saiu no carro, no fim do nosso segundo encontro. Foi ali que começou.",
      fotos: [1]
    },
    {
      data: "2026-09-04",
      titulo: "O dia que a gente assumiu",
      texto: "A data que virou nossa. A foto no espelho do corredor é daquela mesma noite.",
      fotos: [3]
    },
    {
      data: "2026-09-13",
      titulo: "O corredor do espelho",
      texto: "Uma foto, dez, vinte. Nenhuma mostra o quanto eu estava feliz naquele dia.",
      fotos: [4, 5]
    },
    {
      data: "2026-10-03",
      titulo: "A luz vermelha",
      texto: "Ninguém combinou nada, mas a luz fez o trabalho e a foto saiu com cara de filme.",
      fotos: [16]
    },
    {
      data: "2026-10-29",
      titulo: "O buquê",
      texto: "Eu daria flores toda semana se pudesse. Não é pelo buquê: é pelo seu sorriso quando você abre o papel — por esse sorriso eu compraria todos os dias.",
      fotos: [7, 8, 9]
    },
    {
      data: "2026-11-14",
      titulo: "A máscara azul",
      texto: "Máscara de skincare no rosto dos dois, rindo de nada. Isso é mais a gente do que qualquer jantar chique.",
      fotos: [10]
    },
    {
      data: "2026-11-25",
      titulo: "A noite das estrelas",
      texto: "Rua vazia, os arcos de luz acesos e você rindo pra mim. Na segunda foto a gente já não estava mais rindo. Foi ali que eu entendi que ia querer guardar tudo.",
      fotos: [15, 17]
    },
    {
      titulo: "De costas",
      texto: "No mesmo lugar da noite das estrelas: você indo na frente, de costas, e eu atrás com o celular na mão. Metade das fotos que eu tenho de você é assim.",
      fotos: [18, 19]
    },
    {
      titulo: "O balanço",
      texto: "Você no balanço, de noite, rindo como se a praça fosse nossa. Gravei sem pensar e virou uma das minhas coisas preferidas.",
      videos: [1]
    },
    {
      titulo: "A cozinha é sua",
      texto: "Você capricha até quando diz que é só uma coisinha: brigadeiro na panela, prato bonito no meio da semana, mesa posta sem motivo. Eu chego pra provar e saio de lá apaixonado de novo.",
      fotos: [11, 12, 13, 14]
    },
    {
      titulo: "Ela sendo ela",
      texto: "Isso é você sendo você: cabelo pra todo lado e essa mania de pôr a mão na frente da câmera e rir. Fotos eu guardo — vídeo é melhor ainda, porque dá pra ver você se mexendo e rindo.",
      videos: [2]
    },
    {
      titulo: "Você se mexendo",
      texto: "Numa foto você fica parada. Aqui não: você mexendo no cabelo, me olhando no meio da praça, rindo de nada. É essa parte que eu queria ter conseguido guardar.",
      videos: [3, 4],
      coluna: true
    },
    {
      titulo: "Os dias bobos",
      texto: "As fotos que não têm data e os dias que não têm motivo. Essas caras são as que eu mais gosto.",
      fotos: [2, 6]
    }
  ],

  // ── Pedido de desculpa (aparece sozinho, antes da carta) ───────────────
  pedido: {
    titulo: "Eu errei, e eu sei",
    texto: "Eu já errei com você e não vou ficar fingindo que não errei. E tem coisa que eu erro mais de uma vez, eu sei, nem precisa falar — e nunca é por mal, nunca é por eu não me importar. É que eu sou devagar pra aprender algumas coisas. Mas uma coisa eu quero que você saiba: eu dou o meu melhor, sempre, todo dia. Eu tô tentando virar o par que você merece, porque o futuro lindo que eu quero é um só: do teu lado.",
    assinatura: "desculpa, meu bem"
  },

  // ── Carta ──────────────────────────────────────────────────────────────
  tituloCarta: "Uma carta para você",
  carta:
    "Meu bem,\n\nNão sou bom de escrever, então vou ser só honesto: você chegou e bagunçou o meu jeito de contar os dias. Agora eu conto em foto — a do carro, no fim do nosso segundo encontro; a do espelho do corredor, no dia 4 de setembro, quando a gente virou a gente; as caretas que você faz só pra me ver rindo; os buquês que viraram sorriso; a comida que você faz de capricho, brigadeiro na panela, prato bonito no meio da semana; a noite das estrelas, quando eu olhei pra você e entendi que já era.\n\nObrigado por me deixar ser bobo com você, por dividir a máscara de skincare e a risada no espelho, por cozinhar como quem está fazendo um favor pro mundo — e fazer —, por rir das minhas piadas ruins e por ficar nos dias em que eu não sou nem engraçado nem fácil.\n\nEsse site é uma desculpa pra você abrir de vez em quando e lembrar: eu continuo aqui, escolhendo você. E que, quando eu puder, eu compro flor toda semana — só pra ver você sorrindo daquele jeito. Meu amor, do mesmo jeito de sempre — só mais.",
  assinatura: "Com todo o meu amor,",

  // ── Frase do fim (bem no final do site) ────────────────────────────────
  fraseFinal: "eu te amo com a alma",

  // ── Música: os discos que ela escolhe ──────────────────────────────────
  // Cada disco é uma faixa do Spotify. O "spotify" é o código do link:
  //   open.spotify.com/track/ 2nMeu6UenVvwUktBCpLMK9  → só essa parte final.
  // "cor" é a cor do selo do disco e "rotulo" o nome escrito nele.
  tituloMusicaSec: "Escolhe a nossa música",
  notaMusica: "São as duas que eu sei que você ama. Toca num disco e ele já começa a tocar — aí é só ir descendo a página ouvindo.",
  musicas: [
    {
      titulo: "Young and Beautiful",
      artista: "Lana Del Rey",
      rotulo: "Lana",
      spotify: "2nMeu6UenVvwUktBCpLMK9",
      capa: "musicas/1.jpg",
      cor: "#7C2434"
    },
    {
      titulo: "Legendary Lovers",
      artista: "Katy Perry",
      rotulo: "Katy",
      spotify: "0pOZYYEJawmTAPtkzYKSa2",
      capa: "musicas/2.jpg",
      cor: "#5E3559"
    }
  ],

  // Opcional: se você quiser um mp3 tocando no botão flutuante também,
  // jogue o arquivo na pasta e escreva o nome aqui (ex: "musica.mp3").
  musica: "",
  tituloMusica: "nossa música",

  // ── Rodapé ─────────────────────────────────────────────────────────────
  rodape: "feito à mão, pensando em você"
};
