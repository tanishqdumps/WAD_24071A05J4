import { useState } from 'react';
import { useLocation } from 'react-router-dom';

const page = { maxWidth:'420px', margin:'40px auto', padding:'0 16px' };
const inp = { width:'100%', padding:'8px', margin:'6px 0 14px', boxSizing:'border-box', borderRadius:'4px', border:'1px solid #ccc' };
const btn = { width:'100%', padding:'10px', background:'#e94560', color:'#fff', border:'none', borderRadius:'4px', cursor:'pointer', fontSize:'15px' };
const row = { display:'flex', gap:'12px' };

export default function Payment() {
  const { state } = useLocation();
  const plan = state?.plan;
  const [form, setForm] = useState({ name:'', card:'', expiry:'', cvv:'' });
  const [done, setDone] = useState(false);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    if (!form.name || !form.card || !form.expiry || !form.cvv) return alert('Fill all fields');
    setDone(true);
  };

  if (done) return (
    <div style={{ ...page, textAlign:'center', marginTop:'80px' }}>
      <div style={{ fontSize:'48px' }}>✅</div>
      <h2>Payment Successful!</h2>
      {plan && <p>You subscribed to <strong>{plan.name}</strong> plan ({plan.price})</p>}
      <p style={{ color:'#666' }}>A confirmation has been sent to your email.</p>
    </div>
  );

  return (
    <div style={page}>
      <h2 style={{ textAlign:'center' }}>Payment</h2>
      {plan && <p style={{ textAlign:'center', color:'#e94560' }}>Plan: <strong>{plan.name}</strong> — {plan.price}</p>}
      <form onSubmit={submit}>
        <label>Cardholder Name</label>
        <input style={inp} name="name" value={form.name} onChange={handle} placeholder="John Doe" />
        <label>Card Number</label>
        <input style={inp} name="card" value={form.card} onChange={handle} placeholder="1234 5678 9012 3456" maxLength={19} />
        <div style={row}>
          <div style={{ flex:1 }}>
            <label>Expiry</label>
            <input style={inp} name="expiry" value={form.expiry} onChange={handle} placeholder="MM/YY" maxLength={5} />
          </div>
          <div style={{ flex:1 }}>
            <label>CVV</label>
            <input style={inp} name="cvv" value={form.cvv} onChange={handle} placeholder="123" maxLength={3} />
          </div>
        </div>
        <button style={btn} type="submit">Pay Now</button>
      </form>
    </div>
  );
}
