import {
    Home,
    Users2,
    FolderKanban,
    BookmarkCheck,
    CalendarClock,
    Tickets,
    Settings,
    FileArchive,
    Building2,
    UserMinus,
    FileCheck2,
    UserPlus,
    Handshake,
    HandHelping,
    ShieldCheck,
    ScrollText,
    CalendarDays,
    CalendarCheck,
    Video,
    MailOpen,
    Network,
    LayoutDashboard,
    Timer,
    UserCog,
    Briefcase,
    ListTodo,
} from "lucide-react";

import ProfileImage from "@/assets/profile-image.jpg";
import ProductImage from "@/assets/product-image.jpg";
import i18n from "../i18/i18.ts";

export const navbarLinks = () => [
    {
        title: i18n.t("menu:main"),
        links: [
            {
                label: i18n.t("menu:overview"),
                icon: LayoutDashboard,
                path: "/",
            },
        ],
    },
    {
        title: i18n.t("menu:hr"),
        links: [
            {
                label: i18n.t("menu:departments"),
                icon: Building2,
                path: "/all-departments",
            },
            {
                label: i18n.t("menu:employees"),
                icon: Users2,
                path: "/all-employees",
            },
            {
                label: i18n.t("menu:absence"),
                icon: UserMinus,
                path: "/absence",
            },
            {
                label: i18n.t("menu:permission"),
                icon: FileCheck2,
                path: "/asking-permission",
            },
            {
                label: i18n.t("menu:Request_Permission"),
                icon: HandHelping,
                path: "/request-permission",
            },
            {
                label: i18n.t("menu:Request_Absence"),
                icon: HandHelping,
                path: "/request-absence",
            },
            {
                label: i18n.t("menu:branches"),
                icon: Network,
                path: "/all-branches",
            },
            {
                label: i18n.t("menu:shifts"),
                icon: Timer,
                path: "/all-shifts",
            },
            {
                label: i18n.t("menu:positions"),
                icon: Briefcase,
                path: "/all-positions",
            },
        ],
    },
    {
        title: i18n.t("menu:sales"),
        links: [
            {
                label: i18n.t("menu:leads"),
                icon: UserPlus,
                path: "/leads",
            },
            {
                label: i18n.t("menu:invoices"),
                icon: ScrollText,
                path: "/invoices",
            },
        ],
    },
    {
        title: i18n.t("menu:work"),
        links: [
            {
                label: i18n.t("menu:clients"),
                icon: Handshake,
                path: "/client",
            },
            {
                label: i18n.t("menu:projects"),
                icon: FolderKanban,
                path: "/projects",
            },
            {
                label: i18n.t("menu:tasks"),
                icon: BookmarkCheck,
                path: "/task",
            },
            {
                label: i18n.t("menu:toDoList"),
                icon: ListTodo,
                path: "/todo",
            },
        ],
    },
    {
        title: i18n.t("menu:events"),
        links: [
            {
                label: i18n.t("menu:events"),
                icon: CalendarClock,
                path: "/events",
            },
        ],
    },
    {
        title: i18n.t("menu:tickets"),
        links: [
            {
                label: i18n.t("menu:tickets"),
                icon: Tickets,
                path: "/tickets",
            },
        ],
    },
    {
        title: i18n.t("menu:reports"),
        links: [
            {
                label: i18n.t("menu:W_reports"),
                icon: CalendarDays,
                path: "/reports/weekly-reports",
            },
            {
                label: i18n.t("menu:M_reports"),
                icon: CalendarCheck,
                path: "/reports/monthly-reports",
            },
        ],
    },
    {
        title: i18n.t("menu:Meetings"),
        links: [
            {
                label: i18n.t("menu:Meetings"),
                icon: Video,
                path: "/meetings",
            },
        ],
    },
    {
        title: i18n.t("menu:setting"),
        links: [
            {
                label: i18n.t("menu:sysRoles"),
                icon: ShieldCheck,
                path: "/sysRoles",
            },
            {
                label: i18n.t("menu:Manage_Permissions"),
                icon: ShieldCheck,
                path: "/roles_permissions",
            },
            {
                label: i18n.t("menu:email"),
                icon: MailOpen,
                path: "mailto:",
                isExternal: true,
            },
            {
                label: i18n.t("menu:profile"),
                icon: UserCog,
                path: "/profile",
                isExternal: true,
            },
        ],
    },
    {
        title: i18n.t("menu:archive"),
        links: [
            {
                label: i18n.t("menu:archive"),
                icon: FileArchive,
                path: "/archive",
            },
        ],
    },
];
