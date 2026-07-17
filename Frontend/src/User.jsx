import React, { Component } from 'react';
import axios from 'axios';
import TableRow from './UserTable';
import {Redirect,Link} from 'react-router-dom';
import './Admin.css';
import PeopleIcon from '@material-ui/icons/People';
import PlaceIcon from '@material-ui/icons/Place';
export default class User extends Component {
  constructor(props) {
      super(props);
      this.state = {
        user:[],        
      };      
    }
    
    componentDidMount(){
      axios.get('http://localhost:5000/api/user/show')
        .then(res => {
          this.setState({ user: res.data.response });
        })
        .catch(function (error) {
          console.log(error);
        })
    }

    tabRow(){
      return this.state.user.map(function(object, i){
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
                
          <h3 align="center">User</h3>
                   
          <table className="table table-striped" style={{ marginTop: 20 }}>
            <thead>
              <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Password</th>
                <th colSpan="4">Action</th>
              </tr>
            </thead>
            <tbody>
              { this.tabRow() }
            </tbody>
          </table>        
        </div>
                            
            </div>
      );
    }
  }