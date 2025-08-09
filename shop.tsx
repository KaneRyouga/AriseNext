import React from 'react';
import Card from '../components/Card';

type Item = {id:string; name:string; cost:number};
const items:Item[]=[
  {id:'refill', name:'Streak Refill', cost:100},
  {id:'skin', name:'Theme: Cyan Rush', cost:250},
  {id:'rename', name:'Rename Class', cost:150},
];

export default function Shop(){
  const [gold,setGold] = React.useState<number>(()=> Number(localStorage.getItem('gold')||'0'));
  React.useEffect(()=>{ localStorage.setItem('gold', String(gold)); }, [gold]);
  const buy=(i:Item)=>{
    if(gold<i.cost) return alert('Not enough gold');
    setGold(gold - i.cost);
    alert('Purchased ' + i.name);
  };
  return (
    <div className="space-y-4">
      <Card><div className="flex items-center justify-between"><div className="font-semibold">Gold</div><div className="text-xl">{gold}</div></div></Card>
      <div className="grid md:grid-cols-3 gap-4">
        {items.map(i=> (
          <Card key={i.id}><div className="flex items-center justify-between"><div><div className="font-semibold">{i.name}</div><div className="text-slate-400 text-sm">{i.cost}g</div></div><button className="btn" onClick={()=>buy(i)}>Buy</button></div></Card>
        ))}
      </div>
    </div>
  );
}
