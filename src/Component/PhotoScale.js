// import React from "react";
// import { useEffect, useRef, useState } from "react"; 
// import PhotoScale from "../images/logo.webp"


// const ImageSection = () => {
//   const imageRef = useRef(null);
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//         }
//       },
//       { threshold: 0.5 } // يتم التفعيل عندما يكون 50% من العنصر ظاهرًا
//     );

//     if (imageRef.current) {
//       observer.observe(imageRef.current);
//     }

//     return () => {
//       if (imageRef.current) {
//         observer.unobserve(imageRef.current);
//       }
//     };
//   }, []);

//   return (
//     <div className="image-container">
//       <img
//         ref={imageRef}
//         src={PhotoScale}
//         alt="Sample"
//         className={image `${isVisible ? "zoom-in" : ""}`}
//       />
//     </div>
//   );
// };

// export default ImageSection;