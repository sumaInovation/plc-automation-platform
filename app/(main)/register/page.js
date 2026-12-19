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
    intro: 'Fill in the details below and click send to register via WhatsApp.',
    nameLabel: 'Student Name',
    namePlaceholder: 'e.g. Kasun Perera',
    gradeLabel: 'Grade',
    gradePlaceholder: 'e.g. Grade 6',
    dayLabel: 'Preferred Day of the Week',
    dayPlaceholder: '-- Select a day --',
    submitBtn: 'Register via WhatsApp',
  },
  si: {
    heading: 'Kids Robotics Course I - ලියාපදිංචිය',
    intro: 'පහත විස්තර පුරවා WhatsApp හරහා යොමු කරන්න.',
    nameLabel: 'දරුවාගේ නම (Student Name)',
    namePlaceholder: 'උදා: කසුන් පෙරේරා',
    gradeLabel: 'ශ්‍රේණිය (Grade)',
    gradePlaceholder: 'උදා: 6 ශ්‍රේණිය',
    dayLabel: 'සහභාගී වීමට කැමති දවස (Preferred Day)',
    dayPlaceholder: '-- දවසක් තෝරන්න --',
    submitBtn: 'WhatsApp හරහා යවන්න',
  },
};

function RegisterFormContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const lang = searchParams?.get('lang') === 'si' ? 'si' : 'en';
  const c = CONTENT[lang];

  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');
  const [day, setDay] = useState('');

  // ඔයාගේ සයිට් එකේ තිබුණ WhatsApp number එක
  const whatsappNumber = '94787556865';

  const handleLangChange = (newLang) => {
    router.push(`/register?lang=${newLang}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const text =
      `*Kids Robotics Course I - Registration*%0A%0A` +
      `*Student Name:* ${encodeURIComponent(name)}%0A` +
      `*Grade:* ${encodeURIComponent(grade)}%0A` +
      `*Preferred Day:* ${encodeURIComponent(day)}`;

    window.open(`https://wa.me{whatsappNumber}?text=${text}`, '_blank');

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

      <h1 className="text-xl font-semibold text-slate-900 mb-2">{c.heading}</h1>
      <p className="text-sm text-slate-600 mb-6">{c.intro}</p>

      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            {c.nameLabel}
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={c.namePlaceholder}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2C6E9E] focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            {c.gradeLabel}
          </label>
          <input
            type="text"
            required
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            placeholder={c.gradePlaceholder}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2C6E9E] focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            {c.dayLabel}
          </label>
          <select
            required
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2C6E9E] focus:border-transparent"
          >
            <option value="" disabled>
              {c.dayPlaceholder}
            </option>
            {DAYS.map((d) => (
              <option key={d.value} value={d.value}>
                {lang === 'si' ? d.si : d.en}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold py-2.5 px-4 rounded-lg text-sm transition-colors cursor-pointer mt-2"
        >
          {c.submitBtn} ➤
        </button>
      </form>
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
