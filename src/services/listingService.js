import http from "./httpService";
import config from "../config.json";

const api = config.apiUrl;

export async function getListings(params = {}) {
  const { data } = await http.get(`${api}/listings`, { params });
  return data;
}

export async function getListing(id) {
  const { data } = await http.get(`${api}/listings/${id}`);
  return data;
}

export async function getListingContact(id) {
  const { data } = await http.get(`${api}/listings/${id}/contact`);
  return data;
}

export async function getMyListings() {
  const { data } = await http.get(`${api}/my-listings`);
  return data;
}

export async function getMyListing(id) {
  const { data } = await http.get(`${api}/my-listings/${id}`);
  return data;
}

export async function createListing(formData) {
  const { data } = await http.post(`${api}/my-listings`, formData);
  return data;
}

export async function updateListing(id, formData) {
  formData.append("_method", "PUT");
  const { data } = await http.post(`${api}/my-listings/${id}`, formData);
  return data;
}

export async function deleteListing(id) {
  const { data } = await http.delete(`${api}/my-listings/${id}`);
  return data;
}

export const LISTING_TYPES = {
  sale: "للبيع",
  rent: "للإيجار",
};

export const PROPERTY_TYPES = {
  apartment: "شقة",
  villa: "فيلا",
  land: "أرض",
  commercial: "محل تجاري",
  office: "مكتب",
  warehouse: "مستودع",
  other: "أخرى",
};

export const CURRENCIES = {
  ILS: "شيكل",
  JOD: "دينار",
  USD: "دولار",
};

export function listingTypeLabel(type) {
  return LISTING_TYPES[type] || type;
}

export function propertyTypeLabel(type) {
  return PROPERTY_TYPES[type] || type;
}

export function currencyLabel(code) {
  return CURRENCIES[code] || code;
}

export default {
  getListings,
  getListing,
  getListingContact,
  getMyListings,
  getMyListing,
  createListing,
  updateListing,
  deleteListing,
};
