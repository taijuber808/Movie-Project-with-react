import React, { useEffect, useState } from "react";

function Serching({ search }) {
  const [movies, setMovies] = useState([]);
  const [tvShows, setTvShows] = useState([]);
  const [upcoming, setUpcoming] = useState([]);

  useEffect(() => {
    fetch("/movie.json")
      .then((res) => res.json())
      .then((data) => setMovies(data));

    fetch("/tvshows.json")
      .then((res) => res.json())
      .then((data) => setTvShows(data));

    fetch("/upcoming.json")
      .then((res) => res.json())
      .then((data) => setUpcoming(data));
  }, []);

  const allData = [...movies, ...tvShows, ...upcoming];

  const results = allData.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container" style={{ marginTop: "90px" }}>
      <h2>Search Results</h2>

      <div className="row">
        {results.map((item,index) => (
          <div key={index} className="col-md-3 mb-4">
            <div className="card">
              <img
                src={item.poster}
                alt={item.title}
                className="card-img-top"
              />

              <div className="card-body">
                <h5>{item.title}</h5>
                <p>⭐ {item.rating}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Serching;