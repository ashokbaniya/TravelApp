import React, {Component} from 'react';
import {Link} from 'react-router-dom';
import {Redirect} from 'react-router-dom';
import Home from "./Home.jsx"
import { Button, Modal,Form} from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

export default  class Logout extends Component{
    constructor(props){
        super(props)
        localStorage.removeItem("token")
        localStorage.setItem("showLogin",true)
        localStorage.setItem("showLogout",false)
        this.state={
            showA:false,
            meseg:'',
        }
    }
    
      
    render(){
        return(
            <>
            
            <Home/>
            </>
        )
    }
}