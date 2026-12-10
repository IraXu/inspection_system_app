import { isEnglish } from './language'
import dict from '../i18n'

// 返回当前语言下的文案：英文环境查字典，中文环境原样返回
export const tr = (text) => {
  if (!isEnglish.value || typeof text !== 'string') return text
  return dict[text] ?? text
}

// 带占位符的文案，例如 tf('共 {n} 个计划', { n: 6 })
export const tf = (text, params) => {
  const base = tr(text)
  if (!params || typeof base !== 'string') return base
  return base.replace(/\{(\w+)\}/g, (match, key) =>
    params[key] !== undefined && params[key] !== null ? String(params[key]) : match
  )
}
