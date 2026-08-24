import React, { useState } from 'react';
import { Bell, Mail, Send, CheckCircle2, ShieldCheck, Sparkles, Volume2, Clock, Inbox } from 'lucide-react';
import { StatusUpdateLog, UserAccount } from '../types';
import { AuthBarrier } from './AuthBarrier';
import { useLanguage } from '../utils/i18n';

interface Props {
  currentUser?: UserAccount | null;
  logs: StatusUpdateLog[];
  onTriggerTestPush: () => void;
  onOpenAuth?: (mode: 'LOGIN' | 'REGISTER') => void;
}

export const NotificationCenter: React.FC<Props> = ({
  currentUser,
  logs,
  onTriggerTestPush,
  onOpenAuth,
}) => {
  const { t } = useLanguage();

  if (!currentUser) {
    return (
      <AuthBarrier
        title={t('auth_barrier_heading', 'Authentication Required: Notifications')}
        serviceName={t('nav_notifications', 'Notifications')}
        description="Application status updates, appointment confirmations, and Police Inquiry alerts are private citizen communication logs. Please login or register to view your dispatched notifications."
        icon={Bell}
        onOpenAuth={onOpenAuth || (() => {})}
      />
    );
  }

  const [selectedLog, setSelectedLog] = useState<StatusUpdateLog | null>(logs[0] || null);
  const [notificationPermission, setNotificationPermission] = useState<string>(
    typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'default'
  );

  const requestBrowserPush = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
      if (permission === 'granted') {
        new Notification('Passport Seva Alert', {
          body: 'Push notifications enabled. You will receive real-time updates on police verification and passport dispatch.',
        });
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-8 space-y-6" id="notification-center-view">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-orange-100 text-orange-800 text-[10px] sm:text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
              {t('nav_notifications', 'Notification Center')}
            </span>
            <span className="text-xs text-slate-500">Citizen: {currentUser.email}</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
            {t('notif_heading', 'Notifications & Dispatch Logs')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            {t('notif_subheading', 'Real-time status updates and automated notifications triggered as your passport application advances through processing stages.')}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {notificationPermission !== 'granted' ? (
            <button
              onClick={requestBrowserPush}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition shadow"
            >
              <Bell className="w-4 h-4" /> <span>Enable Push Alerts</span>
            </button>
          ) : (
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-xl">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Push Enabled
            </span>
          )}

          <button
            onClick={onTriggerTestPush}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-800 text-xs font-bold rounded-xl transition"
          >
            <Volume2 className="w-4 h-4 text-orange-600" /> <span>Simulate Notification</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Email Log List & Detailed Preview */}
      {logs.length === 0 ? (
        <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-300">
          <Inbox className="w-10 h-10 mx-auto text-slate-400 mb-2" />
          <p className="font-bold text-sm text-slate-700">No Dispatched Notifications Yet</p>
          <p className="text-xs text-slate-500 mt-1">
            Notifications and SMS triggers will appear here as soon as you submit a passport application or advance its milestone.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Log List */}
          <div className="lg:col-span-1 border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100 max-h-[480px] overflow-y-auto bg-slate-50">
            <div className="p-3 bg-slate-100 text-xs font-bold text-slate-700 uppercase tracking-wider sticky top-0 border-b border-slate-200">
              Dispatched Email Inbox ({logs.length})
            </div>

            {logs.map((log) => (
              <button
                key={log.id}
                onClick={() => setSelectedLog(log)}
                className={`w-full text-left p-3.5 transition flex flex-col gap-1 ${
                  selectedLog?.id === log.id ? 'bg-white border-l-4 border-l-orange-500 shadow-sm' : 'hover:bg-slate-100/80'
                }`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-slate-900 font-mono">{log.arn}</span>
                  <span className="text-slate-400 text-[10px] flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {log.timestamp}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-800 truncate">{log.emailSubject}</p>
                <p className="text-[11px] text-slate-500 line-clamp-1">{log.description}</p>
              </button>
            ))}
          </div>

          {/* Detailed Email View */}
          <div className="lg:col-span-2 border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm flex flex-col">
            {selectedLog ? (
              <div className="flex-1 flex flex-col">
                <div className="p-4 bg-slate-50 border-b border-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">
                      From: Passport Seva Official Alerts &lt;alerts@passportindia.gov.in&gt;
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono">{selectedLog.timestamp}</span>
                  </div>
                  <div className="text-xs text-slate-700">
                    <strong>To:</strong> {selectedLog.emailSentTo}
                  </div>
                  <div className="text-xs font-bold text-slate-900 pt-1">
                    <strong>Subject:</strong> {selectedLog.emailSubject}
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 text-xs sm:text-sm text-slate-800 leading-relaxed font-sans">
                  {/* Formal Gov Email Header */}
                  <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-900 text-amber-400 flex items-center justify-center text-xs font-bold">
                      🏛️
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-[#0B2545]">Ministry of External Affairs, Government of India</h4>
                      <p className="text-[10px] text-slate-500">Central Passport Organization • PSP Division</p>
                    </div>
                  </div>

                  <p className="text-slate-800 font-medium">{selectedLog.emailPreview}</p>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Application Reference Number (ARN):</span>
                      <span className="font-mono font-bold text-slate-900">{selectedLog.arn}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Milestone Event:</span>
                      <span className="font-semibold text-emerald-700">{selectedLog.description}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Timestamp:</span>
                      <span className="font-mono text-slate-700">{selectedLog.timestamp}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 pt-3">
                    Please keep your ARN safe for future correspondence. You may log in to Passport Seva 2.0 at any time to track updates or download appointment receipt slips.
                  </p>

                  <div className="pt-4 border-t border-slate-200 text-[11px] text-slate-400 flex items-center justify-between">
                    <span>This is a system-generated alert from Passport Seva Portal.</span>
                    <span className="font-semibold text-emerald-600 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified Dispatch
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center p-12 text-slate-400 text-xs">
                Select an email log from the list to preview details.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
