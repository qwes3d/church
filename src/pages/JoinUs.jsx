import PageHeader from "../components/PageHeader";
import { sendToWhatsApp } from "../utils/whatsapp";

export default function JoinUs() {

  const handleSubmit = (e) => {

    e.preventDefault();

    const form = new FormData(e.target);

    const message = `NEW MEMBER INTEREST

Name:
${form.get("name")}

Phone:
${form.get("phone")}

Location:
${form.get("location")}

Message:
${form.get("message")}
`;

    sendToWhatsApp(message);
  };

  return (
    <>
      <PageHeader
        title="Join Our Church Family"
        subtitle="We Welcome You"
      />

      <div className="container py-5">

        <form onSubmit={handleSubmit}>

          <input
            name="name"
            className="form-control mb-3"
            placeholder="Full Name"
            required
          />

          <input
            name="phone"
            className="form-control mb-3"
            placeholder="Phone Number"
          />

          <input
            name="location"
            className="form-control mb-3"
            placeholder="Location"
          />

          <textarea
            name="message"
            className="form-control mb-3"
            rows="5"
            placeholder="Tell us about yourself"
          />

          <button className="btn btn-primary">
            Join Via WhatsApp
          </button>

        </form>

      </div>
    </>
  );
}