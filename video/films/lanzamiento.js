/** El video de lanzamiento. Los títulos se leen de corrido, como un relato. */
export default {
  scenes: [
    {
      type: "chat",
      length: 5,
      background: "frambuesa.soft",
      ink: "ink",
      title: "Se viene el cumple de Ana y nadie sabe qué regalarle",
      person: "ana",
      badge: "En 5 días",
      messages: [
        { at: 1, from: "beto", text: "¿Qué le regalamos a Ana?" },
        { at: 2, from: "caro", text: "Ni idea" },
        { at: 3, from: "dani", text: "¿Alguien sabe el talle?" },
        { at: 4, from: "beto", text: "¿Y si le damos medias?" },
      ],
      music: [
        {
          style: "epic",
          force: 0.7,
          chords: ["Dm", "Dm", "Bb", "Bb", "A"],
          rest: 0.5,
          swell: 1,
        },
      ],
    },
    {
      type: "logo",
      length: 2,
      tagline: "Listas de regalos entre amigos",
      music: [
        {
          style: "epic",
          chords: ["Dm"],
          melody: [
            [0, 69, 0.9],
            [1, 74, 0.45],
            [1.5, 76, 0.45],
          ],
        },
      ],
    },
    {
      type: "phone",
      length: 4,
      background: "frambuesa.soft",
      ink: "ink",
      title: "Por suerte Ana armó su lista en Regaloteca",
      clip: { flow: "agregar", from: 0.15, speed: 1.12 },
      camera: [
        { at: 0.75, zoom: 1, y: 0 },
        { at: 1.25, zoom: 1.3, y: 90 },
        { at: 2.35, zoom: 1.3, y: 90 },
        { at: 2.9, zoom: 1.12, y: 330 },
      ],
      music: [
        {
          style: "epic",
          force: 0.88,
          chords: ["Bb", "F"],
          melody: [
            [0, 77, 1.4],
            [1.5, 76, 0.45],
            [2, 72, 0.9],
            [3, 74, 0.45],
            [3.5, 76, 0.45],
          ],
        },
      ],
    },
    {
      type: "phone",
      length: 3,
      background: "verde.paper",
      ink: "white",
      title: "Y ahí estaban todas las respuestas",
      clip: { flow: "sobre", from: 0, speed: 0.9 },
      camera: [
        { at: 0.8, zoom: 1, y: 0 },
        { at: 1.5, zoom: 1.2, y: 130 },
      ],
      music: [
        {
          style: "epic",
          force: 0.9,
          chords: ["Dm", "C", "Bb"],
          melody: [
            [0, 77, 0.9],
            [1, 76, 0.9],
            [2, 74, 0.9],
          ],
        },
      ],
    },
    {
      type: "phone",
      length: 4,
      background: "azul.paper",
      ink: "white",
      title: "Beto vio la cámara y avisó que la regala él",
      clip: { flow: "regalar", from: 0.1, speed: 1.1 },
      camera: [
        { at: 1.05, zoom: 1, y: 0 },
        { at: 1.5, zoom: 1.12, y: 470 },
        { at: 2.5, zoom: 1.12, y: 470 },
        { at: 3, zoom: 1.12, y: 330 },
      ],
      music: [
        {
          style: "epic",
          force: 0.94,
          chords: ["Dm", "Bb"],
          melody: [
            [0, 77, 0.9],
            [1, 76, 0.45],
            [1.5, 74, 0.45],
            [2, 74, 0.9],
            [3, 77, 0.45],
            [3.5, 79, 0.45],
          ],
        },
      ],
    },
    {
      type: "phones",
      length: 3,
      background: "frambuesa.ribbon",
      ink: "ink",
      title: "Ana ve que se la regalan pero no sabe quién",
      clips: [
        {
          flow: "secreto",
          person: "ana",
          label: "Ana",
          says: "Te lo regalan",
          theme: "frambuesa",
        },
        {
          flow: "regalar",
          person: "beto",
          label: "Beto",
          says: "Lo regalás vos",
          theme: "azul",
        },
      ],
      music: [{ style: "epic", force: 0.77, chords: ["Gm", "Gm", "A"] }],
    },
    {
      type: "phone",
      length: 3,
      background: "violeta.paper",
      ink: "white",
      title: "Y entre todos le armaron una sorpresa",
      clip: { flow: "sorpresa", from: 0, speed: 1.2 },
      camera: [
        { at: 0.4, zoom: 1, y: 0 },
        { at: 0.8, zoom: 1.2, y: 90 },
        { at: 1.4, zoom: 1.2, y: 90 },
        { at: 1.9, zoom: 1.2, y: 380 },
      ],
      music: [
        {
          style: "epic",
          force: 0.97,
          chords: ["Bb", "C", "A"],
          swell: 0.75,
          melody: [
            [0, 77, 0.9],
            [1, 79, 0.9],
            [2, 81, 0.95],
          ],
        },
      ],
    },
    {
      type: "birthday",
      length: 3,
      background: "ink",
      ink: "white",
      title: "Y este año nadie le regaló medias",
      theme: "frambuesa",
      gift: "camera",
      people: ["ana", "beto", "caro", "dani"],
      music: [
        { style: "musicbox", length: 1, chords: ["D"], swell: 0.7 },
        {
          style: "epic",
          chords: ["D", "G"],
          melody: [
            [0, 81, 0.7],
            [0.75, 78, 0.24],
            [1, 83, 0.7],
            [1.75, 81, 0.24],
          ],
        },
      ],
    },
    {
      type: "logo",
      length: 3,
      title: "Creá tu lista y compartila con tus amigos",
      music: [{ style: "finale", chords: ["D"] }],
    },
  ],
};
