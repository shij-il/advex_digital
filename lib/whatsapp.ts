import type { Package } from "./packages";

// Business number (country code, no + or leading 0)
export const PHONE = "917907758595";
export const LOCATION = "Cravio, Mannarkad";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function waLink(pkg?: Package, offer = false): string {
  let message: string;

  if (pkg) {
    const onOffer = offer && pkg.offerPrice !== undefined;
    const priceText = onOffer
      ? `${inr(pkg.offerPrice as number)} (offer price, regular ${inr(pkg.price)})`
      : inr(pkg.price);

    message = `Hello Advex Digital! I'm interested in the ${pkg.name} Package. Package: ${pkg.name}. Duration: ${pkg.duration}. Price: ${priceText}. Location: ${LOCATION}.${
      pkg.audience ? ` Business status: ${pkg.audience}. Opening date: ` : ""
    } Please share the available start dates and booking details.`;
  } else {
    message = `Hello Advex Digital! I'd like to know more about advertising on your LED screen in ${LOCATION}.`;
  }

  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

export function waEventLink(): string {
  const message = `Hello Advex Digital! I'd like to show an event or function on your LED screen in ${LOCATION}. Event type: . Date: . Please share the available slots and pricing.`;
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}