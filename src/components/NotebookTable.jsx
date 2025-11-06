import React from 'react';
import Table from 'react-bootstrap/Table';

const NotebookTable = () => {
  return (
    <Table striped bordered hover size="sm" className="mt-3">
      <thead>
        <tr>
          <th>#</th>
          <th>Title</th>
          <th>Content</th>
          <th>Pinned</th>
          <th>Archived</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Project Ideas</td>
          <td>List of potential app projects</td>
          <td>Yes</td>
          <td>No</td>
        </tr>
        <tr>
          <td>2</td>
          <td>Meeting Notes</td>
          <td>Summary of weekly team meeting</td>
          <td>No</td>
          <td>No</td>
        </tr>
        <tr>
          <td>3</td>
          <td>Old Notes</td>
          <td>Archived brainstorming notes</td>
          <td>No</td>
          <td>Yes</td>
        </tr>
      </tbody>
    </Table>
  );
};

export default NotebookTable;
