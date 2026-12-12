export type ThemeChoice = 'light' | 'dark' | 'auto';

const KEY = 'starlight-theme';
const LIGHT = '(prefers-color-scheme: light)';

function read(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function write(value: string): void {
  try {
    window.localStorage.setItem(KEY, value);
  } catch {
    return;
  }
}

function systemTheme(): 'light' | 'dark' {
  return window.matchMedia(LIGHT).matches ? 'light' : 'dark';
}

export function storedTheme(): ThemeChoice {
  const value = read();
  return value === 'light' || value === 'dark' ? value : 'auto';
}

export function applyTheme(choice: ThemeChoice): void {
  write(choice === 'auto' ? '' : choice);
  document.documentElement.dataset.theme = choice === 'auto' ? systemTheme() : choice;
  for (const select of document.querySelectorAll<HTMLSelectElement>('[data-theme-select] select')) {
    select.value = choice;
  }
}

export function mountThemeSelect(): void {
  for (const select of document.querySelectorAll<HTMLSelectElement>('[data-theme-select] select')) {
    select.value = storedTheme();
    select.addEventListener('change', () => applyTheme(select.value as ThemeChoice));
  }
  window.matchMedia(LIGHT).addEventListener('change', () => {
    if (storedTheme() === 'auto') document.documentElement.dataset.theme = systemTheme();
  });
}
