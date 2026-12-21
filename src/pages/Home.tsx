import { Link } from 'react-router-dom';
import {
  ArrowRight, Check, Clock, BarChart3, FileText, Users, ShieldCheck,
  Sparkles, Upload, MessageSquare, UtensilsCrossed, Hotel, Building2,
  Palmtree, Network, Layers, Zap, Target, CalendarDays,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const clientLogos = [
  'A2', 'Aliment', 'Baboo Ocean', 'Breathe Collections', 'Cactus',
  'COCO Kitchen', 'Cozy Corner', 'Crave', 'Crust', 'Dream Cabana',
  'Smoke Kitchen', 'Hakuna Matata', 'HASHI Japanese', 'Heimat Hugs',
  'K Plus Food', 'Kabala Sunset', 'Kabalana Surf Hostel', 'Kisa',
  'KOBA Lounge', 'Lamana', 'Ling', 'Malu', 'Mellow', 'Mermaids Kitchen',
  'Roaming Retreat', 'Rollingpin', 'Shans Star', 'Tap Bar', 'Tapioca',
  'The Bus Stop', 'The Cinnamon Trail', 'The Garlic', 'The Roost',
  'Townhouse', 'Unsung', 'Zupiri',
];

const businessTypes = [
  { icon: UtensilsCrossed, label: 'Restaurants & Cafés' },
  { icon: Hotel, label: 'Hotels & Villas' },
  { icon: Building2, label: 'Hostels & Stays' },
  { icon: Palmtree, label: 'Events & Experiences' },
  { icon: Network, label: 'Multi-location Operations' },
  { icon: Target, label: 'Resorts & Boutique Properties' },
];

const outcomes = [
  { icon: Clock, title: 'Save time', body: 'Reduce daily effort and admin burden on you and your team.' },
  { icon: BarChart3, title: 'Clearer business view', body: 'See how your business is performing at a glance, anytime.' },
  { icon: FileText, title: 'Organised records', body: 'Keep your documents and information ready for what comes next.' },
  { icon: Users, title: 'Team works better', body: 'Help your people stay aligned and focused on what they do best.' },
  { icon: ShieldCheck, title: 'Stay compliant', body: 'Be ready for tax, VAT, EPF/ETF, audits and professional reviews.' },
  { icon: Sparkles, title: 'Smarter decisions', body: 'Get AI-powered answers from your own real business data.' },
];

const ecosystemItems = [
  { icon: Upload, title: 'Capture & Collect', body: 'Bring in your business records and documents from anywhere.' },
  { icon: Layers, title: 'Organise & Manage', body: 'Keep your information structured, matched and ready.' },
  { icon: BarChart3, title: 'Understand & Insights', body: 'Get a clear view of your business performance anytime.' },
  { icon: MessageSquare, title: 'Ask Minchi', body: 'Get answers, analysis and recommendations instantly.' },
  { icon: Users, title: 'Expert Support', body: 'A dedicated team to keep things running for you.' },
  { icon: ShieldCheck, title: 'Compliant & Ready', body: 'Prepared for tax, regulatory and audit requirements.' },
];

export default function Home() {
  return (
    <>
      <Seo
        title="MinchiHQ | Business. Refreshed."
        description="You built a business. You shouldn't have to carry it all. MinchiHQ is your digital business headquarters — bringing information, documents and daily operations into one simple place."
        path="/"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'MinchiHQ | Business. Refreshed.',
            '/',
            'You built a business. You shouldn\'t have to carry it all. MinchiHQ is your digital business headquarters.'
          ),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />

      {/* ===== Hero ===== */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Background photo */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/36477913/pexels-photo-36477913.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900"
            alt=""
            aria-hidden
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/85 via-navy-900/70 to-navy-900/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pb-20 pt-32 sm:px-8 lg:px-10 lg:pt-40">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 backdrop-blur">
              <img src="/Minchi_Logo.png" alt="" className="h-4 w-4 object-contain" aria-hidden />
              MinchiHQ — Your Business Headquarters
            </div>
          </Reveal>

          <div className="mt-8 max-w-3xl">
            <Reveal delay={1}>
              <h1 className="font-display text-5xl font-bold leading-[1.0] tracking-tightest text-white sm:text-6xl lg:text-7xl xl:text-8xl">
                You built<br />a business.
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-3 font-display text-4xl font-bold leading-[1.1] tracking-tightest sm:text-5xl lg:text-6xl" style={{ color: '#FFCB01' }}>
                You shouldn't have<br />to carry it all.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-6 h-1 w-12 rounded-full" style={{ background: 'linear-gradient(90deg,#FF5C1A,#FFCB01)' }} />
            </Reveal>
            <Reveal delay={3}>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80 sm:text-xl">
                Your Business. Digital Headquarters. — a different way to manage your business in Sri Lanka, without adding to your workload.
              </p>
            </Reveal>
          </div>

          <Reveal delay={4}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.6)]"
                style={{ background: 'linear-gradient(90deg,#FF5C1A,#FFCB01)' }}
              >
                Get Started
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/how-it-works"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:bg-white/20 hover:gap-3"
              >
                See How It Works
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={4}>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
              Business. Refreshed.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===== Remember why you started ===== */}
      <section className="relative overflow-hidden bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Remember why you started</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800 lg:text-5xl">
                  Remember<br />why you started.
                </h2>
                <div className="mt-4 h-0.5 w-10" style={{ background: 'linear-gradient(90deg,#FF5C1A,#FFCB01)' }} />
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-base leading-relaxed text-navy-500">
                  Perhaps you wanted to build something of your own. Perhaps you wanted to create a better life for your family, invest in a place you love, build something meaningful, or create opportunities for others.
                </p>
                <p className="mt-4 text-base leading-relaxed text-navy-500">
                  You imagined the possibilities. But somewhere along the way, the business began asking for more and more of your time.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <ul className="mt-8 space-y-3">
                  {[
                    { icon: Clock, text: 'More decisions.' },
                    { icon: Layers, text: 'More responsibilities.' },
                    { icon: MessageSquare, text: 'More questions.' },
                    { icon: ShieldCheck, text: 'More things to check.' },
                  ].map((item) => (
                    <li key={item.text} className="flex items-center gap-3 rounded-xl border border-navy-100 bg-navy-50/50 px-4 py-3">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg,#FF5C1A22,#FFCB0122)' }}>
                        <item.icon className="h-4 w-4 text-brand-orange" />
                      </span>
                      <span className="font-semibold text-navy-800">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={2} className="relative">
              <div className="relative overflow-hidden" style={{ borderRadius: '40% 60% 60% 40% / 50% 50% 50% 50%' }}>
                <img
                  src="https://images.pexels.com/photos/4835776/pexels-photo-4835776.jpeg?auto=compress&cs=tinysrgb&w=900&h=700"
                  alt="Business owner relaxing at sunset"
                  className="h-[480px] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/30 to-transparent" />
              </div>
              <div className="mt-8 rounded-2xl border-l-4 bg-amber-50 px-6 py-5" style={{ borderColor: '#FF5C1A' }}>
                <p className="text-base font-semibold leading-relaxed text-navy-800">
                  A successful business should create possibilities for your life,{' '}
                  <span className="gradient-brand-text">not consume all of it.</span>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== The reality of business ownership ===== */}
      <section className="relative overflow-hidden bg-navy-50/40 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal delay={2} className="order-last lg:order-first relative">
              <div className="relative overflow-hidden" style={{ borderRadius: '60% 40% 40% 60% / 50% 50% 50% 50%' }}>
                <img
                  src="https://images.pexels.com/photos/36697936/pexels-photo-36697936.jpeg?auto=compress&cs=tinysrgb&w=900&h=700"
                  alt="Business owner managing operations"
                  className="h-[480px] w-full object-cover"
                />
              </div>
            </Reveal>

            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The reality of business ownership</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800 lg:text-5xl">
                  The reality of<br />business ownership.
                </h2>
                <div className="mt-4 h-0.5 w-10" style={{ background: 'linear-gradient(90deg,#FF5C1A,#FFCB01)' }} />
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-base leading-relaxed text-navy-500">
                  For many business owners and managers, the working day rarely ends. The business keeps you connected — even when you're away, at home, or on holiday.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  {[
                    { icon: Users, text: 'People to manage.' },
                    { icon: Target, text: 'Operations to oversee.' },
                    { icon: Layers, text: 'Suppliers to coordinate.' },
                    { icon: FileText, text: 'Payments & expenses.' },
                    { icon: BarChart3, text: 'Numbers to understand.' },
                    { icon: Zap, text: 'More decisions to make.' },
                  ].map((item) => (
                    <div key={item.text} className="flex items-center gap-2 rounded-xl bg-white border border-navy-100 px-3 py-2.5 text-sm font-medium text-navy-700">
                      <item.icon className="h-4 w-4 shrink-0 text-brand-orange" />
                      {item.text}
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 rounded-2xl border-l-4 bg-white px-6 py-5 shadow-sm" style={{ borderColor: '#FF5C1A' }}>
                  <p className="font-semibold text-navy-800">
                    Owning a business shouldn't mean being{' '}
                    <span className="gradient-brand-text">permanently available to it.</span>
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== The Solution ===== */}
      <section className="relative overflow-hidden bg-white py-24 lg:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-[0.07] blur-3xl" style={{ background: 'linear-gradient(90deg,#FF5C1A,#FFCB01)' }} aria-hidden />
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The Solution</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800 lg:text-5xl">
                  Your business<br />headquarters,{' '}
                  <span className="gradient-brand-text">in your pocket.</span>
                </h2>
                <div className="mt-4 h-0.5 w-10" style={{ background: 'linear-gradient(90deg,#FF5C1A,#FFCB01)' }} />
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-base leading-relaxed text-navy-500">
                  MinchiHQ brings your business information, documents and daily operations into one simple place, so you can stay informed, in control and supported — wherever you are.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[
                    { icon: Upload, title: 'Capture / Upload', body: 'Send your business records in seconds.' },
                    { icon: BarChart3, title: 'Check Insights', body: 'Understand your business at a glance.' },
                    { icon: MessageSquare, title: 'Ask Minchi', body: 'Get answers, clarity and next steps with AI.' },
                  ].map((item) => (
                    <div key={item.title} className="rounded-2xl border border-navy-100 bg-navy-50/50 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-16px_rgba(21,22,42,0.15)]">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: 'linear-gradient(135deg,#FF5C1A,#FFCB01)' }}>
                        <item.icon className="h-5 w-5 text-white" />
                      </div>
                      <h3 className="mt-3 font-semibold text-navy-800">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-navy-500">{item.body}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 flex gap-4">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={2} className="relative">
              <div className="relative mx-auto max-w-md">
                <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl" style={{ background: 'linear-gradient(90deg,#FF5C1A,#FFCB01)' }} aria-hidden />
                <img
                  src="/MinchiHQ_Business_Co-Pilot_Dashboard_50.png"
                  alt="MinchiHQ business dashboard"
                  className="relative w-full drop-shadow-[0_24px_32px_rgba(21,22,42,0.2)]"
                />
                <img
                  src="/MinchiHQ_Ask_Minchi_App_Interface_50.png"
                  alt="MinchiHQ mobile app interface"
                  className="absolute -bottom-6 -right-4 w-[36%] drop-shadow-[0_16px_24px_rgba(21,22,42,0.25)]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== A complete ecosystem ===== */}
      <section className="relative bg-navy-800 py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-300">The Ecosystem</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-white lg:text-5xl">
                  More than software.{' '}
                  <span className="gradient-brand-text">A complete business ecosystem.</span>
                </h2>
                <div className="mt-4 h-0.5 w-10" style={{ background: 'linear-gradient(90deg,#FF5C1A,#FFCB01)' }} />
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-base leading-relaxed text-navy-200">
                  The apps, people and intelligence that work together to keep your business organised, compliant and growing.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-700">
                      <Building2 className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Your business headquarters.</p>
                      <p className="text-sm gradient-brand-text font-semibold">Apps. People. Intelligence.</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={2}>
              <div className="grid grid-cols-2 gap-4">
                {ecosystemItems.map((item, i) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:bg-white/10 hover:-translate-y-0.5"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <item.icon className="h-5 w-5 text-brand-yellow" />
                    <h3 className="mt-3 font-semibold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-navy-300">{item.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== How it works ===== */}
      <section className="relative bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">How It Works</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800 lg:text-5xl">
                A simple flow for{' '}
                <span className="gradient-brand-text">your business.</span>
              </h2>
              <div className="mt-4 h-0.5 w-10" style={{ background: 'linear-gradient(90deg,#FF5C1A,#FFCB01)' }} />
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-base leading-relaxed text-navy-500">
                Bring in your business records, let MinchiHQ organise and understand them, and get the outcomes you need.
              </p>
            </Reveal>
          </div>

          <Reveal delay={2}>
            <div className="mt-14 flex flex-col items-stretch gap-4 sm:flex-row">
              {[
                { step: '1', icon: Upload, title: 'Bring In', body: 'Capture, upload or receive your business records and documents.', color: '#FF5C1A' },
                { step: '2', icon: Layers, title: 'Organise', body: 'We keep your information structured, matched and ready.', color: '#FF9000' },
                { step: '3', icon: BarChart3, title: 'Get Outcomes', body: 'Check your accounts, explore insights and Ask Minchi.', color: '#FFCB01' },
              ].map((s, i) => (
                <div key={s.step} className="flex flex-1 flex-col items-center text-center">
                  {i > 0 && (
                    <div className="hidden sm:flex absolute" style={{ display: 'none' }} />
                  )}
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg"
                    style={{ background: s.color }}
                  >
                    <s.icon className="h-7 w-7" />
                  </div>
                  <div className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold text-white" style={{ background: 'linear-gradient(135deg,#FF5C1A,#FFCB01)' }}>
                    {s.step}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-navy-800">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-500 max-w-[180px]">{s.body}</p>
                  {i < 2 && (
                    <div className="mt-4 hidden sm:block">
                      <ArrowRight className="h-5 w-5 text-navy-200" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={3}>
            <div className="mt-14 grid gap-6 overflow-hidden rounded-3xl border border-navy-100 bg-navy-50/50 p-8 sm:grid-cols-3">
              <div className="sm:col-span-3 mb-4">
                <p className="font-display text-lg font-bold text-navy-800">Supported by people and technology.</p>
                <p className="mt-1 text-sm text-navy-500">A dedicated team, smart automation and Minchi AI work together to keep your business running smoothly.</p>
              </div>
              {[
                { icon: Users, title: 'People', sub: 'Operations', body: 'A dedicated on-ground team managing your business information.' },
                { icon: Zap, title: 'Technology', sub: 'Apps & Automation', body: 'Smart apps and automation that capture and organise your data.' },
                { icon: Sparkles, title: 'Minchi AI', sub: 'Insights & Guidance', body: 'Intelligent analysis and answers drawn from your real business data.' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: 'linear-gradient(135deg,#FF5C1A22,#FFCB0122)' }}>
                    <item.icon className="h-5 w-5 text-brand-orange" />
                  </div>
                  <div>
                    <p className="font-semibold text-navy-800">{item.title} <span className="text-xs text-navy-400">({item.sub})</span></p>
                    <p className="mt-1 text-sm leading-relaxed text-navy-500">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={3}>
            <div className="mt-10 text-center">
              <Link
                to="/how-it-works"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3"
              >
                See the full journey
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== Designed for hospitality ===== */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/11398739/pexels-photo-11398739.jpeg?auto=compress&cs=tinysrgb&w=1600&h=800"
            alt=""
            aria-hidden
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/92 via-navy-900/80 to-navy-900/50" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Who It's For</span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-5 max-w-xl font-display text-4xl font-bold leading-[1.05] tracking-tightest text-white lg:text-5xl">
              Designed for hospitality &amp; tourism{' '}
              <span className="gradient-brand-text">businesses.</span>
            </h2>
            <div className="mt-4 h-0.5 w-10" style={{ background: 'linear-gradient(90deg,#FF5C1A,#FFCB01)' }} />
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/70">
              Built around the real needs of restaurants, cafés, hotels and other hospitality businesses across Sri Lanka's South Coast and beyond.
            </p>
          </Reveal>

          <Reveal delay={3}>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {businessTypes.map((bt) => (
                <div
                  key={bt.label}
                  className="flex flex-col items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-5 text-center backdrop-blur transition-all duration-300 hover:bg-white/20"
                >
                  <bt.icon className="h-5 w-5 text-brand-yellow" />
                  <span className="text-xs font-semibold text-white/90">{bt.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={3}>
            <div className="mt-10 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-6 py-4 backdrop-blur">
              <Palmtree className="h-5 w-5 text-brand-yellow shrink-0" />
              <p className="text-sm font-semibold text-white">
                A practical way to manage, understand and grow your{' '}
                <span className="gradient-brand-text">hospitality business.</span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== More time for what matters ===== */}
      <section className="relative bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The Outcome</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-5xl font-bold leading-[1.0] tracking-tightest text-navy-800 lg:text-6xl">
                  More time<br />for what<br />
                  <span className="gradient-brand-text">matters.</span>
                </h2>
                <div className="mt-4 h-0.5 w-10" style={{ background: 'linear-gradient(90deg,#FF5C1A,#FFCB01)' }} />
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-base leading-relaxed text-navy-500">
                  Get your business organised, keep it under control and create space for the things that matter most in your life.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  {outcomes.map((o) => (
                    <div key={o.title} className="rounded-2xl border border-navy-100 bg-navy-50/50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm">
                      <o.icon className="h-5 w-5 text-brand-orange" />
                      <h3 className="mt-2 font-semibold text-navy-800">{o.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-navy-500">{o.body}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={2} className="relative">
              <div className="relative overflow-hidden rounded-3xl">
                <img
                  src="https://images.pexels.com/photos/5480702/pexels-photo-5480702.jpeg?auto=compress&cs=tinysrgb&w=900&h=700"
                  alt="Business owner relaxing by the ocean"
                  className="h-[520px] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="rounded-2xl bg-white/90 px-5 py-4 backdrop-blur">
                    <p className="font-semibold text-navy-800">You built this business to create a better life.</p>
                    <p className="mt-1 text-sm font-semibold gradient-brand-text">Not to be busy all the time.</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Testimonial ===== */}
      <section className="relative bg-navy-50/40 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="rounded-3xl border border-navy-100 bg-white px-8 py-10 lg:px-12 lg:py-12">
              <div className="grid gap-8 lg:grid-cols-[1fr_auto]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Real Impact for Hospitality Businesses</p>
                  <blockquote className="mt-6 font-display text-2xl font-bold leading-[1.3] text-navy-800 lg:text-3xl">
                    "MinchiHQ gave us clarity and control without changing the way we run our business."
                  </blockquote>
                  <div className="mt-4 h-0.5 w-10" style={{ background: 'linear-gradient(90deg,#FF5C1A,#FFCB01)' }} />
                  <p className="mt-4 font-semibold text-navy-700">Café & Restaurant Owner</p>
                  <p className="text-sm text-navy-400">Ahangama, Sri Lanka</p>
                </div>
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-1 lg:min-w-[200px]">
                  {[
                    { icon: BarChart3, label: 'Clearer Business Insight' },
                    { icon: Clock, label: 'More Time Back' },
                    { icon: FileText, label: 'Better Cost Control' },
                    { icon: ShieldCheck, label: 'Greater Readiness' },
                  ].map((r) => (
                    <div key={r.label} className="flex items-center gap-2 rounded-xl bg-navy-50 px-3 py-2.5">
                      <r.icon className="h-4 w-4 shrink-0 text-brand-orange" />
                      <span className="text-xs font-semibold text-navy-700">{r.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== Trusted by ===== */}
      <section className="relative bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="relative border-y border-navy-100 py-8 overflow-hidden">
            <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
              Trusted by growing hospitality businesses
            </p>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" aria-hidden />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" aria-hidden />
              <div className="marquee w-max items-center gap-14 pr-14">
                {[...clientLogos, ...clientLogos].map((name, i) => (
                  <span key={`${name}-${i}`} className="flex shrink-0 items-center gap-2.5 text-base font-display font-semibold text-navy-300 whitespace-nowrap">
                    <span className="h-2 w-2 rounded-full bg-navy-100" aria-hidden />
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 28-Day onboarding ===== */}
      <section className="relative bg-navy-50/40 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Getting Started</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800 lg:text-5xl">
                  A clear path to{' '}
                  <span className="gradient-brand-text">getting started.</span>
                </h2>
                <div className="mt-4 h-0.5 w-10" style={{ background: 'linear-gradient(90deg,#FF5C1A,#FFCB01)' }} />
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-base leading-relaxed text-navy-500">
                  A structured 28-day onboarding journey, designed around your business — not a disruption to it.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 flex items-center gap-4 rounded-2xl border border-navy-100 bg-white px-6 py-5">
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-navy-200 text-center">
                    <span className="font-display text-xl font-bold text-navy-800">28</span>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-navy-400">Days</span>
                  </div>
                  <div>
                    <p className="font-semibold text-navy-800">The 28-Day Onboarding Roadmap</p>
                    <p className="mt-0.5 text-sm text-navy-500">Structured. Smooth. Tailored to your business.</p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={2}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { phase: 'Days 1–7', title: 'Listen & Map', desc: 'Understand your business, goals and current setup.', icon: Users, color: '#FF5C1A' },
                  { phase: 'Days 8–17', title: 'Set Up & Absorb', desc: 'Get everything ready, connect your information and start absorbing your business data.', icon: Layers, color: '#FF8800' },
                  { phase: 'Days 18–24', title: 'Run & Refine', desc: 'Operate smoothly, check results and fine-tune for your business.', icon: Zap, color: '#FFAA00' },
                  { phase: 'Days 25–28', title: 'Own the Clarity', desc: 'Go forward with organised records, clearer insights and confidence.', icon: Sparkles, color: '#FFCB01' },
                ].map((p) => (
                  <div key={p.phase} className="rounded-2xl border border-navy-100 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-16px_rgba(21,22,42,0.15)]">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: p.color }}>
                      <p.icon className="h-4 w-4 text-white" />
                    </div>
                    <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em]" style={{ color: p.color }}>{p.phase}</p>
                    <h3 className="mt-1 font-semibold text-navy-800">{p.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-navy-500">{p.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Final CTA ===== */}
      <section className="relative overflow-hidden bg-navy-800 py-24 lg:py-32">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full opacity-10 blur-3xl" style={{ background: 'linear-gradient(90deg,#FF5C1A,#FFCB01)' }} aria-hidden />
        <div className="absolute -right-32 top-0 h-72 w-72 rounded-full opacity-10 blur-3xl" style={{ background: 'linear-gradient(90deg,#FFCB01,#FF5C1A)' }} aria-hidden />

        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl" style={{ background: 'linear-gradient(135deg,#FF5C1A,#FFCB01)' }}>
              <CalendarDays className="h-7 w-7 text-white" />
            </div>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="font-display text-4xl font-bold tracking-tightest text-white lg:text-5xl">
              A simpler, more connected<br />way to run your business.
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-4 font-display text-2xl font-bold tracking-tightest gradient-brand-text">
              Business. Refreshed.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-6 text-base leading-relaxed text-navy-200 max-w-xl mx-auto">
              Tell us about your business and we'll show you how MinchiHQ fits the way you work — no disruption, no technical knowledge needed.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.6)]"
                style={{ background: 'linear-gradient(90deg,#FF5C1A,#FFCB01)' }}
              >
                Let's Refresh
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/solutions/overview"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/5"
              >
                Explore Solutions
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
