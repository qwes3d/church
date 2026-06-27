import { useEffect, useState } from "react";

export default function Countdown() {

  const calculateTime = () => {

    const now = new Date();

    const sunday = new Date();

    sunday.setDate(
      now.getDate() + ((7 - now.getDay()) % 7)
    );

    sunday.setHours(8, 0, 0, 0);

    const difference = sunday - now;

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor(
        (difference / (1000 * 60 * 60)) % 24
      ),
      minutes: Math.floor(
        (difference / (1000 * 60)) % 60
      ),
      seconds: Math.floor(
        (difference / 1000) % 60
      )
    };
  };

  const [time, setTime] = useState(calculateTime());

  useEffect(() => {

    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(timer);

  }, []);

  return (
    <section className="countdown-section">

      <div className="container text-center">

        <h2>Next Sunday Service</h2>

        <h1>
          {time.days}d {time.hours}h {time.minutes}m {time.seconds}s
        </h1>

      </div>

    </section>
  );
}