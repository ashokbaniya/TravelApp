 import React from 'react';
 import {Carousel} from 'react-bootstrap';
// import { Fade } from 'react-slideshow-image';
// import 'react-slideshow-image/dist/styles.css'
import image1 from './images/image2.jpg';
// const fadeImages = [
//   './images/image1.jpg',
//   'images/image2.jpg',
// ];

// const App = () => {
//     return (
//         <>
//         <div className="slide-container">
//           <Fade>
//             <div className="each-fade">
//               <div className="image-container">
//                 <img src={image1} />
//               </div>
//               <h2>First Slide</h2>
//             </div>
//             <div className="each-fade">
//               <div className="image-container">
//                 <img src={fadeImages[1]} />
//               </div>
//               <h2>Second Slide</h2>
//             </div>
//             <div className="each-fade">
//               <div className="image-container">
//                 <img src={fadeImages[2]} />
//               </div>
//               <h2>Third Slide</h2>
//             </div>
//           </Fade>
//         </div>
//         </>
//       )
// }
// export default App;
const App = () => {
       return (
         <>
<Carousel style={{height: "100vh"}}>
  <Carousel.Item interval={1000}>
    <img
      className="d-block w-100"
      src={image1}
      alt="First slide"
      style={{height:"700px"}}
    />
    <Carousel.Caption>
      <h3>WeL COME TO CHITWAN</h3>
      <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
    </Carousel.Caption>
  </Carousel.Item>
  <Carousel.Item interval={500}>
    <img
      className="d-block w-100"
      src="holder.js/800x400?text=Second slide&bg=282c34"
      alt="Second slide"
    />
    <Carousel.Caption>
      <h3>Second slide label</h3>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    </Carousel.Caption>
  </Carousel.Item>
  <Carousel.Item>
    <img
      className="d-block w-100"
      src="holder.js/800x400?text=Third slide&bg=20232a"
      alt="Third slide"
    />
    <Carousel.Caption>
      <h3>Third slide label</h3>
      <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur.</p>
    </Carousel.Caption>
  </Carousel.Item>
</Carousel>
</>
       )}
export default App;