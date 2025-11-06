import React, { useState } from 'react';
import Breadcrumb from 'react-bootstrap/Breadcrumb';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import AttachmentModal from '../components/AttachmentModal';
import AttachmentTable from '../components/AttachmentTable';

const Attachment = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <div className="mx-3 my-3">
        {/* Breadcrumb */}
        <Breadcrumb>
          <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
          <Breadcrumb.Item active>Attachment</Breadcrumb.Item>
        </Breadcrumb>

        {/* Title of the page */}
        <div className="mb-4">
          <h3>List of Attachments</h3>
        </div>

        {/* Add Button */}
        <Row>
          <Col xl={{ span: 8, offset: 2 }}>
            <Row>
              <Col sm={{ span: 4, offset: 8 }}>
                <div className="d-grid mb-3">
                  <Button variant="success" onClick={handleShow}>
                    Add Attachment
                  </Button>
                </div>
              </Col>
            </Row>

            {/* Table Component */}
            <AttachmentTable />
          </Col>
        </Row>

        {/* Modal */}
        <AttachmentModal show={show} handleClose={handleClose} />
      </div>
    </>
  );
};

export default Attachment;
