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

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`navbar navbar-expand-lg fixed-top py-3 da-navbar ${
          scrolled ? "da-navbar--scrolled shadow-sm" : ""
        }`}
      >
        <div className="container">
          <a className="navbar-brand d-flex align-items-center py-0" href="#inicio">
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
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4">
              <li className="nav-item">
                <a className="nav-link" href="#presentaciones">
                  Presentaciones
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#origen">
                  El Origen
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contacto">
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

      

      {/* HERO */}
      <header id="inicio" className="hero-section pb-5" style={{ paddingTop: "8.25rem" }}>
        <div className="container py-lg-5 pt-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="badge bg-da-soft text-da-primary px-3 py-2 mb-3 fw-semibold">
                <i className="bi bi-geo-alt-fill text-da-accent me-1"></i>
                Directo desde Tumbes, Perú
              </span>
              <h1 className="display-4 fw-bold mb-3">
                Arroz de calidad superior, del campo a tu negocio y tu mesa.
              </h1>
              <p className="lead opacity-75 mb-4">
                Especialistas en venta al por mayor en sacos de 50 kg y ahora con nuestra
                nueva presentación familiar de 1 a 3 kg. Extra Premium y Extra Añejo.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <a
                  href={getWhatsAppLink("Hola, quiero cotizar sacos de 50 kg al por mayor de Arroz Don Ángel.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-da-accent btn-lg px-4"
                >
                  <i className="bi bi-whatsapp me-2"></i>
                  Pedidos Mayoristas (50 kg)
                </a>
                <a href="#presentaciones" className="btn btn-outline-light btn-lg px-4">
                  Ver presentaciones
                </a>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="bg-white text-dark rounded-4 p-4 shadow-lg">
                <h5 className="fw-bold text-da-primary mb-3">
                  <i className="bi bi-award-fill text-da-accent me-2"></i>
                  El sello de Don Ángel
                </h5>
                <div className="row g-3 text-center">
                  <div className="col-6">
                    <div className="p-3 rounded-3 bg-da-soft h-100">
                      <div className="fw-bold fs-5 text-da-primary">Tumbes</div>
                      <small className="text-muted">Tierra de origen</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="p-3 rounded-3 bg-da-soft h-100">
                      <div className="fw-bold fs-5 text-da-primary">50 kg</div>
                      <small className="text-muted">Extra premium</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="p-3 rounded-3 bg-da-soft h-100">
                      <div className="fw-bold fs-5 text-da-primary">Extra añejo</div>
                      <small className="text-muted">Selección premium</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="p-3 rounded-3 bg-da-soft h-100">
                      <div className="fw-bold fs-5 text-da-primary">Generaciones</div>
                      <small className="text-muted">Cultivando arroz</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* CARRUSEL DE ORIGEN CON IMAGEN DE FONDO */}
      <OriginCarousel getWhatsAppLink={getWhatsAppLink} />

      {/* PRESENTACIONES */}
      <section id="presentaciones" className="py-5 bg-da-soft">
        <div className="container py-4">
          <div className="text-center mb-5">
            <span className="text-uppercase fw-bold text-da-accent small">Nuestros Productos</span>
            <h2 className="fw-bold text-da-primary mt-1">Presentaciones para cada necesidad</h2>
            <p className="text-muted mx-auto" style={{ maxWidth: "620px" }}>
              Abastecemos a bodegas, restaurantes y distribuidores con sacos de 50 kg, y ahora
              llevamos la misma calidad premium directamente a tu hogar.
            </p>
          </div>

          <div className="row g-4">
            {/* Tarjeta Mayorista 50 kg */}
            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="badge bg-da-primary px-3 py-2">Mayorista</span>
                    <i className="bi bi-box-seam fs-2 text-da-accent"></i>
                  </div>
                  <h3 className="fw-bold text-da-primary">Sacos de 50 kg</h3>
                  <p className="text-muted">
                    Ideal para mercados, bodegas, distribuidores y restaurantes que buscan
                    rendimiento, grano parejo y abastecimiento constante.
                  </p>
                  <ul className="list-unstyled mb-4">
                    <li className="mb-2">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <strong>Extra Premium:</strong> grano seleccionado y alto rendimiento.
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <strong>Extra Añejo:</strong> cocción suelta, ideal para gastronomía.
                    </li>
                    <li>
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      Precios especiales por volumen.
                    </li>
                  </ul>
                  <a
                    href={getWhatsAppLink("Hola, deseo información y precios al por mayor para sacos de 50 kg de Arroz Don Ángel.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-da-primary mt-auto fw-semibold"
                  >
                    <i className="bi bi-whatsapp me-2"></i>
                    Cotizar sacos de 50 kg
                  </a>
                </div>
              </div>
            </div>

            {/* Tarjeta Nueva Presentación 1 a 3 kg */}
            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="badge bg-da-accent text-white px-3 py-2 fw-bold">
                      ¡Nuevo lanzamiento!
                    </span>
                    <i className="bi bi-bag-heart fs-2 text-da-accent"></i>
                  </div>
                  <h3 className="fw-bold text-da-primary">Bolsas de 1 a 3 kg</h3>
                  <p className="text-muted">
                    La misma selección premium que prefieren los mayoristas, ahora en formato
                    práctico para el consumo diario de las familias y minimarkets.
                  </p>
                  <ul className="list-unstyled mb-4">
                    <li className="mb-2">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      Presentaciones cómodas de 1 kg, 2 kg y 3 kg.
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      Disponible en <strong>Extra Premium</strong> y <strong>Extra Añejo</strong>.
                    </li>
                    <li>
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      Empaque listo para anaquel o despensa familiar.
                    </li>
                  </ul>
                  <a
                    href={getWhatsAppLink("Hola, me interesa la nueva presentación de 1 a 3 kg de Arroz Don Ángel.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-da-accent mt-auto"
                  >
                    <i className="bi bi-whatsapp me-2"></i>
                    Consultar presentación 1 a 3 kg
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EL ORIGEN */}
      <section id="origen" className="py-5">
        <div className="container py-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="text-uppercase fw-bold text-da-accent small">El Origen</span>
              <h2 className="display-6 fw-bold text-da-primary mt-1 mb-4">
                Todo comienza en la tierra.
              </h2>
              <p className="fs-5 text-secondary lh-lg">
                En <strong>Tumbes</strong>, el arroz es parte de la identidad de muchas familias.
                Aquí cada cosecha son meses de paciencia, de observar el clima y de respetar el
                tiempo que cada cultivo necesita.
              </p>
              <p className="fs-5 text-secondary lh-lg">
                Ese conocimiento no viene de un manual: viene de generaciones trabajando el campo.
              </p>
              <blockquote
                className="border-start border-4 ps-3 py-2 my-4 bg-da-soft rounded-end"
                style={{ borderColor: "var(--da-accent)" }}
              >
                <p className="mb-0 fw-semibold text-da-primary fst-italic">
                  “Ese conocimiento es el verdadero patrimonio de Don Ángel.”
                </p>
              </blockquote>
            </div>

            <div className="col-lg-6">
              <div className="bg-da-primary text-white rounded-4 p-5 shadow">
                <i className="bi bi-sun-fill text-da-accent fs-1 mb-3 d-block"></i>
                <h4 className="fw-bold mb-3">Tradición arrocera de Tumbes</h4>
                <p className="opacity-75 mb-4">
                  Cuidamos cada etapa del proceso: desde la siembra y el tiempo exacto de
                  maduración hasta el pilado y la selección final del grano.
                </p>
                <div className="d-flex align-items-center gap-3">
                  <i className="bi bi-shield-check fs-2 text-da-accent"></i>
                  <div>
                    <div className="fw-bold">Calidad garantizada en cada saco</div>
                    <small className="opacity-75">Selección Extra Premium y Extra Añejo</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / CONTACTO */}
      <section id="contacto" className="py-5 bg-da-primary text-white text-center">
        <div className="container py-4">
          <h2 className="fw-bold mb-3">¿Listo para hacer tu pedido?</h2>
          <p className="lead opacity-75 mx-auto mb-4" style={{ maxWidth: "600px" }}>
            Escríbenos directamente por WhatsApp Business para cotizaciones al por mayor
            (sacos de 50 kg) o pedidos de nuestra nueva línea de 1 a 3 kg.
          </p>
          <a
            href={getWhatsAppLink("Hola, vengo de la web de Arroz Don Ángel y quiero hacer una consulta.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-da-accent btn-lg px-5 fw-semibold shadow"
          >
            <i className="bi bi-whatsapp me-2"></i>
            Escribir por WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-4 bg-da-soft text-da-primary text-center border-top">
        <div className="container">
          <p className="mb-1 fw-bold">Arroz Don Ángel — Tumbes, Perú</p>
          <small className="text-muted">
            © {new Date().getFullYear()} Arroz Don Ángel. Todos los derechos reservados.
          </small>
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