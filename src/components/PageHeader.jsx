export default function PageHeader({ title, subtitle }) {
  return (
    <section className="page-header">
      <div className="container text-center text-white">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}