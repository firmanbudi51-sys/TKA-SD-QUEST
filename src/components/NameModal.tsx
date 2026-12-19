import { FormEvent, useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, KeyRound, Play, User, X, AlertCircle } from 'lucide-react';

export const REQUIRED_ACCESS_TOKEN = 'BisaBelajarSendiri';

interface NameModalProps {
  initialName: string;
  initialClass: string;
  tokenVerified: boolean;
  startAfterSave?: boolean;
  onSave: (name: string, className: string, verified: boolean) => void;
  onClose: () => void;
}

export function NameModal({
  initialName,
  initialClass,
  tokenVerified,
  startAfterSave = false,
  onSave,
  onClose,
}: NameModalProps) {
  const [name, setName] = useState(initialName);
  const [className, setClassName] = useState(initialClass);
  const [token, setToken] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const tokenRef = useRef<HTMLInputElement | null>(null);

  const needsToken = !tokenVerified;

  useEffect(() => {
    if (!initialName.trim()) {
      nameRef.current?.focus();
    } else if (needsToken) {
      tokenRef.current?.focus();
    } else {
      nameRef.current?.focus();
    }
  }, [initialName, needsToken]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = name.trim();
    const cleanedClass = className.trim();
    const cleanedToken = token.trim();

    if (!cleanedName) {
      setError('Silakan isi nama siswa terlebih dahulu.');
      nameRef.current?.focus();
      return;
    }

    if (needsToken) {
      if (!cleanedToken) {
        setError('Silakan masukkan token akses dari guru.');
        tokenRef.current?.focus();
        return;
      }
      if (cleanedToken !== REQUIRED_ACCESS_TOKEN) {
        setError('Token tidak sesuai. Periksa kembali huruf besar dan kecilnya.');
        tokenRef.current?.focus();
        return;
      }
    }

    setError(null);
    onSave(cleanedName, cleanedClass, true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Isi nama siswa dan token"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[420px] bg-white rounded-3xl border border-[#DCE5F2] p-6 animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#DBEAFE] text-[#1D4ED8] flex items-center justify-center shrink-0">
              {needsToken ? <KeyRound className="w-5 h-5" /> : <User className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                {needsToken ? 'Masuk Siswa' : 'Ubah Nama Siswa'}
              </h2>
              <p className="text-xs text-[#64748B]">
                {needsToken
                  ? 'Isi nama dan token untuk memulai permainan'
                  : 'Tampil di papan peringkat hasil pengerjaan'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="w-9 h-9 rounded-xl hover:bg-[#F1F5F9] flex items-center justify-center text-[#64748B] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="student-name-input" className="block text-sm font-bold text-[#1E293B] mb-1.5">
              Nama Siswa <span className="text-[#DC2626]">*</span>
            </label>
            <input
              ref={nameRef}
              id="student-name-input"
              type="text"
              maxLength={32}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Contoh: Nadia Putri"
              className="w-full h-12 px-4 rounded-xl border-2 border-[#CBD5E1] focus:border-[#1D4ED8] focus:outline-none text-[15px] font-semibold text-[#0F172A] placeholder:text-[#94A3B8]"
            />
          </div>

          <div>
            <label htmlFor="student-class-input" className="block text-sm font-bold text-[#1E293B] mb-1.5">
              Kelas <span className="font-normal text-[#64748B]">(opsional)</span>
            </label>
            <input
              id="student-class-input"
              type="text"
              maxLength={16}
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              placeholder="Contoh: Kelas 6A"
              className="w-full h-12 px-4 rounded-xl border-2 border-[#CBD5E1] focus:border-[#1D4ED8] focus:outline-none text-[15px] font-semibold text-[#0F172A] placeholder:text-[#94A3B8]"
            />
          </div>

          {needsToken && (
            <div>
              <label htmlFor="student-token-input" className="block text-sm font-bold text-[#1E293B] mb-1.5">
                Token Akses <span className="text-[#DC2626]">*</span>
              </label>
              <div className="relative">
                <input
                  ref={tokenRef}
                  id="student-token-input"
                  type={showToken ? 'text' : 'password'}
                  autoComplete="off"
                  value={token}
                  onChange={(e) => {
                    setToken(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Masukkan token dari guru"
                  className="w-full h-12 pl-4 pr-11 rounded-xl border-2 border-[#CBD5E1] focus:border-[#1D4ED8] focus:outline-none text-[15px] font-mono font-semibold text-[#0F172A] placeholder:font-sans placeholder:font-normal placeholder:text-[#94A3B8]"
                />
                <button
                  type="button"
                  onClick={() => setShowToken((prev) => !prev)}
                  aria-label={showToken ? 'Sembunyikan token' : 'Tampilkan token'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg hover:bg-[#F1F5F9] flex items-center justify-center text-[#64748B] cursor-pointer"
                >
                  {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] px-3.5 py-2.5 flex items-start gap-2 text-xs font-bold text-[#991B1B]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#DC2626]" />
              <span>{error}</span>
            </div>
          )}

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="btn-tactile px-4 py-2.5 rounded-xl bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] text-[#334155] font-semibold text-sm cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn-tactile inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-display font-bold text-base border-b-4 border-[#1E3A8A] cursor-pointer"
            >
              {startAfterSave && <Play className="w-4 h-4 fill-current" />}
              <span>{startAfterSave ? 'Mulai Game' : 'Simpan'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
