import CasesTable from '../components/CasesTable';

export default function Cases() {
  return (
    <div className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-primary">Cases</h1>
          <p className="text-sm text-muted">Compliance, KYC, AML, and fraud cases</p>
        </div>
        <button className="px-3 py-1.5 bg-primary text-white text-sm font-medium hover:bg-secondary transition-colors">
          Create Case
        </button>
      </div>
      <CasesTable />
    </div>
  );
}
