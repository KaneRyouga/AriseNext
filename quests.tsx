import React from 'react';
import Card from '../components/Card';

type Quest = { id:string; title:string; xp:number; done:boolean };

const need = (lvl:number)=> Math.floor(100*Math.pow(1.25,lvl-1));
const addXP = (gain:number)=>{
  let lvl = Number(localStorage.getItem('lvl')||'1');
  let xp  = Number(localStorage.getItem('xp')||'0');
  let req = need(lvl);
  xp += gain;
  while(xp >= req){ xp -= req; lvl += 1; req = need(lvl); }
  localStorage.setItem('lvl', String(lvl));
  localStorage.setItem('xp', String(xp));
  window.dispatchEvent(new StorageEvent('storage')); // refresh XPBar
}

export default function Quests(){
  const [quests, setQuests] = React.useState<Quest[]>(()=>{
    const raw = localStorage.getItem('quests'); return raw? JSON.parse(raw): [];
  });
  React.useEffect(()=>{ localStorage.setItem('quests', JSON.stringify(quests)); }, [quests]);

  const [title,setTitle] = React.useState('');
  const [xp,setXP] = React.useState(20);

  const add = ()=>{
    if(!title.trim()) return;
    setQuests(q=>[...q, {id:crypto.randomUUID(), title:title.trim(), xp, done:false}]);
    setTitle('');
  };
  const toggle=(id:string)=>{
    setQuests(q=> q.map(i=> i.id===id? {...i, done:!i.done}: i));
    const q = quests.find(i=>i.id===id);
    if(q && !q.done) addXP(q.xp);
  };
  const remove=(id:string)=> setQuests(q=> q.filter(i=>i.id!==id));

  return (
    <div className="space-y-4">
      <Card>
        <div className="text-lg font-semibold mb-2">Create Quest</div>
        <div className="flex gap-2 items-center">
          <input className="flex-1" placeholder="Quest name..." value={title} onChange={e=>setTitle(e.target.value)} />
          <input type="number" className="w-24" value={xp} onChange={e=>setXP(Number(e.target.value||0))} />
          <button className="btn" onClick={add}>Add</button>
        </div>
      </Card>

      <Card>
        <div className="text-lg font-semibold mb-2">Today</div>
        <div className="space-y-2">
          {quests.length===0 && <div className="text-slate-400">No quests yet — add one to begin.</div>}
          {quests.map(q=>(
            <div key={q.id} className="flex items-center gap-3">
              <input type="checkbox" checked={q.done} onChange={()=>toggle(q.id)} />
              <div className={"flex-1 " + (q.done? "line-through text-slate-400": "")}>{q.title}</div>
              <div className="text-slate-400 text-sm">+{q.xp} XP</div>
              <button className="btn" onClick={()=>remove(q.id)}>Delete</button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
