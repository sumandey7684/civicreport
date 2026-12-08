import { Button } from "@/components/ui/button";
import { Sun, Moon, Check } from "lucide-react";
import { useTheme, type Theme } from "./ThemeProvider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const themeOptions: { value: Theme; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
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
          className="h-9 w-9 text-muted-foreground hover:text-foreground"
          aria-label="Toggle theme"
        >
          <CurrentIcon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="min-w-[8.5rem] border-border bg-background p-1"
      >
        {themeOptions.map((option) => {
          const isSelected = theme === option.value;
          return (
            <DropdownMenuItem
              key={option.value}
              onClick={() => setTheme(option.value)}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-md px-2.5 py-2"
            >
              <span className="text-sm">{option.label}</span>
              {isSelected ? (
                <Check
                  className="h-3.5 w-3.5 text-primary"
                  strokeWidth={1.5}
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
