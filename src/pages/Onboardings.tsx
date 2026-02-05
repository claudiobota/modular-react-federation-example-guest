import OnboardingsTable from '../components/OnboardingsTable';

export default function Onboardings() {
  return (
    <div className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-primary">Onboardings</h1>
          <p className="text-sm text-muted">Track customer onboarding progress</p>
        </div>
        <button className="px-3 py-1.5 bg-primary text-white text-sm font-medium hover:bg-secondary transition-colors">
          Start Onboarding
        </button>
      </div>
      <OnboardingsTable />
    </div>
  );
}
