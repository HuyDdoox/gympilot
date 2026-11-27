import React from 'react';
import {
  Sparkles,
  Building2,
  Dumbbell,
  Compass,
  Users2,
  Coffee,
  Waves,
} from 'lucide-react';

export interface AmenityItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  badge: string;
}

const amenitiesData: AmenityItem[] = [
  {
    id: 'am-1',
    title: 'Không Gian Tập Luyện Boutique',
    subtitle: 'Rộng rãi, thoáng khí & Tiêu chuẩn vệ sinh cao',
    description: 'Hệ thống lưu thông khí tươi và lọc bụi mịn HEPA 24/7, mật độ máy tập khoa học giúp bạn tập trung tuyệt đối.',
    icon: <Building2 className="w-5 h-5 text-emerald-600" />,
    badge: 'Tiêu chuẩn 5 sao',
  },
  {
    id: 'am-2',
    title: 'Trang Thiết Bị Nhập Khẩu 100%',
    subtitle: 'Hệ máy Technogym & Life Fitness',
    description: 'Đầy đủ dàn máy tạ khối, máy kéo cáp đa hướng, dàn tạ đơn từ 2.5kg - 50kg và các thiết bị tim mạch thông minh.',
    icon: <Dumbbell className="w-5 h-5 text-emerald-600" />,
    badge: 'Châu Âu',
  },
  {
    id: 'am-3',
    title: 'Studio Yoga & Pilates Chuyên Biệt',
    subtitle: 'Phòng cách âm với ánh sáng tự nhiên',
    description: 'Sàn gỗ cao cấp chống trơn trượt, hệ thống máy Pilates Reformer hiện đại cùng thảm tập định tuyến cao su tự nhiên.',
    icon: <Compass className="w-5 h-5 text-emerald-600" />,
    badge: 'Studio riêng',
  },
  {
    id: 'am-4',
    title: 'Đội Ngũ HLV Chứng Chỉ Quốc Tế',
    subtitle: 'Tận tâm, am hiểu giải phẫu học cơ thể',
    description: 'Các huấn luyện viên sở hữu chứng chỉ NASM, ACE, Yoga Alliance với kinh nghiệm huấn luyện từ 5 - 12 năm.',
    icon: <Users2 className="w-5 h-5 text-emerald-600" />,
    badge: 'Chứng chỉ quốc tế',
  },
  {
    id: 'am-5',
    title: 'Khu Vực Phục Hồi & Thư Giãn',
    subtitle: 'Ghế massage thư giãn & Nước detox thảo mộc',
    description: 'Sau giờ tập căng thẳng, thả lỏng cơ thể tại sảnh nghỉ ngơi, nạp lại năng lượng với đồ uống thanh lọc cơ thể.',
    icon: <Coffee className="w-5 h-5 text-emerald-600" />,
    badge: 'Thư giãn',
  },
  {
    id: 'am-6',
    title: 'Xông Hơi Khô & Xông Hơi Ướt',
    subtitle: 'Sauna đá muối Himalaya & Steam bath tinh dầu',
    description: 'Giải độc tố, giảm đau nhức cơ bắp và lưu thông khí huyết tối đa sau các buổi tập luyện cường độ cao.',
    icon: <Waves className="w-5 h-5 text-emerald-600" />,
    badge: 'Đặc quyền phục hồi',
  },
];

export const AmenitiesSection: React.FC = () => {
  return (
    <section id="amenities" className="space-y-6">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>Tiện Ích &amp; Trải Nghiệm Khác Biệt</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Cơ Sở Vật Chất Chuẩn Boutique Tại GymPilot
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
          Chúng tôi chú trọng từng chi tiết nhỏ nhất để mỗi giờ tập luyện của bạn là một trải nghiệm thư thái và tràn đầy sinh lực.
        </p>
      </div>

      {/* Desktop 3-Column Grid (6 Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {amenitiesData.map((item) => (
          <div
            key={item.id}
            className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:shadow-lg hover:border-emerald-300 transition-all duration-200 flex flex-col justify-between group"
          >
            <div>
              {/* Icon & Badge Row */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center group-hover:scale-105 group-hover:bg-emerald-500 group-hover:text-white transition-all shadow-xs">
                  {item.icon}
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-slate-100 text-slate-600 border border-slate-200">
                  {item.badge}
                </span>
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                {item.title}
              </h3>
              <p className="text-xs font-semibold text-emerald-600 mt-1">
                {item.subtitle}
              </p>

              {/* Description */}
              <p className="text-xs text-slate-500 mt-2.5 leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Bottom Accent Line */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 group-hover:text-emerald-600 transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Tiện ích có sẵn tại cơ sở</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AmenitiesSection;
