import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Alert } from 'react-bootstrap';
import { createRecord, updateRecord } from '../services/api';

const RecordForm = ({ show, handleClose, record, onSaveSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    year: new Date().getFullYear(),
    genre: '',
    condition: 'Отличное',
    cover: ''
  });
  
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Заполняем форму при редактировании
  useEffect(() => {
    if (record) {
      setFormData(record);
    } else {
      setFormData({
        title: '',
        artist: '',
        year: new Date().getFullYear(),
        genre: '',
        condition: 'Отличное',
        cover: ''
      });
    }
    setErrors({});
    setSuccessMessage('');
  }, [record, show]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Название альбома обязательно';
    }
    
    if (!formData.artist.trim()) {
      newErrors.artist = 'Исполнитель обязателен';
    }
    
    if (formData.year && (formData.year < 1900 || formData.year > new Date().getFullYear())) {
      newErrors.year = 'Некорректный год';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    setSuccessMessage('');

    try {
      if (record) {
        // Редактирование
        await updateRecord(record.id, formData);
        setSuccessMessage('Пластинка успешно обновлена!');
      } else {
        // Добавление
        await createRecord(formData);
        setSuccessMessage('Пластинка успешно добавлена!');
      }

      // Даем пользователю увидеть сообщение об успехе
      setTimeout(() => {
        onSaveSuccess();
      }, 1000);

    } catch (error) {
      console.error('Ошибка сохранения:', error);
      setErrors({ submit: 'Ошибка сохранения. Проверьте подключение к серверу.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'year' ? parseInt(value) || '' : value
    }));
    
    // Очищаем ошибку при вводе
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>
          {record ? 'Редактировать пластинку' : 'Добавить новую пластинку'}
        </Modal.Title>
      </Modal.Header>
      
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          {successMessage && (
            <Alert variant="success" className="text-center">
              {successMessage}
            </Alert>
          )}
          
          {errors.submit && (
            <Alert variant="danger" className="text-center">
              {errors.submit}
            </Alert>
          )}
          
          <div className="row">
            <div className="col-md-6">
              <Form.Group className="mb-3">
                <Form.Label>Название альбома *</Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Например: The Dark Side of the Moon"
                  isInvalid={!!errors.title}
                  required
                />
                <Form.Control.Feedback type="invalid">
                  {errors.title}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Исполнитель *</Form.Label>
                <Form.Control
                  type="text"
                  name="artist"
                  value={formData.artist}
                  onChange={handleChange}
                  placeholder="Например: Pink Floyd"
                  isInvalid={!!errors.artist}
                  required
                />
                <Form.Control.Feedback type="invalid">
                  {errors.artist}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Год выпуска</Form.Label>
                <Form.Control
                  type="number"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  min="1900"
                  max={new Date().getFullYear()}
                  isInvalid={!!errors.year}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.year}
                </Form.Control.Feedback>
              </Form.Group>
            </div>

            <div className="col-md-6">
              <Form.Group className="mb-3">
                <Form.Label>Жанр</Form.Label>
                <Form.Control
                  type="text"
                  name="genre"
                  value={formData.genre}
                  onChange={handleChange}
                  placeholder="Например: Прогрессивный рок"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Состояние пластинки</Form.Label>
                <Form.Select
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                >
                  <option value="Отличное">Отличное (Mint)</option>
                  <option value="Хорошее">Хорошее (Very Good)</option>
                  <option value="Удовлетворительное">Удовлетворительное (Good)</option>
                  <option value="Плохое">Плохое (Fair)</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Ссылка на обложку</Form.Label>
                <Form.Control
                  type="url"
                  name="cover"
                  value={formData.cover}
                  onChange={handleChange}
                  placeholder="https://example.com/cover.jpg"
                />
                <Form.Text className="text-muted">
                  Оставьте пустым для обложки по умолчанию
                </Form.Text>
              </Form.Group>
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose} disabled={submitting}>
            Отмена
          </Button>
          <Button variant="primary" type="submit" disabled={submitting}>
            {submitting ? 'Сохранение...' : record ? 'Обновить' : 'Добавить'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default RecordForm;