
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home">
      <h1>IFB Industries Ltd.</h1>
      <br/>
      <Link to="/ims" style={{ fontSize: '30px' }}>Management System</Link>
      
      
    </div>
  );
};

export default Home;
