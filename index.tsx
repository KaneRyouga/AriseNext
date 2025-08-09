import Card from '../components/Card';
import XPBar from '../components/XPBar';
import Link from 'next/link';

export default function Home(){
  return (
    <div className="space-y-4">
      <XPBar />
      <div className="grid md:grid-cols-2 gap-4">
        <Card><div className="flex items-center justify-between">
          <div><div className="text-lg font-semibold">Daily Quests</div><div className="text-slate-400 text-sm">Keep your streak</div></div>
          <Link className="btn" href="/quests">Open</Link>
        </div></Card>
        <Card><div className="flex items-center justify-between">
          <div><div className="text-lg font-semibold">Classes</div><div className="text-slate-400 text-sm">Pick your bonus</div></div>
          <Link className="btn" href="/classes">Open</Link>
        </div></Card>
        <Card><div className="flex items-center justify-between">
          <div><div className="text-lg font-semibold">Shop</div><div className="text-slate-400 text-sm">Spend your gold</div></div>
          <Link className="btn" href="/shop">Open</Link>
        </div></Card>
        <Card><div className="flex items-center justify-between">
          <div><div className="text-lg font-semibold">Stats</div><div className="text-slate-400 text-sm">Progress over time</div></div>
          <Link className="btn" href="/stats">Open</Link>
        </div></Card>
      </div>
    </div>
  )
}
