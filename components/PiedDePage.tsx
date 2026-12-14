import { Suspense } from "react";
import { SelecteurRole } from "./SelecteurRole";

export function PiedDePage() {
  return (
    <footer className="conteneur py-12">
      <p className="muted m-0 text-[15px]">
        ArenaPass · 
      </p>
      <Suspense fallback={null}>
        <SelecteurRole />
      </Suspense>
    </footer>
  );
}
