import type { Scale } from "./questions";

/** 結果レポート2ページ目に載せる「５つの自我状態」の解説 */
export type EgoState = {
  scale: Scale;
  title: string;
  meaning: string;
  high: string;
  low: string;
  caution: string;
};

export const egoStates: EgoState[] = [
  {
    scale: "CP",
    title: "Critical Parent（批判的な親）",
    meaning: "規範・ルール・正義感・責任感\n「～すべき」「正しくあれ」",
    high: "規律を守る／判断が早い／責任感が強い",
    low: "柔軟／他者に寛容／縛られにくい",
    caution: "高すぎると → 厳しさ・批判的",
  },
  {
    scale: "NP",
    title: "Nurturing Parent（養育的な親）",
    meaning: "思いやり・共感・支援\n「大丈夫」「助け合おう」",
    high: "優しい／支える／面倒見がよい",
    low: "自立的／感情に流されにくい",
    caution: "高すぎると → 甘やかし・自己犠牲",
  },
  {
    scale: "A",
    title: "Adult（大人）",
    meaning: "論理的・客観的判断\n「事実は？」",
    high: "冷静／問題解決が得意",
    low: "感情や価値観に左右されやすい",
    caution: "低い＝ダメではない",
  },
  {
    scale: "FC",
    title: "Free Child（自由な子ども）",
    meaning: "創造性・表現・楽しさ\n「やりたい！」",
    high: "発想力／明るさ／表現力",
    low: "落ち着き／自制心",
    caution: "高すぎると → 衝動的",
  },
  {
    scale: "AC",
    title: "Adapted Child（順応した子ども）",
    meaning: "協調・我慢・適応\n「合わせる」",
    high: "協調性／集団適応力",
    low: "自己主張／独立心",
    caution: "高すぎると → ストレス",
  },
];
