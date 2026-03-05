import os
from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
from openai import OpenAI

app = Flask(__name__)
CORS(app)

# This pulls the key from Render's Environment Variables safely
api_key = os.getenv("MITHI")

client = OpenAI(
  base_url="https://openrouter.ai/api/v1",
  api_key=api_key,
)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/chat', methods=['POST'])
def chat():
    try:
        data = request.json
        user_message = data.get("message")

        if not user_message:
            return jsonify({"reply": "Wait, you didn't say anything!"})

        # Using a very stable free model
        response = client.chat.completions.create(
          model="stepfun/step-3.5-flash:free",
          messages=[
              {"role": "system", "content": "You are MITHI, a helpful and friendly AI assistant."},
              {"role": "user", "content": user_message}
          ]
        )
        
        bot_reply = response.choices[0].message.content
        return jsonify({"reply": bot_reply})

    except Exception as e:
        print(f"Error occurred: {e}")
        return jsonify({"reply": "I'm having a little trouble connecting to my brain. Try again?"})

if __name__ == "__main__":
    # Use the port Render provides, or default to 5000
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)