import React, { Component } from 'react';
import axios from 'axios';
import TableRow from './PlaceTb.jsx';
import {Redirect,Link} from 'react-router-dom';
import './Admin.css';
import PeopleIcon from '@material-ui/icons/People';
import PlaceIcon from '@material-ui/icons/Place';
import { makeStyles } from '@material-ui/core/styles';
import Button from '@material-ui/core/Button';
export default class IndexP extends Component {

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
    tabRow(){
      return this.state.business.map(function(object, i){
          return <TableRow obj={object} key={i} />;
      });
    }
    
    render() {
      return (
        <div>
                <div class="navBar">
                <h1 id="h1a">Admin Dashboard</h1>
                </div>
                <div class="sidenav">
                <Link to="/User" > view user</Link><br/>
                <Link to="/Indexp" > view place</Link><br/>
                <Link to="/Hotelpl" > view hotel</Link><br/>
                <Link to="/AddNewPlace" > add place</Link><br/>
                <Link to="/AdminAddNewHotel" > add hotel</Link><br/>
                <Link to="/Signout">Signout</Link><br/>
                </div>
                <div class="main">
                <div>
          <h3 align="center" style={{float:"Green"}}>Place List </h3>
          <table className="table table-striped" style={{ marginTop: 20 }}>
            <thead>
              <tr>
                <th>Place Name</th>
                <th>Location</th>
                <th >Description</th>
                <th >Avatar</th>
                <th colSpan="4">Action</th>
                
              </tr>
            </thead>
            <tbody>
              { this.tabRow() }
            </tbody>
          </table>
        </div>
                </div>               
            </div>
      );
    }
  }