// 待办详情、巡检执行、整改、审核页面文案字典：中文 -> 英文
export default {
  // 通用
  '流程详情': 'Workflow details',
  '流程记录': 'Workflow timeline',
  '整改明细': 'Rectification details',
  '问题描述': 'Issue description',
  '整改截图': 'Rectification photos',
  '巡检截图': 'Inspection photos',
  '审核意见': 'Review comment',
  '整改进度': 'Rectification progress',
  '返回待办列表': 'Back to tasks',
  '发现问题': 'Issue found',
  '提交整改': 'Submit rectification',
  '提交巡检': 'Submit inspection',
  '审核通过': 'Approve',
  '驳回整改': 'Reject',
  '驳回时必填，通过时自动记录默认意见':
    'Required when rejecting; a default comment is recorded when approving',
  '整改到位，审核通过': 'Rectification verified and approved',
  '照片不清晰，请重新上传': 'Photo is unclear. Please upload again.',
  '整改说明不完整，请补充': 'Rectification notes are incomplete. Please add details.',
  '请填写整体审核意见，例如整改是否到位、需补充的材料等':
    'Add an overall review comment, e.g. whether rectification is complete or what materials are needed',
  '问题 {n} 个': '{n} issues',
  '{a}/{b} 已完善': '{a}/{b} completed',
  '问题 {n} · 已整改 {m}': '{n} issues · {m} rectified',
  '上次审核驳回原因': 'Previous rejection reason',
  '2 项': '2 items',

  // 巡检执行
  '关联计划': 'Linked plan',
  '未获得定位权限': 'Location permission not granted',
  '请在系统设置中允许访问位置信息，或使用下方演示定位继续体验':
    'Allow location access in system settings, or use the demo location below',
  '获取位置': 'Get location',
  '使用演示定位（模拟进入任务区域）': 'Use demo location (simulate entering the task area)',
  '地面是否整洁': 'Is the floor clean?',
  '查看标准': 'View standard',
  '地面无污渍、无杂物、无水渍，保持光洁。每日至少清洁 2 次，高峰期需增加清洁频次；瓷砖地面需做好防滑处理。':
    'The floor should be free of stains, debris and water. Clean at least twice daily, more often during peak hours; keep tiled floors slip-resistant.',
  '拍照上报': 'Report with photo',
  '检查结果': 'Result',
  '合格': 'Pass',
  '不合格': 'Fail',
  '设备表面是否整洁': 'Are equipment surfaces clean?',
  '设备外壳无灰尘、无油污，线缆收纳整齐；每周完成一次深度清洁，每月完成一次设备维护检查。':
    'Equipment casings should be free of dust and grease, with cables neatly organized; deep clean weekly and perform maintenance checks monthly.',
  '检查进度': 'Progress',
  '发现问题请在此描述，填写后将自动判定为不合格':
    'Describe any issue here; the item will be marked as failed automatically',
  '上海市浦东新区智能制造园 3 号楼':
    'Building 3, Intelligent Manufacturing Park, Pudong New Area, Shanghai',
  '今天 {time}': 'Today {time}',
  '明天 {time}': 'Tomorrow {time}',
  '昨天 {time}': 'Yesterday {time}',

  // 整改提交
  '本地上传': 'Upload from device',
  '请填写该问题的整改措施与完成情况':
    'Describe the corrective action and completion status',
  '问题 {n} 个': '{n} issues',

  // 巡检项分类与描述
  '消防安全 · 消防通道是否畅通': 'Fire safety · Fire exit clear',
  '环境卫生 · 设备表面是否整洁': 'Environment · Equipment surfaces clean',
  '陈列展示 · 价签是否规范': 'Display · Price tags compliant',
  '环境卫生 · 地面是否整洁': 'Environment · Floor clean',
  '陈列展示 · 货架商品是否整齐': 'Display · Shelves tidy',
  '行为规范 · 员工是否在岗': 'Conduct · Staff on duty',
  '消防通道拐角处堆放了两箱打印纸，影响人员疏散。':
    'Two boxes of printer paper were stacked at the fire exit corner, blocking evacuation.',
  '已将打印纸全部移至库房指定区域，消防通道已恢复畅通，并安排行政每日巡查。':
    'The paper boxes were moved to the designated storage area, the fire exit is clear again, and daily admin checks were scheduled.',
  '茶水间设备表面油污明显，长时间未清洁。':
    'Pantry equipment surfaces had visible grease stains and had not been cleaned for a long time.',
  '已完成茶水间设备深度清洁，并补充每周五固定清洁排班。':
    'Deep cleaning of the pantry equipment is complete, and a fixed Friday cleaning schedule was added.',
  '仓储主通道被托盘占用，叉车通行受阻。':
    'Pallets occupied the main warehouse aisle, blocking forklift traffic.',
  '已将托盘移至待检区，并在通道地面补充黄色警戒线标识。':
    'Pallets were moved to the inspection area, and yellow warning lines were added on the aisle floor.',
  '出库暂存区价签缺失，无法核对商品批次。':
    'Price tags were missing in the outbound staging area, making batch verification impossible.',
  '已补齐全部批次标签，并安排出库前双人复核。':
    'All batch labels were added, with two-person verification before outbound.',
  '检测到货架通道地面有明显垃圾与纸屑未清理。':
    'Visible trash and paper scraps were found on the aisle floor.',
  '检测到靠窗货架商品摆放杂乱，部分商品背面向外。':
    'Products on the window-side shelf are untidy, with some facing backward.',
  '检测到 14:20-14:35 期间收银岗位无人值守。':
    'No staff were at the checkout counter between 14:20 and 14:35.',

  // 人员与门店（英文界面保留拼音/英文地名）
  '吕建成、孙锐': 'Lü Jiancheng, Sun Rui',
  '王鹏、吕建成': 'Wang Peng, Lü Jiancheng',
  '上海工厂 · A线旗舰门店': 'Shanghai Plant · Line A Flagship Store',
  '北京工厂 · 办公区域': 'Beijing Plant · Office Area',
  '深圳园区 · 仓储中心': 'Shenzhen Campus · Warehouse Center',
  '上海工厂 · 仓库区域': 'Shanghai Plant · Warehouse Area',
  '上海工厂 · 车间B': 'Shanghai Plant · Workshop B',
  '南京鹤梦科技有限公司': 'Nanjing Hemeng Technology Co., Ltd.'
}
