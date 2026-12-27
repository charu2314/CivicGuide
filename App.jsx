import { useState } from 'react';
import './App.css';

function App() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  const [selected, setSelected] = useState({});
  const [score, setScore] = useState(0);

  const askAssistant = () => {
    if (!question.trim()) {
      setAnswer('Please enter your question.');
      return;
    }

    const q = question.toLowerCase();

    const answers = [
      {
        keywords: ['voting age', 'minimum age', '18 years', 'eligible'],
        answer: 'In India, citizens aged 18 years or above can register as voters, subject to eligibility requirements.'
      },
      {
        keywords: ['register', 'registration', 'new voter', 'voter id'],
        answer: 'You can apply for voter registration through the official portal: https://voters.eci.gov.in/'
      },
      {
        keywords: ['election commission', 'who conducts'],
        answer: 'The Election Commission of India conducts elections in India.'
      },
      {
        keywords: ['documents', 'document'],
        answer: 'Check the current voter registration document requirements at https://voters.eci.gov.in/'
      },
      {
        keywords: ['polling booth', 'voting booth', 'vote'],
        answer: 'You can check your polling station details through the official Voters Service Portal.'
      },
      {
        keywords: ['election process', 'timeline', 'stages'],
        answer: 'The election process includes announcement, nomination, scrutiny, withdrawal, campaigning, polling, counting and results.'
      },
      {
        keywords: ['candidate', 'nomination'],
        answer: 'Candidates submit nomination papers according to the election schedule and applicable election rules.'
      },
      {
        keywords: ['result', 'counting'],
        answer: 'Votes are counted according to the official election procedure. Results are published by the Election Commission.'
      }
    ];

    const found = answers.find(item =>
      item.keywords.some(word => q.includes(word))
    );

    setAnswer(
      found
        ? found.answer
        : 'Sorry, I could not find an exact answer. Please visit https://www.eci.gov.in/ for official information.'
    );
  };

  const timeline = [
    {
      title: 'Election Announcement',
      description: 'The Election Commission announces the election schedule.'
    },
    {
      title: 'Nomination of Candidates',
      description: 'Candidates submit their nomination papers.'
    },
    {
      title: 'Scrutiny and Withdrawal',
      description: 'Nomination papers are checked and candidates may withdraw according to the schedule.'
    },
    {
      title: 'Election Campaign',
      description: 'Candidates and parties communicate their policies to voters under election rules.'
    },
    {
      title: 'Polling Day',
      description: 'Eligible voters cast their votes at their assigned polling stations.'
    },
    {
      title: 'Counting and Results',
      description: 'Votes are counted and official results are declared.'
    }
  ];

  const quiz = [
    {
      question: 'Who conducts elections in India?',
      options: ['Parliament', 'Election Commission of India', 'Supreme Court'],
      correct: 1
    },
    {
      question: 'What is the minimum voting age in India?',
      options: ['16 years', '18 years', '21 years'],
      correct: 1
    },
    {
      question: 'Which is the official voter portal?',
      options: ['voters.eci.gov.in', 'google.com', 'youtube.com'],
      correct: 0
    }
  ];

  const selectAnswer = (qIndex, optionIndex) => {
    if (selected[qIndex] !== undefined) return;

    setSelected(prev => ({
      ...prev,
      [qIndex]: optionIndex
    }));

    if (optionIndex === quiz[qIndex].correct) {
      setScore(prev => prev + 1);
    }
  };

  const restartQuiz = () => {
    setSelected({});
    setScore(0);
  };

  return (
    <div className="app">

      <header className="header">
        <h1>🗳️ CivicGuide</h1>
        <p>Know Your Vote. Know Your Rights.</p>
      </header>

      <main className="main-content">

        <section className="hero">
          <h2>Your Election Assistant</h2>
          <p>
            Understand elections, timelines and voting procedures
            through simple step-by-step guidance.
          </p>
        </section>

        <section className="assistant-section">
          <h2>💬 Ask CivicGuide</h2>
          <p>Ask anything about the election process.</p>

          <textarea
            value={question}
            onChange={e => setQuestion(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                askAssistant();
              }
            }}
            placeholder="How can I register as a voter?"
          />

          <button onClick={askAssistant}>
            Ask Assistant
          </button>

          {answer && (
            <div className="answer">
              <h3>Answer</h3>
              <p>{answer}</p>
            </div>
          )}
        </section>

        <section className="guide-section">
          <h2>📘 Voter Guide</h2>

          <div className="guide-cards">

            <div className="guide-card">
              <h3>Voter Eligibility</h3>
              <p>Understand voter eligibility requirements.</p>
            </div>

            <div className="guide-card">
              <h3>Voter Registration</h3>
              <p>Learn the registration process step by step.</p>
            </div>

            <div className="guide-card">
              <h3>Election Information</h3>
              <p>Find official election information.</p>
            </div>

          </div>

          <a
            href="https://voters.eci.gov.in/"
            target="_blank"
            rel="noreferrer"
          >
            Official Voters Portal →
          </a>

          <br />

          <a
            href="https://www.eci.gov.in/"
            target="_blank"
            rel="noreferrer"
          >
            Election Commission of India →
          </a>
        </section>

        <section className="timeline-section">
          <h2>📅 Election Process Timeline</h2>
          <p>Understand the election process step by step.</p>

          {timeline.map((item, index) => (
            <div className="timeline-card" key={index}>
              <h3>{index + 1}. {item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}

          <p className="timeline-note">
            Actual election dates vary. Check the official ECI schedule.
          </p>
        </section>

        <section className="quiz-section">
          <h2>🧠 Election Awareness Quiz</h2>

          {quiz.map((item, index) => (
            <div className="quiz-card" key={index}>
              <h3>{index + 1}. {item.question}</h3>

              {item.options.map((option, optionIndex) => (
                <button
                  className="quiz-option"
                  key={optionIndex}
                  disabled={selected[index] !== undefined}
                  onClick={() => selectAnswer(index, optionIndex)}
                  style={{
                    background:
                      selected[index] === optionIndex
                        ? optionIndex === item.correct
                          ? '#15803d'
                          : '#dc2626'
                        : undefined
                  }}
                >
                  {option}

                  {selected[index] === optionIndex &&
                    (optionIndex === item.correct
                      ? ' ✓ Correct'
                      : ' ✗ Incorrect')}

                  {selected[index] !== undefined &&
                    optionIndex === item.correct &&
                    selected[index] !== optionIndex &&
                    ' ✓ Correct answer'}
                </button>
              ))}
            </div>
          ))}

          <h3>Your Score: {score} / 3</h3>

          <button onClick={restartQuiz}>
            Restart Quiz
          </button>
        </section>

      </main>

      <footer className="footer">
        <p>© 2026 CivicGuide | Neutral Election Awareness Platform</p>
        <p>Always verify information through official sources.</p>
      </footer>

    </div>
  );
}

export default App;