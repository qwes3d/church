import PageHeader from "../components/PageHeader";
import { sendToWhatsApp } from "../utils/whatsapp";

export default function Testimony() {

  const handleSubmit = (e) => {

    e.preventDefault();

    const form = new FormData(e.target);

    const message = `✨ TESTIMONY

Name:
${form.get("name")}

Location:
${form.get("location")}

Testimony:
${form.get("testimony")}
`;

    sendToWhatsApp(message);
  };

  return (
    <>
      <PageHeader
        title="Share Your Testimony"
        subtitle="Tell Us What God Has Done"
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
            name="location"
            className="form-control mb-3"
            placeholder="Location"
          />

          <textarea
            name="testimony"
            rows="6"
            className="form-control mb-3"
            placeholder="Share your testimony"
            required
          />

          <button className="btn btn-success">
            Submit Testimony
          </button>

        </form>

      </div>
    </>
  );
}