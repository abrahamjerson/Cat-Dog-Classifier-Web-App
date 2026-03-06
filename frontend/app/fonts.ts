import { Inter, Aleo } from "next/font/google";

export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const aleo = Aleo({
  subsets: ["latin"],
  weight: ["500"],   // "Medium"
  style: ["italic"], // italic style
  display: "swap",
});