import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Layers,
  Calendar,
  CreditCard,
  Crown,
  ArrowLeft,
  CheckCircle2,
  RefreshCw,
  Eye,
  ShieldCheck,
} from 'lucide-react';
import { formatVND } from '@/lib/utils';
import {
  memberUserProfileData,
  paymentTransactionsData,
} from '@/features/member/data';
import {
  Card,
  Button,
  Badge,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui';
import { PaymentDetailModal, type PaymentOrderDetail } from './components/PaymentDetailModal';

export interface MyMembershipPageProps {
  defaultTab?: 'plans' | 'payments';
}

export const MyMembershipPage: React.FC<MyMembershipPageProps> = ({ defaultTab }) => {
  const location = useLocation();
  const isPaymentRoute = location.pathname.includes('/payments') || defaultTab === 'payments';
  const [activeTab, setActiveTab] = useState<'plans' | 'payments'>(
    isPaymentRoute ? 'payments' : 'plans'
  );

  useEffect(() => {
    if (location.pathname.includes('/payments')) {
      setActiveTab('payments');
    } else if (location.pathname.includes('/my-membership')) {
      setActiveTab('plans');
    }
  }, [location.pathname]);

  const user = memberUserProfileData;
  const { membership } = user;

  const [renewNotice, setRenewNotice] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<PaymentOrderDetail | null>(null);

  const handleRenewClick = () => {
    setRenewNotice(
      'Yêu cầu gia hạn đã được ghi nhận thành công. Bạn có thể thanh toán trực tuyến hoặc thanh toán tại quầy lễ tân để kích hoạt ngay thời hạn mới.'
    );
  };

  // Enriched payment order items for detail modal
  const paymentOrders: PaymentOrderDetail[] = paymentTransactionsData.map((item, idx) => ({
    id: item.id,
    code: item.code,
    orderCode: `ORD-2025-00${idx + 1}`,
    planName: item.planName,
    planType: item.planName.includes('PT') ? 'Gói Huấn Luyện Viên 1:1' : 'Gói Hội Viên Toàn Diện',
    duration: item.planName.includes('3 Tháng') ? '90 ngày' : '30 ngày',
    totalSessions: item.planName.includes('PT') ? 5 : 30,
    amount: item.amount,
    originalAmount: item.amount + (idx === 0 ? 100000 : 0),
    discountAmount: idx === 0 ? 100000 : 0,
    voucherCode: idx === 0 ? 'GP-DISCOUNT-100K' : undefined,
    date: item.date,
    paidAt: `${item.date} 09:30`,
    method: item.method,
    status: item.status,
    customerName: user.fullName,
    customerEmail: user.email,
    customerPhone: user.phone,
  }));

  return (
    <div className="w-full bg-[#f8fafc] text-slate-800 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-emerald-600 hover:bg-slate-50 transition-colors shadow-xs"
              aria-label="Về trang chủ"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  {activeTab === 'payments' ? 'Lịch sử thanh toán & Hóa đơn' : 'Gói tập & Quyền lợi hội viên'}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                  {membership.type}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {activeTab === 'payments'
                  ? 'Theo dõi biên lai giao dịch, hóa đơn chi tiết và trạng thái thanh toán gói tập'
                  : 'Quản lý quyền lợi thẻ hội viên GymPilot, theo dõi số buổi và gia hạn gói tập'}
              </p>
            </div>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={handleRenewClick}
            leftIcon={<RefreshCw className="w-4 h-4" />}
            className="bg-emerald-500 hover:bg-emerald-600 text-white shadow-xs font-semibold text-xs"
          >
            Gia hạn gói tập
          </Button>
        </div>

        {renewNotice && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center justify-between gap-3 shadow-xs animate-in fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{renewNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setRenewNotice(null)}
              className="text-emerald-700 hover:text-emerald-900 font-bold text-xs"
            >
              ✕
            </button>
          </div>
        )}

        {/* View Switcher Sub-tabs */}
        <div className="flex items-center gap-2 bg-slate-100/80 p-1.5 rounded-2xl w-fit border border-slate-200/80">
          <Link
            to="/member/my-membership"
            onClick={() => setActiveTab('plans')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'plans'
                ? 'bg-white text-emerald-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Gói tập hiện tại</span>
          </Link>
          <Link
            to="/member/payments"
            onClick={() => setActiveTab('payments')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'payments'
                ? 'bg-white text-emerald-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>Lịch sử thanh toán &amp; Hóa đơn</span>
          </Link>
        </div>

        {/* 1. GÓI TẬP CỦA TÔI VIEW */}
        {activeTab === 'plans' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Top Cards Grid: Active Card + Perks */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Thẻ Gói Tập Nổi Bật (2 Cols) */}
              <div className="lg:col-span-2 relative rounded-3xl bg-gradient-to-br from-emerald-900 via-slate-900 to-teal-950 text-white p-6 sm:p-8 border border-emerald-500/40 shadow-xl flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                      <Crown className="w-3.5 h-3.5" />
                      <span>{membership.status}</span>
                    </div>
                    <span className="text-xs text-emerald-200 font-medium">
                      Mã hội viên: <strong className="text-white font-mono">{user.id}</strong>
                    </span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      {membership.type}
                    </h2>
                    <p className="text-xs text-emerald-100/80 mt-1 max-w-lg leading-relaxed">
                      Toàn quyền trải nghiệm các lớp Yoga, Pilates, khu vực tập Gym chuyên sâu và tiện ích xông hơi phục hồi 5 sao tại GymPilot.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                      <span className="text-[10px] text-slate-400 uppercase font-bold">Ngày bắt đầu</span>
                      <p className="text-xs font-bold text-white mt-0.5">{membership.startDate}</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                      <span className="text-[10px] text-slate-400 uppercase font-bold">Ngày hết hạn</span>
                      <p className="text-xs font-bold text-white mt-0.5">{membership.expiresAt}</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                      <span className="text-[10px] text-slate-400 uppercase font-bold">Thời hạn còn lại</span>
                      <p className="text-xs font-black text-emerald-400 mt-0.5">{membership.daysLeft} ngày</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                      <span className="text-[10px] text-slate-400 uppercase font-bold">Số buổi đã tập</span>
                      <p className="text-xs font-black text-amber-300 mt-0.5">
                        {membership.sessionsUsed} / {membership.totalSessions} buổi
                      </p>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="relative z-10 pt-6">
                  <div className="flex justify-between text-xs text-emerald-200 mb-2 font-medium">
                    <span>Tiến độ chu kỳ gói</span>
                    <span>Đã tập {Math.round((membership.sessionsUsed / membership.totalSessions) * 100)}% số buổi</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-slate-950 border border-emerald-900 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500"
                      style={{ width: `${Math.round((membership.sessionsUsed / membership.totalSessions) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Thẻ Quyền Lợi Gói Tập (1 Col) */}
              <Card className="bg-white border-slate-200/90 rounded-3xl p-6 flex flex-col justify-between shadow-xs">
                <div>
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
                    <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 tracking-tight">
                      Đặc quyền gói tập
                    </h3>
                  </div>

                  <ul className="space-y-3 text-xs text-slate-600 mb-6">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Không giới hạn giờ tập Gym &amp; Cardio</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Được đặt lịch tất cả lớp Yoga &amp; Pilates</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Tủ đồ cá nhân thông minh &amp; Khăn tập</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Đo chỉ số InBody miễn phí định kỳ</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2 pt-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleRenewClick}
                    className="w-full justify-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 rounded-xl shadow-xs"
                  >
                    Gia hạn gói tập này
                  </Button>
                  <Link
                    to="/#plans"
                    className="w-full inline-flex items-center justify-center gap-1 py-2 text-xs font-semibold text-slate-600 hover:text-emerald-700 transition-colors"
                  >
                    <span>Khám phá thêm các gói tập khác →</span>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* 2. LỊCH SỬ THANH TOÁN VIEW (Bố trí riêng, bảng rộng rãi, xem chi tiết đơn hàng) */}
        {activeTab === 'payments' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                  <CreditCard className="w-5 h-5 text-emerald-600" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900 tracking-tight">
                    Lịch sử thanh toán &amp; Hóa đơn điện tử
                  </h3>
                  <p className="text-xs text-slate-500">
                    Nhấn vào bất kỳ giao dịch nào để xem chi tiết đơn hàng và in hóa đơn
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full self-start sm:self-auto">
                Tổng cộng: {paymentOrders.length} giao dịch
              </span>
            </div>

            <Card className="bg-white border-slate-200/90 rounded-2xl shadow-xs overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Mã hóa đơn</TableHead>
                    <TableHead>Gói tập / Dịch vụ</TableHead>
                    <TableHead>Số tiền</TableHead>
                    <TableHead>Ngày thanh toán</TableHead>
                    <TableHead>Phương thức</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead className="text-right">Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paymentOrders.map((item) => (
                    <TableRow
                      key={item.id}
                      onClick={() => setSelectedOrder(item)}
                      className="cursor-pointer hover:bg-slate-50/80 transition-colors"
                    >
                      <TableCell className="font-mono font-bold text-slate-900">
                        {item.code}
                      </TableCell>
                      <TableCell>
                        <p className="font-semibold text-slate-900 text-xs">{item.planName}</p>
                        <p className="text-[11px] text-slate-400">{item.duration}</p>
                      </TableCell>
                      <TableCell className="font-extrabold text-emerald-600 text-xs">
                        {formatVND(item.amount)}
                      </TableCell>
                      <TableCell className="text-slate-500 text-xs">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>{item.date}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold">
                          {item.method === 'BANK_TRANSFER'
                            ? 'Chuyển khoản'
                            : item.method === 'MOMO'
                            ? 'Ví MoMo'
                            : 'Tiền mặt'}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant="success" size="sm">
                          Thành công
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedOrder(item);
                          }}
                          leftIcon={<Eye className="w-3.5 h-3.5 text-emerald-600" />}
                          className="text-xs text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                        >
                          Chi tiết
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        )}
      </div>

      {/* Modal Chi tiết đơn hàng thanh toán */}
      <PaymentDetailModal
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        order={selectedOrder}
      />
    </div>
  );
};

export default MyMembershipPage;
