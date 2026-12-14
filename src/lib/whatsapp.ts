import { site } from "../data/site";

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function serviceMessage(service: string) {
  return `Hola Nataly! I'd love to book ${service} with Nailara Beauty. Could you share your availability and pricing?`;
}
