// Bloc de chargement 
export function ChargementCartes({ nombre = 3 }: { nombre?: number }) {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Chargement des événements…</span>
      <div className="grille-cartes" aria-hidden="true">
        {Array.from({ length: nombre }, (_, i) => (
          <div key={i} className="squelette" />
        ))}
      </div>
    </div>
  );
}
