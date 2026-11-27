export interface MembershipPlanItem {
  id: string;
  name: string;
  type?: 'MONTHLY' | 'QUARTERLY' | 'SESSION_PACK' | 'DROP_IN';
  category?: 'WEEKLY' | 'MONTHLY' | 'YEARLY' | 'VIP' | 'SESSIONS';
  price?: number;
  durationDays?: number;
  totalSessions?: number;
  badge?: string;
  isPopular?: boolean;
  subtitle: string;
  benefits: string[];
  iconType: 'calendar' | 'award' | 'dumbbell' | 'heart';
}

export const membershipPlansData: MembershipPlanItem[] = [
  {
    id: 'plan-dropin',
    name: 'Vé Tập Theo Buổi',
    type: 'DROP_IN',
    category: 'SESSIONS',
    price: 120000,
    durationDays: 1,
    totalSessions: 1,
    badge: 'Linh hoạt',
    isPopular: false,
    subtitle: 'Tính tiền theo từng lượt tập trong ngày',
    iconType: 'dumbbell',
    benefits: [
      '01 lượt tập luyện trong ngày không giới hạn giờ',
      'Tự do sử dụng toàn bộ khu vực máy Gym & Cardio',
      'Miễn phí phòng tắm nước nóng & tủ đồ trong ngày',
    ],
  },
  {
    id: 'plan-weekly',
    name: 'Gói Tập Theo Tuần',
    type: 'DROP_IN',
    category: 'WEEKLY',
    price: 350000,
    durationDays: 7,
    badge: 'Trải nghiệm',
    isPopular: false,
    subtitle: 'Tập luyện toàn diện trong 07 ngày',
    iconType: 'calendar',
    benefits: [
      'Thời hạn sử dụng đúng 07 ngày kể từ lúc kích hoạt',
      'Tập Gym & Cardio không giới hạn khung giờ',
      'Được tham gia 02 lớp nhóm (Yoga Flow hoặc HIIT)',
      'Miễn phí phòng tắm nước nóng & tủ đồ cá nhân',
    ],
  },
  {
    id: 'plan-monthly',
    name: 'Gói Tháng Tiêu Chuẩn',
    type: 'MONTHLY',
    category: 'MONTHLY',
    price: 950000,
    durationDays: 30,
    badge: 'Phổ biến',
    isPopular: false,
    subtitle: 'Tập luyện thả ga trong 30 ngày',
    iconType: 'calendar',
    benefits: [
      'Không giới hạn ra vào phòng Gym & Cardio cả tháng',
      'Tham gia đầy đủ các lớp Yoga Flow và Pilates cơ bản',
      'Đo chỉ số cơ thể InBody miễn phí đầu tháng',
      'Tủ đồ cá nhân an toàn & phòng tắm nước nóng hiện đại',
    ],
  },
  {
    id: 'plan-yearly',
    name: 'Gói Hội Viên 1 Năm (All-Access)',
    type: 'QUARTERLY',
    category: 'YEARLY',
    price: 8500000,
    durationDays: 365,
    badge: 'Tiết kiệm 25%',
    isPopular: true,
    subtitle: 'Cam kết lâu dài - Hiệu quả vượt trội',
    iconType: 'award',
    benefits: [
      'Toàn quyền tập luyện 365 ngày tại mọi khu vực',
      'Không giới hạn mọi lớp học Yoga, Pilates, HIIT & Gym',
      'Tặng 03 buổi tập 1-1 chuyên sâu cùng Huấn luyện viên cá nhân',
      'Quyền bảo lưu gói tập lên đến 60 ngày khi đi công tác/nghỉ dưỡng',
      'Tặng 02 vé mời bạn bè trải nghiệm miễn phí mỗi tháng',
    ],
  },
  {
    id: 'plan-vip',
    name: 'Gói Kim Cương VIP Diamond',
    type: 'QUARTERLY',
    category: 'VIP',
    price: 5900000,
    durationDays: 180,
    badge: 'Đặc quyền VIP & Sauna',
    isPopular: false,
    subtitle: 'Đẳng cấp thể chất & Phục hồi chuyên sâu',
    iconType: 'heart',
    benefits: [
      'Đặc quyền sử dụng KHÔNG GIỚI HẠN Xông hơi khô (Sauna đá muối) & Xông hơi ướt (Steam bath)',
      'Phòng nghỉ VIP Lounge phục vụ đồ uống thảo mộc cao cấp',
      'Ưu tiên đặt chỗ hàng đầu trong các lớp giờ cao điểm',
      'Tủ đồ cá nhân cố định riêng biệt + chuẩn bị khăn tập mỗi buổi',
      'Bảo lưu gói không giới hạn số lần (tối đa 45 ngày)',
    ],
  },
  {
    id: 'plan-sessions',
    name: 'Gói 10 Buổi Linh Hoạt',
    type: 'SESSION_PACK',
    category: 'SESSIONS',
    price: 1200000,
    durationDays: 60,
    totalSessions: 10,
    badge: 'Tiết kiệm',
    isPopular: false,
    subtitle: '120.000đ/buổi - Phù hợp người bận rộn',
    iconType: 'dumbbell',
    benefits: [
      'Đúng 10 lượt tập, trừ dần theo từng lần đến phòng tập',
      'Thời hạn sử dụng dài lên đến 60 ngày',
      'Tự do phân bổ theo lịch làm việc và công tác cá nhân',
      'Được tham gia bất kỳ lớp học nhóm hoặc tự tập Gym',
    ],
  },
];
