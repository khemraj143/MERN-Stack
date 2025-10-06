const express = require('express');
const cors = require('cors');
const { openDb } = require('./database');

const app = express();
app.use(cors());
app.use(express.json());

// Endpoint to get all questions (without correct answers)
app.get('/questions', async (req, res) => {
  try {
    const db = await openDb();
    const questions = await db.all('SELECT id, text, options FROM questions');
    res.json(questions.map(q => ({...q, options: JSON.parse(q.options)})));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Endpoint to submit answers and get the score
app.post('/submit', async (req, res) => {
  const userAnswers = req.body.answers;
  if (!userAnswers) {
    return res.status(400).json({ error: 'Answers are required' });
  }

  try {
    const db = await openDb();
    const questions = await db.all('SELECT id, correctOption FROM questions');
    
    let score = 0;
    const results = {};

    questions.forEach(question => {
      const userAnswer = userAnswers[question.id];
      const isCorrect = userAnswer === question.correctOption;
      if (isCorrect) {
        score++;
      }
      results[question.id] = {
        correct: isCorrect,
        correctOption: question.correctOption
      };
    });

    res.json({ score, total: questions.length, results });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3001;

async function initializeDatabase() {
    const db = await openDb();
    await db.exec(`
        CREATE TABLE IF NOT EXISTS questions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            text TEXT NOT NULL,
            options TEXT NOT NULL, -- JSON string of options
            correctOption INTEGER NOT NULL -- index of the correct option
        );
    `);

    const count = await db.get('SELECT COUNT(*) as count FROM questions');
    if (count.count === 0) {
        const initialQuestions = [
            {
                text: 'What is the capital of France?',
                options: ['Berlin', 'Madrid', 'Paris', 'Lisbon'],
                correctOption: 2
            },
            {
                text: 'Which planet is known as the Red Planet?',
                options: ['Earth', 'Mars', 'Jupiter', 'Saturn'],
                correctOption: 1
            },
            {
                text: 'What is the largest ocean on Earth?',
                options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
                correctOption: 3
            }
        ];

        const stmt = await db.prepare('INSERT INTO questions (text, options, correctOption) VALUES (?, ?, ?)');
        for (const q of initialQuestions) {
            await stmt.run(q.text, JSON.stringify(q.options), q.correctOption);
        }
        await stmt.finalize();
    }
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  initializeDatabase().then(() => {
      console.log('Database initialized.');
  });
});
