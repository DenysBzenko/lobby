import React, { useState } from 'react';
import '../css/membershipticket.css';

const MembershipTicket = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', surname: '', phone: '', email: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // All fields filled check
    if (!form.name || !form.surname || !form.phone || !form.email) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className='membership__ticket'>
        <div className='membership__success'>
          <h2>Дякуємо!</h2>
          <p>Вашу заявку на членство отримано. Ми звʼяжемося з вами найближчим часом.</p>
        </div>
      </div>
    );
  }

  return (
    <div className='membership__ticket'>
      <h2>Стати членом асоціації</h2>
      <form className='membership__form' onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Введіть імʼя"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="surname"
          placeholder="Введіть прізвище"
          value={form.surname}
          onChange={handleChange}
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Введіть номер телефону"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Введіть пошту"
          value={form.email}
          onChange={handleChange}
          required
        />
        <button className='membership__form__button' type="submit">
          Долучитися до клубу <br />
          <strong>Української Асоціації Лобіювання</strong>
        </button>
      </form>
    </div>
  );
};

export default MembershipTicket;
