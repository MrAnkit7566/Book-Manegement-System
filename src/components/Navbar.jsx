import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className='navbar navbar-expand-sm bg-dark navbar-dark p-3'>
        <Link className='navbar-brand'>MyBookSystem</Link>
        <ul className='navbar-nav ms-auto fw-bold'>
          <li className='nav-item fs-5'>
          <Link to="/" className='nav-link  text-decoration-none'>Home</Link>
          </li>
          <li className='nav-item fs-5'>
              <Link to="/about" className='nav-link  text-decoration-none'>About</Link>
          </li>
          <li className='nav-item fs-5'>
              <Link to="/contact" className='nav-link  text-decoration-none'>Contact</Link>
          </li>
          <li className='nav-item fs-5'>
          <Link to="/addbook" className='nav-link  text-decoration-none'>Add Book</Link>
          </li>
          <li className='btn btn-primary fs-5'>
              <Link to="/login" className='text-light text-decoration-none'>Login</Link>
          </li>
        </ul>
        
    </nav>
  )
}
