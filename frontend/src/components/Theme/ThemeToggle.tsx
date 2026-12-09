import { Button } from "@/components/ui/button";
import { NavMoonIcon, NavSunIcon } from "@/components/Layout/NavbarIcons";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";
  const CurrentIcon = isDark ? NavMoonIcon : NavSunIcon;
  const label = isDark ? "Switch to Light mode" : "Switch to Dark mode";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="h-8 w-8 rounded-full text-foreground/75 transition-[color,background-color,transform] duration-150 hover:bg-foreground/[0.06] hover:text-foreground active:scale-[0.95] motion-reduce:transition-none motion-reduce:active:scale-100"
      aria-label={label}
      title={label}
    >
      <CurrentIcon className="h-4 w-4" />
      <span className="sr-only">{label}</span>
    </Button>
  );
}
