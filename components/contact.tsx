import { email } from "./content";
import { Heading, Icon, Socials } from "./ui";

export function Contact() {
  return (
    <section className="section contact grid md:grid-cols-2 gap-10" id="contact" aria-labelledby="contact-title">
      <div>
        <Heading id="contact-title">Get in Touch</Heading>
        <p>Have a role or project in mind? Let’s talk.</p>
        <button className="copy inline-flex items-center gap-3" type="button" aria-label={`Copy email address ${email}`}>
          {email} <Icon name="copy"/>
        </button>
        <Socials/>
        <div role="status" className="toast"/>
      </div>
      <form id="inquiry" className="grid gap-5" action={`mailto:${email}`} method="post" encType="text/plain">
        <div className="grid sm:grid-cols-2 gap-5">
          <label>Name<input name="name" required autoComplete="name" maxLength={90} pattern=".*\S.*" title="Enter your name"/></label>
          <label>Email<input name="email" type="email" required autoComplete="email" maxLength={254}/></label>
        </div>
        <label>Inquiry Type
          <select name="inquiry" required defaultValue="">
            <option value="" disabled>Select an inquiry type</option>
            <option>Job opportunity</option><option>Freelance project</option>
            <option>Collaboration</option><option>Other</option>
          </select>
        </label>
        <label>Message<textarea name="message" required rows={5} maxLength={1200}/></label>
        <div className="flex items-center flex-wrap gap-4">
          <button type="submit" className="button primary">Create Email <Icon name="external"/></button>
          <small>Opens a draft in your email app.</small>
        </div>
        <p role="status" className="form-feedback"/>
      </form>
    </section>
  );
}
