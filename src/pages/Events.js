import { useState } from 'react';

const events = [
  { id:1, name:'Football Tournament', date:'2025-08-10', slots:20 },
  { id:2, name:'Swimming Championship', date:'2025-08-18', slots:15 },
  { id:3, name:'Cricket Match', date:'2025-08-25', slots:30 },
  { id:4, name:'Basketball League', date:'2025-09-05', slots:24 },
];

const page = { maxWidth:'700px', margin:'40px auto', padding:'0 16px' };
const row = { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px', border:'1px solid #ddd', borderRadius:'6px', marginBottom:'10px' };
const btn = (reg) => ({ padding:'8px 18px', background: reg ? '#aaa' : '#e94560', color:'#fff', border:'none', borderRadius:'4px', cursor: reg ? 'default' : 'pointer' });

export default function Events() {
  const [registered, setRegistered] = useState([]);
  const [msg, setMsg] = useState('');

  const register = (id, name) => {
    setRegistered([...registered, id]);
    setMsg(`Registered for "${name}" successfully!`);
    setTimeout(() => setMsg(''), 3000);
  };

  return (
    <div style={page}>
      <h2 style={{ textAlign:'center' }}>Upcoming Events</h2>
      {msg && <p style={{ color:'green', textAlign:'center' }}>{msg}</p>}
      {events.map(e => (
        <div key={e.id} style={row}>
          <div>
            <strong>{e.name}</strong>
            <p style={{ margin:'2px 0', fontSize:'13px', color:'#666' }}>📅 {e.date} &nbsp; 👥 {e.slots} slots</p>
          </div>
          <button style={btn(registered.includes(e.id))} disabled={registered.includes(e.id)}
            onClick={() => register(e.id, e.name)}>
            {registered.includes(e.id) ? 'Registered' : 'Register'}
          </button>
        </div>
      ))}Tell me your exact Tomcat version and path and I'll run all the commands automatically for you! 🚀
    </div>
  );
}
