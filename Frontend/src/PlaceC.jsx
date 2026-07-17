import React from 'react';
import ReactDOM from 'react-dom';
import './Place.css';

function Place(props){
    return(
        <>
        <div className="abc">
            <h1>{props.name}</h1>,           
            <h2>{props.location}</h2>
            
            <img src={props.avatar} alt="image not available" width="500" height="600" ></img>,
            <p>{props.description}</p>
        </div>
        </>
    )
}

export default Place;