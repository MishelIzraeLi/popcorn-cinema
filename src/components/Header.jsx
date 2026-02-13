import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="navbar navbar-dark" style={{ backgroundColor: "#781400" }}>
      <div className="container">
        <div className="row align-items-center">
          <div className="logo col-auto">
            <h2 style={{ color: "#040402" }}>POPCORN-CINEMA</h2>
          </div>
          <nav className='col-auto'>
            <ul className='d-flex'>
              <li><Link to="/">
                <button className='btn btn-dark'>Movie list</button>
              </Link></li>
            </ul>
          </nav>

        </div>
      </div>
    </header>
  )
}
