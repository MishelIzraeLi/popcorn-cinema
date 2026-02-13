import React from 'react'
import { Link } from 'react-router-dom'

export default function MovieItem({ item }) {
  return (
    <article className='col-md-6 p-3' style={{ background: "#781400" }}>
      <div className='p-2 border h-100 shadow-sm rounded-4 post-hover bg-light bg-gradient' style={{ color: "#040402" }}>
        <div className="d-flex gap-3">
          <img src={item.Poster} alt="Poster" style={{ width: 150 }} />
          <div>
            <h2>{item.Title}</h2>
            <div >Year: {item.Year} </div>
            <Link to={"/info/" + item.imdbID}>
              <button className='btn btn-dark mt-2'>More info</button>
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
