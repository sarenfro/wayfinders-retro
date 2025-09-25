# app.py
from flask import Flask, render_template, request, redirect
import json
from datetime import datetime

app = Flask(__name__)

FEEDBACK_FILE = 'feedbacks.jsonl'

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/submit-feedback', methods=['POST'])
def submit_feedback():
    went_well = request.form.get('wentWell', '').strip()
    didnt_go_well = request.form.get('didntGoWell', '').strip()
    suggestions = request.form.get('suggestions', '').strip()
    
    if went_well or didnt_go_well or suggestions:
        feedback = {
            'wentWell': went_well,
            'didntGoWell': didnt_go_well,
            'suggestions': suggestions,
            'timestamp': datetime.utcnow().isoformat() + 'Z'
        }
        with open(FEEDBACK_FILE, 'a') as f:
            f.write(json.dumps(feedback) + '\n')
    return redirect('/thank-you')

@app.route('/thank-you')
def thank_you():
    return render_template('thank_you.html')

if __name__ == '__main__':
    app.run(debug=True)
