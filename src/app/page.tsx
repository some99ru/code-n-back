"use client";

import { useState } from "react";
import { problems as bankProblems } from "@/data/problems";

type AnswerHistory = {
  problemIndex: number;
  problemId: string;
  selected: "2-back" | "next";
  correctAnswer: "2-back" | "next";
  isCorrect: boolean;
};

const GAME_LENGTH = 10;

function shuffleProblems<T>(items: T[]) {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[i],
    ];
  }

  return shuffled;
}

export default function Home() {
  

  const [index, setIndex] = useState(0);
  const [missCount, setMissCount] = useState(0);
  const [message, setMessage] = useState("");
  const [isGameOver, setIsGameOver] = useState(false);
  const [answerHistory, setAnswerHistory] = useState<AnswerHistory[]>([]);
  const [isStarted, setIsStarted] = useState(false);
  const [sessionProblems, setSessionProblems] = useState<typeof bankProblems>([]);

  const startGame = () => {
    setSessionProblems(shuffleProblems(bankProblems).slice(0, GAME_LENGTH));
    setAnswerHistory([]);
    setIsStarted(true);
  };

  const resetGame = () => {
    setIndex(0);
    setMissCount(0);
    setMessage("");
    setAnswerHistory([]);
    setIsGameOver(false);
    setIsStarted(false);
  };

  function handleAnswer(selected: "2-back" | "next") {
    if (index < 2) {
      if (selected === "next") {
        setIndex((currentIndex) => currentIndex + 1);
      } else {
        setMessage("まだ判定できません");
      }
      return;
    }

    const isMatch = sessionProblems[index].group === sessionProblems[index - 2].group;
    const isCorrect = selected === "2-back" ? isMatch : !isMatch;
    const correctAnswer = isMatch ? "2-back" : "next";

    setAnswerHistory((previousHistory) => [
      ...previousHistory,
      {
        problemIndex: index,
        problemId: sessionProblems[index].id,
        selected,
        correctAnswer,
        isCorrect,
      },
    ]);

    if (isCorrect) {
      setMessage("正解！");
    } else {
      setMissCount((previousMissCount) => previousMissCount + 1);
      setMessage("不正解");
    }

    if (index >= sessionProblems.length - 1) {
      setIsGameOver(true);
      return;
    }

    setIndex((currentIndex) => currentIndex + 1);
  }

  if (!isStarted) {
    return (
      <main className="app-page">
        <section className="app-card">
          <h1 className="page-title">Code N-Back</h1>
          <p className="page-description">
            2つ前に表示されたコードと、目的が同じかを判定するゲームです。
          </p>
          <button className="primary-button" onClick={startGame}>
            ゲームを始める
          </button>
        </section>
      </main>
    );
  }

  if (isGameOver) {
    return (
      <main className="app-page">
        <section className="app-card result-card">
          <div className="result-header">
            <h1 className="page-title">Result</h1>
          </div>
          <div className="result-summary">
            <p className="result-summary-label">ミス回数</p>
            <p className="result-summary-value">{missCount}</p>
          </div>
          <button className="primary-button" onClick={resetGame}>
            もう一度遊ぶ
          </button>
          <h2 className="result-heading">出題履歴</h2>
          <ol className="result-list">
          {sessionProblems.map((resultProblems, resultIndex) => {
            const answer = answerHistory.find(
              (history) => history.problemIndex === resultIndex
            );

            return (
              <li key={resultProblems.id} className="result-item">
                <p className="result-problem">問題 {resultIndex + 1}</p>
                <code className="result-code">{resultProblems.code}</code>
                {resultIndex >= 2 && (
                  <div className="result-details">
                    <p>
                      あなたの回答 : {answer?.selected === "2-back" ? "2-Back" : "Next"}
                    </p>
                    {/* <p>
                      正解 : {answer?.correctAnswer === "2-back" ? "2-Back" : "Next"}
                    </p> */}
                    <p
                      className={
                        answer?.isCorrect
                          ? "result-feedback result-correct"
                          : "result-feedback result-incorrect"
                      }
                    >
                      {answer?.isCorrect ? "正解" : "不正解"}
                    </p>
                  </div>
                )}
              </li>
            );
          })}
          </ol>
          <button className="primary-button" onClick={resetGame}>
            もう一度遊ぶ
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="app-page">
      <section className="app-card game-card">
        <div className="game-header">
          <h1 className="page-title">Code N-Back</h1>
          <p className="game-progress">
            問題 {index + 1} / {sessionProblems.length}
          </p>
        </div>

        <div className="code-panel">
          <code>{sessionProblems[index].code}</code>
        </div>

        <div className="answer-actions">
          <button
            className="answer-button answer-button-2back"
            onClick={() => handleAnswer("2-back")}
          >
            2-Back
          </button>
          <button
            className="answer-button answer-button-next"
            onClick={() => handleAnswer("next")}
          >
            Next
          </button>
        </div>

        <div className="game-status">
          <p className="miss-count">ミス回数 : {missCount}</p>
          <p className="feedback-message" aria-live="polite">{message}</p>
        </div>
      </section>
    </main>
  );
}
