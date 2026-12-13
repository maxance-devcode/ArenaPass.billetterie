

const formatDollars = new Intl.NumberFormat("fr-CA", {
  style: "currency",
  currency: "CAD",
});

const formatDateHeure = new Intl.DateTimeFormat("fr-CA", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "America/Toronto", // heure de Montréal
});

const formatHeure = new Intl.DateTimeFormat("fr-CA", {
  timeStyle: "short",
  timeZone: "America/Toronto",
});

// 4599 -> « 45,99 $ »
export function formaterCents(cents: number): string {
  if (!Number.isInteger(cents)) {
    throw new Error(`Montant invalide : ${cents} doit être un entier en cents`);
  }
  return formatDollars.format(cents / 100);
}


export function formaterDateHeure(date: Date): string {
  return formatDateHeure.format(date);
}

export function formaterHeure(date: Date): string {
  return formatHeure.format(date);
}
