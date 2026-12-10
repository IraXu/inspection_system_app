// 巡检计划、巡检任务、工作台动态文案字典：中文 -> 英文
export default {
  // 巡检计划
  '新增巡检计划': 'New inspection plan',
  '编辑巡检计划': 'Edit inspection plan',
  '计划保存后，系统会按执行设置自动生成巡检任务并推送给巡检人。':
    'After saving, tasks will be generated automatically and pushed to inspectors according to the schedule.',
  '基础信息': 'Basic info',
  '执行设置': 'Schedule',
  '循环任务': 'Recurring tasks',
  '选择具体时间': 'Select time',
  '开始日期': 'Start date',
  '结束日期': 'End date',
  '至': 'to',
  '小时': 'hour(s)',
  '小时数': 'Hours',
  '每条任务截止时间 = 该期生成时间 + 执行时限':
    'Each task deadline = generation time + execution window',
  '每个门店可单独配置巡检人与巡检模板，支持添加多条配置。':
    'Each store can have its own inspector and template; multiple configurations are supported.',
  '配置 {n}': 'Configuration {n}',
  '请选择门店': 'Select store',
  '请选择巡检人': 'Select inspector',
  '请选择巡检模板': 'Select inspection template',
  '问题流转': 'Issue routing',
  '请选择问题指派人': 'Select issue assignee',
  '请选择问题审核人': 'Select issue reviewer',
  '保存计划': 'Save plan',
  '请输入计划名称': 'Enter plan name',
  '请输入计划说明（选填）': 'Enter plan description (optional)',
  '删除该配置': 'Delete this configuration',
  '1月1日': 'Jan 1',
  '12月31日': 'Dec 31',
  '共 {n} 个计划 · {m} 个进行中': '{n} plans · {m} in progress',
  '管理员 创建 · 更新于 {date}': 'Created by admin · Updated {date}',
  '循环 · 每日': 'Recurring · Daily',
  '循环 · 每周': 'Recurring · Weekly',
  '循环 · 每月': 'Recurring · Monthly',
  '{date} 至 {date}': '{date} to {date}',
  '周一、周三、周五': 'Mon, Wed, Fri',
  '周二、周四': 'Tue, Thu',
  '1号、15号': '1st, 15th',
  '28号': '28th',

  // 巡检任务
  '批量': 'Batch',
  '已执行': 'Executed',
  '已超时': 'Overdue',
  '截止时间': 'Deadline',
  '计划巡检人': 'Assigned inspector',
  '删除任务': 'Delete task',
  '问题单：已完成': 'Issue ticket: Completed',
  '问题单：待整改': 'Issue ticket: To rectify',
  '问题单：待审核': 'Issue ticket: To review',
  '问题单：无': 'Issue ticket: None',
  '搜索任务编号 / 巡检编号': 'Search task or inspection no.',
  '共 {n} 条任务 · {m} 条待执行': '{n} tasks · {m} pending',

  // 工作台动态
  '您有 {place} 的 {n} 个巡检任务待执行':
    'You have {n} pending inspection task(s) at {place}',
  '待处理 {n}': '{n} pending',
  '未读告警 {n} 条 · 告警流持续更新':
    '{n} unread alerts · Alert stream updating',
  '消息通知，{n} 条未读': 'Notifications, {n} unread',
  '设备离线 · {time}': 'Device offline · {time}',
  '录像异常 · {time}': 'Recording error · {time}',
  '智能告警 · {time}': 'Smart alert · {time}',
  '恢复通知 · {time}': 'Restored · {time}'
}
