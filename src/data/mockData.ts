import type { Prospect, Onboarding, Case } from '../types/table';

export const prospects: Prospect[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@techcorp.com', company: 'TechCorp Inc.', status: 'new', source: 'Website', createdAt: '2026-02-01', assignedTo: 'John Doe' },
  { id: '2', name: 'Bob Smith', email: 'bob@innovate.io', company: 'Innovate Labs', status: 'contacted', source: 'Referral', createdAt: '2026-01-28', assignedTo: 'Jane Smith' },
  { id: '3', name: 'Carol White', email: 'carol@global.co', company: 'Global Solutions', status: 'qualified', source: 'LinkedIn', createdAt: '2026-01-25', assignedTo: 'John Doe' },
  { id: '4', name: 'David Brown', email: 'david@startup.io', company: 'StartUp Hub', status: 'new', source: 'Event', createdAt: '2026-02-03', assignedTo: 'Jane Smith' },
  { id: '5', name: 'Emma Davis', email: 'emma@finance.com', company: 'Finance Plus', status: 'unqualified', source: 'Website', createdAt: '2026-01-20', assignedTo: 'John Doe' },
  { id: '6', name: 'Frank Miller', email: 'frank@retail.co', company: 'Retail World', status: 'contacted', source: 'Cold Call', createdAt: '2026-01-30', assignedTo: 'Jane Smith' },
  { id: '7', name: 'Grace Lee', email: 'grace@health.org', company: 'HealthFirst', status: 'qualified', source: 'Website', createdAt: '2026-01-22', assignedTo: 'John Doe' },
  { id: '8', name: 'Henry Wilson', email: 'henry@logistics.io', company: 'LogiTech', status: 'new', source: 'Referral', createdAt: '2026-02-04', assignedTo: 'Jane Smith' },
];

export const onboardings: Onboarding[] = [
  { id: '1', customerName: 'TechCorp Inc.', email: 'accounts@techcorp.com', accountType: 'corporate', status: 'under_review', progress: 75, startedAt: '2026-01-15', assignedTo: 'John Doe' },
  { id: '2', customerName: 'Sarah Connor', email: 'sarah@email.com', accountType: 'personal', status: 'pending_documents', progress: 30, startedAt: '2026-02-01', assignedTo: 'Jane Smith' },
  { id: '3', customerName: 'Innovate Labs', email: 'finance@innovate.io', accountType: 'business', status: 'approved', progress: 100, startedAt: '2026-01-10', assignedTo: 'John Doe' },
  { id: '4', customerName: 'Michael Scott', email: 'michael@dundermifflin.com', accountType: 'personal', status: 'rejected', progress: 50, startedAt: '2026-01-20', assignedTo: 'Jane Smith' },
  { id: '5', customerName: 'Global Solutions', email: 'treasury@global.co', accountType: 'corporate', status: 'under_review', progress: 60, startedAt: '2026-01-25', assignedTo: 'John Doe' },
  { id: '6', customerName: 'Jim Halpert', email: 'jim@email.com', accountType: 'personal', status: 'pending_documents', progress: 15, startedAt: '2026-02-03', assignedTo: 'Jane Smith' },
  { id: '7', customerName: 'StartUp Hub', email: 'admin@startup.io', accountType: 'business', status: 'under_review', progress: 85, startedAt: '2026-01-18', assignedTo: 'John Doe' },
  { id: '8', customerName: 'Pam Beesly', email: 'pam@email.com', accountType: 'personal', status: 'approved', progress: 100, startedAt: '2026-01-08', assignedTo: 'Jane Smith' },
];

export const cases: Case[] = [
  { id: '1', caseNumber: 'KYC-2026-001', customerName: 'TechCorp Inc.', type: 'kyc', priority: 'high', status: 'in_progress', createdAt: '2026-02-01', assignedTo: 'John Doe' },
  { id: '2', caseNumber: 'AML-2026-015', customerName: 'Unknown Transfer', type: 'aml', priority: 'critical', status: 'open', createdAt: '2026-02-04', assignedTo: 'Jane Smith' },
  { id: '3', caseNumber: 'FRD-2026-008', customerName: 'Sarah Connor', type: 'fraud', priority: 'high', status: 'pending', createdAt: '2026-01-28', assignedTo: 'John Doe' },
  { id: '4', caseNumber: 'CMP-2026-022', customerName: 'Global Solutions', type: 'compliance', priority: 'medium', status: 'resolved', createdAt: '2026-01-15', assignedTo: 'Jane Smith' },
  { id: '5', caseNumber: 'KYC-2026-003', customerName: 'Innovate Labs', type: 'kyc', priority: 'low', status: 'closed', createdAt: '2026-01-10', assignedTo: 'John Doe' },
  { id: '6', caseNumber: 'AML-2026-018', customerName: 'Suspicious Activity', type: 'aml', priority: 'high', status: 'in_progress', createdAt: '2026-02-02', assignedTo: 'Jane Smith' },
  { id: '7', caseNumber: 'OTH-2026-005', customerName: 'Michael Scott', type: 'other', priority: 'low', status: 'open', createdAt: '2026-01-30', assignedTo: 'John Doe' },
  { id: '8', caseNumber: 'FRD-2026-012', customerName: 'Retail World', type: 'fraud', priority: 'critical', status: 'in_progress', createdAt: '2026-02-03', assignedTo: 'Jane Smith' },
];

// Metrics
export const metrics = {
  prospects: {
    total: prospects.length,
    new: prospects.filter(p => p.status === 'new').length,
    qualified: prospects.filter(p => p.status === 'qualified').length,
  },
  onboardings: {
    total: onboardings.length,
    pending: onboardings.filter(o => o.status === 'pending_documents' || o.status === 'under_review').length,
    approved: onboardings.filter(o => o.status === 'approved').length,
  },
  cases: {
    total: cases.length,
    open: cases.filter(c => c.status === 'open' || c.status === 'in_progress' || c.status === 'pending').length,
    critical: cases.filter(c => c.priority === 'critical').length,
  },
};
