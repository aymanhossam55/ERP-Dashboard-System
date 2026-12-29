import { useTheme } from "@/hooks/use-theme";
import { Bell, ChevronsLeft, Moon, Sun } from "lucide-react";
import profileImg from "../../public/assets/user.webp";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "../Store/authStore";
import { useNavigate } from "react-router-dom";

export const Header = ({ collapsed, setCollapsed }) => {
    const { theme, setTheme } = useTheme();
    const { user } = useAuthStore();
    const { i18n } = useTranslation();
    const permissions = useAuthStore((state) => state.user?.permissions);
    const EmployeeID = useAuthStore((state) => state.user?.id);
    const navigate = useNavigate();

    const [currentLang, setCurrentLang] = useState(() => localStorage.getItem("lang") || "en");

    useEffect(() => {
        document.documentElement.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
    }, [currentLang]);

    const handleLanguageToggle = () => {
        const newLang = currentLang === "en" ? "ar" : "en";
        setCurrentLang(newLang);
        localStorage.setItem("lang", newLang);
        i18n.changeLanguage(newLang);
        document.documentElement.setAttribute("dir", newLang === "ar" ? "rtl" : "ltr");
    };

    const chevronClasses =
        `h-5 w-5 transition-transform duration-200 ` + (i18n.language == "ar" ? (collapsed ? "" : "rotate-180") : collapsed ? "rotate-180" : "");

    return (
        <header className="relative z-10 flex h-[70px] items-center justify-between border-b border-slate-200/60 bg-[#F8FAFC] px-6 backdrop-blur-md transition-all duration-300 dark:border-slate-700/50 dark:bg-slate-900/90">
            <div className="flex items-center gap-x-4">
                <button
                    type="button"
                    className="group flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition-all duration-200 hover:bg-slate-200 hover:text-slate-800 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-200"
                    onClick={() => setCollapsed(!collapsed)}
                    aria-label="Toggle Sidebar"
                >
                    <ChevronsLeft className={chevronClasses} />
                </button>

                <div className="hidden items-center gap-x-2 md:flex">
                    <div className="h-8 w-1 rounded-full bg-gradient-to-b from-[#13476D] to-[#0f3a57]"></div>
                    <h1 className="bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-lg font-bold text-transparent dark:from-slate-100 dark:to-slate-300">
                        ID #{EmployeeID}
                    </h1>
                </div>
            </div>

            <div className="flex items-center gap-x-3">
                <button
                    type="button"
                    onClick={handleLanguageToggle}
                    className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-[#13476D] to-[#0f3a57] px-4 py-2 font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:from-[#0f3a57] hover:to-[#0c2d44] hover:shadow-xl active:translate-y-0"
                >
                    <span className="relative z-10">{currentLang === "en" ? "AR" : "EN"}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"></div>
                </button>

                <button
                    type="button"
                    className="group flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition-all duration-200 hover:bg-amber-100 hover:text-amber-600 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-amber-900/30 dark:hover:text-amber-400"
                    onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                    aria-label="Toggle Theme"
                >
                    <Sun
                        size={20}
                        className="transition-all duration-200 group-hover:scale-110 dark:hidden"
                    />
                    <Moon
                        size={20}
                        className="hidden transition-all duration-200 group-hover:scale-110 dark:block"
                    />
                </button>

                {/* <button
                    type="button"
                    className="group relative flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition-all duration-200 hover:bg-red-100 hover:text-red-600 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-red-900/30 dark:hover:text-red-400"
                    aria-label="Notifications"
                >
                    <Bell
                        size={20}
                        className="transition-all duration-200 group-hover:scale-110"
                    />
                    <div className="absolute -right-1 -top-1 h-3 w-3 animate-pulse rounded-full bg-red-500 shadow-lg"></div>
                </button> */}

                <div className="flex items-center gap-x-3 rounded-2xl bg-slate-50 px-4 py-2 shadow-sm transition-all duration-200 hover:shadow-md dark:bg-slate-800/50">
                    <button
                        type="button"
                        className="group relative overflow-hidden rounded-full ring-2 ring-slate-200 transition-all duration-200 hover:ring-[#13476D] dark:ring-slate-600 dark:hover:ring-[#13476D]"
                        aria-label="User Profile"
                        onClick={() => navigate("/profile")}
                    >
                        <img
                            loading="lazy"
                            src={user.imag || profileImg}
                            alt={`${user.name || "Profile"}'s image`}
                            className="h-9 w-9 rounded-full object-cover transition-all duration-200 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#13476D]/20 to-[#0f3a57]/20 opacity-0 transition-opacity duration-200 group-hover:opacity-100"></div>
                    </button>

                    <div className="flex flex-col">
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{user.name}</p>

                        {user.role ? (
                            <span
                                title={user.role}
                                className="inline-flex items-center rounded-lg bg-gradient-to-r from-[#13476D] to-[#0f3a57] px-2 py-1 text-xs font-bold uppercase text-white shadow-sm"
                            >
                                {user.role.length > 11 ? `${user.role.slice(0, 6)}...` : user.role}
                            </span>
                        ) : (
                            <span className="inline-flex items-center rounded-lg bg-gradient-to-r from-slate-500 to-slate-600 px-2 py-1 text-xs font-bold uppercase text-white shadow-sm">
                                N/A
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

Header.propTypes = {
    collapsed: PropTypes.bool.isRequired,
    setCollapsed: PropTypes.func.isRequired,
};
