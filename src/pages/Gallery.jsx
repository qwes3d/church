import PageHeader from "../components/PageHeader";

const photos = [
  "/images/gallery1.jpeg",
  "/images/gallery2.jpg",
  "/images/gallery3.jpg",
  "/images/gallery4.jpg",
  "/images/gallery5.jpg",
  "/images/gallery6.jpg"
];

export default function Gallery() {
  return (
    <>
      <PageHeader
        title="Church Gallery"
        subtitle="Moments of Worship, Fellowship and Evangelism"
      />

      <div className="container py-5">

        <div className="row">

          {photos.map((photo, index) => (

            <div
              key={index}
              className="col-md-4 mb-4"
            >

              <img
                src={photo}
                alt=""
                className="img-fluid rounded shadow"
              />

            </div>

          ))}

        </div>

      </div>
    </>
  );
}