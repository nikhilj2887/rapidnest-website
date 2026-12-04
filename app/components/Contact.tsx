"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { categories, isCategory } from "../data/enquiry";
import { trackConversion } from "./analytics";
export default function Contact() {
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "invalid" | "cooldown">("idle");
    const busy = useRef(false);
    const lastSent = useRef(0);
    const serviceInput = useRef<HTMLSelectElement>(null);
    const started = useRef(false);
    useEffect(() => {
        const category = new URLSearchParams(window.location.search).get("service");
        if (serviceInput.current && isCategory(category)) serviceInput.current.value = category;
    }, []);
    async function sendEmail(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (busy.current)
            return;
        const form = e.currentTarget;
        const data = new FormData(form);
        if (data.get("website"))
            return;
        const name = String(data.get("name") ?? "").trim(), email = String(data.get("email") ?? "").trim(), message = String(data.get("message") ?? "").trim();
        if (!name || name.length > 120 || !/^[^\s@]+@[^\s@]+$/.test(email) || email.length > 254 || !message || message.length > 5000 || !form.reportValidity()) {
            setStatus("invalid");
            return;
        }
        if (Date.now() - lastSent.current < 30000) { setStatus("cooldown"); return; }
        busy.current = true;
        setStatus("sending");
        const rawCategory = String(data.get("service") ?? "");
        const category = isCategory(rawCategory) ? rawCategory : undefined;
        const optionalFields = { company: 150, phone: 40, budget: 80, timeline: 80 };
        const details = Object.entries(optionalFields).map(([key, limit]) => [key, String(data.get(key) ?? "").trim().slice(0, limit)]).concat(category ? [["service", categories[category]]] : []).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
        try {
            const { default: emailjs } = await import("@emailjs/browser");
            await emailjs.send("service_s6mwk07", "template_274iknk", { name, email, message: details ? `${message}\n\nProject details\n${details}` : message }, { publicKey: "eJavp4TkqXR9RoRJR", blockHeadless: true, limitRate: { id: "rapidnest-contact", throttle: 30000 } });
            lastSent.current = Date.now();
            setStatus("success");
            form.reset();
            started.current = false;
            trackConversion("form_submission_success", category);
        }
        catch {
            setStatus("error");
            trackConversion("form_submission_failure", category);
        }
        finally {
            busy.current = false;
        }
    }
    return <section id="contact" className="section dark-section"><div className="container grid two"><div><p className="eyebrow">LET’S BUILD WHAT’S NEXT</p><h2>Let&apos;s Build Something Together.</h2><p>Tell us about your business challenge. We&apos;ll explore how technology can help.</p><ol className="discovery-steps"><li>Share your challenge</li><li>Explore the possibilities</li><li>Define the next step</li></ol></div>
 <form method="post" onSubmit={sendEmail} onFocus={(event) => {
     if (started.current || !event.target.matches(".form-grid input, .form-grid select, .form-grid textarea")) return;
     started.current = true;
     const category = serviceInput.current?.value ?? null;
     trackConversion("form_start", isCategory(category) ? category : undefined);
 }} className="contact-form" aria-busy={status === "sending"}><div className="form-intro"><h3>Discuss your project</h3><p>A little context helps us start the right conversation.</p><span>* Required fields</span></div><div className="form-grid">
 <label htmlFor="name">Full name *<input id="name" name="name" autoComplete="name" required maxLength={120}/></label>
 <label htmlFor="email">Work email *<input id="email" name="email" type="email" autoComplete="email" required maxLength={254}/></label>
 <label htmlFor="company">Company name (optional)<input id="company" name="company" autoComplete="organization" maxLength={150}/></label>
 <label htmlFor="phone">Phone or WhatsApp (optional)<input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+ country code and number" maxLength={40}/></label>
 <label htmlFor="service" className="full-width form-project-fields">Service category (optional)<select ref={serviceInput} id="service" name="service" defaultValue=""><option value="">Select a service (optional)</option>{Object.entries(categories).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
 <label htmlFor="budget">Estimated budget (optional)<input id="budget" name="budget" placeholder="Amount and currency" maxLength={80} list="budget-options"/><datalist id="budget-options"><option value="Not sure yet" /></datalist></label>
 <label htmlFor="timeline">Expected timeline (optional)<input id="timeline" name="timeline" placeholder="Your target date" maxLength={80}/></label>
 <label htmlFor="message" className="full-width">Project requirements *<textarea aria-describedby="contact-privacy" id="message" name="message" rows={4} required maxLength={5000}/></label>
 </div><div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off"/></div>
 <p id="contact-privacy" className="privacy-note">We&apos;ll use your details to respond to your inquiry. Please avoid including confidential or sensitive information.</p><p className="privacy-note">By sending, you acknowledge the <a href="/privacy">privacy notice</a>.</p>
 <noscript><p className="privacy-note">Email contact@therapidnest.com to send your enquiry.</p></noscript>
 <button className="button primary" type="submit" disabled={status === "sending"}>{status === "sending" && <span className="loading-indicator" aria-hidden="true" />}{status === "sending" ? "Sending…" : "Request a Consultation ↗"}</button>
 <div role="status" aria-live="polite">{status === "success" && <p className="form-feedback">Your message was sent. Thank you for contacting RapidNest.</p>}</div>
 {status === "invalid" && <p role="alert" className="form-feedback">Please enter your name, a valid email address, and a project description.</p>}
 {status === "cooldown" && <p role="alert" className="form-feedback">Your previous inquiry was sent. Please wait 30 seconds before sending another.</p>}
 {status === "error" && <p role="alert" className="form-feedback">We couldn’t send your message. Your details are still here. Please try again, or email contact@therapidnest.com.</p>}
 </form><div className="contact-links"><a href="mailto:contact@therapidnest.com">contact@therapidnest.com ↗</a><a href="tel:+916300675410">+91 6300675410</a><a href="https://wa.me/916300675410?text=Hi%20I%20want%20to%20discuss%20my%20project" target="_blank" rel="noopener noreferrer">Connect on WhatsApp ↗</a></div></div></section>;
}
