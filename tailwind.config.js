// tailwind.config.js
import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "main-color": "#13476D",
            },
            fontFamily: {
                inter: ["'Inter'", "sans-serif"],
                almarai: ["'Almarai'", "sans-serif"],
            },
        },
    },
    plugins: [daisyui],
};
