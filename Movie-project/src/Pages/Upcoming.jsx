import React, { useEffect, useState } from "react";

function Upcoming() {
  const [upcomingMovies, setUpcomingMovies] = useState([]);

  useEffect(() => {
    fetch("/upcoming.json")
      .then((res) => res.json())
      .then((data) => setUpcomingMovies(data));
  }, []);

  return (
    <div className="container" style={{ marginTop: "78px" }}>
      <h2 className="text-warning mb-4">
        🎬 Upcoming Movies
      </h2>

      <div className="row">
        {upcomingMovies.map((movie) => (
          <div key={movie.id} className="col-md-3 mb-4">
            <div className="card h-100 shadow">
              <img
                src={movie.poster}
                alt={movie.title}
                className="card-img-top"
              />

              <div className="card-body">
                <h5>{movie.title}</h5>

                <p className="text-muted">
                  📅 {movie.year}
                </p>

                <span className="badge bg-warning text-dark">
                  Coming Soon
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Upcoming;