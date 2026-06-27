import PageHeader from "../components/PageHeader";

export default function History() {
  const timeline = [
    {
      year: "2017",
      title: "The Revelation",
      content:
        "While in Aba, Abia State, during a difficult season, God revealed the name Christ Awareness Bible Church Int'l through divine inspiration."
    },
    {
      year: "2019",
      title: "Relocation to Owerri",
      content:
        "The founder relocated to Owerri, where God continued preparing him for the ministry assignment."
    },
    {
      year: "2020",
      title: "Pastoral Preparation",
      content:
        "Served as a pastor and gained valuable leadership, ministerial and church planting experience."
    },
    {
      year: "2022",
      title: "Divine Mandate",
      content:
        "Received the mandate: 'Now the time has come to emancipate the world from the enslavement of the devil through evangelism.'"
    },
    {
      year: "2022",
      title: "Official Registration",
      content:
        "Christ Awareness Bible Church Int'l was officially registered on November 11, 2022."
    },
    {
      year: "2023",
      title: "Church Launch",
      content:
        "Following divine instruction, services began in the founder's parlour while evangelism continued throughout communities."
    },
    {
      year: "Present",
      title: "Global Vision",
      content:
        "The ministry continues advancing evangelism, discipleship, soul winning and church planting."
    }
  ];

  return (
    <>
      <PageHeader
        title="Church History"
        subtitle="A Journey of Divine Inspiration and Obedience"
      />

      <div className="container py-5">

        {timeline.map((item, index) => (
          <div key={index} className="timeline-card">

            <div className="timeline-year">
              {item.year}
            </div>

            <h3>{item.title}</h3>

            <p>{item.content}</p>

          </div>
        ))}

      </div>
    </>
  );
}