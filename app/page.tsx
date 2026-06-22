"use client";

import { useState, useEffect } from "react";
import {
  Car,
  Menu,
  X,
  ArrowRight,
  Check,
  Phone,
  Mail,
  MapPin,
  Clock,
  User,
  Calendar
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// --- DICCIONARIO DE TRADUCCIONES (i18n de Cliente) ---
const translations = {
  es: {
    navInicio: "Inicio",
    navClases: "Horarios y Permisos",
    navNosotros: "Sobre Nosotros",
    navInscribete: "¡Inscríbete!",

    heroWelcome: "Bienvenido a",
    heroTitle: "Autoescuela Cosmos",
    heroDesc: "Aprende a conducir a tu ritmo con nuestro método de enseñanza personalizado. Te acompañamos desde tu primera clase teórica hasta que consigas tu carnet de conducir.",
    heroBtnServices: "Ver Servicios",
    heroBtnContact: "Matricularse",

    clasesTag: "Formación Profesional",
    clasesTitle: "Nuestras Clases",
    clasesDesc: "Ofrecemos clases teóricas y prácticas totalmente personalizadas para obtener los permisos de conducir de las categorías <strong class='text-brand dark:text-brand-accent'>B, A1 y A2</strong>.",

    cardPracBadge: "Prácticas",
    cardPracTitle: "Clases Prácticas",
    cardPracDesc: "Aprende a circular de forma segura y eficiente. Nos adaptamos a tus necesidades con clases individuales de conducción real.",
    cardPracHours: "Disponibles de 7:00 a 21:00",

    cardTeoBadge: "Teóricas",
    cardTeoTitle: "Clases Teóricas",
    cardTeoDesc: "Prepara tu examen teórico en nuestras aulas con los mejores temarios actualizados y profesores expertos.",
    cardTeoMatinal: "Horario Matinal:",
    cardTeoMatinalInfo: "9:30 a 11:00 (excepto días de examen)",
    cardTeoTarde: "Horario Tarde:",
    cardTeoTardeInfo: "18:30 a 20:00 (Lunes a Jueves)",

    cardExamBadge: "Exámenes",
    cardExamTitle: "Exámenes de Tráfico",
    cardExamDesc: "Gestionamos tu presentación a las convocatorias de exámenes teóricos y prácticos de forma ágil y coordinada.",
    cardExamFooter: "Disponemos de las fechas de examen con meses de antelación (pueden variar según Tráfico).",
    cardExamSub: "Próximas Fechas",
    cardExamSubText: "Planificamos las convocatorias con meses de antelación",

    aboutTag: "Conócenos",
    aboutTitle: "Sobre Nosotros",
    aboutDesc: "Detrás de Autoescuela Cosmos hay un equipo comprometido con tu aprendizaje. Conoce a los profesionales que te acompañarán en la carretera.",
    aboutPhotoPlaceholder: "[Espacio para foto]",

    contactTag: "Contacto",
    contactTitle: "Ponte en contacto",
    contactDesc: "Escríbenos tus dudas o el carnet que te interesa y nos pondremos en contacto contigo lo antes posible.",
    contactSedeMontcada: "Sede Montcada i Reixac",
    contactSedeMollet: "Sede Mollet del Vallès",
    contactSedeMontcadaAddr: "Carrer Major, 71, 08110 Montcada i Reixac, Barcelona, España",
    contactSedeMolletAddr: "Avinguda Jaume I, 61, 08100 Mollet del Vallès, Barcelona, España",
    contactEmail: "Correo electrónico",

    formName: "Nombre completo",
    formNamePlaceholder: "Tu nombre",
    formPhone: "Teléfono",
    formPhonePlaceholder: "Ej: 600000000",
    formEmail: "Correo electrónico",
    formEmailPlaceholder: "ejemplo@correo.com",
    formMessage: "¿En qué podemos ayudarte?",
    formMessagePlaceholder: "Cuéntanos qué carnet te interesa...",
    formBtnSubmit: "Enviar Mensaje",
    formBtnSubmitting: "Enviando...",
    formSuccessTitle: "¡Mensaje recibido!",
    formSuccessDesc: "Te contactaremos muy pronto para iniciar tu camino hacia el carnet.",
    formSuccessBtn: "Enviar otro mensaje",
    formError: "Ha ocurrido un error al enviar el mensaje. Por favor, inténtalo de nuevo.",

    footerCopyright: "Autoescuela Cosmos. Todos los derechos reservados.",
    footerAviso: "Aviso Legal",
    footerPrivacidad: "Política de Privacidad"
  },
  ca: {
    navInicio: "Inici",
    navClases: "Horaris i Permisos",
    navNosotros: "Sobre Nosaltres",
    navInscribete: "Inscriu-te!",

    heroWelcome: "Benvingut a",
    heroTitle: "l'Autoescola Cosmos",
    heroDesc: "Aprèn a conduir al teu ritme amb el nostre mètode d'ensenyament personalitzat. T'acompanyem des de la teva primera classe teòrica fins que aconsegueixis el teu carnet de conduir.",
    heroBtnServices: "Veure Serveis",
    heroBtnContact: "Matricular-se",

    clasesTag: "Formació Professional",
    clasesTitle: "Les Nostres Classes",
    clasesDesc: "Oferim classes teòriques i pràctiques totalment personalitzades per obtenir els permisos de conduir de les categories <strong class='text-brand dark:text-brand-accent'>B, A1 i A2</strong>.",

    cardPracBadge: "Pràctiques",
    cardPracTitle: "Classes Pràctiques",
    cardPracDesc: "Aprèn a circular de manera segura i eficient. Ens adaptem a les teves necessitats amb classes individuals de conducció real.",
    cardPracHours: "Disponibles de 7:00 a 21:00",

    cardTeoBadge: "Teòriques",
    cardTeoTitle: "Classes Teòriques",
    cardTeoDesc: "Prepara el teu examen teòric a les nostres aules amb els millors temaris actualitzats i professors experts.",
    cardTeoMatinal: "Horari Matinal:",
    cardTeoMatinalInfo: "9:30 a 11:00 (excepte dies d'examen)",
    cardTeoTarde: "Horari Tarde:",
    cardTeoTardeInfo: "18:30 a 20:00 (Dilluns a Dijous)",

    cardExamBadge: "Exàmens",
    cardExamTitle: "Exàmens de Trànsit",
    cardExamDesc: "Gestionem la teva presentació a les convocatòries d'exàmens teòrics i pràctics de manera àgil i coordinada.",
    cardExamFooter: "Disposem de les dates d'examen amb mesos d'antelació (poden variar segons Trànsit).",
    cardExamSub: "Properes Dates",
    cardExamSubText: "Planifiquem les convocatòries amb mesos d'antelació",

    aboutTag: "Coneix-nos",
    aboutTitle: "Sobre Nosaltres",
    aboutDesc: "Darrere d'Autoescola Cosmos hi ha un equip compromès amb el teu aprenentatge. Coneix els professionals que t'acompanyaran a la carretera.",
    aboutPhotoPlaceholder: "[Espai per a foto]",

    contactTag: "Contacte",
    contactTitle: "Posa't en contacte",
    contactDesc: "Escriu-nos els teus dubtes o el carnet que t'interessa i ens posarem en contacte amb tu tan aviat com sigui possible.",
    contactSedeMontcada: "Seu Montcada i Reixac",
    contactSedeMollet: "Seu Mollet del Vallès",
    contactSedeMontcadaAddr: "Carrer Major, 71, 08110 Montcada i Reixac, Barcelona, Espanya",
    contactSedeMolletAddr: "Avinguda Jaume I, 61, 08100 Mollet del Vallès, Barcelona, Espanya",
    contactEmail: "Correu electrònic",

    formName: "Nom complet",
    formNamePlaceholder: "El teu nom",
    formPhone: "Telèfon",
    formPhonePlaceholder: "Ex: 600000000",
    formEmail: "Correu electrònic",
    formEmailPlaceholder: "exemple@correu.com",
    formMessage: "En què et podem ajudar?",
    formMessagePlaceholder: "Explica'ns quin carnet t'interessa...",
    formBtnSubmit: "Enviar Missatge",
    formBtnSubmitting: "Enviant...",
    formSuccessTitle: "Missatge rebut!",
    formSuccessDesc: "Et contactarem molt aviat per iniciar el teu camí cap al carnet.",
    formSuccessBtn: "Enviar un altre missatge",
    formError: "S'ha produït un error en enviar el missatge. Si us plau, torna-ho a intentar.",

    footerCopyright: "Autoescola Cosmos. Tots els drets reservats.",
    footerAviso: "Avís Legal",
    footerPrivacidad: "Política de Privacitat"
  }
};

export default function Home() {
  // --- ESTADOS DE LA APLICACIÓN ---
  const [lang, setLang] = useState<"es" | "ca">("es");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    mensaje: ""
  });

  // Detectar idioma del navegador de manera segura (evita fallos de hidratación en Next.js SSR)
  useEffect(() => {
    const browserLang = navigator.language.split("-")[0];
    if (browserLang === "ca") {
      setLang("ca");
    } else {
      setLang("es"); // Por defecto Castellano si no es catalán
    }
  }, []);

  const t = translations[lang];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.nombre,
          email: formData.email,
          phone: formData.telefono,
          message: formData.mensaje,
          subject: `Nuevo mensaje de contacto de ${formData.nombre} - Autoescuela Cosmos`,
          from_name: "Autoescuela Cosmos"
        })
      });

      const data = await response.json();

      if (data.success) {
        setFormSubmitted(true);
        setFormData({ nombre: "", email: "", telefono: "", mensaje: "" });
      } else {
        setSubmitError(data.message || t.formError);
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      setSubmitError(t.formError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">

      {/* --- MENÚ DE NAVEGACIÓN (Sticky Navbar) --- */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80">
        <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <img
              src="/assets/iconCosmos.png"
              alt="Logo Autoescuela Cosmos"
              className="h-9 w-9 rounded-md object-contain"
            />
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Autoescola<span className="text-brand dark:text-brand-accent">Cosmos</span>
            </span>
          </div>

          {/* Enlaces de Escritorio + Idioma */}
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
              <a href="#inicio" className="transition-colors hover:text-brand dark:hover:text-brand-accent">{t.navInicio}</a>
              <a href="#servicios" className="transition-colors hover:text-brand dark:hover:text-brand-accent">{t.navClases}</a>
              <a href="#nosotros" className="transition-colors hover:text-brand dark:hover:text-brand-accent">{t.navNosotros}</a>
            </nav>

            <span className="h-4 w-px bg-slate-200 dark:bg-slate-800" />

            {/* Selector de idioma con diseño premium tipo pestañas */}
            <div className="flex items-center gap-0.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800 text-xs font-bold shadow-inner">
              <button
                onClick={() => setLang("es")}
                className={`rounded-md px-2 py-1 transition-all ${lang === "es"
                  ? "bg-white text-brand shadow-xs dark:bg-slate-950"
                  : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                  }`}
              >
                ES
              </button>
              <button
                onClick={() => setLang("ca")}
                className={`rounded-md px-2.5 py-1 transition-all ${lang === "ca"
                  ? "bg-white text-brand shadow-xs dark:bg-slate-950"
                  : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                  }`}
              >
                CA
              </button>
            </div>

            <a
              href="#contacto"
              className={buttonVariants({ variant: "default", size: "sm" })}
            >
              {t.navInscribete}
            </a>
          </div>

          {/* Botones Derecha Móvil (Idioma + Menú) */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Selector de idioma móvil */}
            <div className="flex items-center gap-0.5 rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800 text-[10px] font-bold">
              <button
                onClick={() => setLang("es")}
                className={`rounded-md px-1.5 py-0.5 transition-all ${lang === "es"
                  ? "bg-white text-brand shadow-xs dark:bg-slate-950"
                  : "text-slate-400"
                  }`}
              >
                ES
              </button>
              <button
                onClick={() => setLang("ca")}
                className={`rounded-md px-1.5 py-0.5 transition-all ${lang === "ca"
                  ? "bg-white text-brand shadow-xs dark:bg-slate-950"
                  : "text-slate-400"
                  }`}
              >
                CA
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-md p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Menú Móvil Desplegable */}
        {mobileMenuOpen && (
          <div className="border-b border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 md:hidden">
            <nav className="flex flex-col gap-4 text-base font-medium">
              <a
                href="#inicio"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-slate-700 hover:text-brand dark:text-slate-300 dark:hover:text-brand-accent"
              >
                {t.navInicio}
              </a>
              <a
                href="#servicios"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-slate-700 hover:text-brand dark:text-slate-300 dark:hover:text-brand-accent"
              >
                {t.navClases}
              </a>
              <a
                href="#nosotros"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-slate-700 hover:text-brand dark:text-slate-300 dark:hover:text-brand-accent"
              >
                {t.navNosotros}
              </a>
              <a
                href="#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className={buttonVariants({ className: "w-full mt-2" })}
              >
                {t.navInscribete}
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* --- CONTENIDO PRINCIPAL (Secciones / Vistas) --- */}
      <main className="flex-1">

        {/* APARTADO 1: INICIO (HOME) */}
        <section
          id="inicio"
          className="relative min-h-[60vh] flex items-center py-16 md:py-24 px-4 overflow-hidden border-b border-slate-100 dark:border-slate-900 bg-slate-50 dark:bg-slate-950"
        >
          {/* Fondo estético */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(100%_60%_at_50%_0%,rgba(232,93,4,0.06)_0,rgba(255,255,255,0)_100%)] dark:bg-[radial-gradient(100%_60%_at_50%_0%,rgba(232,93,4,0.12)_0,rgba(0,0,0,0)_100%)]" />

          <div className="container mx-auto max-w-7xl">
            <div className="grid gap-12 md:grid-cols-12 md:items-center">

              {/* Columna de Texto */}
              <div className="space-y-6 md:col-span-7 text-center md:text-left">
                <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                  {t.heroWelcome} <span className="bg-gradient-to-r from-brand to-brand-accent bg-clip-text text-transparent">{t.heroTitle}</span>
                </h1>
                <p className="max-w-2xl mx-auto md:mx-0 text-lg text-slate-600 dark:text-slate-300 sm:text-xl leading-relaxed">
                  {t.heroDesc}
                </p>
                <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <a
                    href="#servicios"
                    className={buttonVariants({ size: "lg", className: "w-full sm:w-auto px-8" })}
                  >
                    {t.heroBtnServices}
                  </a>
                  <a
                    href="#contacto"
                    className={buttonVariants({ size: "lg", variant: "outline", className: "w-full sm:w-auto px-8" })}
                  >
                    {t.heroBtnContact}
                  </a>
                </div>
              </div>

              {/* Columna de la Imagen (Banner logoCosmos.jpg) */}
              <div className="md:col-span-5 flex justify-center">
                <div className="relative group overflow-hidden rounded-2xl border border-slate-200/60 bg-white p-2 shadow-xl dark:border-slate-800/60 dark:bg-slate-900 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
                  <img
                    src="/assets/logoCosmos.jpg"
                    alt="Banner Autoescuela Cosmos"
                    className="rounded-xl w-full h-auto object-contain max-h-[380px]"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* APARTADO 2: HORARIOS Y PERMISOS (NUESTRAS CLASES) */}
        <section
          id="servicios"
          className="min-h-screen flex items-center py-20 px-4 border-b border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-900"
        >
          <div className="container mx-auto max-w-7xl space-y-16">

            {/* Cabecera del apartado */}
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-brand dark:text-brand-accent">
                {t.clasesTag}
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {t.clasesTitle}
              </h2>
              <p
                className="text-lg text-slate-600 dark:text-slate-400"
                dangerouslySetInnerHTML={{ __html: t.clasesDesc }}
              />
            </div>

            {/* Grid de 3 Tarjetas con imágenes y horarios */}
            <div className="grid gap-8 md:grid-cols-3">

              {/* Tarjeta 1: Clases Prácticas */}
              <div className="group rounded-2xl border border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/40 overflow-hidden shadow-xs hover:shadow-md transition-all">
                <div className="relative aspect-[4/5] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <img
                    src="/assets/clases-practicas.jpg"
                    alt={t.cardPracTitle}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 text-xs font-bold uppercase tracking-wider bg-brand text-white px-2.5 py-1 rounded-md">
                    {t.cardPracBadge}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t.cardPracTitle}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t.cardPracDesc}
                  </p>
                  <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800/80 text-xs font-semibold text-brand dark:text-brand-accent flex items-center gap-1.5">
                    <Clock className="h-4 w-4 shrink-0" />
                    <span>{t.cardPracHours}</span>
                  </div>
                </div>
              </div>

              {/* Tarjeta 2: Clases Teóricas */}
              <div className="group rounded-2xl border border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/40 overflow-hidden shadow-xs hover:shadow-md transition-all">
                <div className="relative aspect-[4/5] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <img
                    src="/assets/clases-teoricas.jpg"
                    alt={t.cardTeoTitle}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 text-xs font-bold uppercase tracking-wider bg-brand-accent text-slate-950 px-2.5 py-1 rounded-md">
                    {t.cardTeoBadge}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t.cardTeoTitle}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t.cardTeoDesc}
                  </p>
                  <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800/80 text-xs text-slate-500 space-y-1">
                    <p className="flex justify-between gap-1">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{t.cardTeoMatinal}</span>
                      <span className="text-right">{t.cardTeoMatinalInfo}</span>
                    </p>
                    <p className="flex justify-between gap-1">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{t.cardTeoTarde}</span>
                      <span className="text-right">{t.cardTeoTardeInfo}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Tarjeta 3: Exámenes */}
              <div className="group rounded-2xl border border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/40 overflow-hidden shadow-xs hover:shadow-md transition-all">
                <div className="relative aspect-[4/5] w-full bg-gradient-to-br from-brand/10 to-brand-accent/5 dark:from-brand/20 dark:to-transparent overflow-hidden flex flex-col items-center justify-center p-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white dark:bg-brand-hover shadow-lg shadow-brand/20 transition-transform duration-300 group-hover:scale-110">
                    <Calendar className="h-8 w-8" />
                  </div>
                  <span className="mt-4 text-xs font-bold uppercase tracking-wider text-brand dark:text-brand-accent">
                    {t.cardExamSub}
                  </span>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 max-w-[200px]">
                    {t.cardExamSubText}
                  </p>

                  <span className="absolute bottom-4 left-4 text-xs font-bold uppercase tracking-wider bg-slate-800 text-white px-2.5 py-1 rounded-md">
                    {t.cardExamBadge}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t.cardExamTitle}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t.cardExamDesc}
                  </p>
                  <p className="text-[11px] text-slate-400 leading-relaxed italic border-t border-slate-200/60 dark:border-slate-800/80 pt-2">
                    {t.cardExamFooter}
                  </p>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* APARTADO 3: SOBRE NOSOTROS */}
        <section
          id="nosotros"
          className="min-h-screen flex items-center py-20 px-4 border-b border-slate-100 dark:border-slate-900 bg-slate-50 dark:bg-slate-950"
        >
          <div className="container mx-auto max-w-7xl space-y-12">

            {/* Cabecera de la Sección */}
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-brand dark:text-brand-accent">
                {t.aboutTag}
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {t.aboutTitle}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                {t.aboutDesc}
              </p>
            </div>

            {/* Grid de 4 Cards de Equipo Vacías */}
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((memberId) => (
                <div
                  key={memberId}
                  className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-all hover:shadow-md hover:-translate-y-1"
                >
                  {/* Foto de Perfil Placeholder */}
                  <div className="relative aspect-square w-full rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-dashed border-slate-300 dark:border-slate-700 text-slate-400 dark:text-slate-500 overflow-hidden">
                    <User className="h-12 w-12 stroke-[1.5]" />
                    <span className="absolute bottom-2 right-2 text-[10px] text-slate-400">
                      {t.aboutPhotoPlaceholder}
                    </span>
                  </div>

                  {/* Información Placeholder */}
                  <div className="mt-4 space-y-2 text-center sm:text-left">
                    <div className="h-5 w-2/3 bg-slate-200 dark:bg-slate-800 rounded-md mx-auto sm:mx-0 animate-pulse" />
                    <div className="h-4 w-1/2 bg-slate-100 dark:bg-slate-800 rounded-md mx-auto sm:mx-0 animate-pulse" />
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 space-y-1.5">
                      <div className="h-3 w-full bg-slate-50 dark:bg-slate-800/50 rounded-sm" />
                      <div className="h-3 w-4/5 bg-slate-50 dark:bg-slate-800/50 rounded-sm" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* APARTADO 4: FORMULARIO DE CONTACTO (Abajo del todo) */}
        <section
          id="contacto"
          className="py-20 px-4 bg-white dark:bg-slate-900"
        >
          <div className="container mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-12">

              {/* Información de contacto */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-brand dark:text-brand-accent">
                    {t.contactTag}
                  </span>
                  <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
                    {t.contactTitle}
                  </h2>
                  <p className="mt-3 text-slate-600 dark:text-slate-400">
                    {t.contactDesc}
                  </p>
                </div>

                <div className="space-y-6 text-sm text-slate-600 dark:text-slate-400">
                  {/* Sede Montcada i Reixac */}
                  <div className="border-l-2 border-brand pl-4 space-y-2">
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">{t.contactSedeMontcada}</h3>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="h-5 w-5 text-brand shrink-0 mt-0.5" />
                      <span>{t.contactSedeMontcadaAddr}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-5 w-5 text-brand shrink-0" />
                      <a href="tel:+34658263364" className="hover:text-brand transition-colors font-medium">658 26 33 64</a>
                    </div>
                  </div>

                  {/* Sede Mollet del Vallès */}
                  <div className="border-l-2 border-brand-accent pl-4 space-y-2">
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">{t.contactSedeMollet}</h3>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="h-5 w-5 text-brand-accent shrink-0 mt-0.5" />
                      <span>{t.contactSedeMolletAddr}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-5 w-5 text-brand-accent shrink-0" />
                      <a href="tel:+34619160752" className="hover:text-brand-accent transition-colors font-medium">619 16 07 52</a>
                    </div>
                  </div>

                  {/* Correo General */}
                  <div className="flex items-center gap-3 pt-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-soft text-brand dark:bg-brand-soft dark:text-brand-accent">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{t.contactEmail}</p>
                      <a href="mailto:autoescolacosmos@gmail.com" className="text-slate-600 dark:text-slate-300 hover:text-brand dark:hover:text-brand-accent transition-colors font-medium">
                        autoescolacosmos@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Formulario real con shadcn components */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 shadow-md dark:border-slate-800 dark:bg-slate-950 sm:p-8">
                  {formSubmitted ? (
                    <div className="text-center py-12 space-y-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
                        <Check className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-950 dark:text-white">{t.formSuccessTitle}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                        {t.formSuccessDesc}
                      </p>
                      <button
                        onClick={() => setFormSubmitted(false)}
                        className={buttonVariants({ variant: "outline", className: "mt-4" })}
                      >
                        {t.formSuccessBtn}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <label htmlFor="nombre" className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t.formName}</label>
                          <Input
                            id="nombre"
                            name="nombre"
                            placeholder={t.formNamePlaceholder}
                            required
                            value={formData.nombre}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="telefono" className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t.formPhone}</label>
                          <Input
                            id="telefono"
                            name="telefono"
                            type="tel"
                            placeholder={t.formPhonePlaceholder}
                            required
                            value={formData.telefono}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t.formEmail}</label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder={t.formEmailPlaceholder}
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="mensaje" className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t.formMessage}</label>
                        <Textarea
                          id="mensaje"
                          name="mensaje"
                          rows={4}
                          placeholder={t.formMessagePlaceholder}
                          required
                          value={formData.mensaje}
                          onChange={handleInputChange}
                        />
                      </div>

                      {submitError && (
                        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400">
                          {submitError}
                        </div>
                      )}

                      <button
                        type="submit"
                        className={buttonVariants({ className: "w-full text-base py-6" })}
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? t.formBtnSubmitting : t.formBtnSubmit}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* --- FOOTER (Pie de página) --- */}
      <footer className="border-t border-slate-200 py-6 px-4 dark:border-slate-800 dark:bg-slate-950 bg-slate-50">
        <div className="container mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {t.footerCopyright}</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">{t.footerAviso}</a>
            <a href="#" className="hover:underline">{t.footerPrivacidad}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
