export default function Ministries() {
  return (
    <div className="container py-5">

      <h1>Church Ministries</h1>

      <div className="row">

        <div className="col-md-3">
          <div className="card ministry-card">
            <div className="card-body">
              Evangelism Ministry
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card ministry-card">
            <div className="card-body">
              Prayer Ministry
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card ministry-card">
            <div className="card-body">
              Bible Study Ministry
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card ministry-card">
            <div className="card-body">
              Counselling Ministry
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}