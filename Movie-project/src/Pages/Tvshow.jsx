import React, { useEffect, useState } from "react";

function Tvshow() {
const [tvShows, setTvShows] = useState([]);

  useEffect(() => {
    fetch("/tvshows.json")
      .then((res) => res.json())
      .then((data) => setTvShows(data));
  }, []);


  return (
    <div className="container" style={{marginTop:"78px"}}>

      <div className="row">
       <div className="row">
          {tvShows.map((Show) => (
            <div key={Show.id} className="col-md-3 mb-4">
              <div className="card h-100 shadow">
                <img
                  src={Show.poster}
                  alt={Show.title}
                  className="card-img-top"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Tvshow;