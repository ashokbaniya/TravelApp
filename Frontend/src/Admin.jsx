import React, {Component} from 'react';
import {Redirect,Link} from 'react-router-dom';
import './Admin.css';


export default  class Admin extends Component{
    constructor(props){
        super(props)
        const token=localStorage.getItem('token')
        let login=true
        if(token==null){
            login=false
        }
        this.state={login}
    }    
    render(props){
        console.log(this.state.login)
        if(this.state.login===false){
            return <Redirect to="/"/>
          }
        return(
            <div>
                <div class="navBar">
                <h1 id="h1a">Admin Dashboard</h1>
                </div>
                <div class="sidenav">
                <Link to="/User" > view user</Link><br/>
                <Link to="/Indexp" > view place</Link><br/>
                <Link to="/Hotelpl" > view hotel</Link><br/>
                <Link to="/AddNewPlace" > add place</Link><br/>
                <Link to="/Hotel" > add hotel</Link><br/>
                <Link to="/Signout">Signout</Link><br/>
                </div>
                <div class="main">
                
                </div>               
            </div>
        )
    }
}