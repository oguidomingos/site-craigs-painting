import { useState } from 'react'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  Star,
  Paintbrush,
  Home,
  Building2,
  Palette,
  SprayCan,
  Layers,
  Award,
  Menu,
  X,
  CheckCircle,
  Gem,
} from 'lucide-react'

const PHONE = '(502) 991-1434'
const PHONE_HREF = 'tel:+15029911434'
const EMAIL = 'repaintkentucky@gmail.com'
const LOCATION = 'Louisville, KY'

const services = [
  {
    icon: Home,
    title: 'Residential Painting',
    description:
      'Complete interior and exterior painting for homes of all sizes. Premium paints, flawless finishes, and meticulous prep work.',
  },
  {
    icon: Building2,
    title: 'Commercial Painting',
    description:
      'Professional painting for offices, retail spaces, restaurants, and commercial properties with minimal disruption to your business.',
  },
  {
    icon: Palette,
    title: 'Custom Color Design',
    description:
      'Expert color consultation to find the perfect palette for your space. We help you envision the transformation before we begin.',
  },
  {
    icon: Layers,
    title: 'Drywall & Texture',
    description:
      'Drywall repair, installation, and texture matching. Seamless patches and smooth finishes that look like the original.',
  },
  {
    icon: SprayCan,
    title: 'Cabinet Refinishing',
    description:
      'Transform your kitchen with professional cabinet painting and refinishing. A fraction of the cost of replacement with stunning results.',
  },
  {
    icon: Paintbrush,
    title: 'Remodeling',
    description:
      'Complete room remodels including trim work, crown molding, wainscoting, and accent walls for a truly custom look.',
  },
]

const testimonials = [
  {
    name: 'Jennifer A.',
    location: 'Indian Hills, Louisville',
    text: 'Craig and his team repainted our entire 4,000 sq ft home — inside and out. The attention to detail was incredible. Every edge, every corner, absolutely perfect. Worth every penny for a premium finish.',
    rating: 5,
  },
  {
    name: 'Michael C.',
    location: 'Anchorage, Louisville',
    text: 'We hired Craig for our law office remodel. The professionalism was outstanding — they worked around our schedule, kept the space clean, and the final result is gorgeous. Highly recommend for commercial work.',
    rating: 5,
  },
  {
    name: 'Amanda T.',
    location: 'St. Matthews, Louisville',
    text: 'Craig refinished our kitchen cabinets and they look brand new. He helped us choose the perfect color and the transformation is unbelievable. 20 years of experience really shows in the quality.',
    rating: 5,
  },
]

const faqs = [
  {
    q: 'What sets your painting apart from others?',
    a: 'With 20+ years of experience, Craig Cochran brings high-end craftsmanship to every project. We use premium paints, do thorough surface preparation, and pay meticulous attention to detail. Our work is built to last and designed to impress.',
  },
  {
    q: 'Do you handle both residential and commercial?',
    a: 'Yes! We specialize in both high-end residential painting and commercial projects. Whether it\'s a luxury home, an office, a restaurant, or a retail space, we deliver the same premium quality on every job.',
  },
  {
    q: 'Do you offer free estimates?',
    a: 'Absolutely. We provide detailed, free estimates for all projects. Craig will visit your property, discuss your vision, and provide a comprehensive quote with no hidden fees or surprises.',
  },
  {
    q: 'What areas do you serve?',
    a: 'We serve Louisville and all surrounding communities including Indian Hills, Anchorage, St. Matthews, Prospect, the Highlands, Crestwood, and beyond. Contact us to confirm availability in your area.',
  },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 bg-indigo-700 rounded-lg flex items-center justify-center">
              <Paintbrush className="w-6 h-6 text-white" />
            </div>
            <div className="leading-tight">
              <span className="font-extrabold text-slate-900 text-lg tracking-tight">
                Craigs Custom
              </span>
              <span className="block text-xs text-slate-600 font-medium -mt-0.5">
                Painting &amp; Remodeling
              </span>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {['Services', 'About', 'Testimonials', 'FAQ', 'Contact'].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-gray-600 hover:text-indigo-700 transition-colors"
                >
                  {item}
                </a>
              )
            )}
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-600/25"
            >
              <Phone className="w-4 h-4" />
              {PHONE}
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-gray-600"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            {['Services', 'About', 'Testimonials', 'FAQ', 'Contact'].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="block text-gray-700 font-medium py-2 hover:text-indigo-700"
                >
                  {item}
                </a>
              )
            )}
            <a
              href={PHONE_HREF}
              className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-full font-semibold mt-2"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section className="relative pt-20 md:pt-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-900" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%236366f1%22%20fill-opacity%3D%220.15%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 px-4 py-1.5 rounded-full text-sm font-medium border border-indigo-500/30 mb-6">
              <Gem className="w-4 h-4" />
              20+ Years &bull; High-End Finishes
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.08] tracking-tight animate-fade-in-up animation-delay-100">
            Louisville&apos;s Premier{' '}
            <span className="text-indigo-400">Painting &amp; Remodeling.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-xl leading-relaxed animate-fade-in-up animation-delay-200">
            High-end residential and commercial painting with 20+ years of
            expertise. Custom finishes that transform spaces and exceed
            expectations.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-300">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-indigo-500 transition-colors shadow-xl shadow-indigo-600/30"
            >
              <Phone className="w-5 h-5" />
              Get Free Estimate
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Our Services
              <ChevronDown className="w-5 h-5" />
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 text-slate-400 text-sm animate-fade-in-up animation-delay-400">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-indigo-400" />
              <span>20+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>Premium Quality</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>Free Estimates</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Premium Painting &amp; Remodeling
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            From elegant interiors to complete remodels, Craig brings 20+ years
            of high-end craftsmanship to every project.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`group relative bg-gray-50 rounded-2xl p-8 hover:bg-indigo-50 transition-colors duration-300 border border-gray-100 hover:border-indigo-200 animate-fade-in-up animation-delay-${(i + 1) * 100}`}
            >
              <div className="w-14 h-14 bg-indigo-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-indigo-100 transition-colors">
                <service.icon className="w-7 h-7 text-indigo-700 group-hover:text-indigo-800 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              20+ Years of Craftsmanship
            </h2>
            <p className="mt-6 text-gray-600 text-lg leading-relaxed">
              Craigs Custom Painting and Remodeling is led by Craig Cochran, a
              painter and remodeling contractor with over 20 years of experience
              in the Louisville area. Craig specializes in high-end residential
              and commercial projects where attention to detail and quality of
              finish are paramount.
            </p>
            <p className="mt-4 text-gray-600 text-lg leading-relaxed">
              Every project begins with thorough consultation, proper surface
              preparation, and premium materials. Craig takes personal pride in
              delivering results that transform spaces — from elegant home
              interiors to professional commercial environments.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { value: '20+', label: 'Years Exp.' },
                { value: '1000+', label: 'Projects' },
                { value: '100%', label: 'Satisfaction' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl sm:text-4xl font-extrabold text-indigo-700">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-gray-500 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-indigo-200 via-indigo-300 to-violet-200 rounded-3xl overflow-hidden shadow-2xl shadow-indigo-200/50">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-indigo-800/60">
                  <Paintbrush className="w-20 h-20 mx-auto mb-4" />
                  <p className="text-lg font-semibold">Craigs Custom Painting</p>
                  <p className="text-sm mt-1">Est. 2000s &bull; Louisville, KY</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                  <Gem className="w-6 h-6 text-indigo-700" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Premium Quality</div>
                  <div className="text-sm text-gray-500">High-End Finishes</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">
            Reviews
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Our Clients Speak for Our Work
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            20+ years of premium craftsmanship reflected in every review.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`bg-gray-50 rounded-2xl p-8 border border-gray-100 animate-scale-in animation-delay-${(i + 1) * 100}`}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-5 h-5 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="border-t border-gray-200 pt-4">
                <div className="font-semibold text-gray-900">{t.name}</div>
                <div className="text-sm text-gray-500">{t.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Common Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-gray-900 pr-4">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-gray-600 leading-relaxed animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-900 text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <span className="text-indigo-400 font-semibold text-sm uppercase tracking-wider">
              Contact Us
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
              Let&apos;s Transform Your Space
            </h2>
            <p className="mt-4 text-slate-300 text-lg leading-relaxed">
              Ready for a premium finish? Call Craig today for a free estimate.
              We&apos;ll discuss your vision and deliver results that exceed
              your expectations.
            </p>

            <div className="mt-10 space-y-6">
              <a href={PHONE_HREF} className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-indigo-700/50 rounded-xl flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                  <Phone className="w-5 h-5 text-indigo-300" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Call Us</div>
                  <div className="font-semibold text-lg">{PHONE}</div>
                </div>
              </a>

              <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-indigo-700/50 rounded-xl flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                  <Mail className="w-5 h-5 text-indigo-300" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Email Us</div>
                  <div className="font-semibold text-lg break-all">{EMAIL}</div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-700/50 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-indigo-300" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Location</div>
                  <div className="font-semibold text-lg">{LOCATION}</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-700/50 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-indigo-300" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Hours</div>
                  <div className="font-semibold">Mon–Fri: 7am – 6pm</div>
                  <div className="text-sm text-slate-500">Sat: 8am – 2pm</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
            <h3 className="text-xl font-bold mb-6">Request a Free Estimate</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                window.location.href = PHONE_HREF
              }}
              className="space-y-4"
            >
              <div>
                <label htmlFor="name" className="block text-sm text-slate-300 mb-1.5">Full Name</label>
                <input id="name" type="text" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400 transition-colors" placeholder="John Smith" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm text-slate-300 mb-1.5">Phone Number</label>
                <input id="phone" type="tel" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400 transition-colors" placeholder="(502) 555-0123" />
              </div>
              <div>
                <label htmlFor="service" className="block text-sm text-slate-300 mb-1.5">Service Needed</label>
                <select id="service" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-indigo-400 transition-colors">
                  <option value="" className="text-gray-900">Select a service</option>
                  {services.map((s) => (
                    <option key={s.title} value={s.title} className="text-gray-900">{s.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm text-slate-300 mb-1.5">Describe Your Project</label>
                <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400 transition-colors resize-none" placeholder="Tell us about your painting or remodeling project..." />
              </div>
              <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/30">
                Get My Free Estimate
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
          20+ Years. Premium Finishes. Your Vision, Realized.
        </h2>
        <p className="mt-4 text-gray-500 text-lg max-w-2xl mx-auto">
          Ready to transform your home or business? Let Louisville&apos;s
          premier painting and remodeling expert bring your vision to life.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href={PHONE_HREF}
            className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/25"
          >
            <Phone className="w-5 h-5" />
            {PHONE}
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center justify-center gap-2 border-2 border-slate-800 text-slate-800 px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-50 transition-colors"
          >
            <Mail className="w-5 h-5" />
            Email Us
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-slate-950 text-slate-400 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
              <Paintbrush className="w-4 h-4 text-indigo-400" />
            </div>
            <span className="font-bold text-slate-200">
              Craigs Custom Painting &amp; Remodeling
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            {['Services', 'About', 'Testimonials', 'FAQ', 'Contact'].map(
              (item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-indigo-400 transition-colors">{item}</a>
              )
            )}
          </div>
          <div className="text-sm">&copy; {year} Craigs Custom Painting &amp; Remodeling</div>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Testimonials />
      <CTA />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}
