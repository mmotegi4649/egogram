import { useState } from "react";
import { questions } from "./data/questions";
import type { Answers } from "./utils/diagnosis";
import Header from "./components/Header";
import StartScreen from "./screens/StartScreen";
import QuestionScreen from "./screens/QuestionScreen";
import ConfirmScreen from "./screens/ConfirmScreen";
import ResultScreen from "./screens/ResultScreen";

type Step = "start" | "question" | "confirm" | "result";

export default function App() {
  const [step, setStep] = useState<Step>("start");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});

  const start = () => {
    setAnswers({});
    setCurrentIndex(0);
    setStep("question");
  };

  const answer = (value: number) => {
    setAnswers((prev) => ({ ...prev, [questions[currentIndex].id]: value }));
    if (currentIndex === questions.length - 1) {
      setStep("confirm");
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  const goBack = () => setCurrentIndex((i) => Math.max(0, i - 1));

  const question = questions[currentIndex];

  return (
    <div className="page">
      <main className="card">
        <Header />

        {step === "start" && <StartScreen total={questions.length} onStart={start} />}

        {step === "question" && (
          <QuestionScreen
            // 質問ごとに作り直すことで、選択状態とフォーカスを自動でリセットする
            key={question.id}
            question={question}
            index={currentIndex}
            total={questions.length}
            initialValue={answers[question.id] ?? null}
            onAnswer={answer}
            onBack={goBack}
          />
        )}

        {step === "confirm" && (
          <ConfirmScreen onFix={() => setStep("question")} onSubmit={() => setStep("result")} />
        )}

        {step === "result" && <ResultScreen answers={answers} onRestart={() => setStep("start")} />}
      </main>
    </div>
  );
}
