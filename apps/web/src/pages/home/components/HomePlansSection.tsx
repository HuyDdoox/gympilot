import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  Check,
  Crown,
  Sparkles,
  ArrowRight,
  Waves,
} from 'lucide-react';
import { membershipPlansData, type MembershipPlanItem } from '@/features/member/data';

type PlanFilterGroup = 'MONTHLY' | 'VIP_YEARLY' | 'SESSIONS';

export const HomePlansSection: React.FC = () => {
  // Default to MONTHLY so user sees 2 popular monthly plans right away without clutter
  const [filterCategory, setFilterCategory] = useState<PlanFilterGroup>('MONTHLY');
  const [hoveredPlanId, setHoveredPlanId] = useState<string | null>(null);
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);

  // Grouped filtering: strictly display only plans in selected group
  const filteredPlans = membershipPlansData.filter((plan) => {
    if (filterCategory === 'MONTHLY') {
      return plan.category === 'MONTHLY';
    }
    if (filterCategory === 'VIP_YEARLY') {
      return plan.category === 'VIP' || plan.category === 'YEARLY';
    }
    if (filterCategory === 'SESSIONS') {
      return plan.category === 'SESSIONS' || plan.category === 'WEEKLY' || plan.type === 'DROP_IN';
    }
    return false;
  });

  // Calculate which card is active: hovered takes precedence over selected
  const activePlanId = hoveredPlanId !== null ? hoveredPlanId : selectedPlanId;

  const formatPrice = (price?: number) => {
    if (!price) return 'Liên hệ';
    return `${price.toLocaleString('vi-VN')}đ`;
  };

  const getDurationLabel = (plan: MembershipPlanItem) => {
    if (plan.totalSessions) {
      return `/${plan.totalSessions} buổi (Hạn ${plan.durationDays} ngày)`;
    }
    if (plan.durationDays === 1) return '/buổi';
    if (plan.durationDays === 7) return '/tuần';
    if (plan.durationDays === 30) return '/tháng';
    if (plan.durationDays === 180) return '/6 tháng';
    if (plan.durationDays === 365) return '/năm';
    return plan.durationDays ? `/${plan.durationDays} ngày` : '';
  };

  return (
    <section id="plans" className="space-y-6">
      {/* Header & Filter Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">
            <Layers className="w-4 h-4 text-emerald-600" />
            <span>Biểu Phí &amp; Gói Tập Linh Hoạt</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Gói Tập Phù Hợp Cho Mọi Nhu Cầu
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            Lựa chọn gói tập phù hợp với mục tiêu thể lực của bạn. Chọn nhóm gói bên dưới để xem chi tiết quyền lợi và mức giá ưu đãi.
          </p>
        </div>

        {/* Filter Switcher: No "All" tab to prevent clutter */}
        <div className="inline-flex items-center gap-1 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 text-xs font-bold shrink-0 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => {
              setFilterCategory('MONTHLY');
              setSelectedPlanId(null);
            }}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              filterCategory === 'MONTHLY'
                ? 'bg-white text-emerald-800 shadow-xs font-extrabold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Gói Tháng Phổ Biến
          </button>
          <button
            type="button"
            onClick={() => {
              setFilterCategory('VIP_YEARLY');
              setSelectedPlanId(null);
            }}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              filterCategory === 'VIP_YEARLY'
                ? 'bg-white text-emerald-800 shadow-xs font-extrabold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Đặc Quyền VIP &amp; 1 Năm
          </button>
          <button
            type="button"
            onClick={() => {
              setFilterCategory('SESSIONS');
              setSelectedPlanId(null);
            }}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              filterCategory === 'SESSIONS'
                ? 'bg-white text-emerald-800 shadow-xs font-extrabold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Vé Buổi &amp; Gói Lượt
          </button>
        </div>
      </div>

      {/* Plans Grid: Only cards of the selected category are shown */}
      <div className={`grid grid-cols-1 md:grid-cols-2 ${filteredPlans.length > 2 ? 'lg:grid-cols-3' : 'lg:grid-cols-2 max-w-4xl mx-auto'} gap-6 items-stretch`}>
        {filteredPlans.map((plan) => {
          const isVip = plan.category === 'VIP';
          const isActive = plan.id === activePlanId;

          return (
            <div
              key={plan.id}
              onMouseEnter={() => setHoveredPlanId(plan.id)}
              onMouseLeave={() => setHoveredPlanId(null)}
              onClick={() => setSelectedPlanId(plan.id)}
              className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 cursor-pointer h-full ${
                isActive
                  ? isVip
                    ? 'bg-gradient-to-b from-slate-950 via-slate-900 to-emerald-950 text-white border-2 border-amber-400 shadow-2xl shadow-amber-500/20 -translate-y-2'
                    : 'bg-white text-slate-900 border-2 border-emerald-500 shadow-2xl shadow-emerald-500/15 -translate-y-2 ring-2 ring-emerald-500/20'
                  : isVip
                  ? 'bg-slate-900 text-white border border-slate-700/80 shadow-xs hover:border-amber-400/50'
                  : 'bg-white text-slate-900 border border-slate-200/90 shadow-xs hover:border-slate-300'
              }`}
            >
              {/* Badge if present */}
              {plan.badge && (
                <div className="absolute -top-3.5 left-6">
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-extrabold shadow-sm ${
                      isVip
                        ? 'bg-amber-400 text-slate-950'
                        : isActive
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-900 text-white'
                    }`}
                  >
                    {isVip && <Crown className="w-3.5 h-3.5" />}
                    {!isVip && <Sparkles className="w-3.5 h-3.5" />}
                    <span>{plan.badge}</span>
                  </span>
                </div>
              )}

              {/* Card Header & Price */}
              <div className="space-y-4 pt-1">
                <div>
                  <h3
                    className={`text-lg sm:text-xl font-extrabold leading-snug ${
                      isVip ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`text-xs mt-1 leading-relaxed ${
                      isVip ? 'text-emerald-300' : 'text-slate-500'
                    }`}
                  >
                    {plan.subtitle}
                  </p>
                </div>

                {/* Price Display */}
                <div className="pb-4 border-b border-slate-100/30">
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span
                      className={`text-2xl sm:text-3xl font-black tracking-tight ${
                        isVip ? 'text-amber-300' : isActive ? 'text-emerald-600' : 'text-slate-900'
                      }`}
                    >
                      {formatPrice(plan.price)}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        isVip ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {getDurationLabel(plan)}
                    </span>
                  </div>
                </div>

                {/* Special VIP Callout */}
                {isVip && (
                  <div className="p-3 rounded-2xl bg-amber-500/15 border border-amber-400/30 text-amber-200 text-xs flex items-center gap-2">
                    <Waves className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="font-semibold">Bao gồm đặc quyền Sauna &amp; Steam bath</span>
                  </div>
                )}

                {/* Benefits List */}
                <div className="space-y-2.5 pt-1">
                  <div
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isVip ? 'text-slate-400' : 'text-slate-400'
                    }`}
                  >
                    Quyền lợi chi tiết:
                  </div>
                  <ul className="space-y-2 text-xs">
                    {plan.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                        <div
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            isVip
                              ? 'bg-amber-400/20 text-amber-300'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className={isVip ? 'text-slate-200' : 'text-slate-600'}>
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer Action: Uniform size & pinned at bottom */}
              <div className="pt-6 mt-6 border-t border-slate-100/20">
                <Link
                  to={`/member/my-membership?plan=${plan.id}`}
                  className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl font-bold text-xs sm:text-sm transition-all duration-200 shadow-sm cursor-pointer ${
                    isVip
                      ? 'bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-slate-950 font-black shadow-amber-400/20'
                      : isActive
                      ? 'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white shadow-emerald-600/20'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  <span>Đăng ký gói tập</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default HomePlansSection;
