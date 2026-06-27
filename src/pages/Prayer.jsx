import PageHeader from "../components/PageHeader";
import { sendToWhatsApp } from "../utils/whatsapp";

export default function Prayer() {

  const handleSubmit = (e) => {

    e.preventDefault();

    const form = new FormData(e.target);

    const message = `🙏 PRAYER REQUEST

Name:
${form.get("name")}

Phone:
${form.get("phone")}

Prayer Request:
${form.get("request")}
`;

    sendToWhatsApp(message);
  };

  return (
    <>
      <PageHeader
        title="Prayer Request"
        subtitle="Let Us Stand In Faith With You"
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

          <textarea
            name="request"
            rows="6"
            className="form-control mb-3"
            placeholder="Prayer Request"
            required
          />

          <button className="btn btn-primary">
            Send Prayer Request
          </button>

        </form>

      </div>
    </>
  );
}