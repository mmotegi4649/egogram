import { useKeydown } from "../hooks/useKeydown";

type Props = {
  onFix: () => void;
  onSubmit: () => void;
};

export default function ConfirmScreen({ onFix, onSubmit }: Props) {
  useKeydown((e) => {
    if (e.target instanceof HTMLButtonElement) return;
    if (e.key === "Enter") onSubmit();
    if (e.key === "ArrowLeft") onFix();
  });

  return (
    <section>
      <p className="lead">すべての質問に答えました。</p>
      <div className="actions">
        <button className="btn" onClick={onFix}>
          修正する
        </button>
        <button className="btn btn-primary" onClick={onSubmit}>
          診断結果を見る
        </button>
      </div>
    </section>
  );
}
