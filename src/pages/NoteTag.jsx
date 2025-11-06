import React, { useState } from 'react';
import Breadcrumb from 'react-bootstrap/Breadcrumb';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import NoteTagTable from '../components/NoteTagTable';
import NoteTagModal from '../components/NoteTagModal';

const NoteTag = () => {
  const [show, setShow] = useState(false);
  const [noteTags, setNoteTags] = useState([]);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleSave = (newNoteTag) => {
    setNoteTags([...noteTags, newNoteTag]);
    setShow(false);
  };

  return (
    <div className="mx-3 my-3">
      {/* Breadcrumb */}
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>NoteTags</Breadcrumb.Item>
      </Breadcrumb>

      {/* Page Title */}
      <div className="mb-4">
        <h3>List of NoteTags</h3>
      </div>

      {/* Add Button and Table */}
      <Row>
        <Col xl={{ span: 8, offset: 2 }}>
          <Row>
            <Col sm={{ span: 4, offset: 8 }}>
              <div className="d-grid mb-3">
                <Button variant="success" onClick={handleShow}>
                  Add NoteTag
                </Button>
              </div>
            </Col>
          </Row>

          {/* NoteTag Table */}
          <NoteTagTable noteTags={noteTags} />
        </Col>
      </Row>

      {/* NoteTag Modal */}
      <NoteTagModal show={show} handleClose={handleClose} handleSave={handleSave} />
    </div>
  );
};

export default NoteTag;
