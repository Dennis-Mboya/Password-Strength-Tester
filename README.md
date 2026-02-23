# Password Strength Tracker

A simple web application that evaluates the strength of a password in real time. The backend is built with Node.js and Express, while the frontend uses plain HTML, CSS, and JavaScript.

## Features

- Dynamic password strength evaluation as the user types
- Strength levels: Very Weak, Weak, Moderate, Strong, Very Strong
- Scoring based on length, character variety, and common patterns
- Feedback messages suggest improvements
- Backend endpoint `/check-password` returns score, label, and feedback
- Rate limiting to prevent abuse
- Unit tests with Jest and Supertest

## Prerequisites

- Node.js (v14 or higher recommended)
- npm (comes with Node.js)

## Installation

1. Clone the repository or copy the files to your local machine.
2. Open a terminal in the project root (`Password Strength Tracker`).
3. Run:

   ```bash
   npm install
   ```

## Running the Application

Start the server with:

```bash
npm start
```

The app will be available at `http://localhost:3000`. Open that URL in your browser and start typing a password to see its strength.

## Project Structure

```
Password Strength Tracker/
├── public/                # frontend assets
│   ├── index.html
│   ├── style.css
│   └── script.js
├── routes/
│   └── password.js        # API route
├── utils/
│   └── passwordEvaluator.js  # evaluation logic
├── tests/                 # unit tests
│   ├── passwordEvaluator.test.js
│   └── server.test.js
├── server.js              # entry point
├── package.json
└── README.md
```

## API

### POST /check-password

Request body:

```json
{ "password": "yourPasswordHere" }
```

Response:

```json
{
  "score": 4,
  "label": "Strong",
  "feedback": ["Add numbers"]
}
```

## Security Considerations

- Passwords are never logged or stored on the server.
- All processing happens in memory and results are discarded.
- Input is validated to ensure the password is a string.
- Rate limiting is applied to the `/check-password` endpoint.

## Testing

Run the unit tests with:

```bash
npm test
```

## Optional Enhancements

- Add more sophisticated scoring algorithms
- Persist logs of evaluations for analytics (ensure no plaintext passwords)
- Dockerize the application

---

Enjoy!
