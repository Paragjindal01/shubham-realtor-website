import ottawaListings from "./ottawaListings.json";

export type ListingStatus = "For Sale" | "For Lease";

export type Property = {
  slug: string;
  mls: string;
  address: string;
  city: string;
  region: string;
  price: number;
  beds: string | null;
  baths: string | null;
  sqft: string | null;
  type: string;
  status: ListingStatus;
  photo: string | null;
  brokerage: string;
  href: string;
};

export const listingSourceUrl = ottawaListings.sourceUrl;
export const listingCheckedOn = ottawaListings.checkedOn;
export const listingCheckedDate = new Intl.DateTimeFormat("en-CA", {
  dateStyle: "long",
  timeZone: "UTC",
}).format(new Date(listingCheckedOn));

export const properties: Property[] = ottawaListings.listings.map((listing) => ({
  slug: new URL(listing.detailUrl).pathname.split("/").pop() || listing.id.toLowerCase(),
  mls: listing.id,
  address: listing.address.replace(/, Ottawa, ON$/, ""),
  city: "Ottawa",
  region: "Ontario",
  price: listing.price,
  beds: listing.beds,
  baths: listing.baths,
  sqft: listing.sqft,
  type: "Residential",
  status: listing.transaction === "lease" ? "For Lease" : "For Sale",
  photo: `/assets/listings/${listing.id.toLowerCase()}.webp`,
  brokerage: listing.brokerage,
  href: listing.detailUrl,
}));

const cad = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 0,
});

export function money(property: Property) {
  return cad.format(property.price);
}

export function findProperty(slug: string) {
  return properties.find((property) => property.slug === slug);
}

export function similarTo(property: Property, limit = 3) {
  return properties
    .filter((item) => item.slug !== property.slug && item.status === property.status)
    .sort((a, b) => Math.abs(a.price - property.price) - Math.abs(b.price - property.price))
    .slice(0, limit);
}
