export type LangCode = "en" | "hi" | "te" | "kn" | "ta" | "ml";

export const LANGUAGES: { code: LangCode; label: string }[] = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "te", label: "తెలుగు" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "ta", label: "தமிழ்" },
  { code: "ml", label: "മലയാളം" },
];

export const TRANSLATIONS: Record<LangCode, Record<string, string>> = {
  en: {
    siteTitle: "Sarkari Seva Guide",
    tagline: "Clear steps, required documents, and official helplines for public services.",
  },
  hi: {
    siteTitle: "सरकारी सेवा गाइड",
    tagline: "सार्वजनिक सेवाओं के लिए स्पष्ट चरण, आवश्यक दस्तावेज़ और आधिकारिक हेल्पलाइन।",
  },
  te: {
    siteTitle: "సర్కారీ సేవ గైడ్",
    tagline: "ప్రజా సేవల కోసం స్పష్టమైన దశలు, అవసరమైన పత్రాలు మరియు అధికారిక హెల్ప్‌లైన్‌లు.",
  },
  kn: {
    siteTitle: "ಸರ್ಕಾರಿ ಸೇವಾ ಗೈಡ್",
    tagline: "ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳಿಗೆ ಸ್ಪಷ್ಟ ಹಂತಗಳು, ಅಗತ್ಯ ದಾಖಲೆಗಳು ಮತ್ತು ಅಧಿಕೃತ ಸಹಾಯವಾಣಿಗಳು.",
  },
  ta: {
    siteTitle: "சர்க்காரி சேவா வழிகாட்டி",
    tagline: "பொது சேவைகளுக்கான தெளிவான படிகள், தேவையான ஆவணங்கள் மற்றும் அதிகாரப்பூர்வ உதவி எண்கள்.",
  },
  ml: {
    siteTitle: "സർക്കാരി സേവ ഗൈഡ്",
    tagline: "പൊതുസേവനങ്ങൾക്കുള്ള വ്യക്തമായ ഘട്ടങ്ങൾ, ആവശ്യമായ രേഖകൾ, ഔദ്യോഗിക ഹെൽപ്പ്‌ലൈൻ നമ്പറുകൾ.",
  },
};
