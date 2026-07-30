import { createContext, useContext, useState, useEffect } from "react";
import en from "../i18n/en.json";
import hi from "../i18n/hi.json";
import mr from "../i18n/mr.json";

const LanguageContext = createContext();

const translations = { en, hi, mr };

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => {
    return (
      localStorage.getItem("lang") ||
      localStorage.getItem("language") ||
      localStorage.getItem("appLanguage") ||
      "en"
    );
  });

  const setLang = (newLang) => {
    setLangState(newLang);
    localStorage.setItem("lang", newLang);
    localStorage.setItem("language", newLang);
    localStorage.setItem("appLanguage", newLang);
  };

  useEffect(() => {
    localStorage.setItem("lang", lang);
    localStorage.setItem("language", lang);
    localStorage.setItem("appLanguage", lang);
  }, [lang]);

  const t = (key) => {
    if (translations[lang] && translations[lang][key]) {
      return translations[lang][key];
    }
    if (translations.en && translations.en[key]) {
      return translations.en[key];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language: lang, lang, setLanguage: setLang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      lang: "en",
      setLang: () => {},
      t: (key) => key,
    };
  }
  return context;
};

export default LanguageContext;