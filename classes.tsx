import React from 'react';
import Card from '../components/Card';

type ClassKey = 'warrior'|'rogue'|'mage';
const data: Record<ClassKey, {name:string; bonus:string; desc:string}> = {
  warrior:{name:'Warrior', bonus:'+10% XP on workouts', desc:'Stronger gains from training quests.'},
  rogue:{name:'Rogue', bonus:'+5% XP on productivity', desc:'Small XP boost on journaling and tasks.'},
  mage:{name:'Mage', bonus:'Balanced', desc:'No bonuses, steady growth.'},
};

export default function Classes(){
  const [picked, setPicked] = React.useState<ClassKey>(()=> (localStorage.getItem('class') as ClassKey)||'mage');
  React.useEffect(()=>{ localStorage.setItem('class', picked); }, [picked]);
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {(Object.keys(data) as ClassKey[]).map(k=>{
        const c=data[k]; const active=picked===k;
        return (
          <Card key={k}>
            <div className="flex flex-col gap-2">
              <div className="text-lg font-semibold">{c.name}</div>
              <div className="text-sky-400 text-sm">{c.bonus}</div>
              <div className="text-slate-400 text-sm">{c.desc}</div>
              <button className={active?'btn bg-slate-700 hover:bg-slate-700':'btn'} onClick={()=>setPicked(k)}>
                {active? 'Selected':'Choose'}
              </button>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
