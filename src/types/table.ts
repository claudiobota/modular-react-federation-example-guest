export interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (item: T) => React.ReactNode;
  sortable?: boolean;
}

export interface Filter {
  key: string;
  label: string;
  options: { value: string; label: string }[];
}

export interface Prospect {
  id: string;
  name: string;
  email: string;
  company: string;
  status: 'new' | 'contacted' | 'qualified' | 'unqualified';
  source: string;
  createdAt: string;
  assignedTo: string;
}

export interface Onboarding {
  id: string;
  customerName: string;
  email: string;
  accountType: 'personal' | 'business' | 'corporate';
  status: 'pending_documents' | 'under_review' | 'approved' | 'rejected';
  progress: number;
  startedAt: string;
  assignedTo: string;
}

export interface Case {
  id: string;
  caseNumber: string;
  customerName: string;
  type: 'kyc' | 'aml' | 'fraud' | 'compliance' | 'other';
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in_progress' | 'pending' | 'resolved' | 'closed';
  createdAt: string;
  assignedTo: string;
}
