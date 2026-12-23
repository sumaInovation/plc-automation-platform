'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import NotifySubscribeForm from '@/components/courses/NotifySubscribeForm';

// Course එක අනුව පාට සහ Sinhala විස්තරය. අලුත් course එකක් දැම්මොත්
// මෙතන නැත්නම් default පාටින්, admin එකේ විස්තරයෙන් පේනවා.
const STYLE = {
  'kids-robotics-course-i': {
    bar: '#2C6E9E', accent: '#D98E0B', soft: '#E7F0F7',
    desc: 'වයස අවුරුදු 11ට වැඩි දරුවන් සඳහා Online Robotics පාඨමාලාවකි. Complete Arduino Kit එක නොමිලේ ලබා දෙනු ලැබේ.',
  },
  'advance-plc-programming-course-s7-1200-with-tia-portal': {
    bar: '#232F3E', accent: '#E47911', soft: '#FFF3E0',
    desc: 'Siemens SIMATIC S7-1200 PLC සහ TIA Portal සමඟ VFD, Servo, Stepper සහ HMI ආවරණය කරන ප්‍රායෝගික Industrial Automation පාඨමාලාවකි.',
  },
  'plc-programming-course-advanced': {
    bar: '#0B3D2E', accent: '#E85D00', soft: '#FFF1E6',
    desc: 'PLC පිළිබඳ පූර්ව දැනුමක් නොමැති සිසුන් සඳහා Siemens S7-200 සහ Xinje PLC සමඟ මුල සිටම ආරම්භ කරන පාඨමාලාවකි.',
  },
};
const DEFAULT_STYLE = { bar: '#334155', accent: '#0F766E', soft: '#ECFDF5', desc: '' };

const TYPE_LABEL = { all: 'සියල්ල', online: 'Online', physical: 'Physical' };
const LEVEL_LABEL = { all: 'සියලු මට්ටම්', beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };

function durationText(d) {
  if (!d) return null;
  if (typeof d === 'number') return 'සති ' + d;
  return String(d).replace(/weeks?/i, 'සති').replace(/(\d+)\s*සති/, 'සති $1');
}

export default function CoursesClient({ initialCourses }) {
  const [courses] = useState(initialCourses || []);
  const [typeFilter, setTypeFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filteredCourses = courses.filter((c) => {
    const matchesType = typeFilter === 'all' || c.type === typeFilter;
    const matchesLevel = levelFilter === 'all' || c.level === levelFilter;
    const matchesSearch = !search || c.title.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesLevel && matchesSearch;
  });

  const pill = (active) =>
    'rounded-full px-4 py-2 text-sm font-bold transition active:scale-[.97] ' +
    (active ? 'bg-[#0B3D2E] text-white' : 'border border-[#DCE5DF] bg-white text-[#334155]');

  return (
    <div className="min-h-screen bg-[#F4F7F5]" style={{ fontFamily: "'Noto Sans Sinhala',system-ui,sans-serif" }}>
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="relative mb-6 overflow-hidden rounded-3xl">
          <Image src="/courses-banner-desktop.png" alt="PLC & Robotics Courses" width={1600} height={500} className="hidden h-auto w-full sm:block" priority />
          <Image src="/courses-banner-mobile.png" alt="PLC & Robotics Courses" width={800} height={600} className="block h-auto w-full sm:hidden" priority />
        </div>

        <h1 className="text-left text-[clamp(1.7rem,5vw,2.5rem)] font-black leading-tight text-[#14231C]">
          PLC සහ Robotics පාඨමාලා
        </h1>
        <p className="mt-2 max-w-2xl leading-relaxed text-[#5B6B62]">
          දරුවන් සඳහා Robotics පාඨමාලාවේ සිට, PLC පිළිබඳ පූර්ව දැනුමක් නොමැති සිසුන් සඳහා වන Basic PLC පාඨමාලාව සහ S7-1200 TIA Portal Advance පාඨමාලාව දක්වා පාඨමාලා මෙහි දැක්වේ.
        </p>

        <div className="mt-6 space-y-3">
          <input
            type="text"
            placeholder="පාඨමාලාවක් සොයන්න..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl border border-[#DCE5DF] bg-white px-4 py-3 text-sm outline-none focus:border-[#FF6A00] sm:w-80"
          />
          <div className="flex flex-wrap items-center gap-2">
            {['all', 'online', 'physical'].map((f) => (
              <button key={f} onClick={() => setTypeFilter(f)} className={pill(typeFilter === f)}>{TYPE_LABEL[f]}</button>
            ))}
            <div className="mx-1 hidden h-6 w-px bg-[#DCE5DF] sm:block" />
            {['all', 'beginner', 'intermediate', 'advanced'].map((l) => (
              <button key={l} onClick={() => setLevelFilter(l)} className={pill(levelFilter === l)}>{LEVEL_LABEL[l]}</button>
            ))}
          </div>
        </div>

        <p className="mb-4 mt-5 text-sm font-semibold text-[#5B6B62]">පාඨමාලා {filteredCourses.length}ක් ඇත</p>

        {filteredCourses.length === 0 ? (
          <p className="rounded-2xl border border-[#DCE5DF] bg-white p-6 text-[#5B6B62]">තෝරාගත් වර්ගයට අදාළ පාඨමාලාවක් නොමැත.</p>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => {
              const st = STYLE[course.slug] || DEFAULT_STYLE;
              const desc = st.desc || course.targetAudience || '';
              return (
                <article key={course._id} className="flex flex-col overflow-hidden rounded-3xl border border-[#DCE5DF] bg-white">
                  <div className="h-2" style={{ background: st.bar }} />
                  {course.image ? (
                    <img src={course.image} alt={course.title} className="aspect-[16/9] w-full object-cover" />
                  ) : (
                    <div className="flex aspect-[16/9] w-full items-center justify-center px-6 text-center text-lg font-black text-white" style={{ background: st.bar }}>
                      {course.title}
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap gap-1.5 text-[12px] font-bold">
                      <span className="rounded-full px-2.5 py-1" style={{ background: st.soft, color: st.accent }}>
                        {course.type === 'online' ? 'Online' : 'Physical'}
                      </span>
                      {course.level && (
                        <span className="rounded-full bg-[#F1F5F3] px-2.5 py-1 capitalize text-[#5B6B62]">{course.level}</span>
                      )}
                      {durationText(course.duration) && (
                        <span className="rounded-full bg-[#F1F5F3] px-2.5 py-1 text-[#5B6B62]">{durationText(course.duration)}</span>
                      )}
                    </div>
                    <h2 className="mt-3 text-left text-lg font-extrabold leading-snug text-[#14231C]">{course.title}</h2>
                    {desc && <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#5B6B62]">{desc}</p>}
                    <p className="mt-4 text-sm font-semibold text-[#5B6B62]">පාඨමාලා ගාස්තුව</p>
                    <p className="text-2xl font-black leading-tight" style={{ color: st.accent }}>
                      Rs. {Number(course.price || 0).toLocaleString()}
                    </p>
                    <Link
                      href={'/courses/' + course.slug}
                      className="mt-4 flex min-h-[50px] items-center justify-center rounded-2xl px-5 py-3 font-extrabold text-white transition active:scale-[.98]"
                      style={{ background: st.bar }}
                    >
                      විස්තර බලන්න
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-10 max-w-md">
          <NotifySubscribeForm />
        </div>
      </div>
    </div>
  );
}
