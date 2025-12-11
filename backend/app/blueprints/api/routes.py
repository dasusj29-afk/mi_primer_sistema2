from . import api_bp
from flask import jsonify, request
from ...db import get_db_connection
from datetime import datetime
import traceback

@api_bp.route('/attendance', methods=['GET'])
def get_attendance():
    try:
        conn = get_db_connection()
        rows = conn.execute('SELECT * FROM attendance ORDER BY timestamp DESC').fetchall()
        conn.close()
        
        data = [dict(row) for row in rows]
        return jsonify(data)

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@api_bp.route('/attendance', methods=['POST'])
def add_attendance():
    try:
        # Force parsing as JSON even if content-type is missing/wrong
        req_data = request.get_json(force=True, silent=True)
        
        if not req_data:
            return jsonify({'error': 'No data provided or invalid JSON'}), 400
            
        name = req_data.get('name')
        user_id = req_data.get('user_id')
        status = req_data.get('status', 'Present')
        timestamp = datetime.now().isoformat()
        
        if not name or not user_id:
             return jsonify({'error': 'Missing name or user_id'}), 400

        conn = get_db_connection()
        cursor = conn.execute(
            'INSERT INTO attendance (name, user_id, status, timestamp) VALUES (?, ?, ?, ?)',
            (name, user_id, status, timestamp)
        )
        conn.commit()
        new_id = cursor.lastrowid
        conn.close()
        
        new_record = {
            'id': new_id,
            'name': name,
            'user_id': user_id,
            'status': status,
            'timestamp': timestamp
        }
        
        return jsonify(new_record), 201
    except Exception as e:
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500
