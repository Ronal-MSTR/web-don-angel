import { useEffect, useRef, useState } from "react";

const ORIGIN_SLIDES = [
  {
    id: "portada-principal",
    tabLabel: "Portada",
    badge: "Directo desde Tumbes, Perú",
    title: "El arroz de siempre, con el respaldo de Don Ángel",
    description:
      "Grano seleccionado de Tumbes en presentaciones de 50 kg para abastecimiento mayorista y nueva línea de 1 a 3 kg para el hogar y bodegas.",
    bgImage: "/portada.webp",
    cardTitle: "El sello de Don Ángel",
    highlights: [
      { icon: "bi-box-seam", label: "Mayorista", value: "Sacos de 50 kg" },
      { icon: "bi-bag-check", label: "Hogar y bodega", value: "Bolsas de 1 a 3 kg" },
      { icon: "bi-award", label: "Calidad", value: "Extra Premium y Añejo" },
    ],
    ctaText: "Cotizar por WhatsApp",
    waMessage:
      "Hola, deseo cotizar Arroz Don Ángel (sacos de 50 kg o bolsas de 1 a 3 kg).",
  },
  {
    id: "tierra-tumbes",
    tabLabel: "Tierra de Tumbes",
    badge: "Origen",
    title: "Todo comienza en la tierra de Tumbes",
    description:
      "Cada cosecha representa meses de paciencia, observando el clima y respetando el tiempo exacto que necesita el cultivo.",
    bgImage: "/campo.webp",
    cardTitle: "Detalle",
    highlights: [
      { icon: "bi-geo-alt", label: "Región", value: "Tumbes, Perú" },
      { icon: "bi-calendar3", label: "Ciclo", value: "Meses de cultivo" },
      { icon: "bi-heart", label: "Identidad", value: "Tradición familiar" },
    ],
    ctaText: "Consultar cosecha por WhatsApp",
    waMessage:
      "Hola, quisiera conocer más sobre el arroz de Tumbes y su disponibilidad.",
  },
  {
    id: "generaciones-campo",
    tabLabel: "Generaciones",
    badge: "Conocimiento",
    title: "Un saber que no viene de un manual",
    description:
      "Generaciones trabajando el campo han perfeccionado cada etapa, desde la siembra hasta el pilado y la selección del grano.",
    bgImage: "/sacos.webp",
    cardTitle: "Detalle",
    highlights: [
      { icon: "bi-people", label: "Legado", value: "Generaciones arroceras" },
      { icon: "bi-check2-circle", label: "Selección", value: "Extra Premium y Añejo" },
      { icon: "bi-box-seam", label: "Formatos", value: "50 kg y 1 a 3 kg" },
    ],
    ctaText: "Cotizar con asesor",
    waMessage:
      "Hola, deseo cotizar Arroz Don Ángel Extra Premium y Extra Añejo.",
  },
];

const AUTOPLAY_MS = 4500;

export default function OriginCarousel({ getWhatsAppLink }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ORIGIN_SLIDES.length);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        setActiveIndex((prev) => (prev + 1) % ORIGIN_SLIDES.length);
      } else {
        setActiveIndex((prev) => (prev - 1 + ORIGIN_SLIDES.length) % ORIGIN_SLIDES.length);
      }
    }
    touchStartX.current = null;
  };

  const progressWidth = `${((activeIndex + 1) / ORIGIN_SLIDES.length) * 100}%`;

  return (
    <section
      id="inicio"
      aria-label="Portada e historia de Arroz Don Ángel"
      className="da-carousel-section da-carousel-hero text-white"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="carousel slide carousel-fade">
        <div className="carousel-inner">
          {ORIGIN_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            const HeadingTag = index === 0 ? "h1" : "h2";

            return (
              <div
                key={slide.id}
                className={`carousel-item da-carousel-slide ${isActive ? "active" : ""}`}
              >
                <div
                  className="da-carousel-bg"
                  style={{ backgroundImage: `url("${slide.bgImage}")` }}
                />
                <div className="da-carousel-overlay" />

                <div className="container da-carousel-content">
                  {/* Pestañas deslizables horizontalmente en pantallas muy estrechas */}
                  <div className="mb-3 mb-md-4">
                    <div
                      className="da-carousel-tabs-scroll d-flex flex-nowrap flex-sm-wrap gap-2"
                      role="tablist"
                    >
                      {ORIGIN_SLIDES.map((item, tabIdx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveIndex(tabIdx)}
                          className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold text-nowrap da-carousel-tab ${
                            tabIdx === activeIndex ? "active" : ""
                          }`}
                        >
                          {item.tabLabel}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="row align-items-center g-3 g-lg-4">
                    {/* Texto principal y botones */}
                    <div className="col-lg-7">
                      <span className="badge bg-da-accent text-white px-3 py-2 mb-2 mb-md-3 fw-bold">
                        {slide.badge}
                      </span>
                      <HeadingTag className="display-5 fw-bold mb-2 mb-md-3 da-hero-title">
                        {slide.title}
                      </HeadingTag>
                      <p
                        className="lead mb-3 mb-md-4 da-hero-desc"
                        style={{ color: "#f5f1e6", opacity: 0.92 }}
                      >
                        {slide.description}
                      </p>

                      {/* En móvil ocupan el 100% del ancho; en sm+ van en fila */}
                      <div className="d-grid d-sm-flex flex-wrap gap-2 gap-sm-3">
                        <a
                          href={getWhatsAppLink(slide.waMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-da-accent btn-lg px-4 rounded-pill shadow fw-semibold"
                        >
                          <i className="bi bi-whatsapp me-2"></i>
                          {slide.ctaText}
                        </a>
                        <a
                          href="#presentaciones"
                          className="btn btn-outline-light btn-lg px-4 rounded-pill"
                        >
                          Ver presentaciones
                        </a>
                      </div>
                    </div>

                    {/* Tarjeta de detalles */}
                    <div className="col-lg-5 mt-3 mt-lg-0">
                      <div className="da-carousel-card rounded-4 p-3 p-sm-4 shadow-lg">
                        <div className="d-flex align-items-center justify-content-between mb-2 mb-sm-3">
                          <span className="fw-bold text-uppercase small text-da-accent">
                            {slide.cardTitle}
                          </span>
                          <span className="small fw-semibold text-secondary">
                            0{index + 1} / 0{ORIGIN_SLIDES.length}
                          </span>
                        </div>
                        <div className="d-flex flex-column gap-2 gap-sm-3">
                          {slide.highlights.map((item) => (
                            <div
                              key={item.label}
                              className="d-flex align-items-center gap-2 gap-sm-3 p-2 p-sm-3 rounded-3 bg-white da-highlight-item"
                            >
                              <div className="da-highlight-icon d-flex align-items-center justify-content-center rounded-3 bg-da-soft text-da-primary flex-shrink-0">
                                <i className={`bi ${item.icon} text-da-accent`}></i>
                              </div>
                              <div className="min-w-0">
                                <div className="small text-muted lh-sm">{item.label}</div>
                                <div className="fw-bold text-da-primary da-highlight-value">
                                  {item.value}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Barra de progreso */}
                  <div className="mt-3 mt-md-4">
                    <div className="da-carousel-progress">
                      <div
                        className="da-carousel-progress-bar"
                        style={{ width: progressWidth }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}