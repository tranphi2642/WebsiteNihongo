import { KANJI as RAW } from "./datasample.js";

export type Kanji = {
  id: string;
  char: string;
  onyomi: string;
  kunyomi: string; // có thể rỗng (vd 電, 校, 週, 駅 không có âm Kun trong nguồn)
  meaningVi: string;
  hanViet: string;
  strokes: number;
  level: string;
  sources: number; // số nguồn web có chữ này (1 hoặc 2)
  source: string;
  license: string;
  reviewStatus: string;
};

export const KANJI: Kanji[] = RAW;
