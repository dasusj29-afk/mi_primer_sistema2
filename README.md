# Attendance Registration System

A simple, modular attendance system using Flask (Python) and Tailwind CSS.

## Features
- **Frontend**: Clean UI built with Tailwind CSS (CDN) and Axios.
- **Backend**: Modular Flask application using Blueprints and Factory pattern.
- **Data**: Simple JSON-based persistence.

## Installation & Running

1. **Install Dependencies**
   ```bash
   pip install -r backend/requirements.txt
   ```

2. **Start Backend**
   ```bash
   python backend/run.py
   ```

3. **Open Frontend**
   - Navigate to the `frontend` folder.
   - Open `index.html` in your web browser.

## API Endpoints
- `GET /api/attendance`: Get all records.
- `POST /api/attendance`: Add a new record.
