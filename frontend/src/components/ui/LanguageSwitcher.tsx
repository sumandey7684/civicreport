import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Check } from 'lucide-react';
import { NavLanguageIcon } from '@/components/Layout/NavbarIcons';
import { cn } from '@/lib/utils';

const languages = [
  { code: 'en', name: 'English', short: 'EN' },
  { code: 'hi', name: 'हिंदी', short: 'HI' },
] as const;

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const currentLanguage =
    languages.find((lang) => i18n.language?.startsWith(lang.code)) || languages[0];

  const handleLanguageChange = (languageCode: string) => {
    i18n.changeLanguage(languageCode);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="h-8 gap-1.5 rounded-full px-2.5 text-foreground/75 transition-[color,background-color,transform] duration-150 hover:bg-foreground/[0.06] hover:text-foreground active:scale-[0.96] motion-reduce:transition-none motion-reduce:active:scale-100"
          aria-label={`Language: ${currentLanguage.name}`}
          title={`Language: ${currentLanguage.name}`}
        >
          <NavLanguageIcon className="h-4 w-4 shrink-0" />
          <span className="text-[11px] font-medium leading-none tracking-wide tabular-nums">
            {currentLanguage.short}
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="min-w-[9.5rem] rounded-xl border border-black/[0.08] bg-white/90 p-1 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md dark:border-white/[0.11] dark:bg-[#0a0a0a]/90 dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)]"
      >
        {languages.map((language) => {
          const isSelected = currentLanguage.code === language.code;
          return (
            <DropdownMenuItem
              key={language.code}
              onClick={() => handleLanguageChange(language.code)}
              className={cn(
                'flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-sm transition-colors duration-150 focus:bg-foreground/[0.06] focus:text-foreground motion-reduce:transition-none',
                isSelected
                  ? 'bg-foreground/[0.045] font-medium text-foreground'
                  : 'text-muted-foreground'
              )}
            >
              <span className="flex items-center gap-2">
                <span className="w-5 text-[11px] font-medium text-muted-foreground tabular-nums">
                  {language.short}
                </span>
                <span>{language.name}</span>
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
};

export default LanguageSwitcher;
