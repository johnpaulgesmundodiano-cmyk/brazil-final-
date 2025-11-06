import React from 'react';
import Table from 'react-bootstrap/Table';

const UserTable = () => {
  return (
    <Table striped bordered hover size="sm" className="mt-3">
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Alice Johnson</td>
          <td>alice@example.com</td>
          <td>Admin</td>
          <td>Active</td>
        </tr>
        <tr>
          <td>2</td>
          <td>Bob Smith</td>
          <td>bob@example.com</td>
          <td>User</td>
          <td>Inactive</td>
        </tr>
        <tr>
          <td>3</td>
          <td>Charlie Brown</td>
          <td>charlie@example.com</td>
          <td>Moderator</td>
          <td>Active</td>
        </tr>
      </tbody>
    </Table>
  );
};

export default UserTable;
