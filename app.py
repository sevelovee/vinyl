from flask import Flask, request, jsonify
from flask_cors import CORS
import database

app = Flask(__name__)
CORS(app)

# Конфигурация базы данных
app.config['DATABASE'] = 'vinyl.db'  # Используем vinyl.db вместо records.db

# Инициализация базы данных
database.init_app(app)

@app.route('/')
def index():
    return jsonify({
        "message": "Welcome to Vinyl Collection API!",
        "endpoints": {
            "GET /records": "Get all records",
            "GET /records/<id>": "Get specific record",
            "POST /records": "Create new record",
            "PUT /records/<id>": "Update record",
            "DELETE /records/<id>": "Delete record"
        }
    })

@app.route('/records', methods=['GET'])
def get_records():
    """Получить все записи."""
    records = database.get_all_records()
    records_list = [dict(record) for record in records]
    return jsonify(records_list)

@app.route('/records/<int:record_id>', methods=['GET'])
def get_record(record_id):
    """Получить запись по ID."""
    record = database.get_record_by_id(record_id)
    if record is None:
        return jsonify({"error": "Record not found"}), 404
    return jsonify(dict(record))

@app.route('/records', methods=['POST'])
def create_record():
    """Создать новую запись."""
    data = request.json
    
    if not data:
        return jsonify({"error": "Request must be JSON"}), 400
    
    # Обязательные поля
    title = data.get('title')
    artist = data.get('artist')
    
    if not title or not artist:
        return jsonify({"error": "Title and Artist are required"}), 400
    
    # Опциональные поля
    year = data.get('year')
    genre = data.get('genre')
    condition = data.get('condition')
    notes = data.get('notes')
    
    try:
        new_record_id = database.add_record(title, artist, year, genre, condition, notes)
        new_record = database.get_record_by_id(new_record_id)
        return jsonify({
            "message": "Record created successfully",
            "record": dict(new_record)
        }), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/records/<int:record_id>', methods=['PUT'])
def update_existing_record(record_id):
    """Обновить существующую запись."""
    data = request.json
    
    if not data:
        return jsonify({"error": "Request must be JSON"}), 400
    
    # Проверить существование записи
    record = database.get_record_by_id(record_id)
    if record is None:
        return jsonify({"error": "Record not found"}), 404
    
    # Получить данные для обновления
    title = data.get('title', record['title'])
    artist = data.get('artist', record['artist'])
    year = data.get('year', record['year'])
    genre = data.get('genre', record['genre'])
    condition = data.get('condition', record['condition'])
    notes = data.get('notes', record['notes'])
    
    try:
        rows_affected = database.update_record(
            record_id, title, artist, year, genre, condition, notes
        )
        
        if rows_affected > 0:
            updated_record = database.get_record_by_id(record_id)
            return jsonify({
                "message": "Record updated successfully",
                "record": dict(updated_record)
            })
        else:
            return jsonify({"error": "No changes made"}), 400
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/records/<int:record_id>', methods=['DELETE'])
def delete_existing_record(record_id):
    """Удалить запись."""
    # Проверить существование записи
    record = database.get_record_by_id(record_id)
    if record is None:
        return jsonify({"error": "Record not found"}), 404
    
    try:
        rows_affected = database.delete_record(record_id)
        if rows_affected > 0:
            return jsonify({"message": "Record deleted successfully"})
        else:
            return jsonify({"error": "Record not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)