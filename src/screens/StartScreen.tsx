import { useKeydown } from "../hooks/useKeydown";

type Props = {
  total: number;
  onStart: () => void;
};

export default function StartScreen({ total, onStart }: Props) {
  useKeydown((e) => {
    // ボタンにフォーカスがあるときは、ボタン自身のクリックに任せる
    if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) onStart();
  });

  return (
    <section>
      <p className="lead">
        これから質問が{total}個表示されます。
        <br />
        直感に近いところを<strong>タップ</strong>して答えてください。
      </p>
      <p className="hint">
        パソコンでは<strong>左右の矢印キー</strong>で選び、<strong>Enterキー</strong>で決定できます。
      </p>
      <button className="btn btn-primary btn-large" onClick={onStart}>
        診断スタート
      </button>
    </section>
  );
}
