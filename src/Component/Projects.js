import React from "react";
import { useState } from "react";
import imgprojone from "../images/proj1.png"
import imgprojtwo from "../images/proj2.png"
import imgprojthree from "../images/proj3.png"
import imgprojfour from "../images/proj4.png"
import imgprojfive from "../images/proj5.png"
import imgprojsix from "../images/proj6.png"




function Project (){

  const [activeSection, setActiveSection] = useState("section1");


  return(

    <div className="Parent-Proj" id="projects">
      <div className="container">
        <div className="data-Proj3">
          <h1 className="mx-auto h1-proj-3"> <br/> Projects</h1>
          <p className="fs-4">I have worked on several front-end projects, including dynamic websites and web applications, where I utilized HTML, CSS, JavaScript, and frameworks like React to create responsive and user-friendly interfaces.</p>
        </div>
       






        <div className="nav-sec-3-container">
      <div className="nav-tabs">
        <button 
          className={`btn1-sec1 ${activeSection === "section1" ? "active" : ""}`}
          onClick={() => setActiveSection("section1")}
        >  1st Section </button>
        <button class="btn2-sec2"
          className={activeSection === "section2" ? "active" : ""}
          onClick={() => setActiveSection("section2")}
        > 2nd Section</button>
        <button 
          className={`btn3-sec3  ${activeSection === "section3" ? "active" : ""}`}
          onClick={() => setActiveSection("section3")}
        > 3rd Section </button>
      </div>
      </div>



    
      <div className="sections">
        {activeSection === "section1" && (
          <div className="section">

            <div className="parentCard">

            <div className="card">
            <img src={ imgprojone } alt="The Photo Proj-1"/>
            <div className="content">
              <h2>My Project-1</h2>
              <p>FullStack & Development</p>
            </div>
            </div>

            <div className="card">
            <img src={ imgprojtwo } alt="The Photo Proj-1"/>
            <div className="content">
              <h2>My Project-2</h2>
              <p>FullStack & Development</p>
            </div>
            </div>

            <div className="card">
            <img src={ imgprojthree } alt="The Photo Proj-1"/>
            <div className="content">
              <h2>My Project-3</h2>
              <p>FullStack & Development</p>
            </div>
            </div>

            </div>
<br/>
            <div className="parentCard">

            <div className="card">
            <img src={ imgprojfour } alt="The Photo Proj-1"/>
            <div className="content">
              <h2>My Project-4</h2>
              <p>FullStack & Development</p>
            </div>
            </div>

            <div className="card">
            <img src={ imgprojfive } alt="The Photo Proj-1"/>
            <div className="content">
              <h2>My Project-5</h2>
              <p>FullStack & Development</p>
            </div>
            </div>

            <div className="card">
            <img src={ imgprojsix } alt="The Photo Proj-1"/>
            <div className="content">
              <h2>My Project-6</h2>
              <p>FullStack & Development</p>
            </div>
            </div>

            </div>
<br/><br/><br/>
          </div>
        )}

        {activeSection === "section3" && (
          <div className="section ">
            <p className="data-sec-3 fs-4"> I have developed multiple projects using React, where I built interactive and dynamic user interfaces with a focus on performance and responsiveness. These projects involved state management with Redux, component-based architecture, and integrating APIs to enhance functionality. </p>
          </div>
        )}
      </div>
  




      </div>
    </div>




  );
}
export default Project ;