import React, { useState } from 'react';
import { sendContact } from '../../services/learningService';

export default function ContactForm() {
  const [fields, setFields] = useState({name: '', email: '', message: ''});
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState(null);
  const change = event => {setFields(old => ({...old, [event.target.name]: event.target.value}));setResult(null);};
  const submit = async event => {
    event.preventDefault(); if (pending) return;
    setPending(true); setResult(null);
    try {
      const response = await sendContact(fields);
      setResult({success: true, message: response.data.message});setFields({name:'', email:'', message:''});
    } catch (error) { setResult({success: false, message: error.response?.data?.message || 'Chưa gửi được phản hồi. Nội dung vẫn được giữ để bạn thử lại.'}); }
    finally { setPending(false); }
  };
  return <form className="contact-form" onSubmit={submit}>
    <div className="contact-form__group"><label className="contact-form__label" htmlFor="contact-name">Họ tên</label><input id="contact-name" name="name" autoComplete="name" className="contact-form__input" value={fields.name} onChange={change} required maxLength={80}/></div>
    <div className="contact-form__group"><label className="contact-form__label" htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" className="contact-form__input" value={fields.email} onChange={change} required maxLength={200}/></div>
    <div className="contact-form__group"><label className="contact-form__label" htmlFor="contact-message">Nội dung góp ý</label><textarea id="contact-message" name="message" rows={5} className="contact-form__textarea" value={fields.message} onChange={change} required minLength={10} maxLength={3000}/></div>
    {result && <p role={result.success ? 'status' : 'alert'} style={{color: result.success ? '#08735a' : '#9a3b25'}}>{result.message}</p>}
    <button type="submit" disabled={pending} className="contact-form__submit-btn">{pending ? 'Đang gửi…' : 'Gửi phản hồi'}</button>
  </form>;
}
