import { useState, useEffect } from "react";

function App() {
  const [url, setUrl] = useState("");
  const [mediaInfo, setMediaInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [downloading, setDownloading] = useState(false);
  const [open, setOpen] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState("en");

  // Language translations
  const translations = {
    en: {
      navTitle: "Insta Downloader",
      features: "Features",
      services: "Services",
      faq: "FAQ",
      placeholder: "Paste Instagram URL here (reel, post, or story)",
      fetch: "Fetch Media",
      fetching: "Fetching...",
      download: "⬇️ Download Now",
      downloading: "Downloading...",
      preview: "Media Preview",
      noPreview: "No preview available",
      errorInvalidUrl:
        "Please enter a valid Instagram URL (reel, post, or story)",
      errorEmptyUrl: "Please enter an Instagram URL",
      heroTitle: "Instagram Video Downloader",
      heroSubtitle:
        "Download Instagram Reels, Posts, and Stories in High Quality",
      featuresTitle: "Features",
      servicesTitle: "🌟 Our Services",
      faqTitle: "❔ Frequently Asked Questions",
      copyright: "© 2025 Instagram Downloader. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      likes: "Likes",
      comments: "Comments",
      timestamp: "Posted on",
      views: "Views",
    },
    hi: {
      navTitle: "इंस्टा डाउनलोडर",
      features: "विशेषताएं",
      services: "सेवाएं",
      faq: "सवाल-जवाब",
      placeholder: "इंस्टाग्राम URL यहाँ पेस्ट करें (रील, पोस्ट, या स्टोरी)",
      fetch: "मीडिया लाएं",
      fetching: "लाया जा रहा है...",
      download: "⬇️ अभी डाउनलोड करें",
      downloading: "डाउनलोड हो रहा है...",
      preview: "मीडिया पूर्वावलोकन",
      noPreview: "कोई पूर्वावलोकन उपलब्ध नहीं",
      errorInvalidUrl:
        "कृपया एक वैध इंस्टाग्राम URL दर्ज करें (रील, पोस्ट, या स्टोरी)",
      errorEmptyUrl: "कृपया एक इंस्टाग्राम URL दर्ज करें",
      heroTitle: "इंस्टाग्राम वीडियो डाउनलोडर",
      heroSubtitle:
        "उच्च गुणवत्ता में इंस्टाग्राम रील्स, पोस्ट्स और स्टोरीज़ डाउनलोड करें",
      featuresTitle: "विशेषताएं",
      servicesTitle: "🌟 हमारी सेवाएं",
      faqTitle: "❔ अक्सर पूछे जाने वाले सवाल",
      copyright: "© 2025 इंस्टाग्राम डाउनलोडर। सभी अधिकार सुरक्षित।",
      privacy: "गोपनीयता नीति",
      terms: "सेवा की शर्तें",
      likes: "लाइक्स",
      comments: "कमेंट्स",
      timestamp: "पोस्ट की तारीख",
      views: "व्यूज",
    },
    es: {
      navTitle: "Descargador de Insta",
      features: "Características",
      services: "Servicios",
      faq: "Preguntas Frecuentes",
      placeholder: "Pega la URL de Instagram aquí (reel, post o story)",
      fetch: "Obtener Media",
      fetching: "Obteniendo...",
      download: "⬇️ Descargar Ahora",
      downloading: "Descargando...",
      preview: "Vista Previa del Media",
      noPreview: "No hay vista previa disponible",
      errorInvalidUrl:
        "Por favor ingresa una URL válida de Instagram (reel, post o story)",
      errorEmptyUrl: "Por favor ingresa una URL de Instagram",
      heroTitle: "Descargador de Videos de Instagram",
      heroSubtitle:
        "Descarga Reels, Posts y Stories de Instagram en Alta Calidad",
      featuresTitle: "Características",
      servicesTitle: "🌟 Nuestros Servicios",
      faqTitle: "❔ Preguntas Frecuentes",
      copyright:
        "© 2025 Descargador de Instagram. Todos los derechos reservados.",
      privacy: "Política de Privacidad",
      terms: "Términos de Servicio",
      likes: "Me gusta",
      comments: "Comentarios",
      timestamp: "Publicado el",
      views: "Vistas",
    },
    fr: {
      navTitle: "Téléchargeur Insta",
      features: "Fonctionnalités",
      services: "Services",
      faq: "FAQ",
      placeholder: "Collez l'URL Instagram ici (reel, post ou story)",
      fetch: "Récupérer le Média",
      fetching: "Récupération...",
      download: "⬇️ Télécharger Maintenant",
      downloading: "Téléchargement...",
      preview: "Aperçu du Média",
      noPreview: "Aucun aperçu disponible",
      errorInvalidUrl:
        "Veuillez entrer une URL Instagram valide (reel, post ou story)",
      errorEmptyUrl: "Veuillez entrer une URL Instagram",
      heroTitle: "Téléchargeur de Vidéos Instagram",
      heroSubtitle:
        "Téléchargez Reels, Posts et Stories Instagram en Haute Qualité",
      featuresTitle: "Fonctionnalités",
      servicesTitle: "🌟 Nos Services",
      faqTitle: "❔ Questions Fréquentes",
      copyright: "© 2025 Téléchargeur Instagram. Tous droits réservés.",
      privacy: "Politique de Confidentialité",
      terms: "Conditions d'Utilisation",
      likes: "J'aime",
      comments: "Commentaires",
      timestamp: "Publié le",
      views: "Vues",
    },
    de: {
      navTitle: "Insta Downloader",
      features: "Funktionen",
      services: "Dienstleistungen",
      faq: "FAQ",
      placeholder: "Instagram-URL hier einfügen (Reel, Post oder Story)",
      fetch: "Media Abrufen",
      fetching: "Wird abgerufen...",
      download: "⬇️ Jetzt Herunterladen",
      downloading: "Wird heruntergeladen...",
      preview: "Media-Vorschau",
      noPreview: "Keine Vorschau verfügbar",
      errorInvalidUrl:
        "Bitte geben Sie eine gültige Instagram-URL ein (Reel, Post oder Story)",
      errorEmptyUrl: "Bitte geben Sie eine Instagram-URL ein",
      heroTitle: "Instagram Video Downloader",
      heroSubtitle:
        "Laden Sie Instagram Reels, Posts und Stories in Hoher Qualität Herunter",
      featuresTitle: "Funktionen",
      servicesTitle: "🌟 Unsere Dienstleistungen",
      faqTitle: "❔ Häufig Gestellte Fragen",
      copyright: "© 2025 Instagram Downloader. Alle Rechte vorbehalten.",
      privacy: "Datenschutzrichtlinie",
      terms: "Nutzungsbedingungen",
      likes: "Likes",
      comments: "Kommentare",
      timestamp: "Veröffentlicht am",
      views: "Aufrufe",
    },
    ar: {
      navTitle: "تحميل إنستغرام",
      features: "الميزات",
      services: "الخدمات",
      faq: "الأسئلة الشائعة",
      placeholder: "الصق رابط إنستغرام هنا (ريل، منشور، أو قصة)",
      fetch: "جلب المحتوى",
      fetching: "جاري الجلب...",
      download: "⬇️ تحميل الآن",
      downloading: "جاري التحميل...",
      preview: "معاينة المحتوى",
      noPreview: "لا توجد معاينة متاحة",
      errorInvalidUrl: "يرجى إدخال رابط إنستغرام صالح (ريل، منشور، أو قصة)",
      errorEmptyUrl: "يرجى إدخال رابط إنستغرام",
      heroTitle: "تحميل فيديو إنستغرام",
      heroSubtitle: "حمل ريلات ومنشورات وقصص إنستغرام بجودة عالية",
      featuresTitle: "الميزات",
      servicesTitle: "🌟 خدماتنا",
      faqTitle: "❔ الأسئلة الشائعة",
      copyright: "© 2025 تحميل إنستغرام. جميع الحقوق محفوظة.",
      privacy: "سياسة الخصوصية",
      terms: "شروط الخدمة",
      likes: "الإعجابات",
      comments: "التعليقات",
      timestamp: "نشر في",
      views: "المشاهدات",
    },
  };

  const t = translations[language];

  // Auto-fetch when URL changes (with debounce)
  useEffect(() => {
    if (url && isValidInstagramUrl(url)) {
      const timer = setTimeout(() => {
        handleFetch();
      }, 1000); // 1 second debounce

      return () => clearTimeout(timer);
    }
  }, [url]);

  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
  };

  const handleFetch = async () => {
    if (!url) {
      setError(t.errorEmptyUrl);
      return;
    }

    if (!isValidInstagramUrl(url)) {
      setError(t.errorInvalidUrl);
      return;
    }

    setLoading(true);
    setError("");
    setMediaInfo(null);

    try {
      const endpoint = `http://localhost:5000/instagram?url=${encodeURIComponent(
        url
      )}`;
      console.log(endpoint);

      const res = await fetch(endpoint);
      const contentType = res.headers.get("content-type") || "";
      const data = contentType.includes("application/json")
        ? await res.json()
        : await res.text();

      if (res.ok && data && data.success) {
        setMediaInfo(data);
        setError("");
      } else {
        const message =
          (typeof data === "object" && data.error) ||
          (typeof data === "string" && data) ||
          "Failed to fetch media. The content might be private or the URL incorrect.";

        setError(message);
        setMediaInfo(null);
      }
    } catch (err) {
      setError(
        "Failed to fetch media. Please check your connection and make sure the backend server is running."
      );
      setMediaInfo(null);
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!url || !mediaInfo?.mediaUrl) {
      setError("Please fetch media first before downloading.");
      return;
    }

    setDownloading(true);
    const downloadUrl = `http://localhost:5000/instagram/download?url=${encodeURIComponent(
      url
    )}`;

    const link = document.createElement("a");
    link.href = downloadUrl;
    link.setAttribute("download", "instagram_media");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => setDownloading(false), 2000);
  };

  const isValidInstagramUrl = (url) => {
    return /^(https?:\/\/)?(www\.)?instagram\.com\/(p|reel|stories|tv)\/.+$/.test(
      url
    );
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch (err) {
      console.error("Failed to read clipboard: ", err);
    }
  };

  // Format timestamp function
  const formatTimestamp = (timestamp) => {
    if (!timestamp) return "";

    try {
      const date = new Date(timestamp);
      return date.toLocaleDateString(language, {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (error) {
      return timestamp;
    }
  };

  // Format number with commas
  const formatNumber = (num) => {
    if (!num && num !== 0) return "0";
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600 text-white">
      {/* Navigation */}
      <nav className="bg-gradient-to-r from-[#1f4037] to-[#99f2c8] shadow-lg fixed w-full top-0 z-50">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <a className="text-white text-2xl font-bold tracking-wide" href="#">
            <i className="fab fa-instagram mr-2"></i>
            {t.navTitle}
            
          </a>

          <button
            className="lg:hidden p-2 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

          <div className="hidden lg:flex lg:items-center">
            <ul className="flex flex-col lg:flex-row lg:space-x-6">
              <li>
                <a
                  href="#features"
                  className="block px-3 py-2 text-white text-lg hover:text-yellow-400 transition-colors duration-300 "
                >
                  {t.features}
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="block px-3 py-2 text-white text-lg hover:text-yellow-400 transition-colors duration-300"
                >
                  {t.services}
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="block px-3 py-2 text-white text-lg hover:text-yellow-400 transition-colors duration-300"
                >
                  {t.faq}
                </a>
              </li>
            </ul>

            <select
              value={language}
              onChange={handleLanguageChange}
              className="ml-4 px-3 py-2 rounded-sm border-0 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              <option value="en">🇺🇸 English</option>
              <option value="hi">🇮🇳 Hindi</option>
              <option value="es">🇪🇸 Spanish</option>
              <option value="fr">🇫🇷 French</option>
              <option value="de">🇩🇪 German</option>
              <option value="ar">🇸🇦 Arabic</option>
            </select>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden bg-[#1a352e] animate-slideDown">
            <div className="container mx-auto px-6 py-4">
              <ul className="space-y-3">
                <li>
                  <a
                    href="#features"
                    className="block px-3 py-2 text-white text-lg hover:text-yellow-400 transition-colors duration-300"
                  >
                    <i className="fas fa-star mr-2"></i>
                    {t.features}
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="block px-3 py-2 text-white text-lg hover:text-yellow-400 transition-colors duration-300"
                  >
                    <i className="fas fa-cogs mr-2"></i>
                    {t.services}
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="block px-3 py-2 text-white text-lg hover:text-yellow-400 transition-colors duration-300"
                  >
                    <i className="fas fa-question-circle mr-2"></i>
                    {t.faq}
                  </a>
                </li>
              </ul>

              <div className="mt-4">
                <select
                  value={language}
                  onChange={handleLanguageChange}
                  className="w-full px-3 py-2 rounded-sm border-0 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                >
                  <option value="en">🇺🇸 English</option>
                  <option value="hi">🇮🇳 Hindi</option>
                  <option value="es">🇪🇸 Spanish</option>
                  <option value="fr">🇫🇷 French</option>
                  <option value="de">🇩🇪 German</option>
                  <option value="ar">🇸🇦 Arabic</option>
                </select>
              </div>

              <div className="mt-6 pt-4 border-t border-green-600">
                <p className="text-green-300 text-sm text-center">
                  Download Instagram content easily
                </p>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-8">
            <div className="flex flex-wrap justify-center gap-2 bg-white/10 rounded-xl p-3 shadow max-w-full">
              {[
                { icon: "bi-play-circle", label: "Video" },
                { icon: "bi-image", label: "Photo" },
                { icon: "bi-clock-history", label: "Story" },
                { icon: "bi-film", label: "Reels" },
                { icon: "bi-tv", label: "IGTV" },
              ].map((item, index) => (
                <button
                  key={index}
                  className="flex items-center gap-2 text-white px-4 py-2 md:px-5 md:py-3 rounded-md hover:bg-white/20 transition text-sm md:text-base"
                >
                  <i className={`bi bi-${item.icon} text-lg md:text-xl`}></i>
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold my-6 leading-tight text-center">
            {t.heroTitle}
          </h1>

          <p className="text-lg sm:text-xl opacity-90 mb-8 max-w-2xl mx-auto text-center">
            {t.heroSubtitle}
          </p>

          {/* Download Form */}
          <div className="bg-white backdrop-blur-md w-[75%] m-auto rounded-xl p-3 shadow-xl">
            <div className="flex flex-col md:flex-row justify-center items-center gap-4">
              <input
                type="text"
                placeholder={t.placeholder}
                className="w-full p-4 text-xl rounded-lg focus:outline-none text-gray-800"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              <button
                onClick={handlePaste}
                className="w-full md:w-40 bg-pink-600 text-white py-4 rounded-lg font-semibold hover:bg-pink-700 transition disabled:bg-pink-400"
              >
                <i className="fa-solid fa-paste"></i> Paste
              </button>

              <button
                onClick={handleFetch}
                disabled={loading}
                className="w-full md:w-40 bg-pink-600 text-white py-4 rounded-lg font-semibold hover:bg-pink-700 transition disabled:bg-pink-400"
              >
                {loading ? t.fetching : t.fetch}
              </button>
            </div>

            {error && (
              <div className="mt-6 text-center">
                <p className="text-red-100 bg-red-900/30 p-3 rounded-lg">
                  {error}
                </p>
              </div>
            )}

            {mediaInfo && (
              <div className="mt-6 p-4 bg-black/30 rounded-lg">
                <h3 className="text-white text-xl font-semibold mb-4 text-center">
                  {t.preview}
                </h3>

                {(mediaInfo.likes !== undefined ||
                  mediaInfo.comments !== undefined ||
                  mediaInfo.timestamp) && (
                  <div className="grid grid-cols-2  md:grid-cols-4 gap-4 mb-4 text-center">
                    {mediaInfo.likes !== undefined && (
                      <div className="bg-white/10 p-3 rounded-lg">
                        <div className="text-2xl font-bold text-yellow-400">
                          {formatNumber(mediaInfo.likes)}
                        </div>
                        <div className="text-sm">{t.likes}</div>
                      </div>
                    )}

                    {mediaInfo.comments !== undefined && (
                      <div className="bg-white/10 p-3 rounded-lg">
                        <div className="text-2xl font-bold text-green-400">
                          {formatNumber(mediaInfo.comments)}
                          {formatNumber(mediaInfo.view)}
                        </div>
                        <div className="text-sm">{t.comments}</div>
                      </div>
                    )}

                    {mediaInfo.views !== undefined && (
                      <div className="bg-white/10 p-3 rounded-lg">
                        <div className="text-2xl font-bold text-blue-400">
                          {formatNumber(mediaInfo.views)}
                        </div>
                        <div className="text-sm">{t.views}</div>
                      </div>
                    )}

                    {mediaInfo.timestamp && (
                      <div className="bg-white/10 p-3 rounded-lg">
                        <div className="text-lg font-bold text-purple-400">
                          {formatTimestamp(mediaInfo.timestamp)}
                        </div>
                        <div className="text-sm">{t.timestamp}</div>
                      </div>
                    )}
                  </div>
                )}
                <div className="flex justify-center mb-4">
                  {mediaInfo.type === "video" ? (
                    <video
                      src={mediaInfo.mediaUrl}
                      controls
                      className="max-w-full h-auto max-h-80 rounded-lg"
                    />
                  ) : mediaInfo.type === "image" ? (
                    <img
                      src={mediaInfo.mediaUrl}
                      alt="Instagram preview"
                      className="max-w-full h-auto max-h-80 rounded-lg"
                    />
                  ) : (
                    <div className="text-white text-center py-10">
                      {t.noPreview}
                    </div>
                  )}
                </div>

                <button
                  onClick={handleDownload}
                  disabled={downloading}
                  className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white py-3 rounded-lg font-semibold hover:from-green-600 hover:to-teal-700 transition disabled:from-green-300 disabled:to-teal-400 flex items-center justify-center"
                >
                  {downloading ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      {t.downloading}
                    </>
                  ) : (
                    t.download
                  )}
                </button>
                <ul></ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Rest of your components remain the same */}
      {/* Features Section */}
      <section id="features" className="py-16 bg-white text-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center text-3xl font-bold mb-12">
            {t.featuresTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                icon: "⚡",
                title: "Fast Download",
                desc: "Quick servers optimized for fast downloads.",
              },
              {
                icon: "📱",
                title: "Multi Device",
                desc: "Works seamlessly on mobile, tablet, desktop.",
              },
              {
                icon: "🔒",
                title: "Secure",
                desc: "No login required, fully private downloads.",
              },
              {
                icon: "💎",
                title: "High Quality",
                desc: "Preserve original video & photo quality.",
              },
            ].map((f, i) => (
              <div
                key={i}
                className="bg-gradient-to-tr from-green-500 to-teal-600 text-white text-center p-6 rounded-lg shadow hover:shadow-md transition transform hover:-translate-y-1"
              >
                <div className="text-4xl mb-3 p-2 w-16 h-16 rounded-full mx-auto bg-white/20 flex justify-center items-center">
                  {f.icon}
                </div>
                <h5 className="font-semibold mb-2 text-lg">{f.title}</h5>
                <p className="text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-gray-100 text-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center text-3xl font-bold mb-12">
            {t.servicesTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10 justify-items-center">
            {[
              { icon: "📹", title: "Video Downloader" },
              { icon: "📷", title: "Photo Downloader" },
              { icon: "🎬", title: "Reels & Stories Downloader" },
              { icon: "📺", title: "IGTV Downloader" },
              { icon: "🖼", title: "Carousel Downloader" },
            ].map((s, i) => (
              <div
                key={i}
                className="bg-gradient-to-tr from-green-500 to-teal-600 text-white text-center p-8 rounded-lg shadow hover:shadow-md transition transform hover:-translate-y-1 w-full max-w-sm"
              >
                <div className="text-5xl mb-4">{s.icon}</div>
                <h5 className="font-semibold text-xl">{s.title}</h5>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 bg-white text-gray-800">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-center text-3xl font-bold mb-12">{t.faqTitle}</h2>
          <div className="space-y-4">
            {[
              {
                q: "❓ Is it legal to download media?",
                a: "Downloading public media for personal use is allowed. Get creator permission for reuse.",
              },
              {
                q: "❓ Do I need to log in?",
                a: "No, you don't need to log in. Just paste the URL and download.",
              },
              {
                q: "❓ Is it possible to download content other than video on this website?",
                a: "Yes, absolutely! Our downloader allows free downloading of photos, videos, reels, and IGTV exclusively from Instagram.",
              },
              {
                q: "❓ Is it possible to Download Video and Photo from any Instagram user?",
                a: "Yes, you can download content from public Instagram accounts. We respect privacy and copyright, so downloading from private accounts is not possible.",
              },
              {
                q: "❓ What is the maximum quality of images and videos that can be downloaded from Instagram?",
                a: "The resolution depends on the original uploaded content. Typically, images are up to 1080x1350 pixels and videos are in high definition (720p).",
              },
              {
                q: "❓ Is it permissible to download Instagram Reels?",
                a: "Yes, you can download Reels for personal use as long as they are not used for commercial purposes.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="bg-gray-100 rounded-lg shadow overflow-hidden"
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full text-left px-6 py-4 font-semibold flex justify-between items-center hover:bg-gray-200 transition"
                >
                  {faq.q}
                  <span>{open === i ? "−" : "+"}</span>
                </button>
                {open === i && (
                  <div className="px-6 pb-4 text-gray-600">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>{t.copyright}</p>
          <p className="mt-2">
            <a href="#" className="text-blue-400 hover:underline">
              {t.privacy}
            </a>{" "}
            |{" "}
            <a href="#" className="text-blue-400 hover:underline">
              {t.terms}
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
