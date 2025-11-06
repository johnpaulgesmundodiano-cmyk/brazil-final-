import React, { useState } from 'react';
import Breadcrumb from 'react-bootstrap/Breadcrumb';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import UserTable from '../components/UserTable';
import UserModal from '../components/UserModal';

const User = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const handleSave = () => {
    // Handle user save logic here (e.g., update user list)
    setShow(false);
  };

  return (
    <div className="mx-3 my-3">
      {/* Breadcrumb */}
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Users</Breadcrumb.Item>
      </Breadcrumb>

      {/* Page Title */}
      <div className="mb-4">
        <h3>List of Users</h3>
      </div>

      {/* Add Button and Table */}
      <Row>
        <Col xl={{ span: 8, offset: 2 }}>
          <Row>
            <Col sm={{ span: 4, offset: 8 }}>
              <div className="d-grid mb-3">
                <Button variant="success" onClick={handleShow}>
                  Add User
                </Button>
              </div>
            </Col>
          </Row>

          {/* User Table */}
          <UserTable />
        </Col>
      </Row>

      {/* Modal */}
      <UserModal show={show} handleClose={handleClose} handleSave={handleSave} />
    </div>
  );
};

export default User;
