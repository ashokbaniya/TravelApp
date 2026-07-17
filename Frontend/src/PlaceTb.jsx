import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Button, Modal,Form} from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Route } from 'react-router-dom';
class TableRow extends Component {
  constructor(props) {
    super(props);
    this.onChangeName = this.onChangeName.bind(this);
    this.onChangeLocation = this.onChangeLocation.bind(this);
    this.onChangeDescription = this.onChangeDescription.bind(this);
    this.onChangeAvatar = this.onChangeAvatar.bind(this);
    this.delete = this.delete.bind(this);
    this.onSubmit = this.onSubmit.bind(this);
    this.state={
      show:false,    
        id:"ab",  
        name: '',
        location: '',
        description: '', 
    }
  }

handleModal(){
  this.setState({show:true},   
    )
}

handleClose (){
  this.setState({show:false})
}
delete() {
  axios.post('http://localhost:5000/api/place/destroy',{"_id":this.props.obj._id})
      .then(console.log('Deleted'))
      .catch(err => console.log(err))
}
onChangeName(e) {
  this.setState({
    name: e.target.value
  });
}
onChangeLocation(e) {
  this.setState({
    location:e.target.value
  })  
}
onChangeDescription(e) {
  this.setState({
    description: e.target.value
  })
}
onChangeAvatar(e) {
  this.setState({
    photo:e.target.files[0]
  })
}

onSubmit(e) {
  const formData = new FormData();
        formData.append('avatar', this.sate.photo);
        formData.append('name', this.state.name);
        formData.append('location',this.state.location);
        formData.append('description', this.state.description);
        formData.append('_id',this.props.obj._id,)
  axios.post('http://localhost:5000/api/place/update', formData)
  .then(res => {
     console.log(res);
  })
  .catch(err => {
     console.log(err);
  });
}

render(props) {
    return (
        <tr>
          
          <td >
            {this.props.obj.name}
          </td>
          <td>
            {this.props.obj.location}
          </td>
          <td >
          <textarea rows="12" cols="50">{this.props.obj.description}</textarea>
          </td>
          <td>
            <img src={"http://localhost:5000/"+this.props.obj.avatar } width="10" height="10" alt="no image"/>       
          </td>
          <td>         
          <button onClick={()=>this.handleModal()} className="btn btn-primary">Edit</button>   

          <Modal show={this.state.show} onHide={()=>this.handleClose()} >
         <Modal.Header closeButton>
           <Modal.Title>Update Place</Modal.Title>
         </Modal.Header>
         <Modal.Body>
         <Form.Group >
         <input 
                type="file" 
                accept=".png, .jpg, .jpeg"
                name="avatar"
                onChange={this.onChangeAvatar}
            />
              <br/><br/>
              <Form.Label>Name: </Form.Label>   
              <Form.Control type="text" placeholder="Name" defaultValue={this.props.obj.name} value={this.state.name}
                      onChange={this.onChangeName}/> 
              <Form.Label>Location: </Form.Label>
              <Form.Control type="text" placeholder="location" defaultValue={this.props.obj.location} 
                value={this.state.location}
                onChange={this.onChangeLocation}
              /> 
              <Form.Label>Description: </Form.Label>     
              <textarea class="form-control col-xs-12" rows="7" cols="50" defaultValue={this.props.obj.description}
              value={this.state.description}
                      onChange={this.onChangeDescription}></textarea>        
          </Form.Group>
         </Modal.Body>
         <Modal.Footer>
           <Button variant="secondary" onClick={()=>this.handleClose()} >
             Close
           </Button>
           <Button variant="primary"onClick={()=>this.onSubmit()} >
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
