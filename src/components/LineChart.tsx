import { useEffect, useRef } from "react";
import { SCALES } from "../data/questions";
import type { Scores } from "../utils/diagnosis";

const MAX_SCORE = 100;
const LINE_COLOR = "#4CAF50";
// グラフは常に白い「紙」の上に描くので、文字色は固定でよい
const TEXT_COLOR = "#222";
const AXIS_COLOR = "#999";

type Props = {
  scores: Scores;
};

/** 5尺度の折れ線グラフ。親の幅に合わせて伸び縮みし、高解像度画面でもくっきり描く */
export default function LineChart({ scores }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const draw = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const pad = { top: 30, right: 30, bottom: 40, left: 45 };
      const plotW = w - pad.left - pad.right;
      const plotH = h - pad.top - pad.bottom;
      const xOf = (i: number) => pad.left + (i * plotW) / (SCALES.length - 1);
      const yOf = (v: number) => pad.top + plotH - (v / MAX_SCORE) * plotH;

      // 軸
      ctx.strokeStyle = AXIS_COLOR;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, pad.top);
      ctx.lineTo(pad.left, pad.top + plotH);
      ctx.lineTo(pad.left + plotW, pad.top + plotH);
      ctx.stroke();

      // 目盛り
      ctx.fillStyle = TEXT_COLOR;
      ctx.font = "14px sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText("100", pad.left - 8, yOf(100));
      ctx.fillText("0", pad.left - 8, yOf(0));

      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      SCALES.forEach((s, i) => ctx.fillText(s, xOf(i), pad.top + plotH + 10));

      // 折れ線
      ctx.strokeStyle = LINE_COLOR;
      ctx.lineWidth = 3;
      ctx.beginPath();
      SCALES.forEach((s, i) => {
        if (i === 0) ctx.moveTo(xOf(i), yOf(scores[s]));
        else ctx.lineTo(xOf(i), yOf(scores[s]));
      });
      ctx.stroke();

      // 点と得点
      ctx.font = "13px sans-serif";
      ctx.textBaseline = "bottom";
      SCALES.forEach((s, i) => {
        const x = xOf(i);
        const y = yOf(scores[s]);
        ctx.fillStyle = LINE_COLOR;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = TEXT_COLOR;
        ctx.fillText(String(scores[s]), x, y - 8);
      });
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [scores]);

  return <canvas ref={canvasRef} className="line-chart" role="img" aria-label="エゴグラムの折れ線グラフ" />;
}
