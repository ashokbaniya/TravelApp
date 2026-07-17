import React, { Component} from 'react';
import axios from 'axios';
import { Button, Modal,Form} from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

class TableRow extends Component {
  constructor(props) {
    super(props);
    this.onChangeFirst_name = this.onChangeFirst_name.bind(this);
    this.onChangeLast_name = this.onChangeLast_name.bind(this);
    this.onChangeEmail = this.onChangeEmail.bind(this);
    this.onChangePhone = this.onChangePhone.bind(this);
    this.onChangePassword = this.onChangePassword.bind(this);
    this.delete = this.delete.bind(this);
    this.state = {
      showA:false,
      show:false,
      first_name:this.props.obj.first_name,
      last_name:this.props.obj.last_name,
      email:this.props.obj.email,
      phone:this.props.obj.phone,
      password:this.props.obj.password
    };
    
}
onChangeFirst_name(e) {
  this.state.first_name=e.target.value
}
onChangeLast_name(e) {
  this.state.last_name=e.target.value
 
}
onChangeEmail(e) {
  this.state.email=e.target.value

}
onChangePhone(e) {
  this.state.phone=e.target.value

}
onChangePassword(e) {
  this.state.password=e.target.value
}
handleModal(){
  this.setState({show:true},   
    )
}


handleClose (){
  this.setState({show:false})
}
handlea(){
  this.setState({showa:true},   
    )
}


handleClosea (){
  this.setState({showa:false})
}


delete() {
    axios.post('http://localhost:5000/api/user/delete',{"_id":this.props.obj._id})
    this.handlea()
}
onSubmit(e) {

  axios.post('http://localhost:5000/api/user/update', {
    "_id":this.props.obj._id,
    "first_name":this.state.first_name,
    "last_name":this.state.last_name,
    "email":this.state.email,
    "phone":this.state.phone,
    "password":this.state.password                   
})
  .then(res => {
     console.log(res);
  })
  .catch(err => {
     console.log(err);
  });
}
render(props) {
    return (     
      <>   
        <tr>         
          <td >
            {this.props.obj.first_name}
          </td>
          <td>
            {this.props.obj.last_name}
          </td>
          <td>
            {this.props.obj.email}
          </td>
          <td>
            {this.props.obj.phone}
          </td>
          <td>
            {this.props.obj.password}
          </td>
          <td>        
          <button onClick={()=>this.handleModal()} className="btn btn-primary">Edit</button>   
            <Modal show={this.state.show} onHide={()=>this.handleClose()} >
                <Modal.Header closeButton>
                    <Modal.Title>Update User</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form.Group >
                        <Form.Label>First Name: </Form.Label>
                        <Form.Control type="text" placeholder="first name" defaultValue={this.props.obj.first_name}   onChange={this.onChangeFirst_name}/> 
                        <Form.Label>Last Name: </Form.Label>
                        <Form.Control type="text" placeholder="first name" defaultValue={this.props.obj.last_name}  onChange={this.onChangeLast_name}/> 
                        <Form.Label>Email: </Form.Label>
                        <Form.Control type="text" placeholder="email" defaultValue={this.props.obj.email} onChange={this.onChangeEmail}/>
                        <Form.Label>Phone: </Form.Label> 
                        <Form.Control type="text" placeholder="phone" defaultValue={this.props.obj.phone} onChange={this.onChangePhone}/>
                        <Form.Label>Password: </Form.Label> 
                        <Form.Control type="text" placeholder="password" defaultValue={this.props.obj.password} onChange={this.onChangePassword}/>           
                    </Form.Group>
                </Modal.Body>
               
                <Modal.Footer>
                    <Button variant="secondary" onClick={()=>this.handleClose()} > Close</Button>
                    <Button variant="primary" onClick={()=>this.onSubmit()}> Update </Button>
                </Modal.Footer>
            </Modal>
            <Modal show={this.state.showa} onHide={()=>this.handleClosea()} >
                <Modal.Header closeButton>
                </Modal.Header>
                <Modal.Body>
                    <Form.Group >
                        <Form.Label>Youser Delted Sucessfully</Form.Label>    
                    </Form.Group>
                </Modal.Body>
            </Modal>
           
          </td>
          <td>
          <button onClick={this.delete} className="btn btn-danger">Delete</button>
          
          </td>
        </tr> ,
            
        </>            
    );
  }
}

export default TableRow;

