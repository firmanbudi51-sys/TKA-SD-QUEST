import { AlertTriangle, RotateCcw, Trash2 } from 'lucide-react';

interface ResetConfirmModalProps {
  inGame: boolean;
  onRestartSession?: () => void;
  onResetAllData: () => void;
  onClose: () => void;
}

export function ResetConfirmModal({
  inGame,
  onRestartSession,
  onResetAllData,
  onClose,
}: ResetConfirmModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Konfirmasi reset"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[400px] bg-white rounded-3xl border border-[#DCE5F2] p-6 animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              {inGame ? 'Reset Sesi atau Data?' : 'Reset Semua Data?'}
            </h2>
            <p className="text-sm text-[#475569] mt-1 leading-relaxed">
              {inGame
                ? 'Pilih mengulang sesi soal saat ini dari nomor 1, atau menghapus semua XP, rekor, dan peringkat siswa.'
                : 'Semua XP, rekor skor terbaik, dan daftar peringkat siswa yang tersimpan di perangkat ini akan dihapus.'}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5">
          {inGame && onRestartSession && (
            <button
              type="button"
              onClick={onRestartSession}
              className="btn-tactile w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] font-display font-bold text-base border-b-4 border-[#B45309] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Sesi dari Soal 1</span>
            </button>
          )}

          <button
            type="button"
            onClick={onResetAllData}
            className="btn-tactile w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-display font-bold text-base border-b-4 border-[#991B1B] cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Hapus Semua Data &amp; Rank</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="btn-tactile w-full py-2.5 rounded-xl bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] text-[#334155] font-semibold text-sm cursor-pointer"
          >
            Batal
          </button>
        </div>
      </div>
    </div>
  );
}
