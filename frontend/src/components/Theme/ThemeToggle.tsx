import { Button } from "@/components/ui/button";
import { Sun, Moon, Check } from "lucide-react";
import { useTheme, type Theme } from "./ThemeProvider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const themeOptions: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const CurrentIcon = theme === "dark" ? Moon : Sun;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-foreground/[0.06] hover:text-foreground active:scale-[0.95] motion-reduce:transition-none motion-reduce:active:scale-100"
          aria-label="Toggle theme"
          title={theme === "dark" ? "Theme: Dark" : "Theme: Light"}
        >
          <CurrentIcon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="min-w-[8.5rem] rounded-xl border border-black/[0.08] bg-white/90 p-1 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md dark:border-white/[0.11] dark:bg-[#0a0a0a]/90 dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)]"
      >
        {themeOptions.map((option) => {
          const isSelected = theme === option.value;
          const OptionIcon = option.icon;
          return (
            <DropdownMenuItem
              key={option.value}
              onClick={() => setTheme(option.value)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-sm transition-colors duration-150 focus:bg-foreground/[0.06] focus:text-foreground motion-reduce:transition-none",
                isSelected
                  ? "bg-foreground/[0.045] font-medium text-foreground"
                  : "text-muted-foreground"
              )}
            >
              <span className="flex items-center gap-2">
                <OptionIcon
                  className="h-3.5 w-3.5 text-muted-foreground"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{option.label}</span>
              </span>
              {isSelected ? (
                <Check
                  className="h-3.5 w-3.5 text-primary"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              ) : (
                <span className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
