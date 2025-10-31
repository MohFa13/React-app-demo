import React, {useMemo, useState} from "react";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import { Label } from "./components/ui/label";
import { Badge } from "./components/ui/badge";
import { Switch } from "./components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import {
  Home,
  Users,
  ClipboardList,
  Target,
  CalendarCheck2,
  Lock,
  RefreshCcw,
  Plus,
  Save,
  Edit2,
  Trash2,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Info,
  Search
} from "lucide-react";

// ---------- THEME ---------- //
const THEME = {
  brand: "#096d82",
  brandDark: "#065463",
  brandLight: "#13a6bf",
  surface: "#ffffff",
  surfaceAlt: "#f6fafb",
  border: "#cfd8dc",
  text: "#1f2937",
  muted: "#64707d",
  positive: "#2e7d32",
  warning: "#d97706",
  danger: "#b91c1c",
};

// ---------- LITTLE HELPERS ---------- //
function Section({title, description, right, children}: any){
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold" style={{color: THEME.brand}}>{title}</h2>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        {right}
      </div>
      <div className="grid gap-4">{children}</div>
    </div>
  );
}

function StatusPill({status}:{status: "On Track"|"At Risk"|"Blocked"|"Locked"|"Ready"}){
  const map:any = {
    "On Track": {bg:"bg-green-50", text:"text-green-800", ring:"ring-green-600/20", icon:<CheckCircle2 className="w-4 h-4"/>},
    "At Risk": {bg:"bg-amber-50", text:"text-amber-800", ring:"ring-amber-600/20", icon:<AlertTriangle className="w-4 h-4"/>},
    "Blocked": {bg:"bg-red-50", text:"text-red-800", ring:"ring-red-600/20", icon:<Info className="w-4 h-4"/>},
    "Locked": {bg:"bg-slate-100", text:"text-slate-700", ring:"ring-slate-400/30", icon:<Lock className="w-4 h-4"/>},
    "Ready": {bg:"bg-sky-50", text:"text-sky-800", ring:"ring-sky-600/20", icon:<Info className="w-4 h-4"/>},
  };
  const s = map[status];
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${s.bg} ${s.text} ring-1 ${s.ring}`}>
      {s.icon}
      {status}
    </span>
  );
}

function Field({label, children, hint, required=false}: any){
  return (
    <div className="grid w-full gap-1.5">
      <Label className="text-sm" style={{color: THEME.brand}}>
        {label}{required && <span className="text-red-500"> *</span>}
      </Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function Toolbar({children}: any){
  return (
    <div className="flex flex-wrap items-center gap-2 p-2 rounded-xl" style={{background: THEME.surfaceAlt, border: `1px solid ${THEME.border}`}}>
      {children}
    </div>
  );
}

function KpiCard({kpi, onEdit}: any){
  return (
    <Card className="rounded-2xl border" style={{borderColor: THEME.border}}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-sm uppercase tracking-wide text-muted-foreground">{kpi.category}</div>
            <div className="text-lg font-semibold">{kpi.name}</div>
            <div className="text-sm text-muted-foreground">Unit: {kpi.unit} • Target: {kpi.target} • Baseline: {kpi.baseline}</div>
          </div>
          <div className="flex items-center gap-2">
            <StatusPill status={kpi.status}/>
            <Button size="sm" variant="outline" onClick={onEdit}><Edit2 className="w-4 h-4 mr-1"/> Edit</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ---------- SAMPLE DATA ---------- //
const initialPositions = [
  { id: "POS-001", positionName: "Project Manager", scorecardNo: "SC-2025-01", incumbent: "Sara Ahmed", status: "Active" },
  { id: "POS-002", positionName: "Data Analyst", scorecardNo: "SC-2025-01", incumbent: "Ali Hussein", status: "Active" },
  { id: "POS-003", positionName: "Procurement Lead", scorecardNo: "SC-2025-02", incumbent: "—", status: "Vacant" },
];

const initialScorecards = [
  { id: "SC-2025-01", title: "Corporate Scorecard", owner: "PMO", year: 2025, status: "On Track", locked: false },
  { id: "SC-2025-02", title: "Operations Scorecard", owner: "Operations", year: 2025, status: "At Risk", locked: false },
  { id: "SC-2025-03", title: "Finance Scorecard", owner: "Finance", year: 2025, status: "Locked", locked: true },
];

const initialKpis = [
  { id: "KPI-001", name: "Time to Key Facilities (min)", category: "Accessibility", unit: "min", target: 20, baseline: 32, owner:"PMO", algorithm:"lower-is-better", status: "On Track" },
  { id: "KPI-002", name: "Budget Overrun %", category: "Finance", unit: "%", target: 0, baseline: 8.5, owner:"Finance", algorithm:"lower-is-better", status: "At Risk" },
  { id: "KPI-003", name: "CSAT Post-Handover", category: "Quality", unit: "%", target: 85, baseline: 72, owner:"Ops", algorithm:"higher-is-better", status: "On Track" },
];

const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const initialMonthly = initialKpis.reduce((acc:any, k:any)=>{
  acc[k.id] = months.map((m, i)=>({ month: m, achievement: i<3? null : Math.round(Math.random()*100), comment: "" }));
  return acc; 
}, {});

// ---------- PAGES ---------- //
function HomePage({navigate, data}: any){
  const summary = useMemo(()=>{
    const totalKpi = data.kpis.length;
    const onTrack = data.kpis.filter((k:any)=>k.status==="On Track").length;
    const atRisk = data.kpis.filter((k:any)=>k.status==="At Risk").length;
    const locked = data.scorecards.filter((s:any)=>s.locked).length;
    return {totalKpi, onTrack, atRisk, locked};
  },[data]);

  const Tile = ({title, value, icon}: any)=> (
    <Card className="rounded-2xl" style={{borderColor: THEME.border}}>
      <CardContent className="p-5">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl" style={{background: THEME.surfaceAlt, border: `1px solid ${THEME.border}`}}>{icon}</div>
          <div>
            <div className="text-sm text-muted-foreground">{title}</div>
            <div className="text-2xl font-semibold">{value}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const NavBtn = ({label, icon, to}: any)=> (
    <Button onClick={()=>navigate(to)} variant="outline" className="justify-start h-14 rounded-xl" style={{borderColor: THEME.border}}>
      {icon}
      <span className="ml-2">{label}</span>
      <ChevronRight className="w-4 h-4 ml-auto opacity-60"/>
    </Button>
  );

  return (
    <div className="grid gap-6">
      <Section title="Welcome" description="Navigate the mockup app. All data is local—feel free to edit.">
        <div className="grid md:grid-cols-4 gap-4">
          <Tile title="Total KPIs" value={summary.totalKpi} icon={<Target style={{color: THEME.brand}} className="w-6 h-6"/>}/>
          <Tile title="On Track" value={summary.onTrack} icon={<CheckCircle2 className="w-6 h-6" style={{color: THEME.positive}}/>}/>
          <Tile title="At Risk" value={summary.atRisk} icon={<AlertTriangle className="w-6 h-6" style={{color: THEME.warning}}/>}/>
          <Tile title="Locked Scorecards" value={summary.locked} icon={<Lock className="w-6 h-6"/>}/>
        </div>
      </Section>

      <Section title="Quick Access">
        <div className="grid md:grid-cols-3 gap-3">
          <NavBtn label="Positions & Incumbents" to="positions" icon={<Users className="w-5 h-5"/>}/>
          <NavBtn label="Scorecards (Preparation)" to="scorecards" icon={<ClipboardList className="w-5 h-5"/>}/>
          <NavBtn label="KPIs (Details)" to="kpis" icon={<Target className="w-5 h-5"/>}/>
          <NavBtn label="Monthly Updates" to="monthly" icon={<CalendarCheck2 className="w-5 h-5"/>}/>
          <NavBtn label="End of Year Finalization" to="finalize" icon={<Lock className="w-5 h-5"/>}/>
          <NavBtn label="KSI (Headlines & Sync)" to="ksi" icon={<RefreshCcw className="w-5 h-5"/>}/>
        </div>
      </Section>
    </div>
  );
}

function PositionsPage({positions, setPositions}: any){
  const [filter, setFilter] = useState("");
  const [draft, setDraft] = useState<any>({ id:"", positionName:"", scorecardNo:"", incumbent:"", status:"Active"});
  const [editId, setEditId] = useState<string|null>(null);

  const filtered = positions.filter((p:any)=>[p.id,p.positionName,p.incumbent,p.status,p.scorecardNo].join(" ").toLowerCase().includes(filter.toLowerCase()));

  function save(){
    if(editId){
      setPositions((prev:any)=>prev.map((p:any)=> p.id===editId? {...draft}: p));
    } else {
      setPositions((prev:any)=>[{...draft, id: draft.id || `POS-${String(prev.length+1).padStart(3,'0')}`}, ...prev]);
    }
    setDraft({ id:"", positionName:"", scorecardNo:"", incumbent:"", status:"Active"});
    setEditId(null);
  }

  function startEdit(p:any){ setDraft({...p}); setEditId(p.id); }

  return (
    <div className="space-y-6">
      <Section title="Positions & Incumbents" description="Create positions and assign incumbents.">
        <Toolbar>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-2 top-2.5 opacity-60"/>
            <Input className="pl-8 w-72" placeholder="Search positions..." value={filter} onChange={e=>setFilter(e.target.value)} />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <Button onClick={()=>{setDraft({ id:"", positionName:"", scorecardNo:"", incumbent:"", status:"Active"}); setEditId(null);}}>
              <Plus className="w-4 h-4 mr-1"/> New Position
            </Button>
            <Button variant="outline" onClick={save}><Save className="w-4 h-4 mr-1"/> Save</Button>
          </div>
        </Toolbar>

        <div className="grid lg:grid-cols-3 gap-4">
          <Card className="rounded-2xl lg:col-span-1" style={{borderColor: THEME.border}}>
            <CardContent className="p-5 space-y-4">
              <h3 className="font-semibold" style={{color: THEME.brand}}>{editId? "Edit Position" : "Add Position"}</h3>
              <Field label="Position ID" hint="Auto if left blank">
                <Input value={draft.id} onChange={e=>setDraft({...draft, id:e.target.value})}/>
              </Field>
              <Field label="Position Name" required>
                <Input value={draft.positionName} onChange={e=>setDraft({...draft, positionName:e.target.value})}/>
              </Field>
              <Field label="Scorecard No.">
                <Input value={draft.scorecardNo} onChange={e=>setDraft({...draft, scorecardNo:e.target.value})}/>
              </Field>
              <Field label="Incumbent">
                <Input value={draft.incumbent} onChange={e=>setDraft({...draft, incumbent:e.target.value})}/>
              </Field>
              <Field label="Status">
                <Select value={draft.status} onValueChange={(v)=>setDraft({...draft, status:v})}>
                  <SelectTrigger><SelectValue placeholder="Select status"/></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Vacant">Vacant</SelectItem>
                    <SelectItem value="On Hold">On Hold</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <div className="flex gap-2">
                <Button onClick={save}><Save className="w-4 h-4 mr-1"/> Save</Button>
                {editId && <Button variant="outline" onClick={()=>{setDraft({ id:"", positionName:"", scorecardNo:"", incumbent:"", status:"Active"}); setEditId(null);}}>Cancel</Button>}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl lg:col-span-2 overflow-hidden" style={{borderColor: THEME.border}}>
            <CardContent className="p-0">
              <table className="w-full text-sm">
                <thead style={{background: THEME.surfaceAlt}}>
                  <tr className="text-left">
                    <th className="p-3">ID</th>
                    <th className="p-3">Position</th>
                    <th className="p-3">Scorecard</th>
                    <th className="p-3">Incumbent</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 w-28">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p:any)=> (
                    <tr key={p.id} className="border-t" style={{borderColor: THEME.border}}>
                      <td className="p-3 font-mono">{p.id}</td>
                      <td className="p-3">{p.positionName}</td>
                      <td className="p-3">{p.scorecardNo}</td>
                      <td className="p-3">{p.incumbent}</td>
                      <td className="p-3">{p.status}</td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button size="icon" variant="outline" onClick={()=>startEdit(p)}><Edit2 className="w-4 h-4"/></Button>
                          <Button size="icon" variant="outline" onClick={()=>setPositions((prev:any)=>prev.filter((x:any)=>x.id!==p.id))}><Trash2 className="w-4 h-4"/></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>
      </Section>
    </div>
  );
}

function ScorecardsPage({scorecards, setScorecards}: any){
  const [draft, setDraft] = useState<any>({ id:"", title:"", owner:"", year: 2025, status:"On Track", locked:false });
  const [editId, setEditId] = useState<string|null>(null);

  function save(){
    if(editId){
      setScorecards((prev:any)=>prev.map((s:any)=> s.id===editId? {...draft}: s));
    } else {
      setScorecards((prev:any)=>[{...draft, id: draft.id || `SC-2025-${String(prev.length+1).padStart(2,'0')}`}, ...prev]);
    }
    setDraft({ id:"", title:"", owner:"", year: 2025, status:"On Track", locked:false });
    setEditId(null);
  }

  return (
    <div className="space-y-6">
      <Section title="Scorecards (Preparation)" description="Define scorecards and lock when finalized.">
        <div className="grid lg:grid-cols-3 gap-4">
          <Card className="rounded-2xl lg:col-span-1" style={{borderColor: THEME.border}}>
            <CardContent className="p-5 space-y-4">
              <h3 className="font-semibold" style={{color: THEME.brand}}>{editId? "Edit Scorecard" : "New Scorecard"}</h3>
              <Field label="Scorecard ID" hint="Auto if blank"><Input value={draft.id} onChange={e=>setDraft({...draft, id:e.target.value})}/></Field>
              <Field label="Title" required><Input value={draft.title} onChange={e=>setDraft({...draft, title:e.target.value})}/></Field>
              <Field label="Owner"><Input value={draft.owner} onChange={e=>setDraft({...draft, owner:e.target.value})}/></Field>
              <Field label="Year"><Input type="number" value={draft.year} onChange={e=>setDraft({...draft, year:Number(e.target.value)})}/></Field>
              <Field label="Status">
                <Select value={draft.status} onValueChange={(v)=>setDraft({...draft, status:v})}>
                  <SelectTrigger><SelectValue/></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="On Track">On Track</SelectItem>
                    <SelectItem value="At Risk">At Risk</SelectItem>
                    <SelectItem value="Locked">Locked</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <div className="flex items-center gap-2">
                <Switch checked={draft.locked} onCheckedChange={(v)=>setDraft({...draft, locked:v})}/>
                <span className="text-sm">Locked</span>
              </div>
              <div className="flex gap-2">
                <Button onClick={save}><Save className="w-4 h-4 mr-1"/> Save</Button>
                {editId && <Button variant="outline" onClick={()=>{setDraft({ id:"", title:"", owner:"", year: 2025, status:"On Track", locked:false }); setEditId(null);}}>Cancel</Button>}
              </div>
            </CardContent>
          </Card>

          <div className="lg:col-span-2 grid gap-3">
            {scorecards.map((s:any)=> (
              <Card key={s.id} className="rounded-2xl" style={{borderColor: THEME.border}}>
                <CardContent className="p-5 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">{s.id}</div>
                    <div className="text-lg font-semibold">{s.title}</div>
                    <div className="text-sm text-muted-foreground">Owner: {s.owner || "—"} • Year: {s.year}
                      <span className="ml-3"><StatusPill status={s.locked? "Locked" : (s.status as any)}/></span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline" onClick={()=>{setDraft({...s}); setEditId(s.id);}}><Edit2 className="w-4 h-4 mr-1"/> Edit</Button>
                    <Button size="sm" variant="outline" onClick={()=>setScorecards((prev:any)=>prev.filter((x:any)=>x.id!==s.id))}><Trash2 className="w-4 h-4 mr-1"/> Delete</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}

function KpisPage({kpis, setKpis}: any){
  const [edit, setEdit] = useState<any>(null);
  const [query, setQuery] = useState("");
  const filtered = kpis.filter((k:any)=>[k.name,k.category,k.unit,k.owner].join(" ").toLowerCase().includes(query.toLowerCase()));

  function save(){
    setKpis((prev:any)=>prev.map((k:any)=> k.id===edit.id? edit : k));
    setEdit(null);
  }

  return (
    <div className="space-y-6">
      <Section title="KPIs (Details)" description="Manage KPI definitions, targets and algorithms.">
        <Toolbar>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-2 top-2.5 opacity-60"/>
            <Input className="pl-8 w-72" placeholder="Search KPIs..." value={query} onChange={e=>setQuery(e.target.value)} />
          </div>
        </Toolbar>

        <div className="grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 grid gap-3">
            {filtered.map((k:any)=> (
              <KpiCard key={k.id} kpi={k} onEdit={()=>setEdit({...k})}/>
            ))}
          </div>

          <Card className="rounded-2xl" style={{borderColor: THEME.border}}>
            <CardContent className="p-5 space-y-4">
              <h3 className="font-semibold" style={{color: THEME.brand}}>Edit KPI</h3>
              {edit? (
                <>
                  <Field label="KPI ID"><Input value={edit.id} onChange={e=>setEdit({...edit, id:e.target.value})}/></Field>
                  <Field label="Name" required><Input value={edit.name} onChange={e=>setEdit({...edit, name:e.target.value})}/></Field>
                  <Field label="Category"><Input value={edit.category} onChange={e=>setEdit({...edit, category:e.target.value})}/></Field>
                  <div className="grid grid-cols-3 gap-3">
                    <Field label="Unit"><Input value={edit.unit} onChange={e=>setEdit({...edit, unit:e.target.value})}/></Field>
                    <Field label="Target"><Input type="number" value={edit.target} onChange={e=>setEdit({...edit, target:Number(e.target.value)})}/></Field>
                    <Field label="Baseline"><Input type="number" value={edit.baseline} onChange={e=>setEdit({...edit, baseline:Number(e.target.value)})}/></Field>
                  </div>
                  <Field label="Owner"><Input value={edit.owner} onChange={e=>setEdit({...edit, owner:e.target.value})}/></Field>
                  <Field label="Algorithm">
                    <Select value={edit.algorithm} onValueChange={(v)=>setEdit({...edit, algorithm:v})}>
                      <SelectTrigger><SelectValue/></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="higher-is-better">Higher is better</SelectItem>
                        <SelectItem value="lower-is-better">Lower is better</SelectItem>
                        <SelectItem value="target-window">Target window</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="Status">
                    <Select value={edit.status} onValueChange={(v)=>setEdit({...edit, status:v})}>
                      <SelectTrigger><SelectValue/></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="On Track">On Track</SelectItem>
                        <SelectItem value="At Risk">At Risk</SelectItem>
                        <SelectItem value="Blocked">Blocked</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                  <div className="flex gap-2 pt-2">
                    <Button onClick={save}><Save className="w-4 h-4 mr-1"/> Save</Button>
                    <Button variant="outline" onClick={()=>setEdit(null)}>Cancel</Button>
                  </div>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">Select a KPI to edit its details.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </Section>
    </div>
  );
}

function MonthlyPage({kpis, monthly, setMonthly}: any){
  const [selected, setSelected] = useState<string>(kpis[0]?.id);
  const rows = monthly[selected] || [];

  function updateRow(i:number, patch:any){
    setMonthly((prev:any)=>{
      const next = {...prev};
      const arr = [...next[selected]];
      arr[i] = {...arr[i], ...patch};
      next[selected] = arr;
      return next;
    });
  }

  const k = kpis.find((x:any)=>x.id===selected);

  return (
    <div className="space-y-6">
      <Section title="Monthly Updates" description="Enter monthly achievements & comments per KPI.">
        <Toolbar>
          <Field label="KPI">
            <Select value={selected} onValueChange={setSelected}>
              <SelectTrigger className="w-[360px]"><SelectValue/></SelectTrigger>
              <SelectContent>{kpis.map((x:any)=> <SelectItem key={x.id} value={x.id}>{x.id} — {x.name}</SelectItem>)}</SelectContent>
            </Select>
          </Field>
          <div className="ml-auto flex items-center gap-3">
            <Badge variant="outline" className="text-xs">Unit: {k?.unit}</Badge>
            <Badge variant="outline" className="text-xs">Target: {k?.target}</Badge>
            <Badge variant="outline" className="text-xs">Algorithm: {k?.algorithm}</Badge>
          </div>
        </Toolbar>

        <Card className="rounded-2xl overflow-hidden" style={{borderColor: THEME.border}}>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead style={{background: THEME.surfaceAlt}}>
                <tr className="text-left">
                  <th className="p-3">Month</th>
                  <th className="p-3">Achievement</th>
                  <th className="p-3">Comment</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r:any, i:number)=> (
                  <tr key={i} className="border-t" style={{borderColor: THEME.border}}>
                    <td className="p-3 font-medium">{r.month}</td>
                    <td className="p-3">
                      <Input type="number" placeholder="e.g., 87" value={r.achievement ?? ''} onChange={e=>updateRow(i,{achievement: e.target.value===''? null : Number(e.target.value)})}/>
                    </td>
                    <td className="p-3"><Textarea rows={2} placeholder="Optional note..." value={r.comment} onChange={e=>updateRow(i,{comment: e.target.value})}/></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}

function FinalizationPage({scorecards, setScorecards}: any){
  function toggleLock(id:string){
    setScorecards((prev:any)=>prev.map((s:any)=> s.id===id? {...s, locked: !s.locked}: s));
  }
  return (
    <div className="space-y-6">
      <Section title="End of Year Finalization" description="Review, lock scorecards, and capture sign-offs.">
        <div className="grid gap-3">
          {scorecards.map((s:any)=> (
            <Card key={s.id} className="rounded-2xl" style={{borderColor: THEME.border}}>
              <CardContent className="p-5 grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground">{s.id}</div>
                  <div className="text-lg font-semibold">{s.title}</div>
                  <div className="mt-1"><StatusPill status={s.locked? "Locked" : (s.status as any)}/></div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Switch checked={s.locked} onCheckedChange={()=>toggleLock(s.id)}/>
                    <span className="text-sm">Locked (prevent further edits)</span>
                  </div>
                  <Field label="Final Comments"><Textarea rows={2} placeholder="Summary of outcomes, exceptions, etc."/></Field>
                  <div className="flex items-center gap-2">
                    <Input type="checkbox" id={`sign-${s.id}`}/>
                    <Label htmlFor={`sign-${s.id}`}>Executive Sign-off Recorded</Label>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}

function KsiPage(){
  const [sync, setSync] = useState(false);
  const [headline, setHeadline] = useState("Housing program maintains on-time delivery across 85% of projects; budget variance trending down 2% MoM.");
  const [notes, setNotes] = useState("");
  const lastSync = useMemo(()=> new Date().toLocaleString(), [sync]);
  return (
    <div className="space-y-6">
      <Section title="KSI (Headlines & Sync)" description="Craft headlines and simulate sync to portal.">
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="rounded-2xl" style={{borderColor: THEME.border}}>
            <CardContent className="p-5 space-y-4">
              <Field label="Headline (auto-generated editable)"><Textarea rows={4} value={headline} onChange={e=>setHeadline(e.target.value)}/></Field>
              <Field label="Notes"><Textarea rows={6} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Context, anomalies, data caveats..."/></Field>
              <div className="flex items-center gap-3">
                <Button onClick={()=>setSync(s=>!s)}><RefreshCcw className="w-4 h-4 mr-1"/> {sync? "Re-sync" : "Sync to Portal"}</Button>
                <Badge variant="outline" className="text-xs">Last sync: {lastSync}</Badge>
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-2xl" style={{borderColor: THEME.border}}>
            <CardContent className="p-5">
              <h4 className="font-semibold mb-2" style={{color: THEME.brand}}>Preview</h4>
              <div className="p-4 rounded-xl" style={{background: THEME.surfaceAlt, border: `1px solid ${THEME.border}`}}>
                <div className="text-sm uppercase text-muted-foreground">Featured Headline</div>
                <div className="text-xl font-semibold mt-1">{headline}</div>
                <div className="mt-3 text-sm text-muted-foreground">{notes || "—"}</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>
    </div>
  );
}

// ---------- APP SHELL ---------- //
const PAGES = [
  { key: "home", label: "Home", icon: <Home className="w-4 h-4"/> },
  { key: "positions", label: "Positions", icon: <Users className="w-4 h-4"/> },
  { key: "scorecards", label: "Scorecards", icon: <ClipboardList className="w-4 h-4"/> },
  { key: "kpis", label: "KPIs", icon: <Target className="w-4 h-4"/> },
  { key: "monthly", label: "Monthly", icon: <CalendarCheck2 className="w-4 h-4"/> },
  { key: "finalize", label: "Finalize", icon: <Lock className="w-4 h-4"/> },
  { key: "ksi", label: "KSI", icon: <RefreshCcw className="w-4 h-4"/> },
];

export default function App(){
  const [page, setPage] = useState("home");
  const [positions, setPositions] = useState(initialPositions);
  const [scorecards, setScorecards] = useState(initialScorecards);
  const [kpis, setKpis] = useState(initialKpis);
  const [monthly, setMonthly] = useState<any>(initialMonthly);

  const Page = () => {
    if(page==="home") return <HomePage navigate={setPage} data={{kpis, scorecards}}/>;
    if(page==="positions") return <PositionsPage positions={positions} setPositions={setPositions}/>;
    if(page==="scorecards") return <ScorecardsPage scorecards={scorecards} setScorecards={setScorecards}/>;
    if(page==="kpis") return <KpisPage kpis={kpis} setKpis={setKpis}/>;
    if(page==="monthly") return <MonthlyPage kpis={kpis} monthly={monthly} setMonthly={setMonthly}/>;
    if(page==="finalize") return <FinalizationPage scorecards={scorecards} setScorecards={setScorecards}/>;
    if(page==="ksi") return <KsiPage/>;
    return null;
  };

  return (
    <div className="min-h-screen" style={{background: THEME.surface}}>
      {/* Top bar */}
      <div className="w-full p-4" style={{background: THEME.brand}}>
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold" style={{background: THEME.brandDark}}>EPM</div>
          <div className="text-white">
            <div className="font-semibold">Power Apps Canvas Mockup</div>
            <div className="text-xs text-white/80">Theme {THEME.brand}</div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Badge className="bg-white text-black">Demo</Badge>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-[240px_1fr] gap-6 p-6">
        {/* Sidebar */}
        <Card className="rounded-2xl h-fit" style={{borderColor: THEME.border}}>
          <CardContent className="p-3">
            <nav className="grid">
              {PAGES.map(p=> (
                <button key={p.key} onClick={()=>setPage(p.key)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-left hover:bg-slate-50 ${page===p.key? 'ring-2 ring-offset-1' : ''}`}
                  style={page===p.key? {color: THEME.brand, borderColor: THEME.brand} : {}}>
                  <span className="opacity-80">{p.icon}</span>
                  {p.label}
                </button>
              ))}
            </nav>
          </CardContent>
        </Card>

        {/* Main page */}
        <div className="space-y-6">
          <Page/>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-muted-foreground pb-6">Mockup only — no backend. Duplicate & adapt to real Dataverse tables and forms.</div>
    </div>
  );
}
