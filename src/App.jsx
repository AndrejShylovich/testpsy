import { useState } from "react";
import questionsData from "./questions.json";

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [results, setResults] = useState({});

  const currentQuestion = questionsData[currentIndex];
  const currentAnswer = answers[currentIndex]; 

  const handleAnswer = (answer) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = answer;
    setAnswers(newAnswers);

    if (currentIndex === questionsData.length - 1) {
      const finalScores = {};
      newAnswers.forEach((ans, idx) => {
        const question = questionsData[idx];
        const scores = ans ? question.scoresYes : question.scoresNo;
        for (const key in scores) {
          finalScores[key] = (finalScores[key] || 0) + scores[key];
        }
      });
      setResults(finalScores);
      setCurrentIndex(currentIndex + 1); 
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  if (currentIndex >= questionsData.length) {
    return (
      <div style={{ padding: "2rem" }}>
        <h2>Ваши результаты:</h2>
        <ul>
          {Object.entries(results).map(([scale, score]) => (
            <li key={scale}>
              {scale}: {score}
            </li>
          ))}
        </ul>
        <button
          onClick={() => {
            setCurrentIndex(0);
            setAnswers([]);
            setResults({});
          }}
        >
          Пройти заново
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h2>
        Вопрос {currentIndex + 1} из {questionsData.length}
      </h2>
      <p>{currentQuestion.question}</p>

      <div style={{ marginTop: "1rem" }}>
        <button
          onClick={() => handleAnswer(true)}
          style={{
            backgroundColor: currentAnswer === true ? "#4caf50" : "",
            color: currentAnswer === true ? "white" : "",
          }}
        >
          Да
        </button>
        <button
          onClick={() => handleAnswer(false)}
          style={{
            marginLeft: "1rem",
            backgroundColor: currentAnswer === false ? "#f44336" : "",
            color: currentAnswer === false ? "white" : "",
          }}
        >
          Нет
        </button>
      </div>

      {currentIndex > 0 && (
        <div style={{ marginTop: "1rem" }}>
          <button onClick={handlePrev}>← Назад</button>
        </div>
      )}
    </div>
  );
}
