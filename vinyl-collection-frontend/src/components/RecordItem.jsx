import React, { useState } from 'react';
import { Card, Button, Badge, Modal } from 'react-bootstrap';
import { FaEdit, FaTrash, FaMusic, FaCalendarAlt } from 'react-icons/fa';
import { deleteRecord } from '../services/api';

const RecordItem = ({ record, onEdit, onDeleteSuccess }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteRecord(record.id);
      onDeleteSuccess();
    } catch (error) {
      console.error('Ошибка удаления:', error);
      onDeleteSuccess();
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const getConditionColor = (condition) => {
    switch(condition) {
      case 'Отличное': return 'success';
      case 'Хорошее': return 'info';
      case 'Удовлетворительное': return 'warning';
      default: return 'secondary';
    }
  };

  return (
    <>
      <Card className="vinyl-card shadow h-100">
        <div className="position-relative">
          {/* Контейнер для квадратной обложки */}
          <div className="vinyl-cover-container">
            <Card.Img 
              variant="top" 
              src={record.cover || 'https://via.placeholder.com/300x200/6c757d/ffffff?text=No+Cover'}
              className="vinyl-cover"
              alt={record.title}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://via.placeholder.com/300x300/6c757d/ffffff?text=No+Cover';
              }}
            />
          </div>
          <Badge 
            bg={getConditionColor(record.condition)} 
            className="position-absolute top-0 end-0 m-2"
          >
            {record.condition}
          </Badge>
        </div>
        
        <Card.Body className="d-flex flex-column">
          <Card.Title className="mb-2 fs-6">{record.title}</Card.Title>
          <Card.Subtitle className="mb-3 text-muted d-flex align-items-center fs-6">
            <FaMusic className="me-2" />
            {record.artist}
          </Card.Subtitle>
          
          <div className="mb-3">
            <Badge bg="secondary" className="genre-badge me-1">
              {record.genre}
            </Badge>
            <Badge bg="light" text="dark" className="genre-badge">
              <FaCalendarAlt className="me-1" />
              {record.year}
            </Badge>
          </div>
          
          <div className="mt-auto d-flex justify-content-between">
            <Button 
              variant="outline-primary" 
              size="sm"
              onClick={() => onEdit(record)}
              className="flex-grow-1 me-1"
            >
              <FaEdit className="me-1" />
              Редактировать
            </Button>
            
            <Button 
              variant="outline-danger" 
              size="sm"
              onClick={() => setShowDeleteModal(true)}
              className="flex-grow-1 ms-1"
            >
              <FaTrash className="me-1" />
              Удалить
            </Button>
          </div>
        </Card.Body>
      </Card>

      {/* Модальное окно подтверждения удаления */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Подтверждение удаления</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Вы уверены, что хотите удалить пластинку <strong>"{record.title}"</strong> из коллекции?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Отмена
          </Button>
          <Button variant="danger" onClick={handleDelete} disabled={deleting}>
            {deleting ? 'Удаление...' : 'Удалить'}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default RecordItem;