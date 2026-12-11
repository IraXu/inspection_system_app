import { ref } from 'vue'
import { defineStore } from 'pinia'

// 原型演示：企业选择页的「有企业 / 无企业」状态，供页面与顶部工具条共享
export const useEnterpriseDemoStore = defineStore('enterprise-demo', () => {
  const hasEnterprise = ref(true)

  const setHasEnterprise = (value) => {
    hasEnterprise.value = value
  }

  return { hasEnterprise, setHasEnterprise }
})
