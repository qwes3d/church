import { FaWhatsapp } from "react-icons/fa";
import { church } from "../configs/church";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${church.whatsapp}`}
      className="whatsapp-btn"
      target="_blank"
      rel="noreferrer"
    >
      <FaWhatsapp />
    </a>
  );
}