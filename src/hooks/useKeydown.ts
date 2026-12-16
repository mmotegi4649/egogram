import { useEffect, useRef } from "react";

/**
 * 画面単位のキーボード操作を登録する。
 * handler は毎回最新のものが呼ばれるので、依存配列を気にしなくてよい。
 */
export function useKeydown(handler: (e: KeyboardEvent) => void) {
  const ref = useRef(handler);

  useEffect(() => {
    ref.current = handler;
  });

  useEffect(() => {
    const listener = (e: KeyboardEvent) => ref.current(e);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);
}
