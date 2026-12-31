import type { PmbStatus } from '../types';

const STATUS_MAP: Record<
  PmbStatus,
  { label: string; bg: string; text: string; dot: string }
> = {
  DRAFT: {
    label: 'Draft',
    bg: 'bg-[#F1F5F9]',
    text: 'text-[#64748B]',
    dot: 'bg-[#64748B]',
  },
  PENDING_VERIFICATION: {
    label: 'Menunggu Verifikasi',
    bg: 'bg-[#FEF3C7]',
    text: 'text-[#B45309]',
    dot: 'bg-[#B45309]',
  },
  NEEDS_REVISION: {
    label: 'Perlu Perbaikan',
    bg: 'bg-[#FFEDD5]',
    text: 'text-[#C2410C]',
    dot: 'bg-[#C2410C]',
  },
  VERIFIED: {
    label: 'Terverifikasi',
    bg: 'bg-[#DBEAFE]',
    text: 'text-[#1D4ED8]',
    dot: 'bg-[#1D4ED8]',
  },
  ACCEPTED: {
    label: 'Diterima',
    bg: 'bg-[#DCFCE7]',
    text: 'text-[#15803D]',
    dot: 'bg-[#15803D]',
  },
  REJECTED: {
    label: 'Belum Diterima',
    bg: 'bg-[#FEE2E2]',
    text: 'text-[#B91C1C]',
    dot: 'bg-[#B91C1C]',
  },
};

export function StatusBadge({ status }: { status: PmbStatus }) {
  const cfg = STATUS_MAP[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${cfg.bg} ${cfg.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}

export function getStatusLabel(status: PmbStatus) {
  return STATUS_MAP[status].label;
}
