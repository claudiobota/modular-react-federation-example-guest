import DataTable from './DataTable';
import type { Column, Filter, Prospect } from '../types/table';
import { prospects } from '../data/mockData';

const columns: Column<Prospect>[] = [
  { key: 'name', header: 'Name' },
  { key: 'email', header: 'Email' },
  { key: 'company', header: 'Company' },
  {
    key: 'status',
    header: 'Status',
    render: (item) => (
      <span className="inline-flex px-2 py-0.5 text-xs font-medium bg-gray-100 text-primary capitalize">
        {item.status}
      </span>
    ),
  },
  { key: 'source', header: 'Source' },
  { key: 'createdAt', header: 'Created' },
  { key: 'assignedTo', header: 'Assigned To' },
];

const filters: Filter[] = [
  {
    key: 'status',
    label: 'All Statuses',
    options: [
      { value: 'new', label: 'New' },
      { value: 'contacted', label: 'Contacted' },
      { value: 'qualified', label: 'Qualified' },
      { value: 'unqualified', label: 'Unqualified' },
    ],
  },
  {
    key: 'source',
    label: 'All Sources',
    options: [
      { value: 'Website', label: 'Website' },
      { value: 'Referral', label: 'Referral' },
      { value: 'LinkedIn', label: 'LinkedIn' },
      { value: 'Event', label: 'Event' },
      { value: 'Cold Call', label: 'Cold Call' },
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

export default function ProspectsTable() {
  return (
    <DataTable
      data={prospects}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search prospects..."
    />
  );
}
