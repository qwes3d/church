import { church } from "../config/church";

export const sendToWhatsApp = (message) => {

  window.open(
    `https://wa.me/${church.whatsapp}?text=${encodeURIComponent(message)}`,
    "_blank"
  );

};