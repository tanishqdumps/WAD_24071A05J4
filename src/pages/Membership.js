import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const plans = [
  { id:1, name:'Basic', price:'₹499/mo', features:['Gym Access', 'Locker Room', '2 Classes/week'] },
  { id:2, name:'Standard', price:'₹999/mo', features:['All Basic', 'Unlimited Classes', 'Pool Access'] },
  { id:3, name:'Premium', price:'₹1799/mo', features:['All Standard', 'Personal Trainer', 'Spa Access'] },
];

const page = { maxWidth:'800px', margin:'40px auto', padding:'0 16px' };
const grid = { display:'flex', gap:'16px', flexWrap:'wrap', justifyContent:'center' };
const card = (selected) => ({
  border: selected ? '2px solid #e94560' : '1px solid #ddd',
  borderRadius:'8px', padding:'20px', width:'200px', cursor:'pointer',
  background: selected ? '#fff0f3' : '#fff'
});
const btn = { display:'block', margin:'24px auto 0', padding:'10px 32px', background:'#e94560', color:'#fff', border:'none', borderRadius:'4px', cursor:'pointer', fontSize:'15px' };

export default function Membership() {
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  return (
    <div style={page}>
      <h2 style={{ textAlign:'center' }}>Membership Plans</h2>
      <div style={grid}>
        {plans.map(p => (
          <div key={p.id} style={card(selected === p.id)} onClick={() => setSelected(p.id)}>
            <h3 style={{ margin:'0 0 8px' }}>{p.name}</h3>
            <p style={{ color:'#e94560', fontWeight:'bold', margin:'0 0 12px' }}>{p.price}</p>
            <ul style={{ paddingLeft:'16px', margin:0 }}>
              {p.features.map(f => <li key={f} style={{ fontSize:'13px', marginBottom:'4px' }}>{f}</li>)}
            </ul>
          </div>
        ))}
      </div>
      {selected && (
        <button style={btn} onClick={() => navigate('/payment', { state: { plan: plans.find(p => p.id === selected) } })}>
          Subscribe to {plans.find(p => p.id === selected).name}
        </button>
      )}
    </div>
  );
}
