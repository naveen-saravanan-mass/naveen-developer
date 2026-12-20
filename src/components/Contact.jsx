import { useState } from "react";

// Replace these with your real details.
const EMAIL = "www.naveensaravanan508@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/naveen-saravanan-6a082a33b/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BffrNdY2oSW6G3LnLA6%2B9JA%3D%3D";
const GITHUB = "https://github.com/naveen-saravanan-mass";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // No backend: opens the visitor's email app with the message prefilled.
  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section container">
      <h2 className="section__title reveal">Contact</h2>
      <div className="contact">
        <div className="contact__info reveal">
          <p>I'm open to fresher React JS and frontend roles. If you have an opening or a project in mind, send me a message.</p>
          <ul>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          </ul>
          <p className="contact__close">Thanks for visiting. I look forward to hearing from you.</p>
        </div>
        <form className="form reveal" onSubmit={submit}>
          <label>Name<input name="name" value={form.name} onChange={change} required autoComplete="name" /></label>
          <label>Email<input type="email" name="email" value={form.email} onChange={change} required autoComplete="email" /></label>
          <label>Message<textarea name="message" rows="5" value={form.message} onChange={change} required /></label>
          <button className="btn" type="submit">Send message</button>
          {sent && <p className="form__note" role="status">Your email app should open with the message ready to send.</p>}
        </form>
      </div>
    </section>
  );
}
