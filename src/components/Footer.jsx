import { church } from "../config/church";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <h4>{church.name}</h4>

        <p>{church.address}</p>

        <p>
          © {new Date().getFullYear()} All Rights Reserved
        </p>

      </div>

    </footer>
  );
}