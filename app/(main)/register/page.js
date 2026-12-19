'use client';

import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Noto_Sans_Sinhala } from 'next/font/google';

const sinhalaFont = Noto_Sans_Sinhala({ subsets: ['sinhala'], weight: ['400', '500', '600'] });

const DAYS = [
  { value: 'Monday', en: 'Monday', si: 'සඳුදා (Monday)' },
  { value: 'Tuesday', en: 'Tuesday', si: 'අඟහරුවාදා (Tuesday)' },
  { value: 'Wednesday', en: 'Wednesday', si: 'බදාදා (Wednesday)' },
  { value: 'Thursday', en: 'Thursday', si: 'බ්‍රහස්පතින්දා (Thursday)' },
  { value: 'Friday', en: 'Friday', si: 'සිකුරාදා (Friday)' },
  { value: 'Saturday', en: 'Saturday', si: 'සෙනසුරාදා (Saturday)' },
  { value: 'Sunday', en: 'Sunday', si: 'ඉරිදා (Sunday)' },
];

const CONTENT = {
  en: {
    heading: 'Kids Robotics Course I - Registration',
    intro: 'Fill in the details below to register for the upcoming batch.',
    nameLabel: 'Student Name',
    namePlaceholder: 'e.g. Kasun Perera',
    gradeLabel: 'Grade',
    gradePlaceholder: 'e.g. Grade 6',
    whatsappLabel: 'WhatsApp Number',
    whatsappPlaceholder: 'e.g. 077 123 4567',
    dayLabel: 'Preferred Day of the Week',
    dayPlaceholder: '-- Select a day --',
    submitBtn: 'Register Now',
    submittingBtn: 'Submitting...',
    successTitle: 'Registration Successful!',
    successMsg: 'Thank you! We have received your details and will contact you via WhatsApp soon.',
    registerAnother: 'Register another student',
  },
  si: {
    heading: 'Kids Robotics Course I - ලියාපදිංචිය',
    intro: 'පාඨමාලාවට ලියාපදිංචි වීමට පහත විස්තර පුරවන්න.',
    nameLabel: 'දරුවාගේ නම (Student Name)',
    namePlaceholder: 'උදා: කසුන් පෙරේරා',
    gradeLabel: 'ශ්‍රේණිය (Grade)',
    gradePlaceholder: 'උදා: 6 ශ්‍රේණිය',
    whatsappLabel: 'WhatsApp අංකය (WhatsApp Number)',
    whatsappPlaceholder: 'උදා: 077 123 4567',
    dayLabel: 'සහභාගී වීමට කැමති දවස (Preferred Day)',
    dayPlaceholder: '-- දවසක් තෝරන්න --',
    submitBtn: 'ලියාපදිංචි වන්න (Register)',
    submittingBtn: 'යොමු වෙමින් පවතී...',
    successTitle: 'ලියාපදිංචිය සාර්ථකයි!',
    successMsg: 'ස්තූතියි! ඔබගේ විස්තර අප වෙත ලැබුණා. අපි ඉක්මනින් WhatsApp හරහා ඔබව සම්බන්ධ කරගන්නෙමු.',
    registerAnother: 'තවත් සිසුවෙකු ලියාපදිංචි කරන්න',
  },
};

function RegisterFormContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const lang = searchParams?.get('lang') === 'si' ? 'si' : 'en';
  const c = CONTENT[lang];

  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [preferredDay, setPreferredDay] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleLangChange = (newLang) => {
    router.push(`/register?lang=${newLang}`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, grade, whatsappNumber, preferredDay, website }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Something went wrong');
      }

      setSubmitted(true);
      setName('');
      setGrade('');
      setWhatsappNumber('');
      setPreferredDay('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const activeClass = 'font-semibold text-[#2C6E9E] underline cursor-pointer';
  const idleClass = 'text-slate-500 hover:text-[#2C6E9E] cursor-pointer';

  return (
    <main className={`max-w-md mx-auto p-4 pt-10 pb-16 ${lang === 'si' ? sinhalaFont.className : ''}`}>
      {/* Language Switcher */}
      <div className="flex justify-end gap-3 text-sm mb-4">
        <button type="button" onClick={() => handleLangChange('en')} className={lang === 'en' ? activeClass : idleClass}>
          English
        </button>
        <button type="button" onClick={() => handleLangChange('si')} className={lang === 'si' ? activeClass : idleClass}>
          සිංහල
        </button>
      </div>

      {submitted ? (
        <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center space-y-3">
          <div className="text-3xl">✅</div>
          <h2 className="text-lg font-semibold text-green-800">{c.successTitle}</h2>
          <p className="text-sm text-green-700">{c.successMsg}</p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-2 inline-block text-sm font-medium text-[#2C6E9E] underline cursor-pointer"
          >
            {c.registerAnother}
          </button>
        </div>
      ) : (
        <>
          <h1 className="text-xl font-semibold text-slate-900 mb-2">{c.heading}</h1>
          <p className="text-sm text-slate-600 mb-6">{c.intro}</p>

          <form onSubmit={handleSubmit} className="space-y-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            {error && <p className="text-sm text-red-600 bg-red-50 p-2.5 rounded-lg">{error}</p>}

            {/* Hidden honeypot field */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
            />

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{c.nameLabel}</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={c.namePlaceholder}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2C6E9E]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{c.gradeLabel}</label>
              <input
                type="text"
                required
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                placeholder={c.gradePlaceholder}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2C6E9E]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{c.whatsappLabel}</label>
              <input
                type="tel"
                required
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder={c.whatsappPlaceholder}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2C6E9E]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{c.dayLabel}</label>
              <select
                required
                value={preferredDay}
                onChange={(e) => setPreferredDay(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2C6E9E]"
              >
                <option value="" disabled>{c.dayPlaceholder}</option>
                {DAYS.map((d) => (
                  <option key={d.value} value={d.value}>
                    {lang === 'si' ? d.si : d.en}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#2C6E9E] hover:bg-[#235880] disabled:opacity-60 text-white font-semibold py-2.5 px-4 rounded-lg text-sm transition-colors cursor-pointer mt-2"
            >
              {loading ? c.submittingBtn : c.submitBtn}
            </button>
          </form>
        </>
      )}
    </main>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="max-w-md mx-auto p-4 pt-10 text-sm text-slate-500">Loading...</div>}>
      <RegisterFormContent />
    </Suspense>
  );
}
