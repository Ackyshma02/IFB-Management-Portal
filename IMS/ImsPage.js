import React from 'react';
import CustomCard from './CustomCard';
import { Card, CardBody } from 'reactstrap';



const ImsPage = () => {


  return (

    <div className="ims-page content">
      <CustomCard />

      <br />

      <h2 >Certification</h2>
      <Card><CardBody>
        <Section
          description="Certification documentation is attached"
          link="\uploads\Certification.pdf"
        />
      </CardBody></Card>

      <h2 >System Manual</h2>
      <Card ><CardBody>
        <Section
          description="System manual documentation is attached"
          link="\uploads\System%20Manual.pdf"
        />

      </CardBody></Card>
      <h2 >System Objectives</h2>
      <Card ><CardBody>
        <TextArea

          description1="System Objectives version 1 is attached"
          link1="\uploads\SystemObjectives_v1.pdf"
          description2="System Objectives version 2 is attached"
          link2="\uploads\SystemObjectives_v2.pdf"

        />
      </CardBody></Card>
      <h2 >Industry Standards</h2>
      <Card ><CardBody>
        <TextWorld

          description1="Quality Management Standard is attached"
          link1="\uploads\QualityStandard.pdf"
          description2="Safety Management Standard is attached"
          link2="\uploads\SafetyStandard.pdf"
          description3="Environmental Management Standard is attached"
          link3="\uploads\EnvironmentalStandard.pdf"
        />
      </CardBody></Card>

      <h2 >Quality Management System</h2>
      <Card ><CardBody>

      <p>The Top Management of IFB Industries Limited (Home Appliances Division) is committed to providing products as per customer requirements & statutory requirements. Top Management Commitment is shown by The IMS Policy, well established Quality Objectives, Statutory & Regulatory requirements met. Performance Progress & Resource requirements are carefully analysed in regular Review meetings, and by periodic Internal Audits.

        <br /><br />
        IFB Industries Limited has established, documented, implemented & maintains a Quality Management System as per the ISO 9001:2015 Standard. This intranet site clearly defines “how” all the relevant clause requirements are met.

        <br /><br />
        Authorisation:

        <br /><br />
        This Management System Core Site is the property of IFB Industries Ltd. No part of which, in any form, is to be printed or reproduced without permission from the Management Representative, Mr. Binnet Sam. Hence Any Hard copies printed are deemed uncontrolled. Only the uploaded data on this site is to referred for implementation. All enquiries regarding this site may be directed to the Management Representative who is responsible for its administration.</p>

      <div className="rep-text" style={{ textAlign: 'right' }}>
        <p>Binnet Sam</p>

        <p>Management Representative</p>

        <p>(10-02-2022)</p>

      </div>
      </CardBody></Card>
      <br />
      
      <h2 >Vision</h2>
      <Card ><CardBody>
      <p>TO BE THE CUSTOMER'S FIRST CHOICE</p>
      <br />
      <br />
      </CardBody></Card>
     
      <h2 >Mission</h2>
      <Card ><CardBody>
      <p>To be the best in the eyes of our customers, employees, business partners, and shareholders.
        <br />
        <br />
        <strong className='font-weight-bold' >For Our Customers</strong>
        <br />
        <br />
        Deliver exceptional products and services that exceed expectations with consistent innovation and outstanding support.
        <br />
        <br />
        <strong className='font-weight-bold'>For Our People</strong>
        <br />
        <br />
        An environment where individuals can constantly learn, grow and prosper.
        <br />
        <br />
        <strong className='font-weight-bold'>For Our Business Partners</strong>
        <br />
        <br />
        IFB should be the first choice for their products and services.
        <br />
        <br />
        <strong className='font-weight-bold'>For Our Investors</strong>
        <br />
        <br />
        The company should be acknowledged as one with the highest standard of corporate transparency, that delivers on promises given to shareholders.</p>
      <br />
      <br />
      </CardBody></Card>
      
      <h2 >Values</h2>
      <Card><CardBody>
      <li >Never let profit centre conflicts get in the way of doing what is right for the customer.</li>
      <li >Give customers a good, fair deal. Great customer relationships take time. Do not try to maximise short term profits at the expense of building those enduring relationships.</li>
      <li >Always look for ways to make it easier to do business with us.</li>
      <li >Communicate daily with your customers. If they are talking to you, they can't be talking to a competitor</li>
      <li > Don't forget to say Thank You.</li>
      <li >Leaner is better.</li>
      <li > Eliminate bureaucracy.</li>
      <li >Cut waste relentlessly.</li>
      <li > Operations should be fast and simple.</li>
      <li >Value each other's time.</li>
      <li >Invest in infrastructure.</li>
      </CardBody></Card>
    </div>

  );
};
const Section = ({ description, link }) => {

  const handleClick = (link) => {

    window.location.href = `http://localhost:3001/${link}`;
  };

  return (
    <div className="section" >
      <br />

      <p>{description}
        <button style={{
          background: 'transparent',
          color: '#ba54f5',
          border: 'none',
          textDecoration: 'underline',



        }} onClick={() => handleClick(link)}>here</button>

      </p>
      <br />

    </div>
  )
}

const TextArea = ({ description1, description2, link1, link2 }) => {

  const handleClick = (link) => {

    window.location.href = `http://localhost:3001/${link}`;
  };

  return (
    <div className="TextArea" style={{ width: '50em', margin: '0.5px', height:'100px'}}  >
      <br />


      <p>{description1}
        <button style={{
          background: 'transparent',
          color: '#ba54f5',
          border: 'none',
          textDecoration: 'underline',



        }} onClick={() => handleClick(link1)}>here</button>

        <p>{description2}
          <button style={{
            background: 'transparent',
            color: '#ba54f5',
            border: 'none',
            textDecoration: 'underline',



          }} onClick={() => handleClick(link2)}>here</button>
        </p>


        <br />

      </p>
      <br />

    </div>
  )
}


const TextWorld = ({ description1, description2, description3, link1, link2, link3 }) => {

  const handleClick = (link) => {

    window.location.href = `http://localhost:3001/${link}`;
  };

  return (
    <div className="TextWorld" style={{ width: '50em', margin: '5px' }} >
      <br />


      <p>{description1}
        <button style={{
          background: 'transparent',
          color: '#ba54f5',
          border: 'none',
          textDecoration: 'underline',



        }} onClick={() => handleClick(link1)}>here</button>
      </p>

      <p>{description2}
        <button style={{
          background: 'transparent',
          color: '#ba54f5',
          border: 'none',
          textDecoration: 'underline',



        }} onClick={() => handleClick(link2)}>here</button>
      </p>

      <p>{description3}
        <button style={{
          background: 'transparent',
          color: '#ba54f5',
          border: 'none',
          textDecoration: 'underline',


        }} onClick={() => handleClick(link3)}>here</button>
      </p>

      <br />



    </div>
  )
}





export default ImsPage;

