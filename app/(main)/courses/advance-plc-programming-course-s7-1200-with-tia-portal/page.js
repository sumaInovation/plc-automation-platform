import connectDB from '@/lib/db';
import Course from '@/models/Course';
import Batch from '@/models/Batch';
import EnrollButton from '@/components/courses/EnrollButton';
export const dynamic='force-dynamic';
export const metadata={title:'Advance PLC Programming Course - S7-1200 with TIA Portal | Suma Automation',description:'Siemens SIMATIC S7-1200 PLC සහ TIA Portal සමඟ සති 20ක ප්‍රායෝගික Industrial Automation පාඨමාලාව. සෑම සෙනසුරාදාම උදේ 9.00 සිට හවස 4.00 දක්වා Physical Class.'};
const SYLLABUS=[
  ["W1", "Introduction to Automation & S7-1200 Hardware", "What is a PLC? Relay logic vs PLC logic. Industrial automation overview. S7-1200 CPU family, signal modules, power supply. TIA Portal tour.", "Create project, insert CPU 1214C, go online, download test project. Push button to lamp I/O test.", "S7-1200 CPU, TIA Portal, Push button, Lamp"],
  ["W2", "Digital I/O Wiring & Ladder Logic", "Sourcing vs sinking I/O, wiring push buttons/relays/contactors. Contacts & coils, AND/OR/NOT, Set/Reset, latching.", "Wire I/O, latching Start-Stop circuit, interlocked Forward/Reverse logic, live monitoring.", "S7-1200, Push buttons, Relays, Contactors"],
  ["W3", "Timers (TON / TOF / TP / TONR)", "Timer instructions, timing diagrams, edge triggers.", "Conveyor delayed-start with TON, blinking lamp, star-delta timing sequence.", "S7-1200, Conveyor, Contactors, Lamp"],
  ["W4", "Counters (CTU / CTD / CTUD)", "Counter instructions, debounce & sensor pulse considerations.", "Object counting with proximity sensor + CTU, reset logic, batch counting.", "S7-1200, Conveyor, Proximity sensor"],
  ["W5", "Compare & Math Instructions", "Compare ==, <>, >, <. Math ADD, SUB, MUL, DIV, MOD. Data types Int, Real.", "Threshold alarm, scaling calculation, setpoint-band interlock.", "S7-1200, Push buttons, Lamps"],
  ["W6", "Analog I/O & Signal Scaling", "Analog types 0-10V, 4-20mA. NORM_X / SCALE_X.", "Wire potentiometer, scale raw value to engineering units, watch table.", "S7-1200, Analog module, Potentiometer"],
  ["W7", "Motor Control - DOL & Forward/Reverse", "DOL starter, Forward/Reverse interlocking, motor protection.", "Build DOL starter and Forward/Reverse with electrical interlock, test motor.", "S7-1200, Contactors, Induction motor"],
  ["W8", "Functions (FC) & Function Blocks (FB)", "OB1, FC, FB, DB. IN/OUT/IN_OUT parameters, instance DB.", "Start-Stop as FC, reusable Motor_Control FB called twice.", "S7-1200, Contactors, Relays"],
  ["W9", "Introduction to VFD & Induction Motor", "VFD principle, V/f control, parameter structure.", "Wire VFD to motor, set motor data & ramps, keypad run/stop.", "S7-1200, VFD, Induction motor"],
  ["W10", "VFD Control via PLC Digital Outputs", "Multi-speed via VFD digital inputs.", "PLC preset speeds Low/Med/High, push-button selection.", "S7-1200, VFD, Motor, Push buttons"],
  ["W11", "VFD Speed via PLC Analog Output", "Analog reference 0-10V, SCALE_X setpoint.", "Continuous speed control from PLC analog output.", "S7-1200, Analog output, VFD, Motor"],
  ["W12", "PID & Closed-Loop Control", "PID_Compact, P/I/D terms, auto-tuning.", "PID loop for VFD speed, pre-tune/fine-tune, manual P/I/D.", "S7-1200, VFD, Motor"],
  ["W13", "Interrupts (Hardware / Cyclic)", "Hardware interrupt OBs, time-delay & cyclic interrupts.", "Sensor interrupt instant conveyor stop, compare scan vs interrupt.", "S7-1200, Conveyor, Proximity sensor"],
  ["W14", "Proximity Sensors & Conveyor", "Inductive vs capacitive, PNP/NPN wiring, placement.", "Mount sensor, detection & count logic, conveyor interlock.", "S7-1200, Conveyor, Sensors"],
  ["W15", "Encoders & High-Speed Counters (HSC)", "Incremental encoder, quadrature A/B, HSC config.", "Wire encoder to HSC, read position/speed.", "S7-1200, Encoder, Conveyor"],
  ["W16", "PWM (Pulse Width Modulation)", "PWM duty cycle, PWM vs PTO.", "Configure PWM, vary duty cycle on DC load.", "S7-1200, DC load, Multimeter"],
  ["W17", "PTO & Stepper Motor Control", "PTO, Axis object, MC_Power/Home/MoveAbsolute/MoveRelative.", "Wire stepper driver, Axis config, jog, homing, positioning.", "S7-1200, Stepper + driver"],
  ["W18", "Servo Motor & Driver Control", "Closed-loop servo vs stepper, homing, positioning, velocity.", "Wire servo, Axis config, jog, homing, speed test, diagnostics.", "S7-1200, Servo + driver"],
  ["W19", "HMI Basics & System Integration", "HMI config, tag linking, alarms, trends, screens.", "Start/Stop screen, VFD slider, sensor status, alarm screen, download.", "S7-1200, HMI, VFD, Sensors"],
  ["W20", "Final Project - Automated Conveyor System", "Integration planning, commissioning, safety review.", "Integrate PLC+VFD+sensor+encoder+motion+HMI, demonstration & assessment.", "Full system - all equipment"]
];
const EQUIPMENT=['S7-1200 PLC','Push Buttons','Contactors','Relays','VFD + Induction Motor','Servo Motor + Driver','Stepper Motor + Driver','Proximity Sensors','Encoders','Small Conveyor','HMI Panel'];
const SCHEDULE=[['9:00 - 10:45','Theory Session'],['10:45 - 11:00','Break'],['11:00 - 12:30','Practical Demonstration & Guided Practice'],['12:30 - 1:15','Lunch'],['1:15 - 3:15','Hands-on Practical / Individual Exercise'],['3:15 - 4:00','Troubleshooting, Q&A, Recap & Assignment']];
const LEARN=[['PLC Programming','S7-1200 PLC එක TIA Portal එකෙන් program කරලා, Ladder Logic, Timers, Counters, FC/FB දක්වා structured programming ඉගෙන ගන්නවා.'],['VFD Motor Control','VFD එකක් wire කරලා, parameter set කරලා, PLC එකෙන් digital සහ analog විදිහට motor speed එක control කරනවා.'],['Motion Control','Stepper සහ Servo motor දෙකම PTO සහ Axis technology object එකෙන් position control කරන්න පුරුදු වෙනවා.'],['Sensors, Encoder & HMI','Proximity sensors, encoder HSC, PID control සහ HMI screen හදන එක එකම system එකකට එකතු කරනවා.']];
export default async function AdvancePlcPage(){
 await connectDB();
 const course=await Course.findOne({slug:'advance-plc-programming-course-s7-1200-with-tia-portal',isActive:true}).lean();
 const batches=course?await Batch.find({course:course._id,status:{$in:['upcoming','ongoing']}}).sort({startDate:1}).lean():[];
 const courseData=course?JSON.parse(JSON.stringify(course)):null;
 const batchData=JSON.parse(JSON.stringify(batches));
 const nextBatch=batchData.find(b=>b.seatsAvailable>0)||null;
 const price=Number(courseData?.price||50000);
 const seats=nextBatch?nextBatch.seatsAvailable:null;
 const whatsapp='https://wa.me/94787556865?text='+encodeURIComponent('Advance PLC Programming Course S7-1200 with TIA Portal ගැන විස්තර දැනගන්න ඕන');
 const buttons=(<div className="flex flex-col gap-3 sm:flex-row">
  {courseData&&nextBatch?(<div className="flex-1 [&_button]:!flex [&_button]:!min-h-[54px] [&_button]:!w-full [&_button]:!items-center [&_button]:!justify-center [&_button]:!rounded-2xl [&_button]:!bg-[#FF9900] [&_button]:!px-5 [&_button]:!py-3 [&_button]:!text-base [&_button]:!font-extrabold [&_button]:!text-[#131921] [&_a]:!flex [&_a]:!min-h-[54px] [&_a]:!w-full [&_a]:!items-center [&_a]:!justify-center [&_a]:!rounded-2xl [&_a]:!bg-[#FF9900] [&_a]:!px-5 [&_a]:!py-3 [&_a]:!text-base [&_a]:!font-extrabold [&_a]:!text-[#131921]"><EnrollButton course={courseData} batch={nextBatch} /></div>):(<a href={whatsapp} target="_blank" rel="noreferrer" className="flex min-h-[54px] flex-1 items-center justify-center rounded-2xl bg-[#FF9900] px-5 py-3 text-base font-extrabold text-[#131921]">දැන්ම ලියාපදිංචි වන්න</a>)}
  <a href={whatsapp} target="_blank" rel="noreferrer" className="flex min-h-[54px] flex-1 items-center justify-center rounded-2xl bg-[#1FA855] px-5 py-3 text-base font-bold text-white">WhatsApp එකෙන් විස්තර අහන්න</a>
 </div>);
 return (

<div className="min-h-screen overflow-x-clip bg-[#EAEDED] text-[#0F1111]" style={{fontFamily:"'Noto Sans Sinhala',system-ui,sans-serif"}}>
<main className="pb-28 md:pb-0">
<section className="bg-[#232F3E] text-white" style={{borderBottom:'3px solid #FF9900'}}>
<div className="mx-auto grid max-w-6xl gap-6 px-4 pb-8 pt-5 sm:px-6 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:pb-8 lg:pt-6">
<div>
<p className="inline-flex rounded-full bg-[#FF9900] px-3.5 py-1.5 text-[13px] font-extrabold text-[#131921]">Siemens SIMATIC S7-1200 • TIA Portal</p>
<h1 className="mt-3 text-left text-[clamp(1.7rem,3.6vw,2.35rem)] font-black leading-[1.12]">Advance PLC Programming Course<br/><span className="text-[#FF9900]">S7-1200 with TIA Portal</span></h1>
<p className="mt-2.5 max-w-xl text-left text-[15px] leading-relaxed text-white/85">PLC fundamentals වලින් පටන් අරගෙන VFD motor control, stepper &amp; servo motion control, sensor/encoder integration සහ HMI development දක්වා යන සම්පූර්ණ ප්‍රායෝගික Industrial Automation පාඨමාලාවක්. අවසානයේ සම්පූර්ණ system integration project එකක්.</p>
<div className="mt-3 flex flex-wrap gap-1.5 text-[13px] font-bold">
<span className="rounded-full bg-white/10 px-3 py-2">සති 20</span><span className="rounded-full bg-white/10 px-3 py-2">Physical Class</span><span className="rounded-full bg-white/10 px-3 py-2">සෑම සෙනසුරාදාම 9.00 AM – 4.00 PM</span><span className="rounded-full bg-white/10 px-3 py-2">Certificate එක</span>
</div>
<div className="mt-3 flex flex-wrap items-end gap-x-5 gap-y-3"><div><p className="text-sm font-semibold text-white/65">පාඨමාලා ගාස්තුව</p><p className="text-[clamp(2.2rem,9vw,3.4rem)] font-black leading-none text-[#FF9900]">Rs. {price.toLocaleString()}</p></div>
{seats!==null&&<p className="mb-1 rounded-xl border border-[#FF9900]/50 bg-[#FF9900]/10 px-3 py-2 text-sm font-bold text-[#FF9900]">තවත් ආසන {seats}ක් පමණයි</p>}</div>
<div className="mt-3 max-w-xl">{buttons}</div>
<div className="mt-3 max-w-xl"><a href="#syllabus" className="flex min-h-[54px] items-center justify-center rounded-2xl border-2 border-white/35 px-5 py-3 text-base font-bold text-white">Syllabus එක බලන්න</a></div>
<p className="mt-3 text-[13px] text-white/55">ගෙවීම Bank Transfer මගින් කරන්න පුළුවන්.</p>
</div>
<div className="mx-auto w-full max-w-[420px] rounded-[28px] border border-white/10 bg-[#131921]/80 p-5 sm:p-7">
{courseData?.image?<img src={courseData.image} alt="Advance PLC Programming Course" className="h-auto w-full rounded-2xl object-cover"/>:
<div className="grid grid-cols-2 gap-2.5 text-center text-[13px] font-bold">{EQUIPMENT.slice(0,8).map(e=><span key={e} className="rounded-xl bg-white/10 px-2 py-3">{e}</span>)}</div>}
<div className="mt-2 grid grid-cols-2 gap-2.5 text-center text-[13px] font-bold"><span className="rounded-xl bg-white/10 px-2 py-2.5">Automated Conveyor Project එක</span><span className="rounded-xl bg-white/10 px-2 py-2.5">Hands-on Practical</span></div>
</div></div></section>

<section className="mx-auto max-w-6xl px-4 sm:px-6"><div className="grid grid-cols-2 gap-3 py-6 lg:grid-cols-4">
{[['සති 20','සතියට එක session එකක්'],['Physical Class','ඇවිත් අතින්ම හදලා බලන්න'],['සෙනසුරාදා 9–4','උදේ 9.00 සිට හවස 4.00 දක්වා'],['Certificate එක','පාඨමාලාව අවසන් කළ පසු ලබා දෙනවා']].map(([t,b])=><div key={t} className="rounded-2xl border border-[#D5D9D9] bg-white p-4"><p className="font-extrabold text-[#E47911]">{t}</p><p className="mt-1 text-[13px] text-[#565959]">{b}</p></div>)}
</div></section>

<section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
<h2 className="text-[clamp(1.55rem,6vw,2.3rem)] font-black">ඉගෙන ගන්නේ මොනවද?</h2>
<p className="mt-2 max-w-2xl leading-relaxed text-[#565959]">Theory එක විතරක් නෙවෙයි — සෑම session එකකම ඇත්තම S7-1200 PLC එකක්, VFD එකක්, motors සහ sensors අතින්ම wire කරලා program කරලා බලනවා.</p>
<div className="mt-6 grid gap-4 sm:grid-cols-2">{LEARN.map(([t,x],i)=><article key={t} className="rounded-3xl border border-[#D5D9D9] bg-white p-5 sm:p-6"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF3E0] text-lg font-black text-[#E47911]">{i+1}</span><h3 className="mt-4 text-lg font-extrabold">{t}</h3><p className="mt-1.5 leading-relaxed text-[#565959]">{x}</p></article>)}</div>
<h3 className="mt-10 text-xl font-black">Equipment Used</h3>
<div className="mt-3 flex flex-wrap gap-2">{EQUIPMENT.map(e=><span key={e} className="rounded-lg border border-[#D5D9D9] bg-[#F0F2F2] px-3 py-1.5 text-[13.5px] font-semibold">{e}</span>)}</div>
</section>

<section className="bg-white py-10 sm:py-14"><div className="mx-auto max-w-6xl px-4 sm:px-6">
<h2 className="text-[clamp(1.55rem,6vw,2.3rem)] font-black">සෙනසුරාදා දවසේ Schedule එක</h2>
<p className="mt-2 text-[#565959]">සෑම සෙනසුරාදාම උදේ 9.00 සිට හවස 4.00 දක්වා. සෑම session එකක්ම මේ විදිහටයි යන්නේ.</p>
<div className="mt-6 overflow-x-auto rounded-2xl border border-[#D5D9D9]"><table className="w-full border-collapse text-left text-sm">
<thead><tr className="bg-[#232F3E] text-white"><th className="w-[32%] px-4 py-3">Time</th><th className="px-4 py-3">Activity</th></tr></thead>
<tbody>{SCHEDULE.map(([t,a],i)=><tr key={t} className={i%2?'bg-[#F0F2F2]':'bg-white'}><td className="border-t border-[#D5D9D9] px-4 py-3 font-bold">{t}</td><td className="border-t border-[#D5D9D9] px-4 py-3">{a}</td></tr>)}</tbody>
</table></div></div></section>

<section id="syllabus" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-14">
<h2 className="text-[clamp(1.55rem,6vw,2.3rem)] font-black">සති 20ක පාඨමාලා සැලැස්ම</h2>
<p className="mt-2 text-[#565959]">සතියක් එබුවම ඒ සතියේ Theory එක, Practical එක සහ පාවිච්චි කරන Equipment ටික පේනවා.</p>
<div className="mt-6 grid gap-3">{SYLLABUS.map(([w,t,th,pr,eq],i)=>
<details key={w} open={i===0} className="group overflow-hidden rounded-2xl border border-[#D5D9D9] bg-white open:border-[#FF9900]">
<summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3.5"><span className="flex h-10 min-w-[40px] shrink-0 items-center justify-center rounded-lg bg-[#FF9900] text-[13px] font-extrabold text-[#131921]">{w}</span><span className="flex-1 font-bold">{t}</span><span className="font-bold text-[#E47911] transition-transform group-open:rotate-90">▶</span></summary>
<div className="px-4 pb-4 sm:pl-[68px]"><span className="inline-block rounded-md bg-[#E7F0FF] px-2.5 py-1 text-[11.5px] font-bold uppercase text-[#0F5499]">Theory</span><p className="mt-1.5 text-[14.5px] leading-relaxed">{th}</p>
<span className="mt-3 inline-block rounded-md bg-[#E9F7EE] px-2.5 py-1 text-[11.5px] font-bold uppercase text-[#0B7A3E]">Practical</span><p className="mt-1.5 text-[14.5px] leading-relaxed">{pr}</p>
<p className="mt-3 text-[13px] text-[#565959]"><b>Equipment:</b> {eq}</p></div></details>)}
</div></section>

<section className="bg-white py-10 sm:py-14"><div className="mx-auto grid max-w-6xl gap-7 px-4 sm:px-6 lg:grid-cols-2">
<div><h2 className="text-[clamp(1.55rem,6vw,2.3rem)] font-black">Assessment Method</h2>
<ul className="mt-4 grid gap-3">{['Weekly practical evaluation (hands-on skill check) — 40%','Mid-course practical test (~Week 10, VFD + Sensors) — 20%','Final project — Automated Conveyor System (Week 20) — 30%','Attendance & lab discipline — 10%'].map(x=><li key={x} className="rounded-2xl border border-[#D5D9D9] bg-[#F7F5F0] p-4 font-semibold">{x}</li>)}</ul></div>
<div><h2 className="text-[clamp(1.55rem,6vw,2.3rem)] font-black">Certification</h2>
<div className="mt-4 rounded-2xl border border-[#D5D9D9] border-l-4 border-l-[#FF9900] bg-[#F0F2F2] p-5 leading-relaxed text-[#565959]">පාඨමාලාව සාර්ථකව අවසන් කරන සිසුන්ට <b className="text-[#0F1111]">Certificate of Completion in Industrial Automation with Siemens S7-1200 PLC &amp; TIA Portal</b> එකක් ලබා දෙනවා — PLC programming, VFD motor control, motion control (stepper/servo), sensor/encoder integration සහ HMI development ආවරණය කරමින්.</div>
<div className="mt-4 rounded-2xl bg-[#232F3E] p-5 text-white"><h3 className="text-lg font-extrabold">පාඨමාලාව මෙහෙයවන්නේ Suma Automation</h3><p className="mt-2 leading-relaxed text-white/80">ශ්‍රී ලංකාවේ සිසුන් සඳහා Robotics සහ Automation පිළිබඳ පාඨමාලා පවත්වන Suma Automation ආයතනය විසින් මෙම පාඨමාලාව මෙහෙයවනු ලබනවා.</p><a href="https://sumaautomation.lk" target="_blank" rel="noreferrer" className="mt-4 inline-flex rounded-full bg-white/10 px-4 py-2.5 font-bold text-[#FF9900]">sumaautomation.lk</a></div>
</div></div></section>

<section className="bg-[#232F3E] text-white"><div className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 sm:py-16">
<p className="inline-flex rounded-full bg-[#FF9900]/15 px-3.5 py-1.5 text-sm font-extrabold text-[#FF9900]">Physical Class • සෑම සෙනසුරාදාම 9.00 AM – 4.00 PM</p>
<h2 className="mt-4 text-[clamp(1.7rem,7vw,2.6rem)] font-black leading-tight">Advance PLC Programming<br/>අදම ආසනය වෙන් කරගන්න</h2>
<p className="mx-auto mt-3 max-w-xl leading-relaxed text-white/80">සති 20ක්, S7-1200 PLC සහ TIA Portal, VFD, Servo, Stepper, HMI ඔක්කොම අතින්ම හදලා බලන ප්‍රායෝගික පාඨමාලාවක්. අවසානයේ Certificate එකකුත් සමග.</p>
<p className="mt-6 text-sm font-semibold text-white/65">පාඨමාලා ගාස්තුව</p>
<p className="text-[clamp(2.4rem,10vw,3.6rem)] font-black leading-none text-[#FF9900]">Rs. {price.toLocaleString()}</p>
<div className="mx-auto mt-7 max-w-xl text-left">{buttons}</div>
<p className="mt-8 text-sm text-white/50">Suma Automation • sumaautomation.lk</p>
</div></section>
</main>
<div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D5D9D9] bg-white/95 backdrop-blur md:hidden"><div className="flex items-center gap-2.5 px-3 py-2.5">
<div className="shrink-0 leading-tight"><p className="text-[17px] font-black">Rs. {price.toLocaleString()}</p><p className="text-[11px] font-bold text-[#E47911]">සෙනසුරාදා 9–4</p></div>
<a href={whatsapp} target="_blank" rel="noreferrer" className="flex min-h-[48px] flex-1 items-center justify-center rounded-xl bg-[#1FA855] px-2 text-sm font-extrabold text-white">WhatsApp</a>
<a href="#syllabus" className="flex min-h-[48px] flex-[1.25] items-center justify-center rounded-xl bg-[#FF9900] px-2 text-sm font-extrabold text-[#131921]">Syllabus එක බලන්න</a>
</div></div>
</div>
);
}

