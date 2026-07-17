import React, { Component } from 'react';
import ReactDOM from 'react-dom';
import PlaceComp from './PlaceProp.jsx'
import axios from 'axios';
import Nav from './Nav.jsx';
import ImgMediaCard from './AA.jsx'
export default class RenderPlace extends Component {
  constructor(props) {
    super(props);
    this.state = {business: []};
  }
  componentDidMount(){
    axios.get('http://localhost:5000/api/place/show')
      .then(res => {
        this.setState({ business: res.data.response });
      })
      .catch(function (error) {
        console.log(error);
      })
  }
  
render(props){
  const mystyle = {
    color: "red",
    textAlign: 'center',
    fontFamily: "Arial"
  };
  return(
      <>
        <Nav/>
        <h1 style={mystyle} >Famous Places</h1>
        {this.state.business.map(function ncard(val){
          return(
            <ImgMediaCard
                imgsrc={"http://localhost:5000/"+ val.avatar}
                name={val.name}
                location={val.location}
                />
          );
        })}
      </>
  )
}
}
