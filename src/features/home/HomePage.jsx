import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  MapPin,
  Compass,
  Search,
  X,
  ChevronRight,
  ChevronLeft,
  Menu,
  Calendar,
  Clock,
  Sparkles,
  Waves,
  Mountain,
  Trees,
  Utensils,
  Camera,
  Heart,
  Check,
  Plus,
  Trash2,
  Send,
  Phone,
  Mail,
  Globe,
  Sun,
  Award,
  Navigation,
  ArrowUpRight,
  Info,
  Share2,
  Ship,
  Plane,
  Languages
} from 'lucide-react';
import LampungLogo from '../../components/branding/LampungLogo.jsx';
import { LocalizedContent, translateForLanguage } from './translations.js';
import './home.css';

/**
 * Structured Dataset: 8 Featured Destinations in Lampung
 */
const DESTINATIONS_DATA = [
  {
    id: 'pulau-pahawang',
    name: 'Pulau Pahawang',
    regency: 'Kabupaten Pesawaran',
    category: 'Pantai & Pulau',
    experienceTag: 'beach',
    tagline: 'Surga Bawah Laut & Taman Nemo di Teluk Lampung',
    shortDesc:
      'Gugusan pulau tropis berair sebening kristal dengan terumbu karang warna-warni, pasir timbul yang ikonik, dan habitat alami ikan badut (Nemo).',
    fullDesc:
      'Terletak di Kecamatan Punduh Pidada, Kabupaten Pesawaran, Pulau Pahawang terbagi menjadi Pahawang Besar dan Pahawang Kecil yang dihubungkan oleh jembatan pasir alami saat air laut surut. Destinasi ini menjadi primadona wisata bahari Lampung berkat kejernihan airnya, taman laut Cukuh Bedil, serta konservasi terumbu karang yang memukau penyelam pemula maupun profesional.',
    bestTime: 'April – Oktober (Cuaca Cerah & Laut Tenang)',
    duration: '1 – 2 Hari',
    ticketEstimate: 'Rp 35.000 – Rp 150.000 (Sewa Perahu & Snorkeling)',
    highlights: [
      'Snorkeling di Taman Nemo & Cukuh Bedil',
      'Pasir Timbul Pahawang Kecil',
      'Menginap di Villa Apung Tepi Laut',
      'Island Hopping ke Pulau Kelagian'
    ],
    image:
      'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&w=1200&q=80',
    rating: '4.9'
  },
  {
    id: 'pantai-gigi-hiu',
    name: 'Pantai Gigi Hiu',
    regency: 'Kelumbayan, Tanggamus',
    category: 'Pantai & Pulau',
    experienceTag: 'adventure',
    tagline: 'Formasi Karang Purba Tajam yang Dramatis',
    shortDesc:
      'Bentang alam pesisir eksotis dengan deretan batu karang menjulang tajam bagai gigi hiu yang beradu langsung dengan deburan ombak Samudra Hindia.',
    fullDesc:
      'Dikenal juga sebagai Batu Layar atau Pegadungan, Pantai Gigi Hiu menyuguhkan lanskap geologis luar biasa. Ratusan formasi batu karang runcing setinggi 1 hingga 10 meter berdiri kokoh menghadapi ombak besar Samudra Hindia. Tempat ini adalah surga bagi fotografer lanskap terutama saat matahari terbit dan senja keemasan.',
    bestTime: 'Mei – September (Pagi Hari / Golden Hour)',
    duration: '1 Hari',
    ticketEstimate: 'Rp 20.000 / orang',
    highlights: [
      'Fotografi Lanskap Sunrise & Siluet Karang',
      'Eksplorasi Formasi Geologi Pesisir',
      'Perjalanan Lintas Perbukitan Kelumbayan',
      'Panorama Samudra Hindia Tanpa Batas'
    ],
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    rating: '4.8'
  },
  {
    id: 'teluk-kiluan',
    name: 'Teluk Kiluan',
    regency: 'Kiluan Negeri, Tanggamus',
    category: 'Pantai & Pulau',
    experienceTag: 'beach',
    tagline: 'Menyapa Ratusan Lumba-Lumba Liar di Habitat Alami',
    shortDesc:
      'Teluk tenang di selatan Lampung yang menjadi jalur migrasi ratusan lumba-lumba hidung botol dan paruh panjang, lengkap dengan Laguna Gayau.',
    fullDesc:
      'Teluk Kiluan menawarkan pengalaman magis menyaksikan kawanan lumba-lumba liar berenang bebas di laut lepas menggunakan perahu tradisional (jukung) pada pagi hari. Selain atraksi lumba-lumba, pengunjung dapat menyusuri trekking ringan menuju Laguna Gayau—kolam renang alami di balik tebing karang yang langsung menghadap samudra.',
    bestTime: 'April – September (Pukul 06.00 – 09.00 WIB)',
    duration: '2 Hari 1 Malam',
    ticketEstimate: 'Rp 25.000 (Tur Lumba-lumba mulai Rp 250.000/perahu)',
    highlights: [
      'Tur Perahu Jukung Melihat Lumba-Lumba Liar',
      'Berenang di Laguna Gayau di Balik Tebing',
      'Menikmati Sunset di Pulau Kelapa',
      'Ekowisata Bahari Berbasis Masyarakat'
    ],
    image:
      'https://images.unsplash.com/photo-1570481662006-a3a1374699e8?auto=format&fit=crop&w=1200&q=80',
    rating: '4.9'
  },
  {
    id: 'way-kambas',
    name: 'Taman Nasional Way Kambas',
    regency: 'Labuhan Ratu, Lampung Timur',
    category: 'Satwa & Konservasi',
    experienceTag: 'nature',
    tagline: 'Suaka Konservasi Gajah Sumatera & Satwa Langka',
    shortDesc:
      'Salah satu taman nasional tertua di Indonesia yang menjadi rumah konservasi Gajah Sumatera, Badak Sumatera, serta ekosistem hutan hujan dataran rendah.',
    fullDesc:
      'Taman Nasional Way Kambas membentang seluas lebih dari 125.000 hektare di pesisir timur Lampung. Sebagai pusat konservasi dan perlindungan satwa endemik Sumatera yang terancam punah, kawasan ini menghadirkan pengalaman edukasi ekologi, pengamatan burung langka di Way Kanan, serta interaksi edukatif bersama tim mahout di Pusat Konservasi Gajah.',
    bestTime: 'Sepanjang Tahun (Pagi & Sore Hari)',
    duration: '1 Hari',
    ticketEstimate: 'Rp 20.000 (Wisatawan Domestik)',
    highlights: [
      'Edukasi Konservasi Gajah Sumatera',
      'Jelajah Ekosistem Sungai Way Kanan',
      'Pengamatan Burung & Satwa Liar Endemik',
      'Suaka Rhino Sumatera (Kunjungan Terbatas)'
    ],
    image:
      'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=80',
    rating: '4.8'
  },
  {
    id: 'gunung-anak-krakatau',
    name: 'Gunung Anak Krakatau',
    regency: 'Selat Sunda, Lampung Selatan',
    category: 'Alam & Petualangan',
    experienceTag: 'adventure',
    tagline: 'Saksi Hidup Legenda Geologi Dunia di Selat Sunda',
    shortDesc:
      'Gunung api aktif legendaris yang lahir dari kaldera letusan dahsyat Krakatau 1883, menawarkan petualangan pelayaran laut dan panorama vulkanik.',
    fullDesc:
      'Terletak di kawasan Cagar Alam Laut Kepulauan Krakatau, Gunung Anak Krakatau merupakan fenomena geologi paling terkenal di dunia. Wisatawan dapat berlayar dari Dermaga Canti Kalianda menuju Pulau Sebesi sebagai titik singgah sebelum menyaksikan langsung kemegahan kerucut vulkanik hitam yang dikelilingi lautan biru Selat Sunda.',
    bestTime: 'Mei – Oktober (Sesuai Status Resmi PVMBG)',
    duration: '2 Hari 1 Malam',
    ticketEstimate: 'Rp 50.000 (Paket Pelayaran Pulau Sebesi mulai Rp 450.000)',
    highlights: [
      'Pelayaran Melintasi Kepulauan Krakatau',
      'Singgah di Pulau Sebesi & Pulau Umang-Umang',
      'Snorkeling di Terumbu Karang Lagoon Cabe',
      'Pemandangan Matahari Terbit Berlatar Krakatau'
    ],
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    rating: '4.9'
  },
  {
    id: 'pantai-mutun',
    name: 'Pantai Mutun & Pulau Tangkil',
    regency: 'Padang Cermin, Pesawaran',
    category: 'Pantai & Pulau',
    experienceTag: 'beach',
    tagline: 'Rekreasi Pesisir Keluarga Dekat Pusat Kota',
    shortDesc:
      'Pantai berpasir putih lembut dengan ombak tenang hanya 30 menit dari Bandar Lampung, berseberangan langsung dengan Pulau Tangkil yang asri.',
    fullDesc:
      'Pantai Mutun merupakan pilihan ideal bagi wisatawan yang menginginkan ketenangan pantai tanpa perjalanan jauh dari pusat kota Bandar Lampung. Dengan panorama perbukitan hijau yang membingkai teluk serta akses penyeberangan 10 menit menuju Pulau Tangkil, destinasi ini menyajikan kenyamanan rekreasi bahari lengkap.',
    bestTime: 'Sepanjang Tahun (Pagi hingga Senja)',
    duration: 'Setengah Hari – 1 Hari',
    ticketEstimate: 'Rp 25.000 / orang',
    highlights: [
      'Menyeberang ke Pulau Tangkil',
      'Water Sports: Kano, Banana Boat & Parasailing',
      'Kuliner Seafood Segar Tepi Pantai',
      'Pemandangan Teluk Lampung yang Tenang'
    ],
    image:
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
    rating: '4.6'
  },
  {
    id: 'air-terjun-way-lalaan',
    name: 'Air Terjun Way Lalaan',
    regency: 'Kota Agung Timur, Tanggamus',
    category: 'Alam & Petualangan',
    experienceTag: 'nature',
    tagline: 'Kesegaran Tirta Alami di Kaki Gunung Tanggamus',
    shortDesc:
      'Air terjun bertingkat setinggi 11 meter yang tersembunyi di tengah rimbunnya pepohonan tropis di kaki Gunung Tanggamus dengan akses tangga bersejarah.',
    fullDesc:
      'Berjarak sekitar 80 km dari Bandar Lampung di jalur lintas barat menuju Kota Agung, Air Terjun Way Lalaan mengalirkan air pegunungan yang sejuk dan jernih sepanjang tahun. Dikelilingi tebing batu alami dan kanopi hutan tropis, tempat ini menawarkan ketenangan luar biasa bagi pencinta alam.',
    bestTime: 'Sepanjang Tahun (Pagi Hari)',
    duration: 'Setengah Hari',
    ticketEstimate: 'Rp 10.000 / orang',
    highlights: [
      'Berenang di Kolam Alami Air Pegunungan',
      'Menuruni Tangga Batu Peninggalan Era Kolonial',
      'Suasana Hutan Tropis Kaki Gunung Tanggamus',
      'Spot Relaksasi & Piknik Alam'
    ],
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80',
    rating: '4.7'
  },
  {
    id: 'pantai-tanjung-setia',
    name: 'Pantai Tanjung Setia',
    regency: 'Krui, Pesisir Barat',
    category: 'Pantai & Pulau',
    experienceTag: 'adventure',
    tagline: 'Ombak Selancar Kelas Dunia di Pesisir Barat',
    shortDesc:
      'Destinasi selancar bertaraf internasional dengan gulungan ombak panjang mencapai 200 meter yang berhadapan langsung dengan Samudra Hindia.',
    fullDesc:
      'Terletak di Negeri Para Sai Batin dan Ulama, Kabupaten Pesisir Barat, Pantai Tanjung Setia telah lama diakui peselancar dunia sebagai salah satu titik ombak terbaik di Indonesia (Ujung Bocur). Deretan pohon kelapa menjulang, hamparan pasir putih luas, serta atmosfer resort tropis yang tenang menjadikannya permata tersembunyi di pesisir barat Sumatera.',
    bestTime: 'April – Oktober (Musim Ombak Terbaik)',
    duration: '3 Hari 2 Malam',
    ticketEstimate: 'Gratis (Akomodasi Surf Camp mulai Rp 350.000/malam)',
    highlights: [
      'Surfing Ombak Panjang Ujung Bocur (6–7 Meter)',
      'Sunset Spektakuler di Bibir Samudra Hindia',
      'Eksplorasi Pulau Pisang di Dekat Krui',
      'Pengalaman Budaya Pesisir Sai Batin'
    ],
    image:
      'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1200&q=80',
    rating: '4.9'
  }
];

/**
 * Experiences Data (5 Core Tourism Pillars)
 */
const EXPERIENCES_DATA = [
  {
    id: 'beach',
    title: 'Wisata Pantai & Pulau',
    subtitle: 'Island Hopping & Terumbu Karang',
    description:
      'Jelajahi puluhan pulau eksotis di Teluk Lampung, menyelami taman laut jernih di Pahawang, hingga menyapa lumba-lumba liar di Teluk Kiluan.',
    filterTarget: 'Pantai & Pulau',
    icon: Waves,
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'nature',
    title: 'Wisata Alam & Konservasi',
    subtitle: 'Hutan Hujan & Satwa Endemik',
    description:
      'Menyusuri keasrian Taman Nasional Way Kambas, merasakan sejuknya Air Terjun Way Lalaan, dan mengagumi lanskap tropis Bukit Barisan.',
    filterTarget: 'Satwa & Konservasi',
    icon: Trees,
    image:
      'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'adventure',
    title: 'Wisata Petualangan',
    subtitle: 'Vulkanik & Ombak Samudra',
    description:
      'Menaklukkan ombak kelas dunia di Tanjung Setia Krui, berlayar menuju Gunung Anak Krakatau, hingga fotografi ekstrem di karang Gigi Hiu.',
    filterTarget: 'Alam & Petualangan',
    icon: Mountain,
    image:
      'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'culture',
    title: 'Wisata Budaya & Warisan',
    subtitle: 'Filosofi Siger & Tenun Tapis',
    description:
      'Menyelami kearifan lokal masyarakat adat Pepadun dan Sai Batin, menyaksikan keindahan sulam benang emas Kain Tapis, serta tradisi Begawi.',
    filterTarget: 'Semua',
    aboutTab: 'budaya',
    icon: Award,
    image:
      'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'culinary',
    title: 'Wisata Kuliner Khas',
    subtitle: 'Cita Rasa Otentik Sang Bumi Ruwa Jurai',
    description:
      'Menikmati tradisi makan bersama Nyeruit, kelezatan Tempoyak Ikan Patin, hingga keharuman seduhan Kopi Robusta pilihan dari dataran tinggi Lampung.',
    filterTarget: 'Semua',
    aboutTab: 'kuliner',
    icon: Utensils,
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80'
  }
];

/**
 * Gallery Photos Data
 */
const GALLERY_DATA = [
  {
    id: 1,
    title: 'Kejernihan Perairan Pahawang',
    location: 'Pulau Pahawang, Pesawaran',
    category: 'Bahari',
    span: 'md:col-span-2 md:row-span-2',
    image:
      'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 2,
    title: 'Karang Tajam di Fajar Menyingsing',
    location: 'Pantai Gigi Hiu, Tanggamus',
    category: 'Lanskap',
    span: 'md:col-span-1 md:row-span-1',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 3,
    title: 'Konservasi Gajah Sumatera',
    location: 'Way Kambas, Lampung Timur',
    category: 'Satwa',
    span: 'md:col-span-1 md:row-span-1',
    image:
      'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 4,
    title: 'Gulungan Ombak Pesisir Barat',
    location: 'Pantai Tanjung Setia, Krui',
    category: 'Petualangan',
    span: 'md:col-span-1 md:row-span-1',
    image:
      'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 5,
    title: 'Kopi Robusta Dataran Tinggi Lampung',
    location: 'Lampung Barat & Tanggamus',
    category: 'Kuliner',
    span: 'md:col-span-1 md:row-span-1',
    image:
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 6,
    title: 'Aliran Tirta Kaki Gunung Tanggamus',
    location: 'Air Terjun Way Lalaan',
    category: 'Alam',
    span: 'md:col-span-2 md:row-span-1',
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80'
  }
];

export default function App() {
  const [language, setLanguage] = useState(
    () => window.localStorage.getItem('jelajah-lampung-language') === 'en' ? 'en' : 'id'
  );
  // Navigation & Scroll State
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Destinations Filter & Search State
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDestination, setActiveDestination] = useState(null);

  // About Lampung Interactive Tab State
  const [aboutTab, setAboutTab] = useState('alam');

  // Trip Planner (Itinerary) State
  const [savedTrips, setSavedTrips] = useState([
    DESTINATIONS_DATA[0], // Default sample: Pulau Pahawang
    DESTINATIONS_DATA[2]  // Default sample: Teluk Kiluan
  ]);
  const [tripDrawerOpen, setTripDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Gallery Lightbox State
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Scroll Progress Bar & Parallax Motion State
  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroOffsetY, setHeroOffsetY] = useState(0);

  // Universal Scroll-Reveal Refs & Visibility States for All Landing Page Sections
  const destinasiSectionRef = useRef(null);
  const [destinasiVisible, setDestinasiVisible] = useState(false);

  const tentangSectionRef = useRef(null);
  const [tentangVisible, setTentangVisible] = useState(false);

  const experienceSectionRef = useRef(null);
  const [experienceVisible, setExperienceVisible] = useState(false);
  const [hoveredExperienceId, setHoveredExperienceId] = useState(null);

  const galeriSectionRef = useRef(null);
  const [galeriVisible, setGaleriVisible] = useState(false);

  const kontakSectionRef = useRef(null);
  const [kontakVisible, setKontakVisible] = useState(false);

  // Contact Inquiry Form State
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    travelDate: '',
    interest: 'islands-marine',
    message: ''
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = 'Jelajah Lampung Weh';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        language === 'en'
          ? 'Explore Lampung destinations, culture, and nature.'
          : 'Jelajahi destinasi wisata, budaya, dan alam Lampung.'
      );
    window.localStorage.setItem('jelajah-lampung-language', language);
  }, [language]);

  // Handle scroll effect for Navbar, Top Reading Progress Bar & Hero Parallax
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 40);
      setHeroOffsetY(Math.min(currentY * 0.28, 220));

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (currentY / docHeight) * 100)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Universal IntersectionObserver for All Landing Page Sections
  useEffect(() => {
    const sections = [
      { ref: destinasiSectionRef, setter: setDestinasiVisible },
      { ref: tentangSectionRef, setter: setTentangVisible },
      { ref: experienceSectionRef, setter: setExperienceVisible },
      { ref: galeriSectionRef, setter: setGaleriVisible },
      { ref: kontakSectionRef, setter: setKontakVisible }
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const matched = sections.find(
              (s) => s.ref.current === entry.target
            );
            if (matched) {
              matched.setter(true);
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { threshold: 0.12 }
    );

    sections.forEach(({ ref }) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  // Show temporary notification toast
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Smooth scroll helper
  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Filtered destinations based on category & search query
  const filteredDestinations = useMemo(() => {
    return DESTINATIONS_DATA.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchesSearch =
        [
          item.name,
          item.regency,
          item.shortDesc,
          translateForLanguage(item.name, language),
          translateForLanguage(item.regency, language),
          translateForLanguage(item.shortDesc, language)
        ].some((value) => value.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, language]);

  // Add or remove destination from Trip Planner
  const toggleTripItem = (destination) => {
    const exists = savedTrips.some((item) => item.id === destination.id);
    if (exists) {
      setSavedTrips((prev) => prev.filter((item) => item.id !== destination.id));
      triggerToast(`"${destination.name}" dihapus dari Rencana Perjalanan.`);
    } else {
      setSavedTrips((prev) => [...prev, destination]);
      triggerToast(`"${destination.name}" ditambahkan ke Rencana Perjalanan!`);
    }
  };

  const isSavedInTrip = (id) => savedTrips.some((item) => item.id === id);

  // Handle Experience Card click
  const handleExperienceClick = (exp) => {
    if (exp.aboutTab) {
      setAboutTab(exp.aboutTab);
      scrollToSection('tentang');
    } else {
      setSelectedCategory(exp.filterTarget);
      scrollToSection('destinasi');
    }
  };

  // Copy Itinerary to Clipboard
  const handleCopyItinerary = async () => {
    if (savedTrips.length === 0) return;
    const listText = savedTrips
      .map(
        (d, idx) =>
          `${idx + 1}. ${d.name} (${d.regency}) - Estimasi: ${d.duration}`
      )
      .join('\n');
    const summary =
      language === 'en'
        ? `LAMPUNG PROVINCE TRAVEL PLAN\n================================\n${savedTrips
            .map(
              (destination, index) =>
                `${index + 1}. ${destination.name} (${destination.regency}) - Suggested duration: ${translateForLanguage(destination.duration, language)}`
            )
            .join('\n')}\n\nCreated with Visit Lampung, The Crown of Sumatra`
        : `RENCANA WISATA PROVINSI LAMPUNG\n================================\n${listText}\n\nDirencanakan melalui Visit Lampung, The Crown of Sumatra`;

    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summary);
        copied = true;
      }
    } catch (error) {
      console.warn('Clipboard API unavailable; trying the local copy fallback.', error);
    }

    if (!copied) {
      const textarea = document.createElement('textarea');
      textarea.value = summary;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      copied = document.execCommand('copy');
      textarea.remove();
    }

    triggerToast(
      copied
        ? 'Daftar rencana perjalanan berhasil disalin ke clipboard!'
        : 'Rencana perjalanan tidak dapat disalin. Silakan coba lagi.'
    );
  };

  // Contact Form Submission
  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSubmitted(true);
    triggerToast('Permintaan informasi wisata Anda telah terkirim!');
    setTimeout(() => {
      setContactForm({
        name: '',
        email: '',
        travelDate: '',
        interest: 'islands-marine',
        message: ''
      });
    }, 400);
  };

  return (
    <LocalizedContent language={language}>
    <div className="min-h-screen bg-[#FAF7F2] text-[#082F49] font-sans selection:bg-[#C8963E] selection:text-white overflow-x-hidden">
      {/* Floating Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#082F49] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-[#C8963E]/40 animate-fade-up max-w-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-[#C8963E] shrink-0" />
          <p className="text-sm font-medium leading-snug">{toastMessage}</p>
        </div>
      )}

      {/* =====================================================================
          A. STICKY GLASSMORPHISM NAVBAR
      ====================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#082F49]/95 backdrop-blur-md shadow-lg py-3 border-b border-white/10'
            : 'bg-gradient-to-b from-[#082F49]/80 to-transparent py-5'
        }`}
      >
        {/* Golden Scroll Reading Progress Bar */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 h-[2.5px] bg-gradient-to-r from-[#C8963E] via-[#F3D59B] to-emerald-400 transition-all duration-150 ease-out z-50"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => scrollToSection('beranda')}
            className="group flex items-center gap-2 text-left focus:outline-none sm:gap-3"
          >
            <div className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-12">
              <LampungLogo className="h-10 w-10 sm:h-11 sm:w-12" />
            </div>
            <div>
              <span className="block max-w-[88px] font-serif-editorial text-[13px] font-bold leading-tight text-white min-[360px]:max-w-[130px] sm:max-w-none sm:text-xl sm:leading-none lg:text-2xl">
                Jelajah Lampung Weh
              </span>
              <span className="mt-0.5 hidden text-[10px] font-medium uppercase tracking-[0.25em] text-[#E5C17B] sm:block">
                The Crown of Sumatra
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/90">
            {[
              { label: 'Beranda', id: 'beranda' },
              { label: 'Destinasi', id: 'destinasi' },
              { label: 'Tentang Lampung', id: 'tentang' },
              { label: 'Pengalaman', id: 'pengalaman' },
              { label: 'Galeri', id: 'galeri' },
              { label: 'Kontak', id: 'kontak' }
            ].map((nav) => (
              <button
                key={nav.id}
                onClick={() => scrollToSection(nav.id)}
                className="relative py-1 hover:text-[#E5C17B] transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#C8963E] hover:after:w-full after:transition-all"
              >
                {nav.label}
              </button>
            ))}
          </nav>

          {/* Right Actions: Trip Planner Trigger + CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLanguage((current) => current === 'id' ? 'en' : 'id')}
              aria-label={language === 'id' ? 'Ganti bahasa ke Inggris' : 'Ganti bahasa ke Indonesia'}
              title={language === 'id' ? 'Ganti bahasa ke Inggris' : 'Ganti bahasa ke Indonesia'}
              className="hidden lg:inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/20 px-3 text-white transition-colors hover:bg-white/15 active:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C17B]"
            >
              <Languages aria-hidden="true" className="h-4 w-4 text-[#E5C17B]" />
              <span className="text-xs font-semibold">{language.toUpperCase()}</span>
            </button>
            <button
              onClick={() => setTripDrawerOpen(true)}
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition-all"
              title="Lihat Rencana Wisata Anda"
            >
              <Compass className="w-4 h-4 text-[#E5C17B]" />
              <span>Rencana</span>
              {savedTrips.length > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 bg-[#C8963E] text-[#082F49] font-bold rounded-full text-[11px]">
                  {savedTrips.length}
                </span>
              )}
            </button>

            <button
              onClick={() => scrollToSection('destinasi')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C8963E] hover:bg-[#b5832f] text-white text-xs sm:text-sm font-semibold shadow-md hover:shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              <span>Jelajahi Wisata</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setLanguage((current) => current === 'id' ? 'en' : 'id')}
              aria-label={language === 'id' ? 'Ganti bahasa ke Inggris' : 'Ganti bahasa ke Indonesia'}
              title={language === 'id' ? 'Ganti bahasa ke Inggris' : 'Ganti bahasa ke Indonesia'}
              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-2 min-[360px]:px-3 text-white transition-colors hover:bg-white/20 active:bg-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C17B]"
            >
              <Languages aria-hidden="true" className="h-4 w-4 text-[#E5C17B]" />
              <span className="hidden min-[360px]:inline text-xs font-semibold">
                {language.toUpperCase()}
              </span>
            </button>
            <button
              onClick={() => setTripDrawerOpen(true)}
              className="sm:hidden relative p-2 rounded-full bg-white/10 text-white"
              aria-label="Rencana Perjalanan"
            >
              <Compass className="w-5 h-5 text-[#E5C17B]" />
              {savedTrips.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C8963E] text-[#082F49] font-bold rounded-full text-[10px] flex items-center justify-center">
                  {savedTrips.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Menu Navigasi"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#082F49] border-t border-white/10 px-6 py-6 space-y-4 shadow-2xl">
            <div className="flex flex-col space-y-3">
              {[
                { label: 'Beranda', id: 'beranda' },
                { label: 'Destinasi Unggulan', id: 'destinasi' },
                { label: 'Tentang Lampung', id: 'tentang' },
                { label: 'Pengalaman Wisata', id: 'pengalaman' },
                { label: 'Galeri Visual', id: 'galeri' },
                { label: 'Kontak & Akses', id: 'kontak' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-white/90 hover:text-[#E5C17B] py-2 text-base font-medium border-b border-white/5"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="pt-2 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  scrollToSection('destinasi');
                }}
                className="w-full py-3 rounded-xl bg-[#C8963E] text-white font-semibold text-center"
              >
                Jelajahi Wisata Sekarang
              </button>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          B. HERO SECTION (FULL VIEWPORT EDITORIAL SHOWCASE)
      ====================================================================== */}
      <section
        id="beranda"
        className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#051D2E]"
      >
        {/* Background High-Resolution Tropical Archipelago Photography with Parallax & Ken Burns */}
        <div
          className="absolute inset-0 z-0 overflow-hidden will-change-transform"
          style={{ transform: `translate3d(0, ${heroOffsetY}px, 0)` }}
        >
          <img
            src="https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&w=2000&q=85"
            alt="Keindahan Kepulauan Tropis Lampung"
            className="w-full h-full object-cover object-center animate-ken-burns"
          />
          {/* Rich Multi-Layered Cinema Vignette & Golden Rim Light */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#041826]/95 via-[#082F49]/72 to-[#082F49]/35" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_26%,rgba(229,193,123,0.18),transparent_48%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051D2E] via-transparent to-[#041826]/55" />
          {/* Delicate Architectural Horizon Lines */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.04] bg-tapis-weave pointer-events-none"
          />
        </div>

        {/* Floating Ambient Golden Fireflies in Hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 right-1/4 w-72 h-72 rounded-full bg-[#E5C17B]/10 blur-3xl animate-float-slow z-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1/3 right-16 w-2.5 h-2.5 rounded-full bg-[#E5C17B]/70 animate-float-slow z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-emerald-300/60 animate-float-reverse z-10"
        />

        {/* Main Hero Content with Staggered Entrance */}
        <div className="relative z-10 max-w-7xl mx-auto w-full my-auto pt-8 pb-12">
          <div className="max-w-3xl space-y-6">
            {/* Cultural Crown Tag */}
            <div
              style={{ animationDelay: '80ms' }}
              className="opacity-0 animate-fade-up inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#C8963E]/50 text-[#F3D59B] text-xs font-semibold tracking-[0.2em] uppercase"
            >
              <LampungLogo className="h-7 w-8" />
              <span>Sang Bumi Ruwa Jurai • Indonesia</span>
            </div>

            {/* Editorial Serif Display Headline */}
            <h1
              style={{ animationDelay: '200ms' }}
              className="opacity-0 animate-fade-up font-serif-editorial text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight"
            >
              Discover The Hidden Paradise of{' '}
              <span className="italic animate-gold-shimmer-text pr-1">
                Lampung
              </span>
            </h1>

            {/* Subheadline Description */}
            <p
              style={{ animationDelay: '340ms' }}
              className="opacity-0 animate-fade-up text-base sm:text-lg lg:text-xl text-white/85 leading-relaxed max-w-2xl font-normal"
            >
              Dari kejernihan terumbu karang Pulau Pahawang, ombak kelas dunia di
              Tanjung Setia, legenda vulkanik Gunung Anak Krakatau, hingga
              keagungan warisan budaya Siger dan Kain Tapis di gerbang selatan
              Sumatera.
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div
              style={{ animationDelay: '460ms' }}
              className="opacity-0 animate-fade-up flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                onClick={() => scrollToSection('destinasi')}
                className="group px-7 py-4 rounded-full bg-[#C8963E] hover:bg-[#b5832f] text-white font-semibold text-sm sm:text-base shadow-xl hover:shadow-2xl transition-all flex items-center gap-2.5 transform hover:-translate-y-0.5 animate-cta-glow"
              >
                <span>Jelajahi Destinasi</span>
                <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => setTripDrawerOpen(true)}
                className="px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 font-semibold text-sm sm:text-base transition-all flex items-center gap-2.5 hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4 text-[#E5C17B]" />
                <span>Rencanakan Perjalanan ({savedTrips.length})</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Key Highlights Strip + Scroll Indicator */}
        <div
          style={{ animationDelay: '580ms' }}
          className="opacity-0 animate-fade-up relative z-10 max-w-7xl mx-auto w-full space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 sm:p-6 text-white hover:border-[#E5C17B]/40 transition-colors duration-500">
            <div className="group flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-[#C8963E]/20 text-[#E5C17B] shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Waves className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-sm sm:text-base">
                  Garis Pantai 1.105 Km
                </h3>
                <p className="text-xs sm:text-sm text-white/75 mt-0.5">
                  Puluhan pulau tropis, teluk lumba-lumba, dan titik selancar
                  internasional.
                </p>
              </div>
            </div>

            <div className="group flex items-start gap-3.5 sm:border-l sm:border-white/15 sm:pl-5">
              <div className="p-2.5 rounded-xl bg-[#0F5132]/40 text-emerald-300 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Trees className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-sm sm:text-base">
                  2 Taman Nasional Dunia
                </h3>
                <p className="text-xs sm:text-sm text-white/75 mt-0.5">
                  Konservasi Gajah Way Kambas & Hutan Hujan Bukit Barisan
                  Selatan.
                </p>
              </div>
            </div>

            <div className="group flex items-start gap-3.5 sm:border-l sm:border-white/15 sm:pl-5">
              <div className="p-2.5 rounded-xl bg-[#C8963E]/20 text-[#E5C17B] shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-sm sm:text-base">
                  Warisan Siger & Tapis
                </h3>
                <p className="text-xs sm:text-sm text-white/75 mt-0.5">
                  Kehangatan filosofi Piil Pesenggiri dan cita rasa Kopi Robusta
                  terbaik.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Scroll Down Cue */}
          <div className="hidden sm:flex justify-center">
            <button
              onClick={() => scrollToSection('destinasi')}
              aria-label="Gulir ke Destinasi"
              className="group flex flex-col items-center gap-1.5 text-white/65 hover:text-[#E5C17B] transition-colors"
            >
              <span className="text-[10px] uppercase tracking-[0.25em] font-medium">
                Gulir Eksplorasi
              </span>
              <span className="w-5 h-8 rounded-full border border-white/35 group-hover:border-[#E5C17B] flex justify-center pt-1.5 transition-colors">
                <span className="w-1 h-2 rounded-full bg-[#E5C17B] animate-scroll-wheel" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          C. FEATURED DESTINATIONS (DESTINASI UNGGULAN + FILTER & MODAL)
      ====================================================================== */}
      <section
        id="destinasi"
        ref={destinasiSectionRef}
        className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF7F2] via-[#F4EFE6] to-[#FAF7F2] border-t border-[#082F49]/8 overflow-hidden"
      >
        {/* Ultra-Subtle Topographic Elevation Contour Overlay & Soft Editorial Light Pools */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-topographic-contours opacity-[0.045]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[34rem] h-[34rem] rounded-full bg-[radial-gradient(circle,rgba(200,150,62,0.09),transparent_68%)] animate-float-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-16 -left-32 w-[36rem] h-[36rem] rounded-full bg-[radial-gradient(circle,rgba(15,81,50,0.07),transparent_68%)] animate-float-reverse"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Section Header with Scroll Reveal */}
          <div
            className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 transition-all duration-700 ease-out ${
              destinasiVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C8963E] block mb-2">
                Destinasi Pilihan
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#082F49] leading-tight">
                Pesona Ikonik di Penjuru Lampung
              </h2>
              <p className="text-slate-600 mt-3 text-base sm:text-lg">
                Temukan keajaiban alam pesisir, pulau eksotis, gunung berapi
                legendaris, hingga suaka konservasi satwa langka.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari destinasi atau kabupaten..."
                className="w-full pl-11 pr-9 py-3 rounded-full bg-white border border-slate-200/90 text-sm text-[#082F49] placeholder:text-slate-400 focus:outline-none focus:border-[#082F49] focus:ring-4 focus:ring-[#C8963E]/15 shadow-sm transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Hapus pencarian"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Interactive Category Filter Pills with Staggered Reveal */}
          <div
            style={{ transitionDelay: '120ms' }}
            className={`flex flex-wrap items-center gap-2.5 mb-10 transition-all duration-700 ease-out ${
              destinasiVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-6'
            }`}
          >
            {[
              'Semua',
              'Pantai & Pulau',
              'Alam & Petualangan',
              'Satwa & Konservasi'
            ].map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 transform hover:-translate-y-0.5 ${
                    active
                      ? 'bg-[#082F49] text-white shadow-md scale-[1.03]'
                      : 'bg-white text-slate-700 hover:bg-[#082F49]/10 border border-slate-200/80'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Destinations Cards Grid */}
          {filteredDestinations.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/70">
              <Compass className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-[#082F49]">
                Destinasi tidak ditemukan
              </h3>
              <p className="text-slate-500 text-sm mt-1">
                Coba gunakan kata kunci lain atau atur ulang filter kategori.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('Semua');
                  setSearchQuery('');
                }}
                className="mt-4 px-5 py-2.5 rounded-full bg-[#082F49] text-white text-sm font-semibold"
              >
                Tampilkan Semua Destinasi
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
              {filteredDestinations.map((dest, idx) => {
                const saved = isSavedInTrip(dest.id);
                const cardDelay = `${150 + idx * 75}ms`;
                return (
                  <article
                    key={dest.id}
                    style={{
                      transitionDelay: destinasiVisible ? cardDelay : '0ms'
                    }}
                    className={`group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-[0_22px_45px_-14px_rgba(8,47,73,0.22)] border border-slate-200/60 hover:border-[#C8963E]/60 transition-all duration-700 ease-out flex flex-col justify-between transform hover:-translate-y-2 ${
                      destinasiVisible
                        ? 'opacity-100 translate-y-0 scale-100'
                        : 'opacity-0 translate-y-10 scale-[0.97]'
                    }`}
                  >
                    <div>
                      {/* Card Image Container */}
                      <div className="relative h-60 overflow-hidden bg-slate-200">
                        <img
                          src={dest.image}
                          alt={dest.name}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />

                        {/* Diagonal Luxury Shimmer Sweep */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full animate-shimmer-sweep"
                        />

                        {/* Category Badge */}
                        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#082F49]/85 backdrop-blur-md text-white text-[11px] font-semibold tracking-wide">
                          {dest.category}
                        </span>

                        {/* Quick Save to Trip Button */}
                        <button
                          onClick={() => toggleTripItem(dest)}
                          title={
                            saved
                              ? 'Hapus dari Rencana Wisata'
                              : 'Simpan ke Rencana Wisata'
                          }
                          className={`absolute top-3.5 right-3.5 p-2 rounded-full backdrop-blur-md transition-all duration-300 transform hover:scale-110 active:scale-95 ${
                            saved
                              ? 'bg-[#C8963E] text-white shadow-md'
                              : 'bg-white/85 text-[#082F49] hover:bg-white'
                          }`}
                        >
                          <Heart
                            className={`w-4 h-4 transition-transform duration-300 ${
                              saved ? 'fill-current scale-110' : ''
                            }`}
                          />
                        </button>

                        {/* Location Overlay */}
                        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center gap-1.5 text-white/95 text-xs font-medium">
                          <MapPin className="w-3.5 h-3.5 text-[#E5C17B] shrink-0" />
                          <span className="truncate">{dest.regency}</span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-5">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <h3 className="font-serif-editorial text-2xl font-bold text-[#082F49] group-hover:text-[#0F5132] transition-colors leading-snug">
                            {dest.name}
                          </h3>
                        </div>

                        <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                          {dest.shortDesc}
                        </p>
                      </div>
                    </div>

                    {/* Card Footer Action */}
                    <div className="relative px-5 pb-5 pt-2 flex items-center justify-between border-t border-slate-100">
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#C8963E]" />
                        {dest.duration}
                      </span>

                      <button
                        onClick={() => setActiveDestination(dest)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#082F49] group-hover:text-[#C8963E] transition-colors"
                      >
                        <span>Lihat Detail</span>
                        <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>

                      {/* Bottom Expanding Gold Accent Line */}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full bg-gradient-to-r from-[#082F49] via-[#C8963E] to-emerald-600 transition-all duration-500"
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          D. ABOUT LAMPUNG (TENTANG LAMPUNG — EDITORIAL STORYTELLING)
      ====================================================================== */}
      <section
        id="tentang"
        ref={tentangSectionRef}
        className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FDFBF7] via-[#F9F5EE] to-[#FDFBF7] text-[#082F49] border-t border-[#082F49]/8 overflow-hidden"
      >
        {/* Subtle Woven Tapis Gold Filigree Watermark & Architectural Vertical Grid Hairlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-1/2 bg-tapis-weave opacity-[0.035]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 max-w-7xl mx-auto border-x border-[#082F49]/[0.05]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 -left-24 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(200,150,62,0.08),transparent_70%)] animate-float-slow"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Visual Collage with Slide-In Reveal & Hover Zoom */}
            <div
              className={`lg:col-span-5 space-y-4 transition-all duration-1000 ease-out ${
                tentangVisible
                  ? 'opacity-100 translate-x-0 scale-100'
                  : 'opacity-0 -translate-x-10 scale-95'
              }`}
            >
              <div className="group relative rounded-3xl overflow-hidden shadow-2xl border border-[#C8963E]/25 aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1000&q=80"
                  alt="Pesona Alam dan Budaya Lampung"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#082F49]/95 via-[#082F49]/25 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-[#082F49]/80 backdrop-blur-md border border-[#E5C17B]/35 transform transition-transform duration-500 group-hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-2">
                    <LampungLogo className="h-9 w-10" />
                    <span className="text-xs uppercase tracking-widest text-[#E5C17B] font-bold">
                      Piil Pesenggiri
                    </span>
                  </div>
                  <p className="text-sm text-white/90 leading-relaxed">
                    Falsafah hidup masyarakat Lampung yang menjunjung tinggi
                    kehormatan, keterbukaan terhadap tamu (Nengah Nyappur), dan
                    gotong royong.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Editorial Story & Interactive Tabs with Slide-In Reveal */}
            <div
              style={{ transitionDelay: '160ms' }}
              className={`lg:col-span-7 space-y-6 transition-all duration-1000 ease-out ${
                tentangVisible
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 translate-x-10'
              }`}
            >
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C8963E] block">
                Mengenal Provinsi Lampung
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#082F49] leading-tight">
                Gerbang Selatan Sumatera dengan Kekayaan Alam & Budaya Agung
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Berada di ujung selatan Pulau Sumatera dan berbatasan langsung
                dengan Selat Sunda, Samudra Hindia, serta Laut Jawa, Lampung
                memiliki bentang alam yang lengkap—mulai dari gugusan pulau
                tropis, pegunungan Bukit Barisan, hingga hutan hujan konservasi
                berkelas dunia.
              </p>

              {/* Interactive Knowledge Tabs */}
              <div className="pt-2">
                <div className="flex flex-wrap gap-2 border-b border-[#082F49]/10 pb-4">
                  {[
                    { id: 'alam', label: 'Alam & Geografi', icon: Compass },
                    { id: 'budaya', label: 'Budaya & Kain Tapis', icon: Award },
                    { id: 'kuliner', label: 'Kuliner & Kopi Khas', icon: Utensils }
                  ].map((tab) => {
                    const IconComp = tab.icon;
                    const isActive = aboutTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setAboutTab(tab.id)}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-[#082F49] text-white shadow-md'
                            : 'bg-white text-slate-700 border border-slate-200/80 hover:border-[#C8963E]'
                        }`}
                      >
                        <IconComp className="w-4 h-4 text-[#C8963E]" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab Panels with Smooth Fade-Up Key Transition */}
                <div
                  key={aboutTab}
                  className="mt-6 bg-white/90 backdrop-blur-xs border border-[#C8963E]/20 shadow-sm rounded-2xl p-6 sm:p-7 animate-fade-up"
                >
                  {aboutTab === 'alam' && (
                    <div className="space-y-4">
                      <h3 className="font-serif-editorial text-2xl font-bold text-[#082F49]">
                        Pertemuan Tiga Perairan & Pegunungan Vulkanik
                      </h3>
                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        Lampung dikelilingi Teluk Lampung, Teluk Semangka, dan
                        Samudra Hindia. Keunikan geografis ini menciptakan
                        kontras lanskap luar biasa: laut tenang berterumbu karang
                        di pesisir timur-selatan serta ombak besar dan tebing
                        dramatis di pesisir barat (Krui).
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                        <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#082F49]/8">
                          <span className="block text-2xl font-bold text-[#C8963E]">
                            15
                          </span>
                          <span className="text-xs text-slate-600">
                            Kabupaten & Kota
                          </span>
                        </div>
                        <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#082F49]/8">
                          <span className="block text-2xl font-bold text-[#C8963E]">
                            132+
                          </span>
                          <span className="text-xs text-slate-600">
                            Pulau Kecil & Besar
                          </span>
                        </div>
                        <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#082F49]/8 col-span-2 sm:col-span-1">
                          <span className="block text-2xl font-bold text-[#C8963E]">
                            45 Menit
                          </span>
                          <span className="text-xs text-slate-600">
                            Penerbangan dari Jakarta
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {aboutTab === 'budaya' && (
                    <div className="space-y-4">
                      <h3 className="font-serif-editorial text-2xl font-bold text-[#082F49]">
                        Mahkota Siger & Sulam Benang Emas Kain Tapis
                      </h3>
                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        Masyarakat adat Lampung terdiri dari dua kelompok besar:
                        Lampung Pepadun dan Lampung Sai Batin. Identitas visual
                        tertingginya tercermin pada Mahkota Siger berlapis emas
                        dan Kain Tapis—kain tenun tradisional bersulam benang
                        emas yang melambangkan kemuliaan, kesabaran, dan
                        keluhuran budi pekerti.
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700 pt-1">
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#C8963E]" />
                          Tari Sigeh Penguten (Tari Penyambutan)
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#C8963E]" />
                          Festival Krakatau & Budaya Sekura
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#C8963E]" />
                          Rumah Adat Nuwo Sesat
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#C8963E]" />
                          Sentra Tenun Tapis Negeri Katon
                        </li>
                      </ul>
                    </div>
                  )}

                  {aboutTab === 'kuliner' && (
                    <div className="space-y-4">
                      <h3 className="font-serif-editorial text-2xl font-bold text-[#082F49]">
                        Tradisi Nyeruit & Aroma Kopi Robusta Lampung
                      </h3>
                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        Wisata ke Lampung belum lengkap tanpa menikmati tradisi{' '}
                        <strong className="text-[#082F49]">Nyeruit</strong>—menyantap ikan bakar sungai
                        yang dipadukan sambal terasi, tempoyak (fermentasi
                        durian), dan lalapan segar. Lampung juga dikenal sebagai
                        salah satu penghasil Kopi Robusta terbaik di Nusantara.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                        <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#082F49]/8">
                          <p className="font-semibold text-sm text-[#082F49]">
                            Seruit & Pindang Baung
                          </p>
                          <p className="text-xs text-slate-600 mt-1">
                            Hidangan ikan segar kaya rempah nusantara.
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#082F49]/8">
                          <p className="font-semibold text-sm text-[#082F49]">
                            Kopi Robusta Liwa
                          </p>
                          <p className="text-xs text-slate-600 mt-1">
                            Cita rasa cokelat pekat dari lereng Bukit Barisan.
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#082F49]/8">
                          <p className="font-semibold text-sm text-[#082F49]">
                            Keripik Pisang & Engkak
                          </p>
                          <p className="text-xs text-slate-600 mt-1">
                            Oleh-oleh ikonik khas Bandar Lampung.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          E. EXPERIENCE SECTION (5 PILAR PENGALAMAN WISATA)
      ====================================================================== */}
      <section
        id="pengalaman"
        ref={experienceSectionRef}
        className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#041826] text-white overflow-hidden"
      >
        {/* Multi-Dimensional Midnight Abyssal Ocean & Tropical Emerald Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(10,61,92,0.95)_0%,rgba(6,35,56,0.92)_48%,rgba(4,24,38,1)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-constellation-grid opacity-70"
        />
        {/* Soft Golden Horizon Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#E5C17B]/50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[48rem] h-64 rounded-full bg-[radial-gradient(ellipse,rgba(200,150,62,0.14),transparent_70%)] blur-2xl"
        />

        {/* Floating Ambient Gold & Emerald Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-gradient-to-br from-[#C8963E]/20 via-[#E5C17B]/10 to-transparent blur-3xl animate-float-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-20 w-96 h-96 rounded-full bg-gradient-to-tl from-[#0F5132]/30 via-[#0A3D5C]/20 to-transparent blur-3xl animate-float-reverse"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 right-12 w-3 h-3 rounded-full bg-[#E5C17B]/45 animate-float-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1/4 left-10 w-2.5 h-2.5 rounded-full bg-emerald-400/40 animate-float-reverse"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Scroll-Triggered Header Reveal */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span
              className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#E5C17B] mb-2 transition-all duration-700 ease-out ${
                experienceVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-6'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E5C17B]" />
              <span>Kurasi Pengalaman</span>
            </span>

            <h2
              style={{ transitionDelay: '100ms' }}
              className={`font-serif-editorial text-3xl sm:text-5xl font-bold text-white transition-all duration-700 ease-out ${
                experienceVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-7'
              }`}
            >
              Ragam Petualangan di Lampung
            </h2>

            <p
              style={{ transitionDelay: '200ms' }}
              className={`text-white/75 mt-3 text-base transition-all duration-700 ease-out ${
                experienceVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-7'
              }`}
            >
              Pilih gaya perjalanan Anda—mulai dari ketenangan bahari, ekspedisi
              vulkanik, konservasi satwa, hingga eksplorasi budaya dan kuliner.
            </p>
          </div>

          {/* Staggered Animated Experience Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {EXPERIENCES_DATA.map((exp, idx) => {
              const IconComponent = exp.icon;
              const isDimmed =
                hoveredExperienceId !== null && hoveredExperienceId !== exp.id;
              const staggerDelay = `${100 + idx * 100}ms`;

              return (
                <div
                  key={exp.id}
                  onClick={() => handleExperienceClick(exp)}
                  onMouseEnter={() => setHoveredExperienceId(exp.id)}
                  onMouseLeave={() => setHoveredExperienceId(null)}
                  style={{
                    transitionDelay: experienceVisible ? staggerDelay : '0ms'
                  }}
                  className={`group cursor-pointer relative rounded-3xl overflow-hidden h-[25rem] shadow-md hover:shadow-[0_22px_45px_-12px_rgba(8,47,73,0.45)] border border-white/20 hover:border-[#E5C17B]/75 flex flex-col justify-end p-6 text-white transform transition-all duration-700 ease-out hover:-translate-y-2.5 ${
                    experienceVisible
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-12 scale-95'
                  } ${isDimmed ? 'lg:opacity-85' : 'opacity-100'}`}
                >
                  {/* Background Image with Smooth Parallax Zoom */}
                  <img
                    src={exp.image}
                    alt={exp.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />

                  {/* Layered Ocean & Emerald Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#082F49] via-[#082F49]/60 to-black/15 group-hover:from-[#062338] group-hover:via-[#082F49]/72 transition-colors duration-500" />

                  {/* Ambient Glowing Corner Orb inside Card */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#E5C17B]/20 blur-2xl opacity-40 group-hover:opacity-90 group-hover:scale-125 transition-all duration-700"
                  />

                  {/* Diagonal Light Shimmer Sweep on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full animate-shimmer-sweep"
                  />

                  {/* Card Content */}
                  <div className="relative z-10 space-y-2.5 transform transition-transform duration-500 group-hover:-translate-y-1">
                    {/* Icon Badge with Ripple Ring & Spring Rotation */}
                    <div className="relative w-12 h-12 mb-1">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-2xl bg-[#E5C17B]/50 opacity-0 animate-icon-ripple"
                      />
                      <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#C8963E] to-[#a67828] text-white flex items-center justify-center shadow-lg border border-white/25 transform transition-all duration-500 ease-out group-hover:scale-110 group-hover:rotate-6">
                        <IconComponent className="w-5 h-5" />
                      </div>
                    </div>

                    <span className="block text-[11px] uppercase tracking-widest text-[#E5C17B] font-semibold transition-colors duration-300 group-hover:text-[#f8dfa8]">
                      {exp.subtitle}
                    </span>

                    <h3 className="font-serif-editorial text-2xl font-bold leading-snug">
                      {exp.title}
                    </h3>

                    <p className="text-xs text-white/80 leading-relaxed line-clamp-3 group-hover:text-white/95 transition-colors duration-300">
                      {exp.description}
                    </p>

                    {/* Interactive Action CTA */}
                    <div className="pt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5C17B] group-hover:text-white transition-colors duration-300">
                      <span>Lihat Destinasi Terkait</span>
                      <ChevronRight className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1.5" />
                    </div>
                  </div>

                  {/* Animated Bottom Gold Accent Progress Bar */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-white/10"
                  >
                    <div className="h-full w-0 group-hover:w-full bg-gradient-to-r from-[#C8963E] via-[#E5C17B] to-emerald-400 transition-all duration-500 ease-out" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          F. GALLERY (GALERI VISUAL LAMPUNG + LIGHTBOX MODAL)
      ====================================================================== */}
      <section
        id="galeri"
        ref={galeriSectionRef}
        className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#F6F1E9] via-[#FAF7F2] to-[#F4EFE6] border-t border-[#C8963E]/15 overflow-hidden"
      >
        {/* Architectural Gallery Framing Lines & Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 max-w-7xl mx-auto border-x border-[#082F49]/[0.05]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 right-1/4 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(200,150,62,0.08),transparent_70%)] animate-float-slow"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div
            className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 transition-all duration-700 ease-out ${
              galeriVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C8963E] block mb-2">
                Jendela Visual
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#082F49]">
                Galeri Keindahan Lampung
              </h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base max-w-md">
              Klik pada setiap bingkai foto untuk menikmati detail visual layar
              penuh dari berbagai penjuru Provinsi Lampung.
            </p>
          </div>

          {/* Bento Masonry Grid with Staggered Reveal & Shimmer */}
          <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[240px] gap-5">
            {GALLERY_DATA.map((photo, index) => {
              const photoDelay = `${100 + index * 90}ms`;
              return (
                <div
                  key={photo.id}
                  onClick={() => setLightboxIndex(index)}
                  style={{
                    transitionDelay: galeriVisible ? photoDelay : '0ms'
                  }}
                  className={`group relative rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl border border-transparent hover:border-[#E5C17B]/60 transition-all duration-700 ease-out transform hover:-translate-y-1.5 ${
                    photo.span
                  } ${
                    galeriVisible
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-10 scale-95'
                  }`}
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#082F49]/90 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                  {/* Light Shimmer Sweep */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-shimmer-sweep"
                  />

                  <div className="absolute top-4 right-4 p-2.5 rounded-full bg-white/15 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300">
                    <Camera className="w-4 h-4" />
                  </div>

                  <div className="absolute bottom-4 left-5 right-5 text-white transform transition-transform duration-500 group-hover:-translate-y-1">
                    <span className="text-[11px] uppercase tracking-wider text-[#E5C17B] font-semibold">
                      {photo.category}
                    </span>
                    <h3 className="font-serif-editorial text-xl font-bold leading-snug">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-white/80 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#E5C17B]" />
                      {photo.location}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          G. TRAVEL GATEWAY & CONTACT INQUIRY SECTION
      ====================================================================== */}
      <section
        id="kontak"
        ref={kontakSectionRef}
        className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#EFE9DF] via-[#F7F3EC] to-[#FAF7F2] border-t border-[#082F49]/8 overflow-hidden"
      >
        {/* Subtle Topographic & Coastal Gradient Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-topographic-contours opacity-[0.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 w-[30rem] h-[30rem] rounded-full bg-[radial-gradient(circle,rgba(8,47,73,0.07),transparent_70%)] animate-float-reverse"
        />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Practical Travel Access to Lampung with Slide-In Reveal */}
          <div
            className={`lg:col-span-5 space-y-6 transition-all duration-800 ease-out ${
              kontakVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-10'
            }`}
          >
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#0F5132] block">
              Akses & Informasi Wisata
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#082F49] leading-tight">
              Mudah Dijangkau dari Mana Saja
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Sebagai pintu gerbang utama Pulau Sumatera, Lampung terhubung
              dengan akses udara, laut, dan jaringan Jalan Tol Trans Sumatera
              yang modern.
            </p>

            <div className="space-y-4 pt-2">
              <div className="group flex items-start gap-4 p-4 rounded-2xl bg-white/85 backdrop-blur-md border border-[#082F49]/10 hover:border-[#C8963E]/60 shadow-xs hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
                <div className="p-3 rounded-xl bg-[#082F49] text-[#E5C17B] shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Plane className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#082F49] text-sm">
                    Bandara Internasional Radin Inten II (TKG)
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Penerbangan langsung 45 menit dari Jakarta (CGK) serta
                    koneksi dari kota-kota besar di Indonesia.
                  </p>
                </div>
              </div>

              <div className="group flex items-start gap-4 p-4 rounded-2xl bg-white/85 backdrop-blur-md border border-[#082F49]/10 hover:border-[#0F5132]/50 shadow-xs hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
                <div className="p-3 rounded-xl bg-[#0F5132] text-white shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Ship className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#082F49] text-sm">
                    Pelabuhan Eksekutif Bakauheni
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Penyeberangan kapal feri eksekutif dari Merak melintasi
                    Selat Sunda dan terhubung langsung ke Tol Bakauheni–Terbanggi
                    Besar.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Tourism Inquiry Form with Slide-In Reveal */}
          <div
            style={{ transitionDelay: '150ms' }}
            className={`lg:col-span-7 transition-all duration-800 ease-out ${
              kontakVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-[#C8963E]/20 shadow-lg hover:shadow-xl transition-shadow duration-500">
              <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#082F49]">
                Konsultasi & Informasi Perjalanan
              </h3>
              <p className="text-slate-600 text-sm mt-1.5 mb-6">
                Butuh rekomendasi rute wisata, pemandu lokal, atau informasi
                event budaya Lampung? Kirimkan pertanyaan Anda.
              </p>

              {contactSubmitted ? (
                <div className="bg-white rounded-2xl p-8 text-center border border-emerald-200 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-[#0F5132] flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif-editorial text-2xl font-bold text-[#082F49]">
                    Terima Kasih, Tabik Pun!
                  </h4>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Pesan Anda telah kami terima. Tim Informasi Pariwisata
                    Lampung akan segera menghubungi email Anda dengan panduan
                    perjalanan terbaik.
                  </p>
                  <button
                    onClick={() => setContactSubmitted(false)}
                    className="mt-2 px-5 py-2.5 rounded-full bg-[#082F49] text-white text-xs font-semibold"
                  >
                    Kirim Pertanyaan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#082F49] mb-1.5">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, name: e.target.value })
                        }
                        placeholder="Masukkan nama Anda"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#082F49]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#082F49] mb-1.5">
                        Alamat Email
                      </label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            email: e.target.value
                          })
                        }
                        placeholder="nama@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#082F49]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#082F49] mb-1.5">
                        Estimasi Waktu Kunjungan
                      </label>
                      <input
                        type="date"
                        value={contactForm.travelDate}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            travelDate: e.target.value
                          })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#082F49]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#082F49] mb-1.5">
                        Minat Wisata Utama
                      </label>
                      <select
                        value={contactForm.interest}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            interest: e.target.value
                          })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#082F49]"
                      >
                        <option value="islands-marine">Wisata Pulau & Bahari</option>
                        <option value="krakatau-nature">Ekspedisi Krakatau & Alam</option>
                        <option value="way-kambas">Konservasi Way Kambas</option>
                        <option value="surfing">Surfing Tanjung Setia Krui</option>
                        <option value="culture-food">Wisata Budaya & Kuliner</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#082F49] mb-1.5">
                      Pesan atau Rencana Perjalanan
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          message: e.target.value
                        })
                      }
                      placeholder="Ceritakan destinasi yang ingin Anda kunjungi atau jumlah peserta..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#082F49]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#082F49] hover:bg-[#0B3C5D] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all"
                  >
                    <Send className="w-4 h-4 text-[#E5C17B]" />
                    <span>Kirim Permintaan Informasi</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          H. FOOTER
      ====================================================================== */}
      <footer className="relative bg-[#03121D] text-white pt-16 pb-10 px-4 sm:px-6 lg:px-8 border-t border-[#C8963E]/30 overflow-hidden">
        {/* Golden Siger/Tapis Geometric Horizon Border & Obsidian Ocean Depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#E5C17B] to-transparent opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tapis-weave opacity-[0.025]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[50rem] h-56 rounded-full bg-[radial-gradient(ellipse,rgba(15,81,50,0.22),rgba(8,47,73,0.15)_50%,transparent_75%)] blur-2xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <LampungLogo className="h-10 w-11" />
                <div>
                  <span className="block font-serif-editorial text-xl font-bold tracking-wide sm:text-2xl">
                    Jelajah Lampung Weh
                  </span>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#E5C17B]">
                    The Crown of Sumatra
                  </span>
                </div>
              </div>
              <p className="text-sm text-white/70 leading-relaxed">
                Portal promosi resmi pesona alam, bahari, konservasi, dan
                warisan budaya Provinsi Lampung — Sang Bumi Ruwa Jurai.
              </p>
            </div>

            {/* Navigation Column */}
            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider text-[#E5C17B] mb-4">
                Navigasi
              </h4>
              <ul className="space-y-2.5 text-sm text-white/75">
                {[
                  { label: 'Beranda', id: 'beranda' },
                  { label: 'Destinasi Unggulan', id: 'destinasi' },
                  { label: 'Tentang Lampung', id: 'tentang' },
                  { label: 'Pengalaman Wisata', id: 'pengalaman' },
                  { label: 'Galeri Visual', id: 'galeri' }
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="hover:text-[#E5C17B] transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular Spots Column */}
            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider text-[#E5C17B] mb-4">
                Destinasi Populer
              </h4>
              <ul className="space-y-2.5 text-sm text-white/75">
                {DESTINATIONS_DATA.slice(0, 5).map((dest) => (
                  <li key={dest.id}>
                    <button
                      onClick={() => setActiveDestination(dest)}
                      className="hover:text-[#E5C17B] transition-colors text-left"
                    >
                      {dest.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info Column */}
            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider text-[#E5C17B] mb-4">
                Pusat Informasi Wisata
              </h4>
              <ul className="space-y-3 text-sm text-white/75">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E5C17B] shrink-0 mt-1" />
                  <span>
                    Jl. Jend. Sudirman No. 29, Enggal, Kota Bandar Lampung,
                    Lampung 35118
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#E5C17B] shrink-0" />
                  <span>(0721) 261-430 • Layanan Wisata</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#E5C17B] shrink-0" />
                  <span>info@visitlampung.id</span>
                </li>
              </ul>

              {/* Social Links */}
              <div className="flex items-center gap-3 mt-5">
                {[
                  { label: 'Instagram', href: '#kontak' },
                  { label: 'YouTube', href: '#kontak' },
                  { label: 'Portal Resmi', href: '#beranda' }
                ].map((soc) => (
                  <button
                    key={soc.label}
                    onClick={() => scrollToSection(soc.href.replace('#', ''))}
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#C8963E] text-xs font-medium transition-colors"
                  >
                    {soc.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
            <p>
              © {new Date().getFullYear()} Visit Lampung — Pesona Pariwisata
              Provinsi Lampung. Seluruh hak cipta dilindungi.
            </p>
            <p className="text-[#E5C17B]/80 font-medium">
              Tabik Pun • Sang Bumi Ruwa Jurai
            </p>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          MODAL 1: DESTINATION DETAIL MODAL
      ====================================================================== */}
      {activeDestination && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start sm:items-center justify-center p-4 overflow-y-auto"
          onClick={() => setActiveDestination(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl my-8 animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Hero Image */}
            <div className="relative h-64 sm:h-80">
              <img
                src={activeDestination.image}
                alt={activeDestination.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#082F49] via-[#082F49]/30 to-transparent" />

              <button
                onClick={() => setActiveDestination(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/50 hover:bg-black/75 text-white transition-colors"
                aria-label="Tutup Detail"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-5 left-6 right-6 text-white">
                <span className="inline-block px-3 py-1 rounded-full bg-[#C8963E] text-xs font-bold mb-2">
                  {activeDestination.category}
                </span>
                <h3 className="font-serif-editorial text-3xl sm:text-4xl font-bold">
                  {activeDestination.name}
                </h3>
                <p className="text-sm text-white/85 flex items-center gap-1.5 mt-1">
                  <MapPin className="w-4 h-4 text-[#E5C17B]" />
                  {activeDestination.regency}
                </p>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#0F5132] mb-1">
                  {activeDestination.tagline}
                </p>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {activeDestination.fullDesc}
                </p>
              </div>

              {/* Practical Meta Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 bg-[#FAF7F2] p-4 rounded-2xl border border-slate-200/70">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold block">
                    Waktu Terbaik
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#082F49] mt-0.5 block">
                    {activeDestination.bestTime}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold block">
                    Rekomendasi Durasi
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#082F49] mt-0.5 block">
                    {activeDestination.duration}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold block">
                    Estimasi Akses/Tiket
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#082F49] mt-0.5 block">
                    {activeDestination.ticketEstimate}
                  </span>
                </div>
              </div>

              {/* Activity Highlights */}
              <div>
                <h4 className="font-bold text-sm text-[#082F49] mb-3">
                  Aktivitas & Daya Tarik Utama:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeDestination.highlights.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 text-sm text-slate-700 bg-slate-50 px-3.5 py-2.5 rounded-xl border border-slate-100"
                    >
                      <Sparkles className="w-4 h-4 text-[#C8963E] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Footer CTA */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
                <button
                  onClick={() => toggleTripItem(activeDestination)}
                  className={`flex-1 sm:flex-initial px-6 py-3.5 rounded-full font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                    isSavedInTrip(activeDestination.id)
                      ? 'bg-[#0F5132] text-white'
                      : 'bg-[#C8963E] hover:bg-[#b5832f] text-white shadow-md'
                  }`}
                >
                  {isSavedInTrip(activeDestination.id) ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Tersimpan di Rencana Wisata</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Tambahkan ke Rencana Perjalanan</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    setActiveDestination(null);
                    setTripDrawerOpen(true);
                  }}
                  className="px-5 py-3.5 rounded-full border border-slate-300 text-[#082F49] hover:bg-slate-50 text-sm font-semibold"
                >
                  Lihat Rencana ({savedTrips.length})
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 2: GALLERY LIGHTBOX VIEWER
      ====================================================================== */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="self-end mb-3 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white"
              aria-label="Tutup Galeri"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative w-full rounded-2xl overflow-hidden bg-black shadow-2xl">
              <img
                src={GALLERY_DATA[lightboxIndex].image}
                alt={GALLERY_DATA[lightboxIndex].title}
                className="w-full max-h-[72vh] object-contain mx-auto"
              />

              {/* Prev / Next Navigation */}
              <button
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + GALLERY_DATA.length) %
                      GALLERY_DATA.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/55 hover:bg-black/80 text-white"
                aria-label="Foto Sebelumnya"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % GALLERY_DATA.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/55 hover:bg-black/80 text-white"
                aria-label="Foto Berikutnya"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="mt-4 text-center text-white">
              <span className="text-xs uppercase tracking-widest text-[#E5C17B] font-semibold">
                {GALLERY_DATA[lightboxIndex].category} •{' '}
                {lightboxIndex + 1} / {GALLERY_DATA.length}
              </span>
              <h3 className="font-serif-editorial text-2xl font-bold mt-0.5">
                {GALLERY_DATA[lightboxIndex].title}
              </h3>
              <p className="text-sm text-white/75">
                {GALLERY_DATA[lightboxIndex].location}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          DRAWER: INTERACTIVE TRIP PLANNER (RENCANA PERJALANAN)
      ====================================================================== */}
      {tripDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end"
          onClick={() => setTripDrawerOpen(false)}
        >
          <div
            className="bg-[#FAF7F2] w-full max-w-md h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-[#082F49] text-[#E5C17B]">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif-editorial text-2xl font-bold text-[#082F49]">
                      Rencana Perjalanan
                    </h3>
                    <p className="text-xs text-slate-500">
                      Simpan destinasi impian Anda di Lampung
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setTripDrawerOpen(false)}
                  className="p-2 rounded-full hover:bg-slate-200/70 text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Saved Items List */}
              <div className="py-5 space-y-3">
                {savedTrips.length === 0 ? (
                  <div className="text-center py-12 px-4 bg-white rounded-2xl border border-slate-200/70">
                    <MapPin className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-[#082F49] text-sm">
                      Belum ada destinasi dipilih
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Klik ikon hati atau tombol "Tambahkan ke Rencana" pada
                      kartu destinasi untuk menyusun rute liburan Anda.
                    </p>
                    <button
                      onClick={() => {
                        setTripDrawerOpen(false);
                        scrollToSection('destinasi');
                      }}
                      className="mt-4 px-5 py-2.5 rounded-full bg-[#082F49] text-white text-xs font-semibold"
                    >
                      Pilih Destinasi
                    </button>
                  </div>
                ) : (
                  savedTrips.map((item, idx) => (
                    <div
                      key={item.id}
                      className="bg-white p-3.5 rounded-2xl border border-slate-200/80 flex items-center gap-3.5 shadow-xs"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#C8963E]">
                          Hari ke-{idx + 1} • {item.duration}
                        </span>
                        <h4 className="font-bold text-sm text-[#082F49] truncate">
                          {item.name}
                        </h4>
                        <p className="text-xs text-slate-500 truncate">
                          {item.regency}
                        </p>
                      </div>
                      <button
                        onClick={() => toggleTripItem(item)}
                        className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
                        title="Hapus dari daftar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Drawer Footer Actions */}
            {savedTrips.length > 0 && (
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-600 bg-white px-4 py-3 rounded-xl border border-slate-200/70">
                  <span>Total Destinasi Terpilih:</span>
                  <span className="font-bold text-[#082F49]">
                    {savedTrips.length} Destinasi
                  </span>
                </div>

                <button
                  onClick={handleCopyItinerary}
                  className="w-full py-3.5 rounded-full bg-[#082F49] hover:bg-[#0B3C5D] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <Share2 className="w-4 h-4 text-[#E5C17B]" />
                  <span>Salin Ringkasan Rencana Wisata</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
    </LocalizedContent>
  );
}