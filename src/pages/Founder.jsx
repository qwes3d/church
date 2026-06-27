import PageHeader from "../components/PageHeader";

export default function Founder() {
  return (
    <>
      <PageHeader
        title="Founder & Senior Pastor"
        subtitle="The Vision Bearer of Christ Awareness Bible Church Int'l"
      />

      <section
        className="container py-5"
        data-aos="fade-up"
      >
        <div className="row align-items-center">

          <div className="col-lg-4">
            <img
              src="/images/founder.jpeg"
              alt="Founder"
              className="img-fluid rounded shadow"
            />
          </div>

          <div className="col-lg-8">

            <h2>Apostle Paul Uchenna Duru</h2>

            <p>
              Apostle Paul Uchenna Duru is the founder and senior pastor
              of Christ Awareness Bible Church Int'l
              (A.K.A. Victors' Chapel).
            </p>

            <p>
              Through divine inspiration and unwavering obedience,
              he answered God's call to establish a ministry
              dedicated to evangelism, discipleship, soul winning,
              and preparing people for eternity.
            </p>

            <p>
              His ministry journey includes pastoral service,
              church planting, evangelistic outreaches,
              leadership development, and teaching believers
              the uncompromising Word of God.
            </p>

            <blockquote className="blockquote mt-4">
              <p>
                "Now the time has come to emancipate the world
                from the enslavement of the devil through evangelism."
              </p>
            </blockquote>

          </div>

        </div>
      </section>
    </>
  );
}