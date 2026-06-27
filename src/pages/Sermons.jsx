import PageHeader from "../components/PageHeader";
import LiveStream from "../components/LiveStream";
import AudioMessages from "../components/AudioMessages";
import SermonNotes from "../components/SermonNotes";

export default function Sermons() {
  return (
    <>
      <PageHeader
        title="Media Center"
        subtitle="Watch, Listen, Learn and Grow"
      />

      <LiveStream />

      <AudioMessages />

      <SermonNotes />
    </>
  );
}