import { church } from "../config/church";

export default function ServiceTimes() {
  return (
    <section className="container py-5">

      <h2 className="text-center mb-5">
        Service Schedule
      </h2>

      <div className="row">

        <div className="col-md-3">
          <div className="card service-card">
            <div className="card-body text-center">
              <h5>Sunday Service</h5>
              <p>{church.sunday}</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card service-card">
            <div className="card-body text-center">
              <h5>Counselling</h5>
              <p>{church.counselling}</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card service-card">
            <div className="card-body text-center">
              <h5>Bible Study</h5>
              <p>{church.bibleStudy}</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card service-card">
            <div className="card-body text-center">
              <h5>Prayer Meeting</h5>
              <p>{church.prayerMeeting}</p>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}