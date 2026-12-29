import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { homeAr, homeEn, menuAr, menuEn } from "../../public/locals";

const storedLang = localStorage.getItem("lang") || "en";

const resources = {
    en: {
        menu: menuEn,
        home: homeEn,
    },
    ar: {
        menu: menuAr,
        home: homeAr,
    },
} as const;

i18n.use(initReactI18next).init({
    resources,
    lng: storedLang,
    fallbackLng: "en",
    interpolation: { escapeValue: false },
});

export default i18n;
