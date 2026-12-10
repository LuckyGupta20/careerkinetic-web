/* Address data, validation and formatting shared by the checkout form. */

export const PIN_RE = /^[1-9]\d{5}$/;

export type AddressParts = {
  pincode: string;
  area: string; // locality / post office chosen by the customer
  city: string; // district from the pincode lookup
  state: string;
  house: string; // flat / house number
  building: string; // building / society (optional)
  street: string; // street / road
  landmark: string; // optional
};

export const emptyAddress: AddressParts = {
  pincode: "",
  area: "",
  city: "",
  state: "",
  house: "",
  building: "",
  street: "",
  landmark: "",
};

export type AddressErrors = Partial<Record<keyof AddressParts, string>>;

/** Order to focus the first invalid field in. */
export const ADDRESS_FIELD_ORDER: (keyof AddressParts)[] = [
  "pincode",
  "area",
  "city",
  "state",
  "house",
  "building",
  "street",
  "landmark",
];

export function validateAddress(a: AddressParts): AddressErrors {
  const e: AddressErrors = {};
  if (!PIN_RE.test(a.pincode)) e.pincode = "Enter a valid 6-digit pincode.";
  if (!a.area.trim()) e.area = "Select or enter your area.";
  if (!a.city.trim()) e.city = "Enter your city.";
  if (!a.state.trim()) e.state = "Enter your state.";
  if (!a.house.trim()) e.house = "Enter your flat or house number.";
  if (!a.street.trim()) e.street = "Enter your street or road.";
  return e;
}

/** One line for the existing `address` / `shipAddress` string fields. */
export function formatAddress(a: AddressParts) {
  const parts = [a.house, a.building, a.street, a.landmark, a.area, a.city, a.state]
    .map((p) => p.trim())
    .filter(Boolean);
  return `${parts.join(", ")} - ${a.pincode}`;
}