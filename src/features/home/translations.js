import React from 'react';

const EN_TRANSLATIONS = {
  'Beranda': 'Home',
  'Destinasi': 'Destinations',
  'Destinasi Unggulan': 'Featured Destinations',
  'Tentang Lampung': 'About Lampung',
  'Pengalaman': 'Experiences',
  'Pengalaman Wisata': 'Travel Experiences',
  'Galeri': 'Gallery',
  'Galeri Visual': 'Photo Gallery',
  'Kontak': 'Contact',
  'Kontak & Akses': 'Contact & Access',
  'Rencana': 'My Plan',
  'Rencana Perjalanan': 'Travel Plan',
  'Lihat Rencana Wisata Anda': 'View your travel plan',
  'Jelajahi Wisata': 'Explore Lampung',
  'Jelajahi Wisata Sekarang': 'Explore Lampung',
  'Sang Bumi Ruwa Jurai • Indonesia': 'Sang Bumi Ruwa Jurai • Indonesia',
  'Keindahan Kepulauan Tropis Lampung': 'The beauty of Lampung’s tropical islands',
  'Pesona Alam dan Budaya Lampung': 'Lampung’s natural and cultural beauty',
  'Pulau Pahawang': 'Pahawang Island',
  'Pantai Gigi Hiu': 'Gigi Hiu Beach',
  'Teluk Kiluan': 'Kiluan Bay',
  'Dari kejernihan terumbu karang Pulau Pahawang, ombak kelas dunia di Tanjung Setia, legenda vulkanik Gunung Anak Krakatau, hingga keagungan warisan budaya Siger dan Kain Tapis di gerbang selatan Sumatera.':
    'From the clear coral reefs of Pahawang Island and world-class waves at Tanjung Setia to the volcanic legend of Anak Krakatau and the rich Siger and Tapis heritage at Sumatra’s southern gateway.',
  'Jelajahi Destinasi': 'Explore Destinations',
  'Rencanakan Perjalanan (': 'Plan a Trip (',
  'Garis Pantai 1.105 Km': '1,105 km of coastline',
  'Puluhan pulau tropis, teluk lumba-lumba, dan titik selancar internasional.':
    'Tropical islands, dolphin bays, and internationally known surf breaks.',
  '2 Taman Nasional Dunia': 'Two world-renowned national parks',
  'Konservasi Gajah Way Kambas & Hutan Hujan Bukit Barisan Selatan.':
    'Way Kambas elephant conservation and the Bukit Barisan Selatan rainforest.',
  'Warisan Siger & Tapis': 'Siger & Tapis heritage',
  'Kehangatan filosofi Piil Pesenggiri dan cita rasa Kopi Robusta terbaik.':
    'The welcoming spirit of Piil Pesenggiri and the rich taste of Lampung Robusta coffee.',
  'Gulir ke Destinasi': 'Scroll to destinations',
  'Gulir Eksplorasi': 'Scroll to explore',
  'Destinasi Pilihan': 'Selected destinations',
  'Pesona Ikonik di Penjuru Lampung': 'Iconic places across Lampung',
  'Temukan keajaiban alam pesisir, pulau eksotis, gunung berapi legendaris, hingga suaka konservasi satwa langka.':
    'Discover coastal wonders, outlying islands, a legendary volcano, and wildlife sanctuaries.',
  'Cari destinasi atau kabupaten...': 'Search destinations or regencies...',
  'Hapus pencarian': 'Clear search',
  'Semua': 'All',
  'Pantai & Pulau': 'Beaches & Islands',
  'Alam & Petualangan': 'Nature & Adventure',
  'Satwa & Konservasi': 'Wildlife & Conservation',
  'Destinasi tidak ditemukan': 'No destinations found',
  'Coba gunakan kata kunci lain atau atur ulang filter kategori.':
    'Try another search term or reset the category filter.',
  'Tampilkan Semua Destinasi': 'Show all destinations',
  'Hapus dari Rencana Wisata': 'Remove from travel plan',
  'Simpan ke Rencana Wisata': 'Save to travel plan',
  'Lihat Detail': 'View details',
  'Mengenal Provinsi Lampung': 'Discover Lampung Province',
  'Gerbang Selatan Sumatera dengan Kekayaan Alam & Budaya Agung':
    'Sumatra’s southern gateway, rich in nature and culture',
  'Berada di ujung selatan Pulau Sumatera dan berbatasan langsung dengan Selat Sunda, Samudra Hindia, serta Laut Jawa, Lampung memiliki bentang alam yang lengkap, mulai dari gugusan pulau tropis, pegunungan Bukit Barisan, hingga hutan hujan konservasi berkelas dunia.':
    'At Sumatra’s southern tip, bordered by the Sunda Strait, Indian Ocean, and Java Sea, Lampung’s landscapes range from tropical islands and the Bukit Barisan mountains to protected rainforests.',
  'Alam & Geografi': 'Nature & Geography',
  'Budaya & Kain Tapis': 'Culture & Tapis Cloth',
  'Kuliner & Kopi Khas': 'Food & Local Coffee',
  'Pertemuan Tiga Perairan & Pegunungan Vulkanik':
    'Where three waters meet volcanic mountains',
  'Lampung dikelilingi Teluk Lampung, Teluk Semangka, dan Samudra Hindia. Keunikan geografis ini menciptakan kontras lanskap luar biasa: laut tenang berterumbu karang di pesisir timur-selatan serta ombak besar dan tebing dramatis di pesisir barat (Krui).':
    'Lampung is bordered by Lampung Bay, Semangka Bay, and the Indian Ocean. Calm coral-fringed waters shape its eastern and southern coasts, while the west around Krui has powerful surf and dramatic cliffs.',
  'Kabupaten & Kota': 'Regencies & cities',
  'Pulau Kecil & Besar': 'Small and large islands',
  '45 Menit': '45 minutes',
  'Penerbangan dari Jakarta': 'Flight from Jakarta',
  'Mahkota Siger & Sulam Benang Emas Kain Tapis':
    'The Siger crown and gold-thread Tapis embroidery',
  'Masyarakat adat Lampung terdiri dari dua kelompok besar: Lampung Pepadun dan Lampung Sai Batin. Identitas visual tertingginya tercermin pada Mahkota Siger berlapis emas dan Kain Tapis, kain tenun tradisional bersulam benang emas yang melambangkan kemuliaan, kesabaran, dan keluhuran budi pekerti.':
    'Lampung’s Indigenous communities include the Pepadun and Sai Batin. Their heritage is reflected in the gold Siger crown and Tapis, a traditional woven cloth embroidered with gold thread to symbolize dignity, patience, and good character.',
  'Falsafah hidup masyarakat Lampung yang menjunjung tinggi kehormatan, keterbukaan terhadap tamu (Nengah Nyappur), dan gotong royong.':
    'The Lampung philosophy of honoring dignity, welcoming guests through Nengah Nyappur, and working together.',
  'Tari Sigeh Penguten (Tari Penyambutan)':
    'Sigeh Penguten welcome dance',
  'Festival Krakatau & Budaya Sekura': 'Krakatau Festival & Sekura tradition',
  'Rumah Adat Nuwo Sesat': 'Nuwo Sesat traditional house',
  'Sentra Tenun Tapis Negeri Katon': 'Negeri Katon Tapis weaving center',
  'Tradisi Nyeruit & Aroma Kopi Robusta Lampung':
    'Nyeruit tradition & Lampung Robusta coffee',
  'Wisata ke Lampung belum lengkap tanpa menikmati tradisi':
    'A trip to Lampung is not complete without experiencing the tradition of',
  'Nyeruit': 'Nyeruit',
  'Seruit & Pindang Baung': 'Seruit & Baung fish pindang',
  'Hidangan ikan segar kaya rempah nusantara.':
    'Fresh fish prepared with aromatic Indonesian spices.',
  'Kopi Robusta Liwa': 'Liwa Robusta coffee',
  'Cita rasa cokelat pekat dari lereng Bukit Barisan.':
    'Deep chocolate notes from the slopes of the Bukit Barisan.',
  'Keripik Pisang & Engkak': 'Banana chips & Engkak cake',
  'Oleh-oleh ikonik khas Bandar Lampung.':
    'Beloved local treats from Bandar Lampung.',
  'Kurasi Pengalaman': 'Experiences',
  'Ragam Petualangan di Lampung': 'Ways to experience Lampung',
  'Pilih gaya perjalanan Anda, mulai dari ketenangan bahari, ekspedisi vulkanik, konservasi satwa, hingga eksplorasi budaya dan kuliner.':
    'Choose your kind of trip, from coastal escapes and volcanic expeditions to wildlife conservation, culture, and local cuisine.',
  'Wisata Pantai & Pulau': 'Beaches & Islands',
  'Island Hopping & Terumbu Karang': 'Island hopping & coral reefs',
  'Jelajahi puluhan pulau eksotis di Teluk Lampung, menyelami taman laut jernih di Pahawang, hingga menyapa lumba-lumba liar di Teluk Kiluan.':
    'Visit the islands of Lampung Bay, explore Pahawang’s clear reefs, and spot wild dolphins in Kiluan Bay.',
  'Wisata Alam & Konservasi': 'Nature & Conservation',
  'Hutan Hujan & Satwa Endemik': 'Rainforests & native wildlife',
  'Menyusuri keasrian Taman Nasional Way Kambas, merasakan sejuknya Air Terjun Way Lalaan, dan mengagumi lanskap tropis Bukit Barisan.':
    'Explore Way Kambas National Park, cool off at Way Lalaan Waterfall, and take in the Bukit Barisan’s tropical scenery.',
  'Wisata Petualangan': 'Adventure',
  'Vulkanik & Ombak Samudra': 'Volcanoes & ocean waves',
  'Menaklukkan ombak kelas dunia di Tanjung Setia Krui, berlayar menuju Gunung Anak Krakatau, hingga fotografi ekstrem di karang Gigi Hiu.':
    'Surf the world-class waves of Tanjung Setia, sail toward Anak Krakatau, and photograph the striking rocks of Gigi Hiu.',
  'Wisata Budaya & Warisan': 'Culture & Heritage',
  'Filosofi Siger & Tenun Tapis': 'Siger traditions & Tapis weaving',
  'Menyelami kearifan lokal masyarakat adat Pepadun dan Sai Batin, menyaksikan keindahan sulam benang emas Kain Tapis, serta tradisi Begawi.':
    'Learn about Pepadun and Sai Batin traditions, see gold-thread Tapis embroidery, and discover the Begawi ceremony.',
  'Wisata Kuliner Khas': 'Local Cuisine',
  'Cita Rasa Otentik Sang Bumi Ruwa Jurai':
    'Authentic flavors of Sang Bumi Ruwa Jurai',
  'Menikmati tradisi makan bersama Nyeruit, kelezatan Tempoyak Ikan Patin, hingga keharuman seduhan Kopi Robusta pilihan dari dataran tinggi Lampung.':
    'Share a Nyeruit meal, try tempoyak catfish, and enjoy carefully brewed Robusta coffee from Lampung’s highlands.',
  'Lihat Destinasi Terkait': 'View related destinations',
  'Jendela Visual': 'A visual journey',
  'Galeri Keindahan Lampung': 'Discover Lampung in pictures',
  'Klik pada setiap bingkai foto untuk menikmati detail visual layar penuh dari berbagai penjuru Provinsi Lampung.':
    'Select a photo to view it full screen and discover more of Lampung Province.',
  'Akses & Informasi Wisata': 'Travel access & information',
  'Mudah Dijangkau dari Mana Saja': 'Easy to reach from anywhere',
  'Sebagai pintu gerbang utama Pulau Sumatera, Lampung terhubung dengan akses udara, laut, dan jaringan Jalan Tol Trans Sumatera yang modern.':
    'As Sumatra’s main southern gateway, Lampung is connected by air, sea, and the Trans-Sumatra Toll Road.',
  'Bandara Internasional Radin Inten II (TKG)':
    'Radin Inten II International Airport (TKG)',
  'Penerbangan langsung 45 menit dari Jakarta (CGK) serta koneksi dari kota-kota besar di Indonesia.':
    'Direct flights from Jakarta (CGK) take about 45 minutes, with connections from major Indonesian cities.',
  'Pelabuhan Eksekutif Bakauheni': 'Bakauheni Executive Port',
  'Penyeberangan kapal feri eksekutif dari Merak melintasi Selat Sunda dan terhubung langsung ke Tol Bakauheni-Terbanggi Besar.':
    'Executive ferries cross the Sunda Strait from Merak, connecting directly to the Bakauheni-Terbanggi Besar Toll Road.',
  'Konsultasi & Informasi Perjalanan': 'Travel advice & information',
  'Butuh rekomendasi rute wisata, pemandu lokal, atau informasi event budaya Lampung? Kirimkan pertanyaan Anda.':
    'Need route ideas, a local guide, or information about Lampung cultural events? Send us your question.',
  'Terima Kasih, Tabik Pun!': 'Thank you, Tabik Pun!',
  'Pesan Anda telah kami terima. Tim Informasi Pariwisata Lampung akan segera menghubungi email Anda dengan panduan perjalanan terbaik.':
    'Your message has been received. The Lampung tourism information team will email you with travel guidance.',
  'Kirim Pertanyaan Lain': 'Send another question',
  'Nama Lengkap': 'Full name',
  'Masukkan nama Anda': 'Enter your name',
  'Alamat Email': 'Email address',
  'Estimasi Waktu Kunjungan': 'Expected visit date',
  'Minat Wisata Utama': 'Main travel interest',
  'Wisata Pulau & Bahari': 'Islands & marine tourism',
  'Ekspedisi Krakatau & Alam': 'Krakatau & nature expedition',
  'Konservasi Way Kambas': 'Way Kambas conservation',
  'Surfing Tanjung Setia Krui': 'Surfing at Tanjung Setia, Krui',
  'Wisata Budaya & Kuliner': 'Culture & local cuisine',
  'Pesan atau Rencana Perjalanan': 'Message or travel plans',
  'Ceritakan destinasi yang ingin Anda kunjungi atau jumlah peserta...':
    'Tell us which destinations you would like to visit or how many people are traveling...',
  'Kirim Permintaan Informasi': 'Send an information request',
  'Permintaan informasi wisata Anda telah terkirim!':
    'Your travel information request has been sent.',
  'Muat informasi perjalanan': 'Travel information',
  'Portal promosi resmi pesona alam, bahari, konservasi, dan warisan budaya Provinsi Lampung, Sang Bumi Ruwa Jurai.':
    'The official guide to Lampung Province’s nature, coasts, conservation, and cultural heritage, Sang Bumi Ruwa Jurai.',
  'Navigasi': 'Navigation',
  'Destinasi Populer': 'Popular destinations',
  'Pusat Informasi Wisata': 'Tourism information center',
  '(0721) 261-430 • Layanan Wisata': '(0721) 261-430 • Tourism services',
  'Layanan Wisata': 'Tourism services',
  'Portal Resmi': 'Official website',
  '©': '©',
  'Visit Lampung, Pesona Pariwisata Provinsi Lampung. Seluruh hak cipta dilindungi.':
    'Visit Lampung, Tourism in Lampung Province. All rights reserved.',
  'Ganti bahasa ke Indonesia': 'Switch language to Indonesian',
  'Ganti bahasa ke Inggris': 'Switch language to English',
  'Menu Navigasi': 'Open navigation menu',
  'Taman Nasional Way Kambas': 'Way Kambas National Park',
  'Gunung Anak Krakatau': 'Anak Krakatau Volcano',
  'Pantai Mutun & Pulau Tangkil': 'Mutun Beach & Tangkil Island',
  'Air Terjun Way Lalaan': 'Way Lalaan Waterfall',
  'Pantai Tanjung Setia': 'Tanjung Setia Beach',
  'Kabupaten Pesawaran': 'Pesawaran Regency',
  'Kiluan Negeri, Tanggamus': 'Kiluan Negeri, Tanggamus',
  'Labuhan Ratu, Lampung Timur': 'Labuhan Ratu, East Lampung',
  'Selat Sunda, Lampung Selatan': 'Sunda Strait, South Lampung',
  'Padang Cermin, Pesawaran': 'Padang Cermin, Pesawaran',
  'Kota Agung Timur, Tanggamus': 'East Kota Agung, Tanggamus',
  'Krui, Pesisir Barat': 'Krui, West Pesisir',
  'Pulau Pahawang, Pesawaran': 'Pahawang Island, Pesawaran',
  'Pantai Gigi Hiu, Tanggamus': 'Gigi Hiu Beach, Tanggamus',
  'Way Kambas, Lampung Timur': 'Way Kambas, East Lampung',
  'Pantai Tanjung Setia, Krui': 'Tanjung Setia Beach, Krui',
  'Lampung Barat & Tanggamus': 'West Lampung & Tanggamus',
  'Kecamatan Punduh Pidada': 'Punduh Pidada District',
  'Kota Agung Timur': 'East Kota Agung',
  'Tutup Detail': 'Close details',
  'Waktu Terbaik': 'Best time to visit',
  'Rekomendasi Durasi': 'Suggested duration',
  'Estimasi Akses/Tiket': 'Access / ticket estimate',
  'Aktivitas & Daya Tarik Utama:': 'Top activities & highlights:',
  'Tersimpan di Rencana Wisata': 'Saved to your travel plan',
  'Tambahkan ke Rencana Perjalanan': 'Add to travel plan',
  'Lihat Rencana (': 'View plan (',
  'Tutup Galeri': 'Close gallery',
  'Foto Sebelumnya': 'Previous photo',
  'Foto Berikutnya': 'Next photo',
  'Simpan destinasi impian Anda di Lampung':
    'Save the places you dream of visiting in Lampung',
  'Belum ada destinasi dipilih': 'No destinations selected yet',
  'Klik ikon hati atau tombol "Tambahkan ke Rencana" pada kartu destinasi untuk menyusun rute liburan Anda.':
    'Select the heart or “Add to travel plan” on a destination card to build your trip.',
  'Pilih Destinasi': 'Choose destinations',
  'Hari ke-': 'Day ',
  'Hapus dari daftar': 'Remove from list',
  'Total Destinasi Terpilih:': 'Selected destinations:',
  ' Destinasi': ' destinations',
  'Salin Ringkasan Rencana Wisata': 'Copy travel plan summary',
  '"': '"',
  'Daftar rencana perjalanan berhasil disalin ke clipboard!':
    'Your travel plan was copied to the clipboard.',
  'Rencana perjalanan tidak dapat disalin. Silakan coba lagi.':
    'The travel plan could not be copied. Please try again.',
  'RENCANA WISATA PROVINSI LAMPUNG':
    'LAMPUNG PROVINCE TRAVEL PLAN',
  'Direncanakan melalui Visit Lampung, The Crown of Sumatra':
    'Created with Visit Lampung, The Crown of Sumatra',
  'Tabik Pun • Sang Bumi Ruwa Jurai': 'Tabik Pun • Sang Bumi Ruwa Jurai'
};

const EN_DESTINATIONS = {
  'Surga Bawah Laut & Taman Nemo di Teluk Lampung':
    'A reef paradise and Nemo garden in Lampung Bay',
  'Gugusan pulau tropis berair sebening kristal dengan terumbu karang warna-warni, pasir timbul yang ikonik, dan habitat alami ikan badut (Nemo).':
    'A cluster of tropical islands with crystal-clear water, colorful reefs, a famed sandbar, and clownfish habitats.',
  'Terletak di Kecamatan Punduh Pidada, Kabupaten Pesawaran, Pulau Pahawang terbagi menjadi Pahawang Besar dan Pahawang Kecil yang dihubungkan oleh jembatan pasir alami saat air laut surut. Destinasi ini menjadi primadona wisata bahari Lampung berkat kejernihan airnya, taman laut Cukuh Bedil, serta konservasi terumbu karang yang memukau penyelam pemula maupun profesional.':
    'In Punduh Pidada, Pesawaran, Pahawang comprises two islands linked by a natural sandbar at low tide. Clear waters, the Cukuh Bedil marine garden, and coral conservation make it a favorite for snorkelers and divers.',
  'April – Oktober (Cuaca Cerah & Laut Tenang)':
    'April–October (clear skies and calm seas)',
  '1 - 2 Hari': '1-2 days',
  'Rp 35.000 - Rp 150.000 (Sewa Perahu & Snorkeling)':
    'IDR 35,000-150,000 (boat rental and snorkeling)',
  'Snorkeling di Taman Nemo & Cukuh Bedil': 'Snorkel at Nemo Garden and Cukuh Bedil',
  'Pasir Timbul Pahawang Kecil': 'Visit Pahawang Kecil sandbar',
  'Menginap di Villa Apung Tepi Laut': 'Stay in an overwater villa',
  'Island Hopping ke Pulau Kelagian': 'Island-hop to Kelagian Island',
  'Formasi Karang Purba Tajam yang Dramatis':
    'Dramatic, jagged ancient rock formations',
  'Bentang alam pesisir eksotis dengan deretan batu karang menjulang tajam bagai gigi hiu yang beradu langsung dengan deburan ombak Samudra Hindia.':
    'An exotic coastline of jagged rocks resembling shark teeth, rising above the crashing waves of the Indian Ocean.',
  'Dikenal juga sebagai Batu Layar atau Pegadungan, Pantai Gigi Hiu menyuguhkan lanskap geologis luar biasa. Ratusan formasi batu karang runcing setinggi 1 hingga 10 meter berdiri kokoh menghadapi ombak besar Samudra Hindia. Tempat ini adalah surga bagi fotografer lanskap terutama saat matahari terbit dan senja keemasan.':
    'Also known as Batu Layar or Pegadungan, Gigi Hiu Beach features hundreds of pointed rock formations, 1 to 10 meters high, facing the Indian Ocean. It is a favorite landscape photography spot at sunrise and sunset.',
  'Mei – September (Pagi Hari / Golden Hour)':
    'May–September (morning / golden hour)',
  '1 Hari': '1 day',
  'Rp 20.000 / orang': 'IDR 20,000 per person',
  'Fotografi Lanskap Sunrise & Siluet Karang': 'Sunrise and rock-silhouette photography',
  'Eksplorasi Formasi Geologi Pesisir': 'Explore coastal rock formations',
  'Perjalanan Lintas Perbukitan Kelumbayan': 'Travel through the Kelumbayan hills',
  'Panorama Samudra Hindia Tanpa Batas': 'Uninterrupted views of the Indian Ocean',
  'Menyapa Ratusan Lumba-Lumba Liar di Habitat Alami':
    'Meet wild dolphins in their natural habitat',
  'Teluk tenang di selatan Lampung yang menjadi jalur migrasi ratusan lumba-lumba hidung botol dan paruh panjang, lengkap dengan Laguna Gayau.':
    'A quiet bay in southern Lampung along the migration route of spinner and bottlenose dolphins, with the added beauty of Gayau Lagoon.',
  'Teluk Kiluan menawarkan pengalaman magis menyaksikan kawanan lumba-lumba liar berenang bebas di laut lepas menggunakan perahu tradisional (jukung) pada pagi hari. Selain atraksi lumba-lumba, pengunjung dapat menyusuri trekking ringan menuju Laguna Gayau, kolam renang alami di balik tebing karang yang langsung menghadap samudra.':
    'Take a traditional jukung boat at dawn to watch wild dolphins in the open sea. A gentle trail also leads to Gayau Lagoon, a natural pool behind cliffs overlooking the ocean.',
  'April – September (Pukul 06.00 – 09.00 WIB)':
    'April–September (6:00–9:00 a.m. local time)',
  '2 Hari 1 Malam': '2 days, 1 night',
  'Rp 25.000 (Tur Lumba-lumba mulai Rp 250.000/perahu)':
    'IDR 25,000 (dolphin tours from IDR 250,000 per boat)',
  'Tur Perahu Jukung Melihat Lumba-Lumba Liar': 'Wild dolphin tour by jukung boat',
  'Berenang di Laguna Gayau di Balik Tebing': 'Swim at Gayau Lagoon',
  'Menikmati Sunset di Pulau Kelapa': 'Watch the sunset at Kelapa Island',
  'Ekowisata Bahari Berbasis Masyarakat': 'Community-led marine ecotourism',
  'Suaka Konservasi Gajah Sumatera & Satwa Langka':
    'A sanctuary for Sumatran elephants and endangered wildlife',
  'Salah satu taman nasional tertua di Indonesia yang menjadi rumah konservasi Gajah Sumatera, Badak Sumatera, serta ekosistem hutan hujan dataran rendah.':
    'One of Indonesia’s oldest national parks, protecting Sumatran elephants, rhinos, and lowland rainforest ecosystems.',
  'Taman Nasional Way Kambas membentang seluas lebih dari 125.000 hektare di pesisir timur Lampung. Sebagai pusat konservasi dan perlindungan satwa endemik Sumatera yang terancam punah, kawasan ini menghadirkan pengalaman edukasi ekologi, pengamatan burung langka di Way Kanan, serta interaksi edukatif bersama tim mahout di Pusat Konservasi Gajah.':
    'Covering more than 125,000 hectares on Lampung’s east coast, Way Kambas protects endangered Sumatran wildlife. Visitors can learn about ecology, spot rare birds at Way Kanan, and meet elephant-care teams at the Elephant Conservation Center.',
  'Sepanjang Tahun (Pagi & Sore Hari)': 'Year-round (morning or afternoon)',
  'Rp 20.000 (Wisatawan Domestik)': 'IDR 20,000 (domestic visitors)',
  'Edukasi Konservasi Gajah Sumatera': 'Learn about Sumatran elephant conservation',
  'Jelajah Ekosistem Sungai Way Kanan': 'Explore the Way Kanan river ecosystem',
  'Pengamatan Burung & Satwa Liar Endemik': 'Spot endemic birds and wildlife',
  'Suaka Rhino Sumatera (Kunjungan Terbatas)': 'Sumatran rhino sanctuary (limited visits)',
  'Saksi Hidup Legenda Geologi Dunia di Selat Sunda':
    'A living geological legend in the Sunda Strait',
  'Gunung api aktif legendaris yang lahir dari kaldera letusan dahsyat Krakatau 1883, menawarkan petualangan pelayaran laut dan panorama vulkanik.':
    'A legendary active volcano born from the 1883 Krakatau eruption, offering sea journeys and volcanic views.',
  'Terletak di kawasan Cagar Alam Laut Kepulauan Krakatau, Gunung Anak Krakatau merupakan fenomena geologi paling terkenal di dunia. Wisatawan dapat berlayar dari Dermaga Canti Kalianda menuju Pulau Sebesi sebagai titik singgah sebelum menyaksikan langsung kemegahan kerucut vulkanik hitam yang dikelilingi lautan biru Selat Sunda.':
    'Within the Krakatau Islands Marine Nature Reserve, Anak Krakatau is one of the world’s best-known geological features. Sail from Canti Harbor near Kalianda, stopping at Sebesi Island for views of the dark volcanic cone rising from the blue Sunda Strait.',
  'Mei – Oktober (Sesuai Status Resmi PVMBG)':
    'May–October (subject to official PVMBG advisories)',
  'Rp 50.000 (Paket Pelayaran Pulau Sebesi mulai Rp 450.000)':
    'IDR 50,000 (Sebesi sailing packages from IDR 450,000)',
  'Pelayaran Melintasi Kepulauan Krakatau': 'Sail through the Krakatau Islands',
  'Singgah di Pulau Sebesi & Pulau Umang-Umang': 'Visit Sebesi and Umang-Umang islands',
  'Snorkeling di Terumbu Karang Lagoon Cabe': 'Snorkel at Lagoon Cabe reef',
  'Pemandangan Matahari Terbit Berlatar Krakatau': 'Sunrise views of Krakatau',
  'Rekreasi Pesisir Keluarga Dekat Pusat Kota':
    'A family-friendly beach near the city',
  'Pantai berpasir putih lembut dengan ombak tenang hanya 30 menit dari Bandar Lampung, berseberangan langsung dengan Pulau Tangkil yang asri.':
    'A white-sand beach with gentle waves, just 30 minutes from Bandar Lampung and across from green Tangkil Island.',
  'Pantai Mutun merupakan pilihan ideal bagi wisatawan yang menginginkan ketenangan pantai tanpa perjalanan jauh dari pusat kota Bandar Lampung. Dengan panorama perbukitan hijau yang membingkai teluk serta akses penyeberangan 10 menit menuju Pulau Tangkil, destinasi ini menyajikan kenyamanan rekreasi bahari lengkap.':
    'Mutun Beach is ideal for a relaxing coastal visit close to Bandar Lampung. Green hills frame the bay, and a 10-minute boat ride reaches Tangkil Island.',
  'Sepanjang Tahun (Pagi hingga Senja)': 'Year-round (morning to sunset)',
  'Setengah Hari - 1 Hari': 'Half to 1 day',
  'Rp 25.000 / orang': 'IDR 25,000 per person',
  'Menyeberang ke Pulau Tangkil': 'Take a boat to Tangkil Island',
  'Water Sports: Kano, Banana Boat & Parasailing': 'Water sports: canoe, banana boat, and parasailing',
  'Kuliner Seafood Segar Tepi Pantai': 'Fresh seafood by the beach',
  'Pemandangan Teluk Lampung yang Tenang': 'Peaceful views of Lampung Bay',
  'Kesegaran Tirta Alami di Kaki Gunung Tanggamus':
    'A refreshing waterfall at the foot of Mount Tanggamus',
  'Air terjun bertingkat setinggi 11 meter yang tersembunyi di tengah rimbunnya pepohonan tropis di kaki Gunung Tanggamus dengan akses tangga bersejarah.':
    'An 11-meter tiered waterfall tucked among tropical trees at the foot of Mount Tanggamus, reached by historic steps.',
  'Berjarak sekitar 80 km dari Bandar Lampung di jalur lintas barat menuju Kota Agung, Air Terjun Way Lalaan mengalirkan air pegunungan yang sejuk dan jernih sepanjang tahun. Dikelilingi tebing batu alami dan kanopi hutan tropis, tempat ini menawarkan ketenangan luar biasa bagi pencinta alam.':
    'About 80 km from Bandar Lampung on the western route to Kota Agung, Way Lalaan offers cool, clear mountain water year-round, framed by natural cliffs and tropical forest.',
  'Sepanjang Tahun (Pagi Hari)': 'Year-round (morning)',
  'Setengah Hari': 'Half a day',
  'Rp 10.000 / orang': 'IDR 10,000 per person',
  'Berenang di Kolam Alami Air Pegunungan': 'Swim in a natural mountain pool',
  'Menuruni Tangga Batu Peninggalan Era Kolonial': 'Descend historic colonial-era stone steps',
  'Suasana Hutan Tropis Kaki Gunung Tanggamus': 'Tropical forest at the foot of Mount Tanggamus',
  'Spot Relaksasi & Piknik Alam': 'A peaceful spot for a nature picnic',
  'Ombak Selancar Kelas Dunia di Pesisir Barat':
    'World-class surf on the west coast',
  'Destinasi selancar bertaraf internasional dengan gulungan ombak panjang mencapai 200 meter yang berhadapan langsung dengan Samudra Hindia.':
    'An internationally known surf destination with long waves reaching up to 200 meters along the Indian Ocean.',
  'Terletak di Negeri Para Sai Batin dan Ulama, Kabupaten Pesisir Barat, Pantai Tanjung Setia telah lama diakui peselancar dunia sebagai salah satu titik ombak terbaik di Indonesia (Ujung Bocur). Deretan pohon kelapa menjulang, hamparan pasir putih luas, serta atmosfer resort tropis yang tenang menjadikannya permata tersembunyi di pesisir barat Sumatera.':
    'In Pesisir Barat, Tanjung Setia Beach is known to surfers worldwide for its excellent waves at Ujung Bocur. Tall palms, broad white-sand beaches, and a relaxed tropical setting make it a west Sumatran treasure.',
  'April – Oktober (Musim Ombak Terbaik)': 'April–October (best surf season)',
  '3 Hari 2 Malam': '3 days, 2 nights',
  'Gratis (Akomodasi Surf Camp mulai Rp 350.000/malam)':
    'Free entry (surf camp stays from IDR 350,000 per night)',
  'Surfing Ombak Panjang Ujung Bocur (6–7 Meter)': 'Surf Ujung Bocur’s long waves (6–7 meters)',
  'Sunset Spektakuler di Bibir Samudra Hindia': 'Sunset over the Indian Ocean',
  'Eksplorasi Pulau Pisang di Dekat Krui': 'Explore Pisang Island near Krui',
  'Pengalaman Budaya Pesisir Sai Batin': 'Experience Sai Batin coastal culture',
  'Kejernihan Perairan Pahawang': 'The clear waters of Pahawang',
  'Karang Tajam di Fajar Menyingsing': 'Jagged rocks at first light',
  'Konservasi Gajah Sumatera': 'Sumatran elephant conservation',
  'Gulungan Ombak Pesisir Barat': 'West coast waves',
  'Kopi Robusta Dataran Tinggi Lampung': 'Lampung highland Robusta coffee',
  'Aliran Tirta Kaki Gunung Tanggamus': 'A waterfall at Mount Tanggamus',
  'Bahari': 'Marine',
  'Lanskap': 'Landscape',
  'Satwa': 'Wildlife',
  'Petualangan': 'Adventure',
  'Kuliner': 'Cuisine',
  'Alam': 'Nature'
};

function normalizeText(text) {
  return text.replace(/\s*[-–—]\s*/g, ', ').replace(/\s+/g, ' ').trim();
}

const TRANSLATIONS = Object.fromEntries(
  Object.entries({ ...EN_TRANSLATIONS, ...EN_DESTINATIONS }).map(
    ([source, translation]) => [normalizeText(source), translation]
  )
);

function translateText(text) {
  const normalized = normalizeText(text);
  const translation = TRANSLATIONS[normalized];

  if (!translation) {
    const removed = normalized.match(/^"(.+)" dihapus dari Rencana Perjalanan\.$/);
    if (removed) return `"${removed[1]}" removed from your travel plan.`;

    const added = normalized.match(/^"(.+)" ditambahkan ke Rencana Perjalanan!$/);
    if (added) return `"${added[1]}" added to your travel plan.`;

    return text;
  }

  const leadingSpace = text.match(/^\s*/)?.[0] ?? '';
  const trailingSpace = text.match(/\s*$/)?.[0] ?? '';
  return `${leadingSpace}${translation}${trailingSpace}`;
}

function translateNode(node) {
  if (typeof node === 'string') return translateText(node);
  if (!React.isValidElement(node)) return node;

  const props = {};
  for (const [name, value] of Object.entries(node.props)) {
    if (name === 'children') {
      props.children = React.Children.map(value, translateNode);
    } else if (
      ['alt', 'aria-label', 'placeholder', 'title'].includes(name) &&
      typeof value === 'string'
    ) {
      props[name] = translateText(value);
    }
  }

  return React.cloneElement(node, props);
}

export function LocalizedContent({ language, children }) {
  if (language === 'id') return children;
  return React.Children.map(children, translateNode);
}

export function translateForLanguage(text, language) {
  return language === 'en' ? translateText(text) : text;
}
