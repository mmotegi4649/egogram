import LineChart from "../components/LineChart";
import { egoStates } from "../data/egoStates";
import { useKeydown } from "../hooks/useKeydown";
import { calcScores, generateComment, type Answers } from "../utils/diagnosis";

// 記入欄の空白は全角スペース
const NAME_LINE = "（\u3000\u3000）年（\u3000\u3000）組\u3000氏名（" + "\u3000".repeat(8) + "）";

type Props = {
  answers: Answers;
  onRestart: () => void;
};

export default function ResultScreen({ answers, onRestart }: Props) {
  const scores = calcScores(answers);
  const comments = generateComment(scores);

  useKeydown((e) => {
    if (e.key === "Escape") onRestart();
  });

  return (
    <section>
      {/* 結果レポートは印刷物と同じ見た目にするため、端末のテーマに関係なく白い紙で表示する */}
      <div className="report">
        <p className="report-name">{NAME_LINE}</p>
        <h2 className="report-title">
          <img className="illust" src="./egogram_illustrations_notice.png" alt="" width={50} />
          エゴグラム診断 結果レポート（学習用）
        </h2>
        <ul>
          <li>
            このレポートは、あなたの考え方や行動の<strong>傾向</strong>を知るためのものです。
          </li>
          <li>成績や評価を目的としたものではありません。</li>
        </ul>

        <LineChart scores={scores} />

        <h3>診断コメント</h3>
        <ul>
          {comments.map((c) => (
            <li key={c}>{c}</li>
          ))}
          <li>※各項目の詳細な解説は次のページに書いてあります</li>
        </ul>

        <h3>振り返り</h3>
        <p>裏面の解説を読み、振り返りをしてみよう</p>
        <dl className="reflection">
          <dt>気づいたこと：</dt>
          <dd />
          <dt>意外だったこと：</dt>
          <dd />
          <dt>これから意識したいこと：</dt>
          <dd />
        </dl>

        {/* 印刷時はここから2ページ目 */}
        <div className="page-break" />

        <h3>５つの自我状態</h3>
        {egoStates.map((s) => (
          <div key={s.scale} className="ego-state">
            <h4>{s.title}</h4>
            <div className="ego-state-body">
              <table>
                <tbody>
                  <tr>
                    <th>意味</th>
                    <td>{s.meaning}</td>
                  </tr>
                  <tr>
                    <th>高い場合</th>
                    <td>{s.high}</td>
                  </tr>
                  <tr>
                    <th>低い場合</th>
                    <td>{s.low}</td>
                  </tr>
                  <tr>
                    <th>注意</th>
                    <td>{s.caution}</td>
                  </tr>
                </tbody>
              </table>
              <img src={`./egogram_illustrations_type_${s.scale}.png`} alt="" />
            </div>
          </div>
        ))}

        <div className="two-columns">
          <div>
            <h3>この結果の活かし方</h3>
            <ul>
              <li>自分の得意なところに気づく</li>
              <li>苦手に感じる場面を理解する</li>
              <li>行動の選択肢を増やすヒントにする</li>
            </ul>
          </div>
          <div>
            <h3>注意点</h3>
            <ul>
              <li>この結果で人を比べたり評価したりしません。</li>
              <li>結果は成長や経験によって変化します。</li>
              <li>他人の結果を無理に共有する必要はありません。</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="actions no-print">
        <button className="btn btn-dark" onClick={() => window.print()}>
          印刷 / PDF保存
        </button>
        <button className="btn" onClick={onRestart}>
          トップに戻る
        </button>
      </div>
      <p className="hint no-print">※ 印刷の際は「両面印刷（長辺とじ）」を選択してください</p>
    </section>
  );
}
