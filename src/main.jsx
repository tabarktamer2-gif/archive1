import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BookOpen, ArrowLeft, ArrowUpLeft, Users, Layers, Play, Image as ImageIcon, FileText, Gamepad2, Globe, Search, Menu, X, ChevronDown, ExternalLink, Download, Sparkles, GraduationCap, Film, Presentation, ArrowRight } from 'lucide-react';
import assets from './assets.json';
import './style.css';
import './theme.css';

const teams = [
 {id:'team-01-kwl', no:'01', name:'استراتيجية KWL', title:'KWL Teaching Strategy', description:'مشروع تطبيقي لاستراتيجية KWL، مع لعبة أسئلة تعليمية ومواد العرض والتوثيق.', members:['محمد السيد','أنس محمود','إبراهيم حمدينو','مودة الجمل','سما الصياد','ميرهان أحمد','ملك وليد','مريم محمود'], count:8, strategy:'KWL', ready:true},
 {id:'team-02-fishbowl', no:'02', name:'استراتيجية حوض السمك', title:'Fishbowl Strategy', description:'مساحة مخصصة لعرض تطبيق استراتيجية حوض السمك ومواد المشروع.', members:[
  {number:'01',name:'آية هشام الشرقاوى',role:'شرح وتطبيق'},
  {number:'02',name:'آلاء عزت الشحات',role:'شرح وتطبيق'},
  {number:'03',name:'ضحى الغريب أبو القاسم',role:'تطبيق وعرض الأسئلة'},
  {number:'04',name:'بسملة محمد عبدالعزيز',role:'روبيرق، تنفيذ وعمل هدايا'},
  {number:'05',name:'تسنيم أحمد عبد الهادي',role:'شرح وتطبيق'},
  {number:'06',name:'سارة ابراهيم المتولي',role:'تطبيق'},
  {number:'07',name:'مروة محمد عوض',role:'شرح وتنفيذ وعمل ويب سايت وعمل الباوربوينت'},
  {number:'08',name:'مريم هشام هاشم',role:'شرح وتنفيذ وعمل الويب سايت'},
  {number:'09',name:'ميرنا محمد ابراهيم',role:'تطبيق'},
  {number:'10',name:'هدى الرفاعي محمد الغريب الجمل',role:'تطبيق'}
 ], count:10, strategy:'Fishbowl', ready:true},
 {id:'team-03-flipped', no:'03', name:'استراتيجية الصف المقلوب', title:'Flipped Classroom', description:'مشروع الصف المقلوب، يضم ملفات العرض ومواد مرئية وملف HTML.', members:['محمود أيمن أبو العز','محمود محمد المنزلاوي','محمد حلمي أبو سمره','عبدالله محمود محمد','عبد الرحمن إبراهيم متولي','آية عاطف الصياد','روان أحمد فوده','فاتن ذكي محمد','منة محمد حمدون','حسناء محمد ماضي','هاجر ضياء الدين خضر','نيرة علاء الدين','نرمين السعيد عيسى','آية عوض إبراهيم','شهد إبراهيم شاهين','مريم أحمد الشربيني'], count:16, strategy:'Flipped Classroom', ready:true},
 {id:'team-04-think-pair-share', no:'04', name:'استراتيجية فكر – زاوج – شارك', title:'Think – Pair – Share', description:'مشروع تعليمي يضم منصة الفضاء التفاعلية وملفات العرض والتوثيق.', members:['يمني انور انور النمر','مريم خالد طه','ندى نبيل الزيني','شاهنده تامر منصف عبد المجيد','رحمه سيد عبد الدايم عثمان','شيماء لطفي الرفاعي العطوي','مريم إبراهيم إبراهيم مجاهد','جنه وائل المصري','آلاء أسامه الشرييني زاهر','شهد هاني شولح','جاسمين هاني الخضري','حنين ابراهيم الديك','مي ياسر معتمد المرسي','ميرام حسني نبهان','حنين محمود العوادي','هبه الله محمد شعيب'], count:16, strategy:'Think – Pair – Share', ready:true},
 {id:'team-05', no:'05', name:'تطبيق استراتيجية فكر – زاوج – شارك', title:'Think – Pair – Share', description:'تطبيق لاستراتيجية فكر – زاوج – شارك يضم عرض الفريق وتسجيلًا مرئيًا وقائمة الأعضاء.', members:['رولا محمد السعيد','رنيم اشرف ابو حسن','جنه وليد داود','امنيه اشرف عز الدين','اسراء عمر حنفي','مريم عبده عامر','ادهم عبدالحميد','سميه ابوعلي'], count:8, strategy:'Think – Pair – Share', ready:true},
 {id:'team-06', no:'06', name:'استراتيجية التعليم الإلكتروني', title:'E-Learning', description:'مشروع تعليمي عن استراتيجية التعليم الإلكتروني، يضم عرضًا تقديميًا وتجربة تفاعلية وتحديات ومواد مرئية.', members:['مؤمن طارق عبدالله عمر','محمد رجب مصطفي عبده','إياد بدوي بدوي الخياط','دنيا محفوظ عبدالغني','وسام سامح الجوجري','ندى عاطف عبدالمقصود','هايدي حسن حسن البنا','يمني خالد أحمد عرنوس','منه الله إبراهيم ابراهيم بدوي'], count:9, strategy:'E-Learning', ready:true},
 {id:'team-07', no:'07', name:'EduCity | مدينة التعليم', title:'EduCity: رحلة إنقاذ مدينة التعليم', description:'لعبة تعليمية تفاعلية تحوّل مراجعة المنهج إلى رحلة استكشاف وتحديات في مدينة المعرفة، مع اختبار نهائي.', members:['تبارك تامر إبراهيم زهران','أمل أشرف بدر','رحمة السعيد شريف','ريم عبدالعليم الطهراني','حنين صابر الشبراوي','منة الله محمد مجاهد'], count:6, strategy:'EduCity', ready:true}
];
const typeLabel = {'.jpeg':'صور','.jpg':'صور','.png':'صور','.mp4':'فيديو','.pdf':'PDF','.pptx':'PowerPoint','.ppt':'PowerPoint','.html':'تجربة تفاعلية','.docx':'ملف أسماء','.css':'ملف تنسيق','.js':'ملف برمجي'};
const isImage=f=>['.jpg','.jpeg','.png','.webp'].includes(f.type);
const isVideo=f=>f.type==='.mp4';
const exhibitionStats=[
 {value:7,label:'استراتيجيات',Icon:Layers},
 {value:73,label:'الطلاب المشاركون',Icon:GraduationCap},
 {value:7,label:'عدد التيمات',Icon:Users}
];
const strategyAliases={
 'thinkpairshare':'think-pair-share',
 'فكرزاوجشارك':'think-pair-share',
 'فكروشارك':'think-pair-share'
};
const arabicDigits='٠١٢٣٤٥٦٧٨٩';
const normalizeStrategy=value=>String(value||'').toLocaleLowerCase().normalize('NFKD').replace(/[\u064B-\u065F\u0670]/g,'').replace(/[^a-z0-9\u0600-\u06FF]/gi,'');
function strategyKeyFor(team){
 const normalized=normalizeStrategy(team.strategy);
 if(['قريبا','comingsoon'].includes(normalized))return `team:${team.id}`;
 return strategyAliases[normalized]||normalized||`team:${team.id}`;
}
function filteredTeams(query){
 if(!query.trim())return teams;
 const normalizedQuery=normalizeStrategy(query);
 if(!normalizedQuery)return teams;
 const matchingKeys=new Set(teams.filter(team=>{
  const extraStrategyTerms=strategyKeyFor(team)==='think-pair-share'?'فكر زاوج شارك فكر وشارك think pair share':'';
  const searchText=normalizeStrategy([team.name,team.title,team.strategy,team.description,extraStrategyTerms].join(' '));
  return searchText.includes(normalizedQuery);
 }).map(strategyKeyFor));
 return teams.filter(team=>matchingKeys.has(strategyKeyFor(team)));
}
function groupTeamsByStrategy(teamList){
 const groups=new Map();
 teamList.forEach(team=>{
  const key=strategyKeyFor(team);
  if(!groups.has(key))groups.set(key,{key,teams:[]});
  groups.get(key).teams.push(team);
 });
 return Array.from(groups.values());
}
const toArabicDigits=value=>String(value).replace(/^0+(?=\d)/,'').replace(/\d/g,digit=>arabicDigits[Number(digit)]);
function filesFor(team){return assets[team.id]||[]}
function App(){
 const [page,setPage]=useState('home'),[active,setActive]=useState(teams[0]),[query,setQuery]=useState(''),[mobile,setMobile]=useState(false),[lightbox,setLightbox]=useState(null);
 const go=(p,t)=>{if(t)setActive(t);setPage(p);setMobile(false);window.scrollTo({top:0,behavior:'smooth'});};
 const openGallery=()=>{setQuery('');go('gallery');};
 useEffect(()=>{const onKey=e=>{if(e.key==='Escape')setLightbox(null)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[]);
 const filtered=filteredTeams(query);
 return <><header className="nav"><button className="brand" onClick={()=>go('home')}><span className="brandmark"><BookOpen size={19}/></span><span><b>CLASS ARCHIVE</b><small>معرض رقمي جامعي • إصدار الفرقة الثالثة ٢٠٢٦</small></span></button><button className="menuBtn" onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button><nav className={mobile?'open':''}><button className={page==='home'?'active':''} onClick={()=>go('home')}><span>الرئيسية</span><small>Home</small></button><button className={page==='gallery'?'active':''} onClick={openGallery}><span>معرض المشاريع</span><small>Gallery</small></button><button className={page==='memories'?'active':''} onClick={()=>go('memories')}><span>ذكريات الدفعة</span><small>Memories</small></button><button className={page==='about'?'active':''} onClick={()=>go('about')}><span>عن الأرشيف</span><small>About</small></button></nav><form className="navSearch" onSubmit={e=>{e.preventDefault();go('gallery')}}><input aria-label="Search projects" value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث في المشاريع... / Search..."/><button type="submit" aria-label="Search"><Search size={17}/></button></form></header>
 {page==='home'&&<Home go={go}/>}
 {page==='gallery'&&<Gallery go={go} filtered={filtered} query={query} setQuery={setQuery}/>}
 {page==='team'&&<PortfolioTeamMenu activeTeam={active} onSelect={team=>go('team',team)}/>}
 {page==='team'&&<TeamPage key={active.id} team={active} go={go} lightbox={setLightbox}/>}
 {page==='memories'&&<Memories go={go} setLightbox={setLightbox}/>}
 {page==='about'&&<AboutPage go={go} setQuery={setQuery}/>}
 {lightbox&&<div className={typeof lightbox==='object'?'lightbox memoryLightbox':'lightbox'} onClick={()=>setLightbox(null)} role="dialog" aria-modal="true">
  <button className="close" aria-label="إغلاق"><X/></button>
  {typeof lightbox==='object'?<>
   <figure onClick={e=>e.stopPropagation()}>
    <img src={lightbox.src} alt={lightbox.title}/>
    <figcaption><h2>{lightbox.title}</h2><p>{lightbox.comment}</p></figcaption>
   </figure>
  </>:<img src={lightbox} alt="معاينة الصورة"/>}
 </div>}
 <footer><div className="footerBrand"><BookOpen/> CLASS ARCHIVE</div><p>من المعرفة إلى الإبداع، ومن الفكرة إلى التأثير.</p><small>الفرقة الثالثة ٢٠٢٦ · قسم إعداد معلم حاسب آلي</small></footer>
 </>;
}
function Home({go}){
 const [shown,setShown]=useState(false);
 useEffect(()=>{const t=setTimeout(()=>setShown(true),250);return()=>clearTimeout(t)},[]);
 return <main className="homePage">
  <section className="hero">
   <div className="heroCopy"><span className="eyebrow"><Sparkles size={14}/> 2026 DIGITAL EXHIBITION</span><p className="overline">CLASS ARCHIVE</p><h1>طرق واستراتيجيات<br/><em>التدريس</em></h1><div className="meta"><span>إشراف: <b>د. نجلاء خفاجي</b></span><span>الفرقة الثالثة ٢٠٢٦ — قسم إعداد معلم حاسب آلي</span></div><p className="welcome">«هنا تتحول الأفكار إلى إنجازات، والإبداع إلى حكايات تستحق أن تُروى.»</p><div className="actions"><button className="primary" onClick={()=>go('gallery')}>استكشاف المشاريع <ArrowLeft size={17}/></button><button className="secondary" onClick={()=>go('memories')}><Play size={15}/> مشاهد من رحلتنا</button></div></div>
   <div className="heroArt"><HeroArtwork/></div>
   <div className="heroIndex">01 <span> / 07</span></div>
  </section>
  <section className="statsWrap"><div className="volumeIntro"><span className="eyebrow">THE EXHIBITION IN NUMBERS</span><span className="volumeNumber">المجلد الأول</span><h2>توثيق شامل لمشاريع استراتيجيات التدريس</h2></div><div className="stats">{exhibitionStats.map((stat,i)=><Stat key={stat.label} {...stat} delay={i*120} active={shown}/>)}</div></section>
 </main>
}
function AboutPage({go,setQuery}){
 const strategies=[
  {label:'استراتيجية KWL',team:teams[0]},
  {label:'استراتيجية حوض السمك (Fishbowl)',team:teams[1]},
  {label:'استراتيجية الصف المقلوب (Flipped Classroom)',team:teams[2]},
  {label:'استراتيجية فكر - زاوج - شارك (Think - Pair - Share)',team:teams[3]},
  {label:'استراتيجية التعليم الإلكتروني (E-Learning)',team:teams[5]},
  {label:'مدينة التعليم (EduCity)',team:teams[6]}
 ];
 const openStrategy=strategy=>{setQuery('');go('team',strategy.team);};
 return <main className="innerPage aboutPage">
  <section className="aboutIntro" id="archive-about">
   <div className="aboutIntroCopy"><span className="eyebrow">ABOUT THE ARCHIVE</span><h2>مساحة تجمع الفكرة<br/>وتحتفي بالإنجاز.</h2><p>أرشيف رقمي يوثق تطبيقات طلاب الفرقة الثالثة لاستراتيجيات التدريس؛ من الفكرة والتخطيط، إلى التنفيذ والتجربة والعرض. هنا لكل فريق حكايته، ولكل مشروع مساحة يستحقها.</p></div>
   <aside className="aboutIdentity" aria-labelledby="about-identity-title">
    <div className="aboutIdentityHeading"><span className="aboutIdentityIcon"><GraduationCap size={20}/></span><div><span className="eyebrow">ACADEMIC IDENTITY</span><h3 id="about-identity-title">الإشراف والهوية الأكاديمية</h3></div></div>
    <dl className="aboutIdentityDetails">
     <div><dt>إشراف المقرر</dt><dd>د. نجلاء خفاجي</dd></div>
     <div><dt>الكلية</dt><dd>كلية التربية النوعية — جامعة دمياط</dd></div>
     <div><dt>المقرر والقسم</dt><dd>طرق واستراتيجيات التدريس — قسم إعداد معلم حاسب آلي (الفرقة الثالثة ٢٠٢٦)</dd></div>
    </dl>
   </aside>
  </section>
  <section className="aboutStrategies" aria-labelledby="about-strategies-title">
   <div className="aboutStrategiesHeading"><span className="eyebrow">THIS EDITION</span><h2 id="about-strategies-title">أبرز الاستراتيجيات المطبقة في هذا الإصدار</h2></div>
   <div className="aboutStrategyTags">{strategies.map((strategy,index)=><button className="aboutStrategyTag" key={strategy.team.id} onClick={()=>openStrategy(strategy)}><span className="aboutStrategyNumber">{String(index+1).padStart(2,'0')}</span><span>{strategy.label}</span><ArrowUpLeft className="aboutStrategyArrow" size={17}/></button>)}</div>
  </section>
 </main>
}
function Stat({value,label,Icon,delay,active}){const [v,setV]=useState(0);useEffect(()=>{if(!active)return;let start=null;let raf;const step=ts=>{if(!start)start=ts;let p=Math.min((ts-start)/1400,1);setV(Math.round(Number(value)* (1-Math.pow(1-p,3))));if(p<1)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step);return()=>cancelAnimationFrame(raf)},[active,value]);return <div className="stat" style={{transitionDelay:delay+'ms'}}><span className="statIcon"><Icon size={20}/></span><strong>{String(v).padStart(2,'0')}</strong><span>{label}</span></div>}
function Gallery({go,filtered,query,setQuery}){
 const [selectedGroup,setSelectedGroup]=useState(null);
 const entries=groupTeamsByStrategy(filtered);
 const chooseEntry=entry=>entry.teams.length>1?setSelectedGroup(entry):go('team',entry.teams[0]);
 const closePicker=()=>setSelectedGroup(null);
 const chooseTeam=team=>{closePicker();go('team',team)};
 return <main className="innerPage galleryPage"><section className="galleryHero"> <div className="galleryHeroCopy"><span className="eyebrow">THE PROJECT COLLECTION</span><h1>معرض المشاريع<br/><em>والابتكارات التعليمية</em></h1><p>سبعة فرق، ست استراتيجيات، وتجارب تعليمية تستحق الاكتشاف.</p></div><img className="galleryHeroArt" src="/illustrations/knowledge-journey-blue.png" alt="كتاب مفتوح ومسارات المعرفة التعليمية" title="Academic books and a graduation cap" loading="lazy" decoding="async"/></section><section className="galleryShowcase"><div className="galleryToolbar"><div className="gallerySectionTitle"><span className="eyebrow">EXHIBITION BAYS</span><h2>الأجنحة والعروض التفاعلية</h2></div><div className="searchbar gallerySearch"><Search size={18}/><input aria-label="Search projects" value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحثي باسم الاستراتيجية أو المشروع..."/></div></div>{entries.length?<div className="galleryGrid">{entries.map(entry=>entry.teams.length>1?<SharedStrategyCard key={entry.key} group={entry} onClick={()=>chooseEntry(entry)}/>:<TeamCard key={entry.key} team={entry.teams[0]} go={go} gallery/>)}</div>:<p className="empty galleryEmpty">لا توجد مشاريع تطابق عبارة البحث.</p>}</section>{selectedGroup&&<SharedStrategyModal group={selectedGroup} onClose={closePicker} onSelect={chooseTeam}/>}</main>
}
function TeamCard({team,go,gallery=false}){return <button className="teamCard" onClick={()=>go('team',team)}><div className="cardTop"><span>{gallery?<><span className="bayCode">BAY {team.no}</span><small>TEAM {team.no}</small></>:`TEAM ${team.no}`}</span><span className="cardArrow"><ArrowUpLeft size={18}/></span></div><div className="cardGlyph"><StrategyArtwork team={team}/></div><div className="cardBody"><span className="eyebrow">{team.strategy}</span><h3>{team.name}</h3><p>{team.description}</p><div className="cardFoot"><span>{team.count?`${team.count} أعضاء`:'تفاصيل المشروع'}</span><span>{team.ready?'استكشف المشروع':'قريبًا'} <ArrowLeft size={14}/></span></div></div></button>}
function SharedStrategyCard({group,onClick}){
 const representative=group.teams.find(team=>team.ready)||group.teams[0];
 const teamNames=group.teams.map(team=>`تيم ${toArabicDigits(team.no)}`);
 return <button className="teamCard sharedStrategyCard" onClick={onClick} aria-label={`اختيار تيم للاستراتيجية ${representative.name}`}>
  <div className="cardTop"><span><span className="bayCode">SHARED STRATEGY</span><small>{group.teams.length} TEAMS</small></span><span className="cardArrow"><ArrowUpLeft size={18}/></span></div>
  <div className="cardGlyph"><StrategyArtwork team={representative}/></div>
  <div className="cardBody"><span className="eyebrow">{representative.strategy}</span><h3>{representative.name}</h3><p>يشترك {teamNames.join(' و ')} في هذه الاستراتيجية.</p><div className="cardFoot"><span>{teamNames.join(' · ')}</span><span>اختيار التيم <ArrowLeft size={14}/></span></div></div>
 </button>
}
function SharedStrategyModal({group,onClose,onSelect}){
 useEffect(()=>{const onKeyDown=event=>{if(event.key==='Escape')onClose()};window.addEventListener('keydown',onKeyDown);return()=>window.removeEventListener('keydown',onKeyDown)},[onClose]);
 const representative=group.teams.find(team=>team.ready)||group.teams[0];
 return <div className="strategyModalBackdrop" onMouseDown={event=>{if(event.target===event.currentTarget)onClose()}}><section className="strategyModal" role="dialog" aria-modal="true" aria-labelledby="strategy-modal-title" dir="rtl"><button className="strategyModalClose" onClick={onClose} aria-label="إغلاق"><X size={20}/></button><span className="eyebrow">TEAM SELECTION</span><h2 id="strategy-modal-title">{representative.name}</h2><p className="strategyModalIntro">هذه الاستراتيجية مشتركة بين التيمين. اختاري التيم لعرض حكايته وفريقه وصوره وفيديوهاته وملفاته وتجربته التفاعلية.</p><div className="strategyTeamChoices">{group.teams.map(team=><button className="strategyTeamChoice" key={team.id} onClick={()=>onSelect(team)}><span className="strategyTeamTop"><span className="strategyTeamCodes"><span>TEAM {team.no}</span><b>تيم {toArabicDigits(team.no)}</b></span><ArrowLeft size={16}/></span><strong>{team.name}</strong><span className="strategyTeamDescription">{team.description}</span><span className="strategyMemberCount"><Users size={15}/>{team.count===null?'عدد الأعضاء غير متاح':`${team.count} أعضاء`}</span><span className="strategyTeamAction">استعراض محتويات التيم</span></button>)}</div></section></div>
}
function HeroArtwork(){return <img className="heroIllustration knowledgeArtwork" src="/illustrations/knowledge-journey-blue.png" alt="كتاب مفتوح تنطلق منه مسارات المعرفة ورموز تعليمية" title="Academic books and a graduation cap" loading="eager" decoding="async"/>}
function StrategyArtwork({team}){switch(team.id){case'team-01-kwl':return <KWLArtwork/>;case'team-02-fishbowl':return <FishbowlArtwork/>;case'team-03-flipped':return <FlippedArtwork/>;case'team-04-think-pair-share':return <ThinkPairShareArtwork/>;default:return <ArchiveArtwork/>}}
function KWLArtwork(){return <img className="strategySvg" src="/illustrations/strategy-kwl.svg" alt="" aria-hidden="true"/>}
function FishbowlArtwork(){return <img className="strategySvg" src="/illustrations/strategy-fishbowl.svg" alt="" aria-hidden="true"/>}
function FlippedArtwork(){return <img className="strategySvg" src="/illustrations/strategy-flipped.svg" alt="" aria-hidden="true"/>}
function ThinkPairShareArtwork(){return <img className="strategySvg" src="/illustrations/strategy-think-pair-share.svg" alt="" aria-hidden="true"/>}
function ArchiveArtwork(){return <svg className="strategySvg" viewBox="0 0 320 180" aria-hidden="true"><ellipse cx="160" cy="155" rx="98" ry="9" fill="#2B537A" opacity=".12"/><path d="M62 127h196v25H62z" fill="#2B537A"/><path d="M71 105h181v22H71z" fill="#9ECBF0"/><path d="M82 82h159v23H82z" fill="#B9DDF9"/><path d="M82 82h159v7H82zM71 105h181v7H71zM62 127h196v7H62z" fill="#F2F5F8"/><path d="M147 57l13-16 13 16v22h-26z" fill="#2B537A"/><path d="M137 63h46v10h-46z" rx="3" fill="#9ECBF0"/><path d="M160 38l4 9 9 3-9 4-4 9-4-9-9-4 9-3z" fill="#B9DDF9"/></svg>}
function PortfolioTeamMenu({activeTeam,onSelect}){
 const activeLinkRef=useRef(null);
 useEffect(()=>{activeLinkRef.current?.scrollIntoView({behavior:'smooth',block:'nearest',inline:'nearest'})},[activeTeam.id]);
 return <nav className="portfolioTeamNav" aria-label="التنقل بين صفحات المشاريع" dir="rtl">
  <span className="portfolioNavLabel">ملف الأعمال</span>
  <div className="portfolioTeamLinks">{teams.map(team=><button className={`portfolioTeamLink${activeTeam.id===team.id?' active':''}`} key={team.id} ref={activeTeam.id===team.id?activeLinkRef:null} onClick={()=>onSelect(team)} aria-current={activeTeam.id===team.id?'page':undefined}><span className="portfolioTeamIndex">{toArabicDigits(team.no)}</span><span className="portfolioTeamName">{team.name}</span></button>)}</div>
 </nav>
}
function TeamPage({team,go,lightbox}){
 const files=filesFor(team); const images=files.filter(isImage), videos=files.filter(isVideo), docs=files.filter(f=>['.pdf','.pptx','.ppt','.docx'].includes(f.type)), html=files.filter(f=>f.type==='.html');
 const [tab,setTab]=useState('overview');
 const grouped=[['overview','نظرة عامة',BookOpen],['members','أعضاء التيم',Users],['images','معرض الصور',ImageIcon],['videos','الفيديوهات',Film],['files','الملفات والعروض',Presentation],['interactive','التجارب التفاعلية',Gamepad2]];
 const members=team.members;
 const teamIndex=teams.findIndex(item=>item.id===team.id);
 const previousTeam=teamIndex>0?teams[teamIndex-1]:null;
 const nextTeam=teamIndex<teams.length-1?teams[teamIndex+1]:null;
 const progress=(teamIndex+1)/teams.length;
 return <main className="innerPage teamPage portfolioProjectPage"><button className="back" onClick={()=>go('gallery')}><ArrowRight size={16}/> العودة إلى معرض التيمات</button><div className="teamHero"><span className="eyebrow">TEAM {team.no} · PROJECT ARCHIVE</span><h1>{team.name}</h1><p>{team.description}</p><div className="teamPills"><span>{team.count?`${team.count} أعضاء`:'بيانات الأعضاء قيد الإضافة'}</span><span>{team.strategy}</span></div></div><div className="portfolioProjectNav" aria-label="التنقل بين المشاريع"><button className="portfolioStep portfolioPrevious" disabled={!previousTeam} onClick={()=>previousTeam&&go('team',previousTeam)} aria-label={previousTeam?`المشروع السابق: ${previousTeam.name}`:'بداية ملف الأعمال'}><ArrowRight size={19}/><span><small>المشروع السابق</small><b>{previousTeam?previousTeam.name:'بداية ملف الأعمال'}</b></span></button><div className="portfolioProgress" aria-label={`المشروع ${toArabicDigits(team.no)} من ${toArabicDigits(teams.length)}`}><span>{toArabicDigits(String(teamIndex+1).padStart(2,'0'))}<i>/</i>{toArabicDigits(String(teams.length).padStart(2,'0'))}</span><div className="portfolioProgressTrack"><i style={{transform:`scaleX(${progress})`}}/></div></div><button className="portfolioStep portfolioNext" disabled={!nextTeam} onClick={()=>nextTeam&&go('team',nextTeam)} aria-label={nextTeam?`المشروع التالي: ${nextTeam.name}`:'نهاية ملف الأعمال'}><span><small>المشروع التالي</small><b>{nextTeam?nextTeam.name:'نهاية ملف الأعمال'}</b></span><ArrowLeft size={19}/></button></div><div className="teamLayout"><aside className="toc"><b>فهرس المشروع</b>{grouped.map(([id,label,I])=><button className={tab===id?'selected':''} onClick={()=>setTab(id)} key={id}><I size={16}/>{label}</button>)}</aside><section className="teamContent">
 {tab==='overview'&&<><div className="contentHeading"><span className="eyebrow">PROJECT OVERVIEW</span><h2>حكاية المشروع</h2></div><p className="contentText">{team.description}</p><div className="quickStats"><div><b>{images.length}</b><span>صور</span></div><div><b>{videos.length}</b><span>فيديوهات</span></div><div><b>{docs.length}</b><span>ملفات</span></div><div><b>{html.length}</b><span>تجارب تفاعلية</span></div></div><h3 className="subhead">محتويات الأرشيف</h3><div className="resourceTiles">{grouped.slice(1).map(([id,label,I])=><button onClick={()=>setTab(id)} key={id}><I/><span>{label}</span><ArrowLeft size={15}/></button>)}</div></>}
 {tab==='members'&&<><div className="contentHeading"><span className="eyebrow">THE TEAM</span><h2>أعضاء الفريق</h2></div>{members.length?<div className="membersGrid">{members.map((m,i)=>typeof m==='string'?<div className="member" key={m}><span>{String(i+1).padStart(2,'0')}</span>{m}</div>:<div className="member" key={m.name}><span>{m.number}</span><div className="memberDetails">{m.name}<small>{m.role}</small></div></div>)}</div>:<p className="empty">لا تتوفر قائمة أسماء مكتوبة لهذا الفريق حاليًا.</p>}</>}
 {tab==='images'&&<><div className="contentHeading"><span className="eyebrow">VISUAL STORIES</span><h2>معرض الصور</h2></div>{images.length?<div className="imageGrid">{images.map(f=><button onClick={()=>lightbox(f.url)} key={f.url}><img src={f.url}/><span><ImageIcon size={15}/>{f.name}</span></button>)}</div>:<p className="empty">لا توجد صور مضافة حاليًا.</p>}</>}
 {tab==='videos'&&<><div className="contentHeading"><span className="eyebrow">WATCH & DISCOVER</span><h2>فيديوهات المشروع</h2></div>{videos.length?<div className="videoGrid">{videos.map(f=><div className="videoCard" key={f.url}><video controls preload="metadata" src={f.url}/><span>{f.name}</span></div>)}</div>:<p className="empty">لا توجد فيديوهات مضافة حاليًا.</p>}</>}
 {tab==='files'&&<><div className="contentHeading"><span className="eyebrow">PRESENTATIONS & DOCUMENTS</span><h2>الملفات والعروض</h2></div>{docs.length?<div className="fileList">{docs.map(f=><a href={f.url} target="_blank" rel="noreferrer" key={f.url}><FileText/><span><b>{f.name}</b><small>{typeLabel[f.type]||'ملف'}</small></span><Download size={17}/></a>)}</div>:<p className="empty">لا توجد ملفات عرض مضافة حاليًا.</p>}</>}
 {tab==='interactive'&&<><div className="contentHeading"><span className="eyebrow">INTERACTIVE EXPERIENCE</span><h2>جرّب المشروع</h2></div>{html.length?<div className="interactiveList">{html.map(f=><div className="interactiveCard" key={f.url}><div><Gamepad2/><b>{f.name}</b></div><a href={f.url} target="_blank" rel="noreferrer">فتح التجربة <ExternalLink size={15}/></a><iframe title={f.name} src={f.url}/></div>)}</div>:<p className="empty">لا توجد لعبة أو تجربة تفاعلية مضافة حاليًا.</p>}</>}
 </section></div></main>
}
function Memories({go,setLightbox}){
 const memories=[
  {src:'/memories/photo_2026-12-14_21-16-39.jpg',title:'لحظة تجمع الدفعة',comment:'ذكرياتنا الجميلة في قاعة الجامعة، وحكاية تعلّم صنعتها دفعة كاملة.'},
  {src:'/memories/photo_2026-12-14_21-16-46.jpg',title:'ابتسامات لا تُنسى',comment:'لحظة ودية تجمعنا وتبقى شهادة على جمال الرحلة التي عشناه معًا.'},
  {src:'/memories/photo_2026-12-14_21-16-50.jpg',title:'صورة من كواليس الإنجاز',comment:'من الأيام التي أثبتت أن العمل بروح واحدة يصنع فرقًا حقيقيًا.'},
  {src:'/memories/photo_2026-12-14_21-16-54.jpg',title:'نفخر بما حققناه',comment:'لقاء زاخر بالعلم والتعاون، وذكرى ستظل قريبة إلى قلوبنا.'},
  {src:'/memories/photo_2026-12-14_21-16-58.jpg',title:'دفعة واحدة، حكايات كثيرة',comment:'هذه الصورة تختصر أجمل ما جمعنا؛ أصحاب وعلم وتجارب مشتركة.'},
  {src:'/memories/photo_2026-12-14_21-17-01.jpg',title:'لحظة عرض وتوثيق',comment:'من لحظات الجهد والفرح التي رافقتنا قبل الوصول إلى هذا الإنجاز.'},
  {src:'/memories/photo_2026-12-14_21-17-07.jpg',title:'كلنا فريق واحد',comment:'روح الحضور والتعاون كانت حاضرًا في كل تفاصيل رحلتنا الدراسية.'},
  {src:'/memories/photo_2026-12-14_21-17-11.jpg',title:'ذكريات تستحق التوثيق',comment:'لحظة جميلة نروي بها حكاية دفعة آمنت بقدرتها على الإبداع.'}
 ];
 return <main className="innerPage memoriesPage">
  <div className="pageHero"><span className="eyebrow">OUR SHARED MOMENTS</span><h1>ذكريات <em>الدفعة</em></h1><p>هنا نُبقي لحظات الرحلة أقرب إلينا، بين ابتسامة وذكرى جميلة.</p></div>
  <section className="memorySpace" aria-label="فضاء ذكريات الدفعة">
   <div className="spaceGlow"></div>
   {Array.from({length:22},(_,i)=><span key={i} className={`spaceStar star${i+1}`}></span>)}
   {memories.map((memory,index)=><button
    type="button"
    key={memory.src}
    className={`memoryPlanet planet${index+1}`}
    onClick={()=>setLightbox(memory)}
    aria-label={`فتح ذكرى: ${memory.title}`}
   >
    <span className="planetOrbit" aria-hidden="true"></span>
    <span className="planetImage"><img src={memory.src} alt={memory.title}/></span>
    <span className="planetTitle">{memory.title}</span>
   </button>)}
  </section>
  <div className="memoryNote"><Film size={20}/><div><strong>هذه ذكريات الدفعة</strong><span>الفيديو المجمع الكامل قيد التجهيز وسيُضاف قريبًا.</span></div></div>
 </main>
}
createRoot(document.getElementById('root')).render(<App/>);
