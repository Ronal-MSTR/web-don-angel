function App() {
  return (
    <div className="container py-5 text-center">
      <h1 className="fw-bold mb-3">Arroz Don Ángel</h1>
      <p className="text-muted mb-4">Entorno listo y desplegado en Cloudflare.</p>
      <a
        href="https://wa.me/51999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-success btn-lg"
      >
        <i className="bi bi-whatsapp me-2"></i>
        Pedir por WhatsApp
      </a>
    </div>
  );
}

export default App;