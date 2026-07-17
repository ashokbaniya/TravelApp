import React, {useState, useEffect} from 'react';
import axios from 'axios';

function Index(){
  const [posts, setPosts]=useState([])
  useEffect(() =>{
    axios.get('http://localhost:5000/api/user')
    .then(res => {
      console.log(res.data.response)
      setPosts(res.data.response)
     
    })
    .catch(err => {
      console.log(err);
    })
  },[])

  return (
    <div>
    {posts.map(post=>(
  <p key={post._id}>{post.email}</p>    
))}
    </div>     
      )
 }

 export default Index;
  