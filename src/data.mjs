// İçeriğin tamamı burada. Değiştirdikten sonra: npm run build
export const site = { url: 'https://ugokmen750-png.github.io/cemre-gokmen/' }; // alan adı değişirse burayı güncelle: canonical, og:image ve 404 bunu kullanır
export const instagram = 'https://www.instagram.com/cemregokmenn/';
export const kulup = { instagram: 'https://www.instagram.com/vegasporkulubu/', tel: '0544 418 22 12', telHref: '+905444182212' };

export const sezonlar = ['13/14','14/15','15/16','16/17','17/18','18/19','19/20','20/21','21/22','22/23','23/24','24/25','25/26','26/27'];
// b: ilk sezon, s: son sezon (sezonlar dizisindeki ad)
export const antrenorluk = [
  { yer: 'Ufuk Üniversitesi Üç Pas U16', rol: 'Yardımcı antrenör', b: '19/20', s: '21/22' },
  { yer: 'TED Ankara Kolejliler U16', rol: 'Yardımcı antrenör', b: '20/21', s: '22/23' },
  { yer: 'Eczacıbaşı Ankara', rol: 'Başantrenör', b: '21/22', s: '22/23' },
  { yer: 'Vega Atletik U18', rol: 'Başantrenör', b: '23/24', s: '26/27', surer: true },
  { yer: 'Vega Atletik Midi U15', rol: 'Başantrenör', b: '24/25', s: '26/27', surer: true },
];
export const oyunculuk = [
  { yer: 'Vega Atletik', rol: 'Orta oyuncu', b: '26/27', s: '26/27', surer: true },
  { yer: 'Vega Atletik', rol: 'Pasör çaprazı', b: '24/25', s: '25/26' },
  { yer: 'Çankırı Yurdum Gençlik', rol: 'Orta oyuncu', b: '21/22', s: '21/22' },
  { yer: 'Çankırı Gençlik ve Spor U18', rol: 'Orta oyuncu', b: '13/14', s: '15/16' },
];

// v: Vega'nın aldığı set, r: rakibin aldığı set. Oynanmamış maçta v ve r yazma.
export const macTarihi = '23 Aralık 2026';
export const maclar = [
  { t: '2026-09-30T19:00', rakip: 'Gölbaşı İncek', ev: true, v: 0, r: 3 },
  { t: '2026-10-04T19:00', rakip: 'Çayyolu Sportsa', ev: false, v: 3, r: 2 },
  { t: '2026-10-11T19:00', rakip: 'Eryaman Gelişim', ev: true, v: 0, r: 3 },
  { t: '2026-10-18T13:00', rakip: 'MKE Ankaragücü', ev: false, v: 0, r: 3 },
  { t: '2026-10-25T11:00', rakip: 'Mısıroğlu Beytepespor', ev: true, v: 1, r: 3 },
  { t: '2026-11-01T11:00', rakip: 'Ankara Barosu', ev: false, v: 3, r: 1 },
  { t: '2026-11-08T13:00', rakip: 'Ankara DSİ', ev: false, v: 0, r: 3 },
  { t: '2026-11-10T19:00', rakip: 'PTT Spor II', ev: true, v: 1, r: 3 },
  { t: '2026-11-14T16:00', rakip: 'TVF Spor Lisesi', ev: false, v: 0, r: 3 },
  { t: '2026-11-29T11:00', rakip: 'Gölbaşı İncek', ev: false, v: 0, r: 3 },
  { t: '2026-12-06T13:00', rakip: 'Çayyolu Sportsa', ev: true, v: 3, r: 0 },
  { t: '2026-12-19T19:00', rakip: 'Eryaman Gelişim', ev: false, v: 0, r: 3 },
  { t: '2026-12-27T19:00', rakip: 'MKE Ankaragücü', ev: true },
  { t: '2027-01-02T16:00', rakip: 'Mısıroğlu Beytepespor', ev: false },
  { t: '2027-01-10T19:00', rakip: 'Ankara Barosu', ev: true },
  { t: '2027-01-24T19:00', rakip: 'Ankara DSİ', ev: true },
  { t: '2027-01-30T11:00', rakip: 'PTT Spor II', ev: false },
];

export const galeri = [
  { g: 'bekleyis', alt: 'Cemre Gökmen sarı 21 numaralı Vega formasıyla, elleri belinde maçı izliyor' },
  { g: 'servis', alt: 'Cemre Gökmen file önünde sağ eliyle topa vuruyor' },
  { g: 'sevinc', alt: 'Cemre Gökmen kazanılan sayıya bağırarak seviniyor' },
  { g: 'gulus', alt: 'Cemre Gökmen siyah Vega formasıyla file kenarında gülümsüyor' },
  { g: 'sirt', alt: 'Beyaz formanın sırtında Cemre adı ve 21 numara' },
  { g: 'kenar', alt: 'Cemre Gökmen molada, su şişesi elinde sahayı izliyor' },
];

// Kariyer rallisi (kaynak: özgeçmişi): a = antrenör tarafı, o = oyuncu tarafı
export const ralli = [
  { y: 2012, k: 'o', yer: 'Konya Meram Belediyespor', rol: 'Spora taekwondoyla girdi, voleybola burada geçti' },
  { y: 2013, k: 'o', yer: 'Çankırı Gençlik ve Spor', rol: '2015’e kadar' },
  { y: 2015, k: 'o', yer: 'Çorum Beden Eğitimi Öğretmenleri Derneği', rol: '2018’e kadar' },
  { y: 2019, k: 'a', yer: 'Üçpas', rol: 'Voleybol okulu ve altyapıda yardımcı antrenör, 2022’ye kadar' },
  { y: 2020, k: 'o', yer: 'Üçpas', rol: 'Bölgesel Lig, bir sezon' },
  { y: 2021, k: 'a', yer: 'TED Ankara Kolejliler', rol: 'Voleybol okulu antrenörü, bir sezon' },
  { y: 2021, k: 'a', yer: 'Hacettepe Üniversitesi erkek takımı', rol: 'Ünilig’de iki yıl yardımcı antrenör, sonra 2025’e kadar başantrenör' },
  { y: 2022, k: 'o', yer: 'Çankırı Yurdum', rol: 'Bölgesel Lig, bir sezon' },
  { y: 2022, k: 'a', yer: 'Eczacıbaşı Ankara', rol: 'Voleybol okulu ve altyapıda yardımcı antrenör' },
  { y: 2022, k: 'a', yer: 'Muradiye Okulları İncek', rol: 'Voleybol kursu öğretmeni, 2024’e kadar' },
  { y: 2023, k: 'a', yer: 'Vega Atletik', rol: 'Koordinatör ve altyapı başantrenörü, hâlâ görevde' },
  { y: 2023, k: 'a', yer: 'Charles de Gaulle Fransız Lisesi', rol: 'Okul dışı voleybol öğretmeni, bir yıl' },
  { y: 2024, k: 'o', yer: 'Vega Atletik', rol: 'Bölgesel Lig, iki sezon' },
  { y: 2025, k: 'a', yer: 'Büyük Kolej', rol: 'Yaz okulunda beden eğitimi öğretmeni' },
  { y: 2026, k: 'o', yer: 'Vega Atletik', rol: '2. Lig, bu sezon' },
];
export const belgeler = [
  { ad: 'FIVB Antrenörlük Kursu, 1. seviye', yer: 'Bakü, Temmuz 2023' },
  { ad: 'TVF 1. Kademe Yardımcı Antrenör', yer: 'İstanbul, Aralık 2023' },
  { ad: 'TVF 2. Kademe Temel Antrenör', yer: 'Ankara, Haziran 2026' },
];
