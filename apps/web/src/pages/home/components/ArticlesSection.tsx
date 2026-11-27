import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Calendar,
  Sparkles,
} from 'lucide-react';

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  categoryColor: string;
  readTime: string;
  date: string;
  image: string;
  excerpt: string;
  linkTo: string;
}

const articlesData: ArticleItem[] = [
  {
    id: 'art-1',
    title: 'Chế độ dinh dưỡng chuẩn cho người mới tập Gym tăng cơ giảm mỡ',
    category: 'Dinh Dưỡng & Thể Hình',
    categoryColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    readTime: '5 phút đọc',
    date: '24/11/2026',
    image: '/images/equipment-dumbbells-real.jpg',
    excerpt: 'Khám phá quy tắc phân bổ protein, carb và chất béo lành mạnh giúp tối ưu hóa hiệu suất phục hồi và phát triển cơ bắp bền vững.',
    linkTo: '/member/class-booking',
  },
  {
    id: 'art-2',
    title: 'Pilates Reformer và Yoga: Đâu là lựa chọn tối ưu cho vóc dáng & cột sống?',
    category: 'Phương Pháp Luyện Tập',
    categoryColor: 'bg-blue-100 text-blue-800 border-blue-200',
    readTime: '4 phút đọc',
    date: '22/11/2026',
    image: '/images/class-pilates-real.jpg',
    excerpt: 'So sánh chi tiết lợi ích cân chỉnh tư thế, tăng cường nhóm cơ lõi của Pilates và sự dẻo dai, giải tỏa tâm trí sâu lắng của Yoga.',
    linkTo: '/member/class-booking',
  },
  {
    id: 'art-3',
    title: 'Xông hơi Sauna đá muối & Steam bath: Bí quyết phục hồi cơ bắp đỉnh cao',
    category: 'Phục Hồi & Sức Khỏe',
    categoryColor: 'bg-amber-100 text-amber-800 border-amber-200',
    readTime: '6 phút đọc',
    date: '20/11/2026',
    image: '/images/gympilot-equipment-3d.jpg',
    excerpt: 'Tác dụng giải độc tố qua tuyến mồ hôi, thúc đẩy tuần hoàn máu và giảm đau nhức cơ sau các buổi tập luyện cường độ cao.',
    linkTo: '/member/my-membership',
  },
  {
    id: 'art-4',
    title: 'Tập HIIT đúng cách: Đốt cháy 600+ calo an toàn cho hệ tim mạch',
    category: 'Cardio & Sức Bền',
    categoryColor: 'bg-rose-100 text-rose-800 border-rose-200',
    readTime: '4 phút đọc',
    date: '18/11/2026',
    image: '/images/class-hiit-real.jpg',
    excerpt: 'Hướng dẫn kiểm soát nhịp tim trong ngưỡng đốt mỡ tối ưu mà không gây quá tải cho hệ thần kinh và khớp xương.',
    linkTo: '/member/class-booking',
  },
  {
    id: 'art-5',
    title: '5 sai lầm phổ biến người mới tập hay mắc phải và cách khắc phục',
    category: 'Kinh Nghiệm Tập Luyện',
    categoryColor: 'bg-teal-100 text-teal-800 border-teal-200',
    readTime: '5 phút đọc',
    date: '15/11/2026',
    image: '/images/cta-equipment-3d.jpg',
    excerpt: 'Từ việc khởi động qua loa, chọn mức tạ quá sức đến thiếu ngủ nghỉ - giải pháp giúp bạn tập luyện an toàn và tiến bộ vượt bậc.',
    linkTo: '/member/class-booking',
  },
];

export const ArticlesSection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 360;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="articles" className="space-y-6">
      {/* Section Header with Navigation Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">
            <BookOpen className="w-4 h-4 text-emerald-600" />
            <span>Kiến Thức &amp; Phong Cách Sống</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Cẩm Nang Thể Thao &amp; Dinh Dưỡng
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            Cập nhật xu hướng tập luyện khoa học, bí quyết dinh dưỡng và phương pháp phục hồi thể chất từ đội ngũ chuyên gia GymPilot.
          </p>
        </div>

        {/* Carousel Control Buttons */}
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => scroll('left')}
            className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-emerald-300 hover:text-emerald-700 flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
            aria-label="Cuộn sang trái"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scroll('right')}
            className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-emerald-300 hover:text-emerald-700 flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
            aria-label="Cuộn sang phải"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Snap Scroll Horizontal Carousel Container */}
      <div
        ref={scrollContainerRef}
        className="flex gap-5 sm:gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth focus:outline-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {articlesData.map((article) => (
          <article
            key={article.id}
            className="group w-[290px] sm:w-[330px] md:w-[350px] shrink-0 snap-start bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            {/* Card Image Banner */}
            <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-100 shrink-0">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

              {/* Category Badge */}
              <div className="absolute top-3 left-3">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border shadow-xs ${article.categoryColor}`}
                >
                  <Sparkles className="w-3 h-3" />
                  <span>{article.category}</span>
                </span>
              </div>

              {/* Date & Read Time Overlay */}
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-medium text-slate-200">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-300" />
                  <span>{article.date}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-300" />
                  <span>{article.readTime}</span>
                </span>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 font-normal">
                  {article.excerpt}
                </p>
              </div>

              {/* Footer Action */}
              <div className="pt-3 border-t border-slate-100 mt-auto">
                <Link
                  to={article.linkTo}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors group-hover:translate-x-0.5 transform duration-200"
                >
                  <span>Khám phá bài viết</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ArticlesSection;
