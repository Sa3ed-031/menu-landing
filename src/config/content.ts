import type { SiteContent } from "@/types/content";

const whatsapp = "https://wa.me/963947987511";
const demoUrl = "https://sa3ed-031.github.io/narenj-menu/";

export const content: SiteContent = {
  meta: {
    name: "منيو إلكتروني",
    title: "منيو إلكتروني لمطعمك | Sa3ed Lab",
    description:
      "منيو إلكتروني بـ QR لمطعمك أو الكافيه تبعك. بدون طباعة، وبتعدّل الأسعار بأي وقت.",
    url: "https://sa3ed-031.github.io/menu-landing",
    lang: "ar",
    dir: "rtl",
  },

  header: {
    logo: "Sa3ed Lab",
    links: [
      { label: "كيف بيشتغل", href: "#how" },
      { label: "جرّبه", href: "#demo" },
      { label: "الميزات", href: "#features" },
      { label: "أسئلة", href: "#faq" },
    ],
    cta: { label: "تواصل معي", href: whatsapp },
  },

  order: ["hero", "problem", "steps", "demo", "features", "faq", "cta"],

  hero: {
    enabled: true,
    badge: "بدون طباعة · بدون تطبيق",
    title: "منيو مطعمك… صار على موبايل زبونك",
    subtitle:
      "الزبون بيمسح الـ QR على الطاولة، وبيشوف أصنافك بصورها وأسعارها. وإذا تغيّرت الأسعار، بتتعدّل فوراً بدون ما تطبع من جديد.",
    primaryCta: { label: "اطلب منيو لمطعمك", href: whatsapp },
    secondaryCta: { label: "جرّب المنيو", href: "#demo" },
  },

  problem: {
    enabled: true,
    title: "المنيو الورقي عم يكلّفك أكتر مما بتتوقع",
    items: [
      {
        icon: "🖨️",
        title: "الأسعار تغيّرت؟",
        text: "كل تعديل يعني طباعة جديدة، أو شطب بالقلم قدام الزبون.",
      },
      {
        icon: "📄",
        title: "منيو ممزّق وبدون صور",
        text: "الورق بيهترى بسرعة، والزبون ما بيعرف شكل الصنف قبل ما يطلبه.",
      },
      {
        icon: "🙋",
        title: "أسئلة ما بتخلص",
        text: "شو في؟ قديش سعره؟ في منه حجم كبير؟ ووقت الموظف كله رايح بالشرح.",
      },
    ],
  },

  steps: {
    enabled: true,
    title: "كيف بيشتغل؟",
    steps: [
      {
        title: "منجهّز المنيو",
        text: "بأصنافك وصورك وأسعارك، وبشعار مطعمك وألوانه.",
      },
      {
        title: "بتحط الـ QR على الطاولات",
        text: "منجهّزلك الكود جاهز للطباعة مرة وحدة بس.",
      },
      {
        title: "الزبون بيمسح وبيتصفّح",
        text: "من كاميرا موبايله مباشرة، بدون تنزيل أي تطبيق.",
      },
    ],
  },

  features: {
    enabled: true,
    title: "كل شي بيحتاجه المنيو",
    subtitle: "مصمم ليكون سريع وسهل، حتى على النت الضعيف.",
    items: [
      {
        icon: "✏️",
        title: "تعديل بأي وقت",
        text: "غيّر الأسعار والأصناف، وبتبيّن فوراً.",
      },
      {
        icon: "📸",
        title: "صور لكل صنف",
        text: "الصورة بتبيع أكتر من أي وصف.",
      },
      {
        icon: "🗂️",
        title: "تصنيفات واضحة",
        text: "مشروبات، وجبات، حلويات… الزبون بيلاقي اللي بدو ياه بسرعة.",
      },
      { icon: "🎨", title: "بهوية مطعمك", text: "شعارك وألوانك، مو قالب عام." },
      { icon: "⚡", title: "سريع وخفيف", text: "بيفتح بثواني حتى على 3G." },
      {
        icon: "📱",
        title: "على أي موبايل",
        text: "آيفون أو أندرويد، قديم أو جديد.",
      },
    ],
  },

  demo: {
    enabled: true,
    title: "جرّبه بنفسك",
    subtitle:
      "هاد منيو «نارنج»، كافيه تجريبي. تصفّح الأصناف، وضيف للسلة، وجرّب الطلب متل زبونك بالضبط.",
    url: demoUrl,
    qrLabel: "امسح الكود بكاميرا موبايلك",
    cta: { label: "افتح المنيو", href: demoUrl },
  },

  faq: {
    enabled: true,
    title: "أسئلة متكررة",
    items: [
      {
        question: "لازم الزبون ينزّل تطبيق؟",
        answer: "لا، بيمسح الـ QR بكاميرا موبايله وبيفتح المنيو مباشرة.",
      },
      {
        question: "كيف بغيّر الأسعار؟",
        answer: "بتبعتلي التعديلات وبتتحدّث خلال وقت قصير.",
      },
      {
        question: "قديش بياخد وقت لحتى يجهز؟",
        answer: "حسب عدد الأصناف، بس غالباً خلال أيام قليلة.",
      },
    ],
  },

  cta: {
    enabled: true,
    title: "جاهز تودّع المنيو الورقي؟",
    text: "راسلني وخبّرني عن مطعمك، ومنحكي عن منيو بيناسبك.",
    cta: { label: "راسلني على واتساب", href: whatsapp },
  },

  footer: {
    text: "منيو إلكتروني لمطاعم وكافيهات سوريا",
    credit: "Built by Sa3ed",
  },
};
