import React from 'react'

const Navbar = () => {
  return (
    <div style={{display:'flex', justifyContent:'space-evenly'}}>Navbar
    <Link to="/home">
        <div style={{fontSize:'larger', padding:'20px'}}>Home</div>
        </Link>
        <Link to="/products">
        <div style={{fontSize:'larger', padding:'20px'}}>Products</div>
        </Link>
        <Link to="/about">
        <div style={{fontSize:'larger', padding:'20px'}}>About</div>
        </Link>
        <Link to="/contact">
        <div style={{fontSize:'larger', padding:'20px'}}>Contact</div>
        </Link>
        <Link to="/profile">
        <div style={{fontSize:'larger', padding:'20px'}}>Profile</div>
        </Link>
        <Link to="/notfound">
        <div style={{width:'100%'}}>Not Found</div>
        </Link>
    </div>
  )
}

export default Navbar