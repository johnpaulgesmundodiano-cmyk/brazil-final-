import React, { useState } from 'react';
import Breadcrumb from 'react-bootstrap/Breadcrumb';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import TagTable from '../components/TagTable';
import TagModal from '../components/TagModal';

const Tag = () => {
  const [show, setShow] = useState(false);
  const [tags, setTags] = useState([]);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleSave = (newTag) => {
    setTags([...tags, newTag]);
    setShow(false);
  };

  return (
    <div className="mx-3 my-3">
      {/* Breadcrumb */}
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Tags</Breadcrumb.Item>
      </Breadcrumb>

      {/* Page Title */}
      <div className="mb-4">
        <h3>List of Tags</h3>
      </div>

      {/* Add Button and Table */}
      <Row>
        <Col xl={{ span: 8, offset: 2 }}>
          <Row>
            <Col sm={{ span: 4, offset: 8 }}>
              <div className="d-grid mb-3">
                <Button variant="success" onClick={handleShow}>
                  Add Tag
                </Button>
              </div>
            </Col>
          </Row>

          {/* Tag Table */}
          <TagTable tags={tags} />
        </Col>
      </Row>

      {/* Tag Modal */}
      <TagModal show={show} handleClose={handleClose} handleSave={handleSave} />
    </div>
  );
};

export default Tag;
