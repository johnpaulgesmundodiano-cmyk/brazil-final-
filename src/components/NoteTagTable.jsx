import React from 'react';
import Table from 'react-bootstrap/Table';

const NoteTagTable = ({ noteTags }) => {
  return (
    <Table striped bordered hover size="sm" className="mt-3">
      <thead>
        <tr>
          <th>#</th>
          <th>Note Title</th>
          <th>Tag Name</th>
        </tr>
      </thead>
      <tbody>
        {noteTags && noteTags.length > 0 ? (
          noteTags.map((noteTag, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{noteTag.noteTitle}</td>
              <td>{noteTag.tagName}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={3} className="text-center">
              No NoteTags available.
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default NoteTagTable;
