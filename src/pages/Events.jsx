import PageHeader from "../components/PageHeader";

const events = [
  {
    title: "Prayer & Deliverance Service",
    date: "July 20, 2026"
  },
  {
    title: "Community Evangelism Outreach",
    date: "August 2, 2026"
  },
  {
    title: "Annual Crusade",
    date: "December 2026"
  }
];

export default function Events() {
  return (
    <>
      <PageHeader
        title="Upcoming Events"
        subtitle="Join Us For Kingdom Activities"
      />

      <div className="container py-5">

        {events.map((event, index) => (

          <div
            key={index}
            className="card shadow mb-3"
          >

            <div className="card-body">

              <h4>{event.title}</h4>

              <p>{event.date}</p>

            </div>

          </div>

        ))}

      </div>
    </>
  );
}