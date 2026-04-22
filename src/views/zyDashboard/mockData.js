// 模拟数据 - 设备管理监控大屏
export const overviewData = {
  totalDevices: 28654,
  onlineDevices: 25431,
  monitoredPeople: 18923,
  todayAlerts: 47,
}

export const onlineTrendData = {
  dates: ['04/15', '04/16', '04/17', '04/18', '04/19', '04/20', '04/21'],
  online: [24123, 24567, 24890, 25012, 25234, 25345, 25431],
  total: [28654, 28654, 28654, 28654, 28654, 28654, 28654],
}

export const deviceTypeData = [
  { name: '睡眠安全监护智能床毯', value: 8956, type: 'sleep' },
  { name: '跌倒探测毫米波雷达', value: 6543, type: 'radar' },
  { name: '睡眠体征毫米波雷达', value: 5432, type: 'sleepRadar' },
  { name: '四合一SOS紧急呼救器', value: 4321, type: 'sos4in1' },
]

export const statusData = {
  onlineRate: 88.7,
  bindRate: 92.3,
}

export const provinceTop10 = [
  { name: '广东', value: 2856 },
  { name: '江苏', value: 2341 },
  { name: '山东', value: 2156 },
  { name: '浙江', value: 1987 },
  { name: '河南', value: 1876 },
  { name: '四川', value: 1654 },
  { name: '湖北', value: 1543 },
  { name: '湖南', value: 1432 },
  { name: '河北', value: 1321 },
  { name: '福建', value: 1210 },
]

export const warningTypeData = [
  { name: '设备离线', value: 18 },
  { name: '电量不足', value: 12 },
  { name: '信号异常', value: 8 },
  { name: '心率异常', value: 5 },
  { name: '跌倒告警', value: 4 },
]

export const cityDeviceData = [
  { name: '深圳', value: 1256, total: 1500 },
  { name: '广州', value: 1187, total: 1400 },
  { name: '北京', value: 1098, total: 1300 },
  { name: '上海', value: 1034, total: 1200 },
  { name: '成都', value: 876, total: 1000 },
  { name: '杭州', value: 765, total: 900 },
]

export const warningListData = [
  { id: 'W001', time: '14:32:05', type: '设备离线', device: 'SB-2024001234', area: '广东省深圳市', level: '高' },
  { id: 'W002', time: '14:28:17', type: '电量不足', device: 'SB-2024001567', area: '江苏省南京市', level: '中' },
  { id: 'W003', time: '14:15:42', type: '信号异常', device: 'SB-2024001890', area: '四川省成都市', level: '低' },
  { id: 'W004', time: '14:02:33', type: '心率异常', device: 'SB-2024002123', area: '浙江省杭州市', level: '高' },
  { id: 'W005', time: '13:56:21', type: '设备离线', device: 'SB-2024002456', area: '山东省济南市', level: '高' },
  { id: 'W006', time: '13:45:18', type: '跌倒告警', device: 'SB-2024002789', area: '湖北省武汉市', level: '紧急' },
  { id: 'W007', time: '13:30:09', type: '电量不足', device: 'SB-2024003012', area: '北京市朝阳区', level: '中' },
  { id: 'W008', time: '13:22:55', type: '信号异常', device: 'SB-2024003345', area: '上海市浦东新区', level: '低' },
  { id: 'W009', time: '13:10:44', type: '设备离线', device: 'SB-2024003678', area: '福建省福州市', level: '高' },
  { id: 'W010', time: '12:58:32', type: '心率异常', device: 'SB-2024004011', area: '河南省郑州市', level: '高' },
]

export const deviceListData = [
  { id: 'SB-2024001001', name: '智能手环 Pro', type: '智能手环', status: '在线', area: '广东省深圳市', user: '张三' },
  { id: 'SB-2024001002', name: '健康监测仪 A1', type: '健康监测仪', status: '在线', area: '江苏省南京市', user: '李四' },
  { id: 'SB-2024001003', name: '定位设备 L2', type: '定位设备', status: '离线', area: '四川省成都市', user: '王五' },
  { id: 'SB-2024001004', name: '紧急呼叫器 E1', type: '紧急呼叫器', status: '在线', area: '浙江省杭州市', user: '赵六' },
  { id: 'SB-2024001005', name: '睡眠监测垫 S3', type: '睡眠监测垫', status: '在线', area: '山东省济南市', user: '钱七' },
  { id: 'SB-2024001006', name: '智能手环 Pro', type: '智能手环', status: '在线', area: '湖北省武汉市', user: '孙八' },
  { id: 'SB-2024001007', name: '健康监测仪 A2', type: '健康监测仪', status: '告警', area: '北京市海淀区', user: '周九' },
  { id: 'SB-2024001008', name: '定位设备 L1', type: '定位设备', status: '在线', area: '上海市浦东', user: '吴十' },
  { id: 'SB-2024001009', name: '紧急呼叫器 E2', type: '紧急呼叫器', status: '在线', area: '福建省厦门市', user: '郑一' },
  { id: 'SB-2024001010', name: '智能手环 Lite', type: '智能手环', status: '离线', area: '河南省郑州市', user: '冯二' },
  { id: 'SB-2024001011', name: '睡眠监测垫 S1', type: '睡眠监测垫', status: '在线', area: '河北省石家庄', user: '陈三' },
  { id: 'SB-2024001012', name: '健康监测仪 A3', type: '健康监测仪', status: '在线', area: '湖南省长沙市', user: '褚四' },
]
