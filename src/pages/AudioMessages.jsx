const messages = [
  {
    title: "Victory Through Christ",
    file: "/audio/victory.mp3"
  },
  {
    title: "Faith That Overcomes",
    file: "/audio/faith.mp3"
  }
];

export default function AudioMessages() {
  return (
    <section className="container py-5">

      <h2 className="text-center mb-5">
        Audio Messages
      </h2>

      {messages.map((message, index) => (

        <div
          key={index}
          className="card shadow mb-3"
        >

          <div className="card-body">

            <h5>{message.title}</h5>

            <audio controls className="w-100">
              <source
                src={message.file}
                type="audio/mpeg"
              />
            </audio>

          </div>

        </div>

      ))}

    </section>
  );
}