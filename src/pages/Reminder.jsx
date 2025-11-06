import React, { useState } from 'react';
import Breadcrumb from 'react-bootstrap/Breadcrumb';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ReminderTable from '../components/ReminderTable';
import ReminderModal from '../components/ReminderModal';

const Reminder = () => {
  const [show, setShow] = useState(false);
  const [reminders, setReminders] = useState([]);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleSave = (newReminder) => {
    setReminders([...reminders, newReminder]);
    setShow(false);
  };

  return (
    <div className="mx-3 my-3">
      {/* Breadcrumb */}
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Reminders</Breadcrumb.Item>
      </Breadcrumb>

      {/* Page Title */}
      <div className="mb-4">
        <h3>List of Reminders</h3>
      </div>

      {/* Add Button and Table */}
      <Row>
        <Col xl={{ span: 8, offset: 2 }}>
          <Row>
            <Col sm={{ span: 4, offset: 8 }}>
              <div className="d-grid mb-3">
                <Button variant="success" onClick={handleShow}>
                  Add Reminder
                </Button>
              </div>
            </Col>
          </Row>

          {/* Reminder Table */}
          <ReminderTable reminders={reminders} />
        </Col>
      </Row>

      {/* Reminder Modal */}
      <ReminderModal show={show} handleClose={handleClose} handleSave={handleSave} />
    </div>
  );
};

export default Reminder;
