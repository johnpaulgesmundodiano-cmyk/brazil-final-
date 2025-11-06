import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

const NoteTagModal = ({ show, handleClose, handleSave }) => {
  const [noteTitle, setNoteTitle] = useState('');
  const [tagName, setTagName] = useState('');

  const onSave = () => {
    handleSave({ noteTitle, tagName });
    setNoteTitle('');
    setTagName('');
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add NoteTag</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3" controlId="formNoteTitle">
            <Form.Label>Note Title</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter note title"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formTagName">
            <Form.Label>Tag Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter tag name"
              value={tagName}
              onChange={(e) => setTagName(e.target.value)}
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="success" onClick={onSave}>
          Save NoteTag
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default NoteTagModal;
