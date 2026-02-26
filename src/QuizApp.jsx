import React, { useState } from "react";

const QuizApp = () => {
  // Quiz questions
  const questions = [
    {
      id: 1,
      type: "multiple",
      question: "What does CPU stand for?",
      choices: {
        A: "Central Process Unit",
        B: "Central Processing Unit",
        C: "Computer Personal Unit",
        D: "Central Program Utility",
      },
      answer: "B",
    },
    {
      id: 2,
      type: "multiple",
      question: "Which of the following is a programming language?",
      choices: { A: "HTML", B: "CSS", C: "Python", D: "HTTP" },
      answer: "C",
    },
    {
      id: 3,
      type: "multiple",
      question: "What symbol is used for comments in Python?",
      choices: { A: "//", B: "<!-- -->", C: "#", D: "/* */" },
      answer: "C",
    },
    {
      id: 4,
      type: "truefalse",
      question: "Boolean data type stores true or false values.",
      choices: { A: "True", B: "False" },
      answer: "A",
    },
    {
      id: 5,
      type: "multiple",
      question: "What is the result of 2 + 3 * 2?",
      choices: { A: "10", B: "7", C: "12", D: "8" },
      answer: "B",
    },
    {
      id: 6,
      type: "multiple",
      question: "Which keyword defines a function in Python?",
      choices: { A: "func", B: "function", C: "define", D: "def" },
      answer: "D",
    },
    {
      id: 7,
      type: "multiple",
      question: "What does OOP stand for?",
      choices: {
        A: "Object Oriented Programming",
        B: "Open Object Protocol",
        C: "Operational Object Process",
        D: "Ordered Output Program",
      },
      answer: "A",
    },
    {
      id: 8,
      type: "multiple",
      question: "Which loop is guaranteed to execute at least once?",
      choices: { A: "for", B: "while", C: "do-while", D: "foreach" },
      answer: "C",
    },
    {
      id: 9,
      type: "multiple",
      question: "Which symbol is used for equality comparison in most languages?",
      choices: { A: "=", B: "==", C: "===", D: "!=" },
      answer: "B",
    },
    {
      id: 10,
      type: "multiple",
      question: "What does IDE stand for?",
      choices: {
        A: "Integrated Development Environment",
        B: "Internal Design Engine",
        C: "Integrated Debug Editor",
        D: "Independent Development Environment",
      },
      answer: "A",
    },
    {
      id: 11,
      type: "checkbox",
      question: "Which data structures use FIFO and LIFO?",
      choices: { A: "Stack", B: "Queue", C: "Array", D: "Tree" },
      answer: ["B", "C"],
    },
    {
      id: 12,
      type: "multiple",
      question: "Which keyword is used to create a class in Python?",
      choices: { A: "object", B: "class", C: "struct", D: "define" },
      answer: "B",
    },
    {
      id: 13,
      type: "multiple",
      question: "Which operator is used for logical AND?",
      choices: { A: "&", B: "&&", C: "|", D: "!" },
      answer: "B",
    },
  ];

  // States
  const [screen, setScreen] = useState("home");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [highestScore, setHighestScore] = useState(0);

  const handleStart = () => {
    setAnswers({});
    setCurrent(0);
    setScreen("quiz");
  };

  const handleSelect = (qId, value) => {
    const q = questions.find(q => q.id === qId);

    if (q.type === "checkbox") {
      const existing = answers[qId] || [];
      let updated;
      if (existing.includes(value)) {
        updated = existing.filter(v => v !== value);
      } else {
        updated = [...existing, value];
      }
      setAnswers({ ...answers, [qId]: updated });
    } else {
      setAnswers({ ...answers, [qId]: value });
    }
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach(q => {
      const userAnswer = answers[q.id];
      if (q.type === "checkbox") {
        if (
          Array.isArray(userAnswer) &&
          userAnswer.length === q.answer.length &&
          userAnswer.every(a => q.answer.includes(a))
        ) {
          score++;
        }
      } else {
        if (userAnswer === q.answer) score++;
      }
    });
    return score;
  };

  const finishQuiz = () => {
    const score = calculateScore();
    if (score > highestScore) {
      setHighestScore(score);
    }
    setScreen("results");
  };

  const q = questions[current];

  return (
    <div className="w-full max-w-xl mx-auto p-6 text-center">
      {screen === "home" && (
        <div>
          <h1 className="text-2xl font-bold mb-4">Quiz App</h1>
          <button
            onClick={handleStart}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Start Quiz
          </button>
        </div>
      )}

      {screen === "quiz" && (
        <div>
          <h2 className="text-xl font-bold mb-4">
            Question {current + 1} of {questions.length}
          </h2>

          <p className="mb-4">{q.question}</p>

          <div className="flex flex-col items-start space-y-2">
            {Object.entries(q.choices).map(([key, val]) => (
              <label key={key} className="flex items-center space-x-2">
                {q.type === "checkbox" ? (
                  <input
                    type="checkbox"
                    checked={answers[q.id]?.includes(key) || false}
                    onChange={() => handleSelect(q.id, key)}
                  />
                ) : (
                  <input
                    type="radio"
                    name={`q-${q.id}`}
                    checked={answers[q.id] === key}
                    onChange={() => handleSelect(q.id, key)}
                  />
                )}
                <span>{key}. {val}</span>
              </label>
            ))}
          </div>

          <div className="flex justify-between mt-6">
            <button
              disabled={current === 0}
              className="px-4 py-2 bg-gray-400 text-white rounded disabled:opacity-50"
              onClick={() => setCurrent(current - 1)}
            >
              Previous
            </button>

            {current < questions.length - 1 ? (
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded"
                onClick={() => setCurrent(current + 1)}
              >
                Next
              </button>
            ) : (
              <button
                className="px-4 py-2 bg-green-600 text-white rounded"
                onClick={finishQuiz}
              >
                Finish
              </button>
            )}
          </div>
        </div>
      )}

      {screen === "results" && (
        <div>
          <h2 className="text-2xl font-bold mb-4">Quiz Results</h2>
          <p className="mb-2">Your Score: {calculateScore()}</p>
          <p className="mb-4">Highest Score (this session): {highestScore}</p>

          <button
            onClick={handleStart}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Retry Quiz
          </button>
        </div>
      )}
    </div>
  );
};

export default QuizApp;