// import React from "react";
// import imgForm from "../images/Hussein El-Desouky Ebrahim.jpg"
// import { useState } from "react";

// function Form (){

//   const [isLoading, setIsLoading] = useState(false);
//   const handleSubmit = (event) => {
//     event.preventDefault(); 
//     setIsLoading(true); 
//     setTimeout(() => {
//       setIsLoading(false); 
//     }, 10000); 
//   };


//   return(
//     <div className="parentForm">
//       <div className="dataForm container">

//       <div className="imgForm">
//         <img src ={ imgForm } alt="PhotoForm"/>
//       </div>

//       <div className="styleForm">
//         <form onSubmit={handleSubmit}>
//           <h1 className="titForm">Get In Touch </h1>
//             <div class="row mb-3">
//                 <div class="col-md-6">
//                     <input type="text" class="form-control" id="firstName" placeholder="  First Name"/>
//                 </div>
//                 <div class="col-md-6">
//                     <input type="text" class="form-control" id="lastName" placeholder=" Last Name "/>
//                 </div>
//             </div>
//             <div class="row mb-3">
//                 <div class="col-md-6">
//                     <input type="text" class="form-control" id="firstName" placeholder="  E-mail Address "/>
//                 </div>
//                 <div class="col-md-6">
//                     <input type="text" class="form-control" id="lastName" placeholder="  Phone No. "/>
//                 </div>
//             </div>
//             <div class="mb-3">
//                 <textarea class="form-control form-control2" id="message" rows="4" placeholder="  Massage"></textarea>
//             </div>
//             <button type="submit" class="btn btn-primary btnForm" disabled={isLoading}> {isLoading ? 'Sending...' : 'Send'}</button>
//         </form>

//       </div>



//       </div>
//     </div>



//   );
// }
// export default Form;










// import React, { useState, useEffect } from "react";
// import imgForm from "../images/Hussein El-Desouky Ebrahim.jpg"; // تأكد من مسار الصورة
// import { useRef } from "react";

// function Form() {
//   const [isLoading, setIsLoading] = useState(false);
//   const [isInView, setIsInView] = useState(false); // لتغيير الحالة عند الدخول في العرض
//   const imgRef = useRef(null); // مرجع للصورة

//   const handleSubmit = (event) => {
//     event.preventDefault(); 
//     setIsLoading(true); 
//     setTimeout(() => {
//       setIsLoading(false); 
//     }, 10000); 
//   };

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsInView(true); // عندما يدخل السكشن في العرض
//         } else {
//           setIsInView(false); // عندما يخرج السكشن من العرض
//         }
//       },
//       { threshold: 0.5 } // ليتم التفعيل عندما يظهر 50% من العنصر
//     );

//     if (imgRef.current) {
//       observer.observe(imgRef.current); // مراقبة العنصر
//     }

//     return () => {
//       if (imgRef.current) {
//         observer.unobserve(imgRef.current); // إيقاف المراقبة عند إلغاء التفعيل
//       }
//     };
//   }, []);

//   return (
//     <div className="parentForm">
//       <div className="dataForm container">
//         <div className="imgForm" ref={imgRef}>
//           <img 
//             src={imgForm} 
//             alt="PhotoForm" 
//             className={isInView ? "zoomed" : ""} // إضافة الكلاس لتأثير التكبير
//           />
//         </div>

//         <div className="styleForm">
//           <form onSubmit={handleSubmit}>
//             <h1 className="titForm">Get In Touch</h1>
//             <div className="row mb-3">
//               <div className="col-md-6">
//                 <input type="text" className="form-control" id="firstName" placeholder="First Name" />
//               </div>
//               <div className="col-md-6">
//                 <input type="text" className="form-control" id="lastName" placeholder="Last Name" />
//               </div>
//             </div>
//             <div className="row mb-3">
//               <div className="col-md-6">
//                 <input type="text" className="form-control" id="email" placeholder="Email Address" />
//               </div>
//               <div className="col-md-6">
//                 <input type="text" className="form-control" id="phone" placeholder="Phone No." />
//               </div>
//             </div>
//             <div className="mb-3">
//               <textarea className="form-control form-control2" id="message" rows="4" placeholder="Message"></textarea>
//             </div>
//             <button type="submit" className="btn btn-primary btnForm" disabled={isLoading}>
//               {isLoading ? "Sending..." : "Send"}
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Form;










import React, { useState, useEffect, useRef } from "react";
import imgForm from "../images/Hussein El-Desouky Ebrahim.jpg"; 

function Form() {
  const [isLoading, setIsLoading] = useState(false);
  const [isInView, setIsInView] = useState(false); 
  const imgRef = useRef(null); 

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 10000);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true); 
        } else {
          setIsInView(false); 
        }
      },
      { threshold: 0.5 } 
    );

    if (imgRef.current) {
      observer.observe(imgRef.current); 
    }

    return () => {
      if (imgRef.current) {
        observer.unobserve(imgRef.current); 
      }
    };
  }, []);

  return (
    <div className="parentForm">
      <div className="dataForm container">
        <div className="imgForm" ref={imgRef}>
          <img
            src={imgForm}
            alt="PhotoForm"
            className={isInView ? "zoomed" : ""}
          />
        </div>

        <div className="styleForm">
          <form onSubmit={handleSubmit}>
            <h1 className="titForm">Get In Touch</h1>
            <div className="row mb-3">
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  id="firstName"
                  placeholder="First Name"
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  id="lastName"
                  placeholder="Last Name"
                />
              </div>
            </div>
            <div className="row mb-3">
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  id="email"
                  placeholder="Email Address"
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  id="phone"
                  placeholder="Phone No."
                />
              </div>
            </div>
            <div className="mb-3">
              <textarea
                className="form-control form-control2"
                id="message"
                rows="4"
                placeholder="Message"
              ></textarea>
            </div>
            <button
              type="submit"
              className="btn btn-primary btnForm"
              disabled={isLoading}
            >
              {isLoading ? "Sending..." : "Send"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Form;





