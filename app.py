from database import create_database

from flask import Flask, render_template,request,redirect,url_for,flash,get_flashed_messages
from werkzeug.security import generate_password_hash, check_password_hash
import sqlite3

app = Flask(__name__)

app.jinja_env.globals["get_flashed_messages"]=get_flashed_messages

app.secret_key="bus_finder_development_key"

create_database()

# Home page
@app.route("/index")
def home():
    return render_template("index.html")

@app.route("/results")
def results():
    city=request.args.get("city","Davangere")
    start=request.args.get("from","")
    destination=request.args.get("to","")
    return render_template("results.html", 
    city=city, start=start,
    destination=destination)

# Login page
@app.route("/login", methods=["GET", "POST"])
def login():

    if request.method == "POST":

        email = request.form["email"]
        password = request.form["password"]

        connection = sqlite3.connect("database.db")
        cursor = connection.cursor()

        cursor.execute(
            "SELECT * FROM users WHERE email = ?",
            (email,)
        )

        user = cursor.fetchone()
        connection.close()

        if user and check_password_hash(user[3], password):
            flash("Login successful!")
            return redirect(url_for("home"))
        else:
            flash("Invalid email or password!")

        return redirect(url_for("login"))

    return render_template("login.html")

# Registration page
@app.route("/register", methods=["GET", "POST"])
def register():

    if request.method == "POST":

        name = request.form["name"]
        email = request.form["regEmail"]
        password = request.form["regPassword"]
        confirm_password = request.form["confirmPassword"]

        if password != confirm_password:
            flash("Passwords do not match!")
            return redirect(url_for("register"))

        hashed_password = generate_password_hash(password)

        connection = sqlite3.connect("database.db")
        cursor = connection.cursor()

        try:
            cursor.execute(
                "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
                (name, email, hashed_password)
            )

            connection.commit()
            flash("Registration successful! Please login.")

        except sqlite3.IntegrityError:
            flash("Email already registered!")

        finally:
            connection.close()

        return redirect(url_for("login"))

    return render_template("register.html")


if __name__ == "__main__":
    app.run(debug=True)