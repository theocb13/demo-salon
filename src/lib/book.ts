// Petit « bus » pour pré-remplir la réservation depuis n'importe quelle section
// (carte des rituels, diagnostic, équipe…), puis faire défiler jusqu'au module.
export type BookIntent = { serviceId?: string; stylistId?: string };

const EVENT = "seve:book";

export function requestBooking(intent: BookIntent) {
  window.dispatchEvent(new CustomEvent<BookIntent>(EVENT, { detail: intent }));
  document.getElementById("reserver")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function onBookingRequest(cb: (intent: BookIntent) => void) {
  const handler = (e: Event) => cb((e as CustomEvent<BookIntent>).detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}
