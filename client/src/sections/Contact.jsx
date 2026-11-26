import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiCheck } from "react-icons/hi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiSend } from "react-icons/fi";
import Reveal, { SectionHeading } from "../components/Reveal";
import { PROFILE } from "../constants/profile";
import { sendMessage } from "../firebase/functions";

const EMPTY = { name: "", email: "", message: "" };

const mailtoFallback = ({ name, email, message }) => {
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
};

const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendMessage(form);
    } catch {
      // Firestore write blocked (e.g. security rules) — hand off to the mail client instead.
      mailtoFallback(form);
    }
    setStatus("sent");
    setForm(EMPTY);
  };

  const channels = [
    { icon: HiOutlineMail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { icon: HiOutlinePhone, label: "Phone", value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s/g, "")}` },
    { icon: HiOutlineLocationMarker, label: "Based in", value: PROFILE.location },
  ];

  return (
    <section id="contact" className="section container">
      <SectionHeading eyebrow="05 — Contact" title="Let's build something" accent="great together">
        Have a project, a role, or just want to say hi? My inbox is always open.
      </SectionHeading>

      <div className="contact">
        <Reveal className="contact__info">
          {channels.map(({ icon: Icon, label, value, href }) => {
            const Inner = (
              <>
                <span className="contact__icon"><Icon /></span>
                <span>
                  <span className="contact__label">{label}</span>
                  <span className="contact__value">{value}</span>
                </span>
              </>
            );
            return href ? (
              <a key={label} href={href} className="contact__channel card">{Inner}</a>
            ) : (
              <div key={label} className="contact__channel card">{Inner}</div>
            );
          })}
          <div className="contact__socials">
            <a href={PROFILE.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href={PROFILE.socials.twitter} target="_blank" rel="noreferrer" aria-label="X"><FaXTwitter /></a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="contact__form-wrap card card--glow">
          <AnimatePresence mode="wait">
            {status === "sent" ? (
              <motion.div
                key="sent"
                className="contact__sent"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <span className="contact__sent-icon"><HiCheck /></span>
                <h3>Thank you for reaching out!</h3>
                <p>I'll get back to you as soon as I can.</p>
                <button className="btn btn--ghost btn--small" onClick={() => setStatus("idle")}>
                  Send another
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" className="contact__form" onSubmit={onSubmit} exit={{ opacity: 0 }}>
                <div className="field-row">
                  <label className="field">
                    <span>Name</span>
                    <input name="name" value={form.name} onChange={onChange} required placeholder="Your name" />
                  </label>
                  <label className="field">
                    <span>Email</span>
                    <input type="email" name="email" value={form.email} onChange={onChange} required placeholder="you@example.com" />
                  </label>
                </div>
                <label className="field">
                  <span>Message</span>
                  <textarea name="message" rows={5} value={form.message} onChange={onChange} required placeholder="Tell me about your project…" />
                </label>
                <button type="submit" className="btn btn--primary btn--block" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : (<>Send message <FiSend /></>)}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
