import { staticFile } from "remotion";

export type StoryBgTone = "cream" | "dark" | "orange";
export type StoryVisualKind =
  | "none"
  | "sun"
  | "rain_cloud"
  | "hourglass"
  | "candle"
  | "verse_frame"
  | "water_drops"
  | "strikethrough_loss";

export interface StorySegment {
  id: string;
  bg: StoryBgTone;
  visual: StoryVisualKind;
  lines: {
    text: string;
    highlight?: boolean;
    muted?: boolean;
    strike?: boolean;
    size?: "lg" | "md" | "sm";
    startOffsetFrames: number;
  }[];
  durationInFrames: number;
}

export interface HikayaAyyubProps {
  channelName: string;
  subtitle: string;
  handle: string;
  logoSrc: string;
  /** غيّر اسم الخط هنا لتبديل الخط في كامل الفيديو (مثال: "Cairo" | "Tajawal" | "IBM Plex Sans Arabic" | "Almarai") */
  fontFamilyName: "Cairo" | "Tajawal" | "IBM Plex Sans Arabic" | "Almarai";
  palette: {
    creamBg: string;
    darkBg: string;
    orangeBg: string;
    primaryText: string;
    lightText: string;
    accentOrange: string;
    mutedText: string;
  };
  segments: StorySegment[];
}

export const FPS = 30;
// 52.6 ثانية × 30 فريم = 1578 فريم
export const TOTAL_FRAMES = 1578;

export const episodeProps: HikayaAyyubProps = {
  channelName: "حكايا الإيمان",
  subtitle: "قصص إسلامية",
  handle: "@Hikaya-aliman",
  logoSrc: staticFile("logo.png"),
  fontFamilyName: "Cairo",
  palette: {
    creamBg: "#F4EFE2",
    darkBg: "#141414",
    orangeBg: "#F04E18",
    primaryText: "#1A1614",
    lightText: "#FAF6EE",
    accentOrange: "#F04E18",
    mutedText: "#7C746B",
  },
  segments: [
    {
      id: "intro_ayyub",
      bg: "cream",
      visual: "none",
      durationInFrames: 125, // ~4.2s
      lines: [
        { text: "أيّوبُ", highlight: true, size: "lg", startOffsetFrames: 4 },
        { text: "عليه السلام.", size: "md", startOffsetFrames: 38 },
      ],
    },
    {
      id: "blessing",
      bg: "dark",
      visual: "sun",
      durationInFrames: 120, // 4.0s
      lines: [
        { text: "كان عبداً صالحاً،", size: "md", startOffsetFrames: 6 },
        {
          text: "في نعمةٍ وعافية.",
          highlight: true,
          size: "md",
          startOffsetFrames: 45,
        },
      ],
    },
    {
      id: "trial_begins",
      bg: "orange",
      visual: "rain_cloud",
      durationInFrames: 245, // ~8.2s
      lines: [
        { text: "ثمّ جاء الابتلاء:", size: "md", startOffsetFrames: 6 },
        { text: "ذهب المال،", size: "md", startOffsetFrames: 55 },
        { text: "وغاب الأهل،", size: "md", startOffsetFrames: 105 },
        { text: "واشتدّ عليه المرض،", size: "md", startOffsetFrames: 155 },
        { text: "وطال الأمد...", size: "md", startOffsetFrames: 200 },
      ],
    },
    {
      id: "patience_hope",
      bg: "cream",
      visual: "hourglass",
      durationInFrames: 145, // ~4.8s
      lines: [
        {
          text: "لكنّه صبر.",
          highlight: true,
          size: "lg",
          startOffsetFrames: 6,
        },
        {
          text: "ضاق الحال،",
          muted: true,
          size: "md",
          startOffsetFrames: 50,
        },
        { text: "وطال الليل،", size: "md", startOffsetFrames: 95 },
      ],
    },
    {
      id: "steadfast_candle",
      bg: "dark",
      visual: "candle",
      durationInFrames: 185, // ~6.2s
      lines: [
        {
          text: "وبقي الرجاء.",
          highlight: true,
          size: "md",
          startOffsetFrames: 6,
        },
        { text: "لم يشكُ إلى أحد،", size: "md", startOffsetFrames: 55 },
        { text: "ولم يسخط،", size: "md", startOffsetFrames: 105 },
        {
          text: "فقط تمسّك.",
          highlight: true,
          size: "md",
          startOffsetFrames: 145,
        },
      ],
    },
    {
      id: "dua_verse",
      bg: "cream",
      visual: "verse_frame",
      durationInFrames: 245, // ~8.2s
      lines: [
        {
          text: "«وأيّوب إذ نادى ربّه",
          size: "md",
          startOffsetFrames: 6,
        },
        {
          text: "أنّي مسّني الضّرّ",
          muted: true,
          size: "md",
          startOffsetFrames: 55,
        },
        {
          text: "وأنت أرحم الرّاحمين،",
          size: "md",
          startOffsetFrames: 105,
        },
        {
          text: "فاستجبنا له فكشفنا",
          highlight: true,
          size: "sm",
          startOffsetFrames: 155,
        },
        {
          text: "ما به من ضرّ.»",
          highlight: true,
          size: "sm",
          startOffsetFrames: 195,
        },
      ],
    },
    {
      id: "relief_water",
      bg: "dark",
      visual: "water_drops",
      durationInFrames: 120, // 4.0s
      lines: [
        {
          text: "«اركُض برجلك،",
          size: "md",
          startOffsetFrames: 8,
        },
        {
          text: "هذا مُغتسل»",
          size: "md",
          startOffsetFrames: 50,
        },
      ],
    },
    {
      id: "loss_kept_patience",
      bg: "cream",
      visual: "strikethrough_loss",
      durationInFrames: 145, // ~4.8s
      lines: [
        {
          text: "فَقَدَ المال،",
          strike: true,
          size: "md",
          startOffsetFrames: 6,
        },
        {
          text: "والأهل،",
          strike: true,
          size: "md",
          startOffsetFrames: 35,
        },
        {
          text: "والعافية...",
          strike: true,
          size: "md",
          startOffsetFrames: 65,
        },
        {
          text: "وبقي الصبر",
          size: "lg",
          startOffsetFrames: 100,
        },
      ],
    },
    {
      id: "awwab_verse_and_outro",
      bg: "dark",
      visual: "verse_frame",
      durationInFrames: 244, // ~8.1s (يصل المجموع إلى 1578 فريم)
      lines: [
        {
          text: "«إنّا وجدناه صابراً،",
          size: "md",
          startOffsetFrames: 8,
        },
        {
          text: "نِعمَ العبدُ،",
          size: "md",
          startOffsetFrames: 60,
        },
        {
          text: "إنّه أوّاب.»",
          highlight: true,
          size: "md",
          startOffsetFrames: 110,
        },
        {
          text: "صبرٌ جميل",
          highlight: true,
          size: "lg",
          startOffsetFrames: 165,
        },
      ],
    },
  ],
};
