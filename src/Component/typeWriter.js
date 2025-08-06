import React from "react";
import { Swiper , SwiperSlide } from "swiper/react";
import { CircularProgressbar , buildStyles } from "react-circular-progressbar";
import { Navigation } from "swiper/modules";


const skills = [
  { title: "BackEnd Development", percentage: 95 },
  { title: "Data Science", percentage: 80 },
  { title: "FrontEnd Development", percentage: 90 },
  { title: "UI/UX Design", percentage: 85 },
  { title: "Machine Learning", percentage: 75 },
];

function Writer(){
  return(
    <div class=" bg-page2">

<div class="container  containerskil " id="skills">

      <h1  className="titskils"> <br/> Skills</h1>
      <p className="fs-4">
      I have strong full-stack development skills, capable of working with both front-end and back-end technologies.<br></br>  I am proficient in HTML, CSS, and JavaScript for the front-end, and skilled in server-side languages like Node.js.</p>

      
      <div className="skills-slider">
        <Swiper
          spaceBetween={220}
          slidesPerView="auto"
          navigation ={{ nextEl : ".custom-next" , prevEl : ".custom-prev"}}
          loop={true}
          modules={[Navigation]}
        >
          {skills.map((skill, index) => (
            <SwiperSlide key={index} className="skill-slide">
              <div className="skill-card">
                <CircularProgressbar
                  value={skill.percentage}
                  text={`${skill.percentage}%`}
                  styles={buildStyles({
                    textColor: "#0000CD",
                    pathColor: "url(#blueGradient)",
                    trailColor: "rgba(255, 255, 255, 0.2)",
                    textSize: "16px",
                  
                  })}
                />
                <svg style={{ width: 0, height: 0, position: "absolute" }}>
                  <defs>
                    <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00c6ff" />  
                      <stop offset="100%" stopColor="#0072ff" /> 
                    </linearGradient>
                  </defs>
                </svg>
                <h3>{skill.title}</h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
           <div className="custom-prev">⬅</div>
           <div className="custom-next">➡</div>
      </div>
    </div>



    </div>
  );
}
export default Writer ;