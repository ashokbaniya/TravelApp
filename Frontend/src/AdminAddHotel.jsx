import React, { useState} from 'react'
import axios from 'axios';
import './adminAddPlace.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import {Redirect,Link} from 'react-router-dom';
import './Admin.css';
import Alert from 'react-bootstrap/Alert';
import { Button, Modal,Form} from 'react-bootstrap';
const AdminAddNewHotel = () => {
    const [newUser, setNewUser] = useState(
        {
            name: '',
            location: '',
            price_per_room: '',
        }
    );
    const [show, setData]= useState( 'false' );

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('avatar', newUser.photo);
        formData.append('name', newUser.name);
        formData.append('location', newUser.location);
        formData.append('price_per_room', newUser.price_per_room);
        axios.post('http://localhost:5000/api/hotel/store', formData)
             .then(res => {
                console.log(res);
                
             })
             .catch(err => {
                console.warn("error") 
             });
                
    }

    const handleChange = (e) => {
        setNewUser({...newUser, [e.target.name]: e.target.value});
    }

    const handlePhoto = (e) => {
        setNewUser({...newUser, photo: e.target.files[0]});
    }

    return (
        <>
               <div class="navBar">
                <h1 id="h1a">Admin Dashboard</h1>
                </div>
                <div class="sidenav">
                <Link to="/User" > View  User</Link><br/>
                <Link to="/Indexp" > View Place</Link><br/>
                <Link to="/Hotelp" > View Hotel</Link><br/>
                <Link to="/AddNewPlace" > Add Place</Link><br/>
                <Link to="/AdminAddNewHotel"> Add Hotel</Link><br/>
                <Link to="/Signout">Signout</Link><br/>
                </div>
                
                
                <div class="main">      
        <div id="addp">
        <h1 id="h1a">Add New Hotel</h1>
        <Alert variant="success"show={false}  onClose={() => setData({show:false})} dismissible>
                <p>Hotel added sucessfully </p>
            </Alert>
        <form onSubmit={handleSubmit} encType='multipart/form-data'>
            <input 
                type="file" 
                accept=".png, .jpg, .jpeg"
                name="avatar"
                onChange={handlePhoto}
                className="I1"
                id="p"
            />
            <br/> <br/>
            <input 
                type="text"
                placeholder="name"
                name="name"
                value={newUser.name}
                onChange={handleChange}
                className="I1"
                id="n"
            />
             <br/> <br/>
            <input 
                type="text"
                placeholder="location"
                name="location"
                value={newUser.location}
                onChange={handleChange}
                className="I1"
                id="l"
            />
             <br/> <br/>
             <input 
                type="text"
                placeholder="price"
                name="price_per_room"
                value={newUser.price_per_room}
                onChange={handleChange}
                className="I1"
                id="l"
            />
                       
            <input 
                type="submit"
                id="btn"
            />
        </form>
        
        </div>
        </div>
        </>
    );
}

export default AdminAddNewHotel;