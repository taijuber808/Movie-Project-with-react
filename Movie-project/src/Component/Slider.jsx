import React from "react";

function HeroSlider() {
  return (
    <div
      id="movieSlider"
      className="carousel slide carousel-fade"
      data-bs-ride="carousel"
      style={{marginTop:"3%"}}
    >
      <div className="carousel-inner">

        {/* Slide 1 */}
        <div className="carousel-item active">
          <img
            src="https://www.trpnewstv.com/wp-content/uploads/2026/01/Mercy-1024x683.png"
            className="d-block w-100"
            alt="Movie"
            style={{ height: "90vh", objectFit: "cover"  }}
          />

          <div className="carousel-caption text-start">
            <h1 className="fw-bold">MERCY</h1>
            <p>The epic conclusion of the Infinity Saga.</p>

            <button className="btn btn-danger me-2">
              Watch Trailer
            </button>

            <button className="btn btn-light">
              Details
            </button>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <img
            src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c"
            className="d-block w-100"
            alt="Movie"
            style={{ height: "90vh", objectFit: "cover" }}
          />

          <div className="carousel-caption text-start">
            <h1 className="fw-bold">Interstellar</h1>
            <p>A journey beyond the stars.</p>

            <button className="btn btn-danger me-2">
              Watch Trailer
            </button>

            <button className="btn btn-light">
              Details
            </button>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-item">
          <img
            src="https://images.unsplash.com/photo-1536440136628-849c177e76a1"
            className="d-block w-100"
            alt="Movie"
            style={{ height: "90vh", objectFit: "cover" }}
          />

          <div className="carousel-caption text-start">
            <h1 className="fw-bold">Joker</h1>
            <p>Put on a happy face.</p>

            <button className="btn btn-danger me-2">
              Watch Trailer
            </button>

            <button className="btn btn-light">
              Details
            </button>
          </div>
        </div>
        <div className="carousel-item active">
          <img
            src="https://gamedevolution.com/wp-content/uploads/2024/04/Toy-Story-5.jpg"
            className="d-block w-100"
            alt="Movie"
            style={{ height: "90vh", objectFit: "cover"  }}
          />

          <div className="carousel-caption text-start">
            <h1 className="fw-bold">TOY STORY : 5 </h1>
            <p>TOY STORY 5 waltpeter20 on DeviantArt</p>

            <button className="btn btn-danger me-2">
              Watch Trailer
            </button>

            <button className="btn btn-light">
              Details
            </button>
          </div>
        </div>

      </div>

      {/* Prev Button */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#movieSlider"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      {/* Next Button */}
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#movieSlider"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}

export default HeroSlider;