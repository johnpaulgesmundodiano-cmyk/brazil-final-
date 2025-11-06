import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

const TagModal = ({ show, handleClose, handleSave }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const onSave = () => {
    handleSave({ name, description });
    setName('');
    setDescription('');
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add New Tag</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3" controlId="formTagName">
            <Form.Label>Tag Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter tag name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formTagDescription">
            <Form.Label>Description</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter tag description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="success" onClick={onSave}>
          Save Tag
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default TagModal;
