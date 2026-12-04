import "./App.css";
import { useState } from "react";

const App = () => {
  const [search,setSearch] = useState("");
  const [result,setResult] = useState([]);
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);
  const API_KEY = "25c21032"; // Replace with your actual API key

  async function searchMovie(e){
    e.preventDefault();
    setLoading(true);
    let url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(search)}`;
    try{
      const res = await fetch(url);
      if(!res.ok) throw new Error("Movie not found");
      const data = await res.json();
      if(data.Response === "False") throw new Error(data.Error || "Movie not found");
      setResult(data.Search || []);
      setError("");
    }
    catch(err){
      setError(err.message);
    }
    finally{
      setLoading(false);
    }
  }

  return (<>
    <div className="container">
      <h1>Movie Search App</h1>
      <form onSubmit={searchMovie}>
        <input 
          type="search" 
          placeholder="Search for movies..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button>Search</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <div className="movie-list">
        {result.map((val)=>(
          <div className="movie-card" key={val.imdbID}>
            {val.Poster && val.Poster !== "N/A" && (
              <img src={val.Poster} alt={val.Title} />
            )}
            <h2>{val.Title}</h2>
            <p>Year: {val.Year}</p>
          </div>
        ))}
      </div>
    </div>
  </>)
}
export default App;