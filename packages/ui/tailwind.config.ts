import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: ["./src/**/*.{ts,tsx}", "./.storybook/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--af-border))",
        background: "hsl(var(--af-background))",
        foreground: "hsl(var(--af-foreground))",
        muted: "hsl(var(--af-muted))",
        card: "hsl(var(--af-card))",
        primary: "hsl(var(--af-primary))",
        danger: "hsl(var(--af-danger))",
        success: "hsl(var(--af-success))",
        warning: "hsl(var(--af-warning))",
        info: "hsl(var(--af-info))"
      },
      borderRadius: {
        lg: "var(--af-radius-lg)",
        md: "var(--af-radius-md)",
        sm: "var(--af-radius-sm)"
      }
    }
  },
  plugins: []
};

export default config;
