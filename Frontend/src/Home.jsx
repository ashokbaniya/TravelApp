import React from 'react';
import Nav from './Nav.jsx';
import App from './ImageSlider.jsx';
import 'react-notifications/lib/notifications.css';

import {NotificationContainer, NotificationManager} from 'react-notifications';
class Home extends React.Component{
    createNotification = (type) => {
        return () => {         
              NotificationManager.info('New Place Hamro  park is added');
        };
      };
    render() {
    return(
        <>
        <Nav showLogin={true}/>
        <App/>
        <h1>Things To Do </h1>
        
        <div>
        
        <button className='btn btn-info'
          onClick={this.createNotification('info')}> not.
        </button>
        <hr/>
        <NotificationContainer />
      </div>
        </>
    );
    }
}
export default Home;