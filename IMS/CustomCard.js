import React from 'react';
import { Card, CardBody } from 'reactstrap';
import { Outlet, useNavigate } from "react-router-dom";


function CustomCard() {
  const navigate = useNavigate()
  return (
    <div style={{ display: 'flex', justifyContent: 'left' }}>
      <Card style={{ cursor:'pointer', margin:'10px'}}>
        <CardBody>

          <p style={{
            background: 'transparent',
            color: 'black',
            fontWeight: 'normal',
            padding: '10px',
            textAlign: 'center'
          }}
            onClick={() => { navigate('/admin/processpage'); }} >
            PROCESS MANAGEMENT
          </p>


        </CardBody>
      </Card>




      <Card style={{ cursor:'pointer',margin:'10px'}}>
        <CardBody>

          <p style={{
            background: 'transparent',
            color: 'black',
            fontWeight: 'normal',
            padding: '10px',
            textAlign: 'center'
          }} onClick={() => { navigate('/admin/adminpage') }} >
            ADMINISTRATION
          </p>


        </CardBody>
      </Card>

     
      <main>
        <Outlet />
      </main>



      </div>
  );
}

export default CustomCard;

