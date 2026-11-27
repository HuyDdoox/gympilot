import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Dumbbell,
  HeartPulse,
  Flame,
  UserCheck,
  Sparkles,
  ArrowRight,
  Layers,
  Info,
  CalendarCheck,
  CheckCircle2,
} from 'lucide-react';
import { Modal } from '@/components/ui/Modal';

export interface ServiceDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
  highlights: string[];
  linkTo: string;
  icon: React.ReactNode;
  suitableFor: string;
  equipment: string;
  benefits: string[];
  calories: string;
  sessionDuration: string;
}

const servicesData: ServiceDetail[] = [
  {
    id: 'srv-gym',
    title: 'Gym & Cardio',
    subtitle: 'Tăng cơ bắp & Cải thiện thể lực',
    description: 'Dàn máy tập Technogym và Life Fitness hiện đại, phân khu tạ tự do (Free Weights) đa dạng cùng đường chạy Cardio chuẩn quốc tế.',
    image: '/images/equipment-dumbbells-real.jpg',
    tag: 'Sức mạnh & Thể lực',
    highlights: ['Dàn tạ đơn từ 2.5kg - 50kg', 'Máy chạy bộ & trượt tuyết', 'Khu Functional Training'],
    linkTo: '/member/class-booking',
    icon: <Dumbbell className="w-4 h-4 text-emerald-400" />,
    suitableFor: 'Hội viên muốn tăng cơ bắp, đốt mỡ toàn thân và tăng cường sức bền tim mạch',
    equipment: 'Hệ máy Technogym, Life Fitness, dàn tạ Dumbbell & Barbell nhập khẩu',
    benefits: ['Tăng khối lượng cơ nạc', 'Tối ưu chỉ số trao đổi chất (BMR)', 'Cải thiện mật độ xương'],
    calories: '450 - 650 kcal / ca tập',
    sessionDuration: '60 - 90 phút',
  },
  {
    id: 'srv-yoga',
    title: 'Yoga Thân & Tâm',
    subtitle: 'Thăng hoa cảm xúc & Dẻo dai',
    description: 'Lớp học Hatha Yoga, Vinyasa Flow và Yin Yoga trong không gian phòng tập cách âm, ánh sáng dịu nhẹ giúp phục hồi năng lượng tinh thần.',
    image: '/images/class-yoga-real.jpg',
    tag: 'Cân bằng & Dẻo dai',
    highlights: ['Thảm tập kháng khuẩn cao cấp', 'Giáo viên quốc tế & Việt Nam', 'Phòng tập tĩnh tâm chuẩn Zen'],
    linkTo: '/member/class-booking',
    icon: <Sparkles className="w-4 h-4 text-teal-400" />,
    suitableFor: 'Người cần giải tỏa stress, kéo giãn cơ bắp, trị liệu đau mỏi lưng và tăng tính linh hoạt',
    equipment: 'Thảm Manduka cao cấp, gạch xốp yoga, dây kháng lực và gối thiền chuyên dụng',
    benefits: ['Giảm căng thẳng & ngủ ngon hơn', 'Căn chỉnh cột sống tự nhiên', 'Thúc đẩy hô hấp sâu'],
    calories: '250 - 400 kcal / ca tập',
    sessionDuration: '60 phút',
  },
  {
    id: 'srv-pilates',
    title: 'Pilates Reformer',
    subtitle: 'Căn chỉnh cột sống & Săn chắc cơ',
    description: 'Hệ thống máy Reformer chuyên dụng hỗ trợ chỉnh sửa tư thế lệch, siết gọn vòng eo và kéo dài cơ bắp toàn thân an toàn tuyệt đối.',
    image: '/images/class-pilates-real.jpg',
    tag: 'Tư thế & Vóc dáng',
    highlights: ['Máy Pilates Reformer nhập khẩu', 'Quy mô giới hạn 6 - 8 người', 'Tập trung cơ lõi Core & lưng'],
    linkTo: '/member/class-booking',
    icon: <Layers className="w-4 h-4 text-blue-400" />,
    suitableFor: 'Phụ nữ văn phòng muốn siết gọn vòng 2, căn chỉnh lệch xương chậu và định hình cơ thon dài',
    equipment: 'Máy Pilates Reformer lò xo đa cấp độ, vòng tập Pilates và hộp Box tập chuyên dụng',
    benefits: ['Siết eo thon gọn không to cơ', 'Chỉnh gù lưng & lệch khớp', 'Tăng sức mạnh nhóm cơ lõi'],
    calories: '350 - 500 kcal / ca tập',
    sessionDuration: '60 phút',
  },
  {
    id: 'srv-hiit',
    title: 'HIIT & Functional',
    subtitle: 'Đốt mỡ tối đa & Bền bỉ',
    description: 'Phương pháp tập luyện cường độ cao ngắt quãng giúp đốt cháy 600 - 800 kcal mỗi buổi, tăng cường sức khỏe tim mạch và sức chịu đựng.',
    image: '/images/class-hiit-real.jpg',
    tag: 'Đốt mỡ siêu tốc',
    highlights: ['Âm nhạc tạo động lực bùng nổ', 'Tạ chuông Kettlebell & Dây thừng', 'HLV thúc đẩy nhịp năng động'],
    linkTo: '/member/class-booking',
    icon: <Flame className="w-4 h-4 text-amber-400" />,
    suitableFor: 'Hội viên có nhu cầu giảm cân cấp tốc, tăng sức bền tim mạch và bứt phá giới hạn thể lực',
    equipment: 'Dây thừng Battle Rope, tạ chuông Kettlebell, hộp Plyometric và bóng tạ Slam Ball',
    benefits: ['Hiệu ứng đốt mỡ sau tập (EPOC 24h)', 'Nâng cao VO2 max', 'Đốt cháy tới 800 kcal/buổi'],
    calories: '600 - 800 kcal / ca tập',
    sessionDuration: '45 - 55 phút',
  },
  {
    id: 'srv-pt',
    title: 'Personal Training (PT 1:1)',
    subtitle: 'Huấn luyện viên cá nhân tận tâm',
    description: 'Lộ trình tập luyện và dinh dưỡng được may đo riêng biệt theo mục tiêu tăng cơ, giảm mỡ hoặc phục hồi chấn thương với cam kết rõ ràng.',
    image: '/images/cta-equipment-3d.jpg',
    tag: 'Đồng hành 1:1',
    highlights: ['Đo chỉ số InBody & Phân tích cơ', 'Thực đơn dinh dưỡng theo tuần', 'Theo dõi sát sao từng động tác'],
    linkTo: '/member/class-booking',
    icon: <UserCheck className="w-4 h-4 text-emerald-400" />,
    suitableFor: 'Người cần lộ trình cá nhân hóa nhanh nhất, chỉnh sửa form động tác chuẩn xác tránh chấn thương',
    equipment: 'Khu vực tập VIP riêng biệt với đầy đủ trang thiết bị và dụng cụ đo chỉ số cơ thể',
    benefits: ['Đạt mục tiêu nhanh gấp 3 lần', 'Thực đơn dinh dưỡng chuẩn khoa học', 'Cam kết tiến độ rõ ràng'],
    calories: '500 - 700 kcal / ca tập',
    sessionDuration: '60 phút',
  },
];

export const ServicesSection: React.FC = () => {
  // State for desktop hover popover
  const [hoveredServiceId, setHoveredServiceId] = useState<string | null>(null);
  // State for mobile detail modal
  const [modalService, setModalService] = useState<ServiceDetail | null>(null);

  return (
    <section id="services" className="space-y-6 relative">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">
            <HeartPulse className="w-4 h-4 text-emerald-600" />
            <span>Dịch Vụ Luyện Tập Đẳng Cấp</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Các Bộ Môn Tập Luyện Tại GymPilot
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            Đa dạng hình thức rèn luyện từ sức mạnh, dẻo dai đến phục hồi chuyên sâu. Rê chuột hoặc chạm vào thẻ để xem thông tin chi tiết.
          </p>
        </div>

        <Link
          to="/member/class-booking"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors shrink-0 group"
        >
          <span>Khám phá lịch lớp học</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* Multi-column Desktop Grid: 5 columns on 2xl / 3 cols on lg / 2 cols on md */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 relative">
        {servicesData.map((service) => {
          const isHovered = hoveredServiceId === service.id;

          return (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredServiceId(service.id)}
              onMouseLeave={() => setHoveredServiceId(null)}
              onClick={() => setModalService(service)}
              className={`group relative rounded-3xl bg-white border transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                isHovered
                  ? 'border-emerald-400 shadow-2xl -translate-y-2 ring-2 ring-emerald-500/20 z-20'
                  : 'border-slate-200/90 shadow-xs hover:border-slate-300 hover:shadow-md'
              }`}
            >
              {/* Image Thumbnail with zoom effect */}
              <div className="relative h-44 sm:h-48 overflow-hidden rounded-t-3xl bg-slate-100 shrink-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

                {/* Tag Pill */}
                <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/85 backdrop-blur-md text-[10px] font-bold text-emerald-300 border border-emerald-400/30 shadow-xs">
                  {service.icon}
                  <span>{service.tag}</span>
                </div>

                {/* Quick Info Pill */}
                <div className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-medium border border-white/20">
                  <Info className="w-3 h-3 text-emerald-400" />
                  <span>Chi tiết</span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-emerald-600 mt-0.5">
                    {service.subtitle}
                  </p>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>

                {/* Bullet Features */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  {service.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span className="truncate">{h}</span>
                    </div>
                  ))}
                </div>

                {/* Action Button: Dedicated click path */}
                <div className="pt-2">
                  <Link
                    to={service.linkTo}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-50 group-hover:bg-emerald-50 text-slate-700 group-hover:text-emerald-800 text-xs font-bold border border-slate-200 group-hover:border-emerald-300 transition-all cursor-pointer shadow-2xs"
                  >
                    <span>Tìm hiểu thêm</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Interactive Hover Popover (Desktop View: Tooltip popup with smooth animation) */}
              {isHovered && (
                <div
                  className="hidden xl:block absolute left-1/2 -translate-x-1/2 bottom-[calc(100%+12px)] w-80 p-4 rounded-2xl bg-slate-950/95 backdrop-blur-md border border-emerald-500/40 text-white shadow-2xl z-30 pointer-events-auto animate-in fade-in zoom-in-95 duration-200"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Arrow Pointing Down */}
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-950 border-r border-b border-emerald-500/40 rotate-45" />

                  {/* Header in Popover */}
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="p-1 rounded-lg bg-emerald-500/20 text-emerald-400">
                        {service.icon}
                      </span>
                      <h4 className="text-xs font-extrabold text-white">{service.title}</h4>
                    </div>
                    <span className="text-[10px] text-emerald-300 font-bold bg-emerald-500/20 px-2 py-0.5 rounded-md border border-emerald-400/30">
                      {service.calories}
                    </span>
                  </div>

                  {/* Body in Popover */}
                  <div className="space-y-2 text-[11px] text-slate-300">
                    <div>
                      <span className="text-slate-400 font-bold block text-[10px] uppercase">Phù hợp với:</span>
                      <p className="text-white/90 leading-snug mt-0.5">{service.suitableFor}</p>
                    </div>

                    <div>
                      <span className="text-slate-400 font-bold block text-[10px] uppercase">Thiết bị tập:</span>
                      <p className="text-emerald-200 leading-snug mt-0.5">{service.equipment}</p>
                    </div>

                    <div>
                      <span className="text-slate-400 font-bold block text-[10px] uppercase">Lợi ích chính:</span>
                      <ul className="space-y-1 mt-1">
                        {service.benefits.map((b, idx) => (
                          <li key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-200">
                            <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* CTA in Popover */}
                  <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">Thời lượng: <strong>{service.sessionDuration}</strong></span>
                    <Link
                      to={service.linkTo}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 hover:text-emerald-300"
                    >
                      <span>Xem lịch lớp</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet Modal Detail View (Triggered on click/touch) */}
      {modalService && (
        <Modal
          isOpen={Boolean(modalService)}
          onClose={() => setModalService(null)}
          title={`Chi tiết bộ môn: ${modalService.title}`}
          description={modalService.subtitle}
          maxWidth="md"
        >
          <div className="space-y-4 pt-1">
            {/* Image Banner */}
            <div className="relative h-48 w-full rounded-2xl overflow-hidden border border-slate-200">
              <img
                src={modalService.image}
                alt={modalService.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900/80 text-emerald-300 text-xs font-bold backdrop-blur-md">
                {modalService.icon}
                <span>{modalService.tag}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs text-slate-600 leading-relaxed">
              {modalService.description}
            </p>

            {/* Metric Highlights */}
            <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs">
              <div>
                <span className="text-slate-400 text-[10px] font-bold uppercase">Tiêu hao năng lượng</span>
                <p className="font-bold text-slate-800 mt-0.5">{modalService.calories}</p>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] font-bold uppercase">Thời lượng ca tập</span>
                <p className="font-bold text-slate-800 mt-0.5">{modalService.sessionDuration}</p>
              </div>
            </div>

            {/* Suitable For */}
            <div className="text-xs space-y-1">
              <span className="font-bold text-slate-700">Đối tượng phù hợp:</span>
              <p className="text-slate-600 leading-snug">{modalService.suitableFor}</p>
            </div>

            {/* Equipment */}
            <div className="text-xs space-y-1">
              <span className="font-bold text-slate-700">Dụng cụ &amp; Thiết bị chuyên dụng:</span>
              <p className="text-slate-600 leading-snug">{modalService.equipment}</p>
            </div>

            {/* Benefits */}
            <div className="text-xs space-y-1.5 pt-1">
              <span className="font-bold text-slate-700">Lợi ích tập luyện cốt lõi:</span>
              <ul className="space-y-1">
                {modalService.benefits.map((b, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-slate-600">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setModalService(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Đóng
              </button>
              <Link
                to={modalService.linkTo}
                onClick={() => setModalService(null)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-xs transition-colors"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Đặt lịch tập ngay</span>
              </Link>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};

export default ServicesSection;
