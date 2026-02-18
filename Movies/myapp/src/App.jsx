import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [search, setsearch]=useState("");
  const [movies, setmovies]=useState([]);

  const apikey="3003b738dc8ace4de97940b4acdcc9e7";
  const Base_URL="http://www.omdbapi.com/?t=";
  const IMG_URL="https://image.tmdb.org/t/p/w500";
  const searchmovie=async(e)=>{
    e.preventDefault();

    const response =await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${apikey}&query=${search}`);
    const data = await response.json();
    setmovies(data.results || []);

    const playTrailer = async (movieId) => {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${apikey}`
    );
    const data = await response.json();

    const trailer = data.results.find(
      (video) => video.type === "Trailer" && video.site === "YouTube"
    );

    if (trailer) {
      window.open(
        `https://www.youtube.com/watch?v=${trailer.key}`,
        "_blank"
      );
    } else {
      alert("Trailer not available");
    }
  };
  };

  return(
    <div className="background" style={{textAlign: "center", color: "white", padding: "20px"}}>
      <h1>Movies</h1>
      <h2>Search for your favorite movies!!</h2>

      <form onSubmit={searchmovie}>
        <input type="text"
        placeholder="Search here"
        value={search}
        onChange={(e) => setsearch(e.target.value)}
        style={{padding: "10px 15px", marginLeft: "10px", color: "purple", border:"none", borderRadius: "10px", backgroundColor: "whitesmoke", }} />
        
        <button type="submit" style={{padding: "10px 15px", marginLeft: "10px", color: "lavender", border:"none", borderRadius: "10px", backgroundColor: "purple", }}>
          Search
        </button>
      </form>

      <div className="movies-container">
        {movies.map((movie) =>(
          <div key={movie.id} className="movie-card">
          <h3>{movie.title}</h3>
          {movie.poster_path &&(
            <img src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
            alt={movie.title}
            style={{width: "100px"}}
            />
          )}
          <p>{movie.vote_average}</p>
          <button onClick={() => playTrailer(movie.id)}>Play Trailer</button>
          </div>
        ))}
      </div>
      </div>
    
  );
}