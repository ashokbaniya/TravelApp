import Reac from 'react';
import './Nav.css';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'reactjs-popup/dist/index.css';
import image1 from './images/logo2.jpg';
export default function Nav(props) {    
    return (   
          <div class="topnav">
                <img src={image1} alt="First slide" style={{height:"73px",width:"100px"}} />
                <h1 id="tp">Visit**Chitwan</h1>
                <div id="left">
                    <Link className="l" to="/" style={{padding:"30px"}}>Home</Link>
                    <Link className="l" to="/RenderPlace" style={{padding:"30px"}} >Destination</Link>
                    <Link  className="l" to="/Hotel" style={{padding:"30px"}} >Hotel</Link>                   
                </div>
                <div id="right">                                
                <Link className="l" to={"/" +"Login"} style={{padding:"30px"}} >Login</Link>
                { props.showLogout &&  <h1 >{localStorage.getItem("user_name")}</h1>}
                { props.showLogout && <Link className="l" to="/" style={{padding:"30px"}} >LogOut</Link>}
                </div>                  
         </div> )
}

