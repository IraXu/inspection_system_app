import { computed, ref } from 'vue'

export const LANGUAGE_STORAGE_KEY = 'app-language'

export const languageOptions = [
  { value: 'system', label: '跟随系统' },
  { value: 'zh-CN', label: '简体中文' },
  { value: 'zh-Hant', label: '繁体中文' },
  { value: 'en', label: 'English' }
]

const readStoredLanguage = () => {
  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
  return languageOptions.some((option) => option.value === stored) ? stored : 'system'
}

export const language = ref(readStoredLanguage())

export const setLanguage = (value) => {
  language.value = languageOptions.some((option) => option.value === value) ? value : 'system'
  window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language.value)
}

// 英文状态下展示英文应用名，简体/繁体中文及系统中文环境展示中文应用名
export const isEnglish = computed(() => {
  if (language.value === 'en') return true
  if (language.value !== 'system') return false
  return (window.navigator.language || '').toLowerCase().startsWith('en')
})
