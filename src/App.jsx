import { useState } from "react";

const MOCK_USERS = {
  "patient@ehr.com": { userId: "P-001", name: "Arjun Mehta", role: "patient" },
  "doctor@ehr.com":  { userId: "D-001", name: "Dr. Priya Sharma", role: "doctor" },
  "admin@ehr.com":   { userId: "A-001", name: "Admin User", role: "admin" },
};
const MOCK_RECORDS = [
  { recordId:"R-001", recordType:"consultation", diagnosis:"Hypertension Stage 1",    treatment:"Amlodipine 5mg daily",  createdAt:"2026-01-15", createdBy:"Dr. Priya Sharma", status:"active", version:2 },
  { recordId:"R-002", recordType:"lab",          diagnosis:"Elevated LDL Cholesterol", treatment:"Atorvastatin 20mg",     createdAt:"2026-02-08", createdBy:"Dr. Priya Sharma", status:"active", version:1 },
  { recordId:"R-003", recordType:"imaging",      diagnosis:"Chest X-Ray - Clear",      treatment:"No intervention",       createdAt:"2026-02-20", createdBy:"Dr. Amit Verma",   status:"active", version:1 },
];
const MOCK_PRESCRIPTIONS = [
  { prescriptionId:"RX-001", medications:[{name:"Amlodipine",strength:"5mg"}],  dosage:"Once daily",  duration:"90 days", refills:3, refillsUsed:1, prescribedBy:"Dr. Priya Sharma", expiryDate:"2026-04-15", status:"active" },
  { prescriptionId:"RX-002", medications:[{name:"Metformin", strength:"500mg"}], dosage:"Twice daily", duration:"30 days", refills:1, refillsUsed:1, prescribedBy:"Dr. Priya Sharma", expiryDate:"2026-03-01", status:"fully_dispensed" },
];
const MOCK_DOCTORS = [
  { doctorId:"D-001", name:"Dr. Priya Sharma", specialization:"Cardiology", hospital:"Apollo Hospital", expiryDate:"2026-12-01", status:"active" },
  { doctorId:"D-002", name:"Dr. Amit Verma",   specialization:"Radiology",  hospital:"Fortis Hospital", expiryDate:"2026-07-10", status:"active" },
];
const MOCK_AUDIT = [
  { logId:"A-001", action:"READ_RECORD",         actor:"Dr. Priya Sharma", details:"Record accessed",         timestamp:"2026-03-06T08:14:00Z", txId:"0xabc123" },
  { logId:"A-002", action:"CREATE_PRESCRIPTION", actor:"Dr. Priya Sharma", details:"Prescription issued",      timestamp:"2026-01-15T09:35:00Z", txId:"0xdef456" },
  { logId:"A-003", action:"ACCESS_GRANTED",      actor:"Arjun Mehta",      details:"Access granted to doctor", timestamp:"2025-12-01T10:00:00Z", txId:"0xghi789" },
  { logId:"A-004", action:"CREATE_RECORD",       actor:"Dr. Priya Sharma", details:"Created lab record",       timestamp:"2026-02-08T11:05:00Z", txId:"0xjkl012" },
];

const Badge = ({ status }) => {
  const map = {
    active:          { bg:"rgba(16,185,129,0.15)",  color:"#10b981", label:"Active" },
    fully_dispensed: { bg:"rgba(99,102,241,0.15)",  color:"#818cf8", label:"Dispensed" },
    revoked:         { bg:"rgba(239,68,68,0.15)",   color:"#f87171", label:"Revoked" },
    lab:             { bg:"rgba(251,191,36,0.15)",  color:"#fbbf24", label:"Lab" },
    consultation:    { bg:"rgba(56,189,248,0.15)",  color:"#38bdf8", label:"Consult" },
    imaging:         { bg:"rgba(167,139,250,0.15)", color:"#a78bfa", label:"Imaging" },
  };
  const s = map[status] || { bg:"rgba(100,116,139,0.15)", color:"#94a3b8", label:status };
  return <span style={{background:s.bg,color:s.color,padding:"2px 10px",borderRadius:20,fontSize:11,fontWeight:600,textTransform:"uppercase",fontFamily:"monospace"}}>{s.label}</span>;
};

const S = {
  page:    { minHeight:"100vh", background:"#050a14", fontFamily:"sans-serif" },
  card:    { background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, padding:"20px 24px", marginBottom:12 },
  label:   { color:"#475569", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.07em", marginBottom:3, display:"block" },
  val:     { color:"#94a3b8", fontSize:13, fontFamily:"monospace" },
  btn:     { padding:"10px 20px", background:"linear-gradient(135deg,#00c896,#0077ff)", border:"none", borderRadius:10, color:"white", fontSize:13, fontWeight:700, cursor:"pointer", marginBottom:20 },
  input:   { width:"100%", padding:"12px 16px", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, color:"#e2e8f0", fontSize:14, outline:"none", boxSizing:"border-box", fontFamily:"monospace" },
  heading: { color:"#e2e8f0", fontSize:22, fontWeight:800, margin:"0 0 6px" },
};

function LoginPage({ onLogin }) {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    await new Promise(r => setTimeout(r, 600));
    const user = MOCK_USERS[email];
    if (user && password === "password123") { onLogin(user); }
    else { setError("Wrong credentials. Password is: password123"); }
    setLoading(false);
  };

  return (
    <div style={{...S.page, display:"flex", alignItems:"center", justifyContent:"center"}}>
      <div style={{width:400}}>
        <div style={{textAlign:"center", marginBottom:32}}>
          <div style={{width:56,height:56,borderRadius:16,background:"linear-gradient(135deg,#00c896,#0077ff)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px",fontSize:28}}>🏥</div>
          <h1 style={{color:"#e2e8f0",fontSize:28,fontWeight:800,margin:0}}>MedChain EHR</h1>
          <p style={{color:"#64748b",fontSize:14,marginTop:6}}>Hyperledger Fabric · Blockchain Health Records</p>
        </div>
        <div style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:20,padding:36}}>
          <form onSubmit={handleLogin}>
            <div style={{marginBottom:20}}>
              <label style={S.label}>Email</label>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@hospital.com" style={S.input} />
            </div>
            <div style={{marginBottom:24}}>
              <label style={S.label}>Password</label>
              <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" style={S.input} />
            </div>
            {error && <div style={{background:"rgba(239,68,68,0.1)",border:"1px solid rgba(239,68,68,0.3)",borderRadius:8,padding:"10px 14px",color:"#f87171",fontSize:13,marginBottom:16}}>{error}</div>}
            <button type="submit" disabled={loading} style={{...S.btn, width:"100%", padding:14, fontSize:15, marginBottom:0, opacity:loading?0.7:1}}>
              {loading ? "Connecting..." : "Sign In"}
            </button>
          </form>
          <div style={{marginTop:24,paddingTop:20,borderTop:"1px solid rgba(255,255,255,0.07)"}}>
            <p style={{color:"#475569",fontSize:11,textAlign:"center",marginBottom:12,textTransform:"uppercase"}}>Quick Login</p>
            <div style={{display:"flex",gap:8}}>
              {[["Patient","patient@ehr.com","#10b981"],["Doctor","doctor@ehr.com","#38bdf8"],["Admin","admin@ehr.com","#a78bfa"]].map(([l,em,c])=>(
                <button key={em} onClick={()=>{setEmail(em);setPassword("password123");}} style={{flex:1,padding:8,background:"transparent",border:`1px solid ${c}40`,borderRadius:8,color:c,fontSize:12,fontWeight:600,cursor:"pointer"}}>{l}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ user, onLogout }) {
  const [tab, setTab]         = useState("overview");
  const [doctors, setDoctors] = useState(MOCK_DOCTORS);
  const [toast, setToast]     = useState("");

  const showToast = (msg) => { setToast(msg); setTimeout(()=>setToast(""), 3500); };
  const roleColor = {patient:"#10b981",doctor:"#38bdf8",admin:"#a78bfa"}[user.role];
  const tabs = [{id:"overview",label:"Overview",icon:"📊"},{id:"records",label:"Records",icon:"📋"},{id:"prescriptions",label:"Prescriptions",icon:"💊"},{id:"access",label:"Access Control",icon:"🔐"},{id:"audit",label:"Audit Trail",icon:"🔗"}];

  return (
    <div style={{...S.page, display:"flex"}}>
      <style>{`*{box-sizing:border-box} @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}} @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>

      <div style={{width:220,background:"rgba(255,255,255,0.02)",borderRight:"1px solid rgba(255,255,255,0.06)",display:"flex",flexDirection:"column"}}>
        <div style={{padding:"24px 20px 16px",borderBottom:"1px solid rgba(255,255,255,0.06)",display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:32,height:32,borderRadius:10,background:"linear-gradient(135deg,#00c896,#0077ff)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🏥</div>
          <div>
            <div style={{color:"#e2e8f0",fontWeight:800,fontSize:14}}>MedChain</div>
            <div style={{color:"#334155",fontSize:10,fontFamily:"monospace"}}>EHR · FABRIC</div>
          </div>
        </div>
        <nav style={{padding:"14px 10px",flex:1}}>
          {tabs.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{width:"100%",display:"flex",alignItems:"center",gap:8,padding:"10px 12px",borderRadius:10,border:"none",background:tab===t.id?"rgba(0,200,150,0.1)":"transparent",color:tab===t.id?"#00c896":"#475569",fontSize:13,fontWeight:tab===t.id?700:500,cursor:"pointer",marginBottom:2,textAlign:"left"}}>
              {t.icon} {t.label}
            </button>
          ))}
        </nav>
        <div style={{padding:"14px 14px 20px",borderTop:"1px solid rgba(255,255,255,0.06)"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
            <div style={{width:34,height:34,borderRadius:"50%",background:`${roleColor}20`,border:`1px solid ${roleColor}40`,display:"flex",alignItems:"center",justifyContent:"center",color:roleColor,fontWeight:800,fontSize:13}}>
              {user.name.split(" ").map(w=>w[0]).join("").slice(0,2)}
            </div>
            <div>
              <div style={{color:"#e2e8f0",fontSize:13,fontWeight:700}}>{user.name.split(" ")[0]}</div>
              <div style={{color:roleColor,fontSize:10,fontWeight:600,textTransform:"uppercase"}}>{user.role}</div>
            </div>
          </div>
          <button onClick={onLogout} style={{width:"100%",padding:8,background:"rgba(239,68,68,0.07)",border:"1px solid rgba(239,68,68,0.15)",borderRadius:8,color:"#f87171",fontSize:12,fontWeight:600,cursor:"pointer"}}>🚪 Sign Out</button>
        </div>
      </div>

      <div style={{flex:1,overflow:"auto",padding:"28px 32px"}}>
        {toast && <div style={{position:"fixed",top:20,right:20,background:"rgba(16,185,129,0.15)",border:"1px solid rgba(16,185,129,0.4)",borderRadius:10,padding:"12px 20px",color:"#10b981",fontSize:13,fontFamily:"monospace",zIndex:999,animation:"fadeIn 0.3s ease"}}>{toast}</div>}

        <div style={{marginBottom:28}}>
          <h1 style={S.heading}>{tab==="overview" ? `Welcome, ${user.name.split(" ")[0]} 👋` : tabs.find(t=>t.id===tab)?.label}</h1>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <div style={{width:6,height:6,borderRadius:"50%",background:"#10b981",animation:"pulse 2s infinite"}}/>
            <span style={{color:"#334155",fontSize:12,fontFamily:"monospace"}}>Connected · ehr-channel · Hyperledger Fabric v2.5</span>
          </div>
        </div>

        {tab==="overview" && (
          <div style={{animation:"fadeIn 0.4s ease"}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:28}}>
              {[["📋","Records",MOCK_RECORDS.length,"#38bdf8"],["💊","Prescriptions",MOCK_PRESCRIPTIONS.length,"#a78bfa"],["🔐","Auth Doctors",MOCK_DOCTORS.filter(d=>d.status==="active").length,"#10b981"],["🔗","Audit Events",MOCK_AUDIT.length,"#fbbf24"]].map(([icon,label,value,color])=>(
                <div key={label} style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:16,padding:"20px 24px",display:"flex",alignItems:"center",gap:14}}>
                  <div style={{width:44,height:44,borderRadius:12,background:`${color}18`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>{icon}</div>
                  <div>
                    <div style={{color:"#64748b",fontSize:11,fontWeight:600,textTransform:"uppercase"}}>{label}</div>
                    <div style={{color:"#e2e8f0",fontSize:26,fontWeight:800,fontFamily:"monospace"}}>{value}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24}}>
              <div>
                <div style={{color:"#94a3b8",fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:12}}>Recent Records</div>
                {MOCK_RECORDS.map(r=>(
                  <div key={r.recordId} style={{...S.card,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div>
                      <div style={{color:"#e2e8f0",fontSize:13,fontWeight:600,marginBottom:3}}>{r.diagnosis}</div>
                      <div style={{color:"#475569",fontSize:11,fontFamily:"monospace"}}>{r.createdAt}</div>
                    </div>
                    <Badge status={r.recordType}/>
                  </div>
                ))}
              </div>
              <div>
                <div style={{color:"#94a3b8",fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:12}}>Active Prescriptions</div>
                {MOCK_PRESCRIPTIONS.filter(p=>p.status==="active").map(rx=>(
                  <div key={rx.prescriptionId} style={S.card}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                      <div style={{color:"#e2e8f0",fontSize:13,fontWeight:600}}>{rx.medications.map(m=>m.name).join(", ")}</div>
                      <Badge status={rx.status}/>
                    </div>
                    <div style={{height:3,background:"rgba(255,255,255,0.05)",borderRadius:2,marginBottom:6}}>
                      <div style={{height:"100%",width:`${(rx.refillsUsed/rx.refills)*100}%`,background:"linear-gradient(90deg,#00c896,#0077ff)",borderRadius:2}}/>
                    </div>
                    <div style={{color:"#475569",fontSize:11,fontFamily:"monospace"}}>{rx.refillsUsed}/{rx.refills} refills used</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{marginTop:24,background:"rgba(0,200,150,0.04)",border:"1px solid rgba(0,200,150,0.12)",borderRadius:16,padding:"18px 22px"}}>
              <div style={{color:"#00c896",fontWeight:700,fontSize:14,marginBottom:12}}>🔗 Blockchain Status</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16}}>
                {[["Channel","ehr-channel"],["Chaincode","ehr-chaincode"],["Block Height","#1,847"],["Network","Org1 + Org2"]].map(([k,v])=>(
                  <div key={k}><div style={{color:"#334155",fontSize:11,fontWeight:600,textTransform:"uppercase",marginBottom:4}}>{k}</div><div style={{color:"#94a3b8",fontSize:13,fontFamily:"monospace"}}>{v}</div></div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab==="records" && (
          <div style={{animation:"fadeIn 0.4s ease"}}>
            {user.role==="doctor" && <button style={S.btn} onClick={()=>showToast("✓ Record submitted to blockchain — TX: 0x"+Math.random().toString(16).slice(2,10).toUpperCase())}>+ New Record</button>}
            {MOCK_RECORDS.map(r=>(
              <div key={r.recordId} style={S.card}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                  <div>
                    <div style={{color:"#e2e8f0",fontWeight:700,fontSize:15,marginBottom:4}}>{r.diagnosis}</div>
                    <div style={{color:"#64748b",fontSize:12,fontFamily:"monospace"}}>{r.recordId} · v{r.version} · {r.createdBy}</div>
                  </div>
                  <div style={{display:"flex",gap:8}}><Badge status={r.recordType}/><Badge status={r.status}/></div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                  <div><span style={S.label}>Treatment</span><span style={S.val}>{r.treatment}</span></div>
                  <div><span style={S.label}>Date</span><span style={S.val}>{r.createdAt}</span></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab==="prescriptions" && (
          <div style={{animation:"fadeIn 0.4s ease"}}>
            {user.role==="doctor" && <button style={S.btn} onClick={()=>showToast("✓ Prescription written to blockchain — TX: 0x"+Math.random().toString(16).slice(2,10).toUpperCase())}>+ New Prescription</button>}
            {MOCK_PRESCRIPTIONS.map(rx=>(
              <div key={rx.prescriptionId} style={S.card}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                  <div>
                    <div style={{color:"#e2e8f0",fontWeight:700,fontSize:15,marginBottom:4}}>{rx.medications.map(m=>`${m.name} ${m.strength}`).join(", ")}</div>
                    <div style={{color:"#64748b",fontSize:12,fontFamily:"monospace"}}>{rx.prescriptionId} · {rx.prescribedBy}</div>
                  </div>
                  <Badge status={rx.status}/>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:12}}>
                  {[["Dosage",rx.dosage],["Duration",rx.duration],["Refills",`${rx.refillsUsed}/${rx.refills}`],["Expires",rx.expiryDate]].map(([k,v])=>(
                    <div key={k}><span style={S.label}>{k}</span><span style={S.val}>{v}</span></div>
                  ))}
                </div>
                <div style={{height:4,background:"rgba(255,255,255,0.05)",borderRadius:2}}>
                  <div style={{height:"100%",width:`${(rx.refillsUsed/rx.refills)*100}%`,background:rx.status==="fully_dispensed"?"#818cf8":"linear-gradient(90deg,#00c896,#0077ff)",borderRadius:2}}/>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab==="access" && (
          <div style={{animation:"fadeIn 0.4s ease"}}>
            {user.role==="patient" && <button style={S.btn} onClick={()=>showToast("✓ Access granted on blockchain — TX: 0x"+Math.random().toString(16).slice(2,10).toUpperCase())}>🔓 Grant New Access</button>}
            {doctors.map(doc=>(
              <div key={doc.doctorId} style={{...S.card,display:"flex",alignItems:"center",justifyContent:"space-between",opacity:doc.status==="revoked"?0.5:1}}>
                <div style={{display:"flex",gap:14,alignItems:"center"}}>
                  <div style={{width:44,height:44,borderRadius:"50%",background:"linear-gradient(135deg,#00c896,#0077ff)",display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontWeight:800,fontSize:16}}>
                    {doc.name.replace("Dr. ","").split(" ").map(w=>w[0]).join("").slice(0,2)}
                  </div>
                  <div>
                    <div style={{color:"#e2e8f0",fontWeight:700,fontSize:15}}>{doc.name}</div>
                    <div style={{color:"#64748b",fontSize:12}}>{doc.specialization} · {doc.hospital}</div>
                    <div style={{color:"#475569",fontSize:11,fontFamily:"monospace",marginTop:2}}>Expires: {doc.expiryDate}</div>
                  </div>
                </div>
                <div style={{display:"flex",gap:10,alignItems:"center"}}>
                  <Badge status={doc.status}/>
                  {user.role==="patient" && doc.status==="active" && (
                    <button onClick={()=>{setDoctors(d=>d.map(x=>x.doctorId===doc.doctorId?{...x,status:"revoked"}:x));showToast("✓ Access revoked — immutable record on ledger");}} style={{padding:"7px 14px",background:"rgba(239,68,68,0.08)",border:"1px solid rgba(239,68,68,0.2)",borderRadius:8,color:"#f87171",fontSize:12,fontWeight:600,cursor:"pointer"}}>
                      🔒 Revoke
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab==="audit" && (
          <div style={{animation:"fadeIn 0.4s ease"}}>
            <p style={{color:"#475569",fontSize:13,marginBottom:20}}>Every action permanently recorded on the Hyperledger Fabric ledger</p>
            {MOCK_AUDIT.map((log,i)=>{
              const c={READ_RECORD:"#38bdf8",CREATE_RECORD:"#10b981",CREATE_PRESCRIPTION:"#a78bfa",ACCESS_GRANTED:"#10b981"}[log.action]||"#64748b";
              return (
                <div key={log.logId} style={{display:"flex",gap:16,marginBottom:8,animation:`fadeIn 0.4s ease ${i*0.1}s both`}}>
                  <div style={{width:36,height:36,borderRadius:"50%",background:`${c}18`,border:`2px solid ${c}40`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <div style={{width:8,height:8,borderRadius:"50%",background:c}}/>
                  </div>
                  <div style={{flex:1,background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:12,padding:"14px 18px"}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                      <span style={{background:`${c}15`,color:c,padding:"2px 10px",borderRadius:20,fontSize:11,fontWeight:600,fontFamily:"monospace"}}>{log.action}</span>
                      <span style={{color:"#475569",fontSize:11,fontFamily:"monospace"}}>{new Date(log.timestamp).toLocaleString()}</span>
                    </div>
                    <div style={{color:"#94a3b8",fontSize:13,marginBottom:6}}><span style={{color:"#e2e8f0",fontWeight:600}}>{log.actor}</span> · {log.details}</div>
                    <div style={{color:"#334155",fontSize:11,fontFamily:"monospace"}}>TX: {log.txId}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  return user ? <Dashboard user={user} onLogout={()=>setUser(null)}/> : <LoginPage onLogin={setUser}/>;
}
