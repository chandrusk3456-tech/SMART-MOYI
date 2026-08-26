type NumberingSystem = "Indian" | "International";

const WORDS_EN = {
  units: ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"],
  tens: ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"],
  indianScales: ["", "Thousand", "Lakh", "Crore"],
  intlScales: ["", "Thousand", "Million", "Billion"],
};

const WORDS_TA = {
  units: ["", "ஒன்று", "இரண்டு", "மூன்று", "நான்கு", "ஐந்து", "ஆறு", "ஏழு", "எட்டு", "ஒன்பது", "பத்து", "பதினொன்று", "பன்னிரண்டு", "பதின்மூன்று", "பதினான்கு", "பதினைந்து", "பதினாறு", "பதினேழு", "பதினெட்டு", "பத்தொன்பது"],
  tens: ["", "", "இருபது", "முப்பது", "நாற்பது", "ஐம்பது", "அறுபது", "எழுபது", "எண்பது", "தொண்ணூறு"],
  indianScales: ["", "ஆயிரம்", "இலட்சம்", "கோடி"],
  intlScales: ["", "ஆயிரம்", "மில்லியன்", "பில்லியன்"],
  rupees: "ரூபாய்",
  only: "மட்டும்",
};

const WORDS_HI = {
  units: ["", "एक", "दो", "तीन", "चार", "पाँच", "छह", "सात", "आठ", "नौ", "दस", "ग्यारह", "बारह", "तेरह", "चौदह", "पन्द्रह", "सोलह", "सत्रह", "अठारह", "उन्नीस"],
  tens: ["", "", "बीस", "तीस", "चालीस", "पचास", "साठ", "सत्तर", "अस्सी", "नब्बे"],
  indianScales: ["", "हज़ार", "लाख", "करोड़"],
  intlScales: ["", "हज़ार", "मिलियन", "बिलियन"],
  rupees: "रुपये",
  only: "मात्र",
};

const WORDS_TE = {
  units: ["", "ఒకటి", "రెండు", "మూడు", "నాలుగు", "ఐదు", "ఆరు", "ఏడు", "ఎనిమిది", "తొమ్మిది", "పది", "పదకొండు", "పన్నెండు", "పదమూడు", "పద్నాలుగు", "పదిహేను", "పదహారు", "పదిహేడు", "పద్దెనిమిది", "పంతొమ్మిది"],
  tens: ["", "", "ఇరవై", "ముప్పై", "నలభై", "యాభై", "అరవై", "డెబ్బై", "ఎనభై", "తొంభై"],
  indianScales: ["", "వేలు", "లక్ష", "కోటి"],
  intlScales: ["", "వేలు", "మిలియన్", "బిలియన్"],
  rupees: "రూపాయలు",
  only: "మాత్రమే",
};

const WORDS_ML = {
  units: ["", "ഒന്ന്", "രണ്ട്", "മൂന്ന്", "നാല്", "അഞ്ച്", "ആറ്", "ഏഴ്", "എട്ട്", "ഒൻപത്", "പത്ത്", "പതിനൊന്ന്", "പന്ത്രണ്ട്", "പതിമൂന്ന്", "പതിനാല്", "പതിനഞ്ച്", "പതിനാറ്", "പതിനേഴ്", "പതിനെട്ട്", "പത്തൊൻപത്"],
  tens: ["", "", "ഇരുപത്", "മുപ്പത്", "നാൽപത്", "അൻപത്", "അറുപത്", "എഴുപത്", "എൺപത്", "തൊണ്ണൂറ്"],
  indianScales: ["", "ആയിരം", "ലക്ഷം", "കോടി"],
  intlScales: ["", "ആയിരം", "മില്യൺ", "ബില്യൺ"],
  rupees: "രൂപ",
  only: "മാത്രം",
};

const WORDS_KN = {
  units: ["", "ಒಂದು", "ಎರಡು", "ಮೂರು", "ನಾಲ್ಕು", "ಐದು", "ಆರು", "ಏಳು", "ಎಂಟು", "ಒಂಬತ್ತು", "ಹತ್ತು", "ಹನ್ನೊಂದು", "ಹನ್ನೆರಡು", "ಹದಿಮೂರು", "ಹದಿನಾಲ್ಕು", "ಹದಿನೈದು", "ಹದಿನಾರು", "ಹದಿನೇಳು", "ಹದಿನೆಂಟು", "ಹತ್ತೊಂಬತ್ತು"],
  tens: ["", "", "ಇಪ್ಪತ್ತು", "ಮೂವತ್ತು", "ನಾಲ್ವತ್ತು", "ಐವತ್ತು", "ಅರವತ್ತು", "ಎಪ್ಪತ್ತು", "ಎಂಭತ್ತು", "ತೊಂಬತ್ತು"],
  indianScales: ["", "ಸಾವಿರ", "ಲಕ್ಷ", "ಕೋಟಿ"],
  intlScales: ["", "ಸಾವಿರ", "ಮಿಲಿಯನ್", "ಬಿಲಿಯನ್"],
  rupees: "ರೂಪಾಯಿಗಳು",
  only: "ಮಾತ್ರ",
};

function convertGroupEN(num: number): string {
  let str = "";
  if (num >= 100) {
    str += WORDS_EN.units[Math.floor(num / 100)] + " Hundred ";
    num %= 100;
  }
  if (num >= 20) {
    str += WORDS_EN.tens[Math.floor(num / 10)] + " ";
    num %= 10;
  }
  if (num > 0) {
    str += WORDS_EN.units[num] + " ";
  }
  return str.trim();
}

function convertEnglish(num: number, system: NumberingSystem): string {
  if (num === 0) return "";
  const parts: string[] = [];

  if (system === "Indian") {
    const crore = Math.floor(num / 10000000);
    num %= 10000000;
    const lakh = Math.floor(num / 100000);
    num %= 100000;
    const thousand = Math.floor(num / 1000);
    num %= 1000;

    if (crore > 0) {
      parts.push(convertEnglish(crore, system) + " Crore");
    }
    if (lakh > 0) {
      parts.push(convertGroupEN(lakh) + " Lakh");
    }
    if (thousand > 0) {
      parts.push(convertGroupEN(thousand) + " Thousand");
    }
    if (num > 0) {
      parts.push(convertGroupEN(num));
    }
  } else {
    const billion = Math.floor(num / 1000000000);
    num %= 1000000000;
    const million = Math.floor(num / 1000000);
    num %= 1000000;
    const thousand = Math.floor(num / 1000);
    num %= 1000;

    if (billion > 0) {
      parts.push(convertGroupEN(billion) + " Billion");
    }
    if (million > 0) {
      parts.push(convertGroupEN(million) + " Million");
    }
    if (thousand > 0) {
      parts.push(convertGroupEN(thousand) + " Thousand");
    }
    if (num > 0) {
      parts.push(convertGroupEN(num));
    }
  }

  return parts.join(" ").trim();
}

function getRupeesLabel(lang: string): string {
  switch (lang) {
    case "Tamil": return WORDS_TA.rupees;
    case "Hindi": return WORDS_HI.rupees;
    case "Telugu": return WORDS_TE.rupees;
    case "Malayalam": return WORDS_ML.rupees;
    case "Kannada": return WORDS_KN.rupees;
    default: return "Rupees";
  }
}

function getOnlyLabel(lang: string): string {
  switch (lang) {
    case "Tamil": return WORDS_TA.only;
    case "Hindi": return WORDS_HI.only;
    case "Telugu": return WORDS_TE.only;
    case "Malayalam": return WORDS_ML.only;
    case "Kannada": return WORDS_KN.only;
    default: return "Only";
  }
}

function convertLocal(
  num: number,
  lang: "Tamil" | "Hindi" | "Telugu" | "Malayalam" | "Kannada",
  system: NumberingSystem
): string {
  const dictionary = {
    Tamil: WORDS_TA,
    Hindi: WORDS_HI,
    Telugu: WORDS_TE,
    Malayalam: WORDS_ML,
    Kannada: WORDS_KN,
  }[lang];

  if (num === 0) return "";
  const parts: string[] = [];

  function convertGroupLocal(n: number): string {
    let str = "";
    if (n >= 100) {
      const hundredWord = {
        Tamil: "நூறு",
        Hindi: "सौ",
        Telugu: "వందల",
        Malayalam: "നൂറ്",
        Kannada: "ನೂರು",
      }[lang];
      str += dictionary.units[Math.floor(n / 100)] + " " + hundredWord + " ";
      n %= 100;
    }
    if (n >= 20) {
      str += dictionary.tens[Math.floor(n / 10)] + " ";
      n %= 10;
    }
    if (n > 0) {
      str += dictionary.units[n] + " ";
    }
    return str.trim();
  }

  if (system === "Indian") {
    const crore = Math.floor(num / 10000000);
    num %= 10000000;
    const lakh = Math.floor(num / 100000);
    num %= 100000;
    const thousand = Math.floor(num / 1000);
    num %= 1000;

    if (crore > 0) {
      parts.push(convertLocal(crore, lang, system) + " " + dictionary.indianScales[3]);
    }
    if (lakh > 0) {
      parts.push(convertGroupLocal(lakh) + " " + dictionary.indianScales[2]);
    }
    if (thousand > 0) {
      parts.push(convertGroupLocal(thousand) + " " + dictionary.indianScales[1]);
    }
    if (num > 0) {
      parts.push(convertGroupLocal(num));
    }
  } else {
    const billion = Math.floor(num / 1000000000);
    num %= 1000000000;
    const million = Math.floor(num / 1000000);
    num %= 1000000;
    const thousand = Math.floor(num / 1000);
    num %= 1000;

    if (billion > 0) {
      parts.push(convertGroupLocal(billion) + " " + dictionary.intlScales[3]);
    }
    if (million > 0) {
      parts.push(convertGroupLocal(million) + " " + dictionary.intlScales[2]);
    }
    if (thousand > 0) {
      parts.push(convertGroupLocal(thousand) + " " + dictionary.intlScales[1]);
    }
    if (num > 0) {
      parts.push(convertGroupLocal(num));
    }
  }

  return parts.join(" ").trim();
}

export function numToWords(
  amount: number,
  lang: "English" | "Tamil" | "Hindi" | "Telugu" | "Malayalam" | "Kannada" = "English",
  system: NumberingSystem = "Indian"
): string {
  if (amount === 0) {
    switch (lang) {
      case "Tamil": return "பூஜ்யம் ரூபாய் மட்டும்";
      case "Hindi": return "शून्य रुपये मात्र";
      case "Telugu": return "శూన్యం రూపాయలు మాత్రమే";
      case "Malayalam": return "പൂജ്യം രൂപ മാത്രം";
      case "Kannada": return "ಶೂನ್ಯ ರೂಪಾಯಿಗಳು ಮಾತ್ರ";
      default: return "Zero Rupees Only";
    }
  }

  const integerPart = Math.floor(amount);
  const fractionalPart = Math.round((amount - integerPart) * 100);

  let result = "";

  if (lang === "English") {
    result = convertEnglish(integerPart, system);
    if (fractionalPart > 0) {
      result += ` and ${convertEnglish(fractionalPart, system)} Paise`;
    }
    result += " Rupees Only";
  } else {
    result = convertLocal(integerPart, lang, system);
    const rupeeText = getRupeesLabel(lang);
    const onlyText = getOnlyLabel(lang);
    result = `${rupeeText} ${result} ${onlyText}`.trim().replace(/\s+/g, " ");
  }

  return result;
}
