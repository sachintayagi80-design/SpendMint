import SpendForm from '@/components/SpendForm';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
          Stop Bleeding Capital On Your <span className="text-emerald-400">AI Tool Stack</span>
        </h1>
        <p className="text-zinc-400 text-lg max-w-xl mx-auto">
          Startups pay up to 40% retail premiums on underutilized tool parameters. Input your developer allocation footprint to extract an optimization blueprint instantly.
        </p>
      </div>
      <SpendForm />
    </div>
  );
}