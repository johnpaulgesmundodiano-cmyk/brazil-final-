import React from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

const NotebookModal = ({ show, handleClose, handleSave }) => {
  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add New Note</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3" controlId="formTitle">
            <Form.Label>Title</Form.Label>
            <Form.Control type="text" placeholder="Enter note title" />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formContent">
            <Form.Label>Content</Form.Label>
            <Form.Control as="textarea" rows={3} placeholder="Enter note content" />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formPinned">
            <Form.Check type="checkbox" label="Pinned" />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formArchived">
            <Form.Check type="checkbox" label="Archived" />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="success" onClick={handleSave}>
          Save Note
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default NotebookModal;
