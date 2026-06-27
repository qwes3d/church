import PageHeader from "../components/PageHeader";
import { sendToWhatsApp } from "../utils/whatsapp";

export default function Counselling() {

  const handleSubmit = (e) => {

    e.preventDefault();

    const form = new FormData(e.target);

    const message = `📖 COUNSELLING REQUEST

Name:
${form.get("name")}

Phone:
${form.get("phone")}

Preferred Date:
${form.get("date")}

Reason:
${form.get("message")}
`;

    sendToWhatsApp(message);
  };

  return (
    <>
      <PageHeader
        title="Counselling Request"
        subtitle="Biblical Guidance and Support"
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
            type="date"
            name="date"
            className="form-control mb-3"
          />

          <textarea
            name="message"
            rows="5"
            className="form-control mb-3"
            placeholder="Reason for counselling"
          />

          <button className="btn btn-warning">
            Book Counselling
          </button>

        </form>

      </div>
    </>
  );
}