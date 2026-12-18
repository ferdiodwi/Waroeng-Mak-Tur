import type { LandingPayload } from "../lib/helpers";

export const contact = {
  phone: "0857-0808-9776",
  call: "tel:+6285708089776",
  address: "Jl. Pemandian Tasnan, Pasnan, Taman, Kec. Grujugan, Kabupaten Bondowoso, Jawa Timur 68261.",
  hours: "Setiap hari, 08.00–22.00 WIB",
  maps: "https://www.google.com/maps?cid=14871373049503954981",
  reviews: "https://www.google.com/maps/place/Waroeng+Mak+Tur/data=!4m8!3m7!1s0x2dd6c3709977e855:0xce61baff22003825!8m2!3d-7.9746435!4d113.7994752!9m1!1b1!16s%2Fg%2F11hznf2qwj",
};

export const navigation = [
  ["beranda", "Beranda"],
  ["menu", "Menu"],
  ["tentang", "Tentang Kami"],
  ["galeri", "Galeri"],
  ["lokasi", "Lokasi"],
];

export const photos = {
  hero: "Mie pedas diangkat dengan sumpit dari mangkuk ayam jago",
  mangkuk: "Semangkuk mie pedas di atas meja kayu",
  dapur: "Mie yang baru matang ditiriskan di dapur",
  mie: "Tekstur mie berbumbu dari dekat",
  sambal: "Cabai merah yang diulek di cobek batu",
};

export type PhotoName = keyof typeof photos;

type Dish = {
  name: string;
  category: string;
  image: PhotoName;
  description: string;
  price?: number;
  levels?: string;
};

// Use the confirmed food type until the printed menu is available.
export const menu: Dish[] = [
  {
    name: "Mie pedas",
    category: "Mie",
    image: "mie",
    description: "Pilih tingkat pedas sesuai selera. Nikmati di warung atau bungkus untuk dibawa pulang.",
  },
];

// These are customer preferences, not menu levels.
export const preferences = [
  ["Sedikit", "Saya mau mie yang sedikit pedas. Level mana yang cocok?"],
  ["Sedang", "Saya suka pedas sedang. Mak Tur sarankan level berapa?"],
  ["Pedas", "Saya suka yang pedas. Ada pilihan level apa saja?"],
];

export const faq = [
  ["Apa menu andalan Waroeng Mak Tur?", "Mie pedas dengan tingkat kepedasan yang bisa kamu pilih sendiri."],
  ["Apakah tersedia pilihan level pedas?", "Ya. Sampaikan seberapa pedas yang kamu suka saat memesan. Tanyakan pilihan level yang tersedia ke Mak Tur."],
  ["Berapa kisaran harga makanannya?", "Siapkan sekitar Rp25.000 per orang. Jumlahnya tergantung pesananmu. Hubungi warung untuk harga tiap menu."],
  ["Apakah bisa makan di tempat?", "Bisa. Kamu bisa langsung mampir dan makan di Waroeng Mak Tur."],
  ["Apakah menerima pesanan takeaway?", "Bisa. Saat memesan, bilang ke Mak Tur kalau pesananmu mau dibungkus."],
  ["Bagaimana cara memesan?", "Pesan langsung di warung atau telepon 0857-0808-9776 untuk menanyakan menu dan cara pemesanan."],
  ["Jam berapa Waroeng Mak Tur buka?", contact.hours + "."],
  ["Di mana lokasinya?", contact.address],
];

// Google reviews as reproduced at https://es.restaurantguru.com/Waroeng-mak-tur-Bondowoso
export const reviews = [
  { author: "Dewi Maufiroh", quote: "Rasa tetep enak.", scores: [5, 5, 5], service: "Bawa pulang" },
  { author: "Andika Firdaus", scores: [5, 5, 5], service: "Makan di tempat" },
  { author: "dobleZZ", scores: [5, 5, 4] },
];

export const site: LandingPayload = {
  name: "Waroeng Mak Tur",
  slug: "waroeng-mak-tur",
  category: "Restoran",
  description: "Mie pedas di Grujugan, Bondowoso",
  pages: [{
    title: "Waroeng Mak Tur",
    slug: "home",
    is_home: true,
    sections: [
      ["beranda", "Pedasnya bikin pengen balik."],
      ["andalan", "Kenali rasa andalan kami."],
      ["pedas", "Seberapa pedas pilihanmu?"],
      ["tentang", "Rasa lokal. Cerita yang nyata."],
      ["menu", "Cari favoritmu."],
      ["galeri", "Lebih dekat dengan Mak Tur."],
      ["ulasan", "Kata mereka tentang Mak Tur."],
      ["faq", "Sebelum kamu mampir."],
      ["lokasi", "Lagi ngidam mie pedas?"],
    ].map(([type, title], order) => ({ type, order, blocks: [{ title }] })),
  }],
};
