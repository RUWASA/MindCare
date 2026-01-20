import React, { useEffect, useState } from "react";
import { getQuestions, submitPhq } from "../api";

function Assessment() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    getQuestions().then(data => {
      setQuestions(data.questions);
      setAnswers(new Array(data.questions.length).fill(0));
    });
  }, []);

  const handleChange = (index, value) => {
    const updated = [...answers];
    updated[index] = value;
    setAnswers(updated);
  };

  const submitAssessment = async () => {
    const res = await submitPhq(answers);
    setResult(res);
  };

  if (result) {
    return (
      <div>
        <h2>Assessment Result</h2>
        <p><b>Score:</b> {result.score}</p>
        <p><b>Level:</b> {result.level}</p>

        <p>{result.recommendation.message}</p>

        <ul>
          {result.recommendation.tips.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>

        <a href={result.recommendation.youtube} target="_blank" rel="noreferrer">
          Recommended Video
        </a>
      </div>
    );
  }

  return (
    <div>
      <h2>PHQ-9 Assessment</h2>

      {questions.map((q, i) => (
        <div key={i}>
          <p>{q}</p>
          <select onChange={e => handleChange(i, Number(e.target.value))}>
            <option value="0">Not at all</option>
            <option value="1">Several days</option>
            <option value="2">More than half the days</option>
            <option value="3">Nearly every day</option>
          </select>
        </div>
      ))}

      <button onClick={submitAssessment}>Submit</button>
    </div>
  );
}

export default Assessment;
