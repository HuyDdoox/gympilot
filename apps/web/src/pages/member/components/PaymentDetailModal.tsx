import React from 'react';
import {
  Printer,
  CheckCircle2,
  Clock,
  XCircle,
  RotateCcw,
  Building2,
  User,
  CreditCard,
  AlertCircle,
} from 'lucide-react';
import { formatVND } from '@/lib/utils';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

export interface PaymentOrderDetail {
  id: string;
  code: string;
  orderCode?: string;
  planName: string;
  planType?: string;
  duration?: string;
  totalSessions?: number;
  amount: number;
  originalAmount?: number;
  discountAmount?: number;
  voucherCode?: string;
  date: string;
  paidAt?: string;
  method: 'BANK_TRANSFER' | 'MOMO' | 'VNPAY' | 'CASH';
  status: 'COMPLETED' | 'PENDING' | 'FAILED' | 'REFUNDED' | 'CANCELLED';
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
}

export interface PaymentDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: PaymentOrderDetail | null;
}

export const PaymentDetailModal: React.FC<PaymentDetailModalProps> = ({
  isOpen,
  onClose,
  order,
}) => {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  const getStatusBadge = (status: PaymentOrderDetail['status']) => {
    switch (status) {
      case 'COMPLETED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Thanh toán thành công</span>
          </span>
        );
      case 'PENDING':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span>Đang xử lý</span>
          </span>
        );
      case 'FAILED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-300">
            <XCircle className="w-3.5 h-3.5 text-rose-600" />
            <span>Thanh toán thất bại</span>
          </span>
        );
      case 'REFUNDED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800 border border-purple-300">
            <RotateCcw className="w-3.5 h-3.5 text-purple-600" />
            <span>Đã hoàn tiền</span>
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-300">
            <AlertCircle className="w-3.5 h-3.5 text-slate-500" />
            <span>Đã hủy đơn</span>
          </span>
        );
    }
  };

  const getMethodLabel = (method: PaymentOrderDetail['method']) => {
    switch (method) {
      case 'BANK_TRANSFER':
        return 'Chuyển khoản Ngân hàng (Vietcombank QR)';
      case 'MOMO':
        return 'Ví điện tử MoMo';
      case 'VNPAY':
        return 'Cổng thanh toán VNPAY';
      case 'CASH':
        return 'Tiền mặt tại quầy lễ tân';
      default:
        return 'Thanh toán trực tiếp';
    }
  };

  const customerName = order.customerName || 'Mai Thị Vy An';
  const customerEmail = order.customerEmail || 'vyan.mai@gympilot.vn';
  const customerPhone = order.customerPhone || '0909 123 456';
  const originalAmount = order.originalAmount || order.amount;
  const discountAmount = order.discountAmount || 0;
  const orderCode = order.orderCode || `ORD-${order.code}`;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Chi tiết đơn hàng thanh toán"
      description={`Mã hóa đơn: ${order.code} • Ngày lập: ${order.date}`}
      maxWidth="lg"
    >
      <div className="space-y-6 pt-1 text-slate-800 print:text-black">
        {/* Top Header Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                MÃ ĐƠN HÀNG
              </span>
              <span className="font-mono font-black text-slate-900 text-sm sm:text-base">
                {orderCode}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Mã giao dịch đối soát: <strong className="text-slate-700 font-mono">{order.code}</strong>
            </p>
          </div>

          <div className="self-start sm:self-auto">
            {getStatusBadge(order.status)}
          </div>
        </div>

        {/* 2 Columns: Thông tin người thanh toán & Đơn vị phát hành */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          {/* Người thanh toán */}
          <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-slate-900 border-b border-slate-100 pb-2">
              <User className="w-4 h-4 text-emerald-600" />
              <span>Thông tin người thanh toán</span>
            </div>
            <div className="space-y-1 text-slate-600">
              <p>Họ và tên: <strong className="text-slate-900">{customerName}</strong></p>
              <p>Email: <strong className="text-slate-900">{customerEmail}</strong></p>
              <p>Số điện thoại: <strong className="text-slate-900">{customerPhone}</strong></p>
              <p>Vai trò: <span className="font-semibold text-emerald-700">Hội viên chính thức</span></p>
            </div>
          </div>

          {/* Đơn vị phát hành */}
          <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-slate-900 border-b border-slate-100 pb-2">
              <Building2 className="w-4 h-4 text-emerald-600" />
              <span>Đơn vị thụ hưởng &amp; Cơ sở</span>
            </div>
            <div className="space-y-1 text-slate-600">
              <p>Tổ hợp: <strong className="text-slate-900">GymPilot Boutique Studio</strong></p>
              <p>Địa chỉ: <span className="text-slate-800">Tầng 2-3, Tòa nhà Thể thao Cao cấp, Quận 1, TP.HCM</span></p>
              <p>Hotline hỗ trợ: <strong className="text-slate-900">1900 6868</strong></p>
              <p>Mã số thuế: <span className="font-mono text-slate-800">0318999888</span></p>
            </div>
          </div>
        </div>

        {/* Bảng Chi tiết sản phẩm / dịch vụ */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Chi tiết sản phẩm &amp; Dịch vụ đã đăng ký
          </h4>
          <div className="rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-100/80 text-slate-600 font-bold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-4">Tên gói / Dịch vụ</th>
                  <th className="py-2.5 px-3">Thời hạn</th>
                  <th className="py-2.5 px-3 text-center">Số lượng</th>
                  <th className="py-2.5 px-4 text-right">Đơn giá</th>
                  <th className="py-2.5 px-4 text-right">Thành tiền</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                <tr>
                  <td className="py-3 px-4">
                    <p className="font-bold text-slate-900">{order.planName}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {order.planType || 'Gói tập trọn gói Gym & Studio'}
                    </p>
                  </td>
                  <td className="py-3 px-3 text-slate-600">
                    {order.duration || '90 ngày'}
                  </td>
                  <td className="py-3 px-3 text-center font-bold text-slate-700">
                    01
                  </td>
                  <td className="py-3 px-4 text-right text-slate-700">
                    {formatVND(originalAmount)}
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-slate-900">
                    {formatVND(originalAmount)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Chi tiết thanh toán & Chiết khấu */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
          <div className="flex items-center justify-between text-slate-600">
            <span>Tổng tiền ban đầu:</span>
            <span className="font-bold text-slate-900">{formatVND(originalAmount)}</span>
          </div>

          {discountAmount > 0 && (
            <div className="flex items-center justify-between text-emerald-700 font-semibold">
              <span className="flex items-center gap-1.5">
                <span>Voucher giảm giá ({order.voucherCode || 'GP-RENEW-50K'}):</span>
              </span>
              <span>- {formatVND(discountAmount)}</span>
            </div>
          )}

          <div className="flex items-center justify-between text-slate-600">
            <span>Phí giao dịch &amp; Cổng thanh toán:</span>
            <span className="text-emerald-700 font-bold">0đ (Miễn phí)</span>
          </div>

          <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-sm sm:text-base">
            <span className="font-extrabold text-slate-900">Tổng tiền đã thanh toán:</span>
            <span className="font-black text-emerald-600">{formatVND(order.amount)}</span>
          </div>

          <div className="pt-2 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-500">
            <div className="flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-slate-400" />
              <span>Phương thức: <strong className="text-slate-800">{getMethodLabel(order.method)}</strong></span>
            </div>
            <div>
              Ngày thanh toán: <strong className="text-slate-800">{order.paidAt || order.date}</strong>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
          <span className="text-[11px] text-slate-400">
            Biên lai điện tử có giá trị xác nhận quyền lợi hội viên tại hệ thống GymPilot
          </span>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrint}
              leftIcon={<Printer className="w-4 h-4" />}
              className="text-xs font-semibold cursor-pointer flex-1 sm:flex-none justify-center"
            >
              In hóa đơn
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={onClose}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex-1 sm:flex-none justify-center"
            >
              Đóng
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default PaymentDetailModal;
