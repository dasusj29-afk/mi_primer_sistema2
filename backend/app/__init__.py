from flask import Flask
from flask_cors import CORS
from .blueprints.api import api_bp
from .db import init_db

def create_app():
    app = Flask(__name__)
    CORS(app)
    
    # Initialize database
    init_db()
    
    app.register_blueprint(api_bp, url_prefix='/api')
    
    return app
