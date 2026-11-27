import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  User,
  MapPin,
  CheckCircle2,
  ArrowLeft,
  Plus,
  CalendarCheck,
  History,
  XCircle,
  Sparkles,
  AlertTriangle,
} from 'lucide-react';
import { authStorage } from '@/lib/auth';
import { Card, Button, Modal } from '@/components/ui';

export interface RegisteredClass {
  id: string;
  classId: string;
  title: string;
  category: 'YOGA' | 'PILATES' | 'HIIT' | 'GYM';
  trainer: string;
  date: string;
  dayOfWeek: string;
  time: string;
  room: string;
  status: 'CONFIRMED' | 'ATTENDED' | 'CANCELLED';
  image: string;
  bookingCode: string;
}

const initialRegisteredClasses: RegisteredClass[] = [
  {
    id: 'reg-1',
    classId: 'sc-1',
    title: 'Yoga Flow Buổi Sáng',
    category: 'YOGA',
    trainer: 'HLV Nguyễn Thảo',
    date: '18/11/2026',
    dayOfWeek: 'Thứ Tư',
    time: '06:30 - 07:30',
    room: 'Studio A (Lầu 2)',
    status: 'CONFIRMED',
    image: '/images/class-yoga-real.jpg',
    bookingCode: 'BK-YOGA-092',
  },
  {
    id: 'reg-2',
    classId: 'sc-2',
    title: 'Pilates Core & Toning',
    category: 'PILATES',
    trainer: 'HLV Hoàng Minh',
    date: '19/11/2026',
    dayOfWeek: 'Thứ Năm',
    time: '17:30 - 18:30',
    room: 'Studio B (Lầu 3)',
    status: 'CONFIRMED',
    image: '/images/class-pilates-real.jpg',
    bookingCode: 'BK-PILA-114',
  },
  {
    id: 'reg-3',
    classId: 'sc-3',
    title: 'HIIT Fat Burn Sức Mạnh',
    category: 'HIIT',
    trainer: 'HLV Lê Dũng',
    date: '15/11/2026',
    dayOfWeek: 'Chủ Nhật',
    time: '19:00 - 20:00',
    room: 'Khu Functional Studio',
    status: 'ATTENDED',
    image: '/images/class-hiit-real.jpg',
    bookingCode: 'BK-HIIT-055',
  },
  {
    id: 'reg-4',
    classId: 'sc-4',
    title: 'Hatha Yoga Cân Bằng Thân Tâm',
    category: 'YOGA',
    trainer: 'HLV Nguyễn Thảo',
    date: '12/11/2026',
    dayOfWeek: 'Thứ Năm',
    time: '18:00 - 19:00',
    room: 'Studio A (Lầu 2)',
    status: 'ATTENDED',
    image: '/images/class-yoga-real.jpg',
    bookingCode: 'BK-YOGA-041',
  },
  {
    id: 'reg-5',
    classId: 'sc-5',
    title: 'Gym Strength & Hypertrophy',
    category: 'GYM',
    trainer: 'HLV Trần Bách',
    date: '08/11/2026',
    dayOfWeek: 'Chủ Nhật',
    time: '08:00 - 09:00',
    room: 'Tầng Gym Free Weights',
    status: 'CANCELLED',
    image: '/images/gympilot-equipment-3d.jpg',
    bookingCode: 'BK-GYM-018',
  },
];

export const SchedulePage: React.FC = () => {
  const token = authStorage.getToken();
  const isAuthenticated = Boolean(token);

  // Active filter tab: UPCOMING | HISTORY | ALL
  const [activeTab, setActiveTab] = useState<'UPCOMING' | 'HISTORY' | 'ALL'>('UPCOMING');
  const [classes, setClasses] = useState<RegisteredClass[]>(initialRegisteredClasses);
  const [cancellingClass, setCancellingClass] = useState<RegisteredClass | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Instant single-click filter evaluation with useMemo
  const filteredList = useMemo(() => {
    if (activeTab === 'UPCOMING') {
      return classes.filter((item) => item.status === 'CONFIRMED');
    }
    if (activeTab === 'HISTORY') {
      return classes.filter((item) => item.status === 'ATTENDED' || item.status === 'CANCELLED');
    }
    return classes;
  }, [activeTab, classes]);

  const upcomingCount = useMemo(() => classes.filter((c) => c.status === 'CONFIRMED').length, [classes]);
  const attendedCount = useMemo(() => classes.filter((c) => c.status === 'ATTENDED').length, [classes]);

  const handleCancelBooking = (item: RegisteredClass) => {
    setCancellingClass(item);
  };

  const confirmCancel = () => {
    if (!cancellingClass) return;
    setClasses((prev) =>
      prev.map((c) =>
        c.id === cancellingClass.id ? { ...c, status: 'CANCELLED' as const } : c
      )
    );
    setNotice(`Đã hủy thành công ca tập "${cancellingClass.title}". Suất tập đã được hoàn trả lại cho hệ thống.`);
    setCancellingClass(null);
    setTimeout(() => setNotice(null), 4000);
  };

  const getStatusBadge = (status: RegisteredClass['status']) => {
    switch (status) {
      case 'CONFIRMED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Đã đặt chỗ
          </span>
        );
      case 'ATTENDED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <CalendarCheck className="w-3.5 h-3.5 text-blue-600" />
            Đã hoàn thành
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
            <XCircle className="w-3.5 h-3.5 text-slate-500" />
            Đã hủy
          </span>
        );
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="w-full bg-[#f8fafc] text-slate-800 pb-16 min-h-[70vh] flex items-center justify-center">
        <div className="max-w-md w-full mx-auto p-6">
          <Card className="bg-white border-slate-200 text-center p-8 rounded-2xl shadow-sm space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <Calendar className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Yêu cầu đăng nhập</h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Bạn cần đăng nhập tài khoản hội viên GymPilot để theo dõi lịch tập cá nhân, ca tập đã đặt và lịch sử tham gia lớp học.
            </p>
            <div className="pt-2 flex flex-col gap-2.5">
              <Link
                to="/login"
                className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-xs transition-colors text-center"
              >
                Đăng nhập tài khoản
              </Link>
              <Link
                to="/member/class-booking"
                className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 text-center"
              >
                Xem các lớp đang mở đăng ký →
              </Link>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#f8fafc] text-slate-800 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* 1. Header Breadcrumb & Actions */}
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
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  Lịch tập của tôi
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                  {upcomingCount} ca sắp tới
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Theo dõi ca tập đã giữ chỗ, lịch sử rèn luyện và điểm danh cùng Huấn luyện viên
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/member/class-booking"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-xs shadow-emerald-500/20 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm lịch tập mới</span>
            </Link>
          </div>
        </div>

        {notice && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2 shadow-xs animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-semibold">{notice}</span>
          </div>
        )}

        {/* 2. Thống kê súc tích (3 Card cân đối, cùng chiều cao) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="bg-white border-slate-200/90 p-5 rounded-2xl shadow-xs flex items-center justify-between min-h-[110px]">
            <div>
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Ca tập sắp diễn ra</p>
              <h3 className="text-2xl font-black text-slate-900 mt-1">{upcomingCount} ca tập</h3>
              <p className="text-[11px] text-emerald-600 mt-1 font-semibold">Đã xác nhận chỗ tập</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Calendar className="w-6 h-6" />
            </div>
          </Card>

          <Card className="bg-white border-slate-200/90 p-5 rounded-2xl shadow-xs flex items-center justify-between min-h-[110px]">
            <div>
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Buổi tập đã hoàn thành</p>
              <h3 className="text-2xl font-black text-blue-600 mt-1">{attendedCount} buổi tập</h3>
              <p className="text-[11px] text-slate-500 mt-1 font-medium">Đã điểm danh cùng HLV</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <History className="w-6 h-6" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-700 to-teal-800 text-white p-5 rounded-2xl shadow-xs flex flex-col justify-between min-h-[110px]">
            <div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-md">
                <Sparkles className="w-3 h-3 text-emerald-200" />
                Lưu ý đến tập
              </span>
              <p className="text-[11px] text-white/95 mt-1.5 leading-snug font-medium">
                Có mặt trước giờ tập 10-15 phút để chuẩn bị và được HLV xác nhận điểm danh nhận +30 điểm thưởng.
              </p>
            </div>
          </Card>
        </div>

        {/* 3. Khu vực Bộ lọc Lịch tập (Single-click responsive tab bar) */}
        <div className="flex items-center justify-between gap-4 bg-white p-2 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setActiveTab('UPCOMING')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer select-none shrink-0 ${
                activeTab === 'UPCOMING'
                  ? 'bg-emerald-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Lịch tập sắp tới ({upcomingCount})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('HISTORY')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer select-none shrink-0 ${
                activeTab === 'HISTORY'
                  ? 'bg-emerald-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <History className="w-4 h-4" />
              <span>Lịch sử tham gia ({attendedCount})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('ALL')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer select-none shrink-0 ${
                activeTab === 'ALL'
                  ? 'bg-emerald-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Tất cả ({classes.length})</span>
            </button>
          </div>

          <span className="hidden sm:inline-block text-xs font-semibold text-slate-400 pr-3">
            Hiển thị: <strong>{filteredList.length} ca tập</strong>
          </span>
        </div>

        {/* 4. Danh sách Buổi tập (Hàng thẻ gọn gàng trên Desktop & Card dọc trên Mobile) */}
        {filteredList.length === 0 ? (
          <Card className="bg-white border-slate-200 p-12 text-center rounded-2xl shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Không có ca tập nào trong danh sách này</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              Bạn chưa có buổi tập nào phù hợp với bộ lọc này. Hãy bấm &quot;Thêm lịch tập mới&quot; để đặt ca tập phù hợp ngay hôm nay!
            </p>
            <Link
              to="/member/class-booking"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-xs mt-2"
            >
              <Plus className="w-4 h-4" />
              <span>Khám phá lịch lớp học</span>
            </Link>
          </Card>
        ) : (
          <div className="space-y-3.5">
            {filteredList.map((item) => (
              <Card
                key={item.id}
                className="bg-white border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-xs hover:border-slate-300 transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Left: Date Box + Thumbnail + Info */}
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                    {/* Date Box */}
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-2 text-center min-w-[62px] shrink-0">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        {item.dayOfWeek}
                      </span>
                      <span className="block text-base font-extrabold text-slate-900 leading-tight my-0.5">
                        {item.date}
                      </span>
                      <span className="block text-[9px] text-slate-400 font-medium">
                        2026
                      </span>
                    </div>

                    {/* Thumbnail with Category Pill */}
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-slate-200 shrink-0 bg-slate-100 shadow-2xs">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded-md bg-slate-900/80 text-[8px] font-black text-white uppercase backdrop-blur-xs">
                        {item.category}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        {getStatusBadge(item.status)}
                        <span className="text-[11px] font-mono font-semibold text-slate-400">
                          Mã: <strong className="text-slate-700">{item.bookingCode}</strong>
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug line-clamp-1">
                        {item.title}
                      </h3>

                      <div className="flex items-center gap-3 sm:gap-4 text-xs text-slate-500 flex-wrap pt-0.5">
                        <span className="flex items-center gap-1.5 font-semibold text-slate-800 whitespace-nowrap">
                          <Clock className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{item.time}</span>
                        </span>
                        <span className="flex items-center gap-1.5 whitespace-nowrap">
                          <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{item.trainer}</span>
                        </span>
                        <span className="flex items-center gap-1.5 whitespace-nowrap">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{item.room}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Actions & Status Detail */}
                  <div className="flex items-center justify-between lg:justify-end gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100 shrink-0">
                    {item.status === 'CONFIRMED' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleCancelBooking(item)}
                        className="text-xs text-red-600 hover:bg-red-50 hover:border-red-300 font-semibold cursor-pointer"
                      >
                        Hủy lịch tập
                      </Button>
                    )}

                    {item.status === 'ATTENDED' && (
                      <span className="text-xs text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                        <span>✓ Đã tích lũy +30 điểm</span>
                      </span>
                    )}

                    {item.status === 'CANCELLED' && (
                      <span className="text-xs text-slate-500 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-xl font-medium">
                        Đã hoàn lại suất tập
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Cancel Booking Confirmation Modal */}
      {cancellingClass && (
        <Modal
          isOpen={Boolean(cancellingClass)}
          onClose={() => setCancellingClass(null)}
          title="Xác nhận hủy lịch tập"
          description={`Bạn có chắc chắn muốn hủy lịch tham gia ca tập "${cancellingClass.title}" không?`}
          maxWidth="md"
        >
          <div className="space-y-4 pt-2">
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold">Lưu ý về quy định hủy lịch:</p>
                <p className="text-amber-800 leading-relaxed">
                  Suất tập đã đặt (Mã: <strong>{cancellingClass.bookingCode}</strong>) lúc <strong>{cancellingClass.time} ({cancellingClass.date})</strong> sẽ được hoàn trả cho hệ thống để các học viên khác có thể đăng ký.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCancellingClass(null)}
                className="text-xs"
              >
                Giữ lại lịch tập
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={confirmCancel}
                className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
              >
                Xác nhận hủy
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default SchedulePage;
