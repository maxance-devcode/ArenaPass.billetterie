// import { Suspense } from "react";
// import { SelecteurRole } from "./SelecteurRole";

// export function PiedDePage() {
//   return (
//     <footer className="conteneur py-12">
//       <p className="muted m-0 text-[15px]">
//         ArenaPass · 
//       </p>
//       <Suspense fallback={null}>
//         <SelecteurRole />
//       </Suspense>
//     </footer>
//   );
// }
import { Suspense } from "react";
import { SelecteurRole } from "./SelecteurRole";

const GITHUB_MAXANCE = "https://github.com/maxance-devcode";
const GITHUB_FABIOLA = "https://github.com/favry0001";
const lien = "underline underline-offset-4 rounded-[6px] hover:text-[var(--label)]";

export function PiedDePage() {
  return (
    <footer className="conteneur py-12">
      <p className="muted m-0 text-[15px]">
        Réalisé par{" "}
        <a href={GITHUB_MAXANCE} target="_blank" rel="noopener noreferrer" className={lien}>
          Maxance
        </a>{" "}
        et{" "}
        <a href={GITHUB_FABIOLA} target="_blank" rel="noopener noreferrer" className={lien}>
          Fabiola
        </a>
      </p>
      <Suspense fallback={null}>
        <SelecteurRole />
      </Suspense>
    </footer>
  );
}