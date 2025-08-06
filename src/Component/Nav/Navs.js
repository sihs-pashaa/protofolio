
import "./Navs.css"
import { useState } from "react";
import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logo from '../../images/logo.jpg'; 

function Navs() {


  const [color , setColor] = useState(false)
  const changeColor = () =>{
    if(window.scrollY >=90){
      setColor(true)
    }else{
      setColor(false)
    }
  }
window.addEventListener("scroll" , changeColor )





  return (
    <div className={color ? " navpage1 navpage1-bg" : "navpage1"}>
    <Navbar expand="lg" className="navbar navbar-expand-lg navbar-dark  mt-2 p-4 navpage1"> 
      <Container>
        <Navbar.Brand href="/home">
          <img
            src={logo}
            alt="Logo"
            width="40"
            height="40"
            className="d-inline-block align-top"
          />{' '}
          Hussein
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="navbar-nav ms-auto">
            <Nav.Link className='nav-item  active fs-4 me-4' class="nav-link" href="/home">Home</Nav.Link>
            <Nav.Link className='nav-item   fs-4 me-4' class="nav-link" href="#skills">Skills</Nav.Link>
            <Nav.Link className='nav-item   fs-4 me-4' class="nav-link" href="#projects">Projects</Nav.Link>
            <Nav.Link className='nav-item   fs-4 me-4' class="nav-link" href="#footer">Footer</Nav.Link>
          </Nav>

          <Nav className="navbar-nav ms-3">
            <Nav.Link className='nav-item fs-4 icon-circle' class="nav-link  " href="https://www.linkedin.com/in/hussein-eldesouky-909758317?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"><i class="fa-brands fa-linkedin-in"/></Nav.Link>
            <Nav.Link className='nav-item fs-4 icon-circle' class="nav-link" href="https://www.facebook.com/share/1Ay8jQsFYx/"><i class="fa-brands fa-facebook-f"/></Nav.Link>
            <Nav.Link className='nav-item fs-4 icon-circle me-5' class="nav-link" href="https://www.instagram.com/sihs_pashaa?igsh=bjRjcjMzeXhzcjFk"><i class="fab fa-instagram "/></Nav.Link>
          </Nav>

          <Nav class="letbefore">
            <Nav.Link className='letCon py-1 px-5 fs-4' href="/connect">Let's Connect</Nav.Link>
          </Nav>




        </Navbar.Collapse>
      </Container>
    </Navbar>

    </div>

  );
}

export default Navs;