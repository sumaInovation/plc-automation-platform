import connectDB from '@/lib/db';
import Course from '@/models/Course';
import Batch from '@/models/Batch';
import EnrollButton from '@/components/courses/EnrollButton';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Kids Robotics Course I | Suma Automation',
  description: 'වයස 11ට වැඩි සිසුන් සඳහා සති 16ක Robotics සහ AI පාඨමාලාව. Complete Arduino Kit එක නොමිලේ.',
};

const PATHS = {
  gift: ['M12 8v13','M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7','M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5'],
  users: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2','M22 21v-2a4 4 0 0 0-3-3.87','M16 3.13a4 4 0 0 1 0 7.75'],
  calendar: ['M8 2v4','M16 2v4','M3 10h18','M8 14h.01','M12 14h.01','M16 14h.01','M8 18h.01','M12 18h.01','M16 18h.01'],
  clock: ['M12 6v6l4.5 2.5'],
  sparkles: ['M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z'],
  book: ['M12 7v14','M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z'],
  monitor: ['M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8','M10 19v-3.96','M7 19h5'],
  award: ['m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526'],
  circuit: ['M11 9h4a2 2 0 0 0 2-2V3','M7 21v-4a2 2 0 0 1 2-2h4'],
  cpu: ['M15 2v2','M15 20v2','M2 15h2','M2 9h2','M20 15h2','M20 9h2','M9 2v2','M9 20v2'],
  gauge: ['m12 14 4-4','M3.34 19a10 10 0 1 1 17.32 0'],
  brain: ['M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z','M12 13h4','M12 8h8'],
  flask: ['M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2','M6.453 15h11.094','M8.5 2h7'],
  bulb: ['M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5','M9 18h6','M10 22h4'],
  cog: ['M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z','M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z'],
  cable: ['M19 15V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V9','M3 5h4V3'],
  plug: ['m18 3-4 4h6l-4 4','M7.5 13.5 10 11'],
  zap: ['M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z'],
  house: ['M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8','M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'],
  check: ['M20 6 9 17l-5-5'],
  chevron: ['m6 9 6 6 6-6'],
  grad: ['M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z','M22 10v6','M6 12.5V16a6 3 0 0 0 12 0v-3.5'],
  wifi: ['M12 20h.01','M2 8.82a15 15 0 0 1 20 0','M5 12.859a10 10 0 0 1 14 0','M8.5 16.429a5 5 0 0 1 7 0'],
  message: ['M7.9 20A9 9 0 1 0 4 16.1L2 22Z'],
};
function Icon({ name, size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {(PATHS[name] || []).map((d) => <path key={d} d={d} />)}
      {name === 'users' && <circle cx="9" cy="7" r="4" />}
      {name === 'calendar' && <rect width="18" height="18" x="3" y="4" rx="2" />}
      {name === 'clock' && <circle cx="12" cy="12" r="10" />}
      {name === 'award' && <circle cx="12" cy="8" r="6" />}
      {name === 'circuit' && <><rect width="18" height="18" x="3" y="3" rx="2" /><circle cx="9" cy="9" r="2" /><circle cx="15" cy="15" r="2" /></>}
      {name === 'cpu' && <><rect width="16" height="16" x="4" y="4" rx="2" /><rect width="6" height="6" x="9" y="9" rx="1" /></>}
      {name === 'gift' && <rect x="3" y="8" width="18" height="4" rx="1" />}
      {name === 'monitor' && <rect width="6" height="10" x="16" y="12" rx="2" />}
    </svg>
  );
}

function RobotArt() {
  return (
    <svg viewBox="0 0 420 340" role="img" aria-label="Robot සහ Arduino Circuit නිර්මාණයක්" className="h-auto w-full">
      <defs>
        <linearGradient id="kr-board" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#2C6E9E" /><stop offset="100%" stopColor="#1B4A6B" /></linearGradient>
        <linearGradient id="kr-head" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="100%" stopColor="#DCE8F1" /></linearGradient>
      </defs>
      <g stroke="#2C6E9E" strokeWidth="2.5" fill="none" opacity="0.75">
        <path d="M20 60 H110 V120" /><path d="M400 50 H320 V110" /><path d="M16 280 H96 V226" />
        <path d="M404 292 H326 V232" /><path d="M60 168 H118" /><path d="M362 168 H304" />
      </g>
      <g fill="#F5A623">
        <circle cx="20" cy="60" r="6" /><circle cx="400" cy="50" r="6" /><circle cx="16" cy="280" r="6" />
        <circle cx="404" cy="292" r="6" /><circle cx="60" cy="168" r="5" /><circle cx="362" cy="168" r="5" />
      </g>
      <line x1="210" y1="52" x2="210" y2="22" stroke="#F5A623" strokeWidth="6" strokeLinecap="round" />
      <circle cx="210" cy="16" r="10" fill="#F5A623" />
      <rect x="104" y="112" width="22" height="52" rx="10" fill="#F5A623" />
      <rect x="294" y="112" width="22" height="52" rx="10" fill="#F5A623" />
      <rect x="124" y="52" width="172" height="128" rx="34" fill="url(#kr-head)" />
      <rect x="144" y="76" width="132" height="80" rx="24" fill="#131B22" />
      <circle cx="182" cy="108" r="13" fill="#F5A623" /><circle cx="238" cy="108" r="13" fill="#F5A623" />
      <circle cx="186" cy="103" r="4" fill="#131B22" /><circle cx="242" cy="103" r="4" fill="#131B22" />
      <path d="M188 136 Q210 150 232 136" stroke="#F5A623" strokeWidth="5" fill="none" strokeLinecap="round" />
      <rect x="196" y="180" width="28" height="18" fill="#8FA9BC" />
      <rect x="128" y="198" width="164" height="112" rx="18" fill="url(#kr-board)" />
      <rect x="176" y="226" width="68" height="46" rx="8" fill="#131B22" />
      <text x="210" y="255" textAnchor="middle" fontSize="17" fontWeight="800" fill="#F5A623">AI</text>
      <g stroke="#BFD7E8" strokeWidth="3">
        <path d="M176 238 H150" /><path d="M176 258 H150" /><path d="M244 238 H270" />
        <path d="M244 258 H270" /><path d="M196 272 V290" /><path d="M224 272 V290" />
      </g>
      <g fill="#F5A623">
        <circle cx="146" cy="238" r="5" /><circle cx="146" cy="258" r="5" /><circle cx="274" cy="238" r="5" />
        <circle cx="274" cy="258" r="5" /><circle cx="196" cy="294" r="5" /><circle cx="224" cy="294" r="5" />
      </g>
      <path d="M128 224 Q92 240 86 276" stroke="#DCE8F1" strokeWidth="17" fill="none" strokeLinecap="round" />
      <path d="M292 224 Q328 206 338 172" stroke="#DCE8F1" strokeWidth="17" fill="none" strokeLinecap="round" />
      <circle cx="86" cy="282" r="13" fill="#F5A623" /><circle cx="340" cy="164" r="13" fill="#F5A623" />
    </svg>
  );
}

const SYLLABUS = [
  ['WEEK 01','What is a Robot? Fun with Scratch','Scratch drag-and-drop coding, robots around us, Sri Lankan robots, draw your dream robot.','Dancing animation in Scratch'],
  ['WEEK 02','Robot Bodies & First Circuit','Chassis types, breadboard, LED, resistor, button, buzzer, TinkerCAD.','LED police light + doorbell'],
  ['WEEK 03','Arduino - The Brain of a Robot','Arduino UNO, digital/analog pins, blinking LED, loops.','Traffic light + disco light'],
  ['WEEK 04','Displays, Buttons & Sound','Push button, seven segment display, buzzer tones.','Mini cricket scoreboard'],
  ['WEEK 05','First Moving Robot Car!','DC motors, L298N motor driver, build 2-wheel chassis, forward/backward/left/right.','Build robot car'],
  ['WEEK 06','Robot Car Control & Race Day','Functions, turning accurately, troubleshooting, decorate robot.','Class race'],
  ['WEEK 07','Sensors - Robot Eyes','Ultrasonic sensor, LDR light sensor, Serial Monitor, industrial sensors.','Distance meter + automatic street light'],
  ['WEEK 08','Decision Making - IF / ELSE','If obstacle then turn, servo motor.','Smart dustbin + distance alarm'],
  ['WEEK 09','Sounds, Colors & Servo Fun','PWM, RGB LED, NeoPixel strip.','RGB mood lamp + Vesak lantern lights'],
  ['WEEK 10','Pneumatics & Elevator','Air power in factories, syringe pneumatics, tea factory pick and place.','Pick and place arm + mini elevator'],
  ['WEEK 11','Phone Controlled Robot','Bluetooth, HC-05 module, phone app control.','Bluetooth robot race, parents vs kids'],
  ['WEEK 12','Smart Robots','Obstacle avoiding robot, line following robot, IR sensor, maze.','Maze + line follower race'],
  ['WEEK 13','Simple AI','Google Teachable Machine, train computer to recognize images, elephant detection idea.','AI fruit classifier'],
  ['WEEK 14','Smart Home Project','Automatic light, smart fan, door alarm, block diagram planning.','Build Smart Home model'],
  ['WEEK 15','My Own AI / Robotics Project','Choose project, build, debug, presentation preparation.','Final project build'],
  ['WEEK 16','Final Championship & Graduation','Final competition, presentation to parents, certificate and trophy.','Parents invited, take robot home'],
];

const LEARN = [
  ['circuit','Circuits හදන්න','ඉලෙක්ට්‍රොනික Circuit එකක් තමන්ගේ අතින්ම හදාගෙන, එය වැඩ කරන ආකාරය තේරුම් ගන්නවා.'],
  ['cpu','Arduino Programming','Arduino Board එකට වැඩසටහන් ලියලා, තමන් හදපු නිර්මාණයට උපදෙස් දෙන්න පුරුදු වෙනවා.'],
  ['gauge','Sensors සහ Motor Control','Sensors වලින් වටපිටාවේ තොරතුරු අරගෙන, ඒ අනුව Motors පාලනය කරන්න ඉගෙන ගන්නවා.'],
  ['brain','Basic AI Models පුහුණු කරන්න','සරල AI Model එකක් පුහුණු කරලා, එය තමන්ගේම Project එකකට යොදාගන්න ආකාරය ඉගෙන ගන්නවා.'],
];

const KIT = [
  ['cpu','Arduino Board එක'],['circuit','Breadboard එක'],['bulb','LED සහ Resistors'],['gauge','විවිධ Sensors'],
  ['cog','Motors'],['cable','Jumper Wires'],['plug','USB Cable එක'],['zap','අවශ්‍ය අනෙකුත් Electronic Items'],
];

const FAQ = [
  ['Online Class එක පැවැත්වෙන්නේ කොහොමද?','පාඨමාලාව සම්පූර්ණයෙන්ම Online පැවැත්වෙනවා. සතියේ දවස් 7න් කැමති දවසක් තෝරගෙන, එදා හවස 5.00 සිට 8.00 දක්වා දරුවාට ගෙදර ඉඳන්ම Class එකට සම්බන්ධ වෙන්න පුළුවන්. ඒ සඳහා Internet සම්බන්ධතාවයක් සහ Computer එකක් හෝ Laptop එකක් අවශ්‍ය වෙනවා.'],
  ['Arduino Kit එක ලැබෙන්නේ කොහොමද?','Complete Arduino Kit එක පාඨමාලාවට නොමිලේ ලබා දෙනවා. Kit එක ඔබ වෙත එවන ආකාරය පිළිබඳ විස්තර, ලියාපදිංචි වන අවස්ථාවේදී තහවුරු කරගන්න පුළුවන්.'],
  ['මේ පාඨමාලාවට සම්බන්ධ වෙන්න පුළුවන් වයස කීයද?','වයස අවුරුදු 11 සහ ඊට වැඩි දරුවන් සඳහා මෙම පාඨමාලාව සකස් කර තිබෙනවා.'],
  ['පාඨමාලාව අවසානයේ Certificate එකක් ලැබෙනවද?','ඔව්. සති 16ක පාඨමාලාව සාර්ථකව අවසන් කරන සෑම ශිෂ්‍යයෙකුටම Certificate එකක් ලබා දෙනවා.'],
  ['ගෙවීම කරන්නේ කොහොමද?','පාඨමාලා ගාස්තුව Rs. 25,000ක් වන අතර, ගෙවීම Bank Transfer මගින් කරන්න පුළුවන්. ගෙවීම සඳහා අවශ්‍ය විස්තර ලියාපදිංචි වන අවස්ථාවේදී ලබා දෙනවා.'],
];

export default async function KidsRoboticsPage() {
  await connectDB();
  const course = await Course.findOne({ slug: 'kids-robotics-course-i', isActive: true }).lean();
  const batches = course
    ? await Batch.find({ course: course._id, status: { $in: ['upcoming', 'ongoing'] } }).sort({ startDate: 1 }).lean()
    : [];
  const courseData = course ? JSON.parse(JSON.stringify(course)) : null;
  const batchData = JSON.parse(JSON.stringify(batches));
  const nextBatch = batchData.find((b) => b.seatsAvailable > 0) || null;
  const price = Number(courseData?.price || 25000);
  const seats = nextBatch ? nextBatch.seatsAvailable : 9;
  const whatsapp = 'https://wa.me/94787556865?text=' + encodeURIComponent('Kids Robotics Course I ගැන විස්තර දැනගන්න ඕන');

  const buttons = (
    <div className="flex flex-col gap-3 sm:flex-row">
      {courseData && nextBatch ? (
        <div className="flex-1 [&_button]:!flex [&_button]:!min-h-[54px] [&_button]:!w-full [&_button]:!items-center [&_button]:!justify-center [&_button]:!gap-2 [&_button]:!rounded-2xl [&_button]:!bg-[#F5A623] [&_button]:!px-5 [&_button]:!py-3 [&_button]:!text-base [&_button]:!font-extrabold [&_button]:!text-[#131B22] [&_a]:!flex [&_a]:!min-h-[54px] [&_a]:!w-full [&_a]:!items-center [&_a]:!justify-center [&_a]:!rounded-2xl [&_a]:!bg-[#F5A623] [&_a]:!px-5 [&_a]:!py-3 [&_a]:!text-base [&_a]:!font-extrabold [&_a]:!text-[#131B22]">
          <EnrollButton course={courseData} batch={nextBatch} />
        </div>
      ) : (
        <a href={whatsapp} target="_blank" rel="noreferrer" className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[#F5A623] px-5 py-3 text-base font-extrabold text-[#131B22] shadow-[0_10px_24px_rgba(245,166,35,.35)]">දැන්ම ලියාපදිංචි වන්න</a>
      )}
      <a href={whatsapp} target="_blank" rel="noreferrer" className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-[#1FA855] bg-[#1FA855] px-5 py-3 text-base font-bold text-white transition active:scale-[.98]">
        <Icon name="message" size={20} /> WhatsApp එකෙන් විස්තර අහන්න
      </a>
    </div>
  );

  return (
    <div className="kr-page min-h-screen overflow-x-clip bg-[#F7F5F0] text-[#17222B]">
      <style>{`
        .kr-page{font-family:'Noto Sans Sinhala',system-ui,-apple-system,'Segoe UI',sans-serif;-webkit-font-smoothing:antialiased}
        .kr-grid{background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:44px 44px}
        .kr-circuit{background-image:radial-gradient(circle at 1px 1px,rgba(245,166,35,.22) 1.5px,transparent 0),radial-gradient(circle at 1px 1px,rgba(44,110,158,.35) 1px,transparent 0);background-size:34px 34px,22px 22px;background-position:0 0,11px 11px}
        html{scroll-behavior:smooth}
      `}</style>

      <main className="pb-28 md:pb-0">
        <section className="relative overflow-hidden bg-[#131B22] text-white">
          <div className="kr-grid absolute inset-0" aria-hidden="true" />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2C6E9E] opacity-30 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-[#F5A623] opacity-15 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl gap-8 px-4 pb-12 pt-9 sm:px-6 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:pb-16 lg:pt-14">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-[#F5A623] px-3.5 py-1.5 text-[13px] font-extrabold text-[#131B22]">
                <Icon name="gift" size={16} /> Complete Arduino Kit එක නොමිලේ
              </p>
              <h1 className="mt-4 text-[clamp(2.1rem,8.5vw,3.9rem)] font-black leading-[1.08] [overflow-wrap:anywhere]">
                Kids Robotics<br />Course <span className="text-[#F5A623]">I</span>
              </h1>
              <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/85">
                වයස අවුරුදු 11 සහ ඊට වැඩි දරුවන් සඳහා, ගෙදර ඉඳන්ම සම්බන්ධ වෙන්න පුළුවන් ප්‍රායෝගික Robotics පාඨමාලාවක්. Circuit හදන තැන ඉඳන් තමන්ගේම AI Project එකක් දක්වා.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-sm font-bold">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-2"><Icon name="users" size={16} className="text-[#F5A623]" /> වයස 11+</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-2"><Icon name="calendar" size={16} className="text-[#F5A623]" /> සති 16 • Online</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-2"><Icon name="clock" size={16} className="text-[#F5A623]" /> සතියේ දවස් 7න් කැමති දවසක 5.00 PM – 8.00 PM</span>
              </div>
              <div className="mt-6 flex flex-wrap items-end gap-x-5 gap-y-3">
                <div>
                  <p className="text-sm font-semibold text-white/65">පාඨමාලා ගාස්තුව</p>
                  <p className="text-[clamp(2.2rem,9vw,3.4rem)] font-black leading-none text-[#F5A623]">Rs. {price.toLocaleString()}</p>
                </div>
                <p className="mb-1 inline-flex items-center gap-2 rounded-xl border border-[#F5A623]/50 bg-[#F5A623]/10 px-3 py-2 text-sm font-bold text-[#F5A623]">
                  <Icon name="sparkles" size={16} /> January 2027 Batch — තවත් ආසන {seats}ක් පමණයි
                </p>
              </div>
              <div className="mt-6 max-w-xl">{buttons}</div>
              <div className="mt-3 max-w-xl">
                <a href="#syllabus" className="flex min-h-[54px] items-center justify-center gap-2 rounded-2xl border-2 border-white/35 px-5 py-3 text-base font-bold text-white transition active:scale-[.98]">
                  <Icon name="book" size={20} /> Syllabus එක බලන්න
                </a>
              </div>
              <p className="mt-3 text-[13px] text-white/55">ගෙවීම Bank Transfer මගින් කරන්න පුළුවන්.</p>
            </div>

            <div className="kr-circuit relative mx-auto w-full max-w-[460px] rounded-[28px] border border-white/10 bg-[#1B2833]/80 p-5 sm:p-7">
              {courseData?.image ? (
                <img src={courseData.image} alt="Kids Robotics Course I" className="h-auto w-full rounded-2xl object-cover" />
              ) : <RobotArt />}
              <div className="mt-2 grid grid-cols-2 gap-2.5 text-center text-[13px] font-bold">
                <span className="rounded-xl bg-white/10 px-2 py-2.5">Smart Home Project එක</span>
                <span className="rounded-xl bg-white/10 px-2 py-2.5">තමන්ගේම AI Project එක</span>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="පාඨමාලාව පිළිබඳ කෙටි විස්තර" className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-3 py-6 lg:grid-cols-4">
            {[['users','වයස 11+','අවුරුදු 11 සහ ඊට වැඩි දරුවන්ට'],['monitor','සති 16 • Online','ගෙදර ඉඳන්ම සම්බන්ධ වෙන්න පුළුවන්'],['clock','කැමති දවසක 5–8 PM','සතියේ දවස් 7න් කැමති දවසක් තෝරගන්න පුළුවන්'],['award','Certificate එක','පාඨමාලාව අවසන් කළ පසු ලබා දෙනවා']].map(([icon, top, bottom]) => (
              <div key={top} className="rounded-2xl border border-[#E3E0D8] bg-white p-4">
                <Icon name={icon} size={24} className="text-[#2C6E9E]" />
                <p className="mt-2.5 font-extrabold [overflow-wrap:anywhere]">{top}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-[#5B6B78]">{bottom}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
          <h2 className="text-[clamp(1.55rem,6vw,2.3rem)] font-black leading-tight">දරුවා ඉගෙන ගන්නේ මොනවද?</h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-[#5B6B78]">පොතෙන් විතරක් නෙවෙයි — සෑම සතියකම තමන්ගේ Arduino Kit එක යොදාගෙන අතින්ම හදලා බලන ප්‍රායෝගික වැඩ තිබෙනවා.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {LEARN.map(([icon, title, text], i) => (
              <article key={title} className="rounded-3xl border border-[#E3E0D8] bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${i % 2 ? 'bg-[#E7F0F7] text-[#2C6E9E]' : 'bg-[#FDF0D7] text-[#D98E0B]'}`}><Icon name={icon} size={26} /></span>
                  <span className="text-3xl font-black text-[#E3E0D8]">0{i + 1}</span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold [overflow-wrap:anywhere]">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-[#5B6B78]">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="syllabus" className="scroll-mt-24 bg-white py-10 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-[clamp(1.55rem,6vw,2.3rem)] font-black leading-tight">සති 16ක පාඨමාලා සැලැස්ම</h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-[#5B6B78]">මුලින්ම සරල Circuit එකකින් පටන් අරගෙන, සතියෙන් සතිය අලුත් දේවල් එකතු කරගෙන අවසන් Projects දෙක දක්වා යනවා.</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {SYLLABUS.map(([week, title, topics, lab], i) => (
                <article key={week} className="flex flex-col rounded-3xl border border-[#E3E0D8] bg-[#F7F5F0] p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-[#131B22] px-3 py-1.5 text-xs font-extrabold tracking-wide text-[#F5A623]">{week}</span>
                    <span className="text-3xl font-black text-[#E3E0D8]">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-3.5 text-lg font-extrabold leading-snug [overflow-wrap:anywhere]">{title}</h3>
                  <p className="mt-1.5 leading-relaxed text-[#5B6B78]">{topics}</p>
                  <p className={`mt-4 flex items-start gap-2.5 rounded-2xl px-4 py-3 text-sm font-semibold leading-relaxed ${i % 2 ? 'bg-[#E7F0F7] text-[#2C6E9E]' : 'bg-[#FDF0D7] text-[#D98E0B]'}`}>
                    <Icon name="flask" size={18} className="mt-0.5 shrink-0" />
                    <span><span className="font-extrabold">Lab:</span> {lab}</span>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="grid items-start gap-7 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-[#FDF0D7] px-3.5 py-1.5 text-[13px] font-extrabold text-[#D98E0B]"><Icon name="gift" size={16} /> නොමිලේ ලැබෙනවා</p>
              <h2 className="mt-3 text-[clamp(1.55rem,6vw,2.3rem)] font-black leading-tight">Complete Arduino Kit එක</h2>
              <p className="mt-3 leading-relaxed text-[#5B6B78]">පාඨමාලාවට අවශ්‍ය Electronic Items වෙනම හොයන්න ඕනේ නැහැ. Class එකේ ප්‍රායෝගික වැඩ සඳහා අවශ්‍ය සම්පූර්ණ Arduino Kit එකම අපි නොමිලේ ලබා දෙනවා.</p>
              <p className="mt-3 text-sm leading-relaxed text-[#5B6B78]">පහත දැක්වෙන්නේ Kit එකේ අඩංගු Electronic Items සඳහා උදාහරණයි.</p>
            </div>
            <ul className="grid grid-cols-2 gap-3">
              {KIT.map(([icon, name]) => (
                <li key={name} className="flex items-center gap-3 rounded-2xl border border-[#E3E0D8] bg-white p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7F0F7] text-[#2C6E9E]"><Icon name={icon} size={21} /></span>
                  <span className="text-sm font-bold leading-snug [overflow-wrap:anywhere]">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#E7F0F7]/60 py-10 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-[clamp(1.55rem,6vw,2.3rem)] font-black leading-tight">අවසානයේ දරුවා හදන Projects</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <article className="rounded-3xl bg-white p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDF0D7] text-[#D98E0B]"><Icon name="house" size={26} /></span>
                <h3 className="mt-4 text-lg font-extrabold">Final Smart Home Project එක</h3>
                <p className="mt-1.5 leading-relaxed text-[#5B6B78]">ඉගෙන ගත් Sensors, Motors සහ Arduino Programming යොදාගෙන, ගෙදරක් පාලනය කරන ආකාරයේ සම්පූර්ණ නිර්මාණයක් හදනවා.</p>
              </article>
              <article className="rounded-3xl bg-white p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E7F0F7] text-[#2C6E9E]"><Icon name="brain" size={26} /></span>
                <h3 className="mt-4 text-lg font-extrabold">තමන්ගේම AI Project එක</h3>
                <p className="mt-1.5 leading-relaxed text-[#5B6B78]">Basic AI Model එකක් පුහුණු කරලා, දරුවාගේම අදහසක් අනුව හදන වෙනම Project එකක් ඉදිරිපත් කරනවා.</p>
              </article>
              <article className="rounded-3xl bg-[#131B22] p-6 text-white">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5A623] text-[#131B22]"><Icon name="award" size={26} /></span>
                <h3 className="mt-4 text-lg font-extrabold">Certificate එක</h3>
                <p className="mt-1.5 leading-relaxed text-white/80">සති 16ක පාඨමාලාව සාර්ථකව අවසන් කරන සෑම ශිෂ්‍යයෙකුටම Certificate එකක් ලබා දෙනවා.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="grid gap-7 lg:grid-cols-2">
            <div>
              <h2 className="text-[clamp(1.55rem,6vw,2.3rem)] font-black leading-tight">මේ පාඨමාලාව කාටද?</h2>
              <p className="mt-3 leading-relaxed text-[#5B6B78]">අලුත් දේවල් අතින් හදලා බලන්න කැමති, Computer එකෙන් වැඩ කරන්න උනන්දු දරුවන්ට මේ පාඨමාලාව හොඳින් ගැළපෙනවා.</p>
            </div>
            <ul className="grid gap-3">
              {['වයස අවුරුදු 11 හෝ ඊට වැඩි දරුවන්ට','Robots සහ අලුත් තාක්ෂණය ගැන උනන්දුවක් ඇති දරුවන්ට','සතියේ දවස් 7න් කැමති දවසක හවස 5.00 – 8.00 Online Class එකට සම්බන්ධ වෙන්න පුළුවන් දරුවන්ට','Internet සම්බන්ධතාවයක් සහ Computer එකක් හෝ Laptop එකක් ඇති නිවසක දරුවන්ට'].map((item) => (
                <li key={item} className="flex gap-3 rounded-2xl border border-[#E3E0D8] bg-white p-4 font-semibold leading-relaxed">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2C6E9E] text-white"><Icon name="check" size={15} /></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6 sm:pb-14">
          <div className="kr-circuit rounded-[28px] bg-[#131B22] p-6 text-white sm:p-9">
            <div className="flex flex-wrap items-start gap-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F5A623] text-[#131B22]"><Icon name="grad" size={30} /></span>
              <div className="min-w-0 flex-1 basis-64">
                <h2 className="text-xl font-black sm:text-2xl">පාඨමාලාව මෙහෙයවන්නේ Suma Automation</h2>
                <p className="mt-2.5 max-w-2xl leading-relaxed text-white/80">ශ්‍රී ලංකාවේ දරුවන් සඳහා Robotics සහ Automation පිළිබඳ පාඨමාලා පවත්වන Suma Automation ආයතනය විසින් මෙම පාඨමාලාව මෙහෙයවනු ලබනවා. ආයතනය සහ අනෙකුත් පාඨමාලා පිළිබඳ වැඩි විස්තර අපගේ වෙබ් අඩවියෙන් බලන්න පුළුවන්.</p>
                <a href="https://sumaautomation.lk" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 font-bold text-[#F5A623]"><Icon name="wifi" size={17} /> sumaautomation.lk</a>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-10 sm:py-14">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="text-[clamp(1.55rem,6vw,2.3rem)] font-black leading-tight">දෙමාපියන් නිතර අහන ප්‍රශ්න</h2>
            <div className="mt-6 grid gap-3">
              {FAQ.map(([q, a], i) => (
                <details key={q} open={i === 0} className="group overflow-hidden rounded-2xl border border-[#E3E0D8] open:border-[#F5A623]">
                  <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-left font-extrabold">
                    <span className="[overflow-wrap:anywhere]">{q}</span>
                    <Icon name="chevron" size={21} className="shrink-0 text-[#2C6E9E] transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="px-5 pb-5 leading-relaxed text-[#5B6B78]">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#131B22] text-white">
          <div className="kr-grid absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 sm:py-16">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#F5A623]/15 px-3.5 py-1.5 text-sm font-extrabold text-[#F5A623]"><Icon name="sparkles" size={16} /> January 2027 Batch — තවත් ආසන {seats}ක් පමණයි</p>
            <h2 className="mt-4 text-[clamp(1.7rem,7vw,2.6rem)] font-black leading-tight">Kids Robotics Course I<br />අදම ආසනය වෙන් කරගන්න</h2>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-white/80">සති 16ක්, Online, සතියේ දවස් 7න් කැමති දවසක හවස 5.00 – 8.00. Complete Arduino Kit එක නොමිලේ, අවසානයේ Certificate එකකුත් සමග.</p>
            <p className="mt-6 text-sm font-semibold text-white/65">පාඨමාලා ගාස්තුව</p>
            <p className="text-[clamp(2.4rem,10vw,3.6rem)] font-black leading-none text-[#F5A623]">Rs. {price.toLocaleString()}</p>
            <div className="mx-auto mt-7 max-w-xl text-left">{buttons}</div>
            <p className="mt-8 text-sm text-white/50">Suma Automation • sumaautomation.lk</p>
          </div>
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E3E0D8] bg-white/95 shadow-[0_-8px_28px_rgba(19,27,34,.14)] backdrop-blur md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
        <div className="flex items-center gap-2.5 px-3 py-2.5">
          <div className="shrink-0 leading-tight">
            <p className="text-[17px] font-black">Rs. {price.toLocaleString()}</p>
            <p className="text-[11px] font-bold text-[#D98E0B]">ආසන {seats}ක් පමණයි</p>
          </div>
          <a href={whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp එකෙන් විස්තර අහන්න" className="flex min-h-[48px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1FA855] px-2 text-sm font-extrabold text-white active:scale-[.98]">
            <Icon name="message" size={18} /> WhatsApp
          </a>
          <a href="#syllabus" className="flex min-h-[48px] flex-[1.25] items-center justify-center rounded-xl bg-[#F5A623] px-2 text-sm font-extrabold text-[#131B22] active:scale-[.98]">Syllabus එක බලන්න</a>
        </div>
      </div>
    </div>
  );
}
