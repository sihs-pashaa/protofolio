
import "./App.css";
import Navs from "./Component/Nav/Navs"
import Page1 from "./Component/page1"
import Writer from "./Component/typeWriter"
import Project from "./Component/Projects"
import Form from "./Component/Form"
import Footer from "./Component/Footer"
// import ImageSection from "./Component/PhotoScale"

function App() {
  return(
    <div className="App">
      <Navs/>
      <Page1/>
      <Writer/>
      <Project/>
      <Form/>
      <Footer/>
      {/* <ImageSection/> */}
    </div>
  )
};
export default App ;
