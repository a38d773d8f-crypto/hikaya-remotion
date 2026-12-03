import { staticFile } from "remotion";

export type VisualIconKey =
  | "mountain"
  | "sun"
  | "key"
  | "heart"
  | "compass"
  | "none";

export interface HikayaBeat {
  id: string;
  tag: string;
  title: string;
  subtitle?: string;
  bullets?: string[];
  keyword?: string;
  visualIcon: VisualIconKey;
  durationInFrames: number;
  theme?: "light" | "dark";
}

export interface HikayaProps {
  channelName: string;
  subtitle: string;
  handle: string;
  outroCta: string;
  logoSrc: string;
  audioSrc?: string;
  palette: {
    creamBg: string;
    darkBg: string;
    primaryText: string;
    lightText: string;
    accentGold: string;
    mutedText: string;
  };
  beats: HikayaBeat[];
  outroDurationInFrames: number;
}

export const FPS = 30;
export const OUTRO_FRAMES = 90; // 3 ثوانٍ للخاتمة

export const episodeProps: HikayaProps = {
  channelName: "حكايا الإيمان",
  subtitle: "قصص إسلامية ومعلومات ملهمة",
  handle: "@Hikaya-aliman",
  outroCta: "اشترك في القناة وفعّل التنبيهات لتصلك القصة القادمة",
  logoSrc: staticFile("logo.png"),
  // اجعله undefined إذا لم ترفع public/voiceover.mp3 بعد، أو staticFile("voiceover.mp3") بعد رفعه
  audioSrc: undefined,
  palette: {
    creamBg: "#F3E5D0",
    darkBg: "#1A120B",
    primaryText: "#2A1D13",
    lightText: "#FDF8F0",
    accentGold: "#B07D4F",
    mutedText: "#6E5A49",
  },
  outroDurationInFrames: OUTRO_FRAMES,
  beats: [
    {
      id: "hook",
      tag: "قصة وعبرة",
      title: "كالجبل يشتد البلاء ثم يأتي فرج الله",
      subtitle: "لماذا يثبت المؤمن حين تضيق السبل؟",
      keyword: "جبل",
      visualIcon: "mountain",
      durationInFrames: 135, // 4.5 ثانية
      theme: "light",
    },
    {
      id: "yaqub",
      tag: "قصة نبوية",
      title: "صبر يعقوب عليه السلام بلا شكوى",
      subtitle: "فقد ابنه وبقي قلبه معلقاً بالله",
      keyword: "قلبه",
      visualIcon: "heart",
      durationInFrames: 140, // ~4.67 ثانية
      theme: "light",
    },
    {
      id: "keys",
      tag: "فائدة",
      title: "ثلاثة مفاتيح تحول الصبر إلى طمأنينة",
      bullets: [
        "ذكر الله يطمئن القلب",
        "حسن الظن بحكمته ولطفه",
        "انتظار الفرج بلا استعجال",
      ],
      keyword: "مفاتيح",
      visualIcon: "key",
      durationInFrames: 150, // 5 ثوانٍ
      theme: "dark",
    },
    {
      id: "conclusion",
      tag: "خلاصة",
      title: "بعد العتمة يشرق نور السكينة",
      subtitle: "إنما يوفى الصابرون أجرهم بغير حساب",
      keyword: "نور",
      visualIcon: "sun",
      durationInFrames: 115, // ~3.83 ثانية
      theme: "light",
    },
  ],
};

export const BEATS_TOTAL_FRAMES = episodeProps.beats.reduce(
  (sum, beat) => sum + beat.durationInFrames,
  0
);

export const TOTAL_FRAMES =
  BEATS_TOTAL_FRAMES + episodeProps.outroDurationInFrames;
