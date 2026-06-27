import { church } from "../config/church";

export default function Contact() {
  return (
    <div className="container py-5">

      <h1>Contact Us</h1>

      <p>{church.address}</p>

      <p>Email: {church.email}</p>

      <p>WhatsApp: {church.whatsapp}</p>

      <iframe
        title="Church Location"
        src="https://maps.google.com/maps?q=Owerri&t=&z=13&ie=UTF8&iwloc=&output=embed"
        width="100%"
        height="400"
      />

    </div>
  );
}