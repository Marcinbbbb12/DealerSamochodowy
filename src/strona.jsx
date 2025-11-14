import React, { useState } from "react";

export default function App() {

  const MovieCard = ({ movie }) => {
    const { title, genre, posterUrl, cena } = movie;

    return (
      <div
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          margin: "10px",
          borderRadius: "8px",
        }}
      >
        <img
          src={posterUrl}
          alt={`Plakat ${title}`}
          style={{ width: "200px", borderRadius: "5px" }}
        />
        <h3>{title}</h3>
        <p>Cena: {cena} zł</p>
        <p>{genre}</p>
      </div>
    );
  };

  
  const [moviesData, setMoviesData] = useState([
    {
      title: "Renault Clio 3 2006",
      genre: "Benzyna, 203k km, regularne serwisy.",
      cena: "12999",
      posterUrl:
        "https://ireland.apollo.olxcdn.com/v1/files/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmbiI6IjBmem53MWJ4djBqNjMtT1RPTU9UT1BMIiwidyI6W3siZm4iOiJ3ZzRnbnFwNnkxZi1PVE9NT1RPUEwiLCJzIjoiMTYiLCJhIjoiMCIsInAiOiIxMCwtMTAifV19.VQpDZ9cCoKGC-ijKNup9H2jWU1EiDs14WO1udVoricw/image;s=1440x0;q=80",
    },
    {
      title: "Golf 3",
      genre: "Benzyna 1.4, opony nówka, auto bez wkładu finansowego",
      cena: "1500",
      posterUrl:
        "https://ireland.apollo.olxcdn.com/v1/files/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmbiI6ImV5YjdjcTdyMHEyMjMtT1RPTU9UT1BMIiwidyI6W3siZm4iOiJ3ZzRnbnFwNnkxZi1PVE9NT1RPUEwiLCJzIjoiMTYiLCJhIjoiMCIsInAiOiIxMCwtMTAifV19.0YHVHcRmTRIa6l_mRju6letpTQYaGJkpks-jNEQe81k/image;s=1440x0;q=80",
    },
    {
      title: "Fiat 500 2024",
      genre: "Auto EV, mały, miejski, ekonomiczny",
      cena: "70000",
      posterUrl:
        "https://ireland.apollo.olxcdn.com/v1/files/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmbiI6Img4Z3plajg0ZDQ3YjItT1RPTU9UT1BMIiwidyI6W3siZm4iOiJ3ZzRnbnFwNnkxZi1PVE9NT1RPUEwiLCJzIjoiMTYiLCJhIjoiMCIsInAiOiIxMCwtMTAifV19.fdS9viffCroi4zbiN2hEMrjUyHi2wz186gPeELrwCBs/image;s=1024x0;q=80",
    },
  ]);

  
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [cena, setCena] = useState("");
  const [posterUrl, setPosterUrl] = useState("");

 
  const dodajOgloszenie = (e) => {
    e.preventDefault();

    if (!title || !genre || !cena || !posterUrl) {
      alert("Wypełnij wszystkie pola!");
      return;
    }

    const nowe = { title, genre, cena, posterUrl };

    
    setMoviesData([...moviesData, nowe]);

    
    setTitle("");
    setGenre("");
    setCena("");
    setPosterUrl("");

    alert("Dodano nowe ogłoszenie!");
  };

  return (
    <>
      <div>
        <h1>Pseudootomoto</h1>
        <h2>Dodaj nowe ogłoszenie</h2>

       
        <form onSubmit={dodajOgloszenie}>
          <input
            type="text"
            placeholder="Nazwa samochodu"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ display: "block", margin: "8px 0", width: "300px" }}
          />

          <input
            type="text"
            placeholder="Opis"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            style={{ display: "block", margin: "8px 0", width: "300px" }}
          />

          <input
            type="number"
            placeholder="Cena"
            value={cena}
            onChange={(e) => setCena(e.target.value)}
            style={{ display: "block", margin: "8px 0", width: "300px" }}
          />

          <input
            type="text"
            placeholder="Link do zdjęcia"
            value={posterUrl}
            onChange={(e) => setPosterUrl(e.target.value)}
            style={{ display: "block", margin: "8px 0", width: "300px" }}
          />

          <button type="submit">Dodaj ogłoszenie</button>
        </form>

        <h1>Oferty samochodów</h1>
      </div>

     
      {moviesData.map((movie, index) => (
        <MovieCard key={index} movie={movie} />
      ))}
    </>
  );
}

