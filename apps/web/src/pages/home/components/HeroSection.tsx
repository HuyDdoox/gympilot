import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Flame,
  UserPlus,
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white border border-emerald-900/60 shadow-2xl">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 px-6 sm:px-8 lg:px-12 py-10 lg:py-14">
        {/* Desktop 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: 7 Cols on Desktop - Crisp Copy & Immediate CTAs */}
          <div className="lg:col-span-7 space-y-5">
            {/* Top Brand Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Tổ Hợp Thể Thao &amp; Phục Hồi Boutique</span>
            </div>

            {/* Concise Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.18]">
              Nâng Tầm Thể Chất &amp; Vóc Dáng <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">
                Đẳng Cấp Thượng Lưu
              </span>{' '}
              Cùng GymPilot
            </h1>

            {/* Subtitle / Description */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl font-normal">
              Trải nghiệm tập luyện Gym, Yoga, Pilates chuẩn quốc tế với HLV 1:1 tận tâm và đặc quyền xông hơi Sauna &amp; Steam bath phục hồi toàn diện.
            </p>

            {/* Action Buttons: Direct and Placed Immediately Below Copy */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to="/member/class-booking"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-500/30 transition-all transform hover:scale-[1.02] active:scale-95 cursor-pointer"
              >
                <span>Khám phá lớp học</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#plans"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm transition-all cursor-pointer"
              >
                <span>Bảng giá gói tập</span>
              </a>

              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-emerald-950/80 hover:bg-emerald-900/80 border border-emerald-500/40 text-emerald-200 font-bold text-xs sm:text-sm transition-all cursor-pointer"
              >
                <UserPlus className="w-4 h-4 text-emerald-400" />
                <span>Đăng ký hội viên</span>
              </Link>
            </div>

            {/* Social Proof Stats Strip */}
            <div className="pt-4 border-t border-slate-800/80 grid grid-cols-3 gap-4 max-w-md">
              <div>
                <div className="text-xl sm:text-2xl font-black text-white">2.500+</div>
                <div className="text-[11px] text-slate-400 font-medium">Hội viên tin chọn</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-white">45+</div>
                <div className="text-[11px] text-slate-400 font-medium">Lớp học mỗi tuần</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-emerald-400">99.2%</div>
                <div className="text-[11px] text-slate-400 font-medium">Hài lòng dịch vụ</div>
              </div>
            </div>
          </div>

          {/* Right Column: 5 Cols on Desktop - Crisp Real Photography Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-emerald-500/40 shadow-2xl group bg-slate-900">
              <img
                src="/images/gympilot-equipment-3d.jpg"
                alt="Không gian phòng tập GymPilot Boutique"
                className="w-full h-80 sm:h-96 lg:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Top Glass Badge */}
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/20 text-white text-xs font-bold shadow-lg">
                <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span>Tiêu Chuẩn Quốc Tế</span>
              </div>

              {/* Bottom Glass Info Card */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-emerald-500/30 text-white space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold text-white">GymPilot Boutique</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/30 text-emerald-300 border border-emerald-400/40">
                    Mở cửa 06:00 - 22:00
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  Đầy đủ phân khu Gym, Studio Yoga, máy Pilates Reformer và khu xông hơi Sauna cao cấp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
