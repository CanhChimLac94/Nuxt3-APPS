export const useTheme = () => {
  const isDark = useState('theme-dark', () => false)

  const toggleTheme = () => {
	isDark.value = !isDark.value
	applyTheme(isDark.value)
  }

  const applyTheme = (dark: boolean) => {
	if (import.meta.client) {
  	document.documentElement.classList.toggle('dark', dark)
  	localStorage.setItem('mbti_theme', dark ? 'dark' : 'light')
	}
  }

  const initTheme = () => {
	if (import.meta.client) {
  	const saved = localStorage.getItem('mbti_theme')
  	const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  	const dark = saved ? saved === 'dark' : prefersDark
  	isDark.value = dark
  	applyTheme(dark)
	}
  }

  return { isDark, toggleTheme, initTheme }
}
