import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { UserDashboard } from './components/UserDashboard';
import { ApplicationWizard } from './components/ApplicationWizard';
import { TrackApplication } from './components/TrackApplication';
import { SpecimenPassportViewer } from './components/SpecimenPassportViewer';
import { AppointmentLocator } from './components/AppointmentLocator';
import { DocumentAdvisor } from './components/DocumentAdvisor';
import { FeeCalculator } from './components/FeeCalculator';
import { NotificationCenter } from './components/NotificationCenter';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { localDB } from './db/localDatabase';
import { PassportApplication, ApplicationStatus, StatusUpdateLog, UserAccount } from './types';
import { Bell, CheckCircle2, Sparkles, X, Mail, ShieldCheck } from 'lucide-react';
import { useLanguage } from './utils/i18n';

export default function App() {
  const { t } = useLanguage();

  // Auth state: initialized from localDB
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    return localDB.getCurrentSession();
  });

  const [registeredUsers, setRegisteredUsers] = useState<UserAccount[]>(() => {
    return localDB.getRegisteredUsers();
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');

  // Persistence state from localDB
  const [applications, setApplications] = useState<PassportApplication[]>(() => {
    return localDB.getAllApplications();
  });

  const [statusLogs, setStatusLogs] = useState<StatusUpdateLog[]>(() => {
    return localDB.getAllStatusLogs();
  });

  const [activeTab, setActiveTab] = useState<string>('DASHBOARD');
  const [selectedSpecimenApp, setSelectedSpecimenApp] = useState<PassportApplication | null>(() => {
    const all = localDB.getAllApplications();
    return all.length > 0 ? all[0] : null;
  });

  // Accessibility State (Font Scaling)
  const [fontSize, setFontSize] = useState<'small' | 'normal' | 'large'>(() => {
    try {
      const saved = localStorage.getItem('passport_seva_font_size');
      if (saved === 'small' || saved === 'normal' || saved === 'large') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'normal';
  });

  // Apply real-time font scaling across the entire document
  useEffect(() => {
    try {
      localStorage.setItem('passport_seva_font_size', fontSize);
    } catch {
      // ignore
    }

    if (fontSize === 'small') {
      document.documentElement.style.fontSize = '14px';
    } else if (fontSize === 'large') {
      document.documentElement.style.fontSize = '18.5px';
    } else {
      document.documentElement.style.fontSize = '16px';
    }
  }, [fontSize]);

  const [language, setLanguage] = useState('EN');

  // Live Toast Notification
  const [toastMessage, setToastMessage] = useState<{
    title: string;
    body: string;
    type?: 'email' | 'push' | 'success';
  } | null>(null);

  // Sync state changes with localDB
  const refreshFromLocalDB = () => {
    setRegisteredUsers(localDB.getRegisteredUsers());
    setApplications(localDB.getAllApplications());
    setStatusLogs(localDB.getAllStatusLogs());
    setCurrentUser(localDB.getCurrentSession());
  };

  const handleOpenAuth = (mode: 'LOGIN' | 'REGISTER') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleLoginSuccess = (user: UserAccount) => {
    setCurrentUser(user);
    localDB.setCurrentSession(user);
    setToastMessage({
      title: `Welcome, ${user.givenName} ${user.surname}`,
      body: `Logged in to Passport Office: ${user.passportOffice.split('(')[0].trim()}`,
      type: 'success',
    });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleRegisterUser = (newUser: UserAccount) => {
    localDB.saveUser(newUser);
    setRegisteredUsers(localDB.getRegisteredUsers());
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localDB.setCurrentSession(null);
    setActiveTab('DASHBOARD');
    setToastMessage({
      title: 'Logged Out',
      body: 'You have been safely signed out of Passport Seva.',
      type: 'email',
    });
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Advance application status with automated email and notification dispatch
  const handleAdvanceStatus = (appId: string, nextStatus: ApplicationStatus) => {
    const updated = localDB.updateApplicationStatus(appId, nextStatus);
    if (!updated) return;

    // Refresh state from localDB
    setApplications(localDB.getAllApplications());
    setStatusLogs(localDB.getAllStatusLogs());

    const targetApp = localDB.getApplicationByArn(appId);
    if (targetApp) {
      if (selectedSpecimenApp?.id === appId) {
        setSelectedSpecimenApp(targetApp);
      }

      const subject = `Passport Seva Alert - ${appId} moved to ${nextStatus.replace(/_/g, ' ')}`;
      setToastMessage({
        title: subject,
        body: `Automated status update dispatched to ${targetApp.address.email}`,
        type: 'email',
      });

      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
        new Notification(subject, {
          body: `ARN: ${appId} - Status is now ${nextStatus.replace(/_/g, ' ')}`,
        });
      }

      setTimeout(() => {
        setToastMessage(null);
      }, 5000);
    }
  };

  // Create new application handler
  const handleApplicationCreated = (newApp: PassportApplication) => {
    localDB.saveApplication(newApp);
    setApplications(localDB.getAllApplications());
    setStatusLogs(localDB.getAllStatusLogs());
    setSelectedSpecimenApp(newApp);

    setToastMessage({
      title: `Application Registered: ${newApp.id}`,
      body: `Biometric Specimen generated! Automated confirmation email sent to ${newApp.address.email}.`,
      type: 'success',
    });

    // Switch to Specimen viewer
    setActiveTab('SPECIMEN');

    setTimeout(() => {
      setToastMessage(null);
    }, 6000);
  };

  const handleUpdateSpecimenPhoto = (dataUrl: string) => {
    if (selectedSpecimenApp) {
      const updated: PassportApplication = {
        ...selectedSpecimenApp,
        documents: {
          ...selectedSpecimenApp.documents,
          photoDataUrl: dataUrl,
        },
      };
      setSelectedSpecimenApp(updated);
      localDB.saveApplication(updated);
      setApplications(localDB.getAllApplications());
    }
  };

  // Filter notifications specifically belonging to the active logged-in citizen
  const userNotifications = currentUser
    ? statusLogs.filter((log) => {
        const app = applications.find((a) => a.id === log.arn);
        return (
          app?.userId === currentUser.id ||
          log.emailSentTo.toLowerCase() === currentUser.email.toLowerCase() ||
          (currentUser.id === 'user_aarav' && (app?.userId === 'user_default' || log.arn === 'DEL20268492019'))
        );
      })
    : [];

  return (
    <div
      className="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-900"
      id="passport-seva-root"
    >
      {/* Official Government Header */}
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => {
          if ((tab === 'APPLY' || tab === 'TRACK' || tab === 'SPECIMEN' || tab === 'NOTIFICATIONS') && !currentUser) {
            // Switch to tab so the AuthBarrier component is displayed clearly
            setActiveTab(tab);
          } else {
            setActiveTab(tab);
          }
        }}
        fontSize={fontSize}
        onSetFontSize={setFontSize}
        unreadCount={currentUser ? userNotifications.length : 0}
        currentUser={currentUser}
        onOpenAuth={handleOpenAuth}
        onLogout={handleLogout}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md bg-slate-900 text-white rounded-2xl p-4 shadow-2xl border border-slate-700 flex items-start gap-3 animate-in slide-in-from-bottom-5">
          <div className="w-9 h-9 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0 mt-0.5">
            {toastMessage.type === 'email' ? <Mail className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
          </div>
          <div className="flex-1 pr-2">
            <h4 className="font-bold text-xs sm:text-sm text-white">{toastMessage.title}</h4>
            <p className="text-xs text-slate-300 mt-0.5">{toastMessage.body}</p>
          </div>
          <button
            onClick={() => setToastMessage(null)}
            className="text-slate-400 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main App Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:py-8 space-y-6">
        {activeTab === 'DASHBOARD' && (
          <UserDashboard
            currentUser={currentUser}
            applications={applications}
            onStartNewApplication={() => {
              if (!currentUser) {
                handleOpenAuth('LOGIN');
              } else {
                setActiveTab('APPLY');
              }
            }}
            onNavigateTab={setActiveTab}
            onSelectSpecimen={(app) => {
              setSelectedSpecimenApp(app);
              setActiveTab('SPECIMEN');
            }}
            onOpenAuth={handleOpenAuth}
          />
        )}

        {activeTab === 'APPLY' && (
          <ApplicationWizard
            currentUser={currentUser}
            onApplicationCreated={handleApplicationCreated}
            onCancel={() => setActiveTab('DASHBOARD')}
            onOpenAuth={handleOpenAuth}
          />
        )}

        {activeTab === 'TRACK' && (
          <TrackApplication
            currentUser={currentUser}
            applications={applications}
            onSelectSpecimen={(app) => {
              setSelectedSpecimenApp(app);
              setActiveTab('SPECIMEN');
            }}
            onAdvanceStatus={handleAdvanceStatus}
            onOpenAuth={handleOpenAuth}
          />
        )}

        {activeTab === 'SPECIMEN' && (
          <SpecimenPassportViewer
            currentUser={currentUser}
            application={
              selectedSpecimenApp ||
              applications.find((a) => a.userId === currentUser?.id) ||
              (applications.length > 0 ? applications[0] : null)
            }
            onUpdatePhoto={handleUpdateSpecimenPhoto}
            onOpenAuth={handleOpenAuth}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'APPOINTMENTS' && <AppointmentLocator />}

        {activeTab === 'DOC_ADVISOR' && <DocumentAdvisor />}

        {activeTab === 'FEE_CALC' && <FeeCalculator />}

        {activeTab === 'NOTIFICATIONS' && (
          <NotificationCenter
            currentUser={currentUser}
            logs={userNotifications}
            onTriggerTestPush={() => {
              const userApp = applications.find((a) => a.userId === currentUser?.id) || applications[0];
              if (userApp) {
                handleAdvanceStatus(userApp.id, 'PASSPORT_DISPATCHED');
              }
            }}
            onOpenAuth={handleOpenAuth}
          />
        )}
      </main>

      {/* Realistic Citizen Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authModalMode}
        onLoginSuccess={handleLoginSuccess}
        registeredUsers={registeredUsers}
        onRegisterUser={handleRegisterUser}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
