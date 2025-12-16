import { ScreeningReport, User } from '../types';

const REPORTS_KEY = 'geminiFit_reports';

export const storageService = {
  // Save a new report
  saveReport: (report: ScreeningReport): void => {
    const existingReportsStr = localStorage.getItem(REPORTS_KEY);
    const reports: ScreeningReport[] = existingReportsStr ? JSON.parse(existingReportsStr) : [];
    reports.push(report);
    localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
  },

  // Get reports for a specific user
  getUserReports: (userId: string): ScreeningReport[] => {
    const existingReportsStr = localStorage.getItem(REPORTS_KEY);
    const reports: ScreeningReport[] = existingReportsStr ? JSON.parse(existingReportsStr) : [];
    return reports.filter(r => r.userId === userId).sort((a, b) => b.timestamp - a.timestamp);
  },

  // Get ALL reports (For Managers)
  getAllReports: (): ScreeningReport[] => {
    const existingReportsStr = localStorage.getItem(REPORTS_KEY);
    const reports: ScreeningReport[] = existingReportsStr ? JSON.parse(existingReportsStr) : [];
    return reports.sort((a, b) => b.timestamp - a.timestamp);
  }
};