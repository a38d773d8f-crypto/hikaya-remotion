import { staticFile } from "remotion";
import { HikayaProps } from "./HikayaTemplate";

export const episodeProps: HikayaProps = {
  channelName: "حكايا الإيمان",
  subtitle: "قصص إسلامية ومعلومات ملهمة",
  handle: "@hikaya-aliman",
  outroCta: "اشترك في القناة وفعّل التنبيهات لتصلك القصة القادمة",
  logoSrc: staticFile("logo.png"),
  primaryDark: "#4A2E1B",
  accentGold: "#B87333",
  lightBg: "#F6EFE4",
  darkBg: "#1C1510",
  beats: [
    {
      id: "hook",
      headline: "لماذا كانت هذه الكلمة تغيّر مسار يوم كامل؟",
      subtext: "تأمل قصير في أثر الكلمة الطيبة واليقين في القصة.",
      badgeText: "قصة وعبرة",
      variant: "light",
      durationInFrames: 110,
    },
    {
      id: "insight",
      headline: "معلومة قرآنية وتاريخية مختصرة",
      badgeText: "فائدة",
      statValue: "٣",
      statLabel: "ثوابت تمنح القلب طمأنينة في أوقات الشدة",
      points: [
        "حسن الظن بالله وتفويض الأمر إليه",
        "الصبر الجميل دون شكوى لغير الله",
        "شكر النعم الصغيرة قبل الكبيرة",
      ],
      variant: "dark",
      durationInFrames: 150,
    },
    {
      id: "takeaway",
      headline: "الخلاصة التي نخرج بها اليوم",
      subtext: "السكينة لا تأتي بوفرة كل شيء، بل بصفاء القلب مع الله.",
      badgeText: "تأمل",
      variant: "warm",
      durationInFrames: 120,
    },
  ],
};
