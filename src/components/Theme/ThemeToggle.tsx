import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sun, Moon, Check } from "lucide-react";
import { useTheme, type Theme } from "./ThemeProvider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const themeOptions: {
  value: Theme;
  label: string;
  icon: typeof Sun;
  description: string;
}[] = [
  {
    value: "light",
    label: "Light",
    icon: Sun,
    description: "Light theme",
  },
  {
    value: "dark",
    label: "Dark",
    icon: Moon,
    description: "Dark theme",
  },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const currentTheme = themeOptions.find((option) => option.value === theme);
  const CurrentIcon = currentTheme?.icon || Sun;

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="relative h-9 w-9 rounded-lg border border-border/50 bg-background hover:bg-muted hover:border-border"
          aria-label="Toggle theme"
        >
          <CurrentIcon className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="min-w-[200px] border border-border bg-background p-2 shadow-md"
      >
        <div className="mb-1 px-2 py-1.5 text-sm font-medium text-muted-foreground">
          Choose theme
        </div>
        {themeOptions.map((option) => {
          const Icon = option.icon;
          const isSelected = theme === option.value;

          return (
            <DropdownMenuItem
              key={option.value}
              onClick={() => setTheme(option.value)}
              className="relative flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 hover:bg-muted"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-muted">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>

              <div className="flex-1">
                <div className="text-sm font-medium">{option.label}</div>
                <div className="text-xs text-muted-foreground">
                  {option.description}
                </div>
              </div>

              {isSelected ? (
                <Check className="h-4 w-4 text-primary" aria-hidden="true" />
              ) : null}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
