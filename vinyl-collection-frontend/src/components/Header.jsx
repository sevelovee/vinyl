import React from 'react';
import { Navbar, Container, Form, InputGroup, Button } from 'react-bootstrap';
import { FaSearch, FaPlus, FaRecordVinyl } from 'react-icons/fa';
import { MdFilterList } from 'react-icons/md';

const Header = ({ 
  onAddRecord, 
  searchTerm, 
  setSearchTerm, 
  filterGenre, 
  setFilterGenre, 
  genres 
}) => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow">
      <Container>
        <Navbar.Brand href="#" className="d-flex align-items-center">
          <FaRecordVinyl className="me-2" size={24} />
          <span className="app-title">Vinyl Collection</span>
        </Navbar.Brand>
        
        <div className="d-flex align-items-center w-100 justify-content-end">
          {/* Поиск */}
          <InputGroup className="search-box me-3" style={{ width: '300px' }}>
            <InputGroup.Text>
              <FaSearch />
            </InputGroup.Text>
            <Form.Control
              placeholder="Поиск по названию или исполнителю..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>

          {/* Фильтр по жанру */}
          {genres.length > 0 && (
            <div className="me-3">
              <Form.Select
                size="sm"
                value={filterGenre}
                onChange={(e) => setFilterGenre(e.target.value)}
                style={{ width: '150px' }}
              >
                <option value="">Все жанры</option>
                {genres.map(genre => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
              </Form.Select>
            </div>
          )}

          {/* Кнопка добавления */}
          <Button 
            variant="primary" 
            onClick={onAddRecord}
            className="d-flex align-items-center"
          >
            <FaPlus className="me-2" />
            Добавить пластинку
          </Button>
        </div>
      </Container>
    </Navbar>
  );
};

export default Header;