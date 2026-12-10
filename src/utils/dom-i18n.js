import { watch } from 'vue'
import { isEnglish } from './language'
import dict from '../i18n'

// 英文环境下自动翻译页面 DOM 文案（含数据驱动的中文内容）
// 说明：项目已有 tr()/tf() 覆盖主要页面，此处兜底处理模板里直接写死、
// 由数据文件渲染、以及弹层/Toast 等动态节点，保证所有页面均可完整展示英文。

const CJK = /[\u4e00-\u9fa5]/
const ATTRS = ['placeholder', 'title', 'aria-label', 'alt']
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT'])

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const exactMap = new Map(Object.entries(dict))
const rules = []

for (const [key, value] of Object.entries(dict)) {
  if (!key.includes('{')) continue
  const parts = key.split(/(\{\w+\})/)
  let source = '^'
  let count = 0
  for (const part of parts) {
    if (/^\{\w+\}$/.test(part)) {
      source += '(.+?)'
      count += 1
    } else {
      source += escapeRegExp(part).replace(/\s+/g, '\\s*')
    }
  }
  source += '$'
  rules.push({ regex: new RegExp(source), count, value })
}

// 更具体的规则优先，避免被泛化的占位规则抢先匹配
rules.sort((a, b) => b.regex.source.length - a.regex.source.length)

const buildPattern = (rule, matches) =>
  matches.reduce((result, raw) => {
    const translated = translateString(raw) ?? raw
    return result.replace(/\{[^{}]+\}/, translated)
  }, rule.value)

export const translateString = (text) => {
  if (typeof text !== 'string') return null
  const trimmed = text.trim()
  if (!trimmed || !CJK.test(trimmed)) return null
  if (exactMap.has(trimmed)) return exactMap.get(trimmed)
  for (const rule of rules) {
    const matched = trimmed.match(rule.regex)
    if (matched && matched.length - 1 === rule.count) {
      return buildPattern(rule, matched.slice(1))
    }
  }
  return null
}

const shouldSkip = (el) =>
  !el ||
  SKIP_TAGS.has(el.tagName) ||
  el.closest('[data-i18n-skip]') !== null

const translateAttributes = (root) => {
  const elements = root.querySelectorAll ? [root, ...root.querySelectorAll('*')] : [root]
  for (const el of elements) {
    if (shouldSkip(el)) continue
    for (const attr of ATTRS) {
      const value = el.getAttribute?.(attr)
      if (!value || !CJK.test(value)) continue
      const translated = translateString(value)
      if (translated) el.setAttribute(attr, translated)
    }
  }
}

const translateTextNodes = (root) => {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let node = walker.nextNode()
  while (node) {
    const parent = node.parentElement
    if (parent && !shouldSkip(parent)) {
      const raw = node.nodeValue
      const translated = translateString(raw)
      if (translated) {
        node.nodeValue = raw.replace(raw.trim(), translated)
      }
    }
    node = walker.nextNode()
  }
}

// 处理 {{ }} 插值形成的多段文本节点：以元素整体文案匹配占位模板
const translateLeafElements = (root) => {
  const elements = [root, ...(root.querySelectorAll ? root.querySelectorAll('*') : [])]
  for (const el of elements) {
    if (!el.tagName || shouldSkip(el)) continue
    if (el.childElementCount !== 0) continue
    const text = el.textContent
    if (!text || !CJK.test(text)) continue
    // 文本节点已逐段处理时不再重复替换
    const translated = translateString(text)
    if (translated) el.textContent = translated
  }
}

const translateTree = (root) => {
  if (!root) return
  translateAttributes(root)
  translateTextNodes(root)
  translateLeafElements(root)
}

let observer = null
let scheduled = false

const scheduleTranslate = () => {
  if (scheduled) return
  scheduled = true
  window.requestAnimationFrame(() => {
    scheduled = false
    if (isEnglish.value) translateTree(document.body)
  })
}

const startObserver = () => {
  if (observer) return
  observer = new MutationObserver(scheduleTranslate)
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTRS
  })
}

const stopObserver = () => {
  observer?.disconnect()
  observer = null
}

export const installDomTranslator = () => {
  watch(
    isEnglish,
    (english, previous) => {
      if (english) {
        document.documentElement.lang = 'en'
        translateTree(document.body)
        startObserver()
        return
      }
      stopObserver()
      // 切回中文时刷新页面，确保所有被替换的文案恢复为原始中文
      if (previous === true) window.location.reload()
    },
    { immediate: true }
  )
}
