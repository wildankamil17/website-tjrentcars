export interface GoogleReviewItem {
  id: string;
  customerName: string;
  rating: number;
  relativeTime: string;
  review: string;
  source: "Google Maps";
}

export const GOOGLE_MAPS_PROFILE = {
  name: "TJ Rent Car",
  url: "https://maps.app.goo.gl/z2ZCKKCKM9ZP64tQ9",
  rating: "5,0",
  totalReviews: 23,
  address:
    "Jl. Muara No.24, RT.2/RW.3, Tj. Bar., Kec. Jagakarsa, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 13770",
};

/**
 * Real verbatim reviews from TJ Rent Car's official Google Maps profile.
 */
export const GOOGLE_MAPS_REVIEWS: GoogleReviewItem[] = [
  {
    id: "gmaps-gindo-nagari",
    customerName: "Gindo Nagari",
    rating: 5,
    relativeTime: "3 bulan lalu",
    review:
      "Senang sekali dan percaya bgd dengan rental mobil yg satu ini.. always great experiences with them.. ngga pernah mengecewakan.. sukses terus buat TJ Rent car nya🙏🏻",
    source: "Google Maps",
  },
  {
    id: "gmaps-nila-karmila",
    customerName: "Nila Karmila",
    rating: 5,
    relativeTime: "3 bulan lalu",
    review:
      "Rental terbaik dan amanah, pelayanannya good cepat satset. Mobik wangi , bersih dan terawat. Sukses terus untuk TJ Rent Car. Next pasti order lagi👍",
    source: "Google Maps",
  },
  {
    id: "gmaps-lutfiansyah-taufiki",
    customerName: "Lutfiansyah Taufiki",
    rating: 5,
    relativeTime: "3 bulan lalu",
    review:
      'Rental mobil termantap, mobil nya bagus - bagus", pelayanan nyaman, poko nya the best! 🙌🏻🫡',
    source: "Google Maps",
  },
  {
    id: "gmaps-rizqitha-berliana",
    customerName: "Rizqitha Berliana",
    rating: 5,
    relativeTime: "setahun lalu",
    review:
      "Selalu sewa mobil disini. Pelayanan ramah, mobil terawat, bersih, wangi dan gapernah ada kendala selama nyewa disini",
    source: "Google Maps",
  },
  {
    id: "gmaps-muhhamad-arfa",
    customerName: "Muhhamad Arfa",
    rating: 5,
    relativeTime: "3 bulan lalu",
    review:
      "Sewa Kendaraan Disini Pelayanan nya manteb banget, Recommended",
    source: "Google Maps",
  },
];
