import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          deep:  "#0F1115",
          base:  "#12141A",
          raised:"#161A22",
          panel: "#1B1F29",
          light: "#202532",
        },
        accent: {
          DEFAULT: "#8B7FFF",
          soft:    "#A594FD",
        },
        ink: {
          primary:   "#F5F7FA",
          secondary: "#9CA3AF",
          muted:     "#6B7280",
        },
        space: {
          personal:     "#9B8AFB",
          professional: "#5D7FA3",
          social:       "#6FA7A1",
          creative:     "#C9A46A",
          private:      "#6E5A76",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["'Clash Display'", "'General Sans'", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      borderColor: {
        subtle: "rgba(255,255,255,0.06)",
        hover:  "rgba(255,255,255,0.10)",
      },
      animation: {
        pulse_slow: "pulse 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
