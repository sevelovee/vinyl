import React from 'react';
import { Row, Col } from 'react-bootstrap';
import RecordItem from './RecordItem';

const RecordList = ({ records, onEdit, onDeleteSuccess }) => {
  return (
    <Row>
      {records.map(record => (
        <Col key={record.id} lg={4} md={6} className="mb-4">
          <RecordItem 
            record={record}
            onEdit={onEdit}
            onDeleteSuccess={onDeleteSuccess}
          />
        </Col>
      ))}
    </Row>
  );
};

export default RecordList;