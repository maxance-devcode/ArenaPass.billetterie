

import type { EvenementCatalogue } from "./types";

export const evenementsFactices: EvenementCatalogue[] = [
  { id: "ev1", titre: "Gala de boxe amateur", sport: "Boxe", dateDebut: new Date("2027-02-14T22:00:00Z"), lieu: "Aréna Nord, Montréal", description: "Huit combats amateurs en une soirée, des poids légers aux poids lourds.", imageUrl: "/evenements/boxe.jpg", prixCents: 4500, placesRestantes: 120 },
  { id: "ev2", titre: "Tournoi de jiu-jitsu", sport: "Jiu-jitsu", dateDebut: new Date("2027-02-21T15:00:00Z"), lieu: "Centre sportif Est", description: "Tournoi par catégories de ceintures, de blanche à noire.", imageUrl: "/evenements/combats.jpg", prixCents: 1500, placesRestantes: 64 },
  { id: "ev3", titre: "Match de ligue locale", sport: "Basketball", dateDebut: new Date("2027-02-28T19:00:00Z"), lieu: "Gymnase Centre", description: "Match de la ligue locale : les deux premières équipes du classement.", imageUrl: "/evenements/basket.jpg", prixCents: 2500, placesRestantes: 8 },
  { id: "ev4", titre: "Combat MMA premium", sport: "MMA", dateDebut: new Date("2027-03-06T00:00:00Z"), lieu: "Aréna Nord, Montréal", description: "Carte principale de six combats de MMA, places premium au bord de la cage.", imageUrl: "/evenements/mma.jpg", prixCents: 9500, placesRestantes: 200 },
  { id: "ev5", titre: "Tournoi de ping-pong", sport: "Ping-pong", dateDebut: new Date("2027-03-13T18:00:00Z"), lieu: "Salle municipale", description: "Tournoi à élimination directe, ouvert à tous les niveaux.", imageUrl: "/evenements/ping.jpg", prixCents: 1500, placesRestantes: 0 },
  { id: "ev6", titre: "Tournoi de judo", sport: "Judo", dateDebut: new Date("2027-03-20T18:00:00Z"), lieu: "Dojo municipal Ouest", description: "Tournoi de judo par catégories de poids, des juniors aux seniors.", imageUrl: "/evenements/lutte.jpg", prixCents: 2500, placesRestantes: 90 },
];
