import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/workbench',
    name: 'workbench',
    component: () => import('../views/workbench/index.vue'),
    meta: { title: '工作台' }
  },
  {
    path: '/home',
    name: 'home',
    component: () => import('../views/home/index.vue'),
    meta: { title: '视频广场' }
  },
  {
    path: '/todo',
    name: 'todo',
    component: () => import('../views/todo/index.vue'),
    meta: { title: '待办' }
  },
  {
    path: '/todo/inspection/:taskId',
    name: 'todo-inspection',
    component: () => import('../views/todo-inspection/index.vue'),
    meta: { title: '线下巡检' }
  },
  {
    path: '/todo/rectify/:ticketId',
    name: 'todo-rectify',
    component: () => import('../views/todo-rectify/index.vue'),
    meta: { title: '整改处理' }
  },
  {
    path: '/todo/review/:ticketId',
    name: 'todo-review',
    component: () => import('../views/todo-review/index.vue'),
    meta: { title: '整改审核' }
  },
  {
    path: '/todo/detail/:ticketId',
    name: 'todo-detail',
    component: () => import('../views/todo-detail/index.vue'),
    meta: { title: '流程详情' }
  },
  {
    path: '/inspection/plans',
    name: 'inspection-plans',
    component: () => import('../views/inspection-plans/index.vue'),
    meta: { title: '巡检计划' }
  },
  {
    path: '/inspection/plans/new',
    name: 'inspection-plan-create',
    component: () => import('../views/inspection-plan-edit/index.vue'),
    meta: { title: '新增巡检计划' }
  },
  {
    path: '/inspection/plans/:id/edit',
    name: 'inspection-plan-edit',
    component: () => import('../views/inspection-plan-edit/index.vue'),
    meta: { title: '编辑巡检计划' }
  },
  {
    path: '/inspection/tasks',
    name: 'inspection-tasks',
    component: () => import('../views/inspection-tasks/index.vue'),
    meta: { title: '巡检任务' }
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('../views/profile/index.vue'),
    meta: { title: '我的' }
  },
  {
    path: '/settings',
    name: 'settings',
    component: () => import('../views/settings/index.vue'),
    meta: { title: '设置' }
  },
  {
    path: '/settings/delete-account',
    name: 'delete-account',
    component: () => import('../views/delete-account/index.vue'),
    meta: { title: '注销账号' }
  },
  {
    path: '/help',
    name: 'help',
    component: () => import('../views/help/index.vue'),
    meta: { title: '帮助与反馈' }
  },
  {
    path: '/agreement',
    name: 'agreement',
    component: () => import('../views/agreement/index.vue'),
    meta: { title: '用户协议' }
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: () => import('../views/privacy/index.vue'),
    meta: { title: '隐私政策' }
  },
  {
    path: '/value-added-agreement',
    name: 'value-added-agreement',
    component: () => import('../views/value-added-agreement/index.vue'),
    meta: { title: '增值服务协议' }
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/about/index.vue'),
    meta: { title: '关于我们' }
  },
  {
    path: '/device-notifications',
    name: 'device-notifications',
    component: () => import('../views/device-notifications/index.vue'),
    meta: { title: '设备消息' }
  },
  {
    path: '/device-notifications/:id',
    name: 'device-notification-detail',
    component: () => import('../views/device-notification-detail/index.vue'),
    meta: { title: '告警详情' }
  },
  {
    path: '/video-player/:id',
    name: 'video-player',
    component: () => import('../views/video-player/index.vue'),
    meta: { title: '视频播放' }
  },
  {
    path: '/device-settings/:id',
    name: 'device-settings',
    component: () => import('../views/device-settings/index.vue'),
    meta: { title: '设备设置' }
  },
  {
    path: '/device-storage-settings/:id',
    name: 'device-storage-settings',
    component: () => import('../views/device-storage-settings/index.vue'),
    meta: { title: '存储设置' }
  },
  {
    path: '/alarm-settings/:id',
    name: 'alarm-settings',
    component: () => import('../views/alarm-settings/index.vue'),
    meta: { title: '报警设置' }
  },
  {
    path: '/detection-types/:id',
    name: 'detection-types',
    component: () => import('../views/detection-types/index.vue'),
    meta: { title: '侦测类型' }
  },
  {
    path: '/video-playback/:id',
    name: 'video-playback',
    component: () => import('../views/video-playback/index.vue'),
    meta: { title: '录像回放' }
  },
  {
    path: '/gallery',
    name: 'gallery',
    component: () => import('../views/gallery/index.vue'),
    meta: { title: '图库管理' }
  },
  {
    path: '/video-wall-setup',
    name: 'video-wall-setup',
    component: () => import('../views/video-wall-setup/index.vue'),
    meta: { title: '多画面配置' }
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/login/index.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('../views/register/index.vue'),
    meta: { title: '注册' }
  },
  {
    path: '/forgot-password',
    name: 'forgot-password',
    component: () => import('../views/forgot-password/index.vue'),
    meta: { title: '忘记密码' }
  },
  {
    path: '/select-enterprise',
    name: 'select-enterprise',
    component: () => import('../views/select-enterprise/index.vue'),
    meta: { title: '选择企业' }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || '鹤梦云视觉物联APP'
  next()
})

export default router
