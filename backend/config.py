#main configuration of our application
from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS #cross origin request, send a request to the backend from a different url

app = Flask(__name__) #initialize flask app
CORS(app) #disable an error, allows requests

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///mydatabase.db" #save our database here, name is db
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app) #creates a database instance, to give access
