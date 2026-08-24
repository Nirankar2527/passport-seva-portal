import { PassportApplication, StatusUpdateLog, UserAccount, ApplicationStatus } from '../types';
import { INITIAL_USERS, INITIAL_APPLICATIONS, INITIAL_STATUS_LOGS } from '../data/mockData';

const DB_KEYS = {
  USERS: 'passport_db_users_v2',
  APPLICATIONS: 'passport_db_applications_v2',
  STATUS_LOGS: 'passport_db_status_logs_v2',
  CURRENT_USER_SESSION: 'passport_db_active_session_v2',
  LAST_BACKUP_TIMESTAMP: 'passport_db_last_backup_v2',
};

/**
 * Local Computer Database Engine for Indian Passport Seva Portal.
 * Persists accounts, applications, audit logs, and appointment records locally.
 */
class LocalComputerDatabase {
  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  constructor() {
    this.initDatabaseDefaults();
  }

  private initDatabaseDefaults(): void {
    if (!this.isBrowser()) return;

    if (!localStorage.getItem(DB_KEYS.USERS)) {
      localStorage.setItem(DB_KEYS.USERS, JSON.stringify(INITIAL_USERS));
    }
    if (!localStorage.getItem(DB_KEYS.APPLICATIONS)) {
      localStorage.setItem(DB_KEYS.APPLICATIONS, JSON.stringify(INITIAL_APPLICATIONS));
    }
    if (!localStorage.getItem(DB_KEYS.STATUS_LOGS)) {
      localStorage.setItem(DB_KEYS.STATUS_LOGS, JSON.stringify(INITIAL_STATUS_LOGS));
    }
  }

  // ================= USER ACCOUNT METHODS =================

  public getRegisteredUsers(): UserAccount[] {
    if (!this.isBrowser()) return INITIAL_USERS;
    try {
      const data = localStorage.getItem(DB_KEYS.USERS);
      return data ? JSON.parse(data) : INITIAL_USERS;
    } catch {
      return INITIAL_USERS;
    }
  }

  public saveUser(user: UserAccount): void {
    if (!this.isBrowser()) return;
    const users = this.getRegisteredUsers();
    const existingIndex = users.findIndex(
      (u) =>
        u.id === user.id ||
        u.email.toLowerCase() === user.email.toLowerCase() ||
        u.loginId.toLowerCase() === user.loginId.toLowerCase()
    );

    if (existingIndex >= 0) {
      users[existingIndex] = { ...users[existingIndex], ...user };
    } else {
      users.unshift(user);
    }
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
  }

  public findUserByLogin(loginIdOrEmail: string): UserAccount | null {
    const trimmed = loginIdOrEmail.trim().toLowerCase();
    const users = this.getRegisteredUsers();
    return (
      users.find(
        (u) =>
          u.loginId.toLowerCase() === trimmed ||
          u.email.toLowerCase() === trimmed
      ) || null
    );
  }

  public getCurrentSession(): UserAccount | null {
    if (!this.isBrowser()) return null;
    try {
      const session = localStorage.getItem(DB_KEYS.CURRENT_USER_SESSION);
      return session ? JSON.parse(session) : null;
    } catch {
      return null;
    }
  }

  public setCurrentSession(user: UserAccount | null): void {
    if (!this.isBrowser()) return;
    if (user) {
      localStorage.setItem(DB_KEYS.CURRENT_USER_SESSION, JSON.stringify(user));
    } else {
      localStorage.removeItem(DB_KEYS.CURRENT_USER_SESSION);
    }
  }

  // ================= APPLICATION METHODS =================

  public getAllApplications(): PassportApplication[] {
    if (!this.isBrowser()) return INITIAL_APPLICATIONS;
    try {
      const data = localStorage.getItem(DB_KEYS.APPLICATIONS);
      return data ? JSON.parse(data) : INITIAL_APPLICATIONS;
    } catch {
      return INITIAL_APPLICATIONS;
    }
  }

  public getUserApplications(userId: string): PassportApplication[] {
    const all = this.getAllApplications();
    return all.filter(
      (app) =>
        app.userId === userId ||
        (userId === 'user_aarav' && app.userId === 'user_default') ||
        (userId === 'aarav.sharma@example.com' && app.userId === 'user_default')
    );
  }

  public getApplicationByArn(arnOrFileNo: string, userId?: string): PassportApplication | null {
    const query = arnOrFileNo.trim().toUpperCase();
    const all = this.getAllApplications();
    const app = all.find(
      (a) => a.id.toUpperCase() === query || a.fileNumber.toUpperCase() === query
    );
    if (!app) return null;

    // Strict privacy gate: if userId is provided, ensure user owns the record
    if (userId) {
      const isOwner =
        app.userId === userId ||
        (userId === 'user_aarav' && app.userId === 'user_default') ||
        (userId === 'aarav.sharma@example.com' && app.userId === 'user_default');
      if (!isOwner) return null;
    }
    return app;
  }

  public saveApplication(newApp: PassportApplication): void {
    if (!this.isBrowser()) return;
    const all = this.getAllApplications();
    const existingIndex = all.findIndex((a) => a.id === newApp.id);
    if (existingIndex >= 0) {
      all[existingIndex] = newApp;
    } else {
      all.unshift(newApp);
    }
    localStorage.setItem(DB_KEYS.APPLICATIONS, JSON.stringify(all));
  }

  public updateApplicationStatus(
    appId: string,
    nextStatus: ApplicationStatus,
    customLog?: StatusUpdateLog
  ): { updatedApp: PassportApplication; newLog: StatusUpdateLog } | null {
    if (!this.isBrowser()) return null;
    const all = this.getAllApplications();
    const target = all.find((a) => a.id === appId);
    if (!target) return null;

    const previousStatus = target.status;
    const updatedApp: PassportApplication = {
      ...target,
      status: nextStatus,
      updatedAt: new Date().toISOString(),
    };

    const index = all.findIndex((a) => a.id === appId);
    all[index] = updatedApp;
    localStorage.setItem(DB_KEYS.APPLICATIONS, JSON.stringify(all));

    const log: StatusUpdateLog = customLog || {
      id: `log_${Date.now()}`,
      arn: appId,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      previousStatus,
      newStatus: nextStatus,
      description: `Application status transitioned to ${nextStatus.replace(/_/g, ' ')}`,
      emailSentTo: target.address.email,
      emailSubject: `Passport Status Update - ARN: ${appId}`,
      emailPreview: `Dear ${target.applicant.givenName}, your passport application status has been updated to ${nextStatus.replace(/_/g, ' ')}.`,
    };

    this.saveStatusLog(log);
    return { updatedApp, newLog: log };
  }

  // ================= STATUS LOGS & NOTIFICATIONS =================

  public getAllStatusLogs(): StatusUpdateLog[] {
    if (!this.isBrowser()) return INITIAL_STATUS_LOGS;
    try {
      const data = localStorage.getItem(DB_KEYS.STATUS_LOGS);
      return data ? JSON.parse(data) : INITIAL_STATUS_LOGS;
    } catch {
      return INITIAL_STATUS_LOGS;
    }
  }

  public getUserStatusLogs(userId: string): StatusUpdateLog[] {
    const userApps = this.getUserApplications(userId);
    const userArns = new Set(userApps.map((a) => a.id.toUpperCase()));
    const allLogs = this.getAllStatusLogs();
    return allLogs.filter((log) => userArns.has(log.arn.toUpperCase()));
  }

  public saveStatusLog(log: StatusUpdateLog): void {
    if (!this.isBrowser()) return;
    const logs = this.getAllStatusLogs();
    logs.unshift(log);
    localStorage.setItem(DB_KEYS.STATUS_LOGS, JSON.stringify(logs));
  }

  // ================= LOCAL COMPUTER DATABASE BACKUP & RESTORE =================

  public exportDatabaseJSON(): string {
    const databaseDump = {
      schemaVersion: '2.0-LOCAL-DB',
      exportedAt: new Date().toISOString(),
      storageType: 'Local Computer Persistent Storage (Browser Engine)',
      records: {
        users: this.getRegisteredUsers(),
        applications: this.getAllApplications(),
        statusLogs: this.getAllStatusLogs(),
      },
    };
    return JSON.stringify(databaseDump, null, 2);
  }

  public downloadDatabaseFile(): void {
    if (!this.isBrowser()) return;
    const json = this.exportDatabaseJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `passport_seva_local_db_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  public importDatabaseJSON(jsonString: string): boolean {
    if (!this.isBrowser()) return false;
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed?.records) {
        if (Array.isArray(parsed.records.users)) {
          localStorage.setItem(DB_KEYS.USERS, JSON.stringify(parsed.records.users));
        }
        if (Array.isArray(parsed.records.applications)) {
          localStorage.setItem(DB_KEYS.APPLICATIONS, JSON.stringify(parsed.records.applications));
        }
        if (Array.isArray(parsed.records.statusLogs)) {
          localStorage.setItem(DB_KEYS.STATUS_LOGS, JSON.stringify(parsed.records.statusLogs));
        }
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  public clearAllLocalData(): void {
    if (!this.isBrowser()) return;
    localStorage.removeItem(DB_KEYS.USERS);
    localStorage.removeItem(DB_KEYS.APPLICATIONS);
    localStorage.removeItem(DB_KEYS.STATUS_LOGS);
    localStorage.removeItem(DB_KEYS.CURRENT_USER_SESSION);
    this.initDatabaseDefaults();
  }
}

export const localDB = new LocalComputerDatabase();
