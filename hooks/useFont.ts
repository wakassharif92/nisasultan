import { Great_Vibes } from "next/font/google";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
});

export function useFont() {
  return {
    greatVibes,
  };
}
