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
import { staticFile } from "remotion";
import type { HikayaProps } from "./HikayaTemplate";

/**
 * حلقة: «الصبر الذي يثمر طمأنينة»
 * المدة الكلية = 630 فريم عند 30fps = 21 ثانية
 *   المشاهد: 90 + 105 + 95 + 140 + 95 = 525 فريم
 *   الخاتمة الثابتة في القالب (Outro): 105 فريم
 *   المجموع: 525 + 105 = 630 فريم
 */
export const episodeProps: HikayaProps = {
  channelName: "حكايا الإيمان",
  subtitle: "قصص إسلامية ومعلومات ملهمة",
  // عزل المعرّف باتجاه LTR: \u2066 = LRI (بداية العزل)، \u2069 = PDI (نهاية العزل)
  handle: "\u2066@hikaya-aliman\u2069",
  outroCta: "اشترك في القناة وفعّل التنبيهات لتصلك القصة القادمة",
  logoSrc: staticFile("logo.png"),
  primaryDark: "#4A2E1B",
  accentGold: "#B87333",
  lightBg: "#F6EFE4",
  darkBg: "#1C1510",
  beats: [
    {
      id: "hook",
      headline: "لماذا يشتدّ الألم أحياناً ثم يعقبه سلام عجيب؟",
      subtext: "قصة صبرٍ انتهت بطمأنينة لم يتوقعها صاحبها.",
      badgeText: "قصة وعبرة",
      variant: "light",
      durationInFrames: 90,
    },
    {
      id: "story-yaqub",
      headline: "يعقوب عليه السلام وصبرٌ بلا شكوى",
      subtext:
        "فُقد ابنه يوسف ثم أخوه، ومع ذلك قال: ﴿فَصَبْرٌ جَمِيلٌ﴾ وبقي قلبه معلّقاً بالله.",
      badgeText: "قصة نبوية",
      variant: "warm",
      durationInFrames: 105,
    },
    {
      id: "story-complaint",
      headline: "الصبر الجميل ليس صمتاً بل ثقة",
      subtext: "﴿إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ﴾ بوحٌ صادق دون اعتراض.",
      badgeText: "آية وتأمل",
      variant: "light",
      durationInFrames: 95,
    },
    {
      id: "insight",
      headline: "ثلاثة مفاتيح تحوّل الصبر إلى طمأنينة",
      badgeText: "فائدة",
      statValue: "٣",
      statLabel: "مفاتيح تفتح باب السكينة",
      points: [
        "ذكر الله يطمئن القلب",
        "حسن الظن بحكمته ولطفه",
        "انتظار الفرج بلا استعجال",
      ],
      variant: "dark",
      durationInFrames: 140,
    },
    {
      id: "takeaway",
      headline: "الصبر يثمر سكينةً لا تُشترى",
      subtext: "﴿إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُمْ بِغَيْرِ حِسَابٍ﴾",
      badgeText: "خلاصة",
      variant: "warm",
      durationInFrames: 95,
    },
  ],
};

export default episodeProps;
