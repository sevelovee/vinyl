import sqlite3

conn = sqlite3.connect('records.db')
cursor = conn.cursor()

# Подсчет записей
cursor.execute('SELECT COUNT(*) FROM records')
count = cursor.fetchone()[0]
print(f'Всего записей: {count}')

# Показать первые 5 записей
cursor.execute('SELECT * FROM records LIMIT 5')
for row in cursor.fetchall():
    print(row)

conn.close()