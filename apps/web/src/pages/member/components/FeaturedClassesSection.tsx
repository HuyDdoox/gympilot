import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, ArrowRight, CalendarDays } from 'lucide-react';
import { useFeaturedClasses } from '@/features/member/hooks/useMemberData';
import { FeaturedClassCard } from './FeaturedClassCard';

export const FeaturedClassesSection: React.FC = () => {
  const { data: featuredClasses = [] } = useFeaturedClasses();

  return (
    <section id="classes" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">
            <Flame className="w-4 h-4 text-emerald-600 fill-emerald-500" />
            <span>Lớp Tập Nổi Bật Trong Tuần</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Các Lớp Học Nhóm Năng Động
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            Lịch tập đa dạng các khung giờ sáng, chiều, tối với giáo trình bài bản và huấn luyện viên theo sát từng học viên.
          </p>
        </div>

        <Link
          to="/member/class-booking"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors shrink-0 group"
        >
          <CalendarDays className="w-4 h-4" />
          <span>Xem toàn bộ lịch lớp</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* Desktop Multi-column Grid: Full-width 3 columns on Desktop, responsive on tablet/mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredClasses.map((item) => (
          <FeaturedClassCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedClassesSection;
