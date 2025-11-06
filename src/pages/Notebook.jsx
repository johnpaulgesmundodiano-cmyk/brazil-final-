import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import NotebookTable from '../components/NotebookTable';
import NotebookModal from '../components/NotebookModal';

const Notebook = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const handleSave = () => {
    // Handle save logic here
    setShow(false);
  };

  return (
    <div className="mx-3 my-3">
      <h3>Notebook</h3>
      <div className="d-grid mb-3">
        <Button variant="success" onClick={handleShow}>
          Add Note
        </Button>
      </div>
      <NotebookTable />
      <NotebookModal show={show} handleClose={handleClose} handleSave={handleSave} />
    </div>
  );
};

export default Notebook;
