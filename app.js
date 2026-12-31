const mailItems=[
{id:1,name:"Алина Смирнова",email:"alina@studio.design",initials:"АС",avatar:"av-coral",subject:"Макеты главной страницы готовы ✨",preview:"Привет! Отправляю тебе обновлённые макеты...",time:"10:42",date:"Сегодня, 10:42",unread:true,starred:true,tags:["Работа"],body:"Привет, Константин!\n\nОтправляю тебе обновлённые макеты главной страницы. Постаралась сделать интерфейс легче, добавить больше воздуха и ярких акцентов.\n\nБуду рада услышать твои мысли!\n\nАлина"},
{id:2,name:"Команда Umnik",email:"team@umnik.app",initials:"U",avatar:"av-purple",subject:"Добро пожаловать в Umnik!",preview:"Ваше пространство готово. Начните с простого...",time:"09:18",date:"Сегодня, 09:18",unread:true,starred:false,tags:["Umnik"],body:"Привет!\n\nДобро пожаловать в Umnik — пространство, где почта, контакты, календарь и файлы собраны вместе. Это демонстрационное письмо интерфейса.\n\nКоманда Umnik"},
{id:3,name:"Михаил Орлов",email:"m.orlov@example.com",initials:"МО",avatar:"av-green",subject:"Встреча в четверг",preview:"Давай подтвердим время и обсудим детали...",time:"Вчера",date:"Вчера, 16:30",unread:true,starred:true,tags:["Личное"],body:"Привет! Давай подтвердим время встречи и обсудим детали проекта. Мне подходит вторая половина дня. Напиши, пожалуйста, как тебе удобнее.\n\nМихаил"},
{id:4,name:"Мария Кузнецова",email:"maria@creative.co",initials:"МК",avatar:"av-pink",subject:"Идеи для нового проекта",preview:"Собрала несколько референсов и мыслей...",time:"Вчера",date:"Вчера, 12:05",unread:true,starred:false,tags:["Идеи"],body:"Константин, привет! Собрала несколько референсов и мыслей для нового проекта. Мне кажется, можно сделать что-то очень интересное. Обсудим на созвоне?"},
{id:5,name:"Денис Петров",email:"denis@company.io",initials:"ДП",avatar:"av-blue",subject:"Документы по проекту",preview:"Все файлы собрал в одну папку, посмотри...",time:"Пн",date:"Понедельник, 15:20",unread:false,starred:true,tags:["Документы"],body:"Добрый день! Все файлы собрал в одну папку. Посмотри, пожалуйста, когда будет время. Если чего-то не хватает — дай знать.\n\nДенис"},
{id:6,name:"Sofia Design",email:"hello@sofiadesign.com",initials:"SD",avatar:"av-yellow",subject:"Вдохновение недели",preview:"Пять свежих идей, которые стоит сохранить...",time:"Пн",date:"Понедельник, 09:12",unread:false,starred:false,tags:["Рассылка"],body:"Пять свежих идей, которые стоит сохранить на этой неделе: цветовые сочетания, выразительные сетки, мягкие градиенты и немного смелости. Хорошей недели!"},
{id:7,name:"Алексей Волков",email:"alex@volkov.dev",initials:"АВ",avatar:"av-coral",subject:"Спасибо за обратную связь",preview:"Учёл все комментарии, обновлённую версию...",time:"Вс",date:"Воскресенье, 18:40",unread:false,starred:false,tags:["Работа"],body:"Спасибо за обратную связь! Учёл все комментарии, обновлённую версию пришлю завтра утром."},
{id:8,name:"Наталья",email:"natalia@example.com",initials:"Н",avatar:"av-green",subject:"Фотографии с выходных",preview:"Делюсь фотографиями, получилось очень...",time:"Вс",date:"Воскресенье, 11:24",unread:false,starred:true,tags:["Личное"],body:"Привет! Делюсь фотографиями с выходных — получилось очень здорово. Надеюсь, тебе понравятся!"},
{id:9,name:"Umnik Updates",email:"updates@umnik.app",initials:"U",avatar:"av-purple",subject:"Что нового в вашем пространстве",preview:"Небольшие улучшения, которые делают день...",time:"Сб",date:"Суббота, 10:00",unread:false,starred:false,tags:["Umnik"],body:"Мы продолжаем улучшать Umnik. Скоро здесь появятся календарь, контакты и удобное хранилище файлов."},
{id:10,name:"Ирина Белова",email:"irina@example.com",initials:"ИБ",avatar:"av-pink",subject:"План на январь",preview:"Подготовила список задач на начало года...",time:"Пт",date:"Пятница, 14:15",unread:false,starred:false,tags:["Планы"],body:"Подготовила список задач на начало года. Давай сверим приоритеты и распределим сроки."},
{id:11,name:"Павел",email:"pavel@example.com",initials:"П",avatar:"av-blue",subject:"Небольшой вопрос",preview:"Когда тебе будет удобно созвониться?",time:"Чт",date:"Четверг, 08:55",unread:false,starred:false,tags:["Личное"],body:"Привет! Когда тебе будет удобно созвониться?"},
{id:12,name:"Design Notes",email:"notes@design.example",initials:"DN",avatar:"av-yellow",subject:"Подборка красивых интерфейсов",preview:"Сохранил несколько интересных примеров...",time:"Ср",date:"Среда, 17:45",unread:false,starred:false,tags:["Вдохновение"],body:"Сохранил несколько интересных примеров интерфейсов. Посмотри, когда будет минутка."}
];
let activeFolder="inbox",selectedId=null,searchText="",newestFirst=true;
const list=document.getElementById("mailList"),detail=document.getElementById("mailDetail"),labels={inbox:"Входящие",starred:"Избранное",sent:"Отправленные",drafts:"Черновики",archive:"Архив",spam:"Спам",contacts:"Контакты",calendar:"Календарь",files:"Файлы"};
function esc(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function visible(){let a=mailItems.filter(m=>activeFolder==="starred"?m.starred:activeFolder==="sent"?m.sent:activeFolder==="drafts"?m.draft:activeFolder==="archive"?m.archived:activeFolder==="spam"?m.spam:activeFolder==="inbox"?!m.sent&&!m.archived&&!m.spam:true);if(searchText){let q=searchText.toLowerCase();a=a.filter(m=>[m.name,m.email,m.subject,m.preview].join(" ").toLowerCase().includes(q));}return newestFirst?a:a.slice().reverse();}
function renderList(){let a=visible();document.getElementById("mailTotal").textContent=a.length+" писем";list.innerHTML=a.length?a.map(m=>'<button class="mail-row '+(m.unread?"unread ":"")+(m.id===selectedId?"selected":"")+'" data-id="'+m.id+'"><span class="sender-avatar '+m.avatar+'">'+esc(m.initials)+'</span><span class="mail-main"><span class="mail-line"><span class="sender">'+esc(m.name)+'</span><span class="mail-time">'+esc(m.time)+'</span></span><span class="subject">'+esc(m.subject)+'</span><span class="preview">'+esc(m.preview)+'</span><span class="mail-tags">'+m.tags.map(t=>'<span class="tag '+(t==="Личное"?"green":t==="Рассылка"?"orange":"")+'">'+esc(t)+'</span>').join("")+'</span></span><span class="star-btn '+(m.starred?"on":"")+'" data-star="'+m.id+'">'+(m.starred?"★":"☆")+'</span></button>').join(""):'<div class="no-results">Здесь пока ничего нет 🌱</div>';}
function renderDetail(){let m=mailItems.find(x=>x.id===selectedId);if(!m){detail.className="mail-detail empty-detail";detail.innerHTML='<div class="empty-art"><div class="art-circle">✉</div><span class="art-star star-one">✦</span><span class="art-star star-two">✳</span></div><h3>Выберите письмо</h3><p>Откройте письмо, чтобы прочитать его здесь.</p>';return;}m.unread=false;detail.className="mail-detail";detail.innerHTML='<div class="detail-head"><h3 class="detail-subject">'+esc(m.subject)+'</h3><div class="detail-actions"><button data-detail-star="'+m.id+'">'+(m.starred?"★":"☆")+'</button><button data-archive="'+m.id+'">▱</button><button data-delete="'+m.id+'">⌫</button></div></div><div class="detail-sender"><span class="sender-avatar '+m.avatar+'">'+esc(m.initials)+'</span><div><b>'+esc(m.name)+'</b><small>'+esc(m.email)+' · '+esc(m.date)+'</small></div></div><div class="detail-body">'+esc(m.body)+'</div><button class="reply-btn" id="replyBtn">↶ Ответить</button>';renderList();}
function toast(s){let t=document.getElementById("toast");t.textContent=s;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2500);}
function folder(f){activeFolder=f;selectedId=null;document.querySelectorAll(".nav-item[data-folder]").forEach(b=>b.classList.toggle("active",b.dataset.folder===f));document.getElementById("crumbTitle").textContent=labels[f];document.getElementById("listHeading").textContent=labels[f];document.getElementById("pageTitle").textContent=f==="inbox"?"Доброе утро, Константин ✦":labels[f];document.getElementById("pageSubtitle").textContent=f==="inbox"?"Вот что происходит в вашей почте сегодня.":"Ваше пространство Umnik — "+labels[f].toLowerCase()+".";renderList();renderDetail();if(["contacts","calendar","files"].includes(f))toast("Раздел «"+labels[f]+"» скоро появится в Umnik");}
document.querySelectorAll(".nav-item[data-folder]").forEach(b=>b.addEventListener("click",()=>{folder(b.dataset.folder);document.getElementById("sidebar").classList.remove("open");}));
list.addEventListener("click",e=>{let s=e.target.closest("[data-star]");if(s){e.stopPropagation();let m=mailItems.find(x=>x.id===+s.dataset.star);m.starred=!m.starred;renderList();return;}let r=e.target.closest("[data-id]");if(r){selectedId=+r.dataset.id;renderDetail();}});
detail.addEventListener("click",e=>{let s=e.target.closest("[data-detail-star]");if(s){let m=mailItems.find(x=>x.id===+s.dataset.detailStar);m.starred=!m.starred;renderDetail();}let a=e.target.closest("[data-archive]");if(a){mailItems.find(x=>x.id===+a.dataset.archive).archived=true;selectedId=null;renderList();renderDetail();toast("Письмо перемещено в архив");}let d=e.target.closest("[data-delete]");if(d){mailItems.find(x=>x.id===+d.dataset.delete).spam=true;selectedId=null;renderList();renderDetail();toast("Письмо перемещено в спам");}if(e.target.closest("#replyBtn"))openCompose(mailItems.find(x=>x.id===selectedId));});
document.getElementById("searchInput").addEventListener("input",e=>{searchText=e.target.value.trim();renderList();});
document.getElementById("sortBtn").addEventListener("click",()=>{newestFirst=!newestFirst;document.getElementById("sortBtn").textContent=newestFirst?"Сначала новые⌄":"Сначала старые⌄";renderList();});
document.getElementById("filterBtn").addEventListener("click",()=>toast("Фильтры писем скоро появятся"));
const modal=document.getElementById("composeModal");function openCompose(reply){modal.classList.add("open");modal.setAttribute("aria-hidden","false");if(reply){document.getElementById("toInput").value=reply.email;document.getElementById("subjectInput").value=reply.subject.startsWith("Re:")?reply.subject:"Re: "+reply.subject;document.getElementById("bodyInput").value="\n\n——\n"+reply.body;}else document.getElementById("composeForm").reset();setTimeout(()=>document.getElementById("toInput").focus(),50);}
function closeCompose(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");}
document.getElementById("composeBtn").addEventListener("click",()=>openCompose());document.getElementById("closeCompose").addEventListener("click",closeCompose);modal.addEventListener("click",e=>{if(e.target===modal)closeCompose();});
document.getElementById("composeForm").addEventListener("submit",e=>{e.preventDefault();let to=document.getElementById("toInput").value,subject=document.getElementById("subjectInput").value,body=document.getElementById("bodyInput").value;mailItems.unshift({id:Math.max(...mailItems.map(m=>m.id))+1,name:to,email:to,initials:to.slice(0,2).toUpperCase(),avatar:"av-purple",subject,preview:body.slice(0,75),time:"Сейчас",date:"Сегодня, сейчас",unread:false,starred:false,sent:true,tags:["Отправлено"],body});closeCompose();folder("sent");selectedId=mailItems[0].id;renderDetail();toast("Письмо добавлено в «Отправленные» (демо)");});
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));document.getElementById("profileBtn").addEventListener("click",()=>toast("Профиль @konstantin"));
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();document.getElementById("searchInput").focus();}if(e.key==="Escape")closeCompose();});

// Live inbox sync: asks the Umnik backend for new messages every 1–5 seconds.
// This is a real backend contract, not a fake local message generator.
let inboxCursor = new Date().toISOString();
let inboxSyncStopped = false;
let inboxSyncTimer = null;
const INBOX_SYNC_MIN_MS = 1000;
const INBOX_SYNC_MAX_MS = 5000;

function normalizeIncomingMessage(raw) {
  if (!raw || raw.id == null || !raw.from_email || !raw.subject) return null;
  const sender = raw.from_name || raw.from_email;
  const initials = sender.trim().split(/\s+/).slice(0, 2).map(part => part[0] || "").join("").toUpperCase() || "U";
  const receivedAt = raw.received_at ? new Date(raw.received_at) : new Date();
  return {
    id: String(raw.id), name: sender, email: raw.from_email, initials, avatar: "av-purple",
    subject: raw.subject, preview: raw.preview || String(raw.body || "").slice(0, 90),
    time: receivedAt.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
    date: receivedAt.toLocaleString("ru-RU"), unread: true, starred: false, tags: ["Новое"],
    body: raw.body || "", receivedAt: receivedAt.toISOString()
  };
}

async function syncIncomingMail() {
  if (inboxSyncStopped) return;
  if (document.hidden) return scheduleInboxSync();
  try {
    const response = await fetch("/api/mail/inbox?after=" + encodeURIComponent(inboxCursor), {
      method: "GET", credentials: "same-origin",
      headers: { "Accept": "application/json" }, cache: "no-store"
    });
    if (response.status === 401) {
      inboxSyncStopped = true;
      toast("Войдите в Umnik, чтобы получать письма");
      return;
    }
    if (!response.ok) throw new Error("Inbox sync failed: " + response.status);
    const payload = await response.json();
    const incoming = Array.isArray(payload.messages) ? payload.messages : [];
    let added = 0;
    for (const raw of incoming) {
      const message = normalizeIncomingMessage(raw);
      if (!message || mailItems.some(existing => String(existing.id) === message.id)) continue;
      mailItems.unshift(message);
      added++;
      if (message.receivedAt > inboxCursor) inboxCursor = message.receivedAt;
    }
    if (payload.next_cursor) inboxCursor = payload.next_cursor;
    if (added) {
      renderList();
      toast(added === 1 ? "Пришло новое письмо" : "Новых писем: " + added);
    }
  } catch (error) {
    console.debug("Umnik inbox sync unavailable; retrying.", error);
  }
  scheduleInboxSync();
}

function scheduleInboxSync() {
  if (inboxSyncStopped) return;
  clearTimeout(inboxSyncTimer);
  const delay = INBOX_SYNC_MIN_MS + Math.floor(Math.random() * (INBOX_SYNC_MAX_MS - INBOX_SYNC_MIN_MS + 1));
  inboxSyncTimer = setTimeout(syncIncomingMail, delay);
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && !inboxSyncStopped) {
    clearTimeout(inboxSyncTimer);
    syncIncomingMail();
  }
});
scheduleInboxSync();
