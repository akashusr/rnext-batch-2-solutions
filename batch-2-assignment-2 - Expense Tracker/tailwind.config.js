import tailwindForms from "@tailwindcss/forms";
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",

  variants: {
    extend: {},
  },
  plugins: [tailwindForms],
};
