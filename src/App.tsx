import React, {useEffect, useMemo, useState} from 'react';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Menu,
  Search,
  Share2,
  X
} from 'lucide-react';
import {ArticleModal} from './components/ArticleModal';
import {ArticleVisual} from './components/ArticleVisual';
import {BrandLogoMark, WhatsAppOfficialIcon} from './components/BrandMark';
import {SocialShareBar} from './components/SocialShareBar';
import {
  type ArticleCategory,
  buildWhatsAppUrl,
  MASSAGE_ARTICLES,
  type MassageArticle,
  WHATSAPP_DISPLAY
} from './data/articles';

const HERO_IMAGE = '/src/assets/images/hero_casablanca_spa_1797548315716.jpg';

const CATEGORIES: Array<'Toutes' | ArticleCategory> = [
  'Toutes',
  'Relaxation & Détente',
  'Thérapeutique & Dos',
  'Rituels Marocains',
  'Maternité & Récupération'
];

const CASABLANCA_NEIGHBORHOODS = [
  'Maârif',
  'Racine',
  'Anfa',
  'Gauthier',
  'Ain Diab',
  'Bourgogne',
  'Californie',
  'Oasis',
  'Val Fleuri',
  'Casablanca Finance City',
  'Palmier',
  'Belvédère'
];

const FAQ_ITEMS = [
  {
    question: 'Les massages chez Massage Morih sont-ils exclusivement réservés aux femmes ?',
    answer:
      'Oui, sans aucune exception. Massage Morih est un sanctuaire et un service à domicile 100 % féminin à Casablanca. Chaque séance est réalisée par une praticienne qualifiée dans le respect absolu de votre pudeur et de votre tranquillité.'
  },
  {
    question: 'Comment prendre rendez-vous sur WhatsApp au +212 700 17 04 11 ?',
    answer:
      'Cliquez sur n’importe quel bouton officiel WhatsApp présent sur le site. Indiquez le soin souhaité, votre quartier à Casablanca et vos disponibilités : vous recevez une confirmation rapide et discrète.'
  },
  {
    question: 'Proposez-vous des massages à domicile à Casablanca ?',
    answer:
      'Oui. Notre annonce 10 est entièrement dédiée au massage privé à domicile partout à Casablanca (Anfa, Maârif, Racine, Gauthier, Ain Diab, Californie, Oasis, CFC, Bourgogne…). La praticienne apporte sa table confortable, du linge propre et des huiles bio.'
  },
  {
    question: 'Quelles huiles utilisez-vous pendant les soins ?',
    answer:
      'Nous travaillons exclusivement avec des huiles naturelles pressées à froid (argan bio du Maroc, amande douce, sésame) et des essences pures de fleur d’oranger, rose de Dadès ou eucalyptus selon vos préférences et besoins.'
  }
];

const ENGAGEMENTS = [
  {
    num: '01',
    title: 'Intimité 100 % féminine',
    body: 'Un cadre paisible et confidentiel conçu uniquement pour les femmes à Casablanca, sans passage mixte ni agitation.'
  },
  {
    num: '02',
    title: 'Huiles botaniques du Maroc',
    body: 'Argan biologique, amande douce, néroli et eau de rose sélectionnés pour nourrir la peau sans résidus synthétiques.'
  },
  {
    num: '03',
    title: 'Gestuelle experte sur mesure',
    body: 'Pression modulée à votre écoute, du drainage lymphatique léger à la décontraction profonde des trapèzes et lombaires.'
  },
  {
    num: '04',
    title: 'En espace calme ou chez vous',
    body: 'Accueillie sur rendez-vous au calme ou accompagnée directement à votre domicile partout à Casablanca.'
  }
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'Toutes' | ArticleCategory>('Toutes');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<MassageArticle | null>(null);
  const [expandedShareId, setExpandedShareId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImgError, setHeroImgError] = useState(false);

  // Deep-link support for /annonce/<slug> and #annonce-<slug>
  useEffect(() => {
    const syncFromUrl = () => {
      const {pathname, hash} = window.location;
      let slug = '';
      if (pathname.startsWith('/annonce/')) {
        slug = pathname.replace('/annonce/', '').replace(/\/$/, '');
      } else if (hash.startsWith('#annonce-')) {
        slug = hash.replace('#annonce-', '');
      }

      if (slug) {
        const found = MASSAGE_ARTICLES.find((a) => a.slug === slug);
        if (found) {
          setActiveArticle(found);
        }
      } else {
        setActiveArticle(null);
      }
    };

    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  const openArticle = (article: MassageArticle) => {
    setActiveArticle(article);
    window.history.pushState(null, '', `/annonce/${article.slug}`);
  };

  const closeArticle = () => {
    setActiveArticle(null);
    if (window.location.pathname.startsWith('/annonce/')) {
      window.history.pushState(null, '', '/');
    } else if (window.location.hash.startsWith('#annonce-')) {
      window.history.replaceState(null, '', '#annonces');
    }
  };

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MASSAGE_ARTICLES.filter((article) => {
      const matchesCat =
        selectedCategory === 'Toutes' || article.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.subtitle.toLowerCase().includes(q) ||
        article.neighborhood.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const handleNeighborhoodFilter = (district: string) => {
    setSelectedCategory('Toutes');
    setSearchQuery(district);
    const section = document.getElementById('annonces');
    section?.scrollIntoView({behavior: 'smooth'});
  };

  const generalWhatsAppUrl = buildWhatsAppUrl(
    'Bonjour Massage Morih, je souhaite prendre rendez-vous pour un massage féminin à Casablanca.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1A2421]">
      {/* TOP BAR — Strict 3-Zone Contract: Brand | 4 Single-Line Links | 1 Primary CTA */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E6E2D8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark + Custom Favicon Logo */}
          <a
            href="#accueil"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] rounded-lg"
          >
            <BrandLogoMark className="w-8 h-8 shrink-0" />
            <span className="font-display text-2xl font-semibold tracking-tight text-[#1A2421]">
              Massage Morih
            </span>
          </a>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#45524D]"
          >
            <a
              href="#engagements"
              className="hover:text-[#1B4D3E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Soins
            </a>
            <a
              href="#annonces"
              className="hover:text-[#1B4D3E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Annonces
            </a>
            <a
              href="#quartiers"
              className="hover:text-[#1B4D3E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Casablanca
            </a>
            <a
              href="#questions"
              className="hover:text-[#1B4D3E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Questions
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action (Official WhatsApp CTA) + Mobile Menu Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#25D366] text-[#0B2B1E] text-xs sm:text-sm font-semibold hover:bg-[#20BD5A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
            >
              <WhatsAppOfficialIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E6E2D8] bg-white text-[#1A2421] hover:bg-[#F3F1EC] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigation mobile"
            className="md:hidden border-t border-[#E6E2D8] bg-[#FAF9F6] px-4 py-4 space-y-2"
          >
            {[
              {href: '#engagements', label: 'Nos soins féminins'},
              {href: '#annonces', label: 'Les 10 annonces à Casablanca'},
              {href: '#quartiers', label: 'Quartiers couverts'},
              {href: '#questions', label: 'Questions fréquentes'}
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#1A2421] hover:bg-[#F3F1EC]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section id="accueil" className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-14 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Hero Copy */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div className="space-y-6">
                <p className="text-xs sm:text-sm font-medium tracking-wide text-[#5A6560]">
                  Casablanca · Exclusivement réservé aux femmes · Sur rendez-vous
                </p>

                <h1 className="font-display text-[clamp(2.35rem,4.3vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-[#1A2421] text-balance">
                  Votre sanctuaire de massage féminin à Casablanca
                </h1>

                <p className="text-base sm:text-lg text-[#45524D] leading-relaxed max-w-xl">
                  Massage Morih accueille et accompagne uniquement les femmes à travers des soins
                  relaxants à l’huile d’argan bio, rituels orientaux, massages thérapeutiques du dos
                  et séances privées à domicile partout à Casablanca.
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2">
                  <a
                    href={generalWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#25D366] text-[#0B2B1E] font-semibold text-sm sm:text-base shadow-sm hover:bg-[#20BD5A] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
                  >
                    <WhatsAppOfficialIcon className="w-5 h-5 shrink-0" />
                    <span>Réserver sur WhatsApp · {WHATSAPP_DISPLAY}</span>
                  </a>

                  <a
                    href="#annonces"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-[#D4CEC0] bg-white text-[#1A2421] font-medium text-sm sm:text-base hover:border-[#1B4D3E] hover:text-[#1B4D3E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
                  >
                    <span>Voir les 10 annonces</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <p className="mt-8 pt-6 border-t border-[#E6E2D8] text-xs sm:text-sm text-[#5A6560]">
                Praticienne diplômée · Maârif, Racine, Anfa, Ain Diab, Californie, Gauthier &amp; à domicile
              </p>
            </div>

            {/* Hero Visual */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-[#E6E2D8] bg-[#F3F1EC]">
                {!heroImgError ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Cabine de massage lumineuse et sereine réservée aux femmes chez Massage Morih à Casablanca"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full lg:h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-[#F3F1EC] to-[#E6E2D8]">
                    <BrandLogoMark className="w-14 h-14 mb-4" />
                    <p className="font-display text-2xl text-[#1A2421]">Massage Morih Casablanca</p>
                    <p className="text-sm text-[#5A6560] mt-1">Soins exclusivement féminins</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-Column Signature Strip Below Hero Split */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-[#E6E2D8] rounded-2xl bg-white divide-y lg:divide-y-0 lg:divide-x divide-[#E6E2D8]">
            <div className="p-5 sm:p-6">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#1B4D3E] tabular-nums">
                100 %
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#5A6560]">
                Clientèle &amp; praticienne uniquement féminines
              </p>
            </div>
            <div className="p-5 sm:p-6 border-l border-[#E6E2D8] lg:border-l-0">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#1B4D3E] tabular-nums">
                10 Annonces
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#5A6560]">
                Soins dédiés aux femmes à Casablanca
              </p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#1B4D3E] tabular-nums">
                7j / 7
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#5A6560]">
                Rendez-vous flexibles de 09h30 à 21h00
              </p>
            </div>
            <div className="p-5 sm:p-6 border-l border-[#E6E2D8] lg:border-l-0">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#1B4D3E] tabular-nums">
                Direct
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#5A6560]">
                Réservation immédiate via WhatsApp
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2: NOS ENGAGEMENTS (01-04 Editorial Rhythm) */}
        <section id="engagements" className="border-y border-[#E6E2D8] bg-[#F3F1EC]/70 py-16 lg:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-12 space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#1B4D3E]">
                Charte Massage Morih
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1A2421] text-balance">
                L’art du soin féminin pensé pour la sérénité des Casablancaises
              </h2>
              <p className="text-sm sm:text-base text-[#45524D] leading-relaxed">
                Chaque détail de votre séance privilégie la pudeur, l’hygiène irréprochable et
                la récupération réelle du corps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {ENGAGEMENTS.map((item) => (
                <div
                  key={item.num}
                  className="rounded-xl bg-[#FAF9F6] border border-[#E6E2D8] p-6 space-y-3"
                >
                  <span className="font-display text-2xl font-semibold text-[#B5945B] tabular-nums">
                    {item.num}.
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#1A2421]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#45524D] leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: LES 10 ARTICLES & ANNONCES DE MASSAGE À CASABLANCA */}
        <section id="annonces" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#1B4D3E]">
                Dossier Bien-Être · Casablanca
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1A2421] text-balance">
                Nos 10 articles &amp; annonces de massage pour femmes à Casablanca
              </h2>
              <p className="text-sm sm:text-base text-[#45524D]">
                Explorez nos dix protocoles spécialisés par besoin et par quartier, partagez vos
                annonces favorites sur vos réseaux sociaux et réservez en un clic sur WhatsApp.
              </p>
            </div>

            {/* Search Filter */}
            <div className="w-full lg:w-80">
              <label htmlFor="article-search" className="sr-only">
                Rechercher un massage ou un quartier à Casablanca
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#5A6560] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="article-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Quartier ou type de soin…"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E6E2D8] bg-white text-sm text-[#1A2421] placeholder:text-[#7B8580] focus:outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-[#1B4D3E]/15"
                />
              </div>
            </div>
          </div>

          {/* Interactive Category Filter Segmented Controls */}
          <div
            role="tablist"
            aria-label="Filtrer les annonces par spécialité"
            className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#F3F1EC] border border-[#E6E2D8] mb-10"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] ${
                    active
                      ? 'bg-[#1B4D3E] text-[#FAF9F6] shadow-xs'
                      : 'text-[#45524D] hover:text-[#1A2421] hover:bg-white/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Articles Grid */}
          {filteredArticles.length === 0 ? (
            <div className="rounded-2xl border border-[#E6E2D8] bg-white p-12 text-center space-y-4">
              <p className="font-display text-2xl text-[#1A2421]">
                Aucune annonce ne correspond à « {searchQuery} »
              </p>
              <p className="text-sm text-[#5A6560]">
                Réinitialisez les filtres pour retrouver l’ensemble de nos 10 annonces à Casablanca.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Toutes');
                  setSearchQuery('');
                }}
                className="inline-flex items-center px-4 py-2 rounded-lg bg-[#1B4D3E] text-white text-sm font-medium hover:bg-[#143B2F] transition-colors"
              >
                Afficher les 10 annonces
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredArticles.map((article) => {
                const isShareOpen = expandedShareId === article.id;

                return (
                  <article
                    key={article.id}
                    id={`card-${article.slug}`}
                    className="group flex flex-col rounded-2xl bg-white border border-[#E6E2D8] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    {/* Visual header */}
                    <button
                      type="button"
                      onClick={() => openArticle(article)}
                      className="text-left block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1B4D3E]"
                      aria-label={`Lire l’annonce ${article.number} : ${article.title}`}
                    >
                      <ArticleVisual article={article} aspectClass="aspect-[4/3]" />
                    </button>

                    {/* Content */}
                    <div className="flex-1 flex flex-col justify-between p-6 sm:p-7 space-y-5">
                      <div className="space-y-3">
                        {/* Zero-Pill Unboxed Metadata Line */}
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5A6560]">
                          <span className="font-semibold text-[#1B4D3E] tabular-nums">
                            Annonce {article.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{article.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.neighborhood}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{article.duration}</span>
                        </div>

                        <h3 className="font-display text-2xl font-semibold text-[#1A2421] leading-snug text-balance">
                          <button
                            type="button"
                            onClick={() => openArticle(article)}
                            className="text-left hover:text-[#1B4D3E] transition-colors focus-visible:outline-none focus-visible:underline"
                          >
                            {article.title}
                          </button>
                        </h3>

                        <p className="text-sm text-[#45524D] leading-relaxed">
                          {article.excerpt}
                        </p>
                      </div>

                      {/* Card Actions + Captivating Social Share Toggle */}
                      <div className="pt-4 border-t border-[#E6E2D8] space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2.5">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openArticle(article)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1B4D3E] text-[#FAF9F6] text-xs font-medium hover:bg-[#143B2F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
                            >
                              <span>Lire l’annonce</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>

                            <a
                              href={buildWhatsAppUrl(article.whatsappPrefill)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366]/15 text-[#0F5132] border border-[#25D366]/40 text-xs font-semibold hover:bg-[#25D366] hover:text-[#0B2B1E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
                            >
                              <WhatsAppOfficialIcon className="w-3.5 h-3.5 shrink-0" />
                              <span>Réserver</span>
                            </a>
                          </div>

                          <button
                            type="button"
                            onClick={() => setExpandedShareId(isShareOpen ? null : article.id)}
                            aria-expanded={isShareOpen}
                            aria-label={`Partager l’annonce ${article.number}`}
                            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] ${
                              isShareOpen
                                ? 'border-[#1B4D3E] bg-[#1B4D3E]/5 text-[#1B4D3E]'
                                : 'border-[#E6E2D8] bg-[#FAF9F6] text-[#45524D] hover:border-[#B5945B] hover:text-[#1A2421]'
                            }`}
                          >
                            <Share2 className="w-3.5 h-3.5 text-[#B5945B]" aria-hidden="true" />
                            <span>Partager</span>
                          </button>
                        </div>

                        {/* Inline Social Share Drawer on Card */}
                        {isShareOpen && (
                          <div className="pt-3 border-t border-dashed border-[#E6E2D8] flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs text-[#5A6560]">Diffuser sur :</span>
                            <SocialShareBar article={article} compact />
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* SECTION 4: QUARTIERS DE CASABLANCA & SEO LOCAL */}
        <section id="quartiers" className="border-t border-[#E6E2D8] bg-[#F3F1EC]/60 py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold tracking-wider text-[#1B4D3E]">
                Présence Locale Casablanca
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1A2421] text-balance">
                Un service féminin dans chaque quartier de Casablanca
              </h2>
              <p className="text-sm sm:text-base text-[#45524D] leading-relaxed">
                Cliquez sur un quartier ci-contre pour filtrer instantanément les annonces de
                massage associées ou écrivez-nous sur WhatsApp pour vérifier nos disponibilités du
                jour.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {CASABLANCA_NEIGHBORHOODS.map((district) => (
                <button
                  key={district}
                  type="button"
                  onClick={() => handleNeighborhoodFilter(district)}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-[#E6E2D8] text-left text-sm font-medium text-[#1A2421] hover:border-[#1B4D3E] hover:text-[#1B4D3E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#B5945B] shrink-0" aria-hidden="true" />
                  <span className="truncate">{district}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: FAQ & RÉSERVATION WHATSAPP */}
        <section id="questions" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#1B4D3E]">
                Informations Pratiques
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1A2421] text-balance">
                Questions fréquentes des clientes
              </h2>
              <p className="text-sm sm:text-base text-[#45524D] leading-relaxed">
                Besoin d’un renseignement particulier sur nos massages réservés aux femmes à
                Casablanca ? Notre ligne WhatsApp répond personnellement à chaque demande.
              </p>

              <div className="rounded-2xl bg-[#1B4D3E] text-[#FAF9F6] p-6 space-y-4">
                <p className="font-display text-2xl font-semibold">
                  Prise de rendez-vous directe
                </p>
                <p className="text-sm text-[#FAF9F6]/85">
                  Écrivez directement à Massage Morih au <strong className="tabular-nums">{WHATSAPP_DISPLAY}</strong>.
                </p>
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 w-full px-5 py-3 rounded-xl bg-[#25D366] text-[#0B2B1E] font-semibold text-sm hover:bg-[#20BD5A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <WhatsAppOfficialIcon className="w-5 h-5 shrink-0" />
                  <span>Démarrer une discussion WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E6E2D8] border-y border-[#E6E2D8]">
              {FAQ_ITEMS.map((item, idx) => {
                const open = openFaqIndex === idx;
                return (
                  <div key={item.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(open ? null : idx)}
                      aria-expanded={open}
                      className="w-full flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:text-[#1B4D3E]"
                    >
                      <span className="font-display text-xl sm:text-2xl font-semibold text-[#1A2421]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#5A6560] shrink-0 transition-transform duration-200 ${
                          open ? 'rotate-180 text-[#1B4D3E]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {open && (
                      <p className="mt-3 text-sm sm:text-base text-[#45524D] leading-relaxed pr-6">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* QUIET EDITORIAL FOOTER */}
      <footer className="border-t border-[#E6E2D8] bg-[#F3F1EC] py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <BrandLogoMark className="w-7 h-7" />
              <span className="font-display text-2xl font-semibold text-[#1A2421]">
                Massage Morih
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#5A6560]">
              Massages à Casablanca exclusivement réservés aux femmes · WhatsApp {WHATSAPP_DISPLAY}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-[#45524D]">
            <a href="#accueil" className="hover:text-[#1B4D3E] transition-colors">
              Accueil
            </a>
            <a href="#engagements" className="hover:text-[#1B4D3E] transition-colors">
              Soins
            </a>
            <a href="#annonces" className="hover:text-[#1B4D3E] transition-colors">
              10 Annonces
            </a>
            <a href="#quartiers" className="hover:text-[#1B4D3E] transition-colors">
              Casablanca
            </a>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#1B4D3E] hover:underline"
            >
              <WhatsAppOfficialIcon className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 pt-6 border-t border-[#E6E2D8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#5A6560]">
          <p>© {new Date().getFullYear()} Massage Morih — Casablanca, Maroc. Tous droits réservés.</p>
          <p>Service 100 % féminin · Hygiène &amp; confidentialité garanties</p>
        </div>
      </footer>

      {/* OFFICIAL FLOATING WHATSAPP CONTACT BUTTON */}
      <a
        href={generalWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Contacter Massage Morih sur WhatsApp au ${WHATSAPP_DISPLAY}`}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 sm:h-auto px-3.5 sm:px-5 sm:py-3 rounded-full bg-[#25D366] text-[#0B2B1E] shadow-lg ring-2 ring-white hover:bg-[#20BD5A] transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
      >
        <WhatsAppOfficialIcon className="w-6 h-6 shrink-0" />
        <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
          WhatsApp · Femmes uniquement
        </span>
      </a>

      {/* ARTICLE FULL-READER MODAL */}
      <ArticleModal article={activeArticle} onClose={closeArticle} />
    </div>
  );
}
