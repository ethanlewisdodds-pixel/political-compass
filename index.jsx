import { useState, useMemo } from "react";

const Q = [
  // ── ECONOMY (1–20) ──────────────────────────────────────────────────────────
  {id:1, text:"The government should nationalise key industries such as rail, water, and energy.", cat:"Economy", e:-2, a:0, n:0},
  {id:2, text:"Higher taxes on the wealthy are necessary to adequately fund public services.", cat:"Economy", e:-1.5, a:0, n:0},
  {id:3, text:"Free markets, with minimal government interference, are the most efficient way to organise an economy.", cat:"Economy", e:2, a:0, n:0},
  {id:4, text:"The government should introduce a Universal Basic Income.", cat:"Economy", e:-1.5, a:-0.5, n:0},
  {id:5, text:"Workers should have significantly stronger legal protections against employers.", cat:"Economy", e:-1.5, a:0, n:0},
  {id:6, text:"The minimum wage should be substantially increased beyond current levels.", cat:"Economy", e:-1.5, a:0, n:0},
  {id:7, text:"Private companies running NHS services improves efficiency and quality of care.", cat:"Economy", e:2, a:0, n:0},
  {id:8, text:"The government spends too much on welfare, creating dependency rather than opportunity.", cat:"Economy", e:1.5, a:0.5, n:0},
  {id:9, text:"Trade unions play a vital role in protecting workers' rights and should be strengthened.", cat:"Economy", e:-1.5, a:-0.5, n:0},
  {id:10, text:"Reducing the national debt should take priority over maintaining or increasing public spending.", cat:"Economy", e:1.5, a:0, n:0},
  {id:11, text:"Wealth inequality in the UK has reached unacceptable levels and must be actively reduced.", cat:"Economy", e:-1.5, a:0, n:0},
  {id:12, text:"Corporation tax should be kept low to attract investment and grow the economy.", cat:"Economy", e:1.5, a:0, n:0},
  {id:13, text:"The government should invest heavily in building new social housing.", cat:"Economy", e:-1.5, a:0, n:0},
  {id:14, text:"The privatisation of public utilities has generally been beneficial for consumers.", cat:"Economy", e:2, a:0, n:0},
  {id:15, text:"Universal healthcare, free at the point of use, must be protected from market forces.", cat:"Economy", e:-1, a:0, n:0},
  {id:16, text:"Economic growth should be prioritised over redistributive taxation policies.", cat:"Economy", e:1.5, a:0, n:0},
  {id:17, text:"Banks and financial institutions require much stricter government regulation.", cat:"Economy", e:-1.5, a:0.5, n:0},
  {id:18, text:"Zero-hours contracts should be banned to give workers greater security.", cat:"Economy", e:-1.5, a:0.5, n:0},
  {id:19, text:"Inheritance tax should be abolished as it unfairly penalises families passing on assets.", cat:"Economy", e:1.5, a:0, n:0},
  {id:20, text:"The state should own and operate the country's core broadband and digital infrastructure.", cat:"Economy", e:-1.5, a:0, n:0},

  // ── SOCIAL (21–40) ──────────────────────────────────────────────────────────
  {id:21, text:"Drug possession for personal use should be decriminalised.", cat:"Social", e:0, a:-2, n:0},
  {id:22, text:"The government should have the power to detain suspected terrorists for extended periods without charge.", cat:"Social", e:0, a:2, n:0},
  {id:23, text:"Expanding CCTV surveillance makes communities safer and its use should be increased.", cat:"Social", e:0, a:1.5, n:0},
  {id:24, text:"Sex work should be fully legalised and regulated by the state.", cat:"Social", e:0, a:-2, n:0},
  {id:25, text:"Traditional family structures are the foundation of a healthy and stable society.", cat:"Social", e:0, a:1.5, n:-0.5},
  {id:26, text:"Freedom of speech should be near-absolute, even when views are offensive or deeply controversial.", cat:"Social", e:0, a:-2, n:0},
  {id:27, text:"The government should restrict access to harmful or extremist content online.", cat:"Social", e:0, a:1.5, n:0},
  {id:28, text:"Religious institutions play an important and positive role in British public life.", cat:"Social", e:0, a:1.5, n:-0.5},
  {id:29, text:"Cannabis should be legalised and regulated similarly to alcohol.", cat:"Social", e:0, a:-2, n:0},
  {id:30, text:"Schools should place greater emphasis on teaching British history, values, and traditions.", cat:"Social", e:0, a:1.5, n:-1.5},
  {id:31, text:"People convicted of serious crimes should receive significantly longer prison sentences.", cat:"Social", e:0, a:2, n:0},
  {id:32, text:"Assisted dying should be legally available for terminally ill patients who wish it.", cat:"Social", e:0, a:-2, n:0},
  {id:33, text:"The monarchy plays an important and positive role in British society and should be preserved.", cat:"Social", e:0, a:1.5, n:-1},
  {id:34, text:"Hate speech legislation is a necessary protection for vulnerable groups in society.", cat:"Social", e:0, a:1, n:0},
  {id:35, text:"The state should have no role in regulating matters of personal morality between consenting adults.", cat:"Social", e:0, a:-2, n:0},
  {id:36, text:"A written constitution would strengthen British democracy and better protect civil liberties.", cat:"Social", e:0, a:-1.5, n:0},
  {id:37, text:"The voting age should be lowered to 16.", cat:"Social", e:0, a:-1, n:0},
  {id:38, text:"Life sentences should mean whole-life imprisonment with no possibility of parole.", cat:"Social", e:0, a:2, n:0},
  {id:39, text:"People should be able to legally change their gender through self-identification, without requiring medical gatekeeping.", cat:"Social", e:0, a:-2, n:0},
  {id:40, text:"The House of Lords should be replaced with a fully elected second chamber.", cat:"Social", e:0, a:-1.5, n:0},

  // ── IMMIGRATION & IDENTITY (41–60) ─────────────────────────────────────────
  {id:41, text:"Immigration has been broadly positive for Britain's culture and economy.", cat:"Immigration & Identity", e:0, a:0, n:2},
  {id:42, text:"The UK should play a leading role in international institutions such as the United Nations.", cat:"Immigration & Identity", e:0, a:0, n:1.5},
  {id:43, text:"Net migration to the UK should be significantly and urgently reduced.", cat:"Immigration & Identity", e:0, a:0.5, n:-2},
  {id:44, text:"Britain was right to leave the European Union.", cat:"Immigration & Identity", e:0, a:0, n:-2},
  {id:45, text:"The UK should seek to rejoin the EU's single market.", cat:"Immigration & Identity", e:0, a:0, n:2},
  {id:46, text:"Multiculturalism has been a success in the United Kingdom.", cat:"Immigration & Identity", e:0, a:0, n:2},
  {id:47, text:"Preserving a distinct British cultural identity should be a key government priority.", cat:"Immigration & Identity", e:0, a:0.5, n:-2},
  {id:48, text:"The UK should accept significantly more refugees and asylum seekers.", cat:"Immigration & Identity", e:0, a:0, n:2},
  {id:49, text:"The UK should prioritise trade and diplomatic ties with Commonwealth nations over European ones.", cat:"Immigration & Identity", e:0, a:0, n:-1.5},
  {id:50, text:"The UK should cooperate much more closely with European allies on defence and foreign policy.", cat:"Immigration & Identity", e:0, a:0, n:1.5},
  {id:51, text:"Illegal immigrants should be deported as swiftly as possible.", cat:"Immigration & Identity", e:0, a:1, n:-2},
  {id:52, text:"Foreign aid spending is an important and effective part of Britain's role in the world.", cat:"Immigration & Identity", e:0, a:0, n:2},
  {id:53, text:"The UK should have much tighter controls on who is permitted to enter the country.", cat:"Immigration & Identity", e:0, a:0.5, n:-2},
  {id:54, text:"Being a good global citizen is more important than putting one's own nation first.", cat:"Immigration & Identity", e:0, a:0, n:2},
  {id:55, text:"Immigrants who come to the UK should be actively required to integrate into British society.", cat:"Immigration & Identity", e:0, a:1, n:-1.5},
  {id:56, text:"International trade agreements should generally take priority over protecting domestic industries.", cat:"Immigration & Identity", e:0.5, a:0, n:1.5},
  {id:57, text:"The UK should increase its spending on international development to help poorer nations.", cat:"Immigration & Identity", e:-0.5, a:0, n:2},
  {id:58, text:"Scottish independence would be bad for both Scotland and the rest of the United Kingdom.", cat:"Immigration & Identity", e:0, a:0.5, n:-1},
  {id:59, text:"Britain should pursue a fully independent foreign policy, free from American influence.", cat:"Immigration & Identity", e:0, a:0, n:-1},
  {id:60, text:"The UK should welcome skilled workers from anywhere in the world regardless of nationality.", cat:"Immigration & Identity", e:0.5, a:0, n:1.5},

  // ── ENVIRONMENT (61–70) ─────────────────────────────────────────────────────
  {id:61, text:"Climate change is an existential threat requiring urgent and radical government intervention.", cat:"Environment", e:-1.5, a:1, n:0.5},
  {id:62, text:"Nuclear power should be significantly expanded as part of the UK's clean energy strategy.", cat:"Environment", e:-0.5, a:0, n:-0.5},
  {id:63, text:"Economic growth should be sacrificed if necessary to protect the natural environment.", cat:"Environment", e:-2, a:0, n:0},
  {id:64, text:"Environmental regulations place too great a burden on businesses and should be reduced.", cat:"Environment", e:2, a:-0.5, n:0},
  {id:65, text:"The government should ban the sale of new petrol and diesel vehicles by 2030.", cat:"Environment", e:-0.5, a:1.5, n:0},
  {id:66, text:"Intensive animal agriculture should face strict government regulation to reduce environmental harm.", cat:"Environment", e:-0.5, a:1.5, n:0},
  {id:67, text:"The UK should meet and exceed its international climate commitments even if other nations do not.", cat:"Environment", e:-0.5, a:0, n:1.5},
  {id:68, text:"Carbon taxes are an effective and fair mechanism to reduce UK greenhouse gas emissions.", cat:"Environment", e:-1, a:0.5, n:0},
  {id:69, text:"Rewilding and nature conservation should be a major national priority.", cat:"Environment", e:-1, a:0, n:0},
  {id:70, text:"The green energy transition should be market-led rather than government-mandated.", cat:"Environment", e:2, a:-1, n:0},

  // ── DEMOCRACY & RIGHTS (71–80) ──────────────────────────────────────────────
  {id:71, text:"The first-past-the-post electoral system should be replaced with proportional representation.", cat:"Democracy & Rights", e:0, a:-2, n:0},
  {id:72, text:"Parliament should have much stronger powers to scrutinise and check executive power.", cat:"Democracy & Rights", e:0, a:-2, n:0},
  {id:73, text:"The UK's human rights laws too often protect criminals at the expense of victims and public safety.", cat:"Democracy & Rights", e:0, a:2, n:-1},
  {id:74, text:"Freedom of the press is vital and must be protected from all government interference.", cat:"Democracy & Rights", e:0, a:-2, n:0},
  {id:75, text:"The right to protest, even if it causes significant public disruption, must be legally protected.", cat:"Democracy & Rights", e:0, a:-2, n:0},
  {id:76, text:"The police should be given greater powers to tackle crime and public disorder.", cat:"Democracy & Rights", e:0, a:2, n:0},
  {id:77, text:"Local councils and communities should have far more autonomy from central government.", cat:"Democracy & Rights", e:0, a:-1.5, n:0},
  {id:78, text:"Strict limits on political donations are essential for a healthy and fair democracy.", cat:"Democracy & Rights", e:-1, a:1, n:0},
  {id:79, text:"The government should take active steps to reduce the spread of misinformation online.", cat:"Democracy & Rights", e:0, a:1.5, n:0},
  {id:80, text:"Citizens' assemblies, chosen by lottery rather than election, should help shape government policy.", cat:"Democracy & Rights", e:0, a:-1.5, n:0},
];

// e = economic (-10 left … +10 right)
// a = auth    (-10 libertarian … +10 authoritarian)
// n = nat     (-10 nationalist … +10 globalist)
const TRIBES = [
  // ── Parties ──
  {name:"Conservative Party",  type:"party",     e:4,   a:3,   n:-2,  color:"#3b82f6",  desc:"Centre-right: free markets, traditional values, British sovereignty."},
  {name:"Labour Party",        type:"party",     e:-3,  a:1,   n:1,   color:"#ef4444",  desc:"Centre-left: workers' rights, strong public services, moderate internationalism."},
  {name:"Liberal Democrats",   type:"party",     e:-1,  a:-3,  n:4,   color:"#f59e0b",  desc:"Centrist liberal: civil liberties, EU alignment, proportional representation."},
  {name:"Reform UK",           type:"party",     e:3,   a:4,   n:-6,  color:"#06b6d4",  desc:"Right-wing populist: strict immigration, national sovereignty, social conservatism."},
  {name:"Green Party",         type:"party",     e:-6,  a:-3,  n:3,   color:"#22c55e",  desc:"Left-wing environmentalist: radical green policies, social justice, internationalism."},
  {name:"SNP",                 type:"party",     e:-4,  a:-1,  n:3,   color:"#eab308",  desc:"Social democratic & pro-independence: Scottish identity, pro-EU, centre-left economics."},
  {name:"UKIP",                type:"party",     e:2,   a:3,   n:-7,  color:"#a855f7",  desc:"Hard Eurosceptic populist: strongly nationalist, anti-immigration, socially conservative."},
  {name:"Plaid Cymru",         type:"party",     e:-4,  a:-1,  n:2,   color:"#86efac",  desc:"Welsh nationalist & social democratic: pro-independence, progressive values, pro-EU."},
  // ── Archetypes ──
  {name:"Corbynite Socialist",    type:"archetype", e:-8,  a:-1,  n:-1,  color:"#dc2626",  desc:"Hard left: radical nationalisation, wealth redistribution, anti-imperialism, anti-NATO."},
  {name:"Blue Labour",            type:"archetype", e:-4,  a:3,   n:-3,  color:"#991b1b",  desc:"Culturally conservative left: community, family, workers' rights — patriotic socialism."},
  {name:"Social Democrat",        type:"archetype", e:-4,  a:-1,  n:2,   color:"#f87171",  desc:"Moderate left: strong public services, robust welfare state, international cooperation."},
  {name:"One Nation Conservative",type:"archetype", e:2,   a:2,   n:0,   color:"#60a5fa",  desc:"Moderate right: social cohesion, pragmatic economics, paternalist one-nation unity."},
  {name:"Thatcherite",            type:"archetype", e:7,   a:2,   n:-2,  color:"#1d4ed8",  desc:"Hard free-market right: privatisation, minimal state, individual enterprise, firm law and order."},
  {name:"Classical Liberal",      type:"archetype", e:4,   a:-6,  n:2,   color:"#fbbf24",  desc:"Free-market and socially liberal: minimal state, strong individual rights, open economy."},
  {name:"Libertarian",            type:"archetype", e:6,   a:-8,  n:1,   color:"#fde047",  desc:"Minimal state, maximum freedom: against almost all government intervention, social and economic."},
  {name:"Green Socialist",        type:"archetype", e:-7,  a:-2,  n:4,   color:"#4ade80",  desc:"Eco-socialist: radical environmentalism combined with left-wing economics and internationalism."},
  {name:"Liberal Progressive",    type:"archetype", e:-2,  a:-5,  n:5,   color:"#f472b6",  desc:"Culturally liberal and globalist: individual rights, diversity, identity politics, internationalism."},
  {name:"Civic Nationalist",      type:"archetype", e:1,   a:2,   n:-5,  color:"#fb923c",  desc:"Patriotic and integrationist: national identity, controlled immigration, social order."},
  {name:"Populist Right",         type:"archetype", e:1,   a:5,   n:-7,  color:"#f97316",  desc:"Strongly nationalist and authoritarian: hostile to immigration, liberal elites, and globalism."},
  {name:"Centrist Technocrat",    type:"archetype", e:0,   a:0,   n:0,   color:"#94a3b8",  desc:"Pragmatic and evidence-based: draws from left and right without strong ideological commitment."},
  {name:"Democratic Socialist",   type:"archetype", e:-6,  a:-2,  n:1,   color:"#f43f5e",  desc:"Left-wing and democratic: public ownership, strong welfare, civil liberties, trade union power."},
  {name:"Traditional Conservative",type:"archetype",e:3,   a:5,   n:-3,  color:"#2563eb",  desc:"Socially conservative: order, tradition, religion, firm approach to law, gradual change only."},
];

const CAT_META = {
  "Economy":              { color:"#3b82f6", bg:"#1e3a5f" },
  "Social":               { color:"#a855f7", bg:"#3b0764" },
  "Immigration & Identity":{ color:"#f59e0b", bg:"#451a03" },
  "Environment":          { color:"#22c55e", bg:"#052e16" },
  "Democracy & Rights":   { color:"#ef4444", bg:"#450a0a" },
};

const ANSWER_OPTS = [
  { label:"Strongly Agree",     v:2,  ring:"ring-emerald-400",  bg:"bg-emerald-900/60",  text:"text-emerald-300" },
  { label:"Agree",              v:1,  ring:"ring-emerald-600",  bg:"bg-emerald-950/60",  text:"text-emerald-400" },
  { label:"Neutral / No Opinion",v:0, ring:"ring-slate-500",   bg:"bg-slate-800/60",    text:"text-slate-400"   },
  { label:"Disagree",           v:-1, ring:"ring-rose-600",    bg:"bg-rose-950/60",     text:"text-rose-400"    },
  { label:"Strongly Disagree",  v:-2, ring:"ring-rose-400",    bg:"bg-rose-900/60",     text:"text-rose-300"    },
];

function normalize(val, posMax, negMax) {
  if (val >= 0) return posMax > 0 ? (val / posMax) * 10 : 0;
  return negMax < 0 ? (val / Math.abs(negMax)) * 10 : 0;
}

function dist3(s, t) {
  return Math.sqrt((s.e - t.e) ** 2 + (s.a - t.a) ** 2 + (s.n - t.n) ** 2);
}

function ScoreBar({ label, leftLabel, rightLabel, leftColor, rightColor, value }) {
  const pct = ((value + 10) / 20) * 100;
  const absV = Math.abs(value);
  const side = value < -0.4 ? leftLabel : value > 0.4 ? rightLabel : "Balanced";
  return (
    <div className="mb-5">
      <div className="flex justify-between text-xs mb-1.5 font-medium tracking-wide uppercase" style={{fontSize:"10px"}}>
        <span style={{color: leftColor}}>{leftLabel}</span>
        <span style={{color: rightColor}}>{rightLabel}</span>
      </div>
      <div className="relative h-2 rounded-full overflow-hidden" style={{background:"rgba(255,255,255,0.08)"}}>
        <div className="absolute inset-0" style={{background:`linear-gradient(to right, ${leftColor}33, ${rightColor}33)`}}/>
        <div className="absolute top-0 bottom-0 w-0.5 bg-white/20" style={{left:"50%"}}/>
        <div
          className="absolute top-0 h-2 w-2 rounded-full shadow-lg transform -translate-x-1/2 transition-all duration-700"
          style={{left:`${pct}%`, background:"white", boxShadow:`0 0 8px ${value < 0 ? leftColor : rightColor}`}}
        />
      </div>
      <div className="flex justify-between items-center mt-1.5 text-xs">
        <span style={{color:"rgba(255,255,255,0.5)", fontSize:"10px"}}>{label}</span>
        <span className="font-semibold" style={{color: value < -0.4 ? leftColor : value > 0.4 ? rightColor : "rgba(255,255,255,0.7)", fontSize:"10px"}}>
          {side} {absV > 0.3 && `(${value > 0 ? "+" : ""}${value})`}
        </span>
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("intro");
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [showAllParties, setShowAllParties] = useState(false);
  const [showAllArch, setShowAllArch] = useState(false);

  const q = Q[idx];
  const prog = (idx / Q.length) * 100;
  const answeredSoFar = Object.keys(answers).length;

  const goNext = () => {
    if (selected === null) return;
    const newA = { ...answers, [q.id]: selected };
    setAnswers(newA);
    if (idx + 1 < Q.length) {
      const nextQ = Q[idx + 1];
      setSelected(newA[nextQ.id] ?? null);
      setIdx(idx + 1);
    } else {
      setScreen("results");
    }
  };

  const goPrev = () => {
    if (idx === 0) return;
    const prevQ = Q[idx - 1];
    setSelected(answers[prevQ.id] ?? null);
    setIdx(idx - 1);
  };

  const restart = () => {
    setScreen("intro"); setIdx(0); setAnswers({});
    setSelected(null); setShowAllParties(false); setShowAllArch(false);
  };

  const scores = useMemo(() => {
    if (screen !== "results") return null;
    let e=0,a=0,n=0,ep=0,en=0,ap=0,an=0,np=0,nn=0;
    Q.forEach(q => {
      const v = answers[q.id] ?? 0;
      e += v * q.e; a += v * q.a; n += v * q.n;
      ep += Math.max(q.e,0)*2; en += Math.min(q.e,0)*2;
      ap += Math.max(q.a,0)*2; an += Math.min(q.a,0)*2;
      np += Math.max(q.n,0)*2; nn += Math.min(q.n,0)*2;
    });
    return {
      e: +normalize(e,ep,en).toFixed(1),
      a: +normalize(a,ap,an).toFixed(1),
      n: +normalize(n,np,nn).toFixed(1),
    };
  }, [screen, answers]);

  const matches = useMemo(() => {
    if (!scores) return null;
    const d = t => dist3(scores, t);
    return {
      parties:    [...TRIBES.filter(t=>t.type==="party")].sort((a,b)=>d(a)-d(b)),
      archetypes: [...TRIBES.filter(t=>t.type==="archetype")].sort((a,b)=>d(a)-d(b)),
    };
  }, [scores]);

  // ── INTRO ────────────────────────────────────────────────────────────────────
  if (screen === "intro") {
    return (
      <div style={{minHeight:"100vh", background:"#080b0f", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Georgia', serif", padding:"24px"}}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Libre+Franklin:wght@300;400;500;600&display=swap');
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body { background: #080b0f; }
          .btn-primary { background: white; color: #080b0f; font-family: 'Libre Franklin', sans-serif; font-weight: 600; font-size: 15px; letter-spacing: 0.08em; text-transform: uppercase; padding: 14px 40px; border: none; cursor: pointer; transition: all 0.2s; }
          .btn-primary:hover { background: #e2e8f0; transform: translateY(-1px); }
          .fade-in { animation: fadeIn 0.8s ease forwards; }
          @keyframes fadeIn { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
          .stagger-1 { animation-delay: 0.1s; opacity: 0; }
          .stagger-2 { animation-delay: 0.25s; opacity: 0; }
          .stagger-3 { animation-delay: 0.4s; opacity: 0; }
          .stagger-4 { animation-delay: 0.6s; opacity: 0; }
          .divider { width: 60px; height: 2px; background: white; margin: 20px auto; }
          .stat-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); padding: 20px; text-align: center; }
        `}</style>
        <div style={{maxWidth:"520px", width:"100%", textAlign:"center"}}>
          <p className="fade-in stagger-1" style={{fontFamily:"'Libre Franklin', sans-serif", fontSize:"11px", letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(255,255,255,0.4)", marginBottom:"24px"}}>
            Political Self-Assessment
          </p>
          <h1 className="fade-in stagger-2" style={{fontFamily:"'Playfair Display', serif", fontSize:"clamp(36px,8vw,56px)", fontWeight:"900", color:"white", lineHeight:"1.05", marginBottom:"8px"}}>
            UK Political<br/>Compass
          </h1>
          <div className="fade-in stagger-2 divider"/>
          <p className="fade-in stagger-3" style={{fontFamily:"'Libre Franklin', sans-serif", fontSize:"15px", color:"rgba(255,255,255,0.55)", lineHeight:"1.6", marginBottom:"36px"}}>
            Eighty carefully-constructed questions across five policy domains. Three axes of political measurement. Twenty-one British political tribes.
          </p>
          <div className="fade-in stagger-3" style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"12px", marginBottom:"36px"}}>
            {[["80","Questions"],["3","Axes"],["21","Tribes"]].map(([n,l]) => (
              <div key={l} className="stat-card">
                <div style={{fontFamily:"'Playfair Display',serif", fontSize:"32px", fontWeight:"700", color:"white"}}>{n}</div>
                <div style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"11px", letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(255,255,255,0.35)", marginTop:"4px"}}>{l}</div>
              </div>
            ))}
          </div>
          <div className="fade-in stagger-3" style={{background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", padding:"20px", marginBottom:"36px", textAlign:"left"}}>
            <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"11px", letterSpacing:"0.15em", textTransform:"uppercase", color:"rgba(255,255,255,0.35)", marginBottom:"14px"}}>What is measured</p>
            {[
              ["Economic",       "Left–Right",         "#ef4444","#3b82f6"],
              ["Social",         "Libertarian–Authoritarian","#22c55e","#f97316"],
              ["International",  "Nationalist–Globalist","#eab308","#06b6d4"],
            ].map(([ax,range,lc,rc]) => (
              <div key={ax} style={{display:"flex", alignItems:"center", gap:"10px", marginBottom:"10px"}}>
                <div style={{width:"28px", height:"2px", background:`linear-gradient(to right,${lc},${rc})`}}/>
                <span style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"13px", color:"rgba(255,255,255,0.6)"}}>
                  <span style={{color:"white", fontWeight:"500"}}>{ax}</span> · {range}
                </span>
              </div>
            ))}
          </div>
          <div className="fade-in stagger-4">
            <button className="btn-primary" onClick={()=>setScreen("quiz")}>Begin Assessment →</button>
            <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"11px", color:"rgba(255,255,255,0.25)", marginTop:"16px", letterSpacing:"0.05em"}}>Approximately 10–15 minutes</p>
          </div>
        </div>
      </div>
    );
  }

  // ── QUIZ ─────────────────────────────────────────────────────────────────────
  if (screen === "quiz") {
    const meta = CAT_META[q.cat] || { color:"#888", bg:"#111" };
    return (
      <div style={{minHeight:"100vh", background:"#080b0f", display:"flex", flexDirection:"column", fontFamily:"'Georgia', serif"}}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Libre+Franklin:wght@300;400;500;600&display=swap');
          * { box-sizing:border-box; margin:0; padding:0; }
          body { background: #080b0f; }
          .ans-btn { width:100%; text-align:left; padding:14px 18px; border-radius:4px; border:1px solid rgba(255,255,255,0.08); background:rgba(255,255,255,0.03); cursor:pointer; transition:all 0.15s; display:flex; align-items:center; gap:12px; }
          .ans-btn:hover { border-color:rgba(255,255,255,0.2); background:rgba(255,255,255,0.06); }
          .ans-btn.selected { border-color:white !important; background:rgba(255,255,255,0.1) !important; }
          .nav-btn { padding:12px 24px; border:1px solid rgba(255,255,255,0.15); background:transparent; color:rgba(255,255,255,0.6); cursor:pointer; font-family:'Libre Franklin',sans-serif; font-size:13px; letter-spacing:0.05em; transition:all 0.15s; border-radius:2px; }
          .nav-btn:hover:not(:disabled) { border-color:rgba(255,255,255,0.4); color:white; }
          .nav-btn:disabled { opacity:0.2; cursor:default; }
          .nav-btn-primary { padding:12px 32px; border:none; background:white; color:#080b0f; cursor:pointer; font-family:'Libre Franklin',sans-serif; font-size:13px; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; transition:all 0.15s; border-radius:2px; flex:1; }
          .nav-btn-primary:hover:not(:disabled) { background:#e2e8f0; }
          .nav-btn-primary:disabled { opacity:0.2; cursor:default; }
          .q-fade { animation: qFade 0.2s ease; }
          @keyframes qFade { from { opacity:0; transform:translateX(8px); } to { opacity:1; transform:translateX(0); } }
        `}</style>

        {/* Progress bar */}
        <div style={{height:"3px", background:"rgba(255,255,255,0.06)"}}>
          <div style={{height:"100%", background:`linear-gradient(to right, ${meta.color}, rgba(255,255,255,0.5))`, width:`${prog}%`, transition:"width 0.4s ease"}}/>
        </div>

        <div style={{flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"24px"}}>
          <div style={{maxWidth:"640px", width:"100%"}} className="q-fade">

            {/* Meta row */}
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"28px"}}>
              <span style={{
                fontFamily:"'Libre Franklin',sans-serif", fontSize:"10px", letterSpacing:"0.2em",
                textTransform:"uppercase", padding:"5px 12px", border:`1px solid ${meta.color}44`,
                color:meta.color, background:`${meta.bg}88`
              }}>{q.cat}</span>
              <span style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"12px", color:"rgba(255,255,255,0.3)", letterSpacing:"0.05em"}}>
                {idx+1} <span style={{color:"rgba(255,255,255,0.15)"}}>/</span> {Q.length}
              </span>
            </div>

            {/* Question */}
            <div style={{marginBottom:"32px"}}>
              <p style={{fontFamily:"'Playfair Display',serif", fontSize:"clamp(17px,3vw,21px)", color:"white", lineHeight:"1.55", fontWeight:"400"}}>
                "{q.text}"
              </p>
            </div>

            {/* Answers */}
            <div style={{display:"flex", flexDirection:"column", gap:"8px", marginBottom:"28px"}}>
              {ANSWER_OPTS.map(opt => (
                <button
                  key={opt.v}
                  className={`ans-btn ${selected === opt.v ? "selected" : ""}`}
                  onClick={() => setSelected(opt.v)}
                >
                  <div style={{
                    width:"16px", height:"16px", borderRadius:"50%",
                    border:`2px solid ${selected===opt.v ? "white" : "rgba(255,255,255,0.2)"}`,
                    background: selected===opt.v ? "white" : "transparent",
                    flexShrink:0, transition:"all 0.15s"
                  }}/>
                  <span style={{
                    fontFamily:"'Libre Franklin',sans-serif",
                    fontSize:"14px",
                    color: selected===opt.v ? "white" : "rgba(255,255,255,0.65)",
                    fontWeight: selected===opt.v ? "500" : "400"
                  }}>{opt.label}</span>
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div style={{display:"flex", gap:"10px"}}>
              <button className="nav-btn" onClick={goPrev} disabled={idx===0}>← Back</button>
              <button className="nav-btn-primary" onClick={goNext} disabled={selected===null}>
                {idx+1 === Q.length ? "View Results →" : "Next →"}
              </button>
            </div>
          </div>
        </div>

        {/* Category dot progress */}
        <div style={{padding:"16px", display:"flex", gap:"16px", justifyContent:"center", flexWrap:"wrap"}}>
          {Object.entries(CAT_META).map(([cat, m]) => {
            const catQs = Q.filter(qx=>qx.cat===cat);
            const done  = catQs.filter(qx=>answers[qx.id]!==undefined).length;
            return (
              <div key={cat} style={{display:"flex", gap:"3px", alignItems:"center"}}>
                {catQs.map((_,i)=>(
                  <div key={i} style={{
                    width:"5px", height:"5px", borderRadius:"50%",
                    background: i < done ? m.color : "rgba(255,255,255,0.1)",
                    transition:"background 0.3s"
                  }}/>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ── RESULTS ──────────────────────────────────────────────────────────────────
  if (screen === "results") {
    const { e, a, n } = scores;
    const topParty = matches.parties[0];
    const topArch  = matches.archetypes[0];

    // Compass SVG
    const SZ = 280, CX = 140, CY = 140, R = 115;
    const toXY = (ev, av) => ({ x: CX + (ev/10)*R, y: CY + (av/10)*R });
    const userXY = toXY(e, a);

    const eLabel = e < -3 ? "Left" : e > 3 ? "Right" : "Centre";
    const aLabel = a < -3 ? "Libertarian" : a > 3 ? "Authoritarian" : "Moderate";
    const nLabel = n < -3 ? "Nationalist" : n > 3 ? "Globalist" : "Balanced";

    return (
      <div style={{minHeight:"100vh", background:"#080b0f", fontFamily:"'Georgia', serif", paddingBottom:"60px"}}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Libre+Franklin:wght@300;400;500;600&display=swap');
          * { box-sizing:border-box; margin:0; padding:0; }
          body { background:#080b0f; }
          .r-card { background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:2px; padding:24px; }
          .tribe-row { display:flex; align-items:flex-start; gap:12px; padding:10px 0; border-bottom:1px solid rgba(255,255,255,0.05); }
          .tribe-row:last-child { border-bottom:none; }
          .show-more-btn { background:none; border:none; color:rgba(255,255,255,0.3); font-family:'Libre Franklin',sans-serif; font-size:11px; letter-spacing:0.12em; text-transform:uppercase; cursor:pointer; margin-top:8px; padding:4px 0; transition:color 0.15s; }
          .show-more-btn:hover { color:rgba(255,255,255,0.6); }
          .restart-btn { background:none; border:1px solid rgba(255,255,255,0.15); color:rgba(255,255,255,0.5); font-family:'Libre Franklin',sans-serif; font-size:11px; letter-spacing:0.15em; text-transform:uppercase; padding:12px 28px; cursor:pointer; transition:all 0.15s; border-radius:2px; }
          .restart-btn:hover { border-color:rgba(255,255,255,0.35); color:rgba(255,255,255,0.8); }
          .results-grid { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
          @media(max-width:640px){ .results-grid { grid-template-columns:1fr; } }
        `}</style>

        <div style={{maxWidth:"720px", margin:"0 auto", padding:"40px 20px"}}>

          {/* Header */}
          <div style={{textAlign:"center", marginBottom:"40px"}}>
            <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"10px", letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(255,255,255,0.3)", marginBottom:"12px"}}>
              Assessment Complete
            </p>
            <h1 style={{fontFamily:"'Playfair Display',serif", fontSize:"clamp(28px,6vw,42px)", fontWeight:"900", color:"white", lineHeight:"1.1"}}>
              Your Political Profile
            </h1>
            <div style={{width:"40px", height:"2px", background:"white", margin:"16px auto"}}/>
          </div>

          {/* Primary identity card */}
          <div style={{
            background:`linear-gradient(135deg, ${topArch.color}18, rgba(255,255,255,0.02))`,
            border:`1px solid ${topArch.color}44`,
            borderRadius:"2px", padding:"28px", marginBottom:"20px", textAlign:"center"
          }}>
            <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"10px", letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(255,255,255,0.35)", marginBottom:"10px"}}>
              Closest Ideological Match
            </p>
            <h2 style={{fontFamily:"'Playfair Display',serif", fontSize:"clamp(22px,5vw,32px)", fontWeight:"700", color:topArch.color, marginBottom:"10px"}}>
              {topArch.name}
            </h2>
            <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"14px", color:"rgba(255,255,255,0.6)", lineHeight:"1.55", maxWidth:"480px", margin:"0 auto 16px"}}>
              {topArch.desc}
            </p>
            <div style={{display:"inline-flex", alignItems:"center", gap:"8px", background:"rgba(255,255,255,0.06)", padding:"6px 16px", borderRadius:"100px"}}>
              <div style={{width:"8px", height:"8px", borderRadius:"50%", background:topParty.color}}/>
              <span style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"12px", color:"rgba(255,255,255,0.5)"}}>
                Closest party: <strong style={{color:"white"}}>{topParty.name}</strong>
              </span>
            </div>
            <div style={{marginTop:"12px", display:"flex", gap:"12px", justifyContent:"center", flexWrap:"wrap"}}>
              {[
                {label:eLabel, axis:"Economic"},
                {label:aLabel, axis:"Social"},
                {label:nLabel, axis:"International"},
              ].map(({label,axis})=>(
                <span key={axis} style={{
                  fontFamily:"'Libre Franklin',sans-serif", fontSize:"11px", letterSpacing:"0.1em",
                  padding:"4px 10px", border:"1px solid rgba(255,255,255,0.12)",
                  color:"rgba(255,255,255,0.5)"
                }}>
                  {axis}: <strong style={{color:"white"}}>{label}</strong>
                </span>
              ))}
            </div>
          </div>

          {/* Compass + Scores */}
          <div className="results-grid" style={{marginBottom:"20px"}}>
            {/* Compass */}
            <div className="r-card">
              <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"10px", letterSpacing:"0.18em", textTransform:"uppercase", color:"rgba(255,255,255,0.3)", marginBottom:"16px"}}>
                Political Compass
              </p>
              <svg width={SZ} height={SZ} viewBox={`0 0 ${SZ} ${SZ}`} style={{display:"block", margin:"0 auto"}}>
                {/* Quadrant backgrounds */}
                <rect x={CX-R} y={CY-R} width={R} height={R} fill="#14532d" opacity="0.35"/>
                <rect x={CX}   y={CY-R} width={R} height={R} fill="#78350f" opacity="0.35"/>
                <rect x={CX-R} y={CY}   width={R} height={R} fill="#450a0a" opacity="0.35"/>
                <rect x={CX}   y={CY}   width={R} height={R} fill="#1e3a5f" opacity="0.35"/>
                {/* Border */}
                <rect x={CX-R} y={CY-R} width={R*2} height={R*2} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
                {/* Axes */}
                <line x1={CX-R} y1={CY} x2={CX+R} y2={CY} stroke="rgba(255,255,255,0.12)" strokeWidth="1"/>
                <line x1={CX} y1={CY-R} x2={CX} y2={CY+R} stroke="rgba(255,255,255,0.12)" strokeWidth="1"/>
                {/* Quadrant labels */}
                {[
                  [CX-R+4, CY-R+10, "LIB LEFT"],
                  [CX+4,   CY-R+10, "LIB RIGHT"],
                  [CX-R+4, CY+R-4,  "AUTH LEFT"],
                  [CX+4,   CY+R-4,  "AUTH RIGHT"],
                ].map(([x,y,t])=>(
                  <text key={t} x={x} y={y} fill="white" fillOpacity="0.2" fontSize="6" fontFamily="'Libre Franklin',sans-serif" fontWeight="600" letterSpacing="0.05em">{t}</text>
                ))}
                {/* Axis edge labels */}
                <text x={CX-R-3} y={CY+3} fill="#ef4444" fillOpacity="0.7" fontSize="7.5" fontFamily="'Libre Franklin',sans-serif" textAnchor="end" fontWeight="600">LEFT</text>
                <text x={CX+R+3} y={CY+3} fill="#3b82f6" fillOpacity="0.7" fontSize="7.5" fontFamily="'Libre Franklin',sans-serif" textAnchor="start" fontWeight="600">RIGHT</text>
                <text x={CX} y={CY-R-5} fill="#22c55e" fillOpacity="0.7" fontSize="7.5" fontFamily="'Libre Franklin',sans-serif" textAnchor="middle" fontWeight="600">LIBERTARIAN</text>
                <text x={CX} y={CY+R+11} fill="#f97316" fillOpacity="0.7" fontSize="7.5" fontFamily="'Libre Franklin',sans-serif" textAnchor="middle" fontWeight="600">AUTHORITARIAN</text>
                {/* Party dots */}
                {TRIBES.filter(t=>t.type==="party").map(t => {
                  const p = toXY(t.e, t.a);
                  const abbr = t.name === "Liberal Democrats" ? "LD" : t.name === "Reform UK" ? "Ref" : t.name === "Plaid Cymru" ? "PC" : t.name.split(" ")[0];
                  return (
                    <g key={t.name}>
                      <circle cx={p.x} cy={p.y} r={3.5} fill={t.color} opacity="0.75"/>
                      <text x={p.x+5} y={p.y+3} fill="white" fillOpacity="0.4" fontSize="5.5" fontFamily="'Libre Franklin',sans-serif">{abbr}</text>
                    </g>
                  );
                })}
                {/* User glow + dot */}
                <circle cx={userXY.x} cy={userXY.y} r={14} fill={topArch.color} opacity="0.12"/>
                <circle cx={userXY.x} cy={userXY.y} r={8} fill={topArch.color} opacity="0.25"/>
                <circle cx={userXY.x} cy={userXY.y} r={5} fill="white" stroke={topArch.color} strokeWidth="2"/>
                <text x={userXY.x} y={userXY.y+20} fill="white" fillOpacity="0.8" fontSize="7" fontFamily="'Libre Franklin',sans-serif" textAnchor="middle" fontWeight="700">YOU</text>
              </svg>
              <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"10px", color:"rgba(255,255,255,0.2)", textAlign:"center", marginTop:"10px"}}>Coloured dots = UK parties</p>
            </div>

            {/* Score bars */}
            <div className="r-card" style={{display:"flex", flexDirection:"column", justifyContent:"center"}}>
              <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"10px", letterSpacing:"0.18em", textTransform:"uppercase", color:"rgba(255,255,255,0.3)", marginBottom:"24px"}}>
                Your Scores
              </p>
              <ScoreBar label="Economic Axis"    leftLabel="Left"         rightLabel="Right"         leftColor="#ef4444" rightColor="#3b82f6" value={e}/>
              <ScoreBar label="Social Axis"      leftLabel="Libertarian"  rightLabel="Authoritarian" leftColor="#22c55e" rightColor="#f97316" value={a}/>
              <ScoreBar label="International"    leftLabel="Nationalist"  rightLabel="Globalist"     leftColor="#eab308" rightColor="#06b6d4" value={n}/>
            </div>
          </div>

          {/* Tribe matches */}
          <div className="results-grid" style={{marginBottom:"20px"}}>
            {/* Parties */}
            <div className="r-card">
              <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"10px", letterSpacing:"0.18em", textTransform:"uppercase", color:"rgba(255,255,255,0.3)", marginBottom:"16px"}}>
                Party Alignment
              </p>
              {(showAllParties ? matches.parties : matches.parties.slice(0,4)).map((t,i)=>(
                <div key={t.name} className="tribe-row">
                  <span style={{fontFamily:"'Playfair Display',serif", fontSize:"14px", color:"rgba(255,255,255,0.25)", minWidth:"18px", paddingTop:"1px"}}>{i+1}</span>
                  <div style={{width:"8px", height:"8px", borderRadius:"50%", background:t.color, marginTop:"5px", flexShrink:0}}/>
                  <div>
                    <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"13px", fontWeight:"600", color:"white", marginBottom:"2px"}}>{t.name}</p>
                    <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"11px", color:"rgba(255,255,255,0.4)", lineHeight:"1.4"}}>{t.desc}</p>
                  </div>
                </div>
              ))}
              <button className="show-more-btn" onClick={()=>setShowAllParties(!showAllParties)}>
                {showAllParties ? "← Show fewer" : "Show all →"}
              </button>
            </div>

            {/* Archetypes */}
            <div className="r-card">
              <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"10px", letterSpacing:"0.18em", textTransform:"uppercase", color:"rgba(255,255,255,0.3)", marginBottom:"16px"}}>
                Ideological Tribe
              </p>
              {(showAllArch ? matches.archetypes : matches.archetypes.slice(0,4)).map((t,i)=>(
                <div key={t.name} className="tribe-row">
                  <span style={{fontFamily:"'Playfair Display',serif", fontSize:"14px", color:"rgba(255,255,255,0.25)", minWidth:"18px", paddingTop:"1px"}}>{i+1}</span>
                  <div style={{width:"8px", height:"8px", borderRadius:"50%", background:t.color, marginTop:"5px", flexShrink:0}}/>
                  <div>
                    <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"13px", fontWeight:"600", color:"white", marginBottom:"2px"}}>{t.name}</p>
                    <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"11px", color:"rgba(255,255,255,0.4)", lineHeight:"1.4"}}>{t.desc}</p>
                  </div>
                </div>
              ))}
              <button className="show-more-btn" onClick={()=>setShowAllArch(!showAllArch)}>
                {showAllArch ? "← Show fewer" : "Show all →"}
              </button>
            </div>
          </div>

          {/* Breakdown by category */}
          <div className="r-card" style={{marginBottom:"24px"}}>
            <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"10px", letterSpacing:"0.18em", textTransform:"uppercase", color:"rgba(255,255,255,0.3)", marginBottom:"20px"}}>
              Breakdown by Policy Domain
            </p>
            <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(160px, 1fr))", gap:"16px"}}>
              {Object.entries(CAT_META).map(([cat, m]) => {
                const catQs = Q.filter(qx=>qx.cat===cat);
                const total = catQs.reduce((acc,qx)=>{
                  const v = answers[qx.id] ?? 0;
                  return acc + v*(qx.e + qx.a + qx.n);
                }, 0);
                const maxPoss = catQs.reduce((acc,qx)=>acc + Math.abs(qx.e+qx.a+qx.n)*2, 0);
                const pct = maxPoss > 0 ? ((total / maxPoss) * 50 + 50) : 50;
                return (
                  <div key={cat} style={{textAlign:"center"}}>
                    <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"10px", letterSpacing:"0.1em", textTransform:"uppercase", color:"rgba(255,255,255,0.35)", marginBottom:"8px"}}>{cat}</p>
                    <div style={{height:"4px", background:"rgba(255,255,255,0.06)", borderRadius:"2px", overflow:"hidden", position:"relative", marginBottom:"6px"}}>
                      <div style={{position:"absolute", top:0, bottom:0, left:0, right:0, background:`linear-gradient(to right, #ef4444, ${m.color})`}}/>
                      <div style={{
                        position:"absolute", top:"-2px", height:"8px", width:"4px",
                        background:"white", borderRadius:"2px",
                        left:`${pct}%`, transform:"translateX(-50%)"
                      }}/>
                    </div>
                    <p style={{fontFamily:"'Libre Franklin',sans-serif", fontSize:"9px", color:m.color}}>
                      {pct < 35 ? "Progressive/Left" : pct > 65 ? "Conservative/Right" : "Moderate"}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Restart */}
          <div style={{textAlign:"center"}}>
            <button className="restart-btn" onClick={restart}>↩ Retake Assessment</button>
          </div>
        </div>
      </div>
    );
  }
}
