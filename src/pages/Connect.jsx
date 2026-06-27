import PageHeader from "../components/PageHeader";
import { Link } from "react-router-dom";

export default function Connect() {
  return (
    <>
      <PageHeader
        title="Connect With Us"
        subtitle="We Would Love To Hear From You"
      />

      <div className="container py-5">

        <div className="row g-4">

          <div className="col-md-4">
            <Link
              to="/prayer"
              className="text-decoration-none"
            >
              <div className="connect-card">
                <h3>🙏 Prayer Request</h3>
                <p>Submit your prayer needs.</p>
              </div>
            </Link>
          </div>

          <div className="col-md-4">
            <Link
              to="/counselling"
              className="text-decoration-none"
            >
              <div className="connect-card">
                <h3>📖 Counselling</h3>
                <p>Book a counselling session.</p>
              </div>
            </Link>
          </div>

          <div className="col-md-4">
            <Link
              to="/testimony"
              className="text-decoration-none"
            >
              <div className="connect-card">
                <h3>✨ Testimony</h3>
                <p>Share what God has done.</p>
              </div>
            </Link>
          </div>

        </div>

      </div>
    </>
  );
}