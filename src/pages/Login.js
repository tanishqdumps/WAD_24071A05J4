import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const page = { maxWidth:'360px', margin:'80px auto', padding:'32px', border:'1px solid #ddd', borderRadius:'8px' };
const inp = { width:'100%', padding:'8px', margin:'6px 0 14px', boxSizing:'border-box', borderRadius:'4px', border:'1px solid #ccc' };
const btn = { width:'100%', padding:'10px', background:'#e94560', color:'#fff', border:'none', borderRadius:'4px', cursor:'pointer', fontSize:'15px' };
const h2 = { textAlign:'center', marginBottom:'20px' };

export default function Login() {
  const [form, setForm] = useState({ email:'', password:'' });
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    if (!form.email || !form.password) { setMsg('All fields required'); return; }
    setMsg('Login successful! Redirecting...');
    setTimeout(() => navigate('/membership'), 1000);
  };

  return (
    <div style={page}>
      <h2 style={h2}>Member Login</h2>
      <form onSubmit={submit}>
        <label>Email</label>
        <input style={inp} name="email" type="email" value={form.email} onChange={handle} placeholder="you@email.com" />
        <label>Password</label>
        <input style={inp} name="password" type="password" value={form.password} onChange={handle} placeholder="••••••••" />
        <button style={btn} type="submit">Login</button>
      </form>
      {msg && <p style={{ textAlign:'center', marginTop:'10px', color: msg.includes('success') ? 'green' : 'red' }}>{msg}</p>}
    </div>
  );
}
