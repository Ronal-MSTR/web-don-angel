import { useEffect, useState } from "react";
import OriginCarousel from "./components/OriginCarousel";

const WHATSAPP_NUMBER = "51999999999"; // <-- Reemplaza por el número real

const getWhatsAppLink = (mensaje) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logoSrc = scrolled ? "/logo4.webp" : "/logo5.webp";


  const [quoteForm, setQuoteForm] = useState({
  clientType: "Mayorista",
  name: "",
  location: "",
  presentation: "Sacos de 50 kg",
  variety: "Extra Premium",
  quantity: "",
  notes: "",
});
const [copiedQuote, setCopiedQuote] = useState(false);

const builtQuoteMessage = [
  "Hola, vengo de la web de Arroz Don Ángel y deseo cotizar:",
  quoteForm.name.trim() ? `• Cliente/Negocio: ${quoteForm.name.trim()}` : null,
  `• Perfil: ${quoteForm.clientType}`,
  `• Presentación: ${quoteForm.presentation}`,
  `• Variedad: ${quoteForm.variety}`,
  quoteForm.quantity.trim() ? `• Cantidad: ${quoteForm.quantity.trim()}` : null,
  quoteForm.location.trim() ? `• Entrega/Zona: ${quoteForm.location.trim()}` : null,
  quoteForm.notes.trim() ? `• Detalle: ${quoteForm.notes.trim()}` : null,
]
  .filter(Boolean)
  .join("\n");

const handleQuoteSubmit = (e) => {
  e.preventDefault();
  const url = getWhatsAppLink(builtQuoteMessage);
  window.open(url, "_blank", "noopener,noreferrer");
};

const handleCopyMessage = async () => {
  try {
    await navigator.clipboard.writeText(builtQuoteMessage);
    setCopiedQuote(true);
    window.setTimeout(() => setCopiedQuote(false), 2000);
  } catch {
    setCopiedQuote(false);
  }
};

  return (
    <>
     {/* NAVBAR */}
      <nav
        className={`navbar navbar-expand-lg fixed-top py-3 da-navbar ${
          scrolled ? "da-navbar--scrolled shadow-sm" : ""
        }`}
      >
        <div className="container">
          <a
            className="navbar-brand d-flex align-items-center py-0"
            href="#inicio"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
              const collapseEl = document.getElementById("navbarNav");
              if (collapseEl && collapseEl.classList.contains("show") && window.bootstrap?.Collapse) {
                window.bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
              }
            }}
          >
            <img
              src={logoSrc}
              alt="Don Ángel - Arroz Premium de Tumbes"
              className="da-logo-img"
              onError={(e) => {
                if (e.currentTarget.src.endsWith("/logo4.webp")) {
                  e.currentTarget.src = "/logo5.webp";
                } else {
                  e.currentTarget.style.display = "none";
                }
              }}
            />
          </a>

          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Menú"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul
              className="navbar-nav ms-auto align-items-lg-center gap-lg-4"
              onClick={(e) => {
                if (e.target.closest("a") && window.innerWidth < 992) {
                  const collapseEl = document.getElementById("navbarNav");
                  if (collapseEl && collapseEl.classList.contains("show") && window.bootstrap?.Collapse) {
                    window.bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
                  }
                }
              }}
            >
              <li className="nav-item">
                <a className="nav-link fw-medium" href="#presentaciones">
                  Presentaciones
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link fw-medium" href="#origen">
                  El Origen
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link fw-medium" href="#beneficios">
                  Beneficios
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link fw-medium" href="#contacto">
                  Contacto
                </a>
              </li>
              <li className="nav-item mt-2 mt-lg-0">
                <a
                  href={getWhatsAppLink("Hola, deseo cotizar Arroz Don Ángel.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-da-accent da-nav-btn px-4 py-2 fw-bold d-inline-flex align-items-center justify-content-center rounded-pill shadow-sm"
                  style={{ gap: "8px" }}
                >
                  <i className="bi bi-whatsapp"></i>
                  Pedir por WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      

  

      {/* CARRUSEL DE ORIGEN CON IMAGEN DE FONDO */}
      <OriginCarousel getWhatsAppLink={getWhatsAppLink} />

      {/* PRESENTACIONES DE PRODUCTO - NIVEL AVANZADO */}
<section id="presentaciones" className="py-5 da-presentations-section">
  <div className="container py-lg-4">
    {/* Encabezado de sección */}
    <div className="text-center mx-auto mb-5" style={{ maxWidth: "700px" }}>
      <span className="da-section-kicker text-uppercase fw-bold">
        Nuestros Productos
      </span>
      <h2 className="display-5 fw-bold text-da-primary mt-2 mb-3">
        Presentaciones para cada necesidad
      </h2>
      <p className="lead text-muted mb-0">
        Abastecemos a bodegas, restaurantes y distribuidores con sacos de 50 kg,
        y ahora llevamos la misma calidad premium directamente a tu hogar.
      </p>
    </div>

    <div className="row g-4 g-lg-5 align-items-stretch">
      {/* TARJETA 1: SACOS DE 50 KG */}
      <div className="col-lg-6">
        <article className="da-product-card h-100 d-flex flex-column rounded-4 overflow-hidden bg-white">
          {/* Cabecera con Imagen */}
          <div className="da-product-media position-relative">
            <img
              src="/presentacion1.webp"
              alt="Sacos de 50 kg Arroz Don Ángel"
              className="da-product-img"
              loading="lazy"
            />
            <div className="da-product-media-overlay" />

            {/* Badges superiores */}
            <div className="da-product-top-bar d-flex justify-content-between align-items-center">
              <span className="badge da-badge-primary px-3 py-2 rounded-pill fw-bold shadow-sm">
                <i className="bi bi-building me-1"></i> Mayorista y Gastronomía
              </span>
              <span className="da-product-icon-pill shadow-sm" aria-hidden="true">
                <i className="bi bi-box-seam fs-5"></i>
              </span>
            </div>

            {/* Etiqueta inferior sobre imagen */}
            <div className="da-product-caption">
              <span className="small text-uppercase fw-semibold tracking-wide text-white-50">
                Formato Industrial
              </span>
              <div className="fw-bold text-white fs-5">
                Alto rendimiento por saco
              </div>
            </div>
          </div>

          {/* Cuerpo de la tarjeta */}
          <div className="p-4 p-lg-5 d-flex flex-column flex-grow-1">
            <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
              <h3 className="h2 fw-bold text-da-primary mb-0">Sacos de 50 kg</h3>
              <span className="badge bg-da-soft text-da-accent border border-warning-subtle px-2 py-1">
                Stock continuo
              </span>
            </div>

            <p className="text-muted mb-4">
              Ideal para mercados, bodegas, restaurantes y distribuidores que buscan
              rendimiento, grano parejo y abastecimiento constante.
            </p>

            <ul className="list-unstyled d-flex flex-column gap-3 mb-4">
              <li className="d-flex align-items-start gap-3">
                <i className="bi bi-check-circle-fill text-success fs-5 mt-1 flex-shrink-0"></i>
                <span>
                  <strong className="text-da-primary">Extra Premium:</strong> grano seleccionado y alto rendimiento.
                </span>
              </li>
              <li className="d-flex align-items-start gap-3">
                <i className="bi bi-check-circle-fill text-success fs-5 mt-1 flex-shrink-0"></i>
                <span>
                  <strong className="text-da-primary">Extra Añejo:</strong> cocción suelta, ideal para gastronomía.
                </span>
              </li>
              <li className="d-flex align-items-start gap-3">
                <i className="bi bi-check-circle-fill text-success fs-5 mt-1 flex-shrink-0"></i>
                <span>Precios especiales por volumen y despachos coordinados.</span>
              </li>
            </ul>

            <div className="mt-auto pt-3 border-top">
              <a
                href={getWhatsAppLink(
                  "Hola, deseo cotizar Arroz Don Ángel en sacos de 50 kg (Extra Premium / Extra Añejo)."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-da-primary btn-lg w-100 rounded-pill fw-semibold da-product-cta"
              >
                <i className="bi bi-whatsapp me-2"></i>
                Cotizar sacos de 50 kg
              </a>
            </div>
          </div>
        </article>
      </div>

      {/* TARJETA 2: BOLSAS DE 1 A 3 KG */}
      <div className="col-lg-6">
        <article className="da-product-card da-product-card-featured h-100 d-flex flex-column rounded-4 overflow-hidden bg-white">
          {/* Cabecera con Imagen */}
          <div className="da-product-media position-relative">
            <img
              src="/presentacion2.webp"
              alt="Bolsas de 1 a 3 kg Arroz Don Ángel"
              className="da-product-img"
              loading="lazy"
            />
            <div className="da-product-media-overlay" />

            {/* Badges superiores */}
            <div className="da-product-top-bar d-flex justify-content-between align-items-center">
              <span className="badge da-badge-accent px-3 py-2 rounded-pill fw-bold shadow-sm">
                <i className="bi bi-stars me-1"></i> Nueva Línea Hogar
              </span>
              <span className="da-product-icon-pill shadow-sm" aria-hidden="true">
                <i className="bi bi-bag-heart fs-5"></i>
              </span>
            </div>

            {/* Etiqueta inferior sobre imagen */}
            <div className="da-product-caption">
              <span className="small text-uppercase fw-semibold tracking-wide text-white-50">
                Consumo Familiar y Minimarkets
              </span>
              <div className="fw-bold text-white fs-5">
                Presentaciones de 1 kg, 2 kg y 3 kg
              </div>
            </div>
          </div>

          {/* Cuerpo de la tarjeta */}
          <div className="p-4 p-lg-5 d-flex flex-column flex-grow-1">
            <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
              <h3 className="h2 fw-bold text-da-primary mb-0">Bolsas de 1 a 3 kg</h3>
              <span className="badge bg-da-soft text-da-primary border px-2 py-1">
                Listo para anaquel
              </span>
            </div>

            <p className="text-muted mb-4">
              La misma selección premium que prefieren los mayoristas, ahora en
              formato práctico para el consumo diario de las familias y minimarkets.
            </p>

            <ul className="list-unstyled d-flex flex-column gap-3 mb-4">
              <li className="d-flex align-items-start gap-3">
                <i className="bi bi-check-circle-fill text-success fs-5 mt-1 flex-shrink-0"></i>
                <span>
                  Presentaciones cómodas de <strong className="text-da-primary">1 kg, 2 kg y 3 kg</strong>.
                </span>
              </li>
              <li className="d-flex align-items-start gap-3">
                <i className="bi bi-check-circle-fill text-success fs-5 mt-1 flex-shrink-0"></i>
                <span>
                  Disponible en <strong className="text-da-primary">Extra Premium</strong> y{" "}
                  <strong className="text-da-primary">Extra Añejo</strong>.
                </span>
              </li>
              <li className="d-flex align-items-start gap-3">
                <i className="bi bi-check-circle-fill text-success fs-5 mt-1 flex-shrink-0"></i>
                <span>Empaque sellado y resistente, listo para anaquel o despensa.</span>
              </li>
            </ul>

            <div className="mt-auto pt-3 border-top">
              <a
                href={getWhatsAppLink(
                  "Hola, quisiera consultar disponibilidad y precios de las bolsas de 1 a 3 kg de Arroz Don Ángel."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-da-accent btn-lg w-100 rounded-pill fw-semibold da-product-cta"
              >
                <i className="bi bi-whatsapp me-2"></i>
                Consultar presentación 1 a 3 kg
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </div>
</section>

      {/* EL ORIGEN */}
<section id="origen" className="py-5 da-origin-section bg-white">
  <div className="container py-lg-4">
    <div className="row align-items-center g-4 g-lg-5">
      {/* Columna izquierda: narrativa y cita */}
      <div className="col-lg-6">
        <span className="da-section-kicker text-uppercase fw-bold">
          El Origen
        </span>
        <h2 className="display-5 fw-bold text-da-primary mt-2 mb-4">
          Todo comienza en la tierra.
        </h2>

        <p className="text-muted fs-5 lh-base mb-3">
          En <strong className="text-da-primary">Tumbes</strong>, el arroz es parte
          de la identidad de muchas familias. Aquí cada cosecha son meses de
          paciencia, de observar el clima y de respetar el tiempo que cada cultivo
          necesita.
        </p>

        <p className="text-muted fs-5 lh-base mb-4">
          Ese conocimiento no viene de un manual: viene de generaciones
          trabajando el campo.
        </p>

        <blockquote className="da-origin-quote rounded-3 p-3 ps-4 mb-0">
          “Ese conocimiento es el verdadero patrimonio de Don Ángel.”
        </blockquote>
      </div>

      {/* Columna derecha: fotografía + tarjeta azul marino */}
      <div className="col-lg-6">
        <div className="d-flex flex-column gap-4">
          <figure className="da-origin-photo-card rounded-4 overflow-hidden m-0 shadow-sm">
            <div className="ratio ratio-16x9">
              <img
                src="/origen.webp"
                alt="Campos de arroz y canales de riego en Tumbes, Perú"
                className="w-100 h-100 object-fit-cover da-origin-img"
                loading="lazy"
              />
            </div>
            <figcaption className="da-origin-caption d-flex justify-content-between align-items-center px-3 py-2">
              <span className="small fw-semibold text-da-primary">
                <i className="bi bi-geo-alt-fill text-da-accent me-1"></i>
                Valle arrocero de Tumbes
              </span>
              <span className="small text-muted">Cosecha y riego natural</span>
            </figcaption>
          </figure>

          <div className="da-origin-info-card rounded-4 p-4 p-lg-4 text-white shadow">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div
                className="d-inline-flex align-items-center justify-content-center rounded-3"
                style={{
                  width: "44px",
                  height: "44px",
                  backgroundColor: "rgba(184, 134, 30, 0.16)",
                  color: "var(--da-accent, #b8861e)",
                }}
              >
                <i className="bi bi-brightness-high-fill fs-4"></i>
              </div>
              <span className="badge rounded-pill px-3 py-2 da-origin-pill">
                Origen Tumbes
              </span>
            </div>

            <h3 className="h4 fw-bold mb-2">Tradición arrocera de Tumbes</h3>
            <p className="mb-4" style={{ color: "rgba(245, 241, 230, 0.85)" }}>
              Cuidamos cada etapa del proceso: desde la siembra y el tiempo exacto
              de maduración hasta el pilado y la selección final del grano.
            </p>

            <div className="d-flex align-items-center gap-3 pt-3 border-top border-light border-opacity-10">
              <div
                className="d-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                style={{
                  width: "42px",
                  height: "42px",
                  backgroundColor: "rgba(184, 134, 30, 0.18)",
                  color: "#e0a938",
                }}
              >
                <i className="bi bi-shield-check fs-5"></i>
              </div>
              <div>
                <div className="fw-bold small">Calidad garantizada en cada saco</div>
                <div className="small" style={{ color: "rgba(245, 241, 230, 0.75)" }}>
                  Selección Extra Premium y Extra Añejo
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* MISIÓN, VISIÓN Y VALORES */}
      <section id="mision-vision-valores" className="py-5 da-mvv-section text-white">
        <div className="container py-lg-3">
          <div className="row g-4 g-lg-0 text-center">
            {/* MISIÓN */}
            <div className="col-md-4 da-mvv-col px-lg-4">
              <div className="da-mvv-icon da-mvv-icon--mission mx-auto mb-3">
                <i className="bi bi-bullseye fs-2"></i>
              </div>
              <h2 className="h4 fw-bold text-uppercase da-mvv-title mb-2">
                Misión
              </h2>
              <p className="mb-0 da-mvv-text mx-auto">
                Llevar arroz seleccionado de Tumbes con calidad constante,
                abasteciendo negocios y hogares con trato directo y confianza.
              </p>
            </div>

            {/* VISIÓN */}
            <div className="col-md-4 da-mvv-col px-lg-4">
              <div className="da-mvv-icon da-mvv-icon--vision mx-auto mb-3">
                <i className="bi bi-lightbulb-fill fs-2"></i>
              </div>
              <h2 className="h4 fw-bold text-uppercase da-mvv-title mb-2">
                Visión
              </h2>
              <p className="mb-0 da-mvv-text mx-auto">
                Consolidar a Arroz Don Ángel como una marca referente en
                rendimiento y tradición arrocera, tanto al por mayor como en
                consumo familiar.
              </p>
            </div>

            {/* VALORES */}
            <div className="col-md-4 da-mvv-col px-lg-4">
              <div className="da-mvv-icon da-mvv-icon--values mx-auto mb-3">
                <i className="bi bi-gem fs-2"></i>
              </div>
              <h2 className="h4 fw-bold text-uppercase da-mvv-title mb-2">
                Valores
              </h2>
              <p className="mb-0 da-mvv-text mx-auto">
                Respeto por el campo tumbesino, honestidad en cada peso y
                presentación, compromiso con el cliente y constancia en el grano.
              </p>
            </div>
          </div>
        </div>
      </section>

{/* BENEFICIOS - NIVEL AVANZADO */}
<section id="beneficios" className="py-5 da-benefits-section">
  <div className="container py-lg-4">
    {/* Encabezado */}
    <div className="row align-items-end g-4 mb-5">
      <div className="col-lg-7">
        <span className="da-section-kicker text-uppercase fw-bold">
          Por Qué Elegirnos
        </span>
        <h2 className="display-5 fw-bold text-da-primary mt-2 mb-0">
          Respaldo real en cada grano y en cada entrega
        </h2>
      </div>
      <div className="col-lg-5">
        <p className="text-muted fs-5 mb-0">
          Combinamos el sabor y la tradición de Tumbes con una atención directa
          pensada para negocios exigentes y mesas familiares.
        </p>
      </div>
    </div>

    {/* Grilla principal de beneficios */}
    <div className="row g-4">
      {/* Beneficio 01 */}
      <div className="col-md-6 col-lg-4">
        <article className="da-benefit-card h-100 rounded-4 p-4 p-lg-5 d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-4">
            <div className="da-benefit-icon">
              <i className="bi bi-sun-fill fs-4"></i>
            </div>
            <span className="da-benefit-number">01</span>
          </div>
          <h3 className="h4 fw-bold text-da-primary mb-2">
            Origen tumbesino auténtico
          </h3>
          <p className="text-muted mb-4">
            Cultivado en zonas arroceras de Tumbes bajo tiempos de maduración
            cuidados que aportan aroma, sabor natural y buena textura al cocer.
          </p>
          <div className="mt-auto pt-3 border-top border-dark border-opacity-10 d-flex align-items-center justify-content-between small fw-semibold text-da-primary">
            <span>Trazabilidad de campo</span>
            <i className="bi bi-arrow-up-right text-da-accent"></i>
          </div>
        </article>
      </div>

      {/* Beneficio 02 */}
      <div className="col-md-6 col-lg-4">
        <article className="da-benefit-card da-benefit-card-accent h-100 rounded-4 p-4 p-lg-5 d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-4">
            <div className="da-benefit-icon da-benefit-icon-accent">
              <i className="bi bi-graph-up-arrow fs-4"></i>
            </div>
            <span className="da-benefit-number">02</span>
          </div>
          <h3 className="h4 fw-bold text-da-primary mb-2">
            Rendimiento y cocción parecida
          </h3>
          <p className="text-muted mb-4">
            Grano seleccionado para ofrecer un comportamiento constante en olla
            o arrozera, clave para restaurantes, menús, chifas y el consumo diario.
          </p>
          <div className="mt-auto pt-3 border-top border-dark border-opacity-10 d-flex align-items-center justify-content-between small fw-semibold text-da-accent">
            <span>Extra Premium y Extra Añejo</span>
            <i className="bi bi-check2-circle"></i>
          </div>
        </article>
      </div>

      {/* Beneficio 03 */}
      <div className="col-md-6 col-lg-4">
        <article className="da-benefit-card h-100 rounded-4 p-4 p-lg-5 d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-4">
            <div className="da-benefit-icon">
              <i className="bi bi-layers-fill fs-4"></i>
            </div>
            <span className="da-benefit-number">03</span>
          </div>
          <h3 className="h4 fw-bold text-da-primary mb-2">
            Doble formato: negocio y hogar
          </h3>
          <p className="text-muted mb-4">
            Sacos de 50 kg para abastecimiento continuo y bolsas prácticas de
            1 a 3 kg listas para bodegas, minimarkets y despensas familiares.
          </p>
          <div className="mt-auto pt-3 border-top border-dark border-opacity-10 d-flex align-items-center justify-content-between small fw-semibold text-da-primary">
            <span>50 kg · 3 kg · 2 kg · 1 kg</span>
            <i className="bi bi-box-seam text-da-accent"></i>
          </div>
        </article>
      </div>

      {/* Beneficio 04 */}
      <div className="col-md-6 col-lg-4">
        <article className="da-benefit-card h-100 rounded-4 p-4 p-lg-5 d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-4">
            <div className="da-benefit-icon">
              <i className="bi bi-tags-fill fs-4"></i>
            </div>
            <span className="da-benefit-number">04</span>
          </div>
          <h3 className="h4 fw-bold text-da-primary mb-2">
            Precios competitivos por volumen
          </h3>
          <p className="text-muted mb-4">
            Esquemas pensados para cuidar el margen de distribuidores, mercados
            y negocios gastronómicos con cotizaciones claras y sin rodeos.
          </p>
          <div className="mt-auto pt-3 border-top border-dark border-opacity-10 d-flex align-items-center justify-content-between small fw-semibold text-da-primary">
            <span>Tarifas mayoristas</span>
            <i className="bi bi-percent text-da-accent"></i>
          </div>
        </article>
      </div>

      {/* Beneficio 05 */}
      <div className="col-md-6 col-lg-4">
        <article className="da-benefit-card h-100 rounded-4 p-4 p-lg-5 d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-4">
            <div className="da-benefit-icon">
              <i className="bi bi-shield-lock-fill fs-4"></i>
            </div>
            <span className="da-benefit-number">05</span>
          </div>
          <h3 className="h4 fw-bold text-da-primary mb-2">
            Empaque y resguardo confiable
          </h3>
          <p className="text-muted mb-4">
            Presentaciones resistentes y bien identificadas para proteger la
            integridad del grano durante el traslado, almacenaje y exhibición.
          </p>
          <div className="mt-auto pt-3 border-top border-dark border-opacity-10 d-flex align-items-center justify-content-between small fw-semibold text-da-primary">
            <span>Protección en ruta</span>
            <i className="bi bi-shield-check text-da-accent"></i>
          </div>
        </article>
      </div>

      {/* Beneficio 06 */}
      <div className="col-md-6 col-lg-4">
        <article className="da-benefit-card h-100 rounded-4 p-4 p-lg-5 d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-4">
            <div className="da-benefit-icon">
              <i className="bi bi-headset fs-4"></i>
            </div>
            <span className="da-benefit-number">06</span>
          </div>
          <h3 className="h4 fw-bold text-da-primary mb-2">
            Atención directa por WhatsApp
          </h3>
          <p className="text-muted mb-4">
            Coordina disponibilidad, presentaciones y pedidos de forma rápida
            con contacto directo, resolviendo dudas al instante.
          </p>
          <div className="mt-auto pt-3 border-top border-dark border-opacity-10 d-flex align-items-center justify-content-between small fw-semibold text-da-primary">
            <span>Respuesta ágil</span>
            <i className="bi bi-whatsapp text-success"></i>
          </div>
        </article>
      </div>
    </div>

    {/* Banner inferior de conversión */}
    <div className="da-benefits-banner rounded-4 p-4 p-lg-5 mt-5 text-white">
      <div className="row align-items-center g-4">
        <div className="col-lg-8">
          <span className="badge rounded-pill px-3 py-2 mb-2 da-origin-pill">
            Abastecimiento a medida
          </span>
          <h3 className="h2 fw-bold mb-2">
            ¿Listo para abastecer tu negocio o tu hogar?
          </h3>
          <p className="mb-0" style={{ color: "rgba(245, 241, 230, 0.85)" }}>
            Escríbenos y te orientamos según el volumen que necesites en sacos
            de 50 kg o bolsas de 1 a 3 kg.
          </p>
        </div>
        <div className="col-lg-4 text-lg-end">
          <a
            href={getWhatsAppLink(
              "Hola, deseo recibir información y precios de Arroz Don Ángel."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-da-accent btn-lg px-4 rounded-pill fw-semibold shadow w-100 w-lg-auto"
          >
            <i className="bi bi-whatsapp me-2"></i>
            Solicitar cotización
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* CTA / CONTACTO - COTIZADOR INTERACTIVO */}
<section id="contacto" className="py-5 da-contact-section text-white">
  <div className="container py-lg-4">
    {/* Encabezado */}
    <div className="text-center mx-auto mb-5" style={{ maxWidth: "720px" }}>
      <span className="da-contact-kicker text-uppercase fw-bold">
        Cotizaciones y Pedidos
      </span>
      <h2 className="display-5 fw-bold mt-2 mb-3">
        ¿Listo para hacer tu pedido?
      </h2>
      <p className="lead mb-0" style={{ color: "rgba(245, 241, 230, 0.85)" }}>
        Completa los detalles de tu solicitud y te enviamos directamente a
        WhatsApp Business con el mensaje listo para cotizar sacos de 50 kg o
        bolsas de 1 a 3 kg.
      </p>
    </div>

    <div className="row g-4 g-lg-5 align-items-stretch">
      {/* Columna izquierda: formulario de cotización */}
      <div className="col-lg-7">
        <form
          onSubmit={handleQuoteSubmit}
          className="da-contact-card rounded-4 p-4 p-lg-5 h-100"
        >
          {/* Selector rápido de perfil */}
          <div className="mb-4">
            <label className="form-label small text-uppercase fw-bold da-contact-label d-block mb-2">
              Tipo de solicitud
            </label>
            <div className="d-flex flex-wrap gap-2">
              {[
                { id: "Mayorista", label: "Mayorista (50 kg)", icon: "bi-building" },
                { id: "Hogar y Bodega", label: "Hogar / Bodega (1–3 kg)", icon: "bi-bag-check" },
                { id: "Gastronomía", label: "Restaurante / Chifa", icon: "bi-shop" },
              ].map((profile) => (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() =>
                    setQuoteForm((prev) => ({
                      ...prev,
                      clientType: profile.id,
                      presentation:
                        profile.id === "Hogar y Bodega"
                          ? "Bolsas de 1 a 3 kg"
                          : "Sacos de 50 kg",
                    }))
                  }
                  className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold da-contact-pill ${
                    quoteForm.clientType === profile.id ? "active" : ""
                  }`}
                >
                  <i className={`bi ${profile.icon} me-1`}></i>
                  {profile.label}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-3">
            <div className="col-md-6">
              <label htmlFor="da-nombre" className="form-label small fw-semibold">
                Nombre o razón social *
              </label>
              <input
                id="da-nombre"
                type="text"
                required
                placeholder="Ej. Bodega El Sol o Juan Pérez"
                value={quoteForm.name}
                onChange={(e) =>
                  setQuoteForm((prev) => ({ ...prev, name: e.target.value }))
                }
                className="form-control da-contact-input"
              />
            </div>

            <div className="col-md-6">
              <label htmlFor="da-zona" className="form-label small fw-semibold">
                Distrito / Ciudad de entrega
              </label>
              <input
                id="da-zona"
                type="text"
                placeholder="Ej. San Juan de Miraflores, Lima"
                value={quoteForm.location}
                onChange={(e) =>
                  setQuoteForm((prev) => ({ ...prev, location: e.target.value }))
                }
                className="form-control da-contact-input"
              />
            </div>

            <div className="col-md-4">
              <label htmlFor="da-presentacion" className="form-label small fw-semibold">
                Presentación
              </label>
              <select
                id="da-presentacion"
                value={quoteForm.presentation}
                onChange={(e) =>
                  setQuoteForm((prev) => ({ ...prev, presentation: e.target.value }))
                }
                className="form-select da-contact-input"
              >
                <option value="Sacos de 50 kg">Sacos de 50 kg</option>
                <option value="Bolsas de 1 a 3 kg">Bolsas de 1 a 3 kg</option>
                <option value="Ambas presentaciones">Ambas presentaciones</option>
              </select>
            </div>

            <div className="col-md-4">
              <label htmlFor="da-variedad" className="form-label small fw-semibold">
                Variedad
              </label>
              <select
                id="da-variedad"
                value={quoteForm.variety}
                onChange={(e) =>
                  setQuoteForm((prev) => ({ ...prev, variety: e.target.value }))
                }
                className="form-select da-contact-input"
              >
                <option value="Extra Premium">Extra Premium</option>
                <option value="Extra Añejo">Extra Añejo</option>
                <option value="Por definir / Ambas">Por definir / Ambas</option>
              </select>
            </div>

            <div className="col-md-4">
              <label htmlFor="da-cantidad" className="form-label small fw-semibold">
                Cantidad estimada
              </label>
              <input
                id="da-cantidad"
                type="text"
                placeholder="Ej. 10 sacos o 24 bolsas"
                value={quoteForm.quantity}
                onChange={(e) =>
                  setQuoteForm((prev) => ({ ...prev, quantity: e.target.value }))
                }
                className="form-control da-contact-input"
              />
            </div>

            <div className="col-12">
              <label htmlFor="da-notas" className="form-label small fw-semibold">
                Comentarios o detalle adicional (opcional)
              </label>
              <textarea
                id="da-notas"
                rows="2"
                placeholder="Ej. Necesito consultar precios por volumen y disponibilidad de entrega..."
                value={quoteForm.notes}
                onChange={(e) =>
                  setQuoteForm((prev) => ({ ...prev, notes: e.target.value }))
                }
                className="form-control da-contact-input"
              />
            </div>
          </div>

          {/* Vista previa del mensaje generado */}
          <div className="da-quote-preview rounded-3 p-3 mt-4">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <span className="small fw-bold text-uppercase da-contact-kicker">
                Mensaje listo para WhatsApp
              </span>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="btn btn-sm btn-outline-light rounded-pill px-3 py-1"
              >
                <i
                  className={`bi ${
                    copiedQuote ? "bi-check2 text-success" : "bi-clipboard"
                  } me-1`}
                ></i>
                {copiedQuote ? "Copiado" : "Copiar texto"}
              </button>
            </div>
            <p className="small mb-0 da-quote-preview-text">{builtQuoteMessage}</p>
          </div>

          {/* Acciones del formulario */}
          <div className="d-flex flex-wrap gap-3 mt-4">
            <button
              type="submit"
              className="btn btn-da-accent btn-lg px-4 rounded-pill fw-semibold shadow flex-grow-1 flex-md-grow-0"
            >
              <i className="bi bi-whatsapp me-2"></i>
              Enviar cotización por WhatsApp
            </button>

            <a
              href={getWhatsAppLink(
                "Hola, vengo de la web de Arroz Don Ángel y quiero hacer una consulta directa."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-lg px-4 rounded-pill"
            >
              Chat rápido directo
            </a>
          </div>
        </form>
      </div>

      {/* Columna derecha: canal directo y resumen operativo */}
      <div className="col-lg-5">
        <div className="da-contact-side rounded-4 p-4 p-lg-5 h-100 d-flex flex-column justify-content-between">
          <div>
            <span className="badge rounded-pill px-3 py-2 mb-3 da-origin-pill">
              Atención Directa · Arroz Don Ángel
            </span>
            <h3 className="h2 fw-bold mb-3">
              Cotización clara, trato directo
            </h3>
            <p className="mb-4" style={{ color: "rgba(245, 241, 230, 0.82)" }}>
              Resolvemos consultas de abastecimiento para negocios, distribuidores
              y clientes que buscan calidad tumbesina en su hogar.
            </p>

            <div className="d-flex flex-column gap-3 mb-4">
              <div className="da-contact-info-item rounded-3 p-3 d-flex align-items-start gap-3">
                <div className="da-contact-icon flex-shrink-0">
                  <i className="bi bi-geo-alt-fill fs-5"></i>
                </div>
                <div>
                  <div className="fw-bold small">Origen del producto</div>
                  <div className="small" style={{ color: "rgba(245, 241, 230, 0.78)" }}>
                    Tumbes, Perú — Selección Extra Premium y Extra Añejo
                  </div>
                </div>
              </div>

              <div className="da-contact-info-item rounded-3 p-3 d-flex align-items-start gap-3">
                <div className="da-contact-icon flex-shrink-0">
                  <i className="bi bi-box-seam-fill fs-5"></i>
                </div>
                <div>
                  <div className="fw-bold small">Formatos disponibles</div>
                  <div className="small" style={{ color: "rgba(245, 241, 230, 0.78)" }}>
                    Sacos mayoristas de 50 kg y bolsas familiares de 1 kg, 2 kg y 3 kg
                  </div>
                </div>
              </div>

              <div className="da-contact-info-item rounded-3 p-3 d-flex align-items-start gap-3">
                <div className="da-contact-icon flex-shrink-0">
                  <i className="bi bi-whatsapp fs-5"></i>
                </div>
                <div>
                  <div className="fw-bold small">Canal principal de pedidos</div>
                  <div className="small" style={{ color: "rgba(245, 241, 230, 0.78)" }}>
                    WhatsApp Business con respuesta ágil y asesoría según volumen
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-top border-light border-opacity-10 d-flex flex-wrap gap-2">
            <a
              href={getWhatsAppLink(
                "Hola, deseo cotizar sacos de 50 kg de Arroz Don Ángel."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline-light rounded-pill px-3 py-2"
            >
              Cotizar 50 kg
            </a>
            <a
              href={getWhatsAppLink(
                "Hola, deseo consultar por las bolsas de 1 a 3 kg de Arroz Don Ángel."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline-light rounded-pill px-3 py-2"
            >
              Consultar 1–3 kg
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* FOOTER */}
      <footer className="da-footer pt-5 pb-4 text-da-primary border-top">
        <div className="container">
          <div className="row g-4 g-lg-5 pb-4 justify-content-between">
            {/* Marca y logo */}
            <div className="col-lg-4">
              <a
                href="#inicio"
                className="d-inline-flex align-items-center text-decoration-none mb-3"
              >
                <img
                  src="/logo5.webp"
                  alt="Don Ángel - Arroz Premium de Tumbes"
                  className="da-footer-logo"
                  onError={(e) => {
                    if (e.currentTarget.src.endsWith("/logo4.webp")) {
                      e.currentTarget.src = "/logo5.webp";
                    } else {
                      e.currentTarget.style.display = "none";
                    }
                  }}
                />
              </a>
              <p className="text-muted mb-3">
                Arroz seleccionado de Tumbes, Perú. Abastecimiento mayorista en
                sacos de 50 kg y línea familiar en bolsas de 1 a 3 kg.
              </p>
              <span className="badge rounded-pill px-3 py-2 da-footer-badge">
                <i className="bi bi-geo-alt-fill me-1"></i>
                Tumbes, Perú · Extra Premium y Añejo
              </span>
            </div>

            {/* Navegación */}
            <div className="col-6 col-md-4 col-lg-2">
              <h3 className="h6 fw-bold text-uppercase da-footer-title mb-3">
                Secciones
              </h3>
              <ul className="list-unstyled d-flex flex-column gap-2 mb-0 small">
                <li>
                  <a href="#presentaciones" className="da-footer-link">
                    Presentaciones
                  </a>
                </li>
                <li>
                  <a href="#origen" className="da-footer-link">
                    El Origen
                  </a>
                </li>
                <li>
                  <a href="#beneficios" className="da-footer-link">
                    Beneficios
                  </a>
                </li>
                <li>
                  <a href="#contacto" className="da-footer-link">
                    Contacto
                  </a>
                </li>
              </ul>
            </div>

            {/* Líneas de producto */}
            <div className="col-6 col-md-4 col-lg-3">
              <h3 className="h6 fw-bold text-uppercase da-footer-title mb-3">
                Formatos
              </h3>
              <ul className="list-unstyled d-flex flex-column gap-2 mb-0 small text-muted">
                <li>
                  <i className="bi bi-box-seam text-da-accent me-2"></i>
                  Sacos de 50 kg (Mayorista)
                </li>
                <li>
                  <i className="bi bi-bag-check text-da-accent me-2"></i>
                  Bolsas de 1 kg, 2 kg y 3 kg
                </li>
                <li>
                  <i className="bi bi-award text-da-accent me-2"></i>
                  Selección Extra Premium y Añejo
                </li>
              </ul>
            </div>

            {/* Contacto directo */}
            <div className="col-md-4 col-lg-3">
              <h3 className="h6 fw-bold text-uppercase da-footer-title mb-3">
                Pedidos y Cotizaciones
              </h3>
              <p className="small text-muted mb-3">
                Atención directa por WhatsApp para negocios, bodegas y hogares.
              </p>
              <a
                href={getWhatsAppLink(
                  "Hola, deseo información y cotización de Arroz Don Ángel."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-da-accent rounded-pill px-4 py-2 fw-semibold small shadow-sm"
              >
                <i className="bi bi-whatsapp me-2"></i>
                Escribir por WhatsApp
              </a>
            </div>
          </div>

          {/* Barra inferior de copyright */}
          <div className="pt-3 border-top border-dark border-opacity-10 d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 text-center text-sm-start">
            <p className="mb-0 small fw-bold text-da-primary">
              Arroz Don Ángel — Tumbes, Perú
            </p>
            <small className="text-muted">
              © {new Date().getFullYear()} Arroz Don Ángel. Todos los derechos reservados.
            </small>
          </div>
        </div>
      </footer>

      {/* BOTÓN FLOTANTE DE WHATSAPP */}
      <a
        href={getWhatsAppLink("Hola, deseo información sobre Arroz Don Ángel.")}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Contactar por WhatsApp"
      >
        <i className="bi bi-whatsapp"></i>
      </a>
    </>
  );
}

export default App;