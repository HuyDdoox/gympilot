import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, PhoneCall, UserPlus } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 text-white p-8 sm:p-12 border border-emerald-800/60 shadow-2xl">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Left: Inspiring Message */}
        <div className="space-y-3 max-w-2xl text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sẵn Sàng Cho Phiên Bản Khỏe Mạnh Nhất Của Bạn?</span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
            Gia Nhập Cộng Đồng Thể Thao GymPilot Ngay Hôm Nay
          </h3>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
            Tận hưởng không gian luyện tập boutique đẳng cấp, dịch vụ tận tâm và sự đồng hành của đội ngũ huấn luyện viên giàu kinh nghiệm.
          </p>
        </div>

        {/* Right: 3 CTAs */}
        <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3.5 shrink-0 z-10">
          <a
            href="#plans"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg shadow-emerald-500/25 transition-all transform hover:scale-[1.02] active:scale-95"
          >
            <span>Khám phá gói tập</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm transition-all"
          >
            <UserPlus className="w-4 h-4 text-emerald-300" />
            <span>Đăng ký thành viên</span>
          </Link>

          <a
            href="tel:19006868"
            className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white font-semibold text-xs sm:text-sm transition-all"
          >
            <PhoneCall className="w-4 h-4 text-emerald-400" />
            <span>Hotline: 1900 6868</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
