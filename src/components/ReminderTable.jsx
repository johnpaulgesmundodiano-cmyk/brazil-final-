import React from 'react';
import Table from 'react-bootstrap/Table';

const ReminderTable = ({ reminders }) => {
  return (
    <Table striped bordered hover size="sm" className="mt-3">
      <thead>
        <tr>
          <th>#</th>
          <th>Title</th>
          <th>Description</th>
          <th>Date</th>
          <th>Time</th>
        </tr>
      </thead>
      <tbody>
        {reminders && reminders.length > 0 ? (
          reminders.map((reminder, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{reminder.title}</td>
              <td>{reminder.description}</td>
              <td>{reminder.date}</td>
              <td>{reminder.time}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={5} className="text-center">
              No reminders available.
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default ReminderTable;
