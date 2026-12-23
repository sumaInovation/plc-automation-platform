import connectDB from '@/lib/db';
import Course from '@/models/Course';
import Batch from '@/models/Batch';
import EnrollButton from '@/components/courses/EnrollButton';
export const dynamic='force-dynamic';
export const metadata={title:'Basic PLC Programming Course - Siemens S7-200 & Xinje | Suma Automation',description:'PLC පිළිබඳ පූර්ව දැනුමක් නොමැති සිසුන් සඳහා Siemens S7-200 සහ Xinje PLC සමඟ මුල සිටම ඉගෙන ගත හැකි සති 16ක ප්‍රායෝගික Basic PLC පාඨමාලාවකි. Physical Lab එකේ project 30ක් සිදු කෙරේ.'};
const SYLLABUS=[
 ["W01", "Fundamentals of Automation & Electrical Control", "Physical Lab", ["Digital vs Analog signals in industry", "Binary number system and arithmetic", "Logic gates, truth tables and minterm concepts", "Designing gate systems from functions and truth tables", "Introduction to contactors and control wiring"], "Basic contactor wiring, NO/NC switching, contactor based conveyor control"],
 ["W02", "PLC Hardware & Input Systems", "Physical Lab", ["What is a PLC? Architecture and working principle", "PLC programming languages and compilation", "Siemens S7-200 series overview and I/O mapping", "Functional Block Diagram (FBD) programming basics", "Memory bit area and addressing", "Industrial sensors: Inductive, Capacitive, Photoelectric, Fiber optic, Level"], "S7-200 wiring, pushbutton & sensor interfacing"],
 ["W03", "Ladder Logic & Bit Operations", "Physical Lab", ["Ladder logic fundamentals and FBD to Ladder conversion", "PLC scan cycle", "Bit logic: NO, NC contacts, output coils, NOT", "Self-latching circuits and Set/Reset coils", "Transition contacts and immediate I/O", "Relay logic and seven segment display with BCD driver"], "Relay based DC motor control, seven segment wiring, weighted vote display project"],
 ["W04", "Counters & Pneumatics", "Physical Lab", ["Timing diagrams and counter concepts", "Up counters, self-reset counters, Up-Down counters", "Counter based programming techniques", "Introduction to pneumatics in automation"], "Customer waiting room system, pneumatic pick and place robot arm"],
 ["W05", "Timers & Conveyor Automation", "Physical Lab", ["ON-delay timers and self-reset timers", "Timer based timing diagram analysis", "Conveyor control techniques"], "Light pattern using timers, conveyor belt wiring & complete conveyor project"],
 ["W06", "Flowchart Based Design", "Physical Lab", ["Flowchart based automation design method", "Process flow analysis techniques"], "Automated liquid filling logic design, tank level based pump control project"],
 ["W07", "Decision Making & Sorting", "Physical Lab", ["If conditions and nested If logic in PLC", "AND/OR logical operations", "Compare instructions and applications"], "Customer waiting room with compare, light control with compare, product sorting system"],
 ["W08", "Advanced Control Projects", "Physical Lab", ["If-Else to Ladder conversion techniques", "Complex sequencing with decision making"], "Elevator control system (flowchart based), advanced traffic light control system"],
 ["W09", "Memory & Data Handling", "Physical Lab", ["PLC RAM and memory map structure", "Accessing bit, byte, word, double word (I, Q, M areas)", "Variable memory area (V-area)", "Move operations: Byte, Word, DWord, Real"], "Light system with move operations, Modular Production System (MPS)"],
 ["W10", "Math Operations & HMI", "Physical Lab", ["Block move instructions", "Integer math: Add, Sub, Mul, Div, Inc, Dec", "Floating point math and subroutines", "HMI basics: OP320A operator panel"], "Light system using math, OP320A practicals, elevator with move operations"],
 ["W11", "PWM, PTO & Servo Control", "Physical Lab", ["Special memory area (SM) and SMB0", "PWM for DC motor speed", "PTO for stepper motors", "AC servo motor: position, direction, speed control"], "DC motor speed via PWM, stepper control via PTO, AC servo control & linear guide demo"],
 ["W12", "Encoders & High Speed Counters", "Physical Lab", ["Interrupts and external interrupts", "Encoders: working and RPM calculation", "High Speed Counters (HSC) settings vs normal counters", "Mitsubishi FX series PLC: bit logic, timers, counters"], "Encoder feedback & Phase A/B observation, water treatment project with Mitsubishi PLC"],
 ["W13", "Communication & PC Integration", "Physical Lab", ["PLC data types, character and string data", "Digital communication: Serial vs Parallel, protocols", "RS-232 communication: PLC to PC and PC to PLC", "Visual Basic basics: buttons, textboxes, variables, If-Else, creating exe"], "Control PLC via PC desktop, VB interface connected with PLC via RS-232"],
 ["W14", "Arduino Integration & Remote I/O", "Physical Lab", ["Arduino as remote I/O: digital & analog exchange with S7-200", "Modbus RTU communication between Arduino and PLC", "Arduino for sensor expansion and low-cost I/O", "Serial communication troubleshooting and data mapping"], "Arduino to S7-200 via digital & Modbus RTU, Arduino as smart I/O expansion for conveyor"],
 ["W15", "SCADA, Analog & VFD", "Physical Lab", ["WINCC SCADA and Siemens touch panels", "Tags, buttons, bargraphs, DateTime, real-time simulation", "Shift/Rotate instructions, ADC and DAC concepts", "PT100, thermocouple interfacing, VFD control for induction motor", "Servo open-loop control: position and speed without feedback", "Servo closed-loop control: encoder feedback for precise position & speed"], "SCADA dashboard, servo open-loop and closed-loop control, induction motor speed via VFD"],
 ["W16", "Xinje PLC, Ethernet Web Interface & Industry 4.0", "Online Theory + Physical", ["Xinje PLC: memory map, counters/timers, PLSR instruction, servo control", "Xinje HMI touch panel and home automation design", "Control systems: P, PI, PD, PID controllers", "S7-200 Ethernet communication: HTML interface for monitoring & control", "Simple web UI: Start/Stop, status display via browser", "Arduino to PLC integration: analog/digital exchange, Modbus", "Industry 4.0, IoT in automation, web templates"], "Final Projects: web based PLC control panel using HTML + Ethernet, Arduino-PLC smart conveyor system"]
];
const PROJECTS=["Contactors / Relays / Timers Logic System", "S7-200 PLC Wiring (Sensors / Push buttons / Loads)", "DC Motor Control Logic using Relays", "Weighted Voting System (Seven Segments)", "Customer Waiting Room (Counter)", "Motor Control using Contactors and Relays", "Light System (Timer Practical)", "Conveyor Belt Practical + Wiring (S7-200)", "Advanced Traffic Light Control (S7-200)", "Liquid Filling & Tank Control System", "Modular Production System (MPS) - Xinje", "Product Sorting System - Xinje", "Elevator Control (Flowchart Based)", "Customer Waiting Room (Decision Making)", "Light System (Move Operation)", "Elevator Control (Decision Making Algo)", "PWM - DC Motor Speed Control (S7-200)", "PTO - Stepper Motor Control (S7-200 / Xinje)", "AC Servo Open Loop - Position & Speed Control", "AC Servo Closed Loop - Position & Speed with Encoder", "HMI for Servo Speed/Pos/Acc Control (Xinje HMI)", "Encoder Interfacing (HSC Practical) - S7-200", "Control S7-200 via PC (RS232) + VB Interface", "Arduino to S7-200 Communication via Modbus RTU", "Arduino as Remote I/O - Smart I/O Expansion", "S7-200 PLC with HTML Interface via Ethernet", "Web Based PLC Control Panel (Start/Stop via Browser)", "Thermocouple & PT100 Interfacing (Analog Input)", "Induction Motor Control via VFD (Analog Output)", "Final Project - Arduino + S7-200 + Xinje Smart Conveyor with Web Monitoring"];
const LEARN=[['මුල සිටම ආරම්භ කෙරේ','PLC පිළිබඳ පූර්ව දැනුමක් අවශ්‍ය නොවේ. Digital/Analog සංඥා, logic gates සහ contactor wiring වලින් පාඨමාලාව ආරම්භ කෙරේ.'],['S7-200 + Xinje PLC දෙකම','Siemens S7-200 වලින් ආරම්භ කර Xinje PLC සහ Mitsubishi FX දක්වා PLC වර්ග කිහිපයක්ම ප්‍රායෝගිකව program කිරීමට පුහුණු කෙරේ.'],['Project 30ක් ප්‍රායෝගිකව සිදු කෙරේ','Conveyor, elevator, traffic light, sorting system සහ servo control සිට web browser එකෙන් PLC control කිරීම දක්වා project 30ක් ආවරණය කෙරේ.'],['Arduino + HMI + SCADA','Arduino එක PLC එකට Modbus මගින් සම්බන්ධ කිරීම, HMI panel, WINCC SCADA සහ VFD control යන විෂය කරුණු ද ඇතුළත් වේ.']];
export default async function BasicPlcPage(){
 await connectDB();
 const course=await Course.findOne({slug:'plc-programming-course-advanced',isActive:true}).lean();
 const batches=course?await Batch.find({course:course._id,status:{$in:['upcoming','ongoing']}}).sort({startDate:1}).lean():[];
 const courseData=course?JSON.parse(JSON.stringify(course)):null;
 const batchData=JSON.parse(JSON.stringify(batches));
 const nextBatch=batchData.find(b=>b.seatsAvailable>0)||null;
 const price=Number(courseData?.price||0);
 const seats=nextBatch?nextBatch.seatsAvailable:null;
 const whatsapp='https://wa.me/94787556865?text='+encodeURIComponent('Basic PLC Programming Course S7-200 ගැන විස්තර දැනගන්න ඕන');
 const buttons=(<div className="flex flex-col gap-3 sm:flex-row">
  {courseData&&nextBatch?(<div className="flex-1 [&_button]:!flex [&_button]:!min-h-[54px] [&_button]:!w-full [&_button]:!items-center [&_button]:!justify-center [&_button]:!rounded-2xl [&_button]:!bg-[#FF6A00] [&_button]:!px-5 [&_button]:!py-3 [&_button]:!text-base [&_button]:!font-extrabold [&_button]:!text-white [&_a]:!flex [&_a]:!min-h-[54px] [&_a]:!w-full [&_a]:!items-center [&_a]:!justify-center [&_a]:!rounded-2xl [&_a]:!bg-[#FF6A00] [&_a]:!px-5 [&_a]:!py-3 [&_a]:!text-base [&_a]:!font-extrabold [&_a]:!text-white"><EnrollButton course={courseData} batch={nextBatch} /></div>):(<a href={whatsapp} target="_blank" rel="noreferrer" className="flex min-h-[54px] flex-1 items-center justify-center rounded-2xl bg-[#FF6A00] px-5 py-3 text-base font-extrabold text-white">දැන්ම ලියාපදිංචි වන්න</a>)}
  <a href={whatsapp} target="_blank" rel="noreferrer" className="flex min-h-[54px] flex-1 items-center justify-center rounded-2xl bg-[#1FA855] px-5 py-3 text-base font-bold text-white">WhatsApp එකෙන් විස්තර අහන්න</a>
 </div>);
 return (

<div className="min-h-screen overflow-x-clip bg-[#F4F7F5] text-[#14231C]" style={{fontFamily:"'Noto Sans Sinhala',system-ui,sans-serif"}}>
<main className="pb-28 md:pb-0">
<section className="bg-[#0B3D2E] text-white" style={{borderBottom:'3px solid #FF6A00'}}>
<div className="mx-auto grid max-w-6xl gap-6 px-4 pb-8 pt-5 sm:px-6 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:pb-8 lg:pt-6">
<div>
<p className="inline-flex rounded-full bg-[#FF6A00] px-3.5 py-1.5 text-[13px] font-extrabold text-white">Beginners ලාට • Siemens S7-200 + Xinje PLC</p>
<h1 className="mt-3 text-left text-[clamp(1.7rem,3.6vw,2.35rem)] font-black leading-[1.15]">Basic PLC Programming Course<br/><span className="text-[#FFB27A]">Siemens S7-200 &amp; Xinje PLC</span></h1>
<p className="mt-2.5 max-w-xl text-left text-[15px] leading-relaxed text-white/85">PLC පිළිබඳ පූර්ව දැනුමක් නොමැති සිසුන් සඳහා මුල සිටම ආරම්භ කරන පාඨමාලාවකි. Contactor wiring වලින් ආරම්භ කර Ladder Logic, Timers, Counters, Sensors, Servo, HMI සහ SCADA දක්වා විෂය කරුණු ආවරණය කෙරේ. සෑම සතියකම Physical Lab එකේ ප්‍රායෝගික පුහුණුව ලබා දෙනු ලැබේ.</p>
<div className="mt-3 flex flex-wrap gap-1.5 text-[13px] font-bold">
<span className="rounded-full bg-white/10 px-2.5 py-1.5">සති 16</span><span className="rounded-full bg-white/10 px-2.5 py-1.5">Physical Lab</span><span className="rounded-full bg-white/10 px-2.5 py-1.5">Project 30ක්</span><span className="rounded-full bg-white/10 px-2.5 py-1.5">Certificate එක</span>
</div>
{price>0&&<div className="mt-3 flex flex-wrap items-end gap-x-4 gap-y-2"><div><p className="text-sm font-semibold text-white/65">පාඨමාලා ගාස්තුව</p><p className="text-[clamp(1.9rem,6vw,2.5rem)] font-black leading-none text-[#FFB27A]">Rs. {price.toLocaleString()}</p></div>
{seats!==null&&<p className="mb-1 rounded-xl border border-[#FF6A00]/60 bg-[#FF6A00]/15 px-3 py-2 text-sm font-bold text-[#FFB27A]">තවත් ආසන {seats}ක් පමණයි</p>}</div>}
<div className="mt-3 max-w-xl">{buttons}</div>
<div className="mt-3 max-w-xl"><a href="#syllabus" className="flex min-h-[54px] items-center justify-center rounded-2xl border-2 border-white/35 px-5 py-3 text-base font-bold text-white">Syllabus එක බලන්න</a></div>
<p className="mt-3 text-[13px] text-white/55">ගෙවීම Bank Transfer මගින් සිදු කළ හැකිය.</p>
</div>
<div className="mx-auto w-full max-w-[420px] rounded-[28px] border border-white/10 bg-black/25 p-4 sm:p-5">
{courseData?.image?<img src={courseData.image} alt="Basic PLC Programming Course" className="h-auto w-full rounded-2xl object-cover"/>:
<div className="grid grid-cols-2 gap-2.5 text-center text-[13px] font-bold">{['Siemens S7-200','Xinje PLC','Mitsubishi FX','Arduino + Modbus','HMI Panel','WINCC SCADA','Servo + Stepper','VFD Control'].map(e=><span key={e} className="rounded-xl bg-white/10 px-2 py-3">{e}</span>)}</div>}
<div className="mt-2 grid grid-cols-2 gap-2.5 text-center text-[13px] font-bold"><span className="rounded-xl bg-white/10 px-2 py-2.5">Project 30ක්</span><span className="rounded-xl bg-white/10 px-2 py-2.5">Physical Lab</span></div>
</div></div></section>

<section className="mx-auto max-w-6xl px-4 sm:px-6"><div className="grid grid-cols-2 gap-3 py-6 lg:grid-cols-4">
{[['සති 16','සතියට එක session එකක්'],['Physical Lab','Physical Lab එකේ ප්‍රායෝගික පුහුණුව'],['Project 30ක්','සෑම සතියෙම practical එකක්'],['Certificate එක','පාඨමාලාව අවසන් කළ පසු පිරිනැමේ']].map(([t,b])=><div key={t} className="rounded-2xl border border-[#DCE5DF] bg-white p-4"><p className="font-extrabold text-[#E85D00]">{t}</p><p className="mt-1 text-[13px] text-[#5B6B62]">{b}</p></div>)}
</div></section>

<section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
<h2 className="text-[clamp(1.55rem,6vw,2.3rem)] font-black">මෙම පාඨමාලාව කා සඳහාද?</h2>
<p className="mt-2 max-w-2xl leading-relaxed text-[#5B6B62]">මෙම පාඨමාලාව PLC පිළිබඳ පූර්ව දැනුමක් නොමැති සිසුන් සඳහා සකස් කර ඇත. Electrical basics වලින් ආරම්භ කර, ක්‍රමයෙන් PLC programming දක්වා විෂය කරුණු ඉගැන්වේ.</p>
<div className="mt-6 grid gap-4 sm:grid-cols-2">{LEARN.map(([t,x],i)=><article key={t} className="rounded-3xl border border-[#DCE5DF] bg-white p-5 sm:p-6"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF1E6] text-lg font-black text-[#E85D00]">{i+1}</span><h3 className="mt-4 text-lg font-extrabold">{t}</h3><p className="mt-1.5 leading-relaxed text-[#5B6B62]">{x}</p></article>)}</div>
</section>

<section id="syllabus" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-14">
<h2 className="text-[clamp(1.55rem,6vw,2.3rem)] font-black">සති 16ක පාඨමාලා සැලැස්ම</h2>
<p className="mt-2 text-[#5B6B62]">අදාළ සතිය තෝරාගත් විට එම සතියේ විෂය කරුණු සහ Lab project එක දැකගත හැකිය.</p>
<div className="mt-6 grid gap-3">{SYLLABUS.map(([w,t,badge,topics,lab],i)=>
<details key={w} open={i===0} className="group overflow-hidden rounded-2xl border border-[#DCE5DF] bg-white open:border-[#FF6A00]">
<summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3.5"><span className="flex h-10 min-w-[44px] shrink-0 items-center justify-center rounded-lg bg-[#FF6A00] text-[13px] font-extrabold text-white">{w}</span><span className="flex-1 font-bold">{t}</span><span className="hidden shrink-0 rounded-full bg-[#DCFCE7] px-2.5 py-1 text-[11px] font-bold text-[#166534] sm:inline">{badge}</span><span className="font-bold text-[#E85D00] transition-transform group-open:rotate-90">▶</span></summary>
<div className="px-4 pb-4 sm:pl-[72px]"><ul className="grid gap-1.5 text-[14.5px] leading-relaxed">{topics.map(x=><li key={x} className="flex gap-2"><span className="text-[#FF6A00]">•</span><span>{x}</span></li>)}</ul>
<div className="mt-3 rounded-lg border-l-4 border-[#FF6A00] bg-[#FFF7ED] p-3 text-sm"><b className="text-[#C2410C]">Lab:</b> {lab}</div></div></details>)}
</div></section>

<section className="bg-white py-10 sm:py-14"><div className="mx-auto max-w-6xl px-4 sm:px-6">
<h2 className="text-[clamp(1.55rem,6vw,2.3rem)] font-black">ප්‍රායෝගික Project 30</h2>
<p className="mt-2 max-w-2xl text-[#5B6B62]">න්‍යායාත්මක දැනුමට අමතරව, මෙම project 30ම Lab එකේ wire කර program කර ක්‍රියාත්මක කර බැලීමට අවස්ථාව ලැබේ.</p>
<div className="mt-6 grid gap-2.5 sm:grid-cols-2">{PROJECTS.map((x,i)=><div key={x} className="rounded-xl border border-[#E4EBE6] bg-[#F8FAF9] px-3.5 py-3 text-sm"><b className="text-[#E85D00]">{String(i+1).padStart(2,'0')}.</b> {x}</div>)}</div>
</div></section>

<section className="bg-[#0B3D2E] text-white"><div className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 sm:py-16">
<p className="inline-flex rounded-full bg-[#FF6A00]/20 px-3.5 py-1.5 text-sm font-extrabold text-[#FFB27A]">Beginners ලාට • Physical Lab • Project 30ක්</p>
<h2 className="mt-4 text-[clamp(1.7rem,7vw,2.6rem)] font-black leading-tight">Basic PLC Programming<br/>අදම ආසනය වෙන් කරගන්න</h2>
<p className="mx-auto mt-3 max-w-xl leading-relaxed text-white/80">සති 16ක් පුරා Siemens S7-200 සහ Xinje PLC මුල සිටම ඉගැන්වේ. පාඨමාලාව අවසානයේ Certificate එකක් ද පිරිනැමේ.</p>
{price>0&&<><p className="mt-6 text-sm font-semibold text-white/65">පාඨමාලා ගාස්තුව</p><p className="text-[clamp(2.4rem,10vw,3.6rem)] font-black leading-none text-[#FFB27A]">Rs. {price.toLocaleString()}</p></>}
<div className="mx-auto mt-7 max-w-xl text-left">{buttons}</div>
<p className="mt-8 text-sm text-white/50">Suma Automation • sumaautomation.lk</p>
</div></section>
</main>
<div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DCE5DF] bg-white/95 backdrop-blur md:hidden"><div className="flex items-center gap-2.5 px-3 py-2.5">
<div className="shrink-0 leading-tight"><p className="text-[17px] font-black">{price>0?'Rs. '+price.toLocaleString():'සති 16'}</p><p className="text-[11px] font-bold text-[#E85D00]">Physical Lab</p></div>
<a href={whatsapp} target="_blank" rel="noreferrer" className="flex min-h-[48px] flex-1 items-center justify-center rounded-xl bg-[#1FA855] px-2 text-sm font-extrabold text-white">WhatsApp</a>
<a href="#syllabus" className="flex min-h-[48px] flex-[1.25] items-center justify-center rounded-xl bg-[#FF6A00] px-2 text-sm font-extrabold text-white">Syllabus එක බලන්න</a>
</div></div>
</div>
);
}
