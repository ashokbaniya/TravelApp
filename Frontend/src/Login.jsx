import React, {Component} from 'react';
import {Redirect} from 'react-router-dom';
import './Login.css';
import Axios from 'axios';
import Nav from './Nav.jsx';
import { Button, Modal,Form} from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
export default  class Login extends Component{
  constructor(){
     super()
     let login=false
     let is_admin=false
     let user_name=""
     this.state={
      showA:false,
      meseg:'',
       userName:null,
       password:null,
       user_id:'',
       login,
       is_admin,
       user_name
       
     }  
  }

  handlea(m){
    this.setState({showa:true}) 
    this.setState({meseg:m})
  }
  
  handleClosea (){
    this.setState({showa:false})
  }

  login(){
    if(this.state.userName==null || this.state.password==null){
      let a ="Please Fill up the form properly and completely"
      this.handlea(a)
    }
    else{
    const url="http://localhost:5000/api/userAuth/login"
    console.warn("form data", this.state)
    Axios.post(url,{
      "user_name":this.state.userName,
      "password":this.state.password,
  })
  .then(res=>{  
    console.warn(res.data.token) 
    if(res.data.token!=null){
    localStorage.setItem("token",res.data.token) 
    this.setState({login:true})
    this.setState({is_admin:res.data.is_admin})
    this.setState({user_name:res.data.user_name})
    this.setState({user_id:res.data._id})
    this.handlea("you are logged IN")
    }
    else{
      this.handlea("wrong id pswd")
    } 
  })}
  }
  render(){
    console.log('a',this.state.login)
    if(this.state.login==true && this.state.is_admin==true){
      return <Redirect to="/admin"/>
    }
    else{
      localStorage.setItem("user_id",this.state.user_id) 
      localStorage.setItem("user_name",this.state.user_name) 
      localStorage.setItem("showLogin",false)
      localStorage.setItem("showLogout",true)
      
    }
    return(
      <>
      <Nav showLogin={true}/>,
       <div className="log">
        <input type="text" onChange={(e)=>{this.setState({userName:e.target.value})}} name="username" placeholder="email or mobile number" id="uname" required/><br/><br/>
        <input type="password" onChange={(e)=>{this.setState({password:e.target.value})}} name="password" placeholder="Password" id="psd" required/><br/><br/>
        <Modal show={this.state.showa} onHide={()=>this.handleClosea()} >
                <Modal.Header closeButton>
                </Modal.Header>
                <Modal.Body >
                    <Form.Group style={{padding:"20px"}}>
                        <Form.Label style={{color:"blue"}}>{this.state.meseg}</Form.Label>    
                    </Form.Group>
                </Modal.Body>
            </Modal>
        <button onClick={()=>{this.login()}} id="lgbtn">login</button><br/><br/>
        <p style={{float:"right"}}>Don't have an account?<Link to="/Signup" style={{margin:"80px"}}>Signup</Link></p>
      </div>,
      
      </>
    )
  }
}
