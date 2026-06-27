const notes = [
  {
    title: "Understanding Faith",
    file: "/notes/faith.pdf"
  },
  {
    title: "Winning Souls For Christ",
    file: "/notes/evangelism.pdf"
  }
];

export default function SermonNotes() {
  return (
    <section className="container py-5">

      <h2 className="text-center mb-4">

        Sermon Notes

      </h2>

      <div className="row">

        {notes.map((note, index) => (

          <div
            key={index}
            className="col-md-6 mb-3"
          >

            <div className="card shadow">

              <div className="card-body">

                <h5>{note.title}</h5>

                <a
                  href={note.file}
                  download
                  className="btn btn-primary"
                >
                  Download PDF
                </a>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}