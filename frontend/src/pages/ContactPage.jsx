import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageSquare, HelpCircle } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'general', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', subject: 'general', message: '' });
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="text-center max-w-700 mx-auto mb-5">
        <span className="nc-section-tag">Client Services</span>
        <h1 className="nc-section-title">Connect with NovaCart Concierge</h1>
        <p className="nc-section-desc mx-auto">
          Our dedicated team is on standby to assist with order status, technical inquiries, product sizing, and custom requests.
        </p>
      </div>

      <div className="row g-5">
        {/* Left Column: Direct Channels */}
        <div className="col-lg-5">
          <div className="d-flex flex-column gap-3">
            <div className="nc-card-elevated p-4">
              <div className="d-flex align-items-center gap-3 mb-2">
                <div className="nc-benefit-icon-box" style={{ width: 44, height: 44 }}>
                  <MapPin size={20} />
                </div>
                <div>
                  <h5 className="fw-bold text-dark mb-0">Flagship Boutique</h5>
                  <div className="small text-muted">Corporate Headquarters</div>
                </div>
              </div>
              <p className="text-muted small mb-0 ps-5 ms-1">
                45 Market Street, Suite 800<br />
                Financial District, New York, NY 10005
              </p>
            </div>

            <div className="nc-card-elevated p-4">
              <div className="d-flex align-items-center gap-3 mb-2">
                <div className="nc-benefit-icon-box" style={{ width: 44, height: 44 }}>
                  <Mail size={20} />
                </div>
                <div>
                  <h5 className="fw-bold text-dark mb-0">Direct Concierge Email</h5>
                  <div className="small text-muted">Response within 2 business hours</div>
                </div>
              </div>
              <p className="text-muted small mb-0 ps-5 ms-1">
                <strong>Inquiries:</strong> concierge@novacart.com<br />
                <strong>Press & Partnerships:</strong> press@novacart.com
              </p>
            </div>

            <div className="nc-card-elevated p-4">
              <div className="d-flex align-items-center gap-3 mb-2">
                <div className="nc-benefit-icon-box" style={{ width: 44, height: 44 }}>
                  <Phone size={20} />
                </div>
                <div>
                  <h5 className="fw-bold text-dark mb-0">Telephone Assistance</h5>
                  <div className="small text-muted">Toll-Free Priority Line</div>
                </div>
              </div>
              <p className="text-muted small mb-0 ps-5 ms-1">
                +1 (800) 555-NOVA (6682)<br />
                International: +1 (212) 555-0199
              </p>
            </div>

            <div className="nc-card-elevated p-4 bg-light border-0">
              <div className="d-flex align-items-center gap-2 text-dark fw-bold mb-1">
                <Clock size={16} className="text-primary" /> Concierge Hours
              </div>
              <div className="small text-muted">
                Monday – Friday: 8:00 AM – 9:00 PM EST<br />
                Saturday & Sunday: 9:00 AM – 6:00 PM EST
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Inquiry Form */}
        <div className="col-lg-7">
          <div className="nc-card-elevated p-4">
            <h4 className="fw-bold text-dark mb-1">Transmit an Inquiry</h4>
            <p className="text-muted small mb-4">Complete the form below and an advisor will reply promptly.</p>

            {submitted && (
              <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4" role="status">
                <CheckCircle size={18} />
                <span>Thank you. Your message has been routed to our concierge team. We will contact you shortly.</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6 nc-form-group">
                  <label className="nc-form-label" htmlFor="contact-name">Your Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    className="nc-form-control"
                    placeholder="Eleanor Vance"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-6 nc-form-group">
                  <label className="nc-form-label" htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    className="nc-form-control"
                    placeholder="name@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>

                <div className="col-12 nc-form-group">
                  <label className="nc-form-label" htmlFor="contact-subject">Topic / Department</label>
                  <select
                    id="contact-subject"
                    className="form-select nc-form-control"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  >
                    <option value="general">General Client Inquiry</option>
                    <option value="order">Order Tracking & Fulfillment</option>
                    <option value="product">Product Details & Specifications</option>
                    <option value="returns">Returns & Exchanges</option>
                    <option value="partnership">Brand & Commercial Partnership</option>
                  </select>
                </div>

                <div className="col-12 nc-form-group">
                  <label className="nc-form-label" htmlFor="contact-message">Your Message</label>
                  <textarea
                    id="contact-message"
                    rows="5"
                    className="form-control nc-form-control"
                    placeholder="Please detail your request..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="nc-btn nc-btn-primary w-100 py-3 mt-4">
                <Send size={16} /> Send Message to Concierge
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
