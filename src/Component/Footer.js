import React from "react";

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logo2 from '../images/logo.jpg'; 


function Footer (){






  return(
    <div className="parentFooter" id="footer">
      <div className="container  dataFooter ">
        <div className="paraFooter">
        <h2 className="hFooter">See My Projects At Once<br/>
        & Leave Here Your E-mail Address</h2>
        </div>

        <div className="inpFooter">
        <input type="email" id="email" class="email" placeholder="E-mail Address" required/>
      <button type="submit" className="subForm">submit</button>
        </div>


      </div>
  


<div className="editnav">
<Navbar expand="lg" className="navbar navbar-expand-lg navbar-dark   p-4 navpage2"> 
<Container>
  <Navbar.Brand href="/home">
    <img
      src={logo2}
      alt="Logo"
      width="50"
      height="40"
      className="d-inline-block align-top"
    />{' '}
    Hussein
  </Navbar.Brand>
  <Nav className="navbar-nav ms-3">
      <Nav.Link className='nav-item fs-4 icon-circle' class="nav-link  " href="https://www.linkedin.com/in/hussein-eldesouky-909758317?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"><i class="fa-brands fa-linkedin-in"/></Nav.Link>
      <Nav.Link className='nav-item fs-4 icon-circle' class="nav-link" href="https://www.facebook.com/share/1Ay8jQsFYx/"><i class="fa-brands fa-facebook-f"/></Nav.Link>
      <Nav.Link className='nav-item fs-4 icon-circle me-5' class="nav-link" href="https://www.instagram.com/sihs_pashaa?igsh=bjRjcjMzeXhzcjFk"><i class="fab fa-instagram "/></Nav.Link>
    </Nav>
    </Container>
    </Navbar>
    </div>
   

    <div className="copyRight">
      <p>--Copyright 2025-- All Rights Reserved Here By Hussein El-Desouky</p>

    </div>


    </div>


  )
}
export default Footer ; 