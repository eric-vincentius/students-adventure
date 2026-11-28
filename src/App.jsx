import React, { useEffect, useMemo, useState } from 'react';
import {
  Compass, Map, Backpack, Trophy, Sparkles, Coins, Gem, Star, Lock,
  CheckCircle2, ChevronRight, ChevronLeft, Play, Gift, Heart, Footprints,
  Globe2, Share2, Plane, Ship, Mountain, School, Cloud, Menu, X, Plus,
  ArrowUpRight, Crown, Flame, Target, Clock3, RotateCcw, Settings2
} from 'lucide-react';

const MODES = [
  { id:'school', letter:'A', name:'School', subtitle:'The mystery of the old academy', emoji:'🏫', theme:'school', episodes:3, progress:2, desc:'Uncover secrets, solve puzzles, and make friends around the academy.', reward:'Golden Pencil', scenery:'📚' },
  { id:'meadow', letter:'B', name:'Meadow', subtitle:'Whispers of the wildflower fields', emoji:'🌼', theme:'meadow', episodes:3, progress:1, desc:'Explore green fields, befriend woodland creatures, and discover hidden treasures.', reward:'Meadow Fox', scenery:'🦊' },
  { id:'mountain', letter:'C', name:'Mountain', subtitle:'The trail to the sky kingdom', emoji:'🏔️', theme:'mountain', episodes:3, progress:0, desc:'Climb mysterious peaks, overcome challenges, and find ancient relics.', reward:'Explorer Boots', scenery:'⛰️' },
  { id:'sea', letter:'D', name:'Sea', subtitle:'Beyond the sapphire horizon', emoji:'⛵', theme:'sea', episodes:3, progress:0, desc:'Set sail, explore islands, and uncover treasures beneath the waves.', reward:'Little Sailboat', scenery:'🐚' },
  { id:'air', letter:'E', name:'Air', subtitle:'A journey above the clouds', emoji:'🛩️', theme:'air', episodes:3, progress:0, desc:'Fly through floating islands and help the sky creatures.', reward:'Cloud Glider', scenery:'☁️' },
  { id:'world', letter:'F', name:'World', subtitle:'Your real-world journey', emoji:'🌍', theme:'world', episodes:0, progress:0, desc:'Turn everyday walking into a journey across countries. No phone navigation required.', reward:'World Explorer Badge', scenery:'🧭' }
];

const EPISODES = {
  school: [
    { id:'s1', title:'A New Beginning', subtitle:'Your first day at Everwood Academy', missions:[['The Lost Timetable','Find the missing timetable in the library.','🗺️',50,20],['A Friend in Need','Help Mia find her notebook.','📓',60,25],['The Secret Door','Discover the hidden room behind the bookshelf.','🔑',80,30]] },
    { id:'s2', title:'The Curious Club', subtitle:'A club meeting takes an unexpected turn', missions:[['The Club Invitation','Collect three invitations.','✉️',70,25],['A Little Experiment','Complete the science club challenge.','🧪',90,35]] },
    { id:'s3', title:'The Academy Festival', subtitle:'Make the school festival unforgettable', missions:[['Festival Preparations','Gather decorations for the festival.','🎏',100,40]] }
  ],
  meadow: [
    { id:'m1', title:'The Green Awakening', subtitle:'A peaceful meadow hides a little mystery', missions:[['Follow the Butterflies','Follow the trail of colorful butterflies.','🦋',60,25],['A Tiny Rescue','Help a little fox find its family.','🦊',80,35]] },
    { id:'m2', title:'The Flower Festival', subtitle:'Bring color back to the meadow', missions:[['Seeds of Hope','Collect rare flower seeds.','🌱',90,35]] },
    { id:'m3', title:'The Old Oak', subtitle:'Discover the story of the ancient tree', missions:[['A Tree Remembered','Restore the old oak tree.','🌳',120,50]] }
  ],
  mountain: [
    { id:'mt1', title:'The First Ascent', subtitle:'A new trail begins at the foothills', missions:[['Pack Your Bag','Prepare supplies for the climb.','🎒',70,30],['The Mountain Guide','Meet the guide at the trailhead.','🧭',90,35]] },
    { id:'mt2', title:'Echoes in the Cave', subtitle:'Something glimmers beneath the mountain', missions:[['Crystal Cavern','Find a glowing mountain crystal.','💎',110,45]] },
    { id:'mt3', title:'Summit of Stars', subtitle:'Reach the legendary summit', missions:[['The Final Climb','Light the beacon at the summit.','🏔️',150,60]] }
  ],
  sea: [
    { id:'se1', title:'Sailing Day', subtitle:'Your first voyage begins', missions:[['Set the Sails','Prepare your ship for departure.','⛵',70,30],['Message in a Bottle','Find a message floating at sea.','🍾',90,35]] },
    { id:'se2', title:'The Coral Kingdom', subtitle:'A colorful world beneath the waves', missions:[['Reef Rescue','Help restore the coral reef.','🪸',110,45]] },
    { id:'se3', title:'Treasure Island', subtitle:'A map leads to a hidden treasure', missions:[['X Marks the Spot','Find the treasure chest.','🗝️',150,60]] }
  ],
  air: [
    { id:'a1', title:'Above the Clouds', subtitle:'Take your first flight', missions:[['Pre-flight Check','Prepare your aircraft.','🛩️',70,30],['Cloud Post','Deliver a letter to the sky village.','☁️',90,35]] },
    { id:'a2', title:'Floating Islands', subtitle:'A lost island appears in the mist', missions:[['The Wind Puzzle','Restore the island windmills.','🌬️',110,45]] },
    { id:'a3', title:'The Sky Festival', subtitle:'Celebrate among the clouds', missions:[['A Sky Full of Lights','Light the sky lanterns.','🏮',150,60]] }
  ]
};

const ITEMS = [
  {id:'fox',name:'Meadow Fox',type:'Pet',emoji:'🦊',rarity:'Rare',desc:'A curious companion from the meadow.'},
  {id:'boots',name:'Explorer Boots',type:'Outfit',emoji:'🥾',rarity:'Common',desc:'Ready for every new trail.'},
  {id:'sailboat',name:'Little Sailboat',type:'Vehicle',emoji:'⛵',rarity:'Rare',desc:'A tiny vessel for big adventures.'},
  {id:'pencil',name:'Golden Pencil',type:'Accessory',emoji:'✏️',rarity:'Common',desc:'A keepsake from Everwood Academy.'},
  {id:'glider',name:'Cloud Glider',type:'Vehicle',emoji:'🪂',rarity:'Epic',desc:'A light glider for sky-high journeys.'},
  {id:'crown',name:'Explorer Crown',type:'Outfit',emoji:'👑',rarity:'Epic',desc:'A symbol of a curious spirit.'},
  {id:'star-pet',name:'Starlight Bunny',type:'Pet',emoji:'🐰',rarity:'Epic',desc:'A little friend from the starry skies.'},
  {id:'rainbow-car',name:'Rainbow Car',type:'Vehicle',emoji:'🚗',rarity:'Rare',desc:'A colorful ride for every adventure.'}
];

const COUNTRIES = [
  {name:'Indonesia',flag:'🇮🇩',km:0,region:'Southeast Asia',unlocked:true},
  {name:'Singapore',flag:'🇸🇬',km:5,region:'Southeast Asia'},
  {name:'Malaysia',flag:'🇲🇾',km:12,region:'Southeast Asia'},
  {name:'Thailand',flag:'🇹🇭',km:22,region:'Southeast Asia'},
  {name:'Japan',flag:'🇯🇵',km:35,region:'East Asia'},
  {name:'South Korea',flag:'🇰🇷',km:50,region:'East Asia'},
  {name:'Australia',flag:'🇦🇺',km:70,region:'Oceania'},
];

const initial = {
  coins:320, diamonds:45, xp:260, level:3, distance:25.4, today:3.2,
  completed:['s1-0','s1-1','m1-0'], claimed:['s1-0','s1-1','m1-0'],
  owned:['pencil','fox'], equippedPet:'fox', equippedOutfit:null,
  activeMode:'school', selectedEpisode:'s1', lastReward:null
};

function loadState(){
  try { return {...initial,...JSON.parse(localStorage.getItem('sa-save')||'{}')}; }
  catch { return initial; }
}

function App(){
  const [data,setData] = useState(loadState);
  const [page,setPage] = useState('home');
  const [mode,setMode] = useState('school');
  const [episode,setEpisode] = useState('s1');
  const [mission,setMission] = useState(null);
  const [toast,setToast] = useState('');
  const [worldInput,setWorldInput] = useState('2.0');
  const [inventoryTab,setInventoryTab] = useState('All');
  const [mobileMenu,setMobileMenu] = useState(false);
  const [shareOpen,setShareOpen] = useState(false);
  const [worldRecording,setWorldRecording] = useState(false);
  const [worldShare,setWorldShare] = useState(false);
  const [missionWin,setMissionWin] = useState(false);

  useEffect(()=>localStorage.setItem('sa-save',JSON.stringify(data)),[data]);
  useEffect(()=>{ if(!toast) return; const t=setTimeout(()=>setToast(''),2600); return ()=>clearTimeout(t); },[toast]);

  const totalDone = data.completed.length;
  const levelProgress = data.xp % 300;
  const currentMode = MODES.find(m=>m.id===mode) || MODES[0];
  const eps = EPISODES[mode] || [];
  const currentEpisode = eps.find(e=>e.id===episode) || eps[0];
  const earnedCountries = COUNTRIES.filter(c=>data.distance>=c.km);
  const nextCountry = COUNTRIES.find(c=>data.distance<c.km);
  const inventory = ITEMS.filter(i=>data.owned.includes(i.id));
  const filteredItems = inventoryTab==='All' ? inventory : inventory.filter(i=>i.type===inventoryTab);

  const notify = (msg)=>{setToast(msg);};
  const goMode = (id)=>{
    setMode(id);
    if(id==='world'){setPage('world');return;}
    setEpisode((EPISODES[id]||[])[0]?.id);
    setPage('episodes');
  };
  const completeMission = (key,reward)=>{
    if(data.completed.includes(key)){notify('Mission already completed!');return;}
    setData(d=>({...d,completed:[...d.completed,key],lastReward:{xp:reward[0],coins:reward[1]}}));
    setMission(null);
    setMissionWin(true);
    notify('Mission completed! Your adventure is complete ✨');
  };
  const claimReward = (key,reward)=>{
    if(data.claimed.includes(key)) return;
    setData(d=>{
      const xp=d.xp+reward[0], coins=d.coins+reward[1];
      return {...d,claimed:[...d.claimed,key],xp,coins,level:Math.floor(xp/300)+1};
    });
    notify(`+${reward[0]} XP and +${reward[1]} coins collected!`);
  };
  const finishWorldRecording = ()=>{
    setWorldRecording(false);
    setData(d=>{const xp=d.xp+50;return {...d,distance:Math.round((d.distance+5)*10)/10,today:Math.round((d.today+5)*10)/10,xp,level:Math.floor(xp/300)+1}});
    setWorldShare(true);
  };
  const addDistance = ()=>{
    const km=parseFloat(worldInput);
    if(!Number.isFinite(km)||km<=0||km>100){notify('Enter a distance between 0.1 and 100 km.');return;}
    setData(d=>({...d,distance:Math.round((d.distance+km)*10)/10,today:Math.round((d.today+km)*10)/10,xp:d.xp+Math.round(km*10)}));
    notify(`${km.toFixed(1)} km added to your journey!`);
  };
  const reset = ()=>{
    if(confirm('Reset all demo progress? This cannot be undone.')){
      localStorage.removeItem('sa-save');setData(initial);setPage('home');setMission(null);notify('Demo progress has been reset.');
    }
  };
  const share = async ()=>{
    const msg=`🌍 My Student's Adventure journey: ${data.distance.toFixed(1)} km walked, ${earnedCountries.length} destinations discovered, and ${totalDone} missions completed!`;
    try{ if(navigator.share) await navigator.share({title:"My Student's Adventure",text:msg}); else {await navigator.clipboard.writeText(msg);notify('Achievement text copied!');} }
    catch{notify('Sharing cancelled.');}
  };

  const navItems=[
    {id:'home',label:'Home',icon:Compass},
    {id:'adventure',label:'Adventure',icon:Sparkles},
    {id:'world',label:'World',icon:Globe2},
    {id:'inventory',label:'My Collection',icon:Backpack},
    {id:'achievements',label:'Achievements',icon:Trophy},
    {id:'leaderboard',label:'Leaderboard',icon:Crown},
    {id:'shop',label:'Shop',icon:Coins}
  ];

  return <div className="app-shell">
    <aside className={`sidebar ${mobileMenu?'open':''}`}>
      <div className="brand"><div className="brand-mark">✦</div><div><b>STUDENT'S</b><span>ADVENTURE</span></div><button className="close-menu" onClick={()=>setMobileMenu(false)}><X size={18}/></button></div>
      <div className="player-mini"><div className="avatar">🧙</div><div className="player-info"><b>Little Explorer</b><span>Level {data.level} Adventurer</span><div className="mini-xp"><i style={{width:`${levelProgress/3}%`}}/></div></div><Crown size={17} className="crown"/></div>
      <div className="nav-caption">YOUR JOURNEY</div>
      <nav>{navItems.map(n=><button key={n.id} className={`nav-link ${page===n.id?'active':''}`} onClick={()=>{setPage(n.id);setMobileMenu(false);}}><n.icon size={18}/><span>{n.label}</span>{n.id==='world'&&<span className="nav-new">NEW</span>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="daily-card"><div className="daily-icon">🌱</div><b>Small steps, big adventures!</b><p>Every little journey counts. Keep exploring at your own pace.</p><button onClick={()=>setPage('world')}>View my journey <ArrowUpRight size={14}/></button></div><button className="reset-link" onClick={reset}><RotateCcw size={14}/> Reset demo progress</button></div>
    </aside>
    {mobileMenu&&<div className="scrim" onClick={()=>setMobileMenu(false)}/>}
    <main className="main">
      <header className="topbar"><button className="mobile-toggle" onClick={()=>setMobileMenu(true)}><Menu/></button><div className="breadcrumb">MY ADVENTURE <ChevronRight size={13}/> <span>{navItems.find(n=>n.id===page)?.label||currentMode.name}</span></div><div className="top-resources"><div className="resource"><span className="resource-icon coin">◉</span>{data.coins.toLocaleString()}</div><div className="resource"><span className="resource-icon gem">◆</span>{data.diamonds}</div><div className="top-avatar">🧙</div></div></header>
      <div className="content">
        {page==='home'&&<Home data={data} totalDone={totalDone} goMode={goMode} setPage={setPage} earnedCountries={earnedCountries}/>}
        {page==='adventure'&&<Adventure goMode={goMode} data={data}/>}
        {page==='episodes'&&<Episodes mode={currentMode} episodes={eps} data={data} setEpisode={setEpisode} episode={episode} setMission={setMission} setPage={setPage}/>}
        {page==='world'&&<World data={data} earnedCountries={earnedCountries} nextCountry={nextCountry} worldRecording={worldRecording} startRecording={()=>setWorldRecording(true)} stopRecording={finishWorldRecording} share={()=>setShareOpen(true)}/>}
        {page==='inventory'&&<Inventory inventory={filteredItems} tab={inventoryTab} setTab={setInventoryTab} data={data} setData={setData}/>}
        {page==='achievements'&&<Achievements data={data} totalDone={totalDone} earnedCountries={earnedCountries} share={()=>setShareOpen(true)}/>}
        {page==='leaderboard'&&<Leaderboard data={data}/>}
        {page==='shop'&&<Shop data={data} setData={setData} notify={notify}/>} 
      </div>
      <footer className="footer">✦ <span>STUDENT'S ADVENTURE</span> <i>Every journey brings a new discovery.</i><span className="demo-label">INTERACTIVE MVP · DEMO DATA</span></footer>
    </main>
    {mission&&<MissionModal mission={mission} data={data} onClose={()=>setMission(null)} onComplete={completeMission} onClaim={claimReward}/>}
    {shareOpen&&<ShareModal data={data} countries={earnedCountries} onClose={()=>setShareOpen(false)} onShare={share}/>}
    {worldShare&&<WorldShareModal data={data} onClose={()=>setWorldShare(false)}/>}
    {missionWin&&<MissionWinModal onClose={()=>setMissionWin(false)}/>} 
    {worldRecording&&<RecordingModal onStop={finishWorldRecording}/>}
    {toast&&<div className="toast"><Sparkles size={17}/>{toast}</div>}
  </div>;
}

function PageTitle({eyebrow,title,description,action}){return <div className="page-title"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action}</div>}

function Home({data,totalDone,goMode,setPage,earnedCountries}){
  return <>
    <section className="hero-banner">
      <div className="hero-copy"><div className="hero-kicker"><Sparkles size={14}/> YOUR NEXT CHAPTER AWAITS</div><h1>Every journey<br/>is an <em>adventure.</em></h1><p>Explore magical places, complete missions, and collect little treasures along the way.</p><button className="primary-btn" onClick={()=>setPage('adventure')}>Explore adventures <ChevronRight size={17}/></button></div>
      <div className="hero-art"><div className="sun-glow"/><div className="hero-cloud cloud-one">☁️</div><div className="hero-cloud cloud-two">☁️</div><div className="hero-mountain back">▲</div><div className="hero-mountain front">▲</div><div className="hero-castle">🏰</div><div className="hero-character">🧙</div><div className="hero-spark s1">✦</div><div className="hero-spark s2">✧</div></div>
      <div className="hero-bottom-note"><span>✦</span> Six worlds. Countless stories. One explorer.</div>
    </section>
    <div className="section-heading"><div><div className="eyebrow">YOUR PROGRESS</div><h2>Welcome back, Explorer!</h2></div><span className="subtle-date">Your adventure continues ✨</span></div>
    <div className="stats-grid">
      <Stat icon="⭐" label="Explorer level" value={data.level} detail={`${data.xp%300}/300 XP to next level`} color="purple"/>
      <Stat icon="📜" label="Missions completed" value={totalDone} detail="Across all adventures" color="blue"/>
      <Stat icon="🌍" label="World distance" value={`${data.distance.toFixed(1)} km`} detail={`${earnedCountries.length} destinations discovered`} color="green"/>
      <Stat icon="🎒" label="Collected items" value={data.owned.length} detail="Growing your collection" color="orange"/>
    </div>
    <div className="section-heading"><div><div className="eyebrow">PICK YOUR PATH</div><h2>Choose an adventure</h2></div><button className="text-btn" onClick={()=>setPage('adventure')}>View all modes <ChevronRight size={15}/></button></div>
    <div className="mode-grid home-modes">{MODES.map(m=><ModeCard key={m.id} mode={m} onClick={()=>goMode(m.id)} compact/>)}</div>
  </>;
}

function Stat({icon,label,value,detail,color}){return <div className="stat-card"><div className={`stat-icon ${color}`}>{icon}</div><div><span>{label}</span><strong>{value}</strong><small>{detail}</small></div></div>}

function Adventure({goMode,data}){
  return <><PageTitle eyebrow="SIX WORLDS TO DISCOVER" title="Choose your adventure" description="Every world has its own stories, challenges, and surprises. Pick the journey that feels right for you."/><div className="adventure-note"><Sparkles size={18}/><div><b>Play your way</b><span>Five story adventures you can enjoy on your phone, plus one real-world journey powered by your everyday steps.</span></div></div><div className="mode-grid">{MODES.map(m=><ModeCard key={m.id} mode={m} onClick={()=>goMode(m.id)} data={data}/>)}</div></>;
}

function ModeCard({mode,onClick,data,compact=false}){
  const progress=data?Math.min(100,Math.round((mode.progress/Math.max(mode.episodes,1))*100)):0;
  return <button className={`mode-card ${mode.theme} ${compact?'compact':''}`} onClick={onClick}>
    <div className="mode-art"><span className="mode-letter">{mode.letter}</span><span className="mode-emoji">{mode.emoji}</span><span className="mode-spark">✦</span><span className="mode-orb">✧</span></div>
    <div className="mode-body"><div className="mode-name-row"><h3>{mode.name}</h3>{mode.id==='world'?<span className="mode-tag green-tag">REAL WORLD</span>:<span className="mode-tag">STORY MODE</span>}</div><b className="mode-subtitle">{mode.subtitle}</b><p>{mode.desc}</p>
      {mode.id==='world'?<div className="mode-footer"><span>🌍 {data?.distance.toFixed(1)||'0'} km explored</span><span className="mode-cta">Open journey <ChevronRight size={15}/></span></div>:<div className="mode-footer"><span>{mode.episodes} episodes · Story adventure</span><span className="mode-cta">{compact?'Explore':'Enter world'} <ChevronRight size={15}/></span></div>}
    </div>
  </button>;
}

function Episodes({mode,episodes,data,setEpisode,episode,setMission,setPage}){
  return <>
    <button className="back-link" onClick={()=>setPage("adventure")}><ChevronLeft size={15}/> ADVENTURE MAP</button>
    <div className={`world-header ${mode.theme}`}><div className="world-header-art">{mode.emoji}</div><div><div className="eyebrow">MODE {mode.letter} · STORY ADVENTURE</div><h1>{mode.name}</h1><p>{mode.subtitle}. {mode.desc}</p><div className="world-meta"><span>📖 {episodes.length} Episodes</span><span>✦ {episodes.reduce((n,e)=>n+e.missions.length,0)} Missions</span><span>🎁 Unique rewards</span></div></div></div>
    <PageTitle eyebrow="CHAPTER SELECT" title="Choose an episode" description="Follow the story at your own pace. Complete missions to earn XP and coins."/>
    <div className="episode-list">{episodes.map((ep,i)=>{
      const done=ep.missions.filter((m,j)=>data.completed.includes(`${ep.id}-${j}`)).length;
      const selected=episode===ep.id;
      return <div className={`episode-card ${selected?'selected':''}`} key={ep.id}>
        <button className="episode-main" onClick={()=>setEpisode(ep.id)}><div className={`episode-number ${done===ep.missions.length?'done':''}`}>{done===ep.missions.length?<CheckCircle2 size={22}/>:`0${i+1}`}</div><div className="episode-copy"><div className="episode-topline"><span>EPISODE {i+1}</span>{done===ep.missions.length&&<span className="completed-pill">COMPLETED</span>}</div><h3>{ep.title}</h3><p>{ep.subtitle}</p><div className="episode-progress"><div><i style={{width:`${done/ep.missions.length*100}%`}}/></div><small>{done}/{ep.missions.length} missions</small></div></div><ChevronRight className="episode-arrow"/></button>
        {selected&&<div className="mission-list">{ep.missions.map((m,j)=>{
          const key=`${ep.id}-${j}`,isDone=data.completed.includes(key),claimed=data.claimed.includes(key);
          return <div className="mission-row" key={key}><div className="mission-emoji">{m[2]}</div><div className="mission-copy"><b>{m[0]}</b><span>{m[1]}</span><small>⭐ {m[3]} XP &nbsp;·&nbsp; 🪙 {m[4]} coins</small></div><button className={isDone?'mission-done':'mission-open'} onClick={()=>setMission({key,title:m[0],desc:m[1],emoji:m[2],xp:m[3],coins:m[4],done:isDone,claimed})}>{isDone?'View reward': 'View mission'} <ChevronRight size={14}/></button></div>;
        })}</div>}
      </div>;
    })}</div>
  </>;
}

function MissionModal({mission,data,onClose,onComplete,onClaim}){
  const [playing,setPlaying]=useState(false);
  const [seconds,setSeconds]=useState(30);
  useEffect(()=>{if(!playing||seconds<=0)return;const t=setTimeout(()=>setSeconds(v=>v-1),1000);return()=>clearTimeout(t)},[playing,seconds]);
  useEffect(()=>{if(playing&&seconds===0)onComplete(mission.key,[mission.xp,mission.coins])},[playing,seconds]);
  return <div className="modal-backdrop" onClick={onClose}><div className="modal mission-modal play-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={onClose}><X/></button>{playing?<><div className="eyebrow">SIMULATED GAMEPLAY</div><h2>{mission.title}</h2><p>Explore the scene and complete your mini adventure!</p><div className="mini-game-scene"><div className="game-sky">☁️　✦　☁️</div><div className="game-landscape">{mission.emoji}<span>🌳</span><span>🏡</span><b>🧙</b></div><div className="game-joystick"><div className="joystick-stick">✥</div><div className="game-action">A</div></div></div><div className="game-timer"><span>TIME REMAINING</span><b>00:{String(seconds).padStart(2,'0')}</b></div><p className="game-hint">Demo gameplay · Controls are visual only</p></>:<><div className="mission-illustration">{mission.emoji}<span>✦</span></div><div className="eyebrow">ADVENTURE MISSION</div><h2>{mission.title}</h2><p>{mission.desc}</p><div className="mission-objective"><div><Target size={17}/><b>Mission objective</b></div><span>Press Play to preview a short, simulated adventure. This prototype does not contain playable controls yet.</span></div><div className="reward-preview"><div><span>⭐</span><b>{mission.xp} XP</b></div><div><span>🪙</span><b>{mission.coins} Coins</b></div></div>{mission.done?<div className="success-message"><CheckCircle2/> Mission completed! {mission.claimed?'Reward already collected.':'Your reward is ready to collect.'}</div>:null}{mission.done&&!mission.claimed?<button className="primary-btn full" onClick={()=>onClaim(mission.key,[mission.xp,mission.coins])}><Gift size={17}/> Collect reward</button>:mission.done?<button className="outline-btn full" onClick={onClose}>Back to episode</button>:<button className="primary-btn full" onClick={()=>{setSeconds(30);setPlaying(true)}}><Play size={17}/> Play mission</button>}<small className="modal-footnote">Demo interaction · 30-second simulated gameplay</small></>}</div></div>;
}

function MissionWinModal({onClose}){return <div className="modal-backdrop" onClick={onClose}><div className="modal mission-win-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={onClose}><X/></button><div className="win-confetti">🎉 ✨ 🏆</div><div className="eyebrow">MISSION COMPLETE</div><h2>Congratulations, you win!</h2><p>You completed the adventure level. Your rewards are ready in the mission panel.</p><button className="primary-btn full" onClick={onClose}>Continue adventure <ChevronRight size={16}/></button></div></div>}

function World({data,earnedCountries,nextCountry,worldRecording,startRecording,stopRecording,share}){
 const progress=nextCountry?Math.min(100,((data.distance-(earnedCountries[earnedCountries.length-1]?.km||0))/(nextCountry.km-(earnedCountries[earnedCountries.length-1]?.km||0)))*100):100;
 return <><PageTitle eyebrow="MODE F · REAL-WORLD ADVENTURE" title="Your world journey" description="Turn the distance you walk into a journey across the world. Record a route and celebrate every milestone." action={<span className="mode-tag green-tag">🌍 WORLD MODE</span>}/><div className="world-hero"><div className="world-hero-copy"><div className="hero-kicker"><Globe2 size={14}/> YOUR JOURNEY SO FAR</div><div className="world-distance">{data.distance.toFixed(1)} <small>km</small></div><p>Total distance walked</p><div className="world-mini-stats"><div><b>{earnedCountries.length}</b><span>Destinations</span></div><div><b>{data.today.toFixed(1)} km</b><span>Today</span></div><div><b>{data.xp.toLocaleString()}</b><span>Total XP</span></div></div></div><div className="world-illustration"><div className="world-sun">☀️</div><div className="world-globe">🌎</div><div className="world-plane">✈️</div><span className="world-cloud wc1">☁️</span><span className="world-cloud wc2">☁️</span></div></div>
 <section className="panel record-panel"><div><div className="eyebrow">YOUR NEXT WALK</div><h2>Ready to explore?</h2><p>Start a step recording to see your route appear on the map. The prototype uses a fixed sample route and distance.</p><button className="primary-btn" onClick={startRecording}><Footprints size={17}/> Record my steps</button></div><div className="record-preview"><MiniRoute/></div></section>
 <div className="world-grid"><section className="panel journey-panel"><div className="panel-heading"><div><div className="eyebrow">DESTINATION TRACKER</div><h2>Your travel map</h2></div><span className="soft-pill">{earnedCountries.length}/{COUNTRIES.length} discovered</span></div><div className="journey-line">{COUNTRIES.map((c,i)=>{const unlocked=data.distance>=c.km;return <div className={`country-stop ${unlocked?'unlocked':''}`} key={c.name}><div className="country-rail"><span className="country-dot">{unlocked?<CheckCircle2 size={15}/>:<Lock size={12}/>}</span>{i<COUNTRIES.length-1&&<i className={data.distance>=COUNTRIES[i+1].km?'filled':''}/>}</div><div className="country-info"><span className="country-flag">{c.flag}</span><div><b>{c.name}</b><small>{unlocked?'Discovered':`${c.km} km milestone · ${c.region}`}</small></div></div><span className={`country-status ${unlocked?'':'locked'}`}>{unlocked?'DISCOVERED':'LOCKED'}</span></div>})}</div></section><section className="panel distance-panel"><div className="eyebrow">DISTANCE PROGRESS</div><h2>Every step counts.</h2><p>Your recorded walks add to your lifetime journey and unlock new destinations.</p><div className="next-destination">{nextCountry?<><span className="next-flag">{nextCountry.flag}</span><div><small>NEXT DESTINATION</small><b>{nextCountry.name}</b><span>{Math.max(0,nextCountry.km-data.distance).toFixed(1)} km to unlock</span></div></>:<div><small>ALL DESTINATIONS DISCOVERED</small><b>World explorer!</b></div>}</div><div className="destination-progress"><div><span>Progress to next destination</span><b>{Math.round(progress)}%</b></div><div className="progress-track"><i style={{width:`${progress}%`}}/></div></div></section></div><section className="share-banner"><div className="share-art">🏅</div><div><div className="eyebrow">YOUR STORY IS WORTH SHARING</div><h2>Celebrate your little victories.</h2><p>Share your daily activity or your lifetime journey with friends.</p></div><button className="primary-btn" onClick={share}><Share2 size={16}/> Share achievement</button></section><div className="world-disclaimer"><span>ⓘ</span> Prototype only: no live GPS, step counter, or physical activity verification.</div></>;
}

function MiniRoute(){return <svg viewBox="0 0 360 190" className="route-svg" role="img" aria-label="Illustrative walking route map"><rect width="360" height="190" rx="14" fill="#edf1e9"/><path d="M0 45 L360 45 M0 130 L360 130 M85 0 L85 190 M265 0 L265 190" stroke="#fff" strokeWidth="13"/><path d="M0 90 L360 90 M175 0 L175 190" stroke="#d9e1d5" strokeWidth="3"/><path d="M32 145 C70 145 75 62 128 72 S190 150 220 112 S275 45 330 54" fill="none" stroke="#8d75d8" strokeWidth="5" strokeLinecap="round" strokeDasharray="7 6"/><circle cx="32" cy="145" r="8" fill="#56a77d" stroke="white" strokeWidth="3"/><circle cx="330" cy="54" r="8" fill="#e18b67" stroke="white" strokeWidth="3"/><text x="18" y="170" fontSize="10" fill="#56615a">START</text><text x="292" y="35" fontSize="10" fill="#56615a">FINISH</text><text x="180" y="178" textAnchor="middle" fontSize="11" fill="#7160ad" fontWeight="bold">Sample walking path · 5.0 km</text></svg>}
function RecordingModal({onStop}){return <div className="modal-backdrop"><div className="modal recording-modal"><div className="eyebrow">STEP RECORDING IN PROGRESS</div><h2>You're on an adventure!</h2><div className="record-map"><MiniRoute/></div><div className="recording-distance"><b>5.0</b><span>KM</span></div><p>Sample route recorded · Distance fixed for this prototype</p><button className="stop-record-btn" onClick={onStop}><span/> Stop recording steps</button><small className="modal-footnote">This is a simulated route, not your actual location.</small></div></div>}
function WorldShareModal({data,onClose}){const share=async()=>{const text=`🌍 I just completed a 5.0 km walk in Student's Adventure! Check out my journey.`;try{if(navigator.share)await navigator.share({title:"My 5 km adventure",text});else{await navigator.clipboard.writeText(text);alert('Share text copied!')}}catch{}};return <div className="modal-backdrop" onClick={onClose}><div className="modal share-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={onClose}><X/></button><div className="share-card-preview route-share-card"><div className="share-card-brand">✦ STUDENT'S ADVENTURE</div><div className="share-card-medal">🏃‍♀️</div><div className="eyebrow">WALK COMPLETED!</div><div className="share-card-distance">5.0 <small>KM</small></div><MiniRoute/><p>Every journey brings a new discovery.</p><div className="share-card-footer">SMALL STEPS. BIG ADVENTURES. ✦</div></div><h2>Congratulations, Explorer!</h2><p>Your 5 km path is ready to share with friends.</p><button className="primary-btn full" onClick={share}><Share2 size={16}/> Share to social media</button><button className="text-btn centered" onClick={onClose}>Close</button></div></div>}

function Inventory({inventory,tab,setTab,data,setData}){
  const tabs=['All','Outfit','Pet','Vehicle','Accessory'];
  const equip=(item)=>{
    setData(d=>({...d,equippedPet:item.type==='Pet'?item.id:d.equippedPet,equippedOutfit:item.type==='Outfit'?item.id:d.equippedOutfit}));
  };
  return <><PageTitle eyebrow="YOUR TREASURE CHEST" title="My collection" description="Every adventure brings something new. Take a look at the companions and treasures you've collected." action={<div className="collection-count"><Backpack size={17}/><b>{data.owned.length}</b><span>items</span></div>}/><div className="collection-summary"><div><span>🦊</span><div><b>{data.equippedPet?ITEMS.find(i=>i.id===data.equippedPet)?.name:'No pet equipped'}</b><small>Current companion</small></div></div><div><span>👕</span><div><b>{data.equippedOutfit?ITEMS.find(i=>i.id===data.equippedOutfit)?.name:'Explorer outfit'}</b><small>Current outfit</small></div></div></div><div className="filter-tabs">{tabs.map(t=><button className={tab===t?'selected':''} onClick={()=>setTab(t)} key={t}>{t}</button>)}</div>{inventory.length?<div className="inventory-grid">{inventory.map(item=><div className="item-card" key={item.id}><div className="item-art">{item.emoji}<span>✦</span></div><div className="item-details"><span className={`rarity ${item.rarity.toLowerCase()}`}>{item.rarity}</span><h3>{item.name}</h3><small>{item.type}</small><p>{item.desc}</p><button className="equip-btn" onClick={()=>equip(item)}>{(data.equippedPet===item.id||data.equippedOutfit===item.id)?'✓ Equipped':'Equip item'}</button></div></div>)}</div>:<div className="empty-state"><div>🎒</div><h3>No {tab.toLowerCase()} items yet</h3><p>Complete more missions to discover new treasures.</p></div>}<div className="inventory-tip"><Sparkles size={17}/><span><b>More treasures await!</b> Complete episodes in different adventure modes to grow your collection.</span></div></>;
}

function Achievements({data,totalDone,earnedCountries,share}){
  const list=[
    {icon:'🌱',name:'First Steps',desc:'Complete your first mission.',done:totalDone>=1,progress:`${Math.min(totalDone,1)}/1`},
    {icon:'📚',name:'Curious Explorer',desc:'Complete 5 story missions.',done:totalDone>=5,progress:`${Math.min(totalDone,5)}/5`},
    {icon:'🌍',name:'World Wanderer',desc:'Discover 3 destinations.',done:earnedCountries.length>=3,progress:`${Math.min(earnedCountries.length,3)}/3`},
    {icon:'🚶',name:'A Little Further',desc:'Walk a total of 10 km.',done:data.distance>=10,progress:`${Math.min(data.distance,10).toFixed(1)}/10 km`},
    {icon:'🎒',name:'Treasure Keeper',desc:'Collect 4 items.',done:data.owned.length>=4,progress:`${Math.min(data.owned.length,4)}/4`},
    {icon:'⭐',name:'Rising Star',desc:'Reach explorer level 5.',done:data.level>=5,progress:`Level ${data.level}/5`}
  ];
  return <><PageTitle eyebrow="MILESTONES & MEMORIES" title="Your achievements" description="Every mission completed and every little step deserves to be celebrated." action={<button className="outline-btn" onClick={share}><Share2 size={15}/> Share progress</button>}/><div className="achievement-overview"><div className="trophy-big">🏆</div><div><div className="eyebrow">YOUR ADVENTURE LEGACY</div><h2>{list.filter(a=>a.done).length} of {list.length} milestones unlocked</h2><p>Keep exploring. Your next achievement might be just around the corner.</p><div className="progress-track wide"><i style={{width:`${list.filter(a=>a.done).length/list.length*100}%`}}/></div></div></div><div className="achievement-grid">{list.map(a=><div className={`achievement-card ${a.done?'unlocked':''}`} key={a.name}><div className="achievement-icon">{a.icon}</div><div className="achievement-copy"><span className={a.done?'achievement-unlocked':'achievement-locked'}>{a.done?'UNLOCKED':'IN PROGRESS'}</span><h3>{a.name}</h3><p>{a.desc}</p><small>{a.progress}</small></div>{a.done&&<CheckCircle2 className="achievement-check"/>}</div>)}</div></>;
}

function Leaderboard({data}){const rows=[{name:'Luna Star',level:12,xp:3240,avatar:'🧚'},{name:'Oliver Quest',level:10,xp:2810,avatar:'🧑‍🚀'},{name:'Mia Blossom',level:8,xp:2140,avatar:'🧝'},{name:'You · Little Explorer',level:data.level,xp:data.xp,avatar:'🧙',you:true},{name:'Leo Wanderer',level:5,xp:980,avatar:'🦸'}].sort((a,b)=>b.xp-a.xp);return <><PageTitle eyebrow="COMMUNITY CHALLENGE" title="Explorer leaderboard" description="See how your adventure compares with other explorers. These are sample players for the prototype."/><div className="leaderboard-hero"><div>🏆</div><h2>Every explorer has a story.</h2><p>Earn XP from missions and world journeys to climb the ranks.</p></div><section className="panel leaderboard-panel"><div className="panel-heading"><div><div className="eyebrow">ALL-TIME RANKING</div><h2>Top explorers</h2></div><span className="soft-pill">DEMO PLAYERS</span></div>{rows.map((r,i)=><div className={`leader-row ${r.you?'you-row':''}`} key={r.name}><b className="leader-rank">{i===0?'👑':`#${i+1}`}</b><span className="leader-avatar">{r.avatar}</span><div className="leader-name"><b>{r.name}</b><small>Level {r.level}</small></div><strong>{r.xp.toLocaleString()} <small>XP</small></strong></div>)}</section></>}
const SHOP_ITEMS=[{...ITEMS[1],price:180,currency:'coins'},{...ITEMS[2],price:300,currency:'coins'},{...ITEMS[4],price:25,currency:'diamonds'},{...ITEMS[5],price:35,currency:'diamonds'},{id:'star-pet',name:'Starlight Bunny',type:'Pet',emoji:'🐰',rarity:'Epic',desc:'A little friend from the starry skies.',price:40,currency:'diamonds'},{id:'rainbow-car',name:'Rainbow Car',type:'Vehicle',emoji:'🚗',rarity:'Rare',desc:'A colorful ride for every adventure.',price:420,currency:'coins'}];
function Shop({data,setData,notify}){const buy=item=>{if(data.owned.includes(item.id)){notify('You already own this item.');return}const field=item.currency; if(data[field]<item.price){notify(`Not enough ${field}.`);return}setData(d=>({...d,[field]:d[field]-item.price,owned:[...d.owned,item.id]}));notify(`${item.name} added to your collection!`)};return <><PageTitle eyebrow="ADVENTURE MARKET" title="Explorer's shop" description="Spend the treasures you've earned to unlock outfits, pets, and vehicles."/><div className="shop-wallet"><span>🪙 {data.coins.toLocaleString()} coins</span><span>💎 {data.diamonds} diamonds</span></div><div className="shop-grid">{SHOP_ITEMS.map(item=>{const owned=data.owned.includes(item.id);return <div className="shop-card" key={item.id}><div className="shop-art">{item.emoji}<span>✦</span></div><div className="shop-info"><span className={`rarity ${item.rarity.toLowerCase()}`}>{item.rarity} · {item.type}</span><h3>{item.name}</h3><p>{item.desc}</p><button className="buy-btn" disabled={owned} onClick={()=>buy(item)}>{owned?'✓ Owned':<>{item.currency==='coins'?'🪙':'💎'} {item.price} · Buy</>}</button></div></div>})}</div><div className="inventory-tip"><Sparkles size={17}/><span><b>Your purchases are saved locally.</b> This shop uses demo currency and does not process real payments.</span></div></>}

function ShareModal({data,countries,onClose,onShare}){
  return <div className="modal-backdrop" onClick={onClose}><div className="modal share-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={onClose}><X/></button><div className="share-card-preview"><div className="share-card-brand">✦ STUDENT'S ADVENTURE</div><div className="share-card-medal">🌍</div><div className="eyebrow">MY WORLD JOURNEY</div><div className="share-card-distance">{data.distance.toFixed(1)} <small>KM</small></div><p>Every journey brings a new discovery.</p><div className="share-card-stats"><div><b>{countries.length}</b><span>Destinations</span></div><div><b>{data.completed.length}</b><span>Missions</span></div><div><b>{data.level}</b><span>Level</span></div></div><div className="share-card-footer">SMALL STEPS. BIG ADVENTURES. ✦</div></div><h2>Ready to share?</h2><p>Show your friends how far your adventure has taken you.</p><button className="primary-btn full" onClick={onShare}><Share2 size={16}/> Share my journey</button><button className="text-btn centered" onClick={onClose}>Maybe later</button></div></div>;
}


export default App;
