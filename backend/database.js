const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');

async function openDb() {
  return open({
    filename: './quiz.db',
    driver: sqlite3.Database
  });
}

async function setup() {
  const db = await openDb();
  await db.exec(`
    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT NOT NULL,
      options TEXT NOT NULL, -- JSON string of options
      correctOption INTEGER NOT NULL -- index of the correct option
    );
  `);

  const questions = await db.all('SELECT * FROM questions');
  if (questions.length === 0) {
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

  console.log('Database setup complete.');
  await db.close();
}

setup();

module.exports = { openDb };
