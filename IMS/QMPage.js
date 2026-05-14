import React from 'react';
import { Card, CardBody } from 'reactstrap';

const QMPage = () => {

    return (
        <div className="quality-page content" >

            <Card><CardBody>
                {/*----PROCESS MANAGEMENT----*/}
                <div className="quality" >
                    <h2 >PROCESS MANAGEMENT</h2>
                    <p>An effective quality monitoring system has been established to ensure that products meet specified requirements before use or delivery. The areas covered include incoming inspection, in-process verification, and final acceptance. Control procedures are defined for all critical process stages. Equipment used for verification and testing is maintained and regularly verified.
                        The key processes are defined as follows :</p>
                    <Section
                        description="Process Objectives documentation is attached"
                        link="\uploads\ProcessObjectives.pdf"
                    />
                </div>
            </CardBody></Card>


            <Card><CardBody>
                {/* ----EQUIPMENT MANAGEMENT---- */}
                <div className="calibration"  >


                    <h2>EQUIPMENT MANAGEMENT</h2>
                    <Section
                        //description
                        link="\uploads\EquipmentManagement.pdf"
                    />
                </div>
            </CardBody></Card>

            <Card><CardBody>
                {/* ----INPUT VERIFICATION---- */}
                <div className="IQC"  >
                    <h2>INPUT VERIFICATION</h2>
                    <Section
                        description="Incoming Material Verification:"
                        link="\uploads\IncomingVerification.pdf"
                    />


                    <Section
                        description="Supplier Quality Process:"
                        link="\uploads\SupplierQuality.pdf"
                    />

                    <Section
                        description="Component Material Testing:"
                        link="\uploads\ComponentTesting.pdf"
                    />

                    <Section
                        description="Material Certification:"
                        link="\uploads\MaterialCertification.pdf"
                    />

                    <Section
                        description="Initial Acceptance:"
                        link="\uploads\InitialAcceptance.pdf"
                    />
                </div>
            </CardBody></Card>

            <Card><CardBody>
                {/* ----IN-PROCESS VERIFICATION---- */}

                <div className="PQC" >
                    <h2>IN-PROCESS VERIFICATION</h2>
                    <Section
                        description="Testing Lab Procedure:"
                        link="\uploads\TestingLabProcedure.pdf"
                    />


                    <Section
                        description="Production Verification:"
                        link="\uploads\ProductionVerification.pdf"
                    />

                    <Section
                        description="Assembly Verification:"
                        link="\uploads\AssemblyVerification.pdf"
                    />

                    <Section
                        description="Process Verification:"
                        link="\uploads\ProcessVerification.pdf"
                    />

                    <Section
                        description="Product Release Procedure:"
                        link="\uploads\ProductRelease.pdf"
                    />

                    <Section
                        description="Manufacturing Inspection:"
                        link="\uploads\Quality Management - InjectionModInspection - Procedure.pdf"
                    />

                    <Section
                        description="Finished Goods Inspection:"
                        link="\uploads\FGI Inspection.pdf"
                    />
                </div>
            </CardBody></Card>

            <Card><CardBody>
                {/*----V.S.D.----*/}
                <div className="VSD" >
                    <h2>V.S.D.</h2>
                    <Section
                        description="Supplier Rating:"
                        link="\uploads\IFB.QA.PRO.18 Suplier Rating.pdf"
                    />



                    <Section
                        description="Supplier Audits:"
                        link="\uploads\IFB.QA.PRO.19 Supplier Audits Rev0 Dtd. 01.07.2017.pdf"
                    />

                    <Section
                        description="Supplier PPAP:"
                        link="\uploads\IFB.QA.PRO.11 - SPPAP.pdf"
                    />
                </div>
            </CardBody></Card>

            <Card><CardBody>
                {/*----FIELD QUALITY----*/}

                <div className="field-quality" >
                    <h2>FIELD QUALITY</h2>
                    <Section
                        description="Field Quality:"
                        link="\uploads\P-8.3-07 Field Quality Procedure Rev02.pdf"
                    />

                    <Section
                        description="Customer Complaints:"
                        link="\uploads\Customer Complaints Pro Rev01.pdf"
                    />


                    <Section
                        description="Customer Satisfaction:"
                        link="\uploads\IFB Customer Satisfaction PFC Rev00.pdf"
                    />

                    <Section
                        description="SBOM Verification(NPI):"
                        link="\uploads\SBOM procedure.pdf"
                    />

                    <Section
                        description="Procedure for field trial:"
                        link="\uploads\IFB.QA.PRO.28 Rev0 Dtd. 18.11.2023.pdf"
                    />
                </div>
            </CardBody></Card>
        </div>
    );

};



const Section = ({ description, link }) => {
    const handleClick = (link) => {
        window.location.href = `http://localhost:3001/${link}`;
    };

    return (
        <div className="section">

            <p>{description}
                <button style={{
                    background: 'transparent',
                    color: '#ba54f5',
                    border: 'none',
                    textDecoration: 'underline'
                }} onClick={() => handleClick(link)}>here</button>
            </p>

        </div>
    )
}




export default QMPage;