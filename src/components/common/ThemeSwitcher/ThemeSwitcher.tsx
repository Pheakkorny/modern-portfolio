import React, { useState } from 'react';
import { useTheme, Theme } from '../../../context/themeContext/ThemeContext';
import './ThemeSwitcher.css';

interface ThemeOption {
  name: Theme;
  label: string;
  icon: string;
  color: string;
}

const themeOptions: ThemeOption[] = [
  { name: 'light', label: 'Light', icon: '☀️', color: '#6366f1' },
  { name: 'dark', label: 'Dark', icon: '🌙', color: '#818cf8' },
  { name: 'blue', label: 'Ocean', icon: '🌊', color: '#0ea5e9' },
  { name: 'green', label: 'Forest', icon: '🌲', color: '#10b981' },
  { name: 'purple', label: 'Galaxy', icon: '🌌', color: '#a855f7' },
  { name: 'pink', label: 'Sunset', icon: '🌸', color: '#ec4899' },
  { name: 'blood', label: 'Crimson', icon: '🔥', color: '#dc2626' },
  { name: 'yellow', label: 'Sunshine', icon: '⭐', color: '#fbbf24' },
];

const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const currentTheme = themeOptions.find(t => t.name === theme) || themeOptions[0];

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    setIsOpen(false);
  };

  return (
    <div className="theme-switcher">
      <button
        className="theme-switcher-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Change theme"
      >
        <span className="theme-icon">{currentTheme.icon}</span>
        <span className="theme-label">{currentTheme.label}</span>
        <span className={`dropdown-arrow ${isOpen ? 'open' : ''}`}>▼</span>
      </button>

      {isOpen && (
        <>
          <div className="theme-switcher-overlay" onClick={() => setIsOpen(false)} />
          <div className="theme-switcher-dropdown">
            <div className="theme-switcher-header">Choose Theme</div>
            <div className="theme-options-grid">
              {themeOptions.map((option) => (
                <button
                  key={option.name}
                  className={`theme-option ${theme === option.name ? 'active' : ''}`}
                  onClick={() => handleThemeChange(option.name)}
                  style={{ '--theme-color': option.color } as React.CSSProperties}
                >
                  <span className="theme-option-icon">{option.icon}</span>
                  <span className="theme-option-label">{option.label}</span>
                  {theme === option.name && (
                    <span className="theme-option-check">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ThemeSwitcher;
