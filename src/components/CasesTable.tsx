import DataTable from './DataTable';
import type { Column, Filter, Case } from '../types/table';
import { cases } from '../data/mockData';

const statusLabels: Record<Case['status'], string> = {
  open: 'Open',
  in_progress: 'In Progress',
  pending: 'Pending',
  resolved: 'Resolved',
  closed: 'Closed',
};

const typeLabels: Record<Case['type'], string> = {
  kyc: 'KYC',
  aml: 'AML',
  fraud: 'Fraud',
  compliance: 'Compliance',
  other: 'Other',
};

const columns: Column<Case>[] = [
  {
    key: 'caseNumber',
    header: 'Case #',
    render: (item) => (
      <span className="font-mono text-sm">{item.caseNumber}</span>
    ),
  },
  { key: 'customerName', header: 'Customer' },
  {
    key: 'type',
    header: 'Type',
    render: (item) => (
      <span className="text-xs font-medium uppercase tracking-wide">
        {typeLabels[item.type]}
      </span>
    ),
  },
  {
    key: 'priority',
    header: 'Priority',
    render: (item) => (
      <span className={`capitalize ${item.priority === 'critical' ? 'font-medium' : ''}`}>
        {item.priority}
      </span>
    ),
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
  { key: 'createdAt', header: 'Created' },
  { key: 'assignedTo', header: 'Assigned To' },
];

const filters: Filter[] = [
  {
    key: 'status',
    label: 'All Statuses',
    options: [
      { value: 'open', label: 'Open' },
      { value: 'in_progress', label: 'In Progress' },
      { value: 'pending', label: 'Pending' },
      { value: 'resolved', label: 'Resolved' },
      { value: 'closed', label: 'Closed' },
    ],
  },
  {
    key: 'type',
    label: 'All Types',
    options: [
      { value: 'kyc', label: 'KYC' },
      { value: 'aml', label: 'AML' },
      { value: 'fraud', label: 'Fraud' },
      { value: 'compliance', label: 'Compliance' },
      { value: 'other', label: 'Other' },
    ],
  },
  {
    key: 'priority',
    label: 'All Priorities',
    options: [
      { value: 'critical', label: 'Critical' },
      { value: 'high', label: 'High' },
      { value: 'medium', label: 'Medium' },
      { value: 'low', label: 'Low' },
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

export default function CasesTable() {
  return (
    <DataTable
      data={cases}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search cases..."
    />
  );
}
