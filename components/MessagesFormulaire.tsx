import type { EtatFormulaire } from "@/lib/validation/formulaire";

export function MessagesFormulaire({ etat }: { etat: EtatFormulaire }) {
  return (
    <>
      {etat.erreurGenerales?.map((message) => (
        <p key={message} role="alert" className="msg-erreur m-0">
          <span aria-hidden="true">⚠ </span>
          {message}
        </p>
      ))}
      {etat.succes && (
        <p role="status" className="msg-succes m-0">
          <span aria-hidden="true">✓ </span>
          {etat.succes}
        </p>
      )}
    </>
  );
}
