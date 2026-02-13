from flask import Flask, send_from_directory

app = Flask(__name__, static_folder=".", static_url_path="")

# ---------- MAIN PAGES ----------

@app.route("/")
def home():
    return send_from_directory(".", "index.html")

@app.route("/products")
def products():
    return send_from_directory(".", "products.html")

@app.route("/product")
def product_detail():
    return send_from_directory(".", "product-detail.html")

@app.route("/cart")
def cart():
    return send_from_directory(".", "cart.html")

@app.route("/checkout")
def checkout():
    return send_from_directory(".", "checkout.html")

# ---------- STATIC FILES ----------

@app.route("/<path:filename>")
def static_files(filename):
    return send_from_directory(".", filename)

# ---------- RUN SERVER ----------

if __name__ == "__main__":
    app.run(debug=True)
