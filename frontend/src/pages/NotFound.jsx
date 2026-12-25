export default function NotFound() {
  return (
    <div className="wrap" style={{ padding: '96px 0', textAlign: 'center' }}>
      <h1>Page non trouvée</h1>
      <p className="lead">La page que vous recherchez n'existe pas.</p>
      <a href="/" className="btn b1" style={{ marginTop: 24 }}>Retour à l'accueil</a>
    </div>
  );
}
