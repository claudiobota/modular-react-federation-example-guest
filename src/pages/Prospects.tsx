import ProspectsTable from '../components/ProspectsTable';

export default function Prospects() {
  return (
    <div className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-primary">Prospects</h1>
          <p className="text-sm text-muted">Manage potential customers</p>
        </div>
        <button className="px-3 py-1.5 bg-primary text-white text-sm font-medium hover:bg-secondary transition-colors">
          Add Prospect
        </button>
      </div>
      <ProspectsTable />
    </div>
  );
}
