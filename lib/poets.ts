export type Poem = {
  title: string;
  excerpt: string;
  tags: string[];
};

export type Poet = {
  slug: string;
  name: string;
  years: string;
  bio: string;
  image: string;
  poems: Poem[];
};

// NOTE: This is placeholder/demo content for building out the UI.
// Poem excerpts here are original short placeholder lines (not verbatim
// quotes from the poets' real published works) — once the Neon database
// is wired up, replace this file with real data pulled from the `poems`
// and `poets` tables via the DB schema already set up.

export const poets: Poet[] = [
  {
    slug: "navoiy",
    name: "Alisher Navoiy",
    years: "1441—1501",
    bio: "Ulug' o'zbek shoiri, mutafakkir va davlat arbobi. G'azal mulkining sultoni, turkiy adabiyotning eng yorqin yulduzi.",
    image:
      "https://ginnes.uz/sites/default/files/2023-12/Alisher%20Navoiy%20faktlar.jpg",
    poems: [
      {
        title: "Qaro ko'zum",
        excerpt:
          "Ishq ahli orasida bir nom qoldirgan g'azal, muhabbat va sadoqat haqida.",
        tags: ["G'azal", "Muhabbat"],
      },
      {
        title: "Farhod va Shirin",
        excerpt:
          "Xamsa asarining ikkinchi dostoni. Ishq, sadoqat va insoniylik madhi.",
        tags: ["Doston"],
      },
      {
        title: "Zohid senga huru...",
        excerpt:
          "Dunyoviy va ilohiy ishq orasidagi ziddiyatni tarannum etuvchi ruboiy.",
        tags: ["Ruboiy"],
      },
    ],
  },
  {
    slug: "zulfiya",
    name: "Zulfiya",
    years: "1915—1996",
    bio: "XX asr o'zbek adabiyotining yorqin vakili, nozik lirika va ona mehri mavzusidagi asarlari bilan mashhur.",
    image:
      "https://api.nsumt.uz/uploads/fff5cf12-dfdc-429a-b596-57a07380488b_Zulfiya.webp",
    poems: [
      {
        title: "Ona yurt",
        excerpt:
          "Vatanga bo'lgan mehr-muhabbat va sog'inch tuyg'ulari haqida lirik she'r.",
        tags: ["Vatan", "Lirika"],
      },
      {
        title: "Bahor kunlari",
        excerpt: "Tabiat uyg'onishi bilan inson qalbidagi umid tasviri.",
        tags: ["Tabiat"],
      },
      {
        title: "Onalar haqida",
        excerpt: "Ona mehri va sabr-toqat mavzusidagi teran misralar.",
        tags: ["Oila"],
      },
    ],
  },
  {
    slug: "vohidov",
    name: "Erkin Vohidov",
    years: "1936—2016",
    bio: "O'zbekiston xalq shoiri, vatanparvarlik va falsafiy mushohada mavzusidagi asarlari bilan tanilgan.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6cyjHbx4hyjYjXWbxKYHRCFUWA2mU-P2CZbJQxmRC-_DHMJ9JfcX8zFuU&s=10",
    poems: [
      {
        title: "O'zbegim",
        excerpt:
          "Vatan va millatga bo'lgan cheksiz sadoqatni ifodalovchi qasida.",
        tags: ["Vatan", "Qasida"],
      },
      {
        title: "Yoshlik",
        excerpt: "O'tkinchi yoshlik va umr haqidagi falsafiy mushohada.",
        tags: ["Falsafa"],
      },
      {
        title: "Muhabbat kuylari",
        excerpt: "Sof insoniy tuyg'ular haqida yozilgan lirik to'plam.",
        tags: ["Lirika"],
      },
    ],
  },
  {
    slug: "oripov",
    name: "Abdulla Oripov",
    years: "1941—2016",
    bio: "O'zbekiston Qahramoni, xalq shoiri, chuqur falsafiy lirika va vatanparvarlik mavzusidagi asarlari muallifi.",
    image:
      "https://www.ziyouz.uz/wp-content/uploads/2016/11/abdulla_oripov12.jpg",
    poems: [
      {
        title: "O'zbekiston",
        excerpt: "Mustaqillik va vatan g'ururi haqidagi mashhur qasida.",
        tags: ["Vatan", "XX Asr"],
      },
      {
        title: "Onajon",
        excerpt: "Ona mehriga bag'ishlangan samimiy lirik she'r.",
        tags: ["Oila"],
      },
      {
        title: "Hayot haqida o'y",
        excerpt: "Inson umri va uning ma'nosi haqida falsafiy mulohaza.",
        tags: ["Falsafa"],
      },
    ],
  },
  {
    slug: "mashrab",
    name: "Mashrab",
    years: "1657—1711",
    bio: "Mumtoz o'zbek adabiyotining betakror qalandar shoiri, tasavvufiy g'oyalar targ'ibotchisi.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKp1w3gBKV-w9BTTQg0k5vNuXq0DovFdBvNU4ZcfJ5DvAgBUofbnaFAEmL&s=10",
    poems: [
      {
        title: "Devona bo'ldim",
        excerpt: "Tasavvufiy ishq va ilohiy haqiqatni izlash haqidagi g'azal.",
        tags: ["G'azal", "Tasavvuf"],
      },
      {
        title: "Qalandar yo'li",
        excerpt:
          "Dunyoviy mol-dunyodan voz kechish falsafasi tarannum etilgan.",
        tags: ["Falsafa"],
      },
      {
        title: "Yor vasli",
        excerpt: "Ilohiy visol orzusi bilan yo'g'rilgan mumtoz misralar.",
        tags: ["Muhabbat"],
      },
    ],
  },
  {
    slug: "bobur",
    name: "Zahiriddin Muhammad Bobur",
    years: "1483—1530",
    bio: "Shoir, davlat arbobi va Boburnoma muallifi. Sodda va samimiy uslubi bilan ajralib turadi.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/c/c8/Zahiriddin_Muhammad_Bobur.jpg",
    poems: [
      {
        title: "G'urbat qo'shig'i",
        excerpt: "Vatandan yiroqda yurgan musofirning sog'inch tuyg'ulari.",
        tags: ["Sog'inch"],
      },
      {
        title: "Bobur ruboiylari",
        excerpt: "Hayot va taqdir haqidagi qisqa, teran mushohadalar.",
        tags: ["Ruboiy"],
      },
      {
        title: "Andijon xotirasi",
        excerpt: "Tug'ilgan yurtga bo'lgan mehr va sog'inch ifodasi.",
        tags: ["Vatan"],
      },
    ],
  },
];

export function getPoetBySlug(slug: string) {
  return poets.find((p) => p.slug === slug);
}
