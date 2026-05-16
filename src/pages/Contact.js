import { useState } from 'react';

const page = { maxWidth:'480px', margin:'40px auto', padding:'0 16px' };
const inp = { width:'100%', padding:'8px', margin:'6px 0 14px', boxSizing:'border-box', borderRadius:'4px', border:'1px solid #ccc' };
const btn = { width:'100%', padding:'10px', background:'#e94560', color:'#fff', border:'none', borderRadius:'4px', cursor:'pointer', fontSize:'15px' };
const info = { background:'#f9f9f9', padding:'16px', borderRadius:'6px', marginBottom:'24px', fontSize:'14px', lineHeight:'1.8' };

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', message:'' });
  const [sent, setSent] = useState(false);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return alert('Fill all fields');
    setSent(true);
  };

  return (
    <div style={page}>
      <h2 style={{ textAlign:'center' }}>Contact Us</h2>
      <div style={info}>
        📍 123 Sports Ave, Athletic City, AC 45678<br />
        📞 +1 (555) 987-6543<br />
        📧 info@sportsclub.com<br />
        🕐 Mon–Sat: 6am – 10pm
      </div>
      {sent ? (
        <p style={{ textAlign:'center', color:'green', fontSize:'16px' }}>✅ Message sent! We'll get back to you soon.</p>
      ) : (
        <form onSubmit={submit}>
          <label>Name</label>
          <input style={inp} name="name" value={form.name} onChange={handle} placeholder="Your Name" />
          <label>Email</label>
          <input style={inp} name="email" type="email" value={form.email} onChange={handle} placeholder="you@email.com" />
          <label>Message</label>
          <textarea style={{ ...inp, height:'100px', resize:'vertical' }} name="message" value={form.message} onChange={handle} placeholder="Your message..." />
          <button style={btn} type="submit">Send Message</button>
        </form>
      )}
    </div>
  );
}
