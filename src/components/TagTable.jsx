import React from 'react';
import Table from 'react-bootstrap/Table';

const TagTable = ({ tags }) => {
  return (
    <Table striped bordered hover size="sm" className="mt-3">
      <thead>
        <tr>
          <th>#</th>
          <th>Tag Name</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        {tags && tags.length > 0 ? (
          tags.map((tag, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{tag.name}</td>
              <td>{tag.description}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={3} className="text-center">
              No tags available.
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default TagTable;
