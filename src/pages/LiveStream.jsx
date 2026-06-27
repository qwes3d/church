export default function LiveStream() {
  return (
    <section className="live-stream">

      <div className="container text-center">

        <h2>Live Service Broadcast</h2>

        <p>
          Join our live services online.
        </p>

        <div className="ratio ratio-16x9">

          <iframe
            src="https://www.youtube.com/embed/live_stream?channel=YOUR_CHANNEL_ID"
            title="Live Stream"
            allowFullScreen
          />

        </div>

      </div>

    </section>
  );
}