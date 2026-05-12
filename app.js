
const quarterTopics = [
  'IT Fundamentals & Networking Foundations','Cybersecurity Foundations & Linux Basics','Programming & Network Models','Security Tools & Risk Basics',
  'Linux, Windows & Secure Networking','Databases, Web Systems & SOC Basics','Defensive Security & Incident Response','Cloud Security, Forensics & Risk',
  'Advanced Security Operations','Enterprise Defense & Monitoring','Governance, Risk & Compliance','Secure Architecture & IAM',
  'Penetration Testing & Secure Software','Capstone I Planning','Capstone II Build','Portfolio & Career Launch'
];
const firstNineTopics = ['What is Information Technology?','Computer Systems: Hardware, Software & OS','Operating Systems & File Systems','IT Fundamentals Review & Checkpoint','Networking Basics','IP Addresses & Network Devices','DNS & Internet Systems','Networking Review & Lab','Quarter 1 Review / Assessment'];
const weeks = Array.from({length:144}, (_,i)=>{
  const week=i+1, quarter=Math.ceil(week/9), semester=Math.ceil(quarter/2), qWeek=((week-1)%9)+1;
  const topic = week<=9 ? firstNineTopics[week-1] : quarterTopics[quarter-1];
  const pts = week===1?25:week===2?26:week===3?26:week===4?30:(qWeek===9?40:26);
  return {week, quarter, semester, qWeek, topic, pts};
});
const timeline = document.getElementById('quarterTimeline');
for(let q=1;q<=16;q++){
  const div=document.createElement('div'); div.className='q';
  div.innerHTML=`<strong>Quarter ${q}</strong><span>Semester ${Math.ceil(q/2)}<br>Weeks ${(q-1)*9+1}–${q*9}<br>${quarterTopics[q-1]}</span>`;
  timeline.appendChild(div);
}
const semesterFilter=document.getElementById('semesterFilter');
const quarterFilter=document.getElementById('quarterFilter');
for(let s=1;s<=8;s++) semesterFilter.innerHTML += `<option value="${s}">Semester ${s}</option>`;
for(let q=1;q<=16;q++) quarterFilter.innerHTML += `<option value="${q}">Quarter ${q}</option>`;
function render(){
  const sem=semesterFilter.value, q=quarterFilter.value, search=document.getElementById('searchBox').value.toLowerCase();
  const tbody=document.getElementById('weekTable'); tbody.innerHTML='';
  weeks.filter(w=>(sem==='all'||w.semester==sem)&&(q==='all'||w.quarter==q)&&w.topic.toLowerCase().includes(search)).slice(0,54).forEach(w=>{
    tbody.innerHTML += `<tr><td><span class="tag">Week ${w.week}</span><br>${w.pts} pts</td><td>Semester ${w.semester}<br>Quarter ${w.quarter}<br>Quarter Week ${w.qWeek}</td><td>${w.topic}</td><td>Reading • Assignment • Check-in/Lab • Quiz</td><td>Post Monday 8:00 AM<br>Due Friday 11:59 PM</td></tr>`;
  });
}
semesterFilter.addEventListener('change',render); quarterFilter.addEventListener('change',render); document.getElementById('searchBox').addEventListener('input',render); render();
