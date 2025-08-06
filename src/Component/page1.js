import React from "react";
import { useTypewriter , Cursor } from "react-simple-typewriter";
import img from "../images/Hussein El-Desouky Ebrahim.jpg"


function Page1 (){
  
    const [text]   = useTypewriter ({
      words : ["FrontEnd Developer" , "BackEnd Developer" , "FullStack Development"],
      loop : true,
      typeSpeed: 100,  
      deleteSpeed: 50,  
      delaySpeed: 2000,
    });

  return(

    <div className=" bg-page1">

    <div class=" container parentpag1">
    <div class="datapage1">
      <p class="parpage1" >Welcome All In My Portfolio</p>


        <h1 className="container" style={{fontWeight:"bolder" }}>
        Hi !! I'm Hussein  El - desouky {"    "}
          <span style={{fontWeight : "bolder" , color : "blue"}}>
            {text}
          </span>
          <span style={{color: "blue"}}>
          <Cursor/>
          </span>
         
        </h1>


    <p class="par2page1">Hello Everyone . I have 1 year Of Experience In Web Development </p>
    <br/><br/><br/>
    <a href="#" class="btnpage1">Let’s Connect  <i class="fa-regular fa-circle-right"></i></a>
    </div>

    <div class="imgyouinma" >
    <img src= {img}  alt="Photo" class="imgyou"  />
    </div>
    </div>

    </div> // container

 
  )
}
export default Page1 ;