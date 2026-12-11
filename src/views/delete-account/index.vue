<template>
  <div class="delete-page">
    <header class="page-top">
      <button type="button" class="back-entry" aria-label="返回" @click="goBack">
        <LiveIcon name="back" :size="24" />
      </button>
      <h1 class="page-title">注销账号</h1>
    </header>

    <main class="page-body">
      <section class="account-card">
        <div class="account-main">
          <img class="account-avatar" :src="avatarUrl" alt="用户头像" />
          <div class="account-info">
            <div class="account-name-row">
              <h2 class="account-name">王发财心想事成</h2>
              <span class="account-role">巡检专员</span>
            </div>
            <p class="account-phone">135****1239</p>
          </div>
        </div>
        <div class="account-company">
          <span>归属企业</span>
          <strong>鹤梦科技有限公司</strong>
        </div>
      </section>

      <section class="alert-card">
        <h2>注销后不可恢复</h2>
        <p>注销后，账号与相关数据将被永久删除且无法恢复，请确认已备份需要保留的记录。</p>
      </section>

      <div class="section-head">
        <h2>将会被删除</h2>
      </div>
      <section class="panel">
        <dl class="data-list">
          <div v-for="item in removedItems" :key="item.label" class="data-row">
            <dt>{{ item.label }}</dt>
            <dd>{{ item.desc }}</dd>
          </div>
        </dl>
      </section>

      <div class="section-head">
        <h2>注销前请注意</h2>
      </div>
      <section class="panel">
        <div class="notice-list">
          <p v-for="notice in notices" :key="notice">{{ notice }}</p>
        </div>
      </section>
    </main>

    <footer class="page-footer">
      <button type="button" class="agree-row" :aria-pressed="agreed" @click="agreed = !agreed">
        <span class="agree-tick" :class="{ 'is-checked': agreed }">
          <t-icon name="check" />
        </span>
        <span>我已阅读并了解上述后果</span>
      </button>
      <button type="button" class="delete-btn" :disabled="!agreed" @click="showConfirm = true">
        确认注销账号
      </button>
    </footer>

    <AppConfirm
      v-model:visible="showConfirm"
      title="确认注销账号？"
      content="注销后账号与所有相关数据将被永久删除，无法恢复。"
      confirm-text="确认注销"
      danger
      @confirm="confirmDelete"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Toast } from 'tdesign-mobile-vue'
import LiveIcon from '../../components/LiveIcon.vue'
import AppConfirm from '../../components/AppConfirm.vue'
import { buildImageUrl } from '../../utils/media'

const router = useRouter()

const agreed = ref(false)
const showConfirm = ref(false)

const avatarUrl = buildImageUrl(
  '3D cartoon avatar portrait of a smiling young asian man with fluffy short brown hair, big friendly eyes, wearing a light gray shirt, soft clay render style, plain pale lavender background, head and shoulders, centered, mobile app profile avatar',
  'square'
)

const removedItems = [
  { label: '账号信息', desc: '手机号、密码、姓名及企业成员身份' },
  { label: '巡检数据', desc: '计划、任务、检查项与整改结果' },
  { label: '照片与录像', desc: '巡检取证、整改照片及云端录像' },
  { label: '告警与消息', desc: '设备告警记录、系统消息及通知设置' },
  { label: '其他数据', desc: '个人设置与本地缓存' }
]

const notices = [
  '企业账号的巡检与设备数据可能归企业所有，请先与企业管理员确认。',
  '注销后同一手机号可重新注册，但原账号数据无法找回。',
  '账号将立即退出登录，数据将立刻删除。'
]

const goBack = () => {
  router.back()
}

const confirmDelete = () => {
  // 正式版本需在账号注销接口成功后，再清理本地数据并返回登录页
  const storageKeys = ['prototype-detection-types', 'prototype-gallery-media', 'prototype-cloud-plans']
  storageKeys.forEach((key) => window.localStorage.removeItem(key))
  Toast.success('账号已注销')
  setTimeout(() => {
    router.replace('/login')
  }, 500)
}
</script>

<style scoped>
.delete-page {
  min-height: 100%;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(120% 46% at 0% 0%, rgba(223, 216, 250, 0.95) 0%, rgba(223, 216, 250, 0) 62%),
    radial-gradient(90% 30% at 82% 0%, rgba(197, 214, 252, 0.72) 0%, rgba(197, 214, 252, 0) 72%),
    radial-gradient(120% 42% at 100% 100%, rgba(199, 240, 232, 0.95) 0%, rgba(199, 240, 232, 0) 62%),
    linear-gradient(168deg, #f1eefc 0%, #eef3fc 46%, #e7f5f2 100%);
}

.page-top {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: calc(var(--prototype-safe-top) + 10px) 20px 10px 14px;
  background: linear-gradient(180deg, rgba(241, 238, 252, 0.97) 0%, rgba(241, 240, 251, 0.86) 100%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

.back-entry {
  width: 32px;
  height: 32px;
  flex: 0 0 32px;
  margin-left: -2px;
  border: 0;
  background: transparent;
  color: #16171d;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.back-entry:active {
  opacity: 0.6;
}

.page-title {
  margin: 0;
  font-size: 30px;
  line-height: 1.2;
  font-weight: 700;
  letter-spacing: 0.01em;
  color: #16171d;
}

.page-body {
  flex: 1;
  padding: 16px 20px 0;
}

.account-card {
  position: relative;
  padding: 20px 18px 18px;
  border-radius: 22px;
  background:
    radial-gradient(120% 100% at 100% 0%, rgba(214, 229, 255, 0.7) 0%, rgba(214, 229, 255, 0) 60%),
    linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(247, 250, 255, 0.9) 100%);
  border: 1px solid rgba(255, 255, 255, 0.86);
  box-shadow: 0 16px 34px rgba(116, 132, 186, 0.1);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}

.account-main {
  display: flex;
  align-items: center;
  gap: 14px;
}

.account-avatar {
  width: 56px;
  height: 56px;
  flex: 0 0 56px;
  border-radius: 50%;
  object-fit: cover;
  background: #e9edf8;
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.9);
}

.account-info {
  flex: 1;
  min-width: 0;
}

.account-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.account-name {
  margin: 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 18px;
  line-height: 1.3;
  font-weight: 700;
  color: #17181d;
}

.account-role {
  flex: 0 0 auto;
  padding: 3px 8px;
  border-radius: 7px;
  background: rgba(74, 92, 255, 0.09);
  color: #3d43f2;
  font-size: 11.5px;
  line-height: 1.4;
  font-weight: 600;
  white-space: nowrap;
}

.account-phone {
  margin: 6px 0 0;
  font-size: 13px;
  color: #9c9da6;
}

.account-company {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid rgba(28, 29, 34, 0.06);
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
  color: #9a9ba3;
}

.account-company strong {
  min-width: 0;
  max-width: 68%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  font-weight: 600;
  color: #1c1d22;
  text-align: right;
}

.alert-card {
  margin-top: 14px;
  padding: 16px 18px;
  border-radius: 20px;
  background: linear-gradient(135deg, rgba(255, 244, 242, 0.95) 0%, rgba(255, 250, 249, 0.88) 100%);
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 14px 30px rgba(200, 80, 70, 0.07);
}

.alert-card h2 {
  margin: 0;
  font-size: 14.5px;
  font-weight: 700;
  color: #c2372e;
}

.alert-card p {
  margin: 6px 0 0;
  font-size: 13px;
  line-height: 1.7;
  color: #8a5a56;
}

.section-head {
  display: flex;
  align-items: center;
  margin: 26px 2px 12px;
}

.section-head h2 {
  margin: 0;
  font-size: 18px;
  line-height: 1.3;
  font-weight: 700;
  color: #17181d;
}

.panel {
  padding: 2px 20px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.82);
  box-shadow: 0 16px 34px rgba(116, 132, 186, 0.07);
}

.data-row {
  display: flex;
  align-items: baseline;
  gap: 16px;
  padding: 13px 0;
}

.data-row + .data-row {
  border-top: 1px solid rgba(28, 29, 34, 0.05);
}

.data-row dt {
  flex: 0 0 78px;
  font-size: 14px;
  font-weight: 600;
  color: #1c1d22;
}

.data-row dd {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: #8b8d97;
}

.notice-list p {
  margin: 0;
  padding: 12px 0;
  font-size: 13px;
  line-height: 1.75;
  color: #8b8d97;
}

.notice-list p + p {
  border-top: 1px solid rgba(28, 29, 34, 0.05);
}

.page-footer {
  position: sticky;
  bottom: 0;
  margin-top: 18px;
  padding: 8px 20px calc(10px + var(--prototype-safe-bottom));
  background: rgba(247, 249, 255, 0.9);
  border-top: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 -12px 30px rgba(24, 36, 72, 0.05);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}

.agree-row {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 4px 0 10px;
  border: 0;
  background: transparent;
  font-family: inherit;
  font-size: 12.5px;
  color: #5f6472;
}

.agree-tick {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border: 1.5px solid #c9ccd8;
  border-radius: 7px;
  background: #ffffff;
  color: #ffffff;
  transition: background 0.18s ease, border-color 0.18s ease;
}

.agree-tick .t-icon {
  font-size: 12px;
  opacity: 0;
  transform: scale(0.5);
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.agree-tick.is-checked {
  border-color: transparent;
  background: linear-gradient(145deg, #6b83ff 0%, #3d4ef5 100%);
}

.agree-tick.is-checked .t-icon {
  opacity: 1;
  transform: scale(1);
}

.delete-btn {
  width: 100%;
  height: 50px;
  border: 0;
  border-radius: 25px;
  background: linear-gradient(135deg, #ff6a5f 0%, #e5372b 100%);
  color: #ffffff;
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  box-shadow: 0 10px 22px rgba(229, 55, 43, 0.2);
}

.delete-btn:disabled {
  background: #e6e9f2;
  color: #a9adba;
  box-shadow: none;
}

.delete-btn:active:not(:disabled) {
  filter: brightness(0.96);
}
</style>
