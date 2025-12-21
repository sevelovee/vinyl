import sqlite3
from flask import g, current_app
import click

def get_db():
    """Получить соединение с базой данных."""
    if 'db' not in g:
        g.db = sqlite3.connect(
            current_app.config['DATABASE'],
            detect_types=sqlite3.PARSE_DECLTYPES
        )
        g.db.row_factory = sqlite3.Row
    return g.db

def close_db(e=None):

    db = g.pop('db', None)
    if db is not None:
        db.close()

def init_db():

    db = get_db()
    cursor = db.cursor()
    

    cursor.execute ("""
    CREATE TABLE IF NOT EXISTS records (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,       
        artist TEXT NOT NULL,
        year INTEGER,
        genre TEXT,
        condition TEXT,            
        notes TEXT
    )
    """)
    db.commit()
    print("✅ База данных инициализирована")

# === CRUD операции ===

def add_record(title, artist, year, genre, condition, notes):
    """Добавить новую запись."""
    db = get_db()
    cursor = db.cursor()
    cursor.execute(
        """INSERT INTO records (title, artist, year, genre, condition, notes) 
           VALUES (?, ?, ?, ?, ?, ?)""",
        (title, artist, year, genre, condition, notes)
    )
    db.commit()
    return cursor.lastrowid

def get_all_records():
    """Получить все записи."""
    db = get_db()
    cursor = db.cursor()
    cursor.execute("SELECT * FROM records ORDER BY artist, title")
    return cursor.fetchall()

def get_record_by_id(record_id):
    """Получить запись по ID."""
    db = get_db()
    cursor = db.cursor()
    cursor.execute("SELECT * FROM records WHERE id = ?", (record_id,))
    return cursor.fetchone()

def update_record(record_id, title, artist, year, genre, condition, notes):
    """Обновить запись."""
    db = get_db()
    cursor = db.cursor()
    cursor.execute(
        """UPDATE records 
           SET title = ?, artist = ?, year = ?, genre = ?, condition = ?, notes = ? 
           WHERE id = ?""",
        (title, artist, year, genre, condition, notes, record_id)
    )
    db.commit()
    return cursor.rowcount

def delete_record(record_id):
    """Удалить запись."""
    db = get_db()
    cursor = db.cursor()
    cursor.execute("DELETE FROM records WHERE id = ?", (record_id,))
    db.commit()
    return cursor.rowcount

# === Flask CLI команды ===

@click.command('init-db')
def init_db_command():
    """Создать таблицы в базе данных."""
    init_db()
    click.echo('✅ База данных инициализирована')

@click.command('add-test-data')
def add_test_data_command():
    """Добавить тестовые данные."""
    test_records = [
        ('Abbey Road', 'The Beatles', 1969, 'Rock', 'Mint', 'Original UK pressing'),
        ('The Dark Side of the Moon', 'Pink Floyd', 1973, 'Progressive Rock', 'Near Mint', 'With posters'),
        ('Thriller', 'Michael Jackson', 1982, 'Pop', 'Very Good', 'Minor sleeve wear'),
        ('Back in Black', 'AC/DC', 1980, 'Hard Rock', 'Good', 'Plays perfectly'),
        ('Rumours', 'Fleetwood Mac', 1977, 'Rock', 'Mint', '180g reissue')
    ]
    
    for record in test_records:
        add_record(*record)
    
    click.echo(f'✅ Добавлено {len(test_records)} тестовых записей')

def init_app(app):
    """Инициализировать приложение с базой данных."""
    app.teardown_appcontext(close_db)
    app.cli.add_command(init_db_command)
    app.cli.add_command(add_test_data_command)