import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Alert, Spinner, Badge } from 'react-bootstrap';
import Header from './components/Header';
import RecordList from './components/RecordList';
import RecordForm from './components/RecordForm';
import { getRecords } from './services/api';
import './App.css';

function App() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGenre, setFilterGenre] = useState('');

  // Загрузка данных при старте
  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      setLoading(true);
      const data = await getRecords();
      setRecords(data);
      setError(null);
    } catch (err) {
      setError('Ошибка загрузки данных. Проверьте подключение к серверу.');
      // Для демо - моковые данные
      setRecords([
        {
          id: 1,
          title: "The Dark Side of the Moon",
          artist: "Pink Floyd",
          year: 1973,
          genre: "Прогрессивный рок",
          condition: "Отличное",
          cover: "https://upload.wikimedia.org/wikipedia/en/3/3b/Dark_Side_of_the_Moon.png"
        },
        {
          id: 2,
          title: "Thriller",
          artist: "Michael Jackson",
          year: 1982,
          genre: "Поп",
          condition: "Хорошее",
          cover: "https://upload.wikimedia.org/wikipedia/en/5/55/Michael_Jackson_-_Thriller.png"
        },
        {
          id: 3,
          title: "Led Zeppelin IV",
          artist: "Led Zeppelin",
          year: 1971,
          genre: "Хард-рок",
          condition: "Удовлетворительное",
          cover: "https://upload.wikimedia.org/wikipedia/en/2/26/Led_Zeppelin_-_Led_Zeppelin_IV.jpg"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Статистика коллекции
  const totalRecords = records.length;
  const uniqueArtists = [...new Set(records.map(r => r.artist))].length;
  const genres = [...new Set(records.map(r => r.genre))];

  // Фильтрация записей
  const filteredRecords = records.filter(record => {
    const matchesSearch = searchTerm === '' || 
      record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.artist.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesGenre = filterGenre === '' || record.genre === filterGenre;
    
    return matchesSearch && matchesGenre;
  });

  const handleAddRecord = () => {
    setEditingRecord(null);
    setShowForm(true);
  };

  const handleEditRecord = (record) => {
    setEditingRecord(record);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingRecord(null);
  };

  const handleSaveSuccess = () => {
    setShowForm(false);
    setEditingRecord(null);
    fetchRecords();
  };

  if (loading && records.length === 0) {
    return (
      <Container className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" variant="primary" />
        <span className="ms-3">Загрузка коллекции...</span>
      </Container>
    );
  }

  return (
    <div className="App">
      <Header 
        onAddRecord={handleAddRecord}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterGenre={filterGenre}
        setFilterGenre={setFilterGenre}
        genres={genres}
      />

      <Container className="mt-4">
        {error && (
          <Alert variant="warning" className="text-center">
            {error} (показаны демо-данные)
          </Alert>
        )}

        {/* Статистика */}
        <Row className="mb-4">
          <Col md={4}>
            <div className="stats-card shadow">
              <h6>Всего пластинок</h6>
              <h2>{totalRecords}</h2>
            </div>
          </Col>
          <Col md={4}>
            <div className="stats-card shadow" style={{background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}>
              <h6>Исполнителей</h6>
              <h2>{uniqueArtists}</h2>
            </div>
          </Col>
          <Col md={4}>
            <div className="stats-card shadow" style={{background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}}>
              <h6>Жанров</h6>
              <h2>{genres.length}</h2>
            </div>
          </Col>
        </Row>

        {/* Основной контент */}
        <Row>
          <Col>
            {filteredRecords.length === 0 ? (
              <Alert variant="info" className="text-center">
                {records.length === 0 
                  ? 'Коллекция пуста. Добавьте первую пластинку!' 
                  : 'Ничего не найдено. Попробуйте другие параметры поиска.'}
              </Alert>
            ) : (
              <>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5>
                    Коллекция винила <Badge bg="primary">{filteredRecords.length}</Badge>
                  </h5>
                  {filterGenre && (
                    <Badge bg="warning" className="cursor-pointer" onClick={() => setFilterGenre('')}>
                      Фильтр: {filterGenre} ×
                    </Badge>
                  )}
                </div>
                <RecordList 
                  records={filteredRecords}
                  onEdit={handleEditRecord}
                  onDeleteSuccess={fetchRecords}
                />
              </>
            )}
          </Col>
        </Row>
      </Container>

      {/* Модальное окно формы */}
      <RecordForm
        show={showForm}
        handleClose={handleFormClose}
        record={editingRecord}
        onSaveSuccess={handleSaveSuccess}
      />
    </div>
  );
}

export default App;