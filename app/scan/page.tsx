import { ScanCard } from "./_components/ScanCard";

const ScanPage = () => {
  return (
    <div className="mx-auto max-w-lg px-5 py-14">
      <p className="text-xs uppercase tracking-widest text-primary dark:text-stone-200">Cinema entrance</p>
      <h1 className="mb-3 mt-2 text-4xl font-bold tracking-tighter">Scan. Check. Enjoy.</h1>
      <p className="mb-8 text-sm text-muted-foreground">Scan a guest’s ticket to view their booking. Staff PIN is required to check in.</p>
      <ScanCard/>
    </div>
  );
};

export default ScanPage;
