import { forwardRef } from "react";
import { NavLink } from "react-router-dom";
import logoLight from "/assets/ERPWhite.png";
import { cn } from "@/utils/cn";
import PropTypes from "prop-types";
import { showModal } from "../models/showModel";
import Modal from "../models/Modal";
import { navbarLinks } from "../constants";
import { permissionByPath } from "../constants/permissionByPath";
import { LogOut } from "lucide-react";
import useLogout from "../hooks/auth-hooks/useLogout";
import i18n from "../i18/i18";
import { useAuthStore } from "../Store/authStore";

export const Sidebar = forwardRef(({ collapsed }, ref) => {
    const { handleLogout } = useLogout();
    const { user } = useAuthStore();
    const userPermissions = user?.permissions || [];

    // Filter navbar links by user permissions
    const filteredLinks = navbarLinks()
        .map((section) => ({
            ...section,
            links: section.links.filter((link) => {
                const required = permissionByPath[link.path] ?? ["open"]; // fallback if path not found
                return required.includes("open") || required.some((perm) => userPermissions.includes(perm));
            }),
        }))
        .filter((section) => section.links.length > 0); // remove empty sections

    return (
        <aside
            ref={ref}
            className={cn(
                "fixed z-[100] flex h-full w-[240px] flex-col overflow-x-hidden border-r border-slate-200/60 bg-[#1F2E4D] shadow-xl backdrop-blur-sm transition-all duration-300 ease-in-out dark:border-slate-700/50 dark:from-slate-900 dark:to-slate-950",
                collapsed ? "md:w-[70px] md:items-center" : "md:w-[250px]",
                collapsed ? "max-md:-left-full" : "max-md:left-0",
            )}
        >
            <Modal
                meta={{
                    Cancel: "Cancel",
                    confirm: "Okay",
                    label: "Are you sure you want to logout?",
                }}
                modal_id="logout_model"
                onConfirm={handleLogout}
            />

            {/* Header with logo */}
            <div className="flex items-center justify-center gap-x-3 border-b p-6 text-slate-500 dark:border-slate-700/50 dark:bg-slate-900/50 dark:text-slate-400">
                <img
                    src={logoLight}
                    alt="Logo"
                    className="h-10 w-14 transition-all duration-300 hover:scale-105"
                />
            </div>

            {/* Navigation content */}
            <div className="custom-scrollbar flex w-full flex-col gap-y-6 overflow-y-auto overflow-x-hidden p-4">
                {filteredLinks.map((navbarLink) => (
                    <nav
                        key={navbarLink.title}
                        className={cn("sidebar-group", collapsed && "md:items-center")}
                    >
                        <p
                            className={cn(
                                "mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-white dark:text-slate-400",
                                collapsed && "md:w-[45px] md:px-0 md:text-center",
                            )}
                        >
                            {navbarLink.title}
                        </p>
                        <div className="space-y-1">
                            {navbarLink.links.map((link) => (
                                <NavLink
                                    key={link.label}
                                    to={link.path}
                                    className={({ isActive }) =>
                                        cn(
                                            "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-200",
                                            "hover:bg-white/40 hover:shadow-sm dark:hover:bg-slate-800/60",
                                            "text-white hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100",
                                            isActive &&
                                                "border-l-4 border-white bg-white/10 text-white shadow-sm dark:bg-[#13476D]/20 dark:text-[#13476D]",
                                            collapsed && "md:w-[45px] md:justify-center md:px-0",
                                        )
                                    }
                                >
                                    <link.icon
                                        size={20}
                                        className="flex-shrink-0 transition-all duration-200 group-hover:scale-110"
                                    />
                                    {!collapsed && <p className="whitespace-nowrap text-sm font-medium">{link.label}</p>}
                                    {/* Hover tooltip for collapsed state */}
                                    {collapsed && (
                                        <div className="pointer-events-none absolute left-16 z-50 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 dark:bg-slate-800">
                                            {link.label}
                                        </div>
                                    )}
                                </NavLink>
                            ))}
                        </div>
                    </nav>
                ))}

                {/* Logout section */}
                <nav
                    className={cn(
                        "sidebar-group mt-auto border-t border-slate-200/60 pt-4 dark:border-slate-700/50",
                        collapsed && "cursor-pointer md:items-center",
                    )}
                >
                    <p
                        className={cn(
                            "mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-white dark:text-slate-400",
                            collapsed && "md:w-[45px] md:px-0 md:text-center",
                        )}
                    >
                        {i18n.t("menu:logout")}
                    </p>
                    <button
                        onClick={() => showModal("logout_model")}
                        className={cn(
                            "group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-200",
                            "hover:bg-red-50 hover:shadow-sm dark:hover:bg-red-900/20",
                            "text-white hover:text-red-700 dark:text-slate-300 dark:hover:text-red-300",
                            collapsed && "cursor-pointer md:w-[45px] md:justify-center md:px-0",
                        )}
                    >
                        <LogOut
                            size={20}
                            className="flex-shrink-0 cursor-pointer transition-all duration-200 group-hover:scale-110"
                        />
                        {!collapsed && <p className="cursor-pointer whitespace-nowrap text-sm font-medium">{i18n.t("menu:logout")}</p>}
                        {/* Hover tooltip for collapsed state */}
                        {collapsed && (
                            <div className="pointer-events-none absolute left-16 z-50 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 dark:bg-slate-800">
                                {i18n.t("menu:logout")}
                            </div>
                        )}
                    </button>
                </nav>
            </div>

            {/* Custom scrollbar styles */}
            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(19, 71, 109, 0.3);
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(19, 71, 109, 0.5);
                }
            `}</style>
        </aside>
    );
});

Sidebar.displayName = "Sidebar";

Sidebar.propTypes = {
    collapsed: PropTypes.bool,
};
