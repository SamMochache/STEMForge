import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, MailIcon, PhoneIcon, MapPinIcon, ClockIcon, Loader2Icon, SchoolIcon, UsersIcon, UserRoundIcon, HandshakeIcon } from 'lucide-react';
import { programs } from '../data/programs';

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/inquiries/';
type Audience = 'school' | 'parent' | 'learner' | 'organisation';
interface ContactForm {
  audience_type: Audience | '';
  school_name: string; organisation_name: string; contact_name: string; contact_title: string;
  school_type: string; student_population: string; current_stem: string;
  interested_solutions: string[]; why_partner: string; phone: string; email: string;
  preferred_time: string; additional_notes: string; website: string;
}
const INITIAL_FORM: ContactForm = {
  audience_type: '', school_name: '', organisation_name: '', contact_name: '', contact_title: '',
  school_type: '', student_population: '', current_stem: '', interested_solutions: [],
  why_partner: '', phone: '', email: '', preferred_time: '', additional_notes: '', website: ''
};
const SCHOOL_TYPES = ['Public School', 'Private School', 'International School', 'Faith-based School', 'Other'];
const TIME_SLOTS = ['Morning (8am - 12pm)', 'Afternoon (12pm - 4pm)', 'Evening (4pm - 7pm)'];
const inputClasses = 'w-full px-4 py-3 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 border border-neutral-200 dark:border-neutral-800 focus:border-neutral-900 dark:focus:border-neutral-100 focus:outline-none transition-colors rounded-sm';
const audienceOptions = [
  { id: 'school' as const, title: 'A school or learning institution', copy: 'Bring practical STEM, coding, robotics or AI learning to your students.', icon: SchoolIcon },
  { id: 'parent' as const, title: 'A parent or guardian', copy: 'Explore learning opportunities for your child.', icon: UsersIcon },
  { id: 'learner' as const, title: 'A learner', copy: 'Find a programme, workshop or place to start.', icon: UserRoundIcon },
  { id: 'organisation' as const, title: 'An organisation or potential partner', copy: 'Discuss collaboration, community programmes or other ideas.', icon: HandshakeIcon }
];
const audienceLabels: Record<Audience, string> = {
  school: 'School enquiry', parent: 'Parent / guardian enquiry',
  learner: 'Learner enquiry', organisation: 'Organisation / partnership enquiry'
};

export function ContactPage() {
  const [form, setForm] = useState<ContactForm>(INITIAL_FORM);
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const audience = form.audience_type;
  const totalSteps = 4;
  const update = (name: keyof ContactForm, value: string) => setForm(prev => ({ ...prev, [name]: value }));
  const toggleProgram = (slug: string) => setForm(prev => ({
    ...prev, interested_solutions: prev.interested_solutions.includes(slug)
      ? prev.interested_solutions.filter(item => item !== slug) : [...prev.interested_solutions, slug]
  }));
  const canContinue = () => {
    if (step === 0) return Boolean(audience);
    if (step === 1 && audience === 'school') return Boolean(form.school_name.trim() && form.contact_title.trim() && form.school_type);
    if (step === 1 && audience === 'organisation') return Boolean(form.organisation_name.trim());
    if (step === totalSteps - 1) return Boolean(form.contact_name.trim() && form.email.trim() && form.phone.trim());
    return true;
  };
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true); setError(null);
    try {
      const response = await fetch(API_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form)
      });
      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        const detail = payload ? Object.values(payload).flat().join(' ') : '';
        throw new Error(detail || 'Submission failed. Please check your details and try again.');
      }
      setSuccess(true); setForm(INITIAL_FORM);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again or contact us directly.');
    } finally { setLoading(false); }
  };
  if (success) return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 pt-28 pb-20">
      <div className="max-w-xl mx-auto px-5 text-center">
        <div className="w-16 h-16 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center mx-auto mb-6"><CheckIcon size={30} className="text-green-600 dark:text-green-400" /></div>
        <p className="text-xs tracking-[.2em] uppercase text-neutral-400 mb-3">Message received</p>
        <h1 className="text-3xl font-light text-neutral-900 dark:text-neutral-50 mb-4">Thanks for reaching out.</h1>
        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8">Your enquiry is with the STEMForge team. We’ll review it and get back to you within 48 hours.</p>
        <Link to="/" className="inline-flex items-center gap-2 border-b border-current pb-1 text-neutral-900 dark:text-neutral-50">Return to home <ArrowRightIcon size={16} /></Link>
      </div>
    </div>
  );
  const field = (name: keyof ContactForm, label: string, placeholder: string, type = 'text', required = false) => (
    <label className="block">
      <span className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">{label}{required && <span className="text-red-500"> *</span>}</span>
      <input name={name} type={type} required={required} value={form[name] as string} onChange={e => update(name, e.target.value)} placeholder={placeholder} className={inputClasses} />
    </label>
  );
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 pt-28 sm:pt-32 pb-16">
      <style>{`@keyframes contactStepIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } } @media (prefers-reduced-motion: reduce) { .contact-step-motion { animation: none !important; } }`}</style>
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 sm:mb-14">
          <p className="text-xs tracking-[.2em] uppercase text-neutral-400 dark:text-neutral-500 mb-4">Let’s talk STEM</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-neutral-900 dark:text-neutral-50 leading-tight mb-5">Tell us what you’re exploring.</h1>
          <p className="text-neutral-600 dark:text-neutral-400 text-base sm:text-lg font-light leading-relaxed">A few quick steps will help us understand what you need. Whether you’re a school, a parent, a learner or a potential partner, this is a good place to start.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-14">
          <section className="lg:col-span-2">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-widest text-neutral-500">Your enquiry</span>
              <span className="text-xs text-neutral-500">Step {step + 1} of {totalSteps}</span>
            </div>
            <div className="h-1 bg-neutral-100 dark:bg-neutral-800 mb-8 overflow-hidden"><div className="h-full bg-neutral-900 dark:bg-neutral-100 transition-all duration-500" style={{ width: `${((step + 1) / totalSteps) * 100}%` }} /></div>
            {error && <div role="alert" className="mb-5 p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-sm">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div key={step} aria-live="polite" className="min-h-[360px] contact-step-motion" style={{ animation: 'contactStepIn 280ms ease-out' }}>
                {step === 0 && <fieldset>
                  <legend className="text-2xl sm:text-3xl font-light text-neutral-900 dark:text-neutral-50 mb-2">First, who are you reaching out as?</legend>
                  <p className="text-sm text-neutral-500 mb-7">We’ll tailor the next few questions to you.</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {audienceOptions.map(option => {
                      const Icon = option.icon; const selected = audience === option.id;
                      return <button type="button" key={option.id} onClick={() => { setForm(prev => ({ ...prev, audience_type: option.id })); setError(null); }}
                        aria-pressed={selected} className={`text-left p-5 border transition-all duration-200 hover:-translate-y-0.5 ${selected ? 'border-neutral-900 bg-neutral-50 dark:border-neutral-100 dark:bg-neutral-900' : 'border-neutral-200 dark:border-neutral-800'}`}>
                        <div className="flex items-center justify-between mb-5"><Icon size={22} className="text-neutral-600 dark:text-neutral-300" />{selected && <CheckIcon size={18} />}</div>
                        <span className="block text-base text-neutral-900 dark:text-neutral-100 mb-2">{option.title}</span>
                        <span className="block text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">{option.copy}</span>
                      </button>;
                    })}
                  </div>
                </fieldset>}
                {step === 1 && audience === 'school' && <fieldset className="space-y-5">
                  <legend className="text-2xl sm:text-3xl font-light text-neutral-900 dark:text-neutral-50 mb-2">Tell us about your school.</legend>
                  <p className="text-sm text-neutral-500 mb-6">Just the basics — we can explore the details together.</p>
                  {field('school_name', 'School or institution name', 'e.g. Greenfield Academy', 'text', true)}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <label className="block"><span className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">Type of institution *</span><select required name="school_type" value={form.school_type} onChange={e => update('school_type', e.target.value)} className={inputClasses}><option value="">Choose one</option>{SCHOOL_TYPES.map(type => <option key={type}>{type}</option>)}</select></label>
                    {field('student_population', 'Approximate learner population', 'e.g. 450 learners')}
                  </div>
                  {field('contact_title', 'Your role at the school', 'e.g. Principal, teacher, programme lead', 'text', true)}
                </fieldset>}
                {step === 1 && audience === 'organisation' && <fieldset className="space-y-5">
                  <legend className="text-2xl sm:text-3xl font-light text-neutral-900 dark:text-neutral-50 mb-2">Who are you representing?</legend>
                  <p className="text-sm text-neutral-500 mb-6">Share a little context about your organisation.</p>
                  {field('organisation_name', 'Organisation name', 'Your organisation or initiative', 'text', true)}
                  {field('contact_title', 'Your role (optional)', 'e.g. Programme manager')}
                </fieldset>}
                {step === 1 && (audience === 'parent' || audience === 'learner') && <fieldset className="space-y-5">
                  <legend className="text-2xl sm:text-3xl font-light text-neutral-900 dark:text-neutral-50 mb-2">{audience === 'parent' ? 'Let’s talk about your child.' : 'What would you like to learn?'}</legend>
                  <p className="text-sm text-neutral-500 mb-6">{audience === 'parent' ? 'A little context helps us suggest a suitable starting point.' : 'No need to have it all figured out — tell us what interests you.'}</p>
                  {field('student_population', audience === 'parent' ? 'Child’s age or school year' : 'Your age or school year', 'e.g. 14 years / Grade 9')}
                  <label className="block"><span className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">Anything you’d like us to know? (optional)</span><textarea rows={3} value={form.additional_notes} onChange={e => update('additional_notes', e.target.value)} className={inputClasses} placeholder="Interests, experience or questions..." /></label>
                </fieldset>}
                {step === 2 && <fieldset>
                  <legend className="text-2xl sm:text-3xl font-light text-neutral-900 dark:text-neutral-50 mb-2">{audience === 'school' ? 'What would you like to explore?' : audience === 'parent' ? 'What interests your child?' : audience === 'learner' ? 'Which areas interest you?' : 'What kind of collaboration do you have in mind?'}</legend>
                  <p className="text-sm text-neutral-500 mb-6">Choose any that catch your interest. You can also tell us more below.</p>
                  <div className="grid sm:grid-cols-2 gap-3 mb-6">{programs.map(program => {
                    const selected = form.interested_solutions.includes(program.slug);
                    return <label key={program.id} className={`flex gap-3 p-4 border cursor-pointer transition-colors ${selected ? 'border-neutral-900 bg-neutral-50 dark:border-neutral-100 dark:bg-neutral-900' : 'border-neutral-200 dark:border-neutral-800'}`}><input type="checkbox" checked={selected} onChange={() => toggleProgram(program.slug)} className="mt-1" /><span><span className="block text-sm text-neutral-900 dark:text-neutral-100">{program.title}</span><span className="block text-xs text-neutral-500 mt-1">{program.age_range}</span></span></label>;
                  })}</div>
                  <label className="block"><span className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">A little more about what you have in mind (optional)</span><textarea rows={3} value={form.why_partner} onChange={e => update('why_partner', e.target.value)} className={inputClasses} placeholder="Share a goal, question or idea..." /></label>
                  {audience === 'school' && <label className="block mt-5"><span className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">What STEM or ICT activities do you currently offer? (optional)</span><textarea rows={2} value={form.current_stem} onChange={e => update('current_stem', e.target.value)} className={inputClasses} placeholder="A short description is perfect." /></label>}
                </fieldset>}
                {step === totalSteps - 1 && <fieldset className="space-y-5">
                  <legend className="text-2xl sm:text-3xl font-light text-neutral-900 dark:text-neutral-50 mb-2">How can we reach you?</legend>
                  <p className="text-sm text-neutral-500 mb-6">Leave your details and our team will be in touch within 48 hours.</p>
                  {field('contact_name', 'Your name', 'First and last name', 'text', true)}
                  <div className="grid sm:grid-cols-2 gap-4">{field('email', 'Email address', 'you@example.com', 'email', true)}{field('phone', 'Phone / WhatsApp', '+254 7XX XXX XXX', 'tel', true)}</div>
                  <label className="block"><span className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">Best time to reach you (optional)</span><select value={form.preferred_time} onChange={e => update('preferred_time', e.target.value)} className={inputClasses}><option value="">Any time works</option>{TIME_SLOTS.map(slot => <option key={slot}>{slot}</option>)}</select></label>
                  {audience !== 'school' && <label className="block"><span className="block text-sm text-neutral-700 dark:text-neutral-300 mb-2">Anything else? (optional)</span><textarea rows={3} value={form.additional_notes} onChange={e => update('additional_notes', e.target.value)} className={inputClasses} placeholder="Add a question or detail..." /></label>}
                  <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" value={form.website} onChange={e => update('website', e.target.value)} autoComplete="off" tabIndex={-1} /></div>
                </fieldset>}
              </div>
              <div className="flex items-center justify-between border-t border-neutral-200 dark:border-neutral-800 pt-6 mt-8">
                <button type="button" onClick={() => { setStep(s => Math.max(0, s - 1)); setError(null); }} disabled={step === 0 || loading} className="inline-flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300 disabled:opacity-30"><ArrowLeftIcon size={16} /> Back</button>
                {step < totalSteps - 1 ? <button type="button" onClick={() => { if (canContinue()) { setStep(s => s + 1); setError(null); } }} disabled={!canContinue()} className="px-6 py-3 bg-neutral-900 dark:bg-neutral-50 text-white dark:text-neutral-900 text-sm inline-flex items-center gap-3 disabled:opacity-40">Continue <ArrowRightIcon size={16} /></button> :
                  <button type="submit" disabled={loading || !canContinue()} className="px-6 py-3 bg-neutral-900 dark:bg-neutral-50 text-white dark:text-neutral-900 text-sm inline-flex items-center gap-3 disabled:opacity-50">{loading ? <><Loader2Icon size={16} className="animate-spin" /> Sending…</> : <>Send enquiry <ArrowRightIcon size={16} /></>}</button>}
              </div>
              <p className="text-xs text-neutral-400 mt-4">No pressure and no obligation — just a conversation about what’s possible.</p>
            </form>
          </section>
          <aside className="space-y-6">
            <div className="bg-neutral-50 dark:bg-neutral-900 p-6">
              <h2 className="text-xs tracking-widest uppercase text-neutral-400 dark:text-neutral-500 mb-5">A simple next step</h2>
              <div className="space-y-5">{[{n:'01',t:'We listen',d:'We read your enquiry and understand what you’re looking for.'},{n:'02',t:'We get in touch',d:'A real person from our team responds within 48 hours.'},{n:'03',t:'We explore together',d:'If it makes sense, we’ll arrange a conversation and suggest a way forward.'}].map(item => <div key={item.n} className="flex gap-4"><span className="text-xs text-neutral-400 pt-1">{item.n}</span><div><p className="text-sm text-neutral-900 dark:text-neutral-100 mb-1">{item.t}</p><p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">{item.d}</p></div></div>)}</div>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-900 p-6">
              <h2 className="text-xs tracking-widest uppercase text-neutral-400 dark:text-neutral-500 mb-5">Prefer a direct conversation?</h2>
              <div className="space-y-4">
                <a href="tel:+254740532120" className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"><PhoneIcon size={16} /> +254 740 532 120</a>
                <a href="mailto:info@stemforge.co.ke" className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 break-all"><MailIcon size={16} /> info@stemforge.co.ke</a>
                <a href="mailto:admissions@stemforge.co.ke" className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 break-all"><MailIcon size={16} /> admissions@stemforge.co.ke</a>
                <a href="mailto:partnerships@stemforge.co.ke" className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 break-all"><MailIcon size={16} /> partnerships@stemforge.co.ke</a>
                <a href="mailto:support@stemforge.co.ke" className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 break-all"><MailIcon size={16} /> support@stemforge.co.ke</a>
                <a href="mailto:hello@stemforge.co.ke" className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 break-all"><MailIcon size={16} /> hello@stemforge.co.ke</a>
                <p className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400"><MapPinIcon size={16} /> Westlands, Nairobi, Kenya</p>
                <p className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400"><ClockIcon size={16} /> Response within 48 hours</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
