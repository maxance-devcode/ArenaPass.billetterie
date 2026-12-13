type Props = {
  id: string;
  nom: string;
  etiquette: string;
  min: number;
  max: number;
  valeur?: string;
  erreurs?: string[];
};

export function ChampNombre({ id, nom, etiquette, min, max, valeur, erreurs }: Props) {
  const idErreur = `${id}-erreur`;

  return (
    <div>
      <label htmlFor={id} className="label">
        {etiquette}
      </label>
      <input
        id={id}
        name={nom}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        step={1}
        defaultValue={valeur}
        required
        className="field mt-2"
        aria-invalid={erreurs ? true : undefined}
        aria-describedby={erreurs ? idErreur : undefined}
      />
      {erreurs && (
        <div id={idErreur} className="msg-erreur">
          {erreurs.map((message) => (
            <p key={message} className="m-0">
              <span aria-hidden="true">⚠ </span>
              {message}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
