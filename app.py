from flask import Flask, render_template
from pyngrok import ngrok

app = Flask(__name__)

# ================= HOME PAGE =================

@app.route("/")
def home():

    return render_template("index.html")

# ================= MAIN =================

if __name__ == "__main__":

    # NGROK LIVE LINK

    public_url = ngrok.connect(
        addr=5000,
        bind_tls=True
    )

    print("\n🌍 Public URL:", public_url, "\n")

    # FLASK SERVER

    app.run(
        host="0.0.0.0",
        port=5000
    )