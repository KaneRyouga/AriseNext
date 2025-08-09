import Card from './Card';
import React from 'react';

function need(level:number){ return Math.floor(100*Math.pow(1.25, level-1)); }

export default function XPBar(){
  const [lvl,setLvl] = React.useState( Number(localStorage.getItem('lvl')||'1') );
  const [xp,setXp]   = React.useState( Number(localStorage.getItem('xp')||'0') );
  React.useEffect(()=>{
    const onStorage=()=>{
      setLvl(Number(localStorage.getItem('lvl')||'1'));
      setXp(Number(localStorage.getItem('xp')||'0'));
    };
    window.addEventListener('storage', onStorage);
    return ()=>window.removeEventListener('storage', onStorage);
  },[]);

  const req = need(lvl);
  const pct = Math.min(100, Math.round(100*xp/req));
  return (
    <Card>
      <div className="flex items-center justify-between mb-2">
        <div className="font-semibold">Level {lvl}</div>
        <div className="text-sm text-slate-400">{xp}/{req} XP</div>
      </div>
      <div className="h-3 rounded-full bg-slate-800 ring-1 ring-slate-700 overflow-hidden">
        <div className="h-3" style={{width:`${pct}%`, background:'linear-gradient(90deg,#38bdf8,#0284c7)'}}/>
      </div>
    </Card>
  );
}
