import api from "../api/axios";
import { useMemo, useState } from 'react'
import { SectionWrapper } from '../components/SectionWrapper.jsx'
import { Button } from '../components/Button.jsx'
import { buildMailtoLink, buildWhatsAppLink } from '../utils/links.js'




const container = 'max-w-container mx-auto px-6 md:px-12'

function IconBox({ children }) {
  return (
    <div className="w-9 h-9 border border-plum/30 flex items-center justify-center flex-shrink-0">
      {children}
    </div>
  )
}

function ContactItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-4">
      <IconBox>{icon}</IconBox>
      <div>
        <div className="font-body font-normal text-[10px] tracking-[0.06em] text-plum/70">
          {label}
        </div>
        <div className="font-body font-light text-[14px] text-plum mt-0.5">
          {value}
        </div>
      </div>
    </div>
  )
}

function SocialButton({ label, href, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className="w-9 h-9 border border-plum/40 flex items-center justify-center text-plum hover:bg-plum hover:text-petal transition-colors duration-200"
    >
      {children}
    </a>
  )
}

function HeroBanner() {
  return (
    <section className="relative h-[30vh] bg-rose-blush flex items-end pb-12 justify-center">
      <div className={`${container} px-6 md:px-16 text-center`}>
        <h1 className="font-heading font-normal italic text-[60px] text-plum mt-2">
          Book An Appointment
        </h1>
      </div>
    </section>
  )
}

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    service: '',
    message: '',
    consent: false,
  })
  const [submitted, setSubmitted] = useState(false)

  const prefilled = useMemo(() => {
    const lines = [
      `Name: ${form.name || '-'}`,
      `Phone: ${form.phone || '-'}`,
      `Email: ${form.email || '-'}`,
      `Event date: ${form.date || '-'}`,
      `Service: ${form.service || '-'}`,
      '',
      form.message || '',
    ]
    return lines.join('\n')
  }, [form])

  const mailto = useMemo(() => {
    return buildMailtoLink({
      to: 'hello@karthikamakeup.com',
      subject: 'Makeup Booking Enquiry',
      body: prefilled,
    })
  }, [prefilled])

  const whatsapp = useMemo(() => {
    return buildWhatsAppLink({
      phoneE164: '+919876543210',
      message: `Hello Karthika, I would like to enquire about booking.\n\n${prefilled}`,
    })
  }, [prefilled])

  const onChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }
  const onSubmit = async (e) => {
    e.preventDefault();

    console.log("FORM SUBMITTED");

    try {
      const response = await api.post("/clients", {
        name: form.name,
        phone: form.phone,
        email: form.email,
        service: form.service,
        date: form.date,
        message: form.message,
      });

      console.log(response.data);

      setSubmitted(true);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <HeroBanner />

      <SectionWrapper className="bg-rose-blush py-0">
        <div className={`${container} py-24`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            {/* LEFT */}
            <div>
              <div className="font-body font-normal text-[10px] tracking-[0.06em] text-plum/80">
                Get In Touch
              </div>
              <h2 className="font-heading font-normal text-[36px] text-plum leading-tight mt-2">
                Let&apos;s Create Something Beautiful Together
              </h2>
              <div className="w-10 h-[1px] bg-plum/40 my-5" />
              <p className="font-body font-light italic text-[15px] text-plum leading-[1.9]">
                I&apos;d love to be a part of your special day. Fill in the form or
                reach out directly and I&apos;ll get back to you within 24 hours.
              </p>

              <div className="mt-8 flex flex-col gap-5">
                <ContactItem
                  label="Phone"
                  value="+91 98765 43210"
                  icon={
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="text-plum"
                    >
                      <path
                        d="M6 3h4l2 6-3 2c1.5 3 4 5.5 7 7l2-3 6 2v4c0 1-1 2-2 2C10 22 2 14 2 4c0-1 1-2 2-2Z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                    </svg>
                  }
                />
                <ContactItem
                  label="Email"
                  value="hello@karthikamakeup.com"
                  icon={
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="text-plum"
                    >
                      <path
                        d="M4 6h16v12H4V6Z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                      <path
                        d="m4 7 8 6 8-6"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                    </svg>
                  }
                />
                <ContactItem
                  label="Location"
                  value="Chennai, Tamil Nadu, India"
                  icon={
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="text-plum"
                    >
                      <path
                        d="M12 22s7-4.5 7-12a7 7 0 1 0-14 0c0 7.5 7 12 7 12Z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                    </svg>
                  }
                />
                <ContactItem
                  label="Hours"
                  value="Mon–Sat · 8:00 AM – 7:00 PM"
                  icon={
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="text-plum"
                    >
                      <path
                        d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M12 6v6l4 2"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  }
                />
              </div>

              <div className="mt-8 flex gap-4">
                <SocialButton label="Instagram" href="https://instagram.com/">
                  <span className="sr-only">Instagram</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                  </svg>
                </SocialButton>
                <SocialButton label="Facebook" href="https://facebook.com/">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v3H8v3h3v6h3v-6h3l1-3h-4V9c0-.6.4-1 1-1Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                </SocialButton>
                <SocialButton label="YouTube" href="https://youtube.com/">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M22 12s0-4-1-6c-1-1-3-1-9-1s-8 0-9 1c-1 2-1 6-1 6s0 4 1 6c1 1 3 1 9 1s8 0 9-1c1-2 1-6 1-6Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <path d="M10 9l6 3-6 3V9Z" fill="currentColor" />
                  </svg>
                </SocialButton>
                <SocialButton label="Pinterest" href="https://pinterest.com/">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M9.5 19c.3-1.2.8-3.5 1.1-4.7-.2-.4-.3-.9-.3-1.5 0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.4 0 .8-.5 2-.8 3.1-.2.9.5 1.7 1.4 1.7 1.7 0 3-1.8 3-4.3 0-2.3-1.6-3.8-3.9-3.8-2.7 0-4.3 2-4.3 4.1 0 .8.3 1.7.7 2.1"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </SocialButton>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="bg-cream p-10 border border-petal">
              <h3 className="font-heading font-normal italic text-[24px] text-plum mb-8">
                Send A Message
              </h3>

              <form onSubmit={onSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="sr-only" htmlFor="name">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      value={form.name}
                      onChange={onChange}
                      placeholder="Full Name *"
                      className="w-full bg-transparent border-0 border-b border-plum/30 px-0 py-3 font-body font-light text-[15px] text-plum placeholder:text-plum/60 focus-visible:outline-none focus-visible:border-b-2 focus-visible:border-plum transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label className="sr-only" htmlFor="phone">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={onChange}
                      placeholder="Phone Number"
                      className="w-full bg-transparent border-0 border-b border-plum/30 px-0 py-3 font-body font-light text-[15px] text-plum placeholder:text-plum/60 focus-visible:outline-none focus-visible:border-b-2 focus-visible:border-plum transition-colors duration-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <label className="sr-only" htmlFor="email">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={onChange}
                      placeholder="Email Address"
                      className="w-full bg-transparent border-0 border-b border-plum/30 px-0 py-3 font-body font-light text-[15px] text-plum placeholder:text-plum/60 focus-visible:outline-none focus-visible:border-b-2 focus-visible:border-plum transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label className="sr-only" htmlFor="date">
                      Event Date
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      value={form.date}
                      onChange={onChange}
                      className="w-full bg-transparent border-0 border-b border-plum/30 px-0 py-3 font-body font-light text-[15px] text-plum placeholder:text-plum/60 focus-visible:outline-none focus-visible:border-b-2 focus-visible:border-plum transition-colors duration-200"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label className="sr-only" htmlFor="service">
                    Service Type
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={onChange}
                    className="w-full bg-transparent border-0 border-b border-plum/30 px-0 py-3 font-body font-light text-[15px] text-plum focus-visible:outline-none focus-visible:border-b-2 focus-visible:border-plum transition-colors duration-200 appearance-none"
                  >
                    <option value="">Select Service</option>
                    <option>Bridal Makeup</option>
                    <option>Engagement</option>
                    <option>Party Makeup</option>
                    <option>Editorial</option>
                    <option>HD Makeup</option>
                    <option>Hair Styling</option>
                    <option>Combo Package</option>
                  </select>
                </div>

                <div className="mt-6">
                  <label className="sr-only" htmlFor="message">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={onChange}
                    placeholder="Your Message"
                    className="w-full bg-transparent border-0 border-b border-plum/30 px-0 py-3 font-body font-light text-[15px] text-plum placeholder:text-plum/60 focus-visible:outline-none focus-visible:border-b-2 focus-visible:border-plum transition-colors duration-200 resize-none"
                  />
                </div>

                <div className="mt-4 flex items-start gap-3">
                  {/* FIXED: wrapped in label for 44px tap target */}
                  <label
                    htmlFor="consent"
                    className="flex items-start gap-3 cursor-pointer min-h-[44px] pt-2"
                  >
                    <input
                      id="consent"
                      name="consent"
                      type="checkbox"
                      checked={form.consent}
                      onChange={onChange}
                      className="
    w-4 h-4 mt-0.5 flex-shrink-0
    border border-plum/40
    rounded-sm
    appearance-none
    checked:bg-plum
    checked:border-plum
    relative
    cursor-pointer

    before:content-['✓']
    before:absolute
    before:text-white
    before:text-[10px]
    before:font-bold
    before:left-1/2
    before:top-1/2
    before:-translate-x-1/2
    before:-translate-y-1/2
    before:opacity-0

    checked:before:opacity-100

    focus-visible:outline-2
    focus-visible:outline-plum
    focus-visible:outline-offset-2
  "
                      aria-required="true"
                      required
                    />
                    <span className="font-body font-light text-[14px] text-plum leading-snug">
                      I agree to be contacted regarding my makeup inquiry.
                    </span>
                  </label>
                </div>

                <div className="mt-8">
                  <Button type="submit" variant="primary" className="w-full py-4">
                    Send Message
                  </Button>
                </div>

                {submitted ? (
                  <div className="bg-petal p-4 mt-4 text-center font-heading italic text-[16px] text-plum">
                    ✓ Thank you! I&apos;ll be in touch within 24 hours.
                  </div>
                ) : null}

                <div className="mt-6 flex flex-wrap gap-3 justify-center">
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="font-body font-normal text-[11px] tracking-[0.06em] text-plum/70 hover:text-plum transition-colors duration-200"
                  >
                    Open WhatsApp →
                  </a>
                  <a
                    href={mailto}
                    className="font-body font-normal text-[11px] tracking-[0.06em] text-plum/70 hover:text-plum transition-colors duration-200"
                  >
                    Open Email →
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <section className="bg-plum py-8 text-center">
        <div className={container}>
          <p className="font-body font-light text-[14px] text-petal tracking-wider">
            Based in Tamil Nadu · Available across South India for bridal bookings
          </p>
        </div>
      </section>
    </>
  )
}
