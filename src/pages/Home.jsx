import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import MovieItem from '../components/MovieItem';
import SearchMovie from '../components/SearchMovie';

export default function Home() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query] = useSearchParams();


  useEffect(() => {
    doApi();
  }, [query])

  const doApi = async () => {
    const searchQ = query.get("s") || "black"
    const url = `https://omdbapi.com/?s=${searchQ}&apikey=5a292f28`;
    try {
      setLoading(true)
      setList([])
      const { data } = await axios.get(url);
      console.log(data);
      setList(data.Search || [])
      setLoading(false);

    }
    catch (error) {
      console.log(error);
    }
  }

  return (
    <div className='container-fluid p-0'>
      <div className='strip' />
      <div className='container'>
        <SearchMovie />
        {loading && <h3 className='text-light'>Loading...</h3>}
        <div className="row">
          {list.map(item => {
            return (
              <MovieItem key={item.imdbID} item={item} />
            )
          })}
          {!loading && list.length === 0 && (
            <h3 className="text-light">No results found</h3>
          )}

        </div>
      </div>
    </div>
  )
}
