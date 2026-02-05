import DataTable from './DataTable';
import type { Column, Filter, Onboarding } from '../types/table';
import { onboardings } from '../data/mockData';

const statusLabels: Record<Onboarding['status'], string> = {
  pending_documents: 'Pending Documents',
  under_review: 'Under Review',
  approved: 'Approved',
  rejected: 'Rejected',
};

const accountTypeLabels: Record<Onboarding['accountType'], string> = {
  personal: 'Personal',
  business: 'Business',
  corporate: 'Corporate',
};

const columns: Column<Onboarding>[] = [
  { key: 'customerName', header: 'Customer' },
  { key: 'email', header: 'Email' },
  {
    key: 'accountType',
    header: 'Account Type',
    render: (item) => accountTypeLabels[item.accountType],
  },
  {
    key: 'status',
    header: 'Status',
    render: (item) => (
      <span className="inline-flex px-2 py-0.5 text-xs font-medium bg-gray-100 text-primary">
        {statusLabels[item.status]}
      </span>
    ),
  },
  {
    key: 'progress',
    header: 'Progress',
    render: (item) => (
      <div className="flex items-center gap-2">
        <div className="flex-1 h-1 bg-gray-200 overflow-hidden max-w-[80px]">
          <div
            className="h-full bg-primary"
            style={{ width: `${item.progress}%` }}
          />
        </div>
        <span className="text-xs text-muted w-7">{item.progress}%</span>
      </div>
    ),
  },
  { key: 'startedAt', header: 'Started' },
  { key: 'assignedTo', header: 'Assigned To' },
];

const filters: Filter[] = [
  {
    key: 'status',
    label: 'All Statuses',
    options: [
      { value: 'pending_documents', label: 'Pending Documents' },
      { value: 'under_review', label: 'Under Review' },
      { value: 'approved', label: 'Approved' },
      { value: 'rejected', label: 'Rejected' },
    ],
  },
  {
    key: 'accountType',
    label: 'All Account Types',
    options: [
      { value: 'personal', label: 'Personal' },
      { value: 'business', label: 'Business' },
      { value: 'corporate', label: 'Corporate' },
    ],
  },
  {
    key: 'assignedTo',
    label: 'All Assignees',
    options: [
      { value: 'John Doe', label: 'John Doe' },
      { value: 'Jane Smith', label: 'Jane Smith' },
    ],
  },
];

export default function OnboardingsTable() {
  return (
    <DataTable
      data={onboardings}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search onboardings..."
    />
  );
}
