import CommissionForm from './CommissionForm';

const YEAR = new Date().getFullYear();

export default function Contact() {
  return (
    <section id="contact" className="contact cosmos" aria-labelledby="contact-title">
      <div className="contact__layout">
        <div className="contact__info">
          <h2 id="contact-title">Contact</h2>
          <svg className="contact__mail-icon" viewBox="0 0 48 36" width="48" height="36" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="2" width="44" height="32" rx="3" />
            <path d="M3 4l21 17L45 4M3 32l15-15M45 32L30 17" />
          </svg>
          <a href="mailto:feliksszeiv@gmail.com">feliksszeiv@gmail.com</a>
        </div>
        <CommissionForm />
      </div>
      <p className="footer">© {YEAR} Cobalt Phoenix Team</p>
    </section>
  );
}
