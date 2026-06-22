import { useEffect, useState } from "react";
import HeroSlider from "../Component/Slider";
import { Link } from "react-router-dom";

function Home() {
  const [movies, setMovies] = useState([]);
  const [tvShows, setTvShows] = useState([]);
  const [upcoming, setUpcoming] = useState([]);

  useEffect(() => {
    fetch("/tvshows.json")
      .then((res) => res.json())
      .then((data) => setTvShows(data));
  }, []);

  useEffect(() => {
    fetch("/movie.json")
      .then((res) => res.json())
      .then((data) => setMovies(data));
  }, []);

  useEffect(() => {
    fetch("/upcoming.json")
      .then((res) => res.json())
      .then((data) => setUpcoming(data));
  }, []);
  return (
    <>
      <HeroSlider />
      <section>
        <div className="container mt-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="text-danger"> Trending Movies</h2>

            <Link to="/movies" className="btn btn-outline-danger">
              View More →
            </Link>
          </div>

          <div className="row">
            {movies.slice(0, 4).map((movie) => (
              <div key={movie.id} className="col-md-3 mb-4">
                <div className="card h-100 shadow">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="card-img-top"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container mt-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="text-danger"> Popular Tv Show</h2>

            <Link to="/tvshow" className="btn btn-outline-danger">
              View More →
            </Link>
          </div>

          <div className="row">
            {tvShows.slice(0, 4).map((Show) => (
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
      </section>

      <section>
        <div className="container mt-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="text-danger">Up Coming</h2>

            <Link to="/upcoming" className="btn btn-outline-danger">
              View More →
            </Link>
          </div>

          <div className="row">
            {upcoming.slice(0, 4).map((movie) => (
              <div key={movie.id} className="col-md-3 mb-4">
                <div className="card h-100 shadow">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="card-img-top"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
