import React, { useState } from "react";
import "./Quiz.css";
import QuestonList from "./QuestonList.JSX";

function Quiz() {
  const questions = [
    {
      question: "What is React?",
      options: ["CSS framework", "JavaScript library", "Database", "Server"],
      answer: "JavaScript library",
    },
    {
      question: "What is 2 + 2?",
      options: ["3", "4", "5", "6"],
      answer: "4",
    },
  ];

  const [qusIndex, setQusIndex] = useState(0);

  const [currentAnswer, setCurrentAnswer] = useState(null);

  const [score, setScore] = useState(0);

  const handleClick = (option) => {
    setCurrentAnswer(option);
    if(option === questions[qusIndex].answer){
      setScore(score + 1);
    }
  
  };

  const handleNextQuestion = () => {
    setQusIndex(qusIndex + 1);
    setCurrentAnswer(null);
  }
  return (
    <>
      {
        qusIndex < questions.length ? <div className="App">
        <QuestonList
          question={questions[qusIndex].question}
          options={questions[qusIndex].options}
          handleClick={handleClick}
          currentAnswer={currentAnswer}
        />
        <button
          disabled={currentAnswer === null}
          className={currentAnswer === null ? "button-disable" : "button"}
          onClick={handleNextQuestion}
        >
          Next Question
        </button>
      </div> : <h1>Quiz Completed <br /> your Score is : {score}</h1>
      }
    </>
  );
}

export default Quiz;
