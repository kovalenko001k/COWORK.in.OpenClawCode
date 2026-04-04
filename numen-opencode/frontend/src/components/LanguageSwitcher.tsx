'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const MAIN_LANGUAGES = [
  { code: 'uk', name: 'УКР', flag: '🇺🇦' },
  { code: 'ru', name: 'РУС', flag: '' },
  { code: 'en', name: 'ENG', flag: '' },
]

const ADDITIONAL_LANGUAGES = [
  { code: 'pl', name: 'Polski', flag: '🇵🇱' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'ar', name: 'العربية', flag: '' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
]

interface LanguageSwitcherProps {
  currentLanguage?: string
  onLanguageChange?: (langCode: string) => void
}

export default function LanguageSwitcher({
  currentLanguage = 'uk',
  onLanguageChange,
}: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleLanguageChange = (langCode: string) => {
    onLanguageChange?.(langCode)
    setIsOpen(false)
  }

  const currentLang =
    MAIN_LANGUAGES.find((lang) => lang.code === currentLanguage) ||
    ADDITIONAL_LANGUAGES.find((lang) => lang.code === currentLanguage)

  return (
    <div className="relative z-50">
      {/* Main Language Buttons */}
      <div className="flex items-center gap-2">
        {MAIN_LANGUAGES.map((lang) => (
          <button
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            className={`
              px-3 py-1.5 text-sm font-medium rounded-button transition-all duration-300
              ${
                currentLanguage === lang.code
                  ? 'bg-celestial-gold/20 text-celestial-gold border border-celestial-gold/50'
                  : 'text-star-white/70 hover:text-star-white hover:bg-white/5'
              }
            `}
          >
            {lang.flag && <span className="mr-1">{lang.flag}</span>}
            {lang.name}
          </button>
        ))}

        {/* Dropdown Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`
            p-1.5 text-star-white/70 hover:text-star-white transition-all duration-300
            ${isOpen ? 'rotate-180' : ''}
          `}
        >
          <ChevronDown size={18} />
        </button>
      </div>

      {/* Dropdown */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown Content */}
          <div className="absolute right-0 top-full mt-2 w-48 glass-card overflow-hidden">
            <div className="py-2">
              {ADDITIONAL_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  className={`
                    w-full px-4 py-2 text-left text-sm transition-all duration-200
                    flex items-center gap-2
                    ${
                      currentLanguage === lang.code
                        ? 'bg-celestial-gold/20 text-celestial-gold'
                        : 'text-star-white/70 hover:bg-white/5 hover:text-star-white'
                    }
                  `}
                >
                  {lang.flag && <span>{lang.flag}</span>}
                  {lang.name}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
