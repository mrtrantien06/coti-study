import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  GraduationCap,
  Lock,
  Mail,
  User,
  X,
} from 'lucide-react';
import type { Semester } from '../types/curriculum';
import type {
  AuthActionResult,
  GoogleLoginPayload,
  LoginPayload,
  RegisterPayload,
} from '../store/useAuthStore';
import { useStudyLanguage } from '../i18n/LanguageContext';

export type AuthModalMode = 'login' | 'register' | 'google';

export interface AuthModalProps {
  isOpen: boolean;
  initialMode?: AuthModalMode;
  semesters: Semester[];
  onClose: () => void;
  onLogin: (payload: LoginPayload) => Promise<AuthActionResult>;
  onRegister: (payload: RegisterPayload) => Promise<AuthActionResult>;
  onLoginWithGoogle: (payload: GoogleLoginPayload) => Promise<AuthActionResult>;
}

function cleanTitle(text: string, lang: 'vi' | 'en'): string {
  const trimmed = text.trim();
  if (lang !== 'vi') return trimmed;
  return trimmed.replace(/\s*\([A-Za-z0-9\s&/,.:+'-]{2,}\)\s*$/, '').trim() || trimmed;
}

const PRESET_GOOGLE_ACCOUNTS = [
  {
    name: 'Nguyễn Minh Hoàng',
    email: 'hoangnmse180123@fpt.edu.vn',
    tagVi: '@fpt.edu.vn',
    tagEn: '@fpt.edu.vn',
  },
  {
    name: 'Trần Thảo Vy',
    email: 'vy.fpt.student@gmail.com',
    tagVi: '@gmail.com',
    tagEn: '@gmail.com',
  },
];

const GoogleGMark: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
    />
  </svg>
);

const inputWrapStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 9,
  height: 38,
  padding: '0 11px',
  borderRadius: 6,
  border: '1px solid var(--border)',
  backgroundColor: 'var(--bg)',
};

const inputInnerStyle: React.CSSProperties = {
  border: 'none',
  outline: 'none',
  background: 'transparent',
  color: 'var(--ink)',
  fontSize: 13.5,
  width: '100%',
  fontFamily: 'inherit',
};

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'login',
  semesters,
  onClose,
  onLogin,
  onRegister,
  onLoginWithGoogle,
}) => {
  const { lang, t, bi } = useStudyLanguage();
  const [tab, setTab] = useState<'login' | 'register'>(
    initialMode === 'register' ? 'register' : 'login'
  );
  const [isGoogleChooser, setIsGoogleChooser] = useState<boolean>(initialMode === 'google');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regSemesterId, setRegSemesterId] = useState(
    semesters[1]?.id || semesters[0]?.id || 'sem-2'
  );

  const [customGoogleName, setCustomGoogleName] = useState('');
  const [customGoogleEmail, setCustomGoogleEmail] = useState('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setTab(initialMode === 'register' ? 'register' : 'login');
    setIsGoogleChooser(initialMode === 'google');
    setErrorMsg(null);
    setSubmitting(false);
  }, [initialMode, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!loginEmail.trim() || !loginEmail.includes('@')) {
      setErrorMsg(t('Vui lòng nhập địa chỉ email hợp lệ.', 'Please enter a valid email address.'));
      return;
    }
    if (!loginPassword) {
      setErrorMsg(t('Vui lòng nhập mật khẩu.', 'Please enter your password.'));
      return;
    }
    setSubmitting(true);
    const result = await onLogin({ email: loginEmail.trim(), password: loginPassword });
    setSubmitting(false);
    if (result.ok) {
      onClose();
    } else {
      setErrorMsg(result.error || t('Đăng nhập thất bại.', 'Sign in failed.'));
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (regName.trim().length < 2) {
      setErrorMsg(
        t('Họ và tên cần tối thiểu 2 ký tự.', 'Full name must be at least 2 characters.')
      );
      return;
    }
    if (!regEmail.trim() || !regEmail.includes('@')) {
      setErrorMsg(t('Vui lòng nhập email hợp lệ.', 'Please enter a valid email address.'));
      return;
    }
    if (regPassword.length < 6) {
      setErrorMsg(
        t('Mật khẩu cần tối thiểu 6 ký tự.', 'Password must be at least 6 characters.')
      );
      return;
    }
    setSubmitting(true);
    const result = await onRegister({
      name: regName.trim(),
      email: regEmail.trim(),
      password: regPassword,
      currentSemesterId: regSemesterId,
    });
    setSubmitting(false);
    if (result.ok) {
      onClose();
    } else {
      setErrorMsg(result.error || t('Không thể tạo tài khoản.', 'Could not create account.'));
    }
  };

  const handleGooglePick = async (email: string, name: string) => {
    setErrorMsg(null);
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg(t('Email Google không hợp lệ.', 'Invalid Google email address.'));
      return;
    }
    setSubmitting(true);
    const result = await onLoginWithGoogle({
      email: email.trim(),
      name: name.trim() || email.split('@')[0],
    });
    setSubmitting(false);
    if (result.ok) {
      onClose();
    } else {
      setErrorMsg(result.error || t('Đăng nhập Google thất bại.', 'Google sign-in failed.'));
    }
  };

  return (
    <div
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        backgroundColor: 'var(--backdrop)',
      }}
    >
      <div
        className="animate-surface-enter"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        style={{
          width: '100%',
          maxWidth: 440,
          borderRadius: 10,
          border: '1px solid var(--border)',
          backgroundColor: 'var(--surface)',
          boxShadow: 'var(--shadow-float)',
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 12,
            paddingBottom: 14,
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  fontWeight: 700,
                  padding: '2px 6px',
                  borderRadius: 4,
                  backgroundColor: 'var(--accent)',
                  color: 'var(--on-accent)',
                }}
              >
                FPT
              </span>
              <h2
                id="auth-modal-title"
                style={{
                  margin: 0,
                  fontSize: 17,
                  fontWeight: 650,
                  letterSpacing: '-0.015em',
                  color: 'var(--ink)',
                }}
              >
                {isGoogleChooser
                  ? t('Chọn tài khoản Google', 'Choose a Google account')
                  : tab === 'login'
                    ? t('Đăng nhập FPT Study Hub', 'Sign in to FPT Study Hub')
                    : t('Tạo tài khoản học tập', 'Create your study account')}
              </h2>
            </div>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-muted)' }}>
              {t(
                'Lưu tiến độ môn học, tài liệu cá nhân và lộ trình từng kỳ.',
                'Save your course progress, study vault access, and semester roadmap.'
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('Đóng cửa sổ', 'Close dialog')}
            style={{
              width: 30,
              height: 30,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 6,
              border: '1px solid var(--border)',
              backgroundColor: 'transparent',
              color: 'var(--ink-muted)',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <X size={16} strokeWidth={1.75} />
          </button>
        </div>

        {isGoogleChooser ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <button
              type="button"
              onClick={() => {
                setIsGoogleChooser(false);
                setErrorMsg(null);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                border: 'none',
                background: 'transparent',
                padding: 0,
                fontSize: 13,
                fontWeight: 550,
                color: 'var(--ink-muted)',
                cursor: 'pointer',
                alignSelf: 'flex-start',
              }}
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>{t('Quay lại đăng nhập Email', 'Back to Email sign in')}</span>
            </button>

            <div style={{ borderTop: '1px solid var(--border)' }}>
              {PRESET_GOOGLE_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  disabled={submitting}
                  onClick={() => handleGooglePick(acc.email, acc.name)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '11px 8px',
                    border: 'none',
                    borderBottom: '1px solid var(--border)',
                    backgroundColor: 'transparent',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--bg-subtle)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                    <span
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 6,
                        backgroundColor: 'var(--bg-subtle)',
                        border: '1px solid var(--border)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 11.5,
                        fontWeight: 700,
                        color: 'var(--ink)',
                        flexShrink: 0,
                      }}
                    >
                      {acc.name
                        .split(' ')
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((p) => p[0])
                        .join('')
                        .toUpperCase()}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink)' }}>
                        {acc.name}
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 12,
                          color: 'var(--ink-muted)',
                        }}
                      >
                        {acc.email}
                      </div>
                    </div>
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11.5,
                      color: 'var(--ink-faint)',
                    }}
                  >
                    {t(acc.tagVi, acc.tagEn)}
                  </span>
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleGooglePick(customGoogleEmail, customGoogleName);
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <span style={{ fontSize: 12.5, fontWeight: 550, color: 'var(--ink-secondary)' }}>
                  {t('Tên hiển thị', 'Display name')}
                </span>
                <div style={inputWrapStyle}>
                  <User size={14} strokeWidth={1.75} color="var(--ink-faint)" />
                  <input
                    type="text"
                    value={customGoogleName}
                    onChange={(e) => setCustomGoogleName(e.target.value)}
                    placeholder={t('Ví dụ: Lê Anh Tuấn', 'e.g. Tuan Le')}
                    style={inputInnerStyle}
                  />
                </div>
              </label>

              <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <span style={{ fontSize: 12.5, fontWeight: 550, color: 'var(--ink-secondary)' }}>
                  Google Email
                </span>
                <div style={inputWrapStyle}>
                  <Mail size={14} strokeWidth={1.75} color="var(--ink-faint)" />
                  <input
                    type="email"
                    required
                    value={customGoogleEmail}
                    onChange={(e) => setCustomGoogleEmail(e.target.value)}
                    placeholder="name@fpt.edu.vn"
                    style={inputInnerStyle}
                  />
                </div>
              </label>

              {errorMsg ? (
                <div
                  role="alert"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 10px',
                    borderRadius: 6,
                    border: '1px solid var(--danger-border)',
                    backgroundColor: 'var(--danger-soft)',
                    color: 'var(--danger)',
                    fontSize: 12.5,
                  }}
                >
                  <AlertCircle size={14} strokeWidth={1.75} />
                  <span>{errorMsg}</span>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  height: 38,
                  borderRadius: 6,
                  border: '1px solid var(--accent)',
                  backgroundColor: 'var(--accent)',
                  color: 'var(--on-accent)',
                  fontSize: 13.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <CheckCircle2 size={15} strokeWidth={1.75} />
                <span>
                  {submitting
                    ? t('Đang xác thực...', 'Signing in...')
                    : t('Đăng nhập với Google này', 'Continue with this Google account')}
                </span>
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* Segmented Tabs */}
            <div
              role="tablist"
              aria-label={t('Chế độ xác thực', 'Auth mode')}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 4,
                padding: 3,
                borderRadius: 6,
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg)',
              }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'login'}
                onClick={() => {
                  setTab('login');
                  setErrorMsg(null);
                }}
                style={{
                  height: 30,
                  border: 'none',
                  borderRadius: 4,
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: 'pointer',
                  backgroundColor: tab === 'login' ? 'var(--surface)' : 'transparent',
                  color: tab === 'login' ? 'var(--ink)' : 'var(--ink-muted)',
                }}
              >
                {t('Đăng nhập', 'Sign in')}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'register'}
                onClick={() => {
                  setTab('register');
                  setErrorMsg(null);
                }}
                style={{
                  height: 30,
                  border: 'none',
                  borderRadius: 4,
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: 'pointer',
                  backgroundColor: tab === 'register' ? 'var(--surface)' : 'transparent',
                  color: tab === 'register' ? 'var(--ink)' : 'var(--ink-muted)',
                }}
              >
                {t('Tạo tài khoản', 'Create account')}
              </button>
            </div>

            <button
              type="button"
              disabled={submitting}
              onClick={() => {
                setIsGoogleChooser(true);
                setErrorMsg(null);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                height: 38,
                borderRadius: 6,
                border: '1px solid var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
                fontSize: 13.5,
                fontWeight: 550,
                cursor: 'pointer',
              }}
            >
              <GoogleGMark />
              <span>{t('Tiếp tục với Google', 'Continue with Google')}</span>
            </button>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontSize: 12,
                color: 'var(--ink-faint)',
              }}
            >
              <span style={{ flex: 1, height: 1, backgroundColor: 'var(--border)' }} />
              <span>{t('hoặc dùng Email', 'or use Email')}</span>
              <span style={{ flex: 1, height: 1, backgroundColor: 'var(--border)' }} />
            </div>

            {tab === 'login' ? (
              <form
                onSubmit={handleLoginSubmit}
                noValidate
                style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 550, color: 'var(--ink-secondary)' }}>
                    Email
                  </span>
                  <div style={inputWrapStyle}>
                    <Mail size={14} strokeWidth={1.75} color="var(--ink-faint)" />
                    <input
                      type="email"
                      autoComplete="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="sv@fpt.edu.vn"
                      style={inputInnerStyle}
                    />
                  </div>
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 550, color: 'var(--ink-secondary)' }}>
                    {t('Mật khẩu', 'Password')}
                  </span>
                  <div style={inputWrapStyle}>
                    <Lock size={14} strokeWidth={1.75} color="var(--ink-faint)" />
                    <input
                      type="password"
                      autoComplete="current-password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••"
                      style={inputInnerStyle}
                    />
                  </div>
                </label>

                {errorMsg ? (
                  <div
                    role="alert"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '8px 10px',
                      borderRadius: 6,
                      border: '1px solid var(--danger-border)',
                      backgroundColor: 'var(--danger-soft)',
                      color: 'var(--danger)',
                      fontSize: 12.5,
                    }}
                  >
                    <AlertCircle size={14} strokeWidth={1.75} />
                    <span>{errorMsg}</span>
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  style={{
                    height: 38,
                    borderRadius: 6,
                    border: '1px solid var(--accent)',
                    backgroundColor: 'var(--accent)',
                    color: 'var(--on-accent)',
                    fontSize: 13.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                    marginTop: 4,
                  }}
                >
                  {submitting
                    ? t('Đang đăng nhập...', 'Signing in...')
                    : t('Đăng nhập', 'Sign in')}
                </button>
              </form>
            ) : (
              <form
                onSubmit={handleRegisterSubmit}
                noValidate
                style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 550, color: 'var(--ink-secondary)' }}>
                    {t('Họ và tên', 'Full name')}
                  </span>
                  <div style={inputWrapStyle}>
                    <User size={14} strokeWidth={1.75} color="var(--ink-faint)" />
                    <input
                      type="text"
                      autoComplete="name"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder={t('Nguyễn Văn An', 'Nguyen Van An')}
                      style={inputInnerStyle}
                    />
                  </div>
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 550, color: 'var(--ink-secondary)' }}>
                    Email
                  </span>
                  <div style={inputWrapStyle}>
                    <Mail size={14} strokeWidth={1.75} color="var(--ink-faint)" />
                    <input
                      type="email"
                      autoComplete="email"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="sv@fpt.edu.vn"
                      style={inputInnerStyle}
                    />
                  </div>
                </label>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    <span style={{ fontSize: 12.5, fontWeight: 550, color: 'var(--ink-secondary)' }}>
                      {t('Mật khẩu (>= 6)', 'Password (>= 6)')}
                    </span>
                    <div style={inputWrapStyle}>
                      <Lock size={14} strokeWidth={1.75} color="var(--ink-faint)" />
                      <input
                        type="password"
                        autoComplete="new-password"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="••••••"
                        style={inputInnerStyle}
                      />
                    </div>
                  </label>

                  <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    <span style={{ fontSize: 12.5, fontWeight: 550, color: 'var(--ink-secondary)' }}>
                      {t('Học kỳ hiện tại', 'Semester')}
                    </span>
                    <div style={inputWrapStyle}>
                      <GraduationCap size={14} strokeWidth={1.75} color="var(--ink-faint)" />
                      <select
                        value={regSemesterId}
                        onChange={(e) => setRegSemesterId(e.target.value)}
                        style={inputInnerStyle}
                      >
                        {semesters.map((sem) => (
                          <option key={sem.id} value={sem.id}>
                            {cleanTitle(bi(sem.name, sem.nameEn), lang)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </label>
                </div>

                {errorMsg ? (
                  <div
                    role="alert"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '8px 10px',
                      borderRadius: 6,
                      border: '1px solid var(--danger-border)',
                      backgroundColor: 'var(--danger-soft)',
                      color: 'var(--danger)',
                      fontSize: 12.5,
                    }}
                  >
                    <AlertCircle size={14} strokeWidth={1.75} />
                    <span>{errorMsg}</span>
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  style={{
                    height: 38,
                    borderRadius: 6,
                    border: '1px solid var(--accent)',
                    backgroundColor: 'var(--accent)',
                    color: 'var(--on-accent)',
                    fontSize: 13.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                    marginTop: 4,
                  }}
                >
                  {submitting
                    ? t('Đang tạo tài khoản...', 'Creating account...')
                    : t('Tạo tài khoản học tập', 'Create study account')}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
};
