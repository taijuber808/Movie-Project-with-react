import React, { useEffect, useState } from "react";

function Movies() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("/movie.json")
      .then((res) => res.json())
      .then((data) => setMovies(data));
  }, []);
  

  return (
    <div className="container" style={{marginTop:"78px"}}>

      <div className="row">
        {movies.map((movie) => (
          <div key={movie.id} className="col-md-3 mb-4">
            <div className="card h-100 shadow">
              
              <img
                src={movie.poster}
                alt={movie.title}
                className="card-img-top"
              />

              <div className="card-body">
                <h5>{movie.title}</h5>
                <p>⭐ {movie.rating}</p>
                <p>{movie.year}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;