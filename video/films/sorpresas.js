/** Un video corto sobre una sola función: las sorpresas. */
export default {
  scenes: [
    {
      type: "chat",
      length: 4,
      background: "violeta.soft",
      ink: "ink",
      title: "Le armamos una sorpresa a Ana",
      person: "ana",
      badge: "En 5 días",
      messages: [
        { at: 1, from: "caro", text: "¿Un taller de cerámica?" },
        { at: 1.5, from: "beto", text: "Le va a encantar" },
        { at: 2, from: "dani", text: "¿Y si lo ve en su lista?" },
        { at: 3, from: "caro", text: "Las sorpresas no las ve" },
      ],
      music: [
        {
          style: "epic",
          force: 0.72,
          chords: ["Dm", "Bb"],
          rest: 0.5,
          swell: 1,
        },
      ],
    },
    {
      type: "phone",
      length: 4,
      background: "violeta.paper",
      ink: "white",
      title: "La agregamos a su lista sin que la vea",
      clip: { flow: "sorpresa", from: 0, speed: 1 },
      camera: [
        { at: 0.6, zoom: 1, y: 0 },
        { at: 1.1, zoom: 1.2, y: 90 },
        { at: 1.7, zoom: 1.2, y: 90 },
        { at: 2.2, zoom: 1.2, y: 380 },
      ],
      music: [
        {
          style: "epic",
          chords: ["Dm", "Bb"],
          melody: [
            [0, 69, 0.9],
            [1, 74, 0.45],
            [1.5, 76, 0.45],
            [2, 77, 1.4],
            [3.5, 76, 0.45],
          ],
        },
      ],
    },
    {
      type: "birthday",
      length: 3,
      background: "ink",
      ink: "white",
      title: "Y nunca se enteró",
      theme: "violeta",
      gift: "amphora",
      people: ["ana", "beto", "caro", "dani"],
      music: [
        { style: "musicbox", length: 1, chords: ["D"], swell: 0.7 },
        {
          style: "epic",
          chords: ["D", "G"],
          melody: [
            [0, 81, 0.7],
            [0.75, 78, 0.24],
            [1, 83, 0.9],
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
