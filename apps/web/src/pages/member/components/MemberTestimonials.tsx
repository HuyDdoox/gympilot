import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonialsData } from '@/features/member/data';

export const MemberTestimonials: React.FC = () => {
  const testimonials = testimonialsData;
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToIndex = (index: number) => {
    const validIndex = Math.max(0, Math.min(index, testimonials.length - 1));
    setActiveIndex(validIndex);
    if (containerRef.current) {
      const cardWidth = containerRef.current.offsetWidth;
      containerRef.current.scrollTo({
        left: validIndex * cardWidth,
        behavior: 'smooth',
      });
    }
  };

  const handlePrev = () => {
    scrollToIndex(activeIndex === 0 ? testimonials.length - 1 : activeIndex - 1);
  };

  const handleNext = () => {
    scrollToIndex(activeIndex === testimonials.length - 1 ? 0 : activeIndex + 1);
  };

  // Listen to manual scroll to update active dot
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const cardWidth = container.offsetWidth || 1;
      const newIndex = Math.round(scrollLeft / cardWidth);
      if (newIndex !== activeIndex && newIndex >= 0 && newIndex < testimonials.length) {
        setActiveIndex(newIndex);
      }
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [activeIndex, testimonials.length]);

  return (
    <section id="testimonials" className="space-y-6 w-full">
      {/* Header with Title and Prev/Next Carousel Arrows */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">
            <MessageSquare className="w-4 h-4 text-emerald-600 fill-emerald-500" />
            <span>Đánh Giá Thực Tế Từ Hội Viên</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Cảm Nhận Về Trải Nghiệm GymPilot
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            Lắng nghe chia sẻ từ những học viên và hội viên đã đồng hành cùng tổ hợp thể thao GymPilot qua từng cột mốc chuyển mình.
          </p>
        </div>

        {/* Carousel Prev/Next Buttons */}
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-emerald-300 hover:text-emerald-700 flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
            aria-label="Đánh giá trước"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-emerald-300 hover:text-emerald-700 flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
            aria-label="Đánh giá tiếp theo"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Carousel Container */}
      <div className="relative">
        {/* Horizontal Scroll / Carousel Container */}
        <div
          ref={containerRef}
          className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 gap-5 sm:gap-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((t, idx) => (
            <div
              key={t.id}
              className={`w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 snap-start bg-white rounded-3xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-xl hover:border-emerald-300 ${
                activeIndex === idx
                  ? 'border-emerald-400 ring-2 ring-emerald-500/10'
                  : 'border-slate-200/90'
              }`}
            >
              <div>
                {/* Top Quote Icon & 5-Star Rating */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-slate-200" />
                </div>

                {/* Quote Text with Line Clamp to Prevent Uneven Card Heights */}
                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed mb-6 line-clamp-3">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100 mt-auto">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-emerald-100 shadow-2xs shrink-0 bg-slate-50"
                  loading="lazy"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug truncate">
                    {t.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-medium truncate mt-0.5">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Indicators */}
        <div className="flex items-center justify-center gap-2 pt-4">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx
                  ? 'bg-emerald-500 w-8'
                  : 'bg-slate-200 hover:bg-slate-300 w-2.5'
              }`}
              aria-label={`Chuyển tới đánh giá ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemberTestimonials;
