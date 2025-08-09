import React from 'react';
import Card from '../components/Card';

const need=(lvl:number)=> Math.floor(100*Math.pow(1.25,lvl-1));

export default function Stats(){
  const [lvl,setLvl]=React.useState(Number(localStorage.getItem('lvl')||'1'));
  const [xp,setXp]=React.useState(Number(localStorage.getItem('xp')||'0'));
  const [streak,setStreak]=React.useState(Number(localStorage.getItem('streak')||'0'));
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <Card><div className="text-sm text-slate-400">Level</div><div className="text-3xl font-bold">{lvl}</div></Card>
      <Card><div className="text-sm text-slate-400">XP</div><div className="text-3xl font-bold">{xp} / {need(lvl)}</div></Card>
      <Card><div className="text-sm text-slate-400">Streak</div><div className="text-3xl font-bold">{streak} 🔥</div></Card>
    </div>
  );
}
