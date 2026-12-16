import { useState } from "react";
import type { Question } from "../data/questions";
import { useKeydown } from "../hooks/useKeydown";

const LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const MIN = LEVELS[0];
const MAX = LEVELS[LEVELS.length - 1];

type Props = {
  question: Question;
  index: number;
  total: number;
  /** 以前に回答済みならその値、未回答なら null */
  initialValue: number | null;
  onAnswer: (value: number) => void;
  onBack: () => void;
};

export default function QuestionScreen({ question, index, total, initialValue, onAnswer, onBack }: Props) {
  const [selected, setSelected] = useState<number | null>(initialValue);

  useKeydown((e) => {
    switch (e.key) {
      case "ArrowLeft":
        // 未選択なら真ん中（5）から始める
        setSelected((v) => (v === null ? 5 : Math.max(MIN, v - 1)));
        break;
      case "ArrowRight":
        setSelected((v) => (v === null ? 6 : Math.min(MAX, v + 1)));
        break;
      case "Enter":
        if (e.target instanceof HTMLButtonElement) return;
        if (selected !== null) onAnswer(selected);
        break;
      case "Backspace":
        onBack();
        break;
    }
  });

  return (
    <section>
      <div className="progress-label">
        <img className="illust" src="./egogram_illustrations_list.png" alt="" width={30} />
        質問 {index + 1} / {total}
      </div>
      <div className="progress" role="progressbar" aria-valuenow={index + 1} aria-valuemin={1} aria-valuemax={total}>
        <div className="progress-bar" style={{ width: `${((index + 1) / total) * 100}%` }} />
      </div>

      <p className="question-text">{question.text}</p>

      <div className="scale">
        <div className="scale-labels">
          <span>あてはまらない</span>
          <span>あてはまる</span>
        </div>
        <div className="scale-track">
          {LEVELS.map((v) => (
            <button
              key={v}
              className="scale-step"
              aria-label={`レベル ${v}`}
              aria-pressed={selected === v}
              onClick={() => onAnswer(v)}
            />
          ))}
        </div>
        <p className="hint">{selected === null ? "タップまたは左右キーで選択してください" : `選択：レベル ${selected}`}</p>
      </div>

      <button className="btn" onClick={onBack} disabled={index === 0}>
        ← 前の質問へ
      </button>
    </section>
  );
}
