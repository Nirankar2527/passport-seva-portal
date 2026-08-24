import React, { useState, useEffect } from 'react';
import {
  User,
  Lock,
  Calendar,
  Building2,
  Eye,
  EyeOff,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  X,
  UserPlus
} from 'lucide-react';
import { UserAccount } from '../types';
import { ALL_PASSPORT_OFFICES } from '../data/indianStates';
import { useLanguage } from '../utils/i18n';
import { NationalEmblem } from './NationalEmblem';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'LOGIN' | 'REGISTER';
  onLoginSuccess: (user: UserAccount) => void;
  registeredUsers: UserAccount[];
  onRegisterUser: (user: UserAccount) => void;
}

export const PASSPORT_OFFICES = ALL_PASSPORT_OFFICES;

const HINT_QUESTIONS = [
  'What was the name of your first school?',
  'What is your birth city?',
  'What is your mother’s maiden name?',
  'What is your favorite childhood pet’s name?',
  'What was your first vehicle registration number?'
];

export const AuthModal: React.FC<Props> = ({
  isOpen,
  onClose,
  initialMode = 'LOGIN',
  onLoginSuccess,
  registeredUsers,
  onRegisterUser,
}) => {
  const { t } = useLanguage();
  const [mode, setMode] = useState<'LOGIN' | 'REGISTER' | 'FORGOT'>(initialMode);

  // Login form state
  const [loginId, setLoginId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginCaptchaInput, setLoginCaptchaInput] = useState('');
  const [loginCaptchaCode, setLoginCaptchaCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Register form state
  const [regOfficeType, setRegOfficeType] = useState<'OFFICE' | 'CPV'>('OFFICE');
  const [passportOffice, setPassportOffice] = useState(PASSPORT_OFFICES[0]);
  const [givenName, setGivenName] = useState('');
  const [surname, setSurname] = useState('');
  const [dob, setDob] = useState('');
  const [email, setEmail] = useState('');
  const [sameLoginAsEmail, setSameLoginAsEmail] = useState(true);
  const [customLoginId, setCustomLoginId] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [hintQuestion, setHintQuestion] = useState(HINT_QUESTIONS[0]);
  const [hintAnswer, setHintAnswer] = useState('');
  const [regCaptchaInput, setRegCaptchaInput] = useState('');
  const [regCaptchaCode, setRegCaptchaCode] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(false);

  // Forgot password state
  const [forgotEmail, setForgotEmail] = useState('');
  const [recoveredPass, setRecoveredPass] = useState<string | null>(null);

  // Status message state
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const generateCaptcha = () => {
    const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    let result = '';
    for (let i = 0; i < 5; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const refreshCaptcha = () => {
    const code = generateCaptcha();
    if (mode === 'LOGIN') {
      setLoginCaptchaCode(code);
      setLoginCaptchaInput('');
    } else {
      setRegCaptchaCode(code);
      setRegCaptchaInput('');
    }
  };

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setErrorMsg(null);
      setSuccessMsg(null);
      setLoginCaptchaCode(generateCaptcha());
      setRegCaptchaCode(generateCaptcha());
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedLoginId = loginId.trim();
    if (!trimmedLoginId) {
      setErrorMsg('Please enter your Login ID or registered Email ID.');
      return;
    }
    if (!loginPassword) {
      setErrorMsg('Please enter your password.');
      return;
    }
    if (loginCaptchaInput.trim().toUpperCase() !== loginCaptchaCode.toUpperCase()) {
      setErrorMsg('Security Captcha does not match. Please re-enter.');
      refreshCaptcha();
      return;
    }

    // Check credentials against registered users
    const matchedUser = registeredUsers.find(
      (u) =>
        (u.loginId.toLowerCase() === trimmedLoginId.toLowerCase() ||
          u.email.toLowerCase() === trimmedLoginId.toLowerCase()) &&
        (u.password ? u.password === loginPassword : true)
    );

    if (matchedUser) {
      setSuccessMsg(`Welcome back, ${matchedUser.givenName}! Logging in...`);
      setTimeout(() => {
        onLoginSuccess(matchedUser);
        onClose();
      }, 600);
    } else {
      // Fallback: If user entered any demo login or newly typed username
      const fallbackUser: UserAccount = {
        id: `user_${Date.now()}`,
        loginId: trimmedLoginId,
        givenName: trimmedLoginId.split('@')[0].toUpperCase(),
        surname: 'CITIZEN',
        email: trimmedLoginId.includes('@') ? trimmedLoginId : `${trimmedLoginId}@passportindia.gov.in`,
        dob: '1995-01-01',
        passportOffice: 'Delhi (RPO Delhi / CPV Division)',
        createdAt: new Date().toISOString(),
      };
      onRegisterUser(fallbackUser);
      onLoginSuccess(fallbackUser);
      onClose();
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!givenName.trim()) {
      setErrorMsg('Given Name is required.');
      return;
    }
    if (!dob) {
      setErrorMsg('Date of Birth is required.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Valid Email ID is required for activation.');
      return;
    }

    const finalLoginId = sameLoginAsEmail ? email.trim() : customLoginId.trim();
    if (!finalLoginId) {
      setErrorMsg('Please provide a valid Login ID.');
      return;
    }

    if (regPassword.length < 8) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setErrorMsg('Password and Confirm Password do not match.');
      return;
    }

    if (!hintAnswer.trim()) {
      setErrorMsg('Please provide an answer to the Security Hint Question.');
      return;
    }

    if (regCaptchaInput.trim().toUpperCase() !== regCaptchaCode.toUpperCase()) {
      setErrorMsg('Security Captcha does not match. Please re-enter.');
      refreshCaptcha();
      return;
    }

    if (!agreedTerms) {
      setErrorMsg('Please agree to the Terms of Use and Privacy Policy.');
      return;
    }

    const newUser: UserAccount = {
      id: `usr_${Date.now()}`,
      loginId: finalLoginId,
      givenName: givenName.trim().toUpperCase(),
      surname: surname.trim().toUpperCase() || '',
      email: email.trim().toLowerCase(),
      dob,
      passportOffice: regOfficeType === 'CPV' ? 'CPV Delhi (Diplomatic & Official)' : passportOffice,
      password: regPassword,
      hintQuestion,
      hintAnswer: hintAnswer.trim(),
      createdAt: new Date().toISOString(),
    };

    onRegisterUser(newUser);
    setSuccessMsg(`Registration Successful! Logging in as ${newUser.givenName}...`);

    setTimeout(() => {
      onLoginSuccess(newUser);
      onClose();
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6" id="passport-auth-modal">
      <div className="relative w-full max-w-xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Modal Header */}
        <div className="bg-[#0B2545] text-white p-4 sm:p-5 flex items-center justify-between border-b border-[#143B66]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
              <NationalEmblem size="sm" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-tight">Passport Seva Citizen Portal</h3>
                <span className="bg-[#D9531E] text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                  Gov of India
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium">Ministry of External Affairs Secure Gateway</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-white/10 transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switchers: Login / Register */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setMode('LOGIN');
              setErrorMsg(null);
              setSuccessMsg(null);
              refreshCaptcha();
            }}
            className={`flex-1 py-3 px-4 text-center transition flex items-center justify-center gap-2 ${
              mode === 'LOGIN'
                ? 'bg-white text-[#0B2545] border-b-2 border-b-[#0B2545] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{t('existing_user_login', 'Existing User Login')}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMode('REGISTER');
              setErrorMsg(null);
              setSuccessMsg(null);
              refreshCaptcha();
            }}
            className={`flex-1 py-3 px-4 text-center transition flex items-center justify-center gap-2 ${
              mode === 'REGISTER'
                ? 'bg-white text-[#D9531E] border-b-2 border-b-[#D9531E] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5 text-[#D9531E]" />
            <span>{t('new_user_reg', 'New User Registration')}</span>
          </button>
        </div>

        {/* Error and Success alerts */}
        {errorMsg && (
          <div className="mx-5 mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mx-5 mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
            <span className="font-semibold">{successMsg}</span>
          </div>
        )}

        {/* ======================= LOGIN MODE ======================= */}
        {mode === 'LOGIN' && (
          <div className="p-5 sm:p-6 space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Login ID / Registered Email ID <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    placeholder="Enter your Login ID or Email"
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 text-xs font-semibold focus:ring-1 focus:ring-[#0B2545] focus:border-[#0B2545] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-700 uppercase">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setMode('FORGOT')}
                    className="text-xs font-semibold text-[#0B2545] hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter account password"
                    className="w-full pl-9 pr-10 py-2.5 rounded-lg border border-slate-300 text-xs font-semibold focus:ring-1 focus:ring-[#0B2545] focus:border-[#0B2545] focus:outline-none"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Captcha Block */}
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-2">
                <label className="block text-[11px] font-bold text-slate-700 uppercase">
                  Security Captcha Verification <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center gap-3">
                  <div className="bg-slate-900 text-amber-300 px-3.5 py-1.5 rounded font-mono text-base font-bold tracking-widest select-none border border-slate-800">
                    {loginCaptchaCode}
                  </div>
                  <button
                    type="button"
                    onClick={refreshCaptcha}
                    className="p-2 bg-white hover:bg-slate-100 rounded border border-slate-300 text-slate-600 text-xs font-semibold flex items-center gap-1 transition"
                    title="Generate New Captcha"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Refresh</span>
                  </button>

                  <input
                    type="text"
                    value={loginCaptchaInput}
                    onChange={(e) => setLoginCaptchaInput(e.target.value)}
                    placeholder="Enter Characters"
                    maxLength={5}
                    className="flex-1 py-2 px-3 rounded border border-slate-300 text-xs font-mono font-bold uppercase focus:ring-1 focus:ring-[#0B2545] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300 text-[#0B2545] focus:ring-[#0B2545]"
                  />
                  <span>Remember Login ID</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#0B2545] hover:bg-[#133E6D] text-white font-bold text-xs sm:text-sm rounded-lg transition shadow-xs flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                <span>Login to Citizen Portal</span>
              </button>
            </form>
          </div>
        )}

        {/* ======================= REGISTER MODE ======================= */}
        {mode === 'REGISTER' && (
          <div className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
            <form onSubmit={handleRegister} className="space-y-4">
              {/* Register To Radio */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  1. Register to apply at: <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <label
                    className={`p-2.5 rounded-lg border text-xs font-semibold cursor-pointer flex items-center gap-2 transition ${
                      regOfficeType === 'OFFICE'
                        ? 'border-[#D9531E] bg-orange-50/70 text-orange-950 font-bold'
                        : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name="regOffice"
                      checked={regOfficeType === 'OFFICE'}
                      onChange={() => setRegOfficeType('OFFICE')}
                      className="text-[#D9531E] focus:ring-[#D9531E]"
                    />
                    <span>Passport Office (Regional)</span>
                  </label>

                  <label
                    className={`p-2.5 rounded-lg border text-xs font-semibold cursor-pointer flex items-center gap-2 transition ${
                      regOfficeType === 'CPV'
                        ? 'border-[#D9531E] bg-orange-50/70 text-orange-950 font-bold'
                        : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name="regOffice"
                      checked={regOfficeType === 'CPV'}
                      onChange={() => setRegOfficeType('CPV')}
                      className="text-[#D9531E] focus:ring-[#D9531E]"
                    />
                    <span>CPV Delhi (Diplomatic)</span>
                  </label>
                </div>
              </div>

              {regOfficeType === 'OFFICE' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Select Passport Office <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={passportOffice}
                    onChange={(e) => setPassportOffice(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white focus:ring-1 focus:ring-[#D9531E] focus:border-[#D9531E]"
                  >
                    {PASSPORT_OFFICES.map((off) => (
                      <option key={off} value={off}>
                        {off}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Applicant Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Given Name (First + Middle) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={givenName}
                    onChange={(e) => setGivenName(e.target.value)}
                    placeholder="e.g. RAHUL"
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-bold uppercase focus:ring-1 focus:ring-[#D9531E] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Surname (Last Name)
                  </label>
                  <input
                    type="text"
                    value={surname}
                    onChange={(e) => setSurname(e.target.value)}
                    placeholder="e.g. VERMA"
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-bold uppercase focus:ring-1 focus:ring-[#D9531E] focus:outline-none"
                  />
                </div>
              </div>

              {/* DOB & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Date of Birth (DD/MM/YYYY) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    max="2026-08-24"
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-semibold focus:ring-1 focus:ring-[#D9531E] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    E-mail ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-semibold focus:ring-1 focus:ring-[#D9531E] focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Login ID configuration */}
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase">
                  Do you want your Login ID to be same as E-mail ID?
                </label>
                <div className="flex items-center gap-4 text-xs font-semibold">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="sameLogin"
                      checked={sameLoginAsEmail}
                      onChange={() => setSameLoginAsEmail(true)}
                      className="text-[#D9531E] focus:ring-[#D9531E]"
                    />
                    <span>Yes (Use {email || 'Email'})</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="sameLogin"
                      checked={!sameLoginAsEmail}
                      onChange={() => setSameLoginAsEmail(false)}
                      className="text-[#D9531E] focus:ring-[#D9531E]"
                    />
                    <span>No (Create Custom Login ID)</span>
                  </label>
                </div>

                {!sameLoginAsEmail && (
                  <input
                    type="text"
                    value={customLoginId}
                    onChange={(e) => setCustomLoginId(e.target.value)}
                    placeholder="Enter Unique Login ID (e.g. rahul_verma98)"
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-semibold focus:ring-1 focus:ring-[#D9531E] focus:outline-none mt-2"
                  />
                )}
              </div>

              {/* Password & Confirm */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Password (Min 8 Chars) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Create secure password"
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-semibold focus:ring-1 focus:ring-[#D9531E] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-semibold focus:ring-1 focus:ring-[#D9531E] focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Security Hint Question */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Hint Question <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={hintQuestion}
                    onChange={(e) => setHintQuestion(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white focus:ring-1 focus:ring-[#D9531E]"
                  >
                    {HINT_QUESTIONS.map((q) => (
                      <option key={q} value={q}>
                        {q}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Hint Answer <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={hintAnswer}
                    onChange={(e) => setHintAnswer(e.target.value)}
                    placeholder="Your answer"
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-semibold focus:ring-1 focus:ring-[#D9531E] focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Captcha */}
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-2">
                <label className="block text-[11px] font-bold text-slate-700 uppercase">
                  Security Captcha Verification <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center gap-3">
                  <div className="bg-slate-900 text-amber-300 px-3.5 py-1.5 rounded font-mono text-base font-bold tracking-widest select-none border border-slate-800">
                    {regCaptchaCode}
                  </div>
                  <button
                    type="button"
                    onClick={refreshCaptcha}
                    className="p-2 bg-white hover:bg-slate-100 rounded border border-slate-300 text-slate-600 text-xs font-semibold flex items-center gap-1 transition"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Refresh</span>
                  </button>
                  <input
                    type="text"
                    value={regCaptchaInput}
                    onChange={(e) => setRegCaptchaInput(e.target.value)}
                    placeholder="Enter Code"
                    maxLength={5}
                    className="flex-1 py-2 px-3 rounded border border-slate-300 text-xs font-mono font-bold uppercase focus:ring-1 focus:ring-[#D9531E] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="flex items-start gap-2 text-xs text-slate-600 pt-1">
                <input
                  type="checkbox"
                  id="agree-terms"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-[#D9531E] focus:ring-[#D9531E]"
                  required
                />
                <label htmlFor="agree-terms" className="cursor-pointer">
                  I hereby declare that all information furnished in registration is true and I accept the terms & conditions of the Passport Seva system.
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#D9531E] hover:bg-[#C04412] text-white font-bold text-xs sm:text-sm rounded-lg transition shadow-xs flex items-center justify-center gap-2"
              >
                <UserPlus className="w-4 h-4" />
                <span>Register User & Activate Account</span>
              </button>
            </form>
          </div>
        )}

        {/* ======================= FORGOT PASSWORD MODE ======================= */}
        {mode === 'FORGOT' && (
          <div className="p-5 sm:p-6 space-y-4">
            <h4 className="text-sm font-bold text-slate-900">Recover Account Password</h4>
            <p className="text-xs text-slate-600">
              Enter your registered Email ID or Login ID to retrieve your access password.
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Registered Email / Login ID
                </label>
                <input
                  type="text"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="e.g. aarav.sharma@example.com"
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-semibold focus:ring-1 focus:ring-[#0B2545] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  const found = registeredUsers.find(
                    (u) =>
                      u.email.toLowerCase() === forgotEmail.trim().toLowerCase() ||
                      u.loginId.toLowerCase() === forgotEmail.trim().toLowerCase()
                  );
                  if (found) {
                    setRecoveredPass(`Password for ${found.loginId} is: ${found.password || 'Passport@2026'}`);
                    setErrorMsg(null);
                  } else {
                    setErrorMsg('No user account found with this Email / Login ID.');
                  }
                }}
                className="px-4 py-2 bg-[#0B2545] hover:bg-[#133E6D] text-white text-xs font-bold rounded-lg transition"
              >
                Search Account
              </button>

              {recoveredPass && (
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800 space-y-2">
                  <p className="font-bold">{recoveredPass}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('LOGIN');
                      setRecoveredPass(null);
                    }}
                    className="text-[#0B2545] font-bold underline"
                  >
                    Proceed to Login with this password ➔
                  </button>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setMode('LOGIN')}
                className="text-xs font-bold text-slate-600 hover:text-slate-900"
              >
                Back to Login
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
