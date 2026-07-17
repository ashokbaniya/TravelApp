import React, { Component } from 'react';
import ReactDOM from 'react-dom';
import HotelProp from './HotelProp.jsx'
import axios from 'axios';
import Nav from './Nav.jsx'
export default class Hotel extends Component {
  constructor(props) {
    super(props);
    this.state = {business: []};
  }
  componentDidMount(){
    axios.get('http://localhost:5000/api/hotel/show')
      .then(res => {
        this.setState({ business: res.data.response });
      })
      .catch(function (error) {
        console.log(error);
      })
  }
  
render(props){
  const mystyle = {
    color: "maroon",
    textAlign: 'center',
    fontFamily: "Arial",
    margin:"-11px",
  };
  return(
      <>
        <Nav/>.
        <h1 style={mystyle} >Hotels and Homestays</h1>
        {this.state.business.map(function ncard(val){
          return(           
            <HotelProp
                imgsrc={"http://localhost:5000/"+ val.avatar}
                name={val.name}
                location={val.location}
                available_room={val.available_room}
                price={val.price_per_room}
                _id={val._id}
                />
          );
        })}
      </>
  )
}
}
