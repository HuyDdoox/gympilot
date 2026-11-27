import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  Calendar,
  Heart,
  Shield,
  ArrowLeft,
  Save,
  CheckCircle2,
  AlertCircle,
  Crown,
  KeyRound,
  CreditCard,
  Receipt,
  History,
  Check,
  ChevronRight,
  Award,
  Gift,
  Sparkles,
  Pencil,
  Eye,
} from 'lucide-react';
import { cn, formatVND } from '@/lib/utils';
import { authStorage } from '@/lib/auth';
import {
  memberUserProfileData,
  paymentTransactionsData,
  checkInHistoryData,
  upcomingClassesData,
} from '@/features/member/data';
import {
  Card,
  Button,
  Input,
  Modal,
} from '@/components/ui';
import { PaymentDetailModal, type PaymentOrderDetail } from './components/PaymentDetailModal';

export interface LoyaltyVoucher {
  id: string;
  code: string;
  redemptionCode?: string;
  title: string;
  discountText: string;
  pointsCost: number;
  condition: string;
  expiresAt: string;
  redeemedAt?: string;
  category: 'MEMBERSHIP' | 'SERVICE' | 'AMENITY';
  isRedeemed?: boolean;
  status?: 'UNUSED' | 'USED' | 'EXPIRED';
}

export interface PointTransaction {
  id: string;
  date: string;
  title: string;
  trainerOrSource: string;
  points: number;
  type: 'EARN' | 'REDEEM';
  status: 'COMPLETED';
}

const initialVouchers: LoyaltyVoucher[] = [
  {
    id: 'vc-1',
    code: 'GP-RENEW-50K',
    redemptionCode: 'RED-2026-001',
    title: 'Voucher Giảm 50.000đ Gia Hạn',
    discountText: 'Giảm 50.000đ',
    pointsCost: 300,
    condition: 'Áp dụng khi gia hạn gói Tháng hoặc Quý',
    expiresAt: '31/12/2026',
    redeemedAt: '10/11/2026',
    category: 'MEMBERSHIP',
    isRedeemed: true,
    status: 'UNUSED',
  },
  {
    id: 'vc-2',
    code: 'GP-DISCOUNT-100K',
    redemptionCode: 'RED-2026-002',
    title: 'Voucher Giảm 100.000đ Hóa Đơn',
    discountText: 'Giảm 100.000đ',
    pointsCost: 500,
    condition: 'Áp dụng cho mọi hóa đơn đăng ký từ 600.000đ',
    expiresAt: '31/12/2026',
    category: 'MEMBERSHIP',
    status: 'UNUSED',
  },
  {
    id: 'vc-3',
    code: 'GP-SAUNA-WEEK',
    redemptionCode: 'RED-2026-003',
    title: 'Trải Nghiệm Xông Hơi 01 Tuần',
    discountText: 'Miễn phí Sauna & Steam',
    pointsCost: 800,
    condition: 'Toàn quyền sử dụng xông hơi khô & ướt trong 07 ngày',
    expiresAt: '31/12/2026',
    category: 'AMENITY',
    status: 'UNUSED',
  },
  {
    id: 'vc-4',
    code: 'GP-PT-SESSION',
    redemptionCode: 'RED-2026-004',
    title: '01 Buổi Tập 1-1 Cùng HLV Riêng',
    discountText: '01 Buổi PT 1:1 Miễn phí',
    pointsCost: 1000,
    condition: 'HLV chuyên sâu về định hình cơ thể & tư vấn dinh dưỡng',
    expiresAt: '31/12/2026',
    category: 'SERVICE',
    status: 'UNUSED',
  },
];

const initialPointTransactions: PointTransaction[] = [
  {
    id: 'pt-1',
    date: '20/11/2026 19:15',
    title: 'Tham gia lớp Yoga Flow Buổi Sáng',
    trainerOrSource: 'HLV Nguyễn Thảo xác nhận tham gia',
    points: 30,
    type: 'EARN',
    status: 'COMPLETED',
  },
  {
    id: 'pt-2',
    date: '19/11/2026 18:35',
    title: 'Tham gia lớp Pilates Core & Toning',
    trainerOrSource: 'HLV Hoàng Minh xác nhận tham gia',
    points: 30,
    type: 'EARN',
    status: 'COMPLETED',
  },
  {
    id: 'pt-3',
    date: '15/11/2026 10:20',
    title: 'Tích lũy thanh toán hóa đơn gói tập',
    trainerOrSource: 'Thanh toán Gói Hội Viên Vàng qua MoMo',
    points: 100,
    type: 'EARN',
    status: 'COMPLETED',
  },
  {
    id: 'pt-4',
    date: '10/11/2026 14:05',
    title: 'Đổi mã voucher GP-RENEW-50K',
    trainerOrSource: 'Quy đổi voucher giảm 50.000đ gia hạn gói',
    points: -300,
    type: 'REDEEM',
    status: 'COMPLETED',
  },
  {
    id: 'pt-5',
    date: '05/11/2026 20:05',
    title: 'Tham gia lớp HIIT Fat Burn Sức Mạnh',
    trainerOrSource: 'HLV Lê Dũng xác nhận tham gia',
    points: 30,
    type: 'EARN',
    status: 'COMPLETED',
  },
];

export type ProfileTab =
  | 'overview'
  | 'profile'
  | 'password'
  | 'membership'
  | 'rewards'
  | 'payments'
  | 'transactions'
  | 'schedule'
  | 'history';

interface SidebarGroup {
  title: string;
  items: {
    id: ProfileTab;
    label: string;
    icon: React.ElementType;
    badge?: string;
  }[];
}

const sidebarSections: SidebarGroup[] = [
  {
    title: 'TỔNG QUAN',
    items: [
      { id: 'overview', label: 'Tổng quan hồ sơ', icon: User },
      { id: 'profile', label: 'Thông tin cá nhân', icon: User },
      { id: 'password', label: 'Đổi mật khẩu', icon: KeyRound },
    ],
  },
  {
    title: 'GÓI TẬP & ĐẶC QUYỀN',
    items: [
      { id: 'membership', label: 'Gói tập hiện tại', icon: Crown },
      { id: 'rewards', label: 'Điểm thưởng & Voucher', icon: Award, badge: 'Ưu đãi' },
      { id: 'payments', label: 'Lịch sử thanh toán', icon: CreditCard },
      { id: 'transactions', label: 'Lịch sử giao dịch', icon: Receipt },
    ],
  },
];

export const MemberProfilePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read tab from query param e.g. /member/profile?tab=rewards
  const tabParam = searchParams.get('tab') as ProfileTab | null;
  const [activeTab, setActiveTab] = useState<ProfileTab>(
    tabParam && ['overview', 'profile', 'password', 'membership', 'rewards', 'payments', 'transactions', 'schedule', 'history'].includes(tabParam)
      ? tabParam
      : 'overview'
  );

  // Loyalty Points & Vouchers state (Persisted in localStorage)
  const [pointsBalance, setPointsBalance] = useState<number>(() => {
    const saved = localStorage.getItem('gympilot_member_points');
    return saved !== null ? parseInt(saved, 10) : 1250;
  });

  const [vouchers, setVouchers] = useState<LoyaltyVoucher[]>(() => {
    const saved = localStorage.getItem('gympilot_redeemed_vouchers');
    if (saved) {
      try {
        const redeemedIds = JSON.parse(saved) as string[];
        return initialVouchers.map((v) => ({
          ...v,
          isRedeemed: redeemedIds.includes(v.id) || v.isRedeemed,
        }));
      } catch {
        return initialVouchers;
      }
    }
    return initialVouchers;
  });

  const [pointTransactions, setPointTransactions] = useState<PointTransaction[]>(initialPointTransactions);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [voucherSuccessMsg, setVoucherSuccessMsg] = useState<string | null>(null);

  // Sub-tab for Rewards: 'VOUCHERS' (Voucher đổi thưởng) | 'HISTORY' (Lịch sử đổi thưởng)
  const [rewardSubTab, setRewardSubTab] = useState<'VOUCHERS' | 'HISTORY'>('VOUCHERS');
  // Confirm Redeem Modal State
  const [redeemConfirmVoucher, setRedeemConfirmVoucher] = useState<LoyaltyVoucher | null>(null);
  // View Redeemed Voucher Detail Modal State
  const [selectedVoucherDetail, setSelectedVoucherDetail] = useState<LoyaltyVoucher | null>(null);

  // Order Detail Modal for Payments Tab
  const [selectedPaymentOrder, setSelectedPaymentOrder] = useState<PaymentOrderDetail | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(text);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleRedeemVoucher = (voucher: LoyaltyVoucher) => {
    if (pointsBalance < voucher.pointsCost) return;

    const newBalance = pointsBalance - voucher.pointsCost;
    setPointsBalance(newBalance);
    localStorage.setItem('gympilot_member_points', newBalance.toString());

    const updated = vouchers.map((v) =>
      v.id === voucher.id
        ? {
            ...v,
            isRedeemed: true,
            status: 'UNUSED' as const,
            redeemedAt: new Date().toLocaleDateString('vi-VN'),
            redemptionCode: `RED-${Date.now().toString().slice(-4)}`,
          }
        : v
    );
    setVouchers(updated);

    const redeemedIds = updated.filter((v) => v.isRedeemed).map((v) => v.id);
    localStorage.setItem('gympilot_redeemed_vouchers', JSON.stringify(redeemedIds));

    // Append transaction to history
    const newTx: PointTransaction = {
      id: `pt-${Date.now()}`,
      date: 'Hôm nay',
      title: `Đổi voucher ${voucher.title}`,
      trainerOrSource: `Quy đổi voucher ${voucher.code}`,
      points: -voucher.pointsCost,
      type: 'REDEEM',
      status: 'COMPLETED',
    };
    setPointTransactions((prev) => [newTx, ...prev]);

    setVoucherSuccessMsg(`Đổi thành công mã "${voucher.code}"! Đã trừ ${voucher.pointsCost} điểm.`);
    setRedeemConfirmVoucher(null);
    setTimeout(() => setVoucherSuccessMsg(null), 4000);
  };

  useEffect(() => {
    if (tabParam && tabParam !== activeTab) {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  const handleSelectTab = (tab: ProfileTab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const loggedInUser = authStorage.getUser();
  const baseUser = memberUserProfileData;

  // Personal Info Form State
  const [fullName, setFullName] = useState(loggedInUser?.fullName || baseUser.fullName);
  const [email] = useState(loggedInUser?.email || baseUser.email);
  const [phone, setPhone] = useState(baseUser.phone);
  const [dateOfBirth, setDateOfBirth] = useState(baseUser.dateOfBirth);
  const [gender, setGender] = useState(baseUser.gender);
  const [goal, setGoal] = useState(baseUser.goal);
  const [emergencyContact, setEmergencyContact] = useState(baseUser.emergencyContact);

  // Profile Edit Mode state with Pencil button
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileBackup, setProfileBackup] = useState({
    fullName: loggedInUser?.fullName || baseUser.fullName,
    phone: baseUser.phone,
    dateOfBirth: baseUser.dateOfBirth,
    gender: baseUser.gender,
    goal: baseUser.goal,
    emergencyContact: baseUser.emergencyContact,
  });

  const [profileSuccessMsg, setProfileSuccessMsg] = useState<string | null>(null);
  const [profileErrorMsg, setProfileErrorMsg] = useState<string | null>(null);

  const startEditingProfile = () => {
    setProfileBackup({
      fullName,
      phone,
      dateOfBirth,
      gender,
      goal,
      emergencyContact,
    });
    setProfileErrorMsg(null);
    setIsEditingProfile(true);
  };

  const cancelEditingProfile = () => {
    setFullName(profileBackup.fullName);
    setPhone(profileBackup.phone);
    setDateOfBirth(profileBackup.dateOfBirth);
    setGender(profileBackup.gender);
    setGoal(profileBackup.goal);
    setEmergencyContact(profileBackup.emergencyContact);
    setProfileErrorMsg(null);
    setIsEditingProfile(false);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || fullName.trim().length < 2) {
      setProfileErrorMsg('Họ và tên phải có ít nhất 2 ký tự.');
      return;
    }
    if (!phone.trim() || !/^(0|\+84)[0-9]{9,10}$/.test(phone.trim())) {
      setProfileErrorMsg('Số điện thoại không hợp lệ (cần từ 10 chữ số).');
      return;
    }

    setProfileErrorMsg(null);
    if (loggedInUser) {
      authStorage.setUser({
        ...loggedInUser,
        fullName: fullName.trim(),
        phone: phone.trim(),
      });
    }

    setProfileSuccessMsg('Cập nhật thông tin hồ sơ thành công!');
    setIsEditingProfile(false);
    setTimeout(() => setProfileSuccessMsg(null), 3500);
  };

  // Password Change Form State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordSuccessMsg, setPasswordSuccessMsg] = useState<string | null>(null);
  const [passwordErrorMsg, setPasswordErrorMsg] = useState<string | null>(null);

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      setPasswordErrorMsg('Vui lòng nhập mật khẩu hiện tại.');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordErrorMsg('Mật khẩu mới phải có tối thiểu 6 ký tự.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordErrorMsg('Mật khẩu xác nhận không trùng khớp.');
      return;
    }

    setPasswordErrorMsg(null);
    setPasswordSuccessMsg('Đổi mật khẩu thành công! Hãy dùng mật khẩu mới trong lần đăng nhập tiếp theo.');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPasswordSuccessMsg(null), 4000);
  };

  // Filter payments
  const [paymentStatusFilter, setPaymentStatusFilter] = useState<'ALL' | 'COMPLETED' | 'PENDING'>('ALL');
  const filteredPayments = paymentTransactionsData.filter((p) => {
    if (paymentStatusFilter === 'ALL') return true;
    return p.status === paymentStatusFilter;
  });

  const totalSpent = paymentTransactionsData
    .filter((p) => p.status === 'COMPLETED')
    .reduce((sum, p) => sum + p.amount, 0);

  const redeemedVouchersList = vouchers.filter((v) => v.isRedeemed);

  return (
    <div className="w-full bg-[#f8fafc] text-slate-800 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Top Header / Breadcrumb */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-emerald-600 hover:bg-slate-50 transition-colors shadow-xs"
              aria-label="Về trang chủ"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Hồ sơ &amp; Tài khoản hội viên
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Quản lý thông tin cá nhân, gói tập, điểm thưởng và tra cứu hóa đơn điện tử
              </p>
            </div>
          </div>
        </div>

        {/* Layout: Left Sidebar + Right Main Content Area */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Mobile Horizontal Tabs (< lg) */}
          <div className="w-full lg:hidden bg-white rounded-2xl border border-slate-200/90 shadow-xs p-3.5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white font-extrabold text-base flex items-center justify-center border-2 border-emerald-100 shadow-sm shrink-0">
                {fullName?.charAt(0) || 'H'}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-bold text-slate-900 truncate">{fullName}</h2>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <Crown className="w-3 h-3 text-emerald-600" />
                    <span>{baseUser.membership.type}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Horizontal Scrollable Tabs */}
            <div className="flex overflow-x-auto gap-1.5 pt-1 pb-1 border-t border-slate-100 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {sidebarSections.flatMap((s) => s.items).map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectTab(item.id)}
                    className={cn(
                      'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer',
                      isActive
                        ? 'bg-emerald-500 text-white shadow-xs font-bold'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                    )}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className={cn('text-[9px] px-1 rounded-sm leading-none', isActive ? 'bg-white/25 text-white' : 'bg-emerald-100 text-emerald-800')}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desktop Left Sidebar (>= lg) - Cố định khi cuộn trang */}
          <aside className="hidden lg:block w-72 shrink-0 lg:sticky lg:top-20 max-h-[calc(100vh-6rem)] overflow-y-auto bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-6 [scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent]">
            {/* User Profile Header in Sidebar */}
            <div className="flex items-center gap-3.5 pb-5 border-b border-slate-100">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white font-extrabold text-xl flex items-center justify-center border-2 border-emerald-100 shadow-sm shrink-0">
                {fullName?.charAt(0) || 'H'}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-bold text-slate-900 truncate">{fullName}</h2>
                <p className="text-[11px] text-slate-500 truncate mt-0.5">{email}</p>
                <div className="mt-1.5">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <Crown className="w-3 h-3 text-emerald-600" />
                    <span>{baseUser.membership.type}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Navigation Groups */}
            <nav className="space-y-4">
              {sidebarSections.map((section) => (
                <div key={section.title} className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-1">
                    {section.title}
                  </p>
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelectTab(item.id)}
                        className={cn(
                          'w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all text-left select-none cursor-pointer',
                          isActive
                            ? 'bg-emerald-500 text-white shadow-xs shadow-emerald-500/20 font-bold'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                        )}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className={cn('w-4 h-4 shrink-0', isActive ? 'text-white' : 'text-slate-400')} />
                          <span>{item.label}</span>
                        </div>
                        {item.badge && (
                          <span
                            className={cn(
                              'text-[9px] font-bold px-1.5 py-0.5 rounded-md leading-none',
                              isActive ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-700'
                            )}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>
          </aside>

          {/* B. KHU VỰC NỘI DUNG CHÍNH BÊN PHẢI */}
          <main className="flex-1 min-w-0 w-full space-y-6">
            {/* 1. TỔNG QUAN HỒ SƠ */}
            {activeTab === 'overview' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* Profile Overview Banner */}
                <Card className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-6 rounded-2xl shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-md">
                        Hội viên chính thức
                      </span>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-2">
                        Xin chào, {fullName}!
                      </h2>
                      <p className="text-xs text-emerald-100 mt-1 max-w-lg leading-relaxed">
                        Gói tập của bạn còn <strong>{baseUser.membership.daysLeft} ngày</strong> hiệu lực. Hãy duy trì lịch tập đều đặn để đạt được mục tiêu thể hình nhé!
                      </p>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleSelectTab('profile')}
                      className="bg-white/10 hover:bg-white/20 text-white border-white/30 text-xs shrink-0 cursor-pointer"
                    >
                      Cập nhật thông tin
                    </Button>
                  </div>
                </Card>

                {/* 3 Overview Quick Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Card className="bg-white border-slate-200/90 p-5 rounded-2xl shadow-xs">
                    <p className="text-xs font-semibold text-slate-500 uppercase">Gói tập hiện tại</p>
                    <h3 className="text-base font-extrabold text-slate-900 mt-1 truncate">
                      {baseUser.membership.type}
                    </h3>
                    <p className="text-[11px] text-emerald-600 font-bold mt-1">
                      {baseUser.membership.status}
                    </p>
                  </Card>

                  <Card className="bg-white border-slate-200/90 p-5 rounded-2xl shadow-xs">
                    <p className="text-xs font-semibold text-slate-500 uppercase">Hạn sử dụng</p>
                    <h3 className="text-base font-extrabold text-slate-900 mt-1">
                      {baseUser.membership.expiresAt}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Còn {baseUser.membership.daysLeft} ngày
                    </p>
                  </Card>

                  <Card className="bg-white border-slate-200/90 p-5 rounded-2xl shadow-xs">
                    <p className="text-xs font-semibold text-slate-500 uppercase">Số buổi đã tham gia</p>
                    <h3 className="text-base font-extrabold text-slate-900 mt-1">
                      {baseUser.membership.sessionsUsed} / {baseUser.membership.totalSessions} buổi
                    </h3>
                    <p className="text-[11px] text-blue-600 font-semibold mt-1">
                      Đạt {Math.round((baseUser.membership.sessionsUsed / baseUser.membership.totalSessions) * 100)}% mục tiêu
                    </p>
                  </Card>
                </div>
              </div>
            )}

            {/* 2. THÔNG TIN CÁ NHÂN (Kèm icon cây bút & Read-only View chuẩn Section VI) */}
            {activeTab === 'profile' && (
              <Card className="bg-white border-slate-200/90 rounded-3xl shadow-xs p-6 sm:p-7 space-y-6 animate-in fade-in duration-200">
                {/* Header with Title and Pencil Edit Button */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Thông tin cá nhân hội viên</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {isEditingProfile
                        ? 'Chỉnh sửa thông tin liên lạc và mục tiêu tập luyện của bạn'
                        : 'Xem và quản lý hồ sơ thông tin cá nhân tại GymPilot'}
                    </p>
                  </div>

                  {!isEditingProfile && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={startEditingProfile}
                      leftIcon={<Pencil className="w-3.5 h-3.5 text-emerald-600" />}
                      className="text-xs font-bold text-emerald-700 border-emerald-300 hover:bg-emerald-50 hover:border-emerald-400 self-start sm:self-auto cursor-pointer"
                    >
                      Chỉnh sửa thông tin
                    </Button>
                  )}
                </div>

                {profileSuccessMsg && (
                  <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2 shadow-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-semibold">{profileSuccessMsg}</span>
                  </div>
                )}

                {profileErrorMsg && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs flex items-center gap-2 shadow-xs">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>{profileErrorMsg}</span>
                  </div>
                )}

                {/* A. READ-ONLY VIEW: Bố cục dọc rõ ràng, trang nhã */}
                {!isEditingProfile ? (
                  <div className="space-y-6">
                    {/* Nhóm 1: Thông tin định danh */}
                    <div className="space-y-3">
                      <span className="text-[11px] font-extrabold text-emerald-700 uppercase tracking-wider">
                        1. Thông tin định danh tài khoản
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50/80 border border-slate-100 text-xs">
                        <div>
                          <span className="text-slate-400 font-medium block">Họ và tên</span>
                          <p className="font-bold text-slate-900 text-sm mt-0.5">{fullName}</p>
                        </div>
                        <div>
                          <span className="text-slate-400 font-medium block">Địa chỉ email (Tài khoản chính)</span>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="font-bold text-slate-900 text-sm">{email}</span>
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-200 text-slate-700">
                              Bảo mật
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Nhóm 2: Thông tin cá nhân & liên lạc */}
                    <div className="space-y-3">
                      <span className="text-[11px] font-extrabold text-emerald-700 uppercase tracking-wider">
                        2. Thông tin cá nhân &amp; Liên lạc
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50/80 border border-slate-100 text-xs">
                        <div>
                          <span className="text-slate-400 font-medium block">Số điện thoại</span>
                          <p className="font-bold text-slate-900 text-sm mt-0.5">{phone}</p>
                        </div>
                        <div>
                          <span className="text-slate-400 font-medium block">Ngày sinh</span>
                          <p className="font-bold text-slate-900 text-sm mt-0.5">{dateOfBirth || 'Chưa cập nhật'}</p>
                        </div>
                        <div>
                          <span className="text-slate-400 font-medium block">Giới tính</span>
                          <p className="font-bold text-slate-900 text-sm mt-0.5">{gender || 'Chưa cập nhật'}</p>
                        </div>
                      </div>
                    </div>

                    {/* Nhóm 3: Mục tiêu & Liên hệ khẩn cấp */}
                    <div className="space-y-3">
                      <span className="text-[11px] font-extrabold text-emerald-700 uppercase tracking-wider">
                        3. Mục tiêu rèn luyện &amp; Liên hệ an toàn
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50/80 border border-slate-100 text-xs">
                        <div>
                          <span className="text-slate-400 font-medium block">Mục tiêu rèn luyện thể chất</span>
                          <p className="font-semibold text-slate-800 text-xs leading-relaxed mt-0.5">
                            {goal || 'Tăng cường sức bền, cải thiện độ dẻo dai và vóc dáng'}
                          </p>
                        </div>
                        <div>
                          <span className="text-slate-400 font-medium block">Người liên hệ khẩn cấp</span>
                          <p className="font-semibold text-slate-800 text-xs leading-relaxed mt-0.5">
                            {emergencyContact || 'Chưa thiết lập'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* B. EDIT VIEW: Form bố cục dọc trực quan, có nút Lưu & Hủy */
                  <form onSubmit={handleSaveProfile} className="space-y-5">
                    {/* Nhóm 1: Định danh */}
                    <div className="space-y-3">
                      <span className="text-[11px] font-extrabold text-emerald-700 uppercase tracking-wider">
                        1. Thông tin định danh tài khoản
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                          label="Họ và tên"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          isRequired
                          leftIcon={<User className="w-4 h-4" />}
                        />
                        <div>
                          <Input
                            label="Địa chỉ email (Tên tài khoản)"
                            value={email}
                            disabled
                            leftIcon={<Mail className="w-4 h-4" />}
                          />
                          <span className="text-[10px] text-slate-400 mt-1 block">
                            * Email là tài khoản định danh hệ thống, không thể chỉnh sửa.
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Nhóm 2: Liên lạc */}
                    <div className="space-y-3">
                      <span className="text-[11px] font-extrabold text-emerald-700 uppercase tracking-wider">
                        2. Thông tin cá nhân &amp; Liên lạc
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Input
                          label="Số điện thoại"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          isRequired
                          leftIcon={<Phone className="w-4 h-4" />}
                        />
                        <Input
                          label="Ngày sinh"
                          value={dateOfBirth}
                          onChange={(e) => setDateOfBirth(e.target.value)}
                          leftIcon={<Calendar className="w-4 h-4" />}
                          placeholder="DD/MM/YYYY"
                        />
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Giới tính
                          </label>
                          <select
                            value={gender}
                            onChange={(e) => setGender(e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          >
                            <option value="Nữ">Nữ</option>
                            <option value="Nam">Nam</option>
                            <option value="Khác">Khác</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Nhóm 3: Mục tiêu */}
                    <div className="space-y-3">
                      <span className="text-[11px] font-extrabold text-emerald-700 uppercase tracking-wider">
                        3. Mục tiêu rèn luyện &amp; Liên hệ an toàn
                      </span>
                      <div className="space-y-3">
                        <Input
                          label="Mục tiêu tập luyện"
                          value={goal}
                          onChange={(e) => setGoal(e.target.value)}
                          leftIcon={<Heart className="w-4 h-4" />}
                          placeholder="VD: Giảm mỡ bụng, siết cơ thon gọn, tăng độ dẻo dai..."
                        />
                        <Input
                          label="Người liên hệ khẩn cấp (Họ tên & SĐT)"
                          value={emergencyContact}
                          onChange={(e) => setEmergencyContact(e.target.value)}
                          leftIcon={<Shield className="w-4 h-4" />}
                          placeholder="VD: Anh Nam (Chồng) - 0912 345 678"
                        />
                      </div>
                    </div>

                    {/* Action Buttons: Lưu & Hủy */}
                    <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={cancelEditingProfile}
                        className="text-xs"
                      >
                        Hủy
                      </Button>
                      <Button
                        type="submit"
                        variant="primary"
                        size="sm"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                        leftIcon={<Save className="w-4 h-4" />}
                      >
                        Lưu thay đổi
                      </Button>
                    </div>
                  </form>
                )}
              </Card>
            )}

            {/* 3. ĐỔI MẬT KHẨU */}
            {activeTab === 'password' && (
              <Card className="bg-white border-slate-200/90 rounded-2xl shadow-xs p-6 space-y-5 animate-in fade-in duration-200">
                <div className="pb-3 border-b border-slate-100">
                  <h3 className="text-base font-bold text-slate-900">Đổi mật khẩu tài khoản</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Để bảo mật, vui lòng chọn mật khẩu có tối thiểu 6 ký tự
                  </p>
                </div>

                {passwordSuccessMsg && (
                  <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2 shadow-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{passwordSuccessMsg}</span>
                  </div>
                )}

                {passwordErrorMsg && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs flex items-center gap-2 shadow-xs">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>{passwordErrorMsg}</span>
                  </div>
                )}

                <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
                  <Input
                    label="Mật khẩu hiện tại"
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    isRequired
                  />
                  <Input
                    label="Mật khẩu mới"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    isRequired
                  />
                  <Input
                    label="Xác nhận mật khẩu mới"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    isRequired
                  />

                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      size="sm"
                      className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold"
                    >
                      Cập nhật mật khẩu
                    </Button>
                  </div>
                </form>
              </Card>
            )}

            {/* 4. GÓI TẬP HIỆN TẠI */}
            {activeTab === 'membership' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <Card className="bg-gradient-to-br from-emerald-900 via-slate-900 to-teal-950 text-white rounded-3xl p-6 sm:p-8 border border-emerald-500/40 shadow-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30">
                      <Crown className="w-3.5 h-3.5" />
                      <span>{baseUser.membership.status}</span>
                    </span>
                    <span className="text-xs text-emerald-200 font-mono">
                      Mã hội viên: {baseUser.id}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                      {baseUser.membership.type}
                    </h2>
                    <p className="text-xs text-emerald-100/80 mt-1 max-w-lg leading-relaxed">
                      Toàn quyền trải nghiệm các lớp Yoga, Pilates, Gym chuyên sâu và tiện ích xông hơi phục hồi 5 sao tại GymPilot.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs">
                    <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
                      <span className="text-slate-400">Tổng số buổi trong gói:</span>
                      <p className="font-bold text-white text-sm mt-0.5">
                        {baseUser.membership.totalSessions} buổi tập
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
                      <span className="text-slate-400">Đã sử dụng:</span>
                      <p className="font-bold text-white text-sm mt-0.5">
                        {baseUser.membership.sessionsUsed} buổi
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
                      <span className="text-slate-400">Buổi còn lại:</span>
                      <p className="font-bold text-emerald-400 text-sm mt-0.5">
                        {baseUser.membership.totalSessions - baseUser.membership.sessionsUsed} buổi
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Quyền lợi gói tập */}
                <Card className="bg-white border-slate-200/90 rounded-2xl shadow-xs p-6 space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">Quyền lợi thành viên</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Không giới hạn số lượt check-in khu vực Gym Free Weights</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Được tham gia đầy đủ các lớp Yoga Flow và Pilates Core</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Miễn phí tủ đồ thông minh (Smart Locker) và khăn tắm</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Được đo chỉ số InBody miễn phí định kỳ 2 tuần/lần</span>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <Link
                      to="/member/my-membership"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-xs"
                    >
                      <span>Xem bảng giá &amp; Gia hạn gói</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </Card>
              </div>
            )}

            {/* 5. ĐIỂM THƯỞNG & ĐỔI VOUCHER (Thiết kế lại 2 Thẻ chức năng chuyên biệt theo Section VII) */}
            {activeTab === 'rewards' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* Header Card with Balance */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Điểm thưởng &amp; Đổi Voucher ưu đãi</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Tích lũy điểm tự động khi hoàn thành ca tập và đổi lấy voucher giảm giá khi gia hạn
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold self-start sm:self-auto">
                    <Award className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Số dư khả dụng: <strong className="text-amber-700 text-sm">{pointsBalance.toLocaleString('vi-VN')}</strong> điểm</span>
                  </div>
                </div>

                {/* Success Alert */}
                {voucherSuccessMsg && (
                  <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 flex items-center gap-2 shadow-xs animate-in fade-in">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-semibold">{voucherSuccessMsg}</span>
                  </div>
                )}

                {/* 2 Functional Navigation Cards / Tabs (Thiết kế 2 thẻ rõ ràng, trạng thái nổi bật) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Thẻ 1: Voucher đổi thưởng */}
                  <div
                    onClick={() => setRewardSubTab('VOUCHERS')}
                    className={cn(
                      'p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between',
                      rewardSubTab === 'VOUCHERS'
                        ? 'bg-emerald-50/80 border-emerald-500 shadow-md ring-2 ring-emerald-500/20'
                        : 'bg-white border-slate-200/90 shadow-xs hover:border-slate-300'
                    )}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={cn(
                        'w-12 h-12 rounded-2xl flex items-center justify-center shrink-0',
                        rewardSubTab === 'VOUCHERS' ? 'bg-emerald-500 text-white shadow-xs' : 'bg-slate-100 text-slate-500'
                      )}>
                        <Gift className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">1. Voucher đổi thưởng</h4>
                        <p className="text-xs text-slate-500 mt-0.5">Dùng điểm đổi mã ưu đãi giảm giá</p>
                      </div>
                    </div>
                    <span className={cn(
                      'text-xs font-extrabold px-2.5 py-1 rounded-full',
                      rewardSubTab === 'VOUCHERS' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                    )}>
                      {vouchers.length} voucher
                    </span>
                  </div>

                  {/* Thẻ 2: Lịch sử đổi thưởng */}
                  <div
                    onClick={() => setRewardSubTab('HISTORY')}
                    className={cn(
                      'p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between',
                      rewardSubTab === 'HISTORY'
                        ? 'bg-emerald-50/80 border-emerald-500 shadow-md ring-2 ring-emerald-500/20'
                        : 'bg-white border-slate-200/90 shadow-xs hover:border-slate-300'
                    )}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={cn(
                        'w-12 h-12 rounded-2xl flex items-center justify-center shrink-0',
                        rewardSubTab === 'HISTORY' ? 'bg-emerald-500 text-white shadow-xs' : 'bg-slate-100 text-slate-500'
                      )}>
                        <History className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">2. Lịch sử đổi thưởng</h4>
                        <p className="text-xs text-slate-500 mt-0.5">Voucher bạn đã quy đổi &amp; sử dụng</p>
                      </div>
                    </div>
                    <span className={cn(
                      'text-xs font-extrabold px-2.5 py-1 rounded-full',
                      rewardSubTab === 'HISTORY' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                    )}>
                      {redeemedVouchersList.length} đã đổi
                    </span>
                  </div>
                </div>

                {/* THỂ HIỆN NỘI DUNG TƯƠNG ỨNG CỦA MỖI THẺ CHỨC NĂNG */}

                {/* SUB-VIEW 1: VOUCHER ĐỔI THƯỞNG */}
                {rewardSubTab === 'VOUCHERS' && (
                  <div className="space-y-6 animate-in fade-in duration-200">
                    <Card className="bg-white border-slate-200/90 rounded-2xl shadow-xs p-6 space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <div className="flex items-center gap-2">
                          <Gift className="w-5 h-5 text-emerald-600" />
                          <h4 className="text-base font-bold text-slate-900">Danh mục Voucher đổi thưởng</h4>
                        </div>
                        <span className="text-xs text-slate-500">
                          Điểm của bạn: <strong className="text-amber-700">{pointsBalance.toLocaleString('vi-VN')} điểm</strong>
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {vouchers.map((voucher) => {
                          const canAfford = pointsBalance >= voucher.pointsCost;

                          return (
                            <div
                              key={voucher.id}
                              className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                                voucher.isRedeemed
                                  ? 'bg-slate-50/90 border-slate-200'
                                  : canAfford
                                  ? 'bg-white border-emerald-300 shadow-xs hover:border-emerald-500 hover:shadow-md'
                                  : 'bg-white border-slate-200 opacity-70'
                              }`}
                            >
                              <div>
                                <div className="flex items-start justify-between gap-2 mb-2">
                                  <div>
                                    <h5 className="text-sm font-bold text-slate-900 leading-snug">{voucher.title}</h5>
                                    <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">{voucher.discountText}</p>
                                  </div>
                                  <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 shrink-0">
                                    {voucher.category === 'MEMBERSHIP' ? 'Gói tập' : voucher.category === 'AMENITY' ? 'Tiện ích' : 'Dịch vụ'}
                                  </span>
                                </div>

                                <p className="text-xs text-slate-500 leading-relaxed mb-2.5">{voucher.condition}</p>
                                <p className="text-[11px] text-slate-400">
                                  Hạn sử dụng: <strong className="text-slate-600">{voucher.expiresAt}</strong>
                                </p>
                              </div>

                              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 text-xs font-black text-amber-700">
                                  <Award className="w-4 h-4 text-amber-600" />
                                  <span>{voucher.pointsCost} điểm</span>
                                </div>

                                {voucher.isRedeemed ? (
                                  <div className="flex items-center gap-1.5">
                                    <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                                      Đã đổi ({voucher.code})
                                    </span>
                                  </div>
                                ) : (
                                  <Button
                                    variant="primary"
                                    size="sm"
                                    disabled={!canAfford}
                                    onClick={() => setRedeemConfirmVoucher(voucher)}
                                    className={`text-xs font-bold cursor-pointer ${
                                      canAfford ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : ''
                                    }`}
                                  >
                                    {canAfford ? 'Đổi voucher' : 'Chưa đủ điểm'}
                                  </Button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </Card>

                    {/* Banner quy trình cộng điểm */}
                    <Card className="bg-slate-50 border-slate-200/80 p-5 rounded-2xl shadow-xs space-y-2">
                      <div className="flex items-center gap-2 text-slate-800 font-bold text-xs sm:text-sm">
                        <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Chính sách tích điểm tự động của GymPilot:</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Mỗi buổi tập sau khi được Huấn luyện viên (PT) điểm danh xác nhận tham gia thực tế sẽ tự động tích lũy <strong>+30 điểm thưởng</strong>. Điểm có giá trị quy đổi trực tiếp thành mã giảm giá khi đăng ký hoặc gia hạn gói tập.
                      </p>
                    </Card>
                  </div>
                )}

                {/* SUB-VIEW 2: LỊCH SỬ ĐỔI THƯỞNG */}
                {rewardSubTab === 'HISTORY' && (
                  <div className="space-y-6 animate-in fade-in duration-200">
                    <Card className="bg-white border-slate-200/90 rounded-2xl shadow-xs p-6 space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <div className="flex items-center gap-2">
                          <History className="w-5 h-5 text-emerald-600" />
                          <h4 className="text-base font-bold text-slate-900">Lịch sử đổi thưởng của bạn</h4>
                        </div>
                        <span className="text-xs text-slate-500">
                          Tổng số: <strong>{redeemedVouchersList.length} phần thưởng đã đổi</strong>
                        </span>
                      </div>

                      {redeemedVouchersList.length === 0 ? (
                        <div className="text-center py-12 text-slate-500 text-xs space-y-3">
                          <p>Bạn chưa có lịch sử đổi thưởng nào.</p>
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => setRewardSubTab('VOUCHERS')}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                          >
                            Xem voucher để đổi điểm ngay
                          </Button>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {redeemedVouchersList.map((voucher) => (
                            <div
                              key={voucher.id}
                              onClick={() => setSelectedVoucherDetail(voucher)}
                              className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-300 hover:bg-white hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-3"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-mono text-slate-400">
                                      Mã đổi: {voucher.redemptionCode || 'RED-2026-001'}
                                    </span>
                                    <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-100 text-emerald-800">
                                      {voucher.status === 'USED' ? 'Đã sử dụng' : 'Chưa sử dụng'}
                                    </span>
                                  </div>
                                  <h5 className="text-sm font-bold text-slate-900 mt-1">{voucher.title}</h5>
                                  <p className="text-xs text-slate-500 mt-0.5">{voucher.condition}</p>
                                </div>
                                <span className="text-xs font-extrabold text-amber-600 shrink-0">
                                  -{voucher.pointsCost} điểm
                                </span>
                              </div>

                              <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs">
                                <div>
                                  <span className="text-slate-400 text-[11px] block">Mã voucher:</span>
                                  <span className="font-mono font-bold text-slate-900 text-sm">{voucher.code}</span>
                                </div>

                                <div className="flex items-center gap-2">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleCopy(voucher.code);
                                    }}
                                    className="text-xs"
                                  >
                                    {copiedCode === voucher.code ? 'Đã chép' : 'Sao chép'}
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedVoucherDetail(voucher);
                                    }}
                                    className="text-xs text-emerald-700"
                                  >
                                    Xem chi tiết
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </Card>

                    {/* Nhật ký biến động điểm */}
                    <Card className="bg-white border-slate-200/90 rounded-2xl shadow-xs overflow-hidden">
                      <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">Nhật ký biến động điểm thưởng</h4>
                          <p className="text-xs text-slate-500">Lịch sử tích lũy từ ca tập và khấu trừ khi đổi quà</p>
                        </div>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold">
                            <tr>
                              <th className="py-2.5 px-4">Thời gian</th>
                              <th className="py-2.5 px-4">Nội dung</th>
                              <th className="py-2.5 px-4 text-right">Biến động</th>
                              <th className="py-2.5 px-4 text-center">Trạng thái</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {pointTransactions.map((tx) => (
                              <tr key={tx.id} className="hover:bg-slate-50/70">
                                <td className="py-3 px-4 text-slate-500 font-mono text-[11px]">{tx.date}</td>
                                <td className="py-3 px-4">
                                  <p className="font-bold text-slate-900">{tx.title}</p>
                                  <p className="text-[11px] text-slate-400">{tx.trainerOrSource}</p>
                                </td>
                                <td className="py-3 px-4 text-right font-black">
                                  <span className={tx.points > 0 ? 'text-emerald-600' : 'text-red-500'}>
                                    {tx.points > 0 ? `+${tx.points}` : tx.points} điểm
                                  </span>
                                </td>
                                <td className="py-3 px-4 text-center">
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
                                    Thành công
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </Card>
                  </div>
                )}
              </div>
            )}

            {/* 6. THANH TOÁN (Có tích hợp xem Chi tiết đơn hàng qua PaymentDetailModal) */}
            {activeTab === 'payments' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* Total Spent Stat Card */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Card className="bg-white border-slate-200/90 p-5 rounded-2xl shadow-xs sm:col-span-2">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Tổng chi tiêu tích lũy
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                      {formatVND(totalSpent)}
                    </h3>
                    <p className="text-[11px] text-emerald-600 font-medium mt-1">
                      Toàn bộ hóa đơn gói tập và dịch vụ phát sinh tại GymPilot
                    </p>
                  </Card>

                  <Card className="bg-white border-slate-200/90 p-5 rounded-2xl shadow-xs flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Số lượng giao dịch
                      </p>
                      <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                        {paymentTransactionsData.length} hóa đơn
                      </h3>
                    </div>
                    <span className="text-[10px] text-slate-400">Đã cập nhật theo thời gian thực</span>
                  </Card>
                </div>

                {/* Payments Table Card */}
                <Card className="bg-white border-slate-200/90 rounded-2xl shadow-xs overflow-hidden">
                  <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Danh sách hóa đơn thanh toán</h3>
                      <p className="text-xs text-slate-500">Nhấn vào hàng bất kỳ để xem chi tiết đơn hàng và in hóa đơn</p>
                    </div>

                    {/* Filter tabs */}
                    <div className="flex items-center gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-200 text-xs">
                      <button
                        onClick={() => setPaymentStatusFilter('ALL')}
                        className={cn(
                          'px-3 py-1 rounded-lg font-semibold transition-colors cursor-pointer',
                          paymentStatusFilter === 'ALL'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-500 hover:text-slate-800'
                        )}
                      >
                        Tất cả ({paymentTransactionsData.length})
                      </button>
                      <button
                        onClick={() => setPaymentStatusFilter('COMPLETED')}
                        className={cn(
                          'px-3 py-1 rounded-lg font-semibold transition-colors cursor-pointer',
                          paymentStatusFilter === 'COMPLETED'
                            ? 'bg-white text-emerald-700 shadow-xs font-bold'
                            : 'text-slate-500 hover:text-slate-800'
                        )}
                      >
                        Thành công
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-500 uppercase tracking-wider font-semibold">
                        <tr>
                          <th className="py-3 px-4">Mã giao dịch</th>
                          <th className="py-3 px-4">Tên gói / Nội dung</th>
                          <th className="py-3 px-4">Ngày thanh toán</th>
                          <th className="py-3 px-4">Phương thức</th>
                          <th className="py-3 px-4 text-right">Số tiền</th>
                          <th className="py-3 px-4 text-center">Trạng thái</th>
                          <th className="py-3 px-4 text-right">Thao tác</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        {filteredPayments.map((p, idx) => {
                          const orderDetail: PaymentOrderDetail = {
                            id: p.id,
                            code: p.code,
                            orderCode: `ORD-2025-00${idx + 1}`,
                            planName: p.planName,
                            planType: p.planName.includes('PT') ? 'Gói Huấn Luyện Viên 1:1' : 'Gói Hội Viên',
                            duration: p.planName.includes('3 Tháng') ? '90 ngày' : '30 ngày',
                            amount: p.amount,
                            originalAmount: p.amount + (idx === 0 ? 100000 : 0),
                            discountAmount: idx === 0 ? 100000 : 0,
                            voucherCode: idx === 0 ? 'GP-DISCOUNT-100K' : undefined,
                            date: p.date,
                            paidAt: `${p.date} 09:30`,
                            method: p.method,
                            status: p.status,
                            customerName: fullName,
                            customerEmail: email,
                            customerPhone: phone,
                          };

                          return (
                            <tr
                              key={p.id}
                              onClick={() => setSelectedPaymentOrder(orderDetail)}
                              className="hover:bg-slate-50/80 transition-colors cursor-pointer"
                            >
                              <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                                {p.code}
                              </td>
                              <td className="py-3.5 px-4 font-medium text-slate-900">
                                {p.planName}
                              </td>
                              <td className="py-3.5 px-4 text-slate-500">{p.date}</td>
                              <td className="py-3.5 px-4">
                                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-[10px] font-bold">
                                  {p.method}
                                </span>
                              </td>
                              <td className="py-3.5 px-4 text-right font-extrabold text-emerald-600">
                                {formatVND(p.amount)}
                              </td>
                              <td className="py-3.5 px-4 text-center">
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                  Hoàn thành
                                </span>
                              </td>
                              <td className="py-3.5 px-4 text-right">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedPaymentOrder(orderDetail);
                                  }}
                                  leftIcon={<Eye className="w-3.5 h-3.5 text-emerald-600" />}
                                  className="text-xs text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                                >
                                  Chi tiết
                                </Button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </div>
            )}

            {/* 7. LỊCH SỬ GIAO DỊCH */}
            {activeTab === 'transactions' && (
              <Card className="bg-white border-slate-200/90 rounded-2xl shadow-xs p-6 space-y-4 animate-in fade-in duration-200">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Lịch sử giao dịch chi tiết</h3>
                    <p className="text-xs text-slate-500">Tra cứu toàn bộ biến động tài khoản và hóa đơn điện tử</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {paymentTransactionsData.map((tx, idx) => {
                    const orderDetail: PaymentOrderDetail = {
                      id: tx.id,
                      code: tx.code,
                      orderCode: `ORD-2025-00${idx + 1}`,
                      planName: tx.planName,
                      amount: tx.amount,
                      date: tx.date,
                      method: tx.method,
                      status: tx.status,
                      customerName: fullName,
                      customerEmail: email,
                      customerPhone: phone,
                    };

                    return (
                      <div
                        key={tx.id}
                        onClick={() => setSelectedPaymentOrder(orderDetail)}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-emerald-300 hover:bg-white transition-all cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700">
                            <Receipt className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 text-xs sm:text-sm">{tx.planName}</p>
                            <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                              Mã: {tx.code} • Ngày: {tx.date} • Cổng: {tx.method}
                            </p>
                          </div>
                        </div>

                        <div className="text-left sm:text-right">
                          <p className="font-extrabold text-slate-900 text-sm sm:text-base">
                            {formatVND(tx.amount)}
                          </p>
                          <span className="text-[10px] font-bold text-emerald-600 uppercase">
                            Xem hóa đơn →
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            )}

            {/* 8. LỊCH TẬP CỦA TÔI */}
            {activeTab === 'schedule' && (
              <Card className="bg-white border-slate-200/90 rounded-2xl shadow-xs p-6 space-y-4 animate-in fade-in duration-200">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Lịch tập sắp tới</h3>
                    <p className="text-xs text-slate-500">Các buổi tập đã được xác nhận giữ chỗ của bạn</p>
                  </div>
                  <Link
                    to="/member/schedule"
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-700"
                  >
                    Mở trang Lịch tập đầy đủ →
                  </Link>
                </div>

                <div className="space-y-3">
                  {upcomingClassesData.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-200 shrink-0">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{item.title}</h4>
                          <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">
                            {item.dayOfWeek}, {item.date} ({item.time})
                          </p>
                          <p className="text-[11px] text-slate-400">{item.trainer}</p>
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* 9. LỊCH SỬ THAM GIA LỚP */}
            {activeTab === 'history' && (
              <Card className="bg-white border-slate-200/90 rounded-2xl shadow-xs p-6 space-y-4 animate-in fade-in duration-200">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Lịch sử điểm danh (Check-in)</h3>
                    <p className="text-xs text-slate-500">Các buổi tập bạn đã đến phòng tập và hoàn thành</p>
                  </div>
                  <span className="text-xs font-bold text-slate-500">
                    {checkInHistoryData.length} lần điểm danh
                  </span>
                </div>

                <div className="space-y-3">
                  {checkInHistoryData.map((chk) => (
                    <div
                      key={chk.id}
                      className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100/60 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900">{chk.className}</p>
                          <p className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                            <span className="flex items-center gap-1 font-medium">
                              <Calendar className="w-3 h-3 text-slate-400" />
                              {chk.date} - {chk.time}
                            </span>
                            <span>•</span>
                            <span>{chk.location}</span>
                          </p>
                        </div>
                      </div>

                      <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 font-mono text-[10px] font-bold">
                        {chk.method}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </main>
        </div>
      </div>

      {/* MODAL 1: Xác nhận Đổi Voucher */}
      {redeemConfirmVoucher && (
        <Modal
          isOpen={Boolean(redeemConfirmVoucher)}
          onClose={() => setRedeemConfirmVoucher(null)}
          title="Xác nhận đổi voucher ưu đãi"
          description={`Quy đổi voucher "${redeemConfirmVoucher.title}" bằng điểm thưởng`}
          maxWidth="md"
        >
          <div className="space-y-4 pt-2 text-xs">
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800">Số điểm cần sử dụng:</span>
                <span className="text-base font-black text-amber-700">{redeemConfirmVoucher.pointsCost} điểm</span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Số dư điểm hiện tại:</span>
                <span className="font-bold">{pointsBalance.toLocaleString('vi-VN')} điểm</span>
              </div>
              <div className="flex items-center justify-between text-slate-600 border-t border-amber-200/80 pt-1.5">
                <span>Số dư điểm còn lại sau đổi:</span>
                <span className="font-bold text-emerald-700">
                  {(pointsBalance - redeemConfirmVoucher.pointsCost).toLocaleString('vi-VN')} điểm
                </span>
              </div>
            </div>

            <div className="space-y-1 text-slate-600">
              <p>Mã voucher áp dụng: <strong className="text-slate-900 font-mono">{redeemConfirmVoucher.code}</strong></p>
              <p>Ưu đãi: <strong className="text-emerald-700">{redeemConfirmVoucher.discountText}</strong></p>
              <p>Điều kiện: <span>{redeemConfirmVoucher.condition}</span></p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setRedeemConfirmVoucher(null)}
                className="text-xs"
              >
                Hủy bỏ
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleRedeemVoucher(redeemConfirmVoucher)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
              >
                Xác nhận đổi ngay
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* MODAL 2: Chi tiết Voucher đã đổi */}
      {selectedVoucherDetail && (
        <Modal
          isOpen={Boolean(selectedVoucherDetail)}
          onClose={() => setSelectedVoucherDetail(null)}
          title="Chi tiết Voucher hội viên"
          description={`Mã ưu đãi: ${selectedVoucherDetail.code}`}
          maxWidth="md"
        >
          <div className="space-y-4 pt-1 text-xs">
            {/* Voucher Card Graphic */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-800 via-slate-900 to-teal-900 text-white space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-400 text-slate-950">
                  {selectedVoucherDetail.discountText}
                </span>
                <span className="text-[11px] text-emerald-200">GymPilot Rewards</span>
              </div>

              <div>
                <h3 className="text-base font-extrabold text-white">{selectedVoucherDetail.title}</h3>
                <p className="text-xs text-emerald-100/80 mt-1">{selectedVoucherDetail.condition}</p>
              </div>

              <div className="pt-3 border-t border-white/20 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block">Mã code:</span>
                  <span className="font-mono font-black text-lg text-amber-300 tracking-wider">
                    {selectedVoucherDetail.code}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopy(selectedVoucherDetail.code)}
                  className="bg-white/10 hover:bg-white/20 text-white border-white/30 text-xs font-bold"
                >
                  {copiedCode === selectedVoucherDetail.code ? 'Đã sao chép' : 'Sao chép mã'}
                </Button>
              </div>
            </div>

            <div className="space-y-2 text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p className="font-bold text-slate-800">Hướng dẫn sử dụng voucher:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Nhập mã voucher tại bước thanh toán gia hạn gói tập trực tuyến.</li>
                <li>Hoặc đưa mã code này cho nhân viên lễ tân khi thanh toán tại quầy cơ sở.</li>
                <li>Hạn sử dụng voucher đến hết ngày <strong>{selectedVoucherDetail.expiresAt}</strong>.</li>
              </ul>
            </div>

            <div className="pt-2 flex justify-end">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setSelectedVoucherDetail(null)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
              >
                Đóng
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* MODAL 3: Chi tiết đơn hàng thanh toán */}
      <PaymentDetailModal
        isOpen={Boolean(selectedPaymentOrder)}
        onClose={() => setSelectedPaymentOrder(null)}
        order={selectedPaymentOrder}
      />
    </div>
  );
};

export default MemberProfilePage;
