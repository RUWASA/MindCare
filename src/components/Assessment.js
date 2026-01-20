import React, { useState } from "react";

const questions = [
  "Little interest or pleasure in doing things",
  "Feeling down, depressed, or hopeless",
  "Trouble falling or staying asleep, or sleeping too much",
  "Feeling tired or having little energy",
  "Poor appetite or overeating",
  "Feeling bad about yourself or that you are a failure",
  "Trouble concentrating on things",
  "Moving or speaking slowly or being restless",
  "Thoughts that you would be better off dead or hurting yourself"
];

function Assessment() {
  const [answers, setAnswers] = useState(Array(9).fill(0));
  const [result, setResult] = useState(null);

  const submitTest = async () => {
    const res = await fetch("http://127.0.0.1:5000/assessment/phq9", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers })
    });

    const data = await res.json();
    setResult(data);
  };

  return (
    <div>
      <h3>PHQ-9 Mental Health Assessment</h3>

      {questions.map((q, i) => (
        <div key={i}>
          <p>{q}</p>
          <select
            onChange={(e) => {
              const arr = [...answers];
              arr[i] = Number(e.target.value);
              setAnswers(arr);
            }}
          >
            <option value="0">Not at all</option>
            <option value="1">Several days</option>
            <option value="2">More than half the days</option>
            <option value="3">Nearly every day</option>
          </select>
        </div>
      ))}

      <button onClick={submitTest}>Submit</button>

      {result && (
        <div>
          <h4>Score: {result.score}</h4>
          <h4>{result.level}</h4>
          <p>{result.recommendation.message}</p>
          <a href={result.recommendation.youtube} target="_blank" rel="noreferrer">
            Watch helpful video
          </a>
        </div>
      )}
    </div>
  );
}

export default Assessment;
