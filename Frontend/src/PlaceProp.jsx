import React, { Component } from 'react';
import ReactDOM from 'react-dom';
import {Link,BrowserRouter, Switch, Route} from 'react-router-dom';
import './PlaceProp.css';
import Place from './PlaceC.jsx';
import Landing from './Nav.jsx';

export default class PlaceComp extends Component {
  constructor(props) {
    super(props);
    this.viewDetail = this.viewDetail.bind(this);
  }

viewDetail(a){ 
  {console.log(a.name)}
  return(
    <BrowserRouter>
    <Switch>
    <Route  path="/Place" render={(a)=><Place
      name={"ashoksdfghhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh"}
      location={a.description}
      description={a.description}
      avatar={"http://localhost:5000/"+ a.avatar}  />
    }/>
    </Switch>
    </BrowserRouter>)
    
 }
 render(props){
  return(
    <>
        <div className="cards">
            <div className="card">
                <img src={this.props.imgsrc} alt="image here" className="cardImg" />
                <p id="name">{this.props.name}</p>
                <p id="lctn">{this.props.location}</p>
                <button id="btn" onClick={()=>this.viewDetail(this.props)}><Link to="/Place">View</Link> </button>                 
            </div>
        </div>
    </>
  )
 }
}

