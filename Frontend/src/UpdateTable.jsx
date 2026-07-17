import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Button, Modal,Form} from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Route } from 'react-router-dom';

class TableRow extends Component {
  constructor(props) {
    super(props);
    this.delete = this.delete.bind(this);
    this.state = {
      id:"ab",
      show:false
    };
    
}

handleModal(){
  this.setState({show:true},
    console.log(this.props.obj.last_name)
    )
}
 handleClose (){
  this.setState({show:false})
}
delete() {
    axios.post('http://localhost:5000/api/user/delete',{"userID":this.props.obj._id})
        .then(console.log('Deleted'))
        .catch(err => console.log(err))
}
  render(props) {
    return (
        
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
              <Form.Label>Name: </Form.Label>
              <Form.Control type="text" placeholder="first name" defaultValue={this.props.obj.first_name}/> 
              <Form.Label>Last Name: </Form.Label>
              <Form.Control type="text" placeholder="first name" defaultValue={this.props.obj.last_name}/> 
              <Form.Label>Email: </Form.Label>
              <Form.Control type="text" placeholder="email" defaultValue={this.props.obj.email}/>
              <Form.Label>Phone: </Form.Label> 
              <Form.Control type="text" placeholder="phone" defaultValue={this.props.obj.phone}/>
              <Form.Label>Password: </Form.Label> 
              <Form.Control type="text" placeholder="password" defaultValue={this.props.obj.password}/>           
          </Form.Group>
         </Modal.Body>
         <Modal.Footer>
           <Button variant="secondary" onClick={()=>this.handleClose()} >
             Close
           </Button>
           <Button variant="primary" >
             Update
           </Button>
         </Modal.Footer>
       </Modal>
          </td>
          <td>
          <button onClick={this.delete} className="btn btn-danger">Delete</button>
          </td>
        </tr>
        
         
          
    );
  }
}

export default TableRow;

