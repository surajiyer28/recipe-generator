from flask import Flask,request

app = Flask(__name__)

@app.route('/')
def index():
    return "<p>Hello, World!</p>"

@app.route('/sum',methods=["POST"])
def add():
    return(request.json)

if __name__ == "__main__":
    app.run(debug=True)

