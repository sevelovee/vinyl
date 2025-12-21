import React from 'react';
import { Navbar, Container, Form, InputGroup, Button, Offcanvas } from 'react-bootstrap';
import { FaSearch, FaPlus, FaRecordVinyl, FaFilter } from 'react-icons/fa';

const Header = ({ 
  onAddRecord, 
  searchTerm, 
  setSearchTerm, 
  filterGenre, 
  setFilterGenre, 
  genres,
  filtersVisible,
  setFiltersVisible
}) => {
  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg" className="shadow fixed-top py-2">
        <Container>
          <Navbar.Brand href="#" className="d-flex align-items-center">
            <FaRecordVinyl className="me-2" size={28} />
            <span className="app-title fs-4">Vinyl Collection</span>
          </Navbar.Brand>
          
          {/* Кнопка фильтров для мобильных */}
          <div className="d-flex align-items-center d-lg-none">
            <Button 
              variant="outline-light" 
              className="me-2 square-btn"
              onClick={() => setFiltersVisible(!filtersVisible)}
              style={{ width: '44px', height: '44px', padding: '0' }}
            >
              <FaFilter size={18} />
            </Button>
            <Button 
              variant="primary" 
              onClick={onAddRecord}
              className="square-btn"
              style={{ width: '44px', height: '44px', padding: '0' }}
            >
              <FaPlus size={18} />
            </Button>
          </div>

          {/* Для десктопов */}
          <div className="d-none d-lg-flex align-items-center w-100 justify-content-end">
            {/* Поиск */}
            <InputGroup className="search-box me-3" style={{ width: '300px' }}>
              <InputGroup.Text className="search-icon">
                <FaSearch />
              </InputGroup.Text>
              <Form.Control
                placeholder="Поиск..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </InputGroup>

            {/* Улучшенный фильтр по жанру */}
            {genres.length > 0 && (
              <div className="me-3">
                <Form.Select
                  value={filterGenre}
                  onChange={(e) => setFilterGenre(e.target.value)}
                  className="custom-genre-select"
                  style={{ width: '180px' }}
                >
                  <option value="">Все жанры</option>
                  {genres.map(genre => (
                    <option key={genre} value={genre}>
                      {genre}
                    </option>
                  ))}
                </Form.Select>
              </div>
            )}

            {/* Кнопка добавления */}
            <Button 
              variant="primary" 
              onClick={onAddRecord}
              className="d-flex align-items-center add-record-btn"
              style={{ 
                height: '44px',
                padding: '0 20px',
                borderRadius: '22px',
                fontWeight: '600'
              }}
            >
              <FaPlus className="me-2" />
              Добавить
            </Button>
          </div>
        </Container>
      </Navbar>

      {/* Мобильные фильтры (Offcanvas) */}
      <Offcanvas 
        show={filtersVisible} 
        onHide={() => setFiltersVisible(false)}
        placement="end"
        className="d-lg-none filters-offcanvas"
      >
        <Offcanvas.Header closeButton className="border-bottom">
          <Offcanvas.Title>
            Фильтры и поиск
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="p-4">
          <div className="d-flex flex-column gap-4">
            {/* Поиск для мобильных */}
            <div>
              <label className="form-label fw-bold mb-2">Поиск</label>
              <InputGroup>
                <Form.Control
                  placeholder="Название, исполнитель..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="mobile-search-input"
                />
              </InputGroup>
            </div>

            {/* Фильтр по жанру для мобильных */}
            {genres.length > 0 && (
              <div>
                <label className="form-label fw-bold mb-2">Жанр</label>
                <Form.Select
                  value={filterGenre}
                  onChange={(e) => setFilterGenre(e.target.value)}
                  className="mobile-genre-select"
                >
                  <option value="">Все жанры</option>
                  {genres.map(genre => (
                    <option key={genre} value={genre}>
                      {genre}
                    </option>
                  ))}
                </Form.Select>
              </div>
            )}

            {/* Кнопка добавления для мобильных */}
            <Button 
              variant="primary" 
              onClick={() => {
                onAddRecord();
                setFiltersVisible(false);
              }}
              className="mt-4 mobile-add-btn"
              size="lg"
            >
              <FaPlus className="me-2" />
              Добавить пластинку
            </Button>
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default Header;