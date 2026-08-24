import React from 'react';
import { Lock, UserPlus, ShieldCheck, ArrowRight, Sparkles, LucideIcon } from 'lucide-react';
import { useLanguage } from '../utils/i18n';

interface Props {
  title: string;
  description: string;
  serviceName: string;
  icon: LucideIcon;
  onOpenAuth: (mode: 'LOGIN' | 'REGISTER') => void;
}

export const AuthBarrier: React.FC<Props> = ({
  title,
  description,
  serviceName,
  icon: Icon,
  onOpenAuth,
}) => {
  const { t } = useLanguage();

  return (
    <div className="max-w-3xl mx-auto my-6 bg-white rounded-2xl border-2 border-slate-200 shadow-sm overflow-hidden" id="auth-barrier-view">
      {/* Top MEA Header Strip */}
      <div className="bg-[#0B2545] text-white p-6 sm:p-8 relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center text-xl font-black shadow-md shrink-0">
              🏛️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-orange-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                  Authentication Gate
                </span>
                <span className="text-xs text-slate-300 font-semibold">{t('gov_india', 'Government of India')}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white mt-0.5">
                {title}
              </h2>
            </div>
          </div>

          <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 text-white flex items-center justify-center shrink-0 self-start sm:self-center">
            <Icon className="w-6 h-6 text-amber-300" />
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
          <Lock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-amber-900 leading-relaxed">
            <p className="font-bold mb-1">Citizen Privacy & Verification Notice:</p>
            <p>{description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {/* Action 1: Login */}
          <div
            onClick={() => onOpenAuth('LOGIN')}
            className="border-2 border-blue-200 hover:border-blue-600 bg-blue-50/40 hover:bg-blue-50/80 p-5 rounded-xl cursor-pointer transition flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-3 shadow-sm group-hover:scale-105 transition">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition">
                {t('existing_user_login', 'Existing User Login')}
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Log in with your registered Login ID / Email to access {serviceName}.
              </p>
            </div>
            <button
              type="button"
              className="mt-4 w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition flex items-center justify-center gap-1.5 shadow"
            >
              <span>{t('card2_btn', 'Login to Account')}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
            </button>
          </div>

          {/* Action 2: Register */}
          <div
            onClick={() => onOpenAuth('REGISTER')}
            className="border-2 border-orange-200 hover:border-orange-500 bg-orange-50/40 hover:bg-orange-50/80 p-5 rounded-xl cursor-pointer transition flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 flex items-center justify-center mb-3 shadow-sm group-hover:scale-105 transition">
                <UserPlus className="w-5 h-5 font-bold" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-orange-700 transition">
                {t('new_user_reg', 'New User Registration')}
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                First time applying or tracking? Register your citizen profile in 60 seconds.
              </p>
            </div>
            <button
              type="button"
              className="mt-4 w-full py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white text-xs font-bold rounded-lg transition flex items-center justify-center gap-1.5 shadow"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('card1_btn', 'Register New Citizen')}</span>
            </button>
          </div>
        </div>

        {/* Security Assurance */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Secure 256-Bit Encrypted Citizen Database</span>
          </div>
          <span className="font-semibold text-slate-700">Official Portal • MEA</span>
        </div>
      </div>
    </div>
  );
};
