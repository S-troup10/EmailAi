from flask import Flask, request, url_for, redirect
from urllib.parse import urlencode
import storage as db


app = Flask(__name__)

@app.route("/")
def hello():
    return None


if __name__ == "__main__":
    app.run(debug=True)