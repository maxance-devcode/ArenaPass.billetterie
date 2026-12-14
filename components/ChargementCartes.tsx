// Bloc de chargement 
export function ChargementCartes({ nombre = 3, libelle = "Chargement des événements…" }: { nombre?: number; libelle?: string }) {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">{libelle}</span>
      <div className="grille-cartes" aria-hidden="true">
        {Array.from({ length: nombre }, (_, i) => (
          <div key={i} className="squelette" />
        ))}
      </div>
    </div>
  );
}
