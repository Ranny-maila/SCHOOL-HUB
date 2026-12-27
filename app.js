import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const $=s=>document.querySelector(s);let role="super_admin",page="Muhtasari";
const menus={super_admin:["Muhtasari","Shule","Mikoa na Wilaya","Watumiaji","Ripoti za Taifa","Matangazo","SchoolHub AI"],regional_admin:["Muhtasari","Shule za Mkoa","Wilaya","Ripoti za Mkoa","Matangazo"],district_admin:["Muhtasari","Shule za Wilaya","Walimu na Wanafunzi","Ripoti za Wilaya","Matangazo"],school_admin:["Muhtasari","Wanafunzi","Walimu","Madarasa","Mitihani","Matangazo","Mahudhurio","Ripoti"],teacher:["Muhtasari","Madarasa Yangu","Tengeneza Mtihani","Mitihani","Matangazo","SchoolHub AI"],parent:["Muhtasari","Matokeo ya Mtoto","Mahudhurio","Mitihani ya Kupakua","Matangazo","SchoolHub AI"],student:["Muhtasari","Matokeo Yangu","Mitihani","Assignments","SchoolHub AI"]};
const schools=[["Tanga Secondary School","Tanga","Tanga","Active"],["Mbeya High School","Mbeya","Mbeya","Active"],["Mwanza Primary School","Mwanza","Ilemela","Pending"]];
const notices=[["Ratiba ya mitihani","Ratiba ya mitihani ya mwisho wa muhula imetangazwa."],["Mkutano wa wazazi","Mkutano wa wazazi utafanyika wiki ijayo."],["Mabadiliko ya ratiba","Tafadhali zingatia ratiba mpya ya vipindi."]];
function toast(s){$("#toast").textContent=s;$("#toast").style.display="block";setTimeout(()=>$("#toast").style.display="none",2500)}
function table(h,rows){return `<table><thead><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table>`}
function intro(t,d,btn=""){return `<div class="intro"><div><h2>${t}</h2><p>${d}</p></div>${btn}</div>`}
function stats(a){return `<div class="stats">${a.map(x=>`<div class="stat"><small>${x[0]}</small><strong>${x[1]}</strong><small>${x[2]}</small></div>`).join("")}</div>`}
function noticeList(){return notices.map(n=>`<div class="notice"><b>${n[0]}</b><p>${n[1]}</p></div>`).join("")}
function dashboard(){if(role==="parent")return `${intro("Parent Portal","Fuatilia maendeleo ya mtoto wako.")}${stats([["Watoto","1","Akaunti iliyounganishwa"],["Mahudhurio","94%","Mwezi huu"],["Wastani wa matokeo","78%","Muhula huu"],["Mitihani mipya","3","Inapatikana"]])}<div class="grid"><div class="panel"><h3>Matokeo ya mtoto · Sample</h3>${table(["Somo","Alama","Daraja"],[["Mathematics","82/100","A"],["English","74/100","B"],["Biology","79/100","B"]])}</div><div class="panel"><h3>Matangazo ya shule</h3>${noticeList()}</div></div>`;
if(role==="teacher")return `${intro("Teacher Workspace","Tengeneza mitihani, tathmini na matangazo.",'<button class="btn" data-page="Tengeneza Mtihani">＋ Tengeneza mtihani</button>')}${stats([["Madarasa","4","Unayofundisha"],["Mitihani","12","Iliyowekwa"],["Assignments","8","Zinazoendelea"],["Wanafunzi","146","Sample"]])}<div class="grid"><div class="panel"><h3>Shughuli za mwalimu</h3><p class="muted">Tengeneza mtihani · Ingiza matokeo · Chapisha tangazo.</p></div><div class="ai"><h3>✧ SchoolHub AI</h3><p>Tengeneza maswali na lesson plans, kisha kagua kabla ya kuchapisha.</p><button class="btn" data-page="SchoolHub AI">Fungua AI</button></div></div>`;
if(role==="student")return `${intro("Student Portal","Jifunze na fuatilia maendeleo yako.")}${stats([["Wastani","78%","Muhula huu"],["Mahudhurio","96%","Mwezi huu"],["Assignments","2","Zinazosubiri"],["Mitihani","4","Iliyowekwa"]])}<div class="ai"><h3>✧ AI Tutor</h3><p>Uliza swali na upate maelezo hatua kwa hatua.</p><button class="btn" data-page="SchoolHub AI">Muulize AI Tutor</button></div>`;
return `${intro("Muhtasari wa SchoolHub","National School Management Platform.",'<button class="btn" data-page="Sajili shule">＋ Sajili shule</button>')}${stats([["Shule zilizosajiliwa","2,458","Sample data"],["Wanafunzi","1.2M","Sample data"],["Walimu","68,420","Sample data"],["Mikoa","26","Tanzania"]])}<div class="grid"><div class="panel"><h3>Shule zilizosajiliwa hivi karibuni</h3>${table(["Shule","Mkoa","Wilaya","Hali"],schools.map(s=>[s[0],s[1],s[2],`<span class="pill ${s[3]==="Pending"?"pending":""}">${s[3]}</span>`]))}</div><div class="panel"><h3>Matangazo ya hivi karibuni</h3>${noticeList()}</div></div>`}
function schoolPage(){return `${intro("Usimamizi wa shule","Usajili wa shule unasimamiwa na Super Admin Mkuu.",'<button class="btn" data-page="Sajili shule">＋ Sajili shule</button>')}<div class="panel">${table(["Jina la shule","Mkoa","Wilaya","Hali"],schools.map(s=>[...s.slice(0,3),`<span class="pill">${s[3]}</span>`]))}</div>`}
function schoolForm(){return `${intro("Sajili shule mpya","Jaza taarifa za shule.")}<div class="panel"><form id="schoolForm" class="form"><div class="field"><label>Jina la shule</label><input required placeholder="Jina kamili"></div><div class="field"><label>Aina ya shule</label><select><option>Primary</option><option>Secondary</option><option>Combined</option></select></div><div class="field"><label>Mkoa</label><input required></div><div class="field"><label>Wilaya</label><input required></div><div class="field"><label>Email</label><input type="email"></div><div class="field"><label>Simu</label><input></div><div class="field full"><label>Anwani</label><textarea></textarea></div><div class="field full"><button class="btn">Hifadhi (demo)</button></div></form></div>`}
function examForm(){return `${intro("AI Exam Generator","Tengeneza rasimu ya mtihani. Mwalimu lazima aikague kabla ya kuchapisha.")}<div class="panel"><form id="examForm" class="form"><div class="field"><label>Somo</label><input id="subject" required placeholder="Biology"></div><div class="field"><label>Darasa</label><select id="grade"><option>Standard VII</option><option>Form I</option><option>Form II</option><option>Form III</option><option>Form IV</option><option>Form V</option><option>Form VI</option></select></div><div class="field"><label>Mada</label><input id="topic" required placeholder="Cell structure"></div><div class="field"><label>Ugumu</label><select id="level"><option>Rahisi</option><option>Wastani</option><option>Changamoto</option></select></div><div class="field"><label>Aina ya maswali</label><select id="type"><option>Mchanganyiko</option><option>Multiple choice</option><option>Maswali mafupi</option><option>Insha</option></select></div><div class="field"><label>Idadi ya maswali</label><input id="count" type="number" min="1" max="50" value="10"></div><div class="field full"><button class="btn">Tengeneza rasimu ya mfano</button></div></form><div id="draft"></div></div>`}
function aiPage(){return `${intro("SchoolHub AI","AI Assistant kwa walimu, wanafunzi, wazazi na wasimamizi.")}<div class="grid"><div class="ai"><h3>✧ SchoolHub AI Assistant</h3><p>Uliza kuhusu masomo, mitihani, lesson plans au maendeleo ya mwanafunzi.</p><div class="chat" id="chat"><div class="bubble">Habari! Mimi ni SchoolHub AI. Naweza kukusaidia nini leo?</div><div class="chatline"><input id="question" placeholder="Andika swali lako..."><button class="btn" id="send">Tuma</button></div></div></div><div class="panel"><h3>Uwezo wa AI</h3><p class="muted">AI Exam Generator · AI Tutor · Lesson plans · Uchambuzi wa ufaulu.</p><p class="muted">Toleo hili lina majibu ya demo. Unganisha Edge Function na AI API kwa majibu halisi.</p></div></div>`}
function render(){let items=menus[role];$("#nav").innerHTML=items.map(x=>`<button class="nav ${page===x?"active":""}" data-page="${x}">${x}</button>`).join("");$("#heading").textContent=page;let html=page==="Muhtasari"?dashboard():["Shule","Shule za Mkoa","Shule za Wilaya"].includes(page)?schoolPage():page==="Sajili shule"?schoolForm():page==="Tengeneza Mtihani"?examForm():page==="SchoolHub AI"?aiPage():page.includes("Matangazo")?`${intro(page,"Matangazo ya shule") }<div class="panel">${noticeList()}</div>`:page.includes("Matokeo")?`${intro(page,"Matokeo ya mwanafunzi · Sample data")}<div class="panel">${table(["Somo","Alama","Daraja"],[["Mathematics","82","A"],["English","74","B"],["Biology","79","B"]])}</div>`:`${intro(page,"Sehemu hii itaunganishwa na database na ruhusa za watumiaji.")}<div class="panel"><p class="muted">Muundo wa kipengele hiki umeandaliwa kwa hatua inayofuata ya development.</p></div>`;$("#app").innerHTML=html;document.querySelectorAll("[data-page]").forEach(b=>b.onclick=()=>{page=b.dataset.page;render()});if($("#schoolForm"))$("#schoolForm").onsubmit=e=>{e.preventDefault();toast("Demo tu: Supabase haijaunganishwa bado.")};if($("#examForm"))$("#examForm").onsubmit=e=>{e.preventDefault();$("#draft").innerHTML=`<div class="notice"><b>Rasimu: ${$("#subject").value} · ${$("#grade").value}</b><p>Mada: ${$("#topic").value} · Maswali ${$("#count").value}. AI draft — mwalimu lazima ahakiki maswali na marking scheme.</p><ol><li>Eleza dhana kuu ya ${$("#topic").value}.</li><li>Taja vipengele vitatu vinavyohusiana na mada hii.</li><li>Toa mfano wa matumizi yake.</li></ol><span class="pill pending">Inasubiri mapitio ya mwalimu</span></div>`};if($("#send"))$("#send").onclick=send; if($("#question"))$("#question").onkeydown=e=>{if(e.key==="Enter")send()}}
function send(){let i=$("#question"),c=$("#chat");if(!i.value.trim())return;let u=document.createElement("div");u.className="bubble user";u.textContent=i.value;c.insertBefore(u,c.querySelector(".chatline"));let a=document.createElement("div");a.className="bubble";a.textContent="Hili ni toleo la demo. Unganisha Supabase Edge Function na AI provider ili kupata majibu halisi. Usitume taarifa binafsi za mwanafunzi kwenye huduma isiyoidhinishwa.";c.insertBefore(a,c.querySelector(".chatline"));i.value=""}
const supabase = createClient(window.SCHOOLHUB_SUPABASE_URL, window.SCHOOLHUB_SUPABASE_ANON_KEY);
let currentSession = null;
let currentProfile = null;

function authMessage(message, isError = true) {
  const box = $("#authMessage");
  if (!box) return;
  box.textContent = message;
  box.className = isError ? "auth-message error" : "auth-message success";
  box.hidden = false;
}

async function showAuthenticatedApp(session) {
  currentSession = session;
  if (!session) {
    currentProfile = null;
    $("#authGate").hidden = false;
    $(".layout").hidden = true;
    return;
  }
  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, role, school_id, region_id, district_id")
    .eq("id", session.user.id)
    .maybeSingle();

  if (error || !data) {
    await supabase.auth.signOut();
    authMessage("Akaunti hii haina profile ya SchoolHub. Wasiliana na Super Admin.");
    return;
  }

  const allowedRoles = ["super_admin", "regional_admin", "district_admin", "school_admin", "teacher", "parent", "student"];
  if (!allowedRoles.includes(data.role)) {
    await supabase.auth.signOut();
    authMessage("Role ya akaunti haijatambuliwa kwenye SchoolHub.");
    return;
  }

  currentProfile = data;
  role = data.role;
  $("#accountName").textContent = data.full_name || session.user.email;
  $("#accountRole").textContent = data.role.replaceAll("_", " ");
  $("#authGate").hidden = true;
  $(".layout").hidden = false;
  page = "Muhtasari";
  render();
}

$("#loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = $("#loginButton");
  button.disabled = true;
  button.textContent = "Inaingia...";
  $("#authMessage").hidden = true;
  const email = $("#loginEmail").value.trim();
  const password = $("#loginPassword").value;
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) authMessage("Imeshindikana kuingia. Hakiki email na password kisha ujaribu tena.");
  button.disabled = false;
  button.textContent = "Ingia kwenye mfumo";
});

$("#forgotPassword").addEventListener("click", async () => {
  const email = $("#loginEmail").value.trim();
  if (!email) {
    authMessage("Andika email yako kwanza, kisha bonyeza Umesahau password.");
    return;
  }
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: window.location.origin
  });
  if (error) authMessage("Imeshindikana kutuma kiungo cha kubadilisha password.");
  else authMessage("Kama email imesajiliwa, utapokea kiungo cha kubadilisha password.", false);
});

$("#logoutButton").addEventListener("click", async () => {
  await supabase.auth.signOut();
});

$("#menu").onclick=()=>$("#sidebar").classList.toggle("open");
$("#year").textContent=new Date().getFullYear();

supabase.auth.getSession().then(({ data }) => showAuthenticatedApp(data.session));
supabase.auth.onAuthStateChange((_event, session) => {
  showAuthenticatedApp(session);
});

if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));