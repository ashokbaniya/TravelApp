import React from 'react';
import {Link,BrowserRouter, Switch, Route} from 'react-router-dom';
import ReactDOM from 'react-dom';
import Login from './Login.jsx';
import Signup from './Signup.jsx';
import Sample from './Sample.jsx'
import AddNewPlace from './AdminAddPlace.jsx'
import Index from './UpdatePlace.jsx'
import Admin from './Admin.jsx'
import Logout from './Signout.jsx'
import IndexP from './Place.jsx'
import RenderPlace from './RenderPlace.jsx'
import Hotel from './Hotel.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import Place from './PlaceC.jsx';
import Home from './Home.jsx';
import User from './User.jsx';
import PlaceDetails from './PlaceDetails.js'
import PrivateRoute from './privateRoute/PrivateRoute.jsx';
import Hotelpl from './Hoteltb.jsx';
import AdminAddNewHotel from './AdminAddHotel.jsx';
import DesP from './DesP.jsx'
function App(props) {
  return (
    <BrowserRouter>
      <Switch>
      <Route exact path="/" component={Home}/>
        <Route path="/IndexP" component={IndexP}/>
        <Route  path="/DesP" component={DesP}/>
        <Route  path="/Login" component={Login}/>
        <Route  path="/PlaceDetails" component={PlaceDetails}/>
        <Route  path="/Signup" component={Signup}/>
        <Route  path="/AddNewPlace" component={AddNewPlace}/>
        <Route  path="/admin" component={Admin}/>
        <Route  path="/signout" component={Logout}/>
        <PrivateRoute  path="/User" component={User}/>
        <Route  path="/AdminAddNewHotel" component={AdminAddNewHotel}/>
        <Route  path="/Hotelpl" component={Hotelpl}/>
        <Route  path="/RenderPlace" component={RenderPlace }/>
        <Route  path="/Hotel" component={Hotel}/>

      </Switch>
    </BrowserRouter>
  );
}

export default App;
