export const categories = [
  {id:1, name:"Student concerns", question:"Please tell me your name, the student's class and section, and the concern you would like to discuss."},
  {id:2, name:"Alumni and document requests", question:"Please tell me your name, graduation year, and the document you need."},
  {id:3, name:"Admissions", question:"Please tell me your name, the class you are seeking admission to, and your inquiry."},
  {id:4, name:"Fees and administration", question:"Please tell me your name, the relevant class if applicable, and your administrative inquiry."},
  {id:5, name:"Other inquiries", question:"Please tell me your name and briefly describe your inquiry. If it is urgent, please say so."}
];
export const greeting = "Namaskara! Thank you for calling Bapu School, Bengaluru. I am the school's automated assistant. Press 1 for student concerns, 2 for alumni and document requests, 3 for admissions, 4 for fees and administration, or 5 for other inquiries.";
export const closedMessage = "Thank you for calling Bapu School. Please visit the school office or call during office hours between 9 AM and 5 PM Indian Standard Time.";
export function officeOpen(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {timeZone:"Asia/Kolkata", hour:"2-digit", minute:"2-digit", hourCycle:"h23"}).formatToParts(date);
  const hour = Number(parts.find(p=>p.type==="hour").value);
  return hour >= 9 && hour < 17;
}
export function route({trust, date, override="auto"}) {
  const open = override==="open" || (override==="auto" && officeOpen(date));
  if (trust==="staff") return "staff";
  if (!open) return "closed";
  return "screen";
}
export function makeSummary({category, name, context, purpose}) {
  const clean = (s,max) => String(s || "").replace(/\s+/g," ").trim().slice(0,max);
  const issue = clean(purpose, 500);
  const shortened = issue.length>180 ? issue.slice(0,177).trimEnd()+"…" : issue;
  return {category: categories.find(c=>c.id===Number(category))?.name || "Other inquiries",
    name:clean(name,80)||"Not provided", context:clean(context,100)||"Not provided",
    purpose:shortened||"Not provided", method:"Rule-based preview"};
}
