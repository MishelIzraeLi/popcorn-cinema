import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

export default function MovieInfo() {
  const [MovieItem, setMovieItem] = useState({});
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  const params = useParams();


  useEffect(() => {
    doApi();
  }, [params.id])

  const doApi = async () => {
    const url = `https://www.omdbapi.com/?i=${params.id}&apikey=5a292f28`;
    try {
      setLoading(true);
      const { data } = await axios.get(url);
      console.log(data);
      setMovieItem(data)
      setLoading(false);
    }
    catch (error) {
      console.log(error)
    }
  }

  return (
    <div className='p-4'>
      <div className='container rounded-4 p-2 bg-light bg-gradient' style={{ textAlign: "center" }}>
        {loading ? <h3 className='text-light'>Loading...</h3> :
          <>
            <h2>{MovieItem.Title}</h2>
            <div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                <li><strong>Movie name:</strong> {MovieItem.Title} </li>
                <li><strong>Actors:</strong> {MovieItem.Actors} </li>
                <li><strong>Rating:</strong> {MovieItem.imdbRating} </li>
                <li><strong>Plot:</strong> {MovieItem.Plot} </li>
                <li><strong>Poster:</strong> </li>
                <img src={MovieItem.Poster} alt="Poster" />
              </ul>
            </div>
          </>
        }
        <div className='p-4'>
          <button className='btn btn-dark' onClick={() => {
            nav(-1)
          }}>Back to list</button>
        </div>
      </div>
    </div>
  )
}
