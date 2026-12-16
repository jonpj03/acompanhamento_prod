'use strict';

const ACCENT = '#d51862';
const DEFAULT_RULES = {"versao": 1, "atualizado": "", "semestres": [{"id": "2027-1", "label": "2027/1", "profile": "v2", "token": "27\\.1", "sources": ["dados_2027_1_conteudo.csv", "dados_2027_1_video.csv"]}, {"id": "2026-2", "label": "2026/2", "profile": "v1", "token": "2026\\.2", "sources": ["dados.csv"]}], "perfis": {"v1": {"status": [{"padrao": "FINALIZ|TESTER|TST\\s*CONTEUDO", "status": "Finalizado"}, {"padrao": "@ARQUIVADO", "status": "Arquivado"}], "listas": [{"padrao": "TESTER CONTEUDO", "etapa": "TST CONTEÚDO", "quadro": ""}, {"padrao": "\\bWEB\\b", "etapa": "WEB", "quadro": ""}, {"padrao": "EDICAO", "etapa": "EDIÇÃO", "quadro": ""}, {"padrao": "^DG\\b", "etapa": "DG", "quadro": ""}, {"padrao": "GRAVACAO", "etapa": "GRAVAÇÃO", "quadro": ""}, {"padrao": "ROTEIRO", "etapa": "ROTEIRO", "quadro": ""}, {"padrao": "LIBERACAO CONTEUDISTA", "etapa": "LIBERAÇÃO", "quadro": ""}, {"padrao": "LIBERADO", "etapa": "LIBERADO", "quadro": ""}, {"padrao": "REVISAO", "etapa": "REV", "quadro": ""}, {"padrao": "^TESTER\\b|TESTER DI", "etapa": "TESTER", "quadro": ""}, {"padrao": "QLD 01|QUALIDADE 01", "etapa": "QLD 01", "quadro": ""}, {"padrao": "QLD 02|QUALIDADE 02", "etapa": "QLD 02", "quadro": ""}, {"padrao": "^DI\\b", "etapa": "DI", "quadro": ""}], "modos": [{"padrao": "FINALIZ|ARQUIV|PUBLICADO", "modo": "Finalizado"}, {"padrao": "VALIDACAO|TESTER CONTEUDO", "modo": "Validação"}, {"padrao": "\\|\\s*PRODUCAO|\\|\\s*PROD\\b", "modo": "Produção"}], "etapas": [{"key": "QLD 01", "label": "Qualidade 01", "area": "Conteúdo", "start": "DT INÍCIO QLD 01", "end": "DT FIM QLD 01", "person": "QUALIDADE 01"}, {"key": "QLD 02", "label": "Qualidade 02", "area": "Conteúdo", "start": "DT INÍCIO QLD 02", "end": "DT FIM QLD 02", "person": "QUALIDADE 02"}, {"key": "DI", "label": "DI", "area": "Conteúdo", "start": "DT INÍCIO DI", "end": "DT FIM DI", "person": "DI"}, {"key": "TESTER", "label": "Tester Área", "area": "Conteúdo", "start": "DT INÍCIO TESTER", "end": "DT FIM TESTER", "person": "TESTER ÁREA"}, {"key": "REV", "label": "Revisão", "area": "Conteúdo", "start": "DT INÍCIO REV", "end": "DT FIM REV", "person": "REVISOR"}, {"key": "ROTEIRO", "label": "Roteiro/Revisão", "area": "Estúdio", "start": "DT INÍCIO ROTEIRO", "end": "DT FIM ROTEIRO", "person": "ROTEIRO REVISÃO"}, {"key": "DG", "label": "Design Gráfico", "area": "Estúdio", "start": "DT INÍCIO DG", "end": "DT FIM DG", "person": "DG"}, {"key": "LIBERAÇÃO", "label": "Liberação Conteudista", "area": "Estúdio", "start": "DT INÍCIO LIBERAÇÃO", "end": "DT FIM LIBERAÇÃO", "person": "LIBERAÇÃO CONTEUDISTA"}, {"key": "LIBERADO", "label": "Liberação Gravação", "area": "Estúdio", "start": "DT INÍCIO LIBERADO", "end": "DT FIM LIBERADO", "person": "LIBERAÇÃO GRAVAÇÃO"}, {"key": "GRAVAÇÃO", "label": "Gravação", "area": "Estúdio", "start": "DT INÍCIO GRAVAÇÃO", "end": "DT FIM GRAVAÇÃO", "person": "GRAVAÇÃO"}, {"key": "EDIÇÃO", "label": "Edição", "area": "Estúdio", "start": "DT INÍCIO EDIÇÃO", "end": "DT FIM EDIÇÃO", "person": "EDIÇÃO"}, {"key": "WEB", "label": "Web", "area": "Web", "start": "DT INÍCIO WEB", "end": "DT FIM WEB", "person": "WEB"}, {"key": "TST CONTEÚDO", "label": "Tester Conteúdo", "area": "Conteúdo", "start": "DT INÍCIO TST CONTEÚDO", "end": "DT FIM TST CONTEÚDO", "person": "TESTER CONTEÚDO"}, {"key": "EXT 01", "label": "Extra 01", "area": "Outros", "start": "DT INÍCIO EXT 01", "end": "DT FIM EXT O1", "person": "EXTRA 01"}], "ignorar": null}, "v2": {"status": [{"padrao": "PUBLICADO|FINALIZ", "status": "Finalizado"}, {"padrao": "@ARQUIVADO", "status": "Arquivado"}, {"padrao": "^00 DEMANDA", "status": "Backlog"}], "listas": [{"padrao": "PUBLICADO|FINALIZ|MODELOS|^00 DEMANDA", "etapa": "", "quadro": ""}, {"padrao": "AGUARD\\w* GRAV", "etapa": "V AGUARD GRAV", "quadro": ""}, {"padrao": "LIBERADO PARA VALID|LIB\\w* VALID", "etapa": "V LIB VALID", "quadro": ""}, {"padrao": "GRAVACAO", "etapa": "V GRAVAÇÃO", "quadro": ""}, {"padrao": "EDICAO EXT|EDT EXT", "etapa": "V EDT EXT", "quadro": ""}, {"padrao": "EDICAO|\\bEDT\\b", "etapa": "V EDT", "quadro": ""}, {"padrao": "ROTEIRO", "etapa": "V ROTEIRO", "quadro": ""}, {"padrao": "\\bDG\\b", "etapa": "DG", "quadro": ""}, {"padrao": "\\bWEB\\b", "etapa": "WEB", "quadro": ""}, {"padrao": "PENDENCIA", "etapa": "PENDÊNCIA", "quadro": ""}, {"padrao": "REVISAO", "etapa": "REV", "quadro": ""}, {"padrao": "\\bDI\\b", "etapa": "DI", "quadro": ""}, {"padrao": "AGUARD\\w* CONT", "etapa": "AGUARD CONT", "quadro": ""}, {"padrao": "EXTRA 02", "etapa": "EXTRA 02", "quadro": ""}, {"padrao": "EXTRA", "etapa": "EXTRA 01", "quadro": ""}, {"padrao": "QUALIDADE 2|QUAL 2|QUAL2", "etapa": "V QUAL 2", "quadro": "Vídeo"}, {"padrao": "QUALIDADE 2|QUAL 2|QUAL2", "etapa": "QUAL2", "quadro": "Conteúdo"}, {"padrao": "QUALIDADE 1|QUAL 1|QUAL1", "etapa": "V QUAL 1", "quadro": "Vídeo"}, {"padrao": "QUALIDADE 1|QUAL 1|QUAL1", "etapa": "QUAL1", "quadro": "Conteúdo"}], "modos": [{"padrao": "FINALIZ|ARQUIV|PUBLICADO", "modo": "Finalizado"}, {"padrao": "LIBERADO PARA VALID|AGUARD", "modo": "Fila"}, {"padrao": "VALIDACAO|TESTER CONTEUDO", "modo": "Validação"}, {"padrao": "\\|\\s*PRODUCAO|\\|\\s*PROD\\b", "modo": "Produção"}], "etapas": [{"key": "QUAL1", "label": "Qualidade 1", "area": "Conteúdo", "start": "01 DT INÍC QUAL1", "end": "01 DT CONC QUAL1", "person": "01 RESP QUAL1"}, {"key": "AGUARD CONT", "label": "Aguardando conteudista/curador", "area": "Conteúdo", "start": "01 DT INÍC AGUARDANDO CONT/CUR", "end": "01 DT CONC AGUARDANDO CONT/CUR", "person": "", "wait": true}, {"key": "QUAL2", "label": "Qualidade 2", "area": "Conteúdo", "start": "02 DT INÍC QUAL2", "end": "02 DT CONC QUAL 2", "person": "02 RESP QUAL2"}, {"key": "DI", "label": "DI", "area": "Conteúdo", "start": "03 DT INÍC DI", "end": "03 DT CONC DI", "person": "03 RESP DI"}, {"key": "REV", "label": "Revisão", "area": "Conteúdo", "start": "04 DT INÍC REVISÃO", "end": "04 DT CONC REVISÃO", "person": "04 RESP REVISÃO"}, {"key": "DG", "label": "Design Gráfico", "area": "Estúdio", "start": "05 DT INÍC DG", "end": "05 DT CONC DG", "person": "05 RESP DG"}, {"key": "WEB", "label": "Web", "area": "Web", "start": "06 DT INÍC WEB", "end": "06 DT CONC WEB", "person": "06 RESP WEB"}, {"key": "PENDÊNCIA", "label": "Pendência", "area": "Outros", "start": "DT INÍC PENDÊNCIA", "end": "DT CONC PENDÊNCIA", "person": "PENDÊNCIA"}, {"key": "EXTRA 01", "label": "Extra 01", "area": "Outros", "start": "DT INÍC EXTRA 01", "end": "DT CONC EXTRA 01", "person": "RESP EXTRA 01"}, {"key": "EXTRA 02", "label": "Extra 02", "area": "Outros", "start": "DT INÍC EXTRA 02", "end": "DT CONC EXTRA 02", "person": "RESP EXTRA 02"}, {"key": "V ROTEIRO", "label": "Roteiro", "area": "Estúdio", "start": "01 DT INÍC ROTEIRO", "end": "01 DT CONC ROTEIRO", "person": "01 RESP ROTEIRO"}, {"key": "V LIB VALID", "label": "Liberado p/ validação", "area": "Estúdio", "start": "02 DT INÍC LIB VALID", "end": "02 DT CONC LIB VALID", "person": "", "wait": true}, {"key": "V AGUARD GRAV", "label": "Aguardando gravação", "area": "Estúdio", "start": "03.1 DT INÍC AGUAD GRAV", "end": "03.1 DT CONC AGUAD GRAV", "person": "", "wait": true}, {"key": "V GRAVAÇÃO", "label": "Gravação", "area": "Estúdio", "start": "03.2 DT INÍC GRAVAÇÃO", "end": "03.2 DT CONC GRAVAÇÃO", "person": "03.2 RESP GRAVAÇÃO"}, {"key": "V QUAL 1", "label": "Qualidade 1 (Vídeo)", "area": "Conteúdo", "start": "04.1 DT INÍC QUAL 1", "end": "04.1 DT CONC QUAL 1", "person": "04.1 RESP QUAL 1"}, {"key": "V EDT", "label": "Edição", "area": "Estúdio", "start": "06.1 DT INÍC EDT", "end": "06.1 DT CONC EDT", "person": "06.1 RESP EDT"}, {"key": "V EDT EXT", "label": "Edição externa", "area": "Estúdio", "start": "06.2 DT INÍC EDT EXT", "end": "06.2 DT CONC EDT EXT", "person": "06.2 RESP EDT EXT"}, {"key": "V QUAL 2", "label": "Qualidade 2 (Vídeo)", "area": "Conteúdo", "start": "07 DT INÍC QUAL 2", "end": "07 DT CONC QUAL 2", "person": "07 RESP QUAL 2"}], "ignorar": {"listas": "MODELOS", "padraoNome": "^[A-Z]{3}{token}_(CONTEUDO|VIDEO|ESTUDIO|BDQ)_(U\\d+|V\\d+|PE)_", "arquivadosSemProducao": true}}}, "nivel": [{"padrao": "(^|[^A-Z0-9])POS(?=[A-Z]*\\d|[^A-Z]|$)", "rotulo": "Pós"}, {"padrao": "(^|[^A-Z0-9])GRD", "rotulo": "Graduação"}], "formatos": [{"onde": "tipo", "valor": "BDQ", "rotulo": "Banco de questões"}, {"onde": "tag", "valor": "POD", "rotulo": "Podcast"}, {"onde": "tag", "valor": "PEV", "rotulo": "Prática em evidência"}, {"onde": "tag", "valor": "EDUV", "rotulo": "Dúvida"}, {"onde": "unidade", "valor": "PE", "rotulo": "Plano de ensino"}], "formatosPadrao": {"video": "Vídeo", "tema": "Vídeo de tema ({tema})", "conteudo": "Conteúdo"}, "rotulos": [{"chave": "BDQ", "rotulo": "Banco de questões"}]};
let RULES = JSON.parse(JSON.stringify(DEFAULT_RULES));
let STAGE_MAP_V1=[],STAGE_MAP_V2=[],SEMESTERS=[],STAGE_MAP=[];
const _rx=new Map();
const rxTest=(p,s)=>{ if(!p) return false; let r=_rx.get(p); if(r===undefined){ try{ r=new RegExp(p); }catch{ r=null; } _rx.set(p,r); } return r?r.test(s):false; };
const profRules=()=>RULES.perfis[state.profile]||RULES.perfis.v1;
function applyRules(rules){
  RULES=rules; _rx.clear();
  const st=a=>(a||[]).map(x=>({...x,person:x.person||'__sem_resp__',wait:!!x.wait}));
  STAGE_MAP_V1=st(rules.perfis.v1.etapas); STAGE_MAP_V2=st(rules.perfis.v2.etapas);
  SEMESTERS=(rules.semestres||[]).map(s=>({...s,sources:Array.isArray(s.sources)?s.sources:String(s.sources||'').split(',').map(x=>x.trim()).filter(Boolean)}));
  STAGE_MAP=state.profile==='v2'?STAGE_MAP_V2:STAGE_MAP_V1;
}
function mergeRules(j){
  const d=JSON.parse(JSON.stringify(DEFAULT_RULES)), o={...d,...j,perfis:{...d.perfis,...(j.perfis||{})}};
  ['v1','v2'].forEach(k=>o.perfis[k]={...d.perfis[k],...(o.perfis[k]||{})});
  return o;
}
async function loadRules(){
  try{
    const r=await fetch(`regras.json?_=${Date.now()}`,{cache:'no-store'});
    if(!r.ok) throw new Error('HTTP '+r.status);
    let j; try{ j=await r.json(); }catch{ showToast('regras.json inválido: usando regras padrão'); throw new Error('json'); }
    state.rulesSource='regras.json'; state.rulesModified=r.headers.get('Last-Modified')||j.atualizado||'';
    applyRules(mergeRules(j));
  }catch(e){ state.rulesSource='padrão embutido (regras.json não encontrado ou inválido)'; state.rulesModified=''; applyRules(JSON.parse(JSON.stringify(DEFAULT_RULES))); }
}
const state = {
  raw:[], data:[], filtered:[], fileName:'', charts:{}, page:1, pageSize:25,
  queryApplied:false, sourceMode:'', peopleInitialized:false, profile:'v1', semester:'', ignored:{fora:0,arq:0}
};

applyRules(RULES);
const el = id => document.getElementById(id);
const clean = v => (v == null ? '' : String(v)).trim();
const truthy = v => ['true','1','sim','yes'].includes(clean(v).toLowerCase());
const norm = v => clean(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
const unique = arr => [...new Set(arr.filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR',{numeric:true}));
const num = n => new Intl.NumberFormat('pt-BR').format(n || 0);
const fmtMin = m => !Number.isFinite(m) ? '0 min' : `${num(Math.round(m))} min`;
const fmtHours = h => fmtMin(h*60); // entrada em horas (interno), saída em minutos
const parseDate = v => { if(!v) return null; const d=new Date(v); return Number.isNaN(d.getTime())?null:d; };
const fmtDate = v => { const d=parseDate(v); return d?d.toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}):'—'; };
const fmtShortDate = d => d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});
const productionLabel = v => (RULES.rotulos.find(x=>norm(x.chave)===norm(v))||{}).rotulo || clean(v);
const escapeHtml = s => clean(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const dayKey = d => d ? `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}` : '';
const daysBetween = (a,b) => Math.max(0, Math.floor((b-a)/86400000));

const nameLevel=n=>{const nu=norm(n);for(const r of RULES.nivel)if(rxTest(r.padrao,nu))return r.rotulo;return 'Outros';};
function parseCardNameV2(name=''){
  const parts=clean(name).split('_').map(s=>s.trim()).filter(Boolean);
  const codeIdx=parts.findIndex(p=>/^(AFYA|POSAFYA)\d+/i.test(p));
  const kind=norm(parts[1]||''),u=parts[2]||'';
  const unit=/^(U|V)\d+$/i.test(u)?u.toUpperCase():(/^PE$/i.test(u)?'PE':'');
  const tags=(codeIdx>=0?parts.slice(codeIdx+1):[]).map(norm);
  let production=null;
  for(const f of RULES.formatos){const v=norm(f.valor);if((f.onde==='tipo'&&kind===v)||(f.onde==='tag'&&tags.includes(v))||(f.onde==='unidade'&&unit===v)){production=f.rotulo;break;}}
  if(production==null){
    if(unit.startsWith('V')){const t=tags.find(x=>/^T\d+$/.test(x));production=t?RULES.formatosPadrao.tema.replace('{tema}',t):RULES.formatosPadrao.video;}
    else production=RULES.formatosPadrao.conteudo;
  }
  return { product:parts[0]||'', unit, production, code:codeIdx>=0?parts[codeIdx]:'', level:nameLevel(name), themes:(tags.find(x=>/^T\d+$/.test(x))||'') };
}
function parseCardName(name='') {
  if(state.profile==='v2') return parseCardNameV2(name);
  const parts=clean(name).split('_').map(s=>s.trim()).filter(Boolean);
  const codeIdx=parts.findIndex(p=>/^(AFYA|POSAFYA)\d+/i.test(p));
  const unitIdx=parts.findIndex(p=>/^(U|V)\d+$/i.test(p));
  const product=parts[0]||'';
  const unit=unitIdx>=0?parts[unitIdx]:'';
  let production='';
  if(unitIdx>=0){
    const until=codeIdx>unitIdx?codeIdx:Math.min(unitIdx+2,parts.length);
    production=parts.slice(unitIdx+1,until).join('_');
  } else if(codeIdx>1) production=parts.slice(1,codeIdx).join('_');
  const code=codeIdx>=0?parts[codeIdx]:(name.match(/(?:AFYA|POSAFYA)\d+/i)?.[0]||'');
  production=productionLabel(production);
  if(/_BDQ_/i.test(clean(name))) production='Banco de questões';
  return { product, unit, production, code, level:nameLevel(name) };
}

function getArea(stage='') {
  const s=norm(stage);
  if(/GRAVA|EDI|ROTEIRO|DG|DESIGN|ESTUDIO|LIBERA/.test(s)) return 'Estúdio';
  if(/QUAL|CONTEUD|CONTEUDISTA|DI|TESTER|REV|CURADOR|CAPACIT|ACIONADO/.test(s)) return 'Conteúdo';
  if(/WEB/.test(s)) return 'Web';
  return 'Outros';
}

function rawStatus(row){
  const list=norm(row['List Name']);
  for(const r of profRules().status||[]){
    if(r.padrao==='@ARQUIVADO'){ if(truthy(row.Archived)||/ARQUIV/.test(list)) return r.status; continue; }
    if(rxTest(r.padrao,list)) return r.status;
  }
  return 'Em andamento';
}
function getStatus(row){ const s=rawStatus(row); return (s==='Em andamento'||s==='Backlog')?s:'Finalizado'; }
function isFinished(row){ return row.__status==='Finalizado'; }

function splitPeople(v=''){ return clean(v).split(/[,;|]/).map(x=>x.trim()).filter(Boolean); }
function splitLabels(v=''){ return clean(v).split(/,(?=\s*[^,]+(?:\(|$))/).map(x=>x.trim()).filter(Boolean); }

function stageEvents(row){
  return STAGE_MAP.map(s=>{
    const start=parseDate(row[s.start]);
    const end=parseDate(row[s.end]);
    const person=clean(row[s.person]);
    let hours=null;
    if(start&&end){ const diff=(end-start)/3600000; if(diff>=0&&diff<24*180) hours=diff; }
    return {...s,start,end,person,hours:s.wait?null:hours};
  }).filter(e=>e.start||e.end||e.person);
}

function stageDefForList(listName='',row=null){
  const s=norm(listName),board=/VIDEO/.test(norm(row?.['Board Name']))?'Vídeo':'Conteúdo';
  for(const r of profRules().listas||[]){
    if(r.quadro&&r.quadro!==board) continue;
    if(rxTest(r.padrao,s)) return r.etapa?(STAGE_MAP.find(x=>x.key===r.etapa)||null):null;
  }
  return null;
}

function stageMode(listName=''){
  const s=norm(listName);
  for(const r of profRules().modos||[]) if(rxTest(r.padrao,s)) return r.modo;
  return 'Fila';
}

function currentStageInfo(row){
  const list=clean(row['List Name'])||'Sem etapa';
  if(isFinished(row)) return { list:'Finalizados', mode:'Finalizado', start:null, end:null, person:'', def:null, movement:row.__activityDate, days:0, issues:[] };
  const def=stageDefForList(list,row);
  const start=def?parseDate(row[def.start]):null;
  const end=def?parseDate(row[def.end]):null;
  const person=def?clean(row[def.person]):'';
  const mode=stageMode(list);
  const movement=(mode==='Produção'||mode==='Validação') ? (row.__activityDate||start) : (row.__activityDate||start);
  const days=movement?daysBetween(movement,new Date()):null;
  const issues=[];
  if((mode==='Produção'||mode==='Validação') && !def) issues.push('Etapa atual sem mapeamento de data');
  if((mode==='Produção'||mode==='Validação') && def && !start) issues.push(`Sem ${def.start}`);
  if(def && start && end && end<start) issues.push('Data fim anterior à data início');
  if(mode==='Produção' && def && !person) issues.push(`Sem responsável em ${def.person}`);
  if(mode==='Produção' && def && end) issues.push('Etapa em produção com data fim preenchida');
  return { list, mode, start, end, person, def, movement, days, issues };
}

function enrich(row){
  const parsed=parseCardName(row['Card Name']);
  const events=stageEvents(row);
  const rolePeople=events.flatMap(e=>splitPeople(e.person));
  const members=splitPeople(row.Members);
  const people=unique([...rolePeople,...members]);
  const labels=splitLabels(row.Labels);
  const totalHours=events.reduce((s,e)=>s+(e.hours||0),0);
  const validDurations=events.filter(e=>Number.isFinite(e.hours));
  const dates=events.flatMap(e=>[e.start,e.end]).filter(Boolean);
  const lastActivity=parseDate(row['Last Activity Date']);
  const activityDate=lastActivity||(dates.length?new Date(Math.max(...dates.map(d=>d.getTime()))):null);
  const base={...row,__parsed:parsed,__events:events,__people:people,__labels:labels,__area:getArea(row['List Name']),__rawStatus:rawStatus(row),__status:getStatus(row),__hours:totalHours,__durationCount:validDurations.length,__activityDate:activityDate};
  base.__current=currentStageInfo(base);
  base.__board=state.profile==='v2'?(/VIDEO/.test(norm(row['Board Name']))?'Vídeo':'Conteúdo'):(clean(row['Board Name'])||'—');
  if(state.profile==='v2') base.__area=isFinished(base)?'Outros':(base.__current.def?.area||(base.__board==='Vídeo'?'Estúdio':'Conteúdo'));
  return base;
}

function formatUpdateDate(value){
  const d=value instanceof Date?value:new Date(value);
  if(Number.isNaN(d.getTime()))return '—';
  return new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'short'}).format(d);
}
function setLastUpdate(value,sourceMode='server'){
  const node=el('lastUpdate'); if(!node)return;
  node.textContent=`Última atualização: ${formatUpdateDate(value)}`;
  node.title=sourceMode==='manual'?'Data de última modificação do CSV selecionado':'Data de última modificação do dados.csv no servidor';
}
function loadCSVFile(file){
  if(!file)return;
  showToast('Lendo CSV...');
  Papa.parse(file,{header:true,skipEmptyLines:'greedy',dynamicTyping:false,complete:r=>{setLastUpdate(file.lastModified?new Date(file.lastModified):new Date(),'manual');onParsed(r.data,file.name,'manual',state.profile)},error:e=>showToast(`Erro ao ler CSV: ${e.message}`)});
}

function prepareV2(rows){
  const ig=profRules().ignorar||{};
  const tok=(SEMESTERS.find(s=>s.id===state.semester)||{}).token||'\\d{2}\\.\\d';
  let std=null; if(ig.padraoNome){ try{ std=new RegExp(String(ig.padraoNome).replace('{token}',tok)); }catch{} }
  const hasProd=r=>STAGE_MAP.some(s=>clean(r[s.start])||clean(r[s.end]));
  let fora=0,arq=0;
  const out=rows.map(r=>Object.fromEntries(Object.entries(r).map(([k,v])=>[k.replace(/\s+/g,' ').trim(),v]))).filter(r=>{
    if(!clean(r['Card Name'])&&!clean(r['Card ID']))return false;
    if((ig.listas&&rxTest(ig.listas,norm(r['List Name'])))||(std&&!std.test(norm(r['Card Name'])))){fora++;return false;}
    if(ig.arquivadosSemProducao&&truthy(r.Archived)&&!hasProd(r)){arq++;return false;}
    return true;
  });
  state.ignored={fora,arq};
  return out;
}
function onParsed(rows,fileName='base.csv',sourceMode='manual',profile){
  state.profile=profile||state.profile||'v1'; STAGE_MAP=state.profile==='v2'?STAGE_MAP_V2:STAGE_MAP_V1;
  { const ig=profRules().ignorar; if(ig&&(ig.listas||ig.padraoNome||ig.arquivadosSemProducao)) rows=prepareV2(rows); else state.ignored={fora:0,arq:0}; }
  el('personPeople').dataset.ready='';el('availStage').dataset.n='';
  if(state.loadedSem!==state.semester){state.loadedSem=state.semester;state.peopleInitialized=false;el('productivityPeople').innerHTML='';}
  state.raw=rows;
  state.data=rows.filter(r=>clean(r['Card Name'])||clean(r['Card ID'])).map(enrich);
  state.fileName=fileName; state.sourceMode=sourceMode;
  el('sidebarFileName').textContent=fileName;
  el('sidebarRowCount').textContent=`${num(state.data.length)} registros${sourceMode==='server'?' · automático':' · manual'}`;
  el('dropzone').classList.add('loaded');
  populateFilters();
  applyQueryFilters();
  initProductivityPeriod();
  applyFilters();
  const lastMove=state.data.reduce((m,r)=>{const d=parseDate(r['Last Activity Date']);return d&&(!m||d>m)?d:m;},null);
  if(lastMove) el('lastUpdate').textContent+=` · último movimento no Trello: ${lastMove.toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}`;
  const sem=SEMESTERS.find(s=>s.id===state.semester),ig=state.ignored;
  el('pageSubtitle').textContent=`${sem?sem.label+' · ':''}${num(state.data.length)} cards carregados${ig.fora||ig.arq?` · ignorados: ${num(ig.fora)} modelos/fora do padrão e ${num(ig.arq)} arquivados sem produção`:''}.`;
  showToast(`${num(state.data.length)} cards carregados`);
}

function setOptions(id,values,placeholder){
  const select=el(id); const current=select.value;
  select.innerHTML=`<option value="">${placeholder}</option>`+unique(values).map(v=>`<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join('');
  if([...select.options].some(o=>o.value===current)) select.value=current;
}

function populateFilters(){
  setOptions('filterStatus',state.profile==='v2'?['Backlog','Em andamento','Finalizado']:['Em andamento','Finalizado'],'Todos');
  setOptions('filterBoard',state.data.map(r=>r.__board),'Todos');
  setOptions('filterArea',state.data.map(r=>r.__area),'Todas');
  setOptions('filterStage',state.data.map(r=>clean(r['List Name'])),'Todas');
  setOptions('filterResponsible',state.data.flatMap(r=>r.__people),'Todos');
  setOptions('filterLabel',state.data.flatMap(r=>r.__labels),'Todas');
  setOptions('filterLevel',state.data.map(r=>r.__parsed.level),'Todos');
  setOptions('filterProduct',state.data.map(r=>r.__parsed.product),'Todos');
  setOptions('filterUnit',state.data.map(r=>r.__parsed.unit),'Todos');
  setOptions('filterProduction',state.data.map(r=>r.__parsed.production),'Todas');
  setOptions('filterCode',state.data.map(r=>r.__parsed.code),'Todos');
}

function applyQueryFilters(){
  if(state.queryApplied)return;
  const p=new URLSearchParams(location.search);
  const mappings={dtInicio:'filterStart',dtFim:'filterEnd',responsaveis:'filterResponsible',etapa:'filterStage',produto:'filterProduct',unidade:'filterUnit',producao:'filterProduction',codigo:'filterCode',status:'filterStatus'};
  Object.entries(mappings).forEach(([q,id])=>{const v=p.get(q);if(!v)return;if(el(id).tagName==='SELECT'){const m=[...el(id).options].find(o=>norm(o.value)===norm(v));if(m)el(id).value=m.value;}else el(id).value=v;});
  state.queryApplied=true;
}

function filters(){ return {search:norm(el('filterSearch').value),status:el('filterStatus').value,area:el('filterArea').value,stage:el('filterStage').value,responsible:el('filterResponsible').value,label:el('filterLabel').value,level:el('filterLevel').value,board:el('filterBoard').value,product:el('filterProduct').value,unit:el('filterUnit').value,production:el('filterProduction').value,code:el('filterCode').value,start:el('filterStart').value,end:el('filterEnd').value}; }

function eventMatchesContext(e,f){
  if(f.responsible && !splitPeople(e.person).some(p=>norm(p)===norm(f.responsible))) return false;
  if(f.area && e.area!==f.area) return false;
  return true;
}

function eventOverlapsRange(e,start,end){
  if(!e.start && !e.end) return false;
  const evStart=e.start||e.end;
  const evEnd=e.end||e.start||new Date();
  if(start && evEnd<start) return false;
  if(end && evStart>end) return false;
  return true;
}

function cardHasDateInRange(row,startStr,endStr,f){
  if(!startStr&&!endStr)return true;
  const start=startStr?new Date(`${startStr}T00:00:00`):null;
  const end=endStr?new Date(`${endStr}T23:59:59.999`):null;
  // O período sempre é avaliado pela atuação da área/pessoa correspondente.
  // Ex.: WEB => DT INÍCIO WEB / DT FIM WEB / responsável WEB.
  const contextual=row.__events.filter(e=>eventMatchesContext(e,f));
  if(contextual.length) return contextual.some(e=>eventOverlapsRange(e,start,end));
  // Sem pessoa/área selecionada, qualquer atuação registrada no card pode colocá-lo no recorte.
  if(!f.responsible&&!f.area) return row.__events.some(e=>eventOverlapsRange(e,start,end));
  return false;
}

function applyFilters(){
  const f=filters();
  state.filtered=state.data.filter(r=>{
    if(f.search){const hay=norm([r['Card Name'],r.__parsed.code,r['List Name'],r.Members,r.Labels,...r.__people].join(' '));if(!hay.includes(f.search))return false;}
    if(f.status&&r.__status!==f.status)return false;
    if(f.area&&!(f.start||f.end)&&r.__area!==f.area)return false;
    if(f.stage&&clean(r['List Name'])!==f.stage)return false;
    if(f.responsible&&!r.__people.some(p=>norm(p)===norm(f.responsible)))return false;
    if(f.label&&!r.__labels.includes(f.label))return false;
    if(f.level&&r.__parsed.level!==f.level)return false;
    if(f.board&&r.__board!==f.board)return false;
    if(f.product&&r.__parsed.product!==f.product)return false;
    if(f.unit&&r.__parsed.unit!==f.unit)return false;
    if(f.production&&r.__parsed.production!==f.production)return false;
    if(f.code&&r.__parsed.code!==f.code)return false;
    if(!cardHasDateInRange(r,f.start,f.end,f))return false;
    return true;
  });
  state.page=1;
  updateAll();
}

function updateAll(){ updateFilterSummary();updateKpis();updateCharts();renderOverviewBI();renderTable();renderPipeline();renderProductivity();renderHome();if(el('view-plan')&&el('view-plan').classList.contains('active'))renderPlan();if(el('view-inconsistencies')&&el('view-inconsistencies').classList.contains('active'))renderInc();if(el('view-person').classList.contains('active'))renderPerson(); }
function updateFilterSummary(){const f=filters();const c=Object.values(f).filter(Boolean).length;el('filterSummary').textContent=c?`${c} filtro${c>1?'s':''} aplicado${c>1?'s':''} · ${num(state.filtered.length)} cards`:`${num(state.filtered.length)} cards · nenhum filtro aplicado`;}

function personEvents(rows=state.filtered){
  return rows.flatMap(r=>r.__events.flatMap(e=>{
    const people=splitPeople(e.person);
    return (people.length?people:['']).map(person=>({...e,person,row:r}));
  }));
}
function filteredEvents(){
  const f=filters(),target=norm(f.responsible);
  return personEvents().filter(e=>{
    if(target&&norm(e.person)!==target)return false;
    if(f.area&&e.area!==f.area)return false;
    if(f.start||f.end){
      const start=f.start?new Date(`${f.start}T00:00:00`):null;
      const end=f.end?new Date(`${f.end}T23:59:59.999`):null;
      if(!eventOverlapsRange(e,start,end))return false;
    }
    return true;
  });
}

function timelinePeriod(){
  const f=filters();
  let start=f.start?new Date(`${f.start}T00:00:00`):null;
  let end=f.end?new Date(`${f.end}T23:59:59.999`):null;
  if(!start&&!end){
    const now=new Date();
    start=new Date(now.getFullYear(),now.getMonth(),1,0,0,0,0);
    end=new Date(now.getFullYear(),now.getMonth()+1,0,23,59,59,999);
  }else if(start&&!end){
    end=new Date();
  }else if(!start&&end){
    start=new Date(end.getFullYear(),end.getMonth(),1,0,0,0,0);
  }
  return {start,end};
}

function dateKeysBetween(start,end){
  const out=[];
  if(!start||!end||start>end)return out;
  const d=new Date(start.getFullYear(),start.getMonth(),start.getDate());
  const stop=new Date(end.getFullYear(),end.getMonth(),end.getDate());
  while(d<=stop){out.push(dayKey(d));d.setDate(d.getDate()+1);}
  return out;
}

function updateKpis(){
  const total=state.filtered.length,base=state.data.length;
  const active=state.filtered.filter(r=>r.__status==='Em andamento').length,backlog=state.filtered.filter(r=>r.__status==='Backlog').length;
  const finished=state.filtered.filter(isFinished).length;
  const events=filteredEvents().filter(e=>Number.isFinite(e.hours));
  const hours=events.reduce((s,e)=>s+e.hours,0),avg=events.length?hours/events.length:0;
  el('kpiDisc').textContent=num(new Set(state.filtered.map(r=>r.__parsed.code).filter(Boolean)).size);el('kpiDiscHint').textContent=`${num(new Set(state.data.map(r=>r.__parsed.code).filter(Boolean)).size)} na base`;
  el('kpiTotal').textContent=num(total);el('kpiTotalHint').textContent=base?`${Math.round(total/base*100)}% da base`:'0% da base';
  el('kpiActive').textContent=num(active);el('kpiActiveHint').textContent=`${num(finished)} concluídos${backlog?` · ${num(backlog)} em backlog`:''}`;
  el('kpiFinished').textContent=num(finished);el('kpiFinishedHint').textContent=total?`${Math.round(finished/total*100)}% do recorte`:'0% do recorte';
  el('kpiHours').textContent=fmtHours(hours);el('kpiHoursHint').textContent=`${num(events.length)} participações com duração válida`;
  el('kpiAvg').textContent=fmtHours(avg);el('kpiAvgHint').textContent='Média das etapas concluídas';
}

function countBy(arr,getter){const m=new Map();arr.forEach(x=>{const k=getter(x)||'Sem informação';m.set(k,(m.get(k)||0)+1)});return [...m.entries()].sort((a,b)=>b[1]-a[1]);}
function sumBy(arr,keyFn,valueFn){const m=new Map();arr.forEach(x=>{const k=keyFn(x)||'Sem informação';m.set(k,(m.get(k)||0)+(valueFn(x)||0))});return [...m.entries()].sort((a,b)=>b[1]-a[1]);}
function destroyChart(id){if(state.charts[id]){state.charts[id].destroy();delete state.charts[id];}}
function createChart(id,config){
  if(!el(id))return;
  destroyChart(id);
  const plugins=[...(config.plugins||[])];
  if(window.ChartDataLabels && ['bar','line'].includes(config.type)) plugins.push(ChartDataLabels);
  state.charts[id]=new Chart(el(id),{...config,plugins});
}
function palette(n){const c=['#d51862','#5c6bc0','#2f9e67','#e4a03a','#7b61a8','#25a6a6','#da6b4c','#607d8b','#a5616a','#8c8f98'];return Array.from({length:n},(_,i)=>c[i%c.length]);}
const chartDefaults={
  responsive:true,
  maintainAspectRatio:false,
  layout:{padding:{top:18,right:34}},
  plugins:{
    legend:{display:false},
    tooltip:{mode:'index',intersect:false},
    datalabels:{
      display:ctx=>{const v=Number(ctx.dataset.data[ctx.dataIndex]);return Number.isFinite(v)&&v!==0;},
      color:'#555b66',
      anchor:'end',
      align:ctx=>ctx.chart.config.type==='line'?'top':'end',
      offset:2,
      clamp:true,
      clip:false,
      font:{size:10,weight:'800'},
      formatter:v=>{const n=Number(v);if(!Number.isFinite(n))return '';return Number.isInteger(n)?num(n):n.toLocaleString('pt-BR',{minimumFractionDigits:0,maximumFractionDigits:1});}
    }
  },
  scales:{x:{grid:{display:false},ticks:{color:'#777b86',font:{size:10}}},y:{grid:{color:'#eeeeF1'},ticks:{color:'#777b86',font:{size:10}}}}
};


// ==============================
// VISÃO GERAL NO ESTILO BI
// ==============================
function overviewData(){
  const f=filters(),s=f.start?new Date(f.start+'T00:00:00'):null,e=f.end?new Date(f.end+'T23:59:59.999'):null;
  const stages=STAGE_MAP.filter(x=>!x.wait),done=new Map(stages.map(x=>[x.key,new Map()]));
  state.filtered.forEach(r=>r.__events.forEach(ev=>{
    if(!ev.end||ev.wait||!done.has(ev.key))return;
    if(s&&ev.end<s)return;if(e&&ev.end>e)return;
    done.get(ev.key).set(r['Card ID']||r['Card Name'],r);
  }));
  return {stages:stages.filter(x=>done.get(x.key).size>0),done};
}
function renderOverviewBI(){
  const {stages,done}=overviewData(),total=state.filtered.length||1;
  const unitOf=r=>r.__parsed.unit||'—',typeOf=r=>r.__parsed.production||'Sem tipo';
  const units=unique(stages.flatMap(s=>[...done.get(s.key).values()].map(unitOf))).sort((x,y)=>(x==='—')-(y==='—'));
  const unitTotal=new Map();state.filtered.forEach(r=>{const u=unitOf(r);unitTotal.set(u,(unitTotal.get(u)||0)+1);});
  const fit=(id,n,min=240,px=34)=>{const w=el(id);if(w)w.style.height=Math.max(min,n*px+60)+'px';};
  const noAxis={x:{stacked:true,display:false},y:{stacked:true,grid:{display:false},ticks:{font:{size:10}}}};
  // 1) Funil
  const vals=stages.map(s=>done.get(s.key).size),max=Math.max(...vals,1);fit('funnelWrap',stages.length);
  createChart('chartFunnel',{type:'bar',data:{labels:stages.map(s=>s.label),datasets:[
    {data:vals.map(v=>(max-v)/2),backgroundColor:'transparent',datalabels:{display:false}},
    {data:vals,backgroundColor:ACCENT,borderRadius:4,datalabels:{color:'#fff',anchor:'center',align:'center',display:ctx=>ctx.dataset.data[ctx.dataIndex]>0,formatter:v=>`${num(v)} (${(v/total*100).toLocaleString('pt-BR',{maximumFractionDigits:1})}%)`}}]},
    options:{...chartDefaults,indexAxis:'y',plugins:{...chartDefaults.plugins,tooltip:{filter:i=>i.datasetIndex===1}},scales:noAxis}});
  // 2) Barras empilhadas por unidade
  const cols=palette(units.length);fit('unitStackWrap',stages.length,260,30);
  createChart('chartUnitStack',{type:'bar',data:{labels:stages.map(s=>s.label),datasets:units.map((u,i)=>({label:u,data:stages.map(s=>[...done.get(s.key).values()].filter(r=>unitOf(r)===u).length),backgroundColor:cols[i],datalabels:{color:'#fff',anchor:'center',align:'center'}}))},
    options:{...chartDefaults,indexAxis:'y',plugins:{...chartDefaults.plugins,legend:{display:true,position:'bottom',labels:{boxWidth:10,usePointStyle:true,font:{size:10}}}},scales:noAxis}});
  // 3) Quadro de finalizações (%)
  const pct=(n,d)=>d?n/d:0,heat=p=>`background:rgba(213,24,98,${(.06+.5*p).toFixed(2)})`;
  el('quadroHead').innerHTML=`<tr><th>Etapa</th>${units.map(u=>`<th>${escapeHtml(u)}</th>`).join('')}<th>Total</th></tr>`;
  el('quadroBody').innerHTML=stages.length?stages.map(s=>{const m=[...done.get(s.key).values()];
    return `<tr><td>${escapeHtml(s.label)}</td>${units.map(u=>{const n=m.filter(r=>unitOf(r)===u).length,p=pct(n,unitTotal.get(u));return `<td class="${n?'':'zero'}" style="${n?heat(p):''}" title="${num(n)} de ${num(unitTotal.get(u)||0)}">${Math.round(p*100)}%</td>`;}).join('')}<td style="${heat(pct(m.length,total))}"><strong>${Math.round(pct(m.length,total)*100)}%</strong></td></tr>`;}).join(''):'<tr><td colspan="9" class="empty">Nenhuma etapa concluída no recorte.</td></tr>';
  // 4) Matriz unidade > tipo x etapa
  const cell=(n)=>`<td class="${n?'':'zero'}">${n?num(n):'·'}</td>`;
  el('matrixHead').innerHTML=`<tr><th>Demanda / tipo</th>${stages.map(s=>`<th>${escapeHtml(s.label)}</th>`).join('')}</tr>`;
  let body='';
  units.forEach((u,i)=>{
    const rowsU=stages.map(s=>[...done.get(s.key).values()].filter(r=>unitOf(r)===u));
    const types=unique(rowsU.flat().map(typeOf));
    body+=`<tr class="mx-unit" data-u="${escapeHtml(u)}"><td>${i===0?'▾':'▸'} ${escapeHtml(u)}</td>${rowsU.map(a=>cell(a.length)).join('')}</tr>`;
    types.forEach(t=>{body+=`<tr class="mx-type${i===0?'':' hide'}" data-p="${escapeHtml(u)}"><td>${escapeHtml(t)}</td>${rowsU.map(a=>cell(a.filter(r=>typeOf(r)===t).length)).join('')}</tr>`;});
  });
  const mb=el('matrixBody');mb.innerHTML=body||'<tr><td class="empty">Nenhuma etapa concluída no recorte.</td></tr>';
  mb.onclick=ev=>{const tr=ev.target.closest('tr.mx-unit');if(!tr)return;const u=tr.dataset.u,rows=[...mb.querySelectorAll('tr.mx-type')].filter(x=>x.dataset.p===u),open=rows.some(x=>x.classList.contains('hide'));rows.forEach(x=>x.classList.toggle('hide',!open));tr.firstElementChild.textContent=`${open?'▾':'▸'} ${u}`;};
}

function mergedStageName(r){ return isFinished(r)?'Finalizados':(clean(r['List Name'])||'Sem etapa'); }

function updateCharts(){
  const stages=countBy(state.filtered,mergedStageName).slice(0,12);
  createChart('chartStages',{type:'bar',data:{labels:stages.map(x=>x[0]),datasets:[{data:stages.map(x=>x[1]),backgroundColor:ACCENT,borderRadius:5}]},options:{...chartDefaults,indexAxis:'y',scales:{x:{beginAtZero:true,grid:{color:'#eeeeF1'},ticks:{precision:0}},y:{grid:{display:false},ticks:{font:{size:9}}}}}});
  const {start:timelineStart,end:timelineEnd}=timelinePeriod();
  const timelineSubtitle=el('timelineSubtitle');
  if(timelineSubtitle){
    const f=filters();
    const rangeLabel=`${timelineStart.toLocaleDateString('pt-BR')} a ${timelineEnd.toLocaleDateString('pt-BR')}`;
    timelineSubtitle.textContent=(f.start||f.end)?`Etapas concluídas por dia · período filtrado: ${rangeLabel}`:`Etapas concluídas por dia · mês atual: ${rangeLabel}`;
  }
  const timelineKeys=dateKeysBetween(timelineStart,timelineEnd);
  const dayMap=new Map(timelineKeys.map(k=>[k,0]));
  filteredEvents().filter(e=>e.end&&e.end>=timelineStart&&e.end<=timelineEnd).forEach(e=>{const k=dayKey(e.end);dayMap.set(k,(dayMap.get(k)||0)+1)});
  const timeline=[...dayMap.entries()].sort((a,b)=>a[0].localeCompare(b[0]));
  createChart('chartTimeline',{type:'line',data:{labels:timeline.map(x=>fmtShortDate(new Date(x[0]+'T12:00:00'))),datasets:[{data:timeline.map(x=>x[1]),borderColor:ACCENT,backgroundColor:'rgba(213,24,98,.08)',fill:true,tension:.25,pointRadius:2}]},options:{...chartDefaults}});
}

function macroProductionGroup(r){
  const unit=clean(r.__parsed.unit),production=clean(r.__parsed.production),isBdq=production==='Banco de questões'||/_BDQ_/i.test(clean(r['Card Name']));
  if(isBdq&&/^U\d+/i.test(unit))return{type:'Banco de questões',item:unit.toUpperCase(),order:3};
  if(/^V\d+/i.test(unit))return{type:'Vídeo',item:unit.toUpperCase(),order:2};
  if(/^U\d+/i.test(unit))return{type:'Unidade',item:unit.toUpperCase(),order:1};
  return null;
}

function deliveryGroups(){
  const threshold=Math.max(1,+el('staleDays')?.value||3),groups=new Map();
  state.filtered.forEach(r=>{
    const macro=macroProductionGroup(r);if(!macro)return;
    const code=r.__parsed.code||'Sem código',key=`${macro.type}|||${macro.item}|||${code}`;
    if(!groups.has(key))groups.set(key,{...macro,code,cards:0,finished:0,pending:0,stalled:0,issues:0,maxDays:0,stages:new Map(),issueTexts:new Set()});
    const g=groups.get(key);g.cards++;
    const stage=mergedStageName(r);g.stages.set(stage,(g.stages.get(stage)||0)+1);
    if(isFinished(r)){g.finished++;return;}
    g.pending++;
    const cur=currentStageInfo(r);const stale=cur.days!=null&&cur.days>=threshold;
    if(stale)g.stalled++;
    if(cur.days!=null)g.maxDays=Math.max(g.maxDays,cur.days);
    if(cur.issues.length){g.issues++;cur.issues.forEach(x=>g.issueTexts.add(x));}
  });
  return [...groups.values()].map(g=>({...g,completion:g.cards?g.finished/g.cards*100:0,stageDetail:[...g.stages.entries()].sort((a,b)=>b[1]-a[1])})).sort((a,b)=>b.stalled-a.stalled||b.issues-a.issues||a.type.localeCompare(b.type,'pt-BR')||a.item.localeCompare(b.item,'pt-BR',{numeric:true})||a.code.localeCompare(b.code,'pt-BR'));
}

function unitSummaryRows(){
  const groups=new Map();
  state.filtered.forEach(r=>{
    const macro=macroProductionGroup(r);if(!macro)return;const key=`${macro.type}|||${macro.item}`;
    if(!groups.has(key))groups.set(key,{...macro,codes:new Set(),cards:0,active:0,finished:0,hours:0,stages:new Map()});
    const g=groups.get(key);g.cards++;g.hours+=r.__hours||0;if(r.__parsed.code)g.codes.add(r.__parsed.code);if(isFinished(r))g.finished++;else g.active++;
    const stage=mergedStageName(r);g.stages.set(stage,(g.stages.get(stage)||0)+1);
  });
  return [...groups.values()].map(g=>({...g,disciplines:g.codes.size,completion:g.cards?g.finished/g.cards*100:0,stageDetail:[...g.stages.entries()].sort((a,b)=>b[1]-a[1])})).sort((a,b)=>{const na=parseInt(a.item.match(/\d+/)?.[0]||999,10),nb=parseInt(b.item.match(/\d+/)?.[0]||999,10);return na-nb||a.order-b.order;});
}
function macroChartLabel(r){return r.type==='Banco de questões'?`BDQ ${r.item.replace(/^U/i,'')}`:r.item;}
function stageChips(entries){return entries.map(([name,count])=>`<span class="stage-chip ${name==='Finalizados'?'done':''}"><b>${escapeHtml(name)}</b> ${num(count)}</span>`).join('');}


function pipelineRows(){
  const groups=new Map();
  state.filtered.forEach(r=>{
    const macro=macroProductionGroup(r); if(!macro)return;
    const key=`${macro.type}|||${macro.item}`;
    if(!groups.has(key))groups.set(key,{...macro,total:0,finished:0,pending:0,production:0,stages:new Map()});
    const g=groups.get(key); g.total++;
    if(isFinished(r)){g.finished++;return;}
    g.pending++;
    const cur=currentStageInfo(r); if(cur.mode==='Produção')g.production++;
    const stage=clean(cur.list)||'Sem etapa'; g.stages.set(stage,(g.stages.get(stage)||0)+1);
  });
  return [...groups.values()].map(g=>({...g,pct:g.total?g.finished/g.total*100:0,stageDetail:[...g.stages.entries()].sort((a,b)=>b[1]-a[1])})).sort((a,b)=>a.order-b.order||parseInt(a.item.match(/\d+/)?.[0]||999)-parseInt(b.item.match(/\d+/)?.[0]||999));
}
function renderPipeline(){
  const rows=pipelineRows(),total=rows.reduce((s,r)=>s+r.total,0),finished=rows.reduce((s,r)=>s+r.finished,0),pending=rows.reduce((s,r)=>s+r.pending,0),production=rows.reduce((s,r)=>s+r.production,0),complete=rows.filter(r=>r.pending===0).length;
  el('pipeTotal').textContent=num(total);el('pipeFinished').textContent=num(finished);el('pipePending').textContent=num(pending);el('pipeProduction').textContent=num(production);el('pipeComplete').textContent=num(complete);
  el('pipeFinishedHint').textContent=total?`${Math.round(finished/total*100)}% concluído`:'0% concluído';el('pipeCompleteHint').textContent=`${num(complete)} de ${num(rows.length)} frentes`;
  const grid=el('pipelineGrid'); if(!grid)return;
  grid.innerHTML=rows.length?rows.map(r=>{
    const cls=r.type==='Banco de questões'?'bdq':r.type==='Vídeo'?'video':'unit';
    const label=r.type==='Banco de questões'?`BDQ ${r.item}`:r.item;
    const stages=r.stageDetail.length?r.stageDetail.map(([n,c])=>`<span class="pipe-stage"><b>${escapeHtml(n)}</b><em>${num(c)}</em></span>`).join(''):'<span class="pipe-all-done">✓ Todas as tarefas concluídas</span>';
    return `<article class="pipeline-card ${r.pending===0?'complete':''}"><div class="pipe-card-head"><div><span class="macro-type ${cls}">${escapeHtml(r.type)}</span><h3>${escapeHtml(label)}</h3></div><strong>${Math.round(r.pct)}%</strong></div><div class="pipe-progress"><i style="width:${Math.min(100,r.pct)}%"></i></div><div class="pipe-counts"><span><b>${num(r.finished)}</b> finalizadas</span><span><b>${num(r.pending)}</b> pendentes</span><span class="working"><b>${num(r.production)}</b> em produção</span></div><div class="pipe-stage-title">${r.pending?'Onde estão as pendências':'Situação'}</div><div class="pipe-stages">${stages}</div><button class="text-btn pipe-open" data-type="${escapeHtml(r.type)}" data-item="${escapeHtml(r.item)}">Ver cards</button></article>`;
  }).join(''):'<div class="empty">Nenhuma Unidade, Vídeo ou BDQ identificada no recorte atual.</div>';
  grid.querySelectorAll('.pipe-open').forEach(btn=>btn.addEventListener('click',()=>openMacroCards(btn.dataset.type,btn.dataset.item,'')));
}

function openMacroCards(type,item,code=''){
  el('filterCode').value=code&&[...el('filterCode').options].some(o=>o.value===code)?code:'';
  el('filterProduction').value='';
  const unitOpt=[...el('filterUnit').options].find(o=>o.value===item);if(unitOpt)el('filterUnit').value=item;
  if(type==='Banco de questões'){const p=[...el('filterProduction').options].find(o=>o.value==='Banco de questões');if(p)el('filterProduction').value='Banco de questões';}
  applyFilters();
  if(type==='Unidade'){state.filtered=state.filtered.filter(r=>macroProductionGroup(r)?.type==='Unidade');updateAll();}
  if(type==='Vídeo'){state.filtered=state.filtered.filter(r=>macroProductionGroup(r)?.type==='Vídeo');updateAll();}
  switchView('cards');
}

function initProductivityPeriod(){
  const dates=state.data.flatMap(r=>r.__events.flatMap(e=>[e.start,e.end]).filter(Boolean));if(!dates.length)return;
  const max=new Date(Math.max(...dates.map(d=>d.getTime()))),min=new Date(max);min.setDate(min.getDate()-13);
  if(!el('productivityStart').value)el('productivityStart').value=dayKey(min);
  if(!el('productivityEnd').value)el('productivityEnd').value=dayKey(max);
}

function populateProductivityPeople(){
  const container=el('productivityPeople');if(!container)return;
  const current=new Set([...container.querySelectorAll('input:checked')].map(x=>x.value));
  const events=personEvents(state.filtered).filter(e=>e.person),counts=countBy(events,e=>e.person),names=counts.map(x=>x[0]);
  if(!state.peopleInitialized){counts.slice(0,5).forEach(([n])=>current.add(n));state.peopleInitialized=true;}
  container.innerHTML=names.map(n=>`<label class="person-check"><input type="checkbox" value="${escapeHtml(n)}" ${current.has(n)?'checked':''}><span>${escapeHtml(n)}</span></label>`).join('')||'<span class="empty-mini">Sem responsáveis no recorte.</span>';
  container.querySelectorAll('input').forEach(i=>i.addEventListener('change',renderProductivity));
}

function productivityType(event){
  const macro=macroProductionGroup(event.row);
  if(macro) return macro.type;
  const prod=clean(event.row?.__parsed?.production);
  return prod || 'Outros';
}

function productivityDeliveryLabel(event){
  const macro=macroProductionGroup(event.row);
  if(macro){
    if(macro.type==='Banco de questões') return `BDQ ${macro.item}`;
    return macro.item;
  }
  const prod=clean(event.row?.__parsed?.production);
  return prod || 'Outros';
}

function renderProductivity(){
  populateProductivityPeople();
  setTimeout(()=>{if(!el('availPanel').hidden)renderAvail();},0);
  const selected=[...el('productivityPeople').querySelectorAll('input:checked')].map(x=>x.value);
  const start=el('productivityStart').value?new Date(el('productivityStart').value+'T00:00:00'):null;
  const end=el('productivityEnd').value?new Date(el('productivityEnd').value+'T23:59:59.999'):null;
  const events=personEvents(state.filtered).filter(e=>e.person&&(!selected.length||selected.includes(e.person)));
  const completed=events.filter(e=>e.end&&(!start||e.end>=start)&&(!end||e.end<=end));
  const active=events.filter(e=>e.start&&!e.end&&(!selected.length||selected.includes(e.person)));
  const days=unique(completed.map(e=>dayKey(e.end)));
  const hours=completed.filter(e=>Number.isFinite(e.hours)).reduce((sum,e)=>sum+e.hours,0);
  state.prodCompleted=completed;
  el('prodCompleted').textContent=num(completed.length);
  el('prodPerDay').textContent=days.length?(completed.length/days.length).toFixed(1).replace('.',','):'0';
  el('prodHours').textContent=fmtHours(hours);
  el('prodPeopleCount').textContent=num(selected.length||unique(events.map(e=>e.person)).length);

  const people=selected.length?selected:countBy(completed,e=>e.person).slice(0,5).map(x=>x[0]);
  const allDays=[];
  if(start&&end){
    for(let d=new Date(start);d<=end;d.setDate(d.getDate()+1)) allDays.push(dayKey(d));
  }else{
    allDays.push(...unique(completed.map(e=>dayKey(e.end))));
  }
  const colors=palette(people.length);
  createChart('chartProductivityDaily',{
    type:'line',
    data:{
      labels:allDays.map(k=>fmtShortDate(new Date(k+'T12:00:00'))),
      datasets:people.map((p,i)=>({
        label:p,
        data:allDays.map(k=>completed.filter(e=>e.person===p&&dayKey(e.end)===k).length),
        borderColor:colors[i],backgroundColor:colors[i],tension:.2,pointRadius:4,pointHoverRadius:5,borderWidth:3
      }))
    },
    options:{
      ...chartDefaults,
      layout:{padding:{top:34,right:38,bottom:4,left:4}},
      plugins:{
        legend:{display:true,position:'bottom',labels:{boxWidth:9,usePointStyle:true,font:{size:11,weight:'600'}}},
        tooltip:{mode:'index',intersect:false},
        datalabels:{
          display:ctx=>Number(ctx.dataset.data[ctx.dataIndex])>0,
          color:'#343842',backgroundColor:'rgba(255,255,255,.94)',borderColor:'#d9dbe1',borderWidth:1,borderRadius:5,
          anchor:'end',align:'top',offset:6,clamp:true,clip:false,padding:{top:3,bottom:3,left:5,right:5},
          font:{size:12,weight:'800'},
          formatter:v=>num(Number(v)||0)
        }
      },
      scales:{
        x:{grid:{display:false},ticks:{color:'#777b86',font:{size:11}}},
        y:{beginAtZero:true,grid:{color:'#eeeeF1'},ticks:{color:'#777b86',font:{size:11},precision:0}}
      }
    }
  });

  const deliveryCounts=countBy(completed,productivityDeliveryLabel);
  createChart('chartProductivityStages',{
    type:'bar',
    data:{labels:deliveryCounts.map(x=>x[0]),datasets:[{data:deliveryCounts.map(x=>x[1]),backgroundColor:ACCENT,borderRadius:5}]},
    options:{...chartDefaults,indexAxis:'y',layout:{padding:{top:12,right:54}},plugins:{...chartDefaults.plugins,datalabels:{...chartDefaults.plugins.datalabels,font:{size:12,weight:'800'},offset:5}},scales:{x:{beginAtZero:true,grid:{color:'#eeeeF1'},ticks:{precision:0,font:{size:10}}},y:{grid:{display:false},ticks:{font:{size:11,weight:'600'}}}}}
  });

  const typeCounts=countBy(completed,productivityType);
  createChart('chartProductivityTypes',{
    type:'bar',
    data:{labels:typeCounts.map(x=>x[0]),datasets:[{data:typeCounts.map(x=>x[1]),backgroundColor:'#5c6bc0',borderRadius:5}]},
    options:{...chartDefaults,indexAxis:'y',layout:{padding:{top:12,right:44}},scales:{x:{beginAtZero:true,grid:{color:'#eeeeF1'},ticks:{precision:0,font:{size:10}}},y:{grid:{display:false},ticks:{font:{size:10}}}}}
  });

  const rows=people.map(p=>{
    const pe=completed.filter(e=>e.person===p),d=new Set(pe.map(e=>dayKey(e.end))).size,h=pe.filter(e=>Number.isFinite(e.hours)).reduce((sum,e)=>sum+e.hours,0),now=active.filter(e=>e.person===p).length;
    return {p,count:pe.length,days:d,avg:d?pe.length/d:0,h,now};
  }).sort((a,b)=>b.count-a.count);
  el('productivityTableBody').innerHTML=rows.length?rows.map(r=>`<tr><td><strong>${escapeHtml(r.p)}</strong></td><td>${num(r.count)}</td><td>${num(r.days)}</td><td>${r.avg.toFixed(1).replace('.',',')}</td><td>${fmtHours(r.h)}</td><td>${num(r.now)}</td></tr>`).join(''):'<tr><td class="empty" colspan="6">Selecione pessoas ou um período com entregas.</td></tr>';

  const detail=[...completed].sort((a,b)=>(b.end?.getTime()||0)-(a.end?.getTime()||0));
  el('productivityDetailCount').textContent=`${num(detail.length)} conclusões no período`;
  el('productivityDetailBody').innerHTML=detail.length?detail.slice(0,500).map(e=>{
    const macro=macroProductionGroup(e.row);
    const item=macro?.item||clean(e.row?.__parsed?.unit)||'—';
    const card=clean(e.row?.['Card Name'])||'—';
    return `<tr><td>${fmtDate(e.end)}</td><td><strong>${escapeHtml(e.person)}</strong></td><td><span class="completion-stage">${escapeHtml(e.label)}</span></td><td>${escapeHtml(productivityType(e))}</td><td>${lvlBadge(e.row)}</td><td>${escapeHtml(item)}</td><td>${escapeHtml(e.row?.__parsed?.code||'—')}</td><td><span class="detail-card-name" title="${escapeHtml(card)}">${cardLink(e.row)}</span></td><td>${e.hours==null?'—':fmtHours(e.hours)}</td></tr>`;
  }).join(''):'<tr><td class="empty" colspan="9">Nenhuma conclusão encontrada no período selecionado.</td></tr>';
}

function statusClass(s){return s==='Finalizado'?'finished':s==='Arquivado'?'archived':'active';}
function renderTable(){
  const pageSize=+el('pageSize').value||25;state.pageSize=pageSize;const total=state.filtered.length,pages=Math.max(1,Math.ceil(total/pageSize));if(state.page>pages)state.page=pages;const start=(state.page-1)*pageSize,rows=state.filtered.slice(start,start+pageSize);el('tableCount').textContent=`${num(total)} registros encontrados`;
  el('cardsTableBody').innerHTML=rows.length?rows.map(r=>`<tr><td><span class="status-pill ${statusClass(r.__rawStatus)}">${escapeHtml(r.__rawStatus)}</span></td><td><div class="card-name" data-index="${state.data.indexOf(r)}">${escapeHtml(r['Card Name'])}</div></td><td>${escapeHtml(r.__parsed.code||'—')} ${lvlBadge(r)}</td><td>${escapeHtml(r['List Name']||'—')}</td><td><div class="tags">${r.__people.slice(0,3).map(p=>`<span class="tag">${escapeHtml(p)}</span>`).join('')}${r.__people.length>3?`<span class="tag">+${r.__people.length-3}</span>`:''}</div></td><td><div class="tags">${r.__labels.slice(0,2).map(t=>`<span class="tag">${escapeHtml(t.replace(/\s*\([^)]*\)\s*$/,''))}</span>`).join('')}</div></td><td>${fmtDate(r.__activityDate)}</td><td>${clean(r['Card URL'])?`<a class="trello-link" target="_blank" rel="noopener" href="${escapeHtml(r['Card URL'])}">Abrir ↗</a>`:'—'}</td></tr>`).join(''):'<tr><td class="empty" colspan="8">Nenhum card encontrado com esses filtros.</td></tr>';
  el('pageInfo').textContent=`Página ${state.page} de ${pages}`;el('prevPage').disabled=state.page<=1;el('nextPage').disabled=state.page>=pages;document.querySelectorAll('.card-name[data-index]').forEach(n=>n.addEventListener('click',()=>openCard(state.data[+n.dataset.index])));
}

function openCard(r){
  el('modalStatus').textContent=`${r.__rawStatus} · ${r['List Name']||'Sem etapa'}`;el('modalTitle').textContent=r['Card Name']||'Card';
  const c=currentStageInfo(r);const meta=[['Código',r.__parsed.code||'—'],['Produto',r.__parsed.product||'—'],['Unidade/Vídeo',r.__parsed.unit||'—'],['Produção',r.__parsed.production||'—'],['Área',r.__area],['Etapa operacional',`${c.list} · ${c.mode}`],['Última modificação',fmtDate(r.__activityDate)],['Minutos registrados',fmtHours(r.__hours)],['Responsáveis',r.__people.join(', ')||'—']];
  el('modalMeta').innerHTML=meta.map(([k,v])=>`<div class="meta-item"><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`).join('');
  el('modalLabels').innerHTML=r.__labels.length?r.__labels.map(x=>`<span class="tag">${escapeHtml(x)}</span>`).join(''):'<span class="tag">Sem etiquetas</span>';
  el('modalTimeline').innerHTML=r.__events.length?r.__events.sort((a,b)=>(a.start?.getTime()||0)-(b.start?.getTime()||0)).map(e=>`<div class="timeline-step"><strong>${escapeHtml(e.label)}</strong><b>${e.hours==null?'—':fmtHours(e.hours)}</b><span>${e.start?fmtDate(e.start):'Sem início'} → ${e.end?fmtDate(e.end):'Em andamento'}</span><span>${escapeHtml(e.person||'Sem responsável')}</span></div>`).join(''):'<div class="empty">Sem histórico de etapas.</div>';
  el('modalDescription').textContent=clean(r['Card Description'])||'Sem descrição informada.';el('modalTrello').href=clean(r['Card URL'])||'#';el('modalTrello').style.display=clean(r['Card URL'])?'inline-flex':'none';el('cardModal').showModal();
}


function productivityExportSnapshot(){
  const selected=[...el('productivityPeople').querySelectorAll('input:checked')].map(x=>x.value);
  const start=el('productivityStart').value?new Date(el('productivityStart').value+'T00:00:00'):null;
  const end=el('productivityEnd').value?new Date(el('productivityEnd').value+'T23:59:59.999'):null;
  const events=personEvents(state.filtered).filter(e=>e.person&&(!selected.length||selected.includes(e.person)));
  const completed=events.filter(e=>e.end&&(!start||e.end>=start)&&(!end||e.end<=end));
  const active=events.filter(e=>e.start&&!e.end);
  const people=selected.length?selected:unique(completed.map(e=>e.person));
  const days=unique(completed.map(e=>dayKey(e.end)));
  const hours=completed.filter(e=>Number.isFinite(e.hours)).reduce((sum,e)=>sum+e.hours,0);
  const delivery=countBy(completed,productivityDeliveryLabel);
  const types=countBy(completed,productivityType);
  const daily=countBy(completed,e=>dayKey(e.end)).sort((a,b)=>a[0].localeCompare(b[0]));
  const peak=daily.reduce((best,x)=>!best||x[1]>best[1]?x:best,null);
  return {selected,people,start,end,completed,active,days,hours,delivery,types,daily,peak};
}
function exportProductivityData(){
  const x=productivityExportSnapshot();
  if(!x.completed.length)return showToast('Nenhuma conclusão no período para exportar');
  const rows=x.completed.sort((a,b)=>(a.end?.getTime()||0)-(b.end?.getTime()||0)).map(e=>{
    const macro=macroProductionGroup(e.row),item=macro?.item||clean(e.row?.__parsed?.unit)||'';
    return {'Data':fmtDate(e.end),'Pessoa':e.person,'Etapa concluída':e.label,'Tipo':productivityType(e),'Nível':e.row?.__parsed?.level||'','Unidade/Vídeo/BDQ':productivityDeliveryLabel(e),'Item':item,'Código':e.row?.__parsed?.code||'','Card':clean(e.row?.['Card Name']),'Minutos':e.hours==null?'':Math.round(e.hours*60)};
  });
  downloadCsv(rows,`produtividade_${(x.people.join('_')||'equipe').replace(/[^a-z0-9_-]+/gi,'_')}_${el('productivityStart').value||'inicio'}_${el('productivityEnd').value||'fim'}.csv`);
}
function rr(ctx,x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}}
function canvasText(ctx,text,x,y,size=24,weight='400',color='#17191f',align='left'){ctx.fillStyle=color;ctx.font=`${weight} ${size}px Inter, Arial, sans-serif`;ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.fillText(String(text),x,y)}
function drawWrapped(ctx,text,x,y,maxWidth,lineHeight,maxLines=2){const words=String(text).split(/\s+/);let line='',lines=[];for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word}else line=test}if(line)lines.push(line);lines=lines.slice(0,maxLines);lines.forEach((l,i)=>ctx.fillText(l,x,y+i*lineHeight));return lines.length;}
function exportProductivitySlide(){
  const x=productivityExportSnapshot();
  if(!x.completed.length)return showToast('Nenhuma conclusão no período para gerar o slide');
  const c=document.createElement('canvas');c.width=1920;c.height=1080;const ctx=c.getContext('2d');
  ctx.fillStyle='#f5f6f8';ctx.fillRect(0,0,c.width,c.height);
  ctx.fillStyle='#292a2f';ctx.fillRect(0,0,1920,132);ctx.fillStyle=ACCENT;ctx.fillRect(0,0,16,132);
  const who=x.people.length===1?x.people[0]:x.people.length<=3?x.people.join(' · '):`${x.people.length} pessoas selecionadas`;
  canvasText(ctx,'PRODUTIVIDADE',58,48,22,'800','#f0b1c9');canvasText(ctx,who,58,101,46,'800','#ffffff');
  const period=`${x.start?fmtDate(x.start):'Início'} a ${x.end?fmtDate(x.end):'Fim'}`;canvasText(ctx,period,1850,82,27,'800','#ffffff','right');
  const activeDays=x.days.length,avg=activeDays?x.completed.length/activeDays:0;
  const kpis=[['CONCLUSÕES',num(x.completed.length)],['MÉDIA / DIA',avg.toFixed(1).replace('.',',')],['DIAS ATIVOS',num(activeDays)],['MINUTOS',fmtHours(x.hours)],['EM PRODUÇÃO',num(x.active.length)]];
  const gap=20,kw=(1804-gap*4)/5;kpis.forEach((k,i)=>{const xx=58+i*(kw+gap);rr(ctx,xx,158,kw,132,18,'#ffffff','#d8dbe2');canvasText(ctx,k[0],xx+22,198,18,'800','#6d7280');canvasText(ctx,k[1],xx+22,258,43,'800','#17191f')});
  rr(ctx,58,314,1160,432,18,'#ffffff','#d8dbe2');canvasText(ctx,'Produção diária',88,360,30,'800');canvasText(ctx,'Conclusões no período selecionado',88,392,19,'600','#6d7280');
  const dailyCanvas=el('chartProductivityDaily');if(dailyCanvas)ctx.drawImage(dailyCanvas,84,410,1104,310);
  rr(ctx,1240,314,622,432,18,'#ffffff','#d8dbe2');canvasText(ctx,'Entregas concluídas',1272,360,30,'800');
  const top=x.delivery.slice(0,6),max=Math.max(1,...top.map(v=>v[1]));top.forEach(([name,val],i)=>{const yy=418+i*52;ctx.font='800 21px Inter, Arial, sans-serif';ctx.fillStyle='#30343d';let label=String(name);while(ctx.measureText(label).width>245&&label.length>5)label=label.slice(0,-1);if(label!==String(name))label=label.slice(0,-1)+'…';canvasText(ctx,label,1272,yy,21,'800','#30343d');ctx.fillStyle='#e8eaf0';ctx.fillRect(1535,yy-19,230,18);ctx.fillStyle=ACCENT;ctx.fillRect(1535,yy-19,230*(val/max),18);canvasText(ctx,num(val),1830,yy,23,'800','#17191f','right')});
  rr(ctx,58,770,1804,238,18,'#ffffff','#d8dbe2');canvasText(ctx,'Destaques do período',88,816,29,'800');
  const topType=x.types[0],topDelivery=x.delivery[0],peak=x.peak;
  const highlights=[
    `${num(x.completed.length)} conclusões em ${num(activeDays)} dia${activeDays===1?'':'s'} com entrega.`,
    topDelivery?`${topDelivery[0]}: ${num(topDelivery[1])} conclusões.`:'',
    topType?`${topType[0]}: ${num(topType[1])} conclusões no período.`:'',
    peak?`Pico em ${fmtShortDate(new Date(peak[0]+'T12:00:00'))}: ${num(peak[1])} conclusões.`:''
  ].filter(Boolean);
  highlights.forEach((t,i)=>{const col=i%2,row=Math.floor(i/2),xx=88+col*870,yy=866+row*66;ctx.fillStyle=ACCENT;ctx.beginPath();ctx.arc(xx,yy-8,7,0,Math.PI*2);ctx.fill();ctx.font='700 24px Inter, Arial, sans-serif';ctx.fillStyle='#30343d';drawWrapped(ctx,t,xx+24,yy,790,30,2)});
  canvasText(ctx,`Base: ${el('sidebarFileName').textContent||'dados.csv'} · ${el('lastUpdate').textContent||''}`,58,1052,16,'600','#6d7280');canvasText(ctx,'Ensino Digital · Painel de produção',1862,1052,16,'700','#6d7280','right');
  c.toBlob(blob=>{if(!blob)return showToast('Não foi possível gerar a imagem');const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`produtividade_${(who||'equipe').replace(/[^a-z0-9_-]+/gi,'_')}_${el('productivityStart').value||'inicio'}_${el('productivityEnd').value||'fim'}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);showToast('Slide 16:9 exportado em PNG com leitura ampliada');},'image/png');
}
function resetFilters(){['filterSearch','filterStatus','filterArea','filterStage','filterResponsible','filterLabel','filterLevel','filterBoard','filterProduct','filterUnit','filterProduction','filterCode','filterStart','filterEnd'].forEach(id=>el(id).value='');applyFilters();}
function downloadCsv(rows,name){const csv=Papa.unparse(rows),blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();URL.revokeObjectURL(a.href);}
function exportFiltered(){if(!state.filtered.length)return showToast('Nenhum registro para exportar');const rows=state.filtered.map(r=>{const o={};Object.keys(state.raw[0]||{}).forEach(k=>o[k]=r[k]);return o;});downloadCsv(rows,'cards_filtrados.csv');}
function showToast(msg){const t=el('toast');t.textContent=msg;t.classList.add('show');clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove('show'),2500);}


// ==============================
// OPERAÇÕES / MICROSOFT PLANNER
// ==============================
const OPS_TASK_URL='https://planner.cloud.microsoft/webui/plan/{plan}/view/board/task/{task}'; // ajuste aqui se o padrão de link do seu tenant for outro
const opsState={planId:'',data:[],filteredBase:[],fileName:'',exportDate:null,page:1,pageSize:25};
const opsClean=v=>(v==null?'':String(v)).trim();
const opsNorm=v=>opsClean(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
const opsTruthy=v=>['true','1','sim','yes'].includes(opsClean(v).toLowerCase());
function opsParseDate(v){if(!v)return null;if(v instanceof Date&&!Number.isNaN(v.getTime()))return v;const x=String(v).trim();let m=x.match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/);if(m)return new Date(+m[1],+m[2]-1,+m[3],+(m[4]||12),+(m[5]||0),+(m[6]||0));const d=new Date(v);return Number.isNaN(d.getTime())?null:d;}
function opsDateInput(d){if(!d)return'';return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function opsFmtDate(v){const d=opsParseDate(v);return d?d.toLocaleDateString('pt-BR'):'—';}
function opsPeople(v){return opsClean(v).split(';').map(x=>x.trim()).filter(Boolean);}
function opsExtractDemand(v){const x=opsClean(v);if(!x)return'Sem classificação';const i=x.indexOf('|');if(i<0)return'Sem classificação';const d=x.slice(i+1).trim();return d||'Sem classificação';}
function opsIsDone(r){return /CONCLUIDA|CONCLUIDO/.test(opsNorm(r.Status));}
function opsIsLate(r){return opsTruthy(r.Atrasados)&&!opsIsDone(r);}
function opsDoneDate(r){return opsParseDate(r['Concluído em']||r['Data de conclusão']);}
function opsCreatedDate(r){return opsParseDate(r['Criado em']);}
function opsTaskUrl(id){id=opsClean(id);return id&&opsState.planId?OPS_TASK_URL.replace('{plan}',encodeURIComponent(opsState.planId)).replace('{task}',encodeURIComponent(id)):'';}
function opsLink(r){return r.__url?`<a class="open-link" href="${escapeHtml(r.__url)}" target="_blank" rel="noopener">Abrir ↗</a>`:'—';}
function opsEnrich(r){return {...r,__url:opsTaskUrl(r['Identificação da tarefa']),__done:opsIsDone(r),__late:opsIsLate(r),__created:opsCreatedDate(r),__doneDate:opsDoneDate(r),__people:opsPeople(r['Atribuído a']),__completedBy:opsPeople(r['Concluída por']),__demand:opsExtractDemand(r['Nome da tarefa'])};}
function opsSetOptions(id,values,placeholder){const sel=el(id);if(!sel)return;const cur=sel.value;sel.innerHTML=`<option value="">${placeholder}</option>`+unique(values).map(v=>`<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join('');if([...sel.options].some(o=>o.value===cur))sel.value=cur;}
function opsPopulateFilters(){opsSetOptions('opsCategory',opsState.data.map(r=>r.Categoria),'Todas');opsSetOptions('opsDemand',opsState.data.map(r=>r.__demand),'Todas');opsSetOptions('opsStatus',opsState.data.map(r=>r.Status),'Todos');opsSetOptions('opsResponsible',opsState.data.flatMap(r=>[...r.__people,...r.__completedBy]),'Todos');opsSetOptions('opsPriority',opsState.data.map(r=>r.Prioridade),'Todas');}
function opsSetDefaultPeriod(){el('opsStart').value='';el('opsEnd').value='';}
function opsFilters(){return{search:opsNorm(el('opsSearch').value),category:el('opsCategory').value,demand:el('opsDemand').value,status:el('opsStatus').value,responsible:el('opsResponsible').value,priority:el('opsPriority').value,start:opsParseDate(el('opsStart').value),end:opsParseDate(el('opsEnd').value)};}
function opsMatchBase(r,f){if(f.search){const hay=opsNorm([r['Nome da tarefa'],r.Categoria,r['Atribuído a'],r.Notas,r.Rótulos].join(' '));if(!hay.includes(f.search))return false;}if(f.category&&r.Categoria!==f.category)return false;if(f.demand&&r.__demand!==f.demand)return false;if(f.status&&r.Status!==f.status)return false;if(f.priority&&r.Prioridade!==f.priority)return false;if(f.responsible&&![...r.__people,...r.__completedBy].some(p=>opsNorm(p)===opsNorm(f.responsible)))return false;return true;}
function opsInPeriod(d,f){if(!d)return false;const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());if(f.start){const a=new Date(f.start.getFullYear(),f.start.getMonth(),f.start.getDate());if(x<a)return false;}if(f.end){const b=new Date(f.end.getFullYear(),f.end.getMonth(),f.end.getDate());if(x>b)return false;}return true;}
function opsRowInSelectedPeriod(r,f){if(!f.start&&!f.end)return true;return opsInPeriod(r.__created,f)||opsInPeriod(r.__doneDate,f);}
function opsPeriodLabel(f){if(!f.start&&!f.end)return'Todas as datas';if(f.start&&!f.end)return`Desde ${opsFmtDate(f.start)}`;if(!f.start&&f.end)return`Até ${opsFmtDate(f.end)}`;return`${opsFmtDate(f.start)} a ${opsFmtDate(f.end)}`;}
function opsApplyFilters(){if(!opsState.data.length)return;const f=opsFilters();opsState.filteredBase=opsState.data.filter(r=>opsMatchBase(r,f));opsState.page=1;opsRenderAll();}
function opsRenderAll(){opsRenderSummary();opsRenderOverviewCharts();opsRenderDemandAnalysis();opsRenderOpenTable();opsRenderProductivity();opsRenderProdExtra();opsRenderTasksTable();}
function opsCountBy(arr,getter){const m=new Map();arr.forEach(x=>{const k=getter(x)||'Sem informação';m.set(k,(m.get(k)||0)+1)});return [...m.entries()].sort((a,b)=>b[1]-a[1]);}
function opsRenderSummary(){const f=opsFilters(),base=opsState.filteredBase;const open=base.filter(r=>!r.__done),created=base.filter(r=>opsInPeriod(r.__created,f)),done=base.filter(r=>r.__done&&opsInPeriod(r.__doneDate,f));const unassigned=open.filter(r=>!r.__people.length),late=open.filter(r=>r.__late);el('opsKpiOpen').textContent=num(open.length);el('opsKpiUnassigned').textContent=num(unassigned.length);el('opsKpiLate').textContent=num(late.length);el('opsKpiCreated').textContent=num(created.length);el('opsKpiDone').textContent=num(done.length);const bal=created.length-done.length;el('opsKpiBalance').textContent=`${bal>0?'+':''}${num(bal)}`;el('opsKpiBalance').style.color=bal>0?'var(--danger)':bal<0?'var(--success)':'';el('opsKpiCreatedHint').textContent=opsPeriodLabel(f);el('opsKpiDoneHint').textContent=opsPeriodLabel(f);el('opsFilterSummary').textContent=`${num(base.length)} tarefas no recorte · ${opsPeriodLabel(f)}`;el('opsFlowSubtitle').textContent=`Movimentação diária · ${opsPeriodLabel(f)}`;}
function opsRenderOverviewCharts(){const f=opsFilters(),base=opsState.filteredBase,open=base.filter(r=>!r.__done);const buckets=opsCountBy(open,r=>r.Categoria);createChart('opsChartBuckets',{type:'bar',data:{labels:buckets.map(x=>x[0]),datasets:[{data:buckets.map(x=>x[1]),backgroundColor:ACCENT,borderRadius:5}]},options:{...chartDefaults,indexAxis:'y',scales:{x:{beginAtZero:true,grid:{color:'#eee'},ticks:{precision:0}},y:{grid:{display:false}}}}});const people=opsCountBy(open.flatMap(r=>r.__people.length?r.__people.map(p=>({p})):[]),x=>x.p);createChart('opsChartWorkload',{type:'bar',data:{labels:people.map(x=>x[0]),datasets:[{data:people.map(x=>x[1]),backgroundColor:'#5c6bc0',borderRadius:5}]},options:{...chartDefaults,indexAxis:'y',scales:{x:{beginAtZero:true},y:{grid:{display:false}}}}});let start=f.start,end=f.end;if(!start||!end){const allDates=base.flatMap(r=>[r.__created,r.__doneDate]).filter(Boolean).sort((a,b)=>a-b);if(!start)start=allDates[0]||opsState.exportDate||new Date();if(!end)end=allDates[allDates.length-1]||opsState.exportDate||new Date();}const days=[];for(let d=new Date(start.getFullYear(),start.getMonth(),start.getDate());d<=end;d.setDate(d.getDate()+1))days.push(dayKey(d));const createdMap=new Map(days.map(k=>[k,0])),doneMap=new Map(days.map(k=>[k,0]));base.forEach(r=>{if(r.__created&&opsInPeriod(r.__created,{start,end}))createdMap.set(dayKey(r.__created),(createdMap.get(dayKey(r.__created))||0)+1);if(r.__doneDate&&opsInPeriod(r.__doneDate,{start,end}))doneMap.set(dayKey(r.__doneDate),(doneMap.get(dayKey(r.__doneDate))||0)+1);});createChart('opsChartFlow',{type:'line',data:{labels:days.map(k=>fmtShortDate(new Date(k+'T12:00:00'))),datasets:[{label:'Entradas',data:days.map(k=>createdMap.get(k)||0),borderColor:ACCENT,backgroundColor:'rgba(213,24,98,.08)',tension:.25,pointRadius:2},{label:'Finalizadas',data:days.map(k=>doneMap.get(k)||0),borderColor:'#2f9e67',backgroundColor:'rgba(47,158,103,.08)',tension:.25,pointRadius:2}]},options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend:{display:true,position:'bottom'}}}});}
function opsRenderDemandAnalysis(){
  const f=opsFilters(),base=opsState.filteredBase.filter(r=>opsRowInSelectedPeriod(r,f));
  const totals=opsCountBy(base,r=>r.__demand);
  const opens=opsCountBy(base.filter(r=>!r.__done),r=>r.__demand);
  const topTotals=totals.slice(0,20),topOpen=opens.slice(0,15);
  createChart('opsChartDemandTypes',{type:'bar',data:{labels:topTotals.map(x=>x[0]),datasets:[{data:topTotals.map(x=>x[1]),backgroundColor:ACCENT,borderRadius:5}]},options:{...chartDefaults,indexAxis:'y',scales:{x:{beginAtZero:true,ticks:{precision:0}},y:{grid:{display:false}}}}});
  createChart('opsChartDemandOpen',{type:'bar',data:{labels:topOpen.map(x=>x[0]),datasets:[{data:topOpen.map(x=>x[1]),backgroundColor:'#f59f45',borderRadius:5}]},options:{...chartDefaults,indexAxis:'y',scales:{x:{beginAtZero:true,ticks:{precision:0}},y:{grid:{display:false}}}}});
  const map=new Map();
  base.forEach(r=>{const k=r.__demand||'Sem classificação';if(!map.has(k))map.set(k,{name:k,total:0,open:0,done:0,people:new Map()});const z=map.get(k);z.total++;if(r.__done)z.done++;else z.open++;const ppl=r.__done?(opsPeople(r['Concluída por']).length?opsPeople(r['Concluída por']):r.__people):(r.__people.length?r.__people:['Sem responsável']);(ppl.length?ppl:['Sem responsável']).forEach(p=>z.people.set(p,(z.people.get(p)||0)+1));});
  const rows=[...map.values()].filter(r=>r.name!=='Sem classificação' && /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(r.name)).sort((a,b)=>b.total-a.total);
  el('opsDemandPeopleBody').innerHTML=rows.length?rows.slice(0,100).map(r=>{const ppl=[...r.people.entries()].sort((a,b)=>b[1]-a[1]).slice(0,4).map(([p,n])=>`${escapeHtml(p)} <strong>${num(n)}</strong>`).join(' · ');return `<tr><td><strong>${escapeHtml(r.name)}</strong></td><td>${num(r.total)}</td><td>${num(r.open)}</td><td>${num(r.done)}</td><td>${ppl||'—'}</td></tr>`;}).join(''):'<tr><td colspan="5" class="empty">Nenhuma demanda com nome identificada neste recorte.</td></tr>';
}
function opsStatusBadge(r){if(r.__done)return'<span class="ops-badge done">Concluída</span>';if(r.__late)return'<span class="ops-badge late">Atrasada</span>';return'<span class="ops-badge open">Aberta</span>';}
function opsRenderOpenTable(){const rows=opsState.filteredBase.filter(r=>!r.__done).sort((a,b)=>(b.__late-a.__late)||((b.__created?.getTime()||0)-(a.__created?.getTime()||0)));el('opsOpenCount').textContent=`${num(rows.length)} demandas abertas`;el('opsOpenTableBody').innerHTML=rows.length?rows.slice(0,100).map(r=>`<tr><td>${opsStatusBadge(r)}</td><td><strong>${escapeHtml(r['Nome da tarefa'])}</strong></td><td><strong>${escapeHtml(r.__demand)}</strong></td><td>${escapeHtml(r.Categoria||'—')}</td><td>${escapeHtml(r['Atribuído a']||'Sem responsável')}</td><td>${escapeHtml(r.Prioridade||'—')}</td><td>${opsFmtDate(r.__created)}</td><td>${r.__late?'<span class="ops-badge late">Sim</span>':'<span class="ops-badge ok">Não</span>'}</td><td>${opsLink(r)}</td></tr>`).join(''):'<tr><td colspan="9" class="empty">Nenhuma demanda aberta neste recorte.</td></tr>';}
function opsRenderProductivity(){const f=opsFilters(),base=opsState.filteredBase,done=base.filter(r=>r.__done&&opsInPeriod(r.__doneDate,f));const personMap=new Map();done.forEach(r=>{const who=opsPeople(r['Concluída por']).length?opsPeople(r['Concluída por']):r.__people.length?r.__people:['Sem responsável'];who.forEach(p=>{if(!personMap.has(p))personMap.set(p,{name:p,done:0,days:new Set(),open:0,late:0});const z=personMap.get(p);z.done++;if(r.__doneDate)z.days.add(dayKey(r.__doneDate));});});const currentOpen=base.filter(r=>!r.__done);currentOpen.forEach(r=>(r.__people.length?r.__people:['Sem responsável']).forEach(p=>{if(!personMap.has(p))personMap.set(p,{name:p,done:0,days:new Set(),open:0,late:0});const z=personMap.get(p);z.open++;if(r.__late)z.late++;}));const rows=[...personMap.values()].sort((a,b)=>b.done-a.done);const activeDays=new Set(done.map(r=>dayKey(r.__doneDate)).filter(Boolean));el('opsProdDone').textContent=num(done.length);el('opsProdPeople').textContent=num(rows.filter(r=>r.done>0).length);el('opsProdAvg').textContent=(activeDays.size?done.length/activeDays.size:0).toFixed(1).replace('.',',');const top=rows[0];el('opsProdTop').textContent=top?.name||'—';el('opsProdTopHint').textContent=top?`${num(top.done)} conclusões`:'0 conclusões';createChart('opsChartPeopleDone',{type:'bar',data:{labels:rows.filter(r=>r.done>0).map(r=>r.name),datasets:[{data:rows.filter(r=>r.done>0).map(r=>r.done),backgroundColor:ACCENT,borderRadius:5}]},options:{...chartDefaults,indexAxis:'y',scales:{x:{beginAtZero:true},y:{grid:{display:false}}}}});const cats=opsCountBy(done,r=>r.Categoria);createChart('opsChartDoneCategory',{type:'bar',data:{labels:cats.map(x=>x[0]),datasets:[{data:cats.map(x=>x[1]),backgroundColor:'#5c6bc0',borderRadius:5}]},options:{...chartDefaults,indexAxis:'y'}});const daysMap=new Map();done.forEach(r=>{const k=dayKey(r.__doneDate);if(k)daysMap.set(k,(daysMap.get(k)||0)+1)});const daily=[...daysMap.entries()].sort((a,b)=>a[0].localeCompare(b[0]));createChart('opsChartDailyDone',{type:'line',data:{labels:daily.map(x=>fmtShortDate(new Date(x[0]+'T12:00:00'))),datasets:[{data:daily.map(x=>x[1]),borderColor:ACCENT,backgroundColor:'rgba(213,24,98,.08)',fill:true,tension:.25,pointRadius:3}]},options:{...chartDefaults}});el('opsPeopleTableBody').innerHTML=rows.length?rows.map(r=>`<tr><td class="ops-person">${escapeHtml(r.name)}</td><td>${num(r.done)}</td><td>${num(r.days.size)}</td><td>${(r.days.size?r.done/r.days.size:0).toFixed(1).replace('.',',')}</td><td>${num(r.open)}</td><td>${num(r.late)}</td></tr>`).join(''):'<tr><td colspan="6" class="empty">Sem dados no período.</td></tr>';}
function opsRenderProdExtra(){const f=opsFilters(),done=opsState.filteredBase.filter(r=>r.__done&&opsInPeriod(r.__doneDate,f)).sort((a,b)=>(b.__doneDate?.getTime()||0)-(a.__doneDate?.getTime()||0));const d=opsCountBy(done,r=>r.__demand).slice(0,15);createChart('opsChartDoneDemand',{type:'bar',data:{labels:d.map(x=>x[0]),datasets:[{data:d.map(x=>x[1]),backgroundColor:'#2f9e67',borderRadius:5}]},options:{...chartDefaults,indexAxis:'y'}});el('opsProdDetailCount').textContent=`${num(done.length)} conclusões · ${opsPeriodLabel(f)}`;el('opsProdDetailBody').innerHTML=done.length?done.slice(0,300).map(r=>`<tr><td>${opsFmtDate(r.__doneDate)}</td><td><strong>${escapeHtml(opsClean(r['Concluída por'])||r['Atribuído a']||'—')}</strong></td><td>${escapeHtml(r['Nome da tarefa'])}</td><td>${escapeHtml(r.__demand)}</td><td>${escapeHtml(r.Categoria||'—')}</td><td>${opsLink(r)}</td></tr>`).join(''):'<tr><td colspan="6" class="empty">Sem conclusões no período.</td></tr>';}
function opsRenderTasksTable(){const rows=opsState.filteredBase,ps=+(el('opsPageSize')?.value||25),pages=Math.max(1,Math.ceil(rows.length/ps));opsState.page=Math.min(Math.max(1,opsState.page),pages);const start=(opsState.page-1)*ps,part=rows.slice(start,start+ps);el('opsTasksCount').textContent=`${num(rows.length)} registros`;el('opsTasksTableBody').innerHTML=part.length?part.map(r=>`<tr><td>${opsStatusBadge(r)}</td><td><strong>${escapeHtml(r['Nome da tarefa'])}</strong></td><td><strong>${escapeHtml(r.__demand)}</strong></td><td>${escapeHtml(r.Categoria||'—')}</td><td>${escapeHtml(r['Atribuído a']||'Sem responsável')}</td><td>${escapeHtml(r.Prioridade||'—')}</td><td>${opsFmtDate(r.__created)}</td><td>${opsFmtDate(r.__doneDate)}</td><td>${r.__late?'Sim':'Não'}</td><td>${opsLink(r)}</td></tr>`).join(''):'<tr><td colspan="10" class="empty">Nenhum registro encontrado.</td></tr>';el('opsPageInfo').textContent=`Página ${opsState.page} de ${pages}`;el('opsPrevPage').disabled=opsState.page<=1;el('opsNextPage').disabled=opsState.page>=pages;}
function opsReset(){['opsSearch','opsCategory','opsDemand','opsStatus','opsResponsible','opsPriority','opsStart','opsEnd'].forEach(id=>{if(el(id))el(id).value='';});opsApplyFilters();}
function opsExportFiltered(){if(!opsState.filteredBase.length)return showToast('Nenhuma demanda para exportar');downloadCsv(opsState.filteredBase.map(r=>{const o={};Object.keys(r).filter(k=>!k.startsWith('__')).forEach(k=>o[k]=r[k]);return o;}),'operacoes_filtradas.csv');}
function opsParseWorkbook(buffer,label='operacoes.xlsx',modified=null){if(!window.XLSX)throw new Error('Biblioteca XLSX não carregada');const wb=XLSX.read(buffer,{type:'array'});const sheet=wb.Sheets['Dados Consolidados']||wb.Sheets['Tarefas']||wb.Sheets[wb.SheetNames[0]];const rows=XLSX.utils.sheet_to_json(sheet,{defval:''});const plan=wb.Sheets['Plano']?XLSX.utils.sheet_to_json(wb.Sheets['Plano'],{defval:''}):[];const exp=plan[0]?.['Data da exportação ']||plan[0]?.['Data da exportação']||null;opsState.planId=opsClean(plan[0]?.['ID do plano']);opsState.exportDate=opsParseDate(exp)||modified||new Date();opsState.data=rows.filter(r=>opsClean(r['Nome da tarefa'])||opsClean(r['Identificação da tarefa'])).map(opsEnrich);opsState.fileName=label;opsPopulateFilters();opsSetDefaultPeriod();el('opsSourceInfo').textContent=`${num(opsState.data.length)} tarefas carregadas de ${label}`;el('opsLastUpdate').textContent=`Planner: ${opsFmtDate(opsState.exportDate)}`;opsApplyFilters();showToast(`${num(opsState.data.length)} tarefas do Planner carregadas`);}
async function opsLoadFromUrl(){const src='operacoes.xlsx';try{const res=await fetch(`${src}?_=${Date.now()}`,{cache:'no-store'});if(!res.ok)throw new Error(`HTTP ${res.status}`);const buf=await res.arrayBuffer();const mod=res.headers.get('Last-Modified');opsParseWorkbook(buf,src,mod?new Date(mod):null);}catch(e){console.warn('Falha ao carregar Planner:',e);el('opsSourceInfo').textContent='operacoes.xlsx não encontrado. Coloque a exportação do Planner na mesma pasta ou carregue manualmente.';}}
function opsLoadFile(file){if(!file)return;const reader=new FileReader();reader.onload=()=>{try{opsParseWorkbook(reader.result,file.name,file.lastModified?new Date(file.lastModified):null);}catch(e){showToast(`Erro ao ler XLSX: ${e.message}`)}};reader.readAsArrayBuffer(file);}

function switchView(view){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  const target=el(`view-${view}`);if(target)target.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
  const titles={home:['Início','Bem-vindo ao painel de produção da Soluções Educacionais.'],inconsistencies:['Inconsistências','Erros de preenchimento no Trello: datas, responsáveis e horários.'],plan:['Planejamento','Metas, datas no ar, cenários e gargalos da esteira de produção.'],rules:['Regras','Regras que o painel usa para ler o Trello. Acesso restrito.'],overview:['Visão geral','Indicadores operacionais e leitura rápida do fluxo.'],cards:['Consultar Cards','Consulta detalhada com filtros dinâmicos e histórico por card.'],productivity:['Produtividade','Métrica diária por pessoa, tipos de conclusão e detalhamento das entregas.'],pipeline:['Panorama da Esteira','Andamento de U1, U2, vídeos e BDQs: concluído, pendente e etapa atual.'],person:['Pessoa','Rastreio detalhado do que cada pessoa fez no período.'],operations:['Acompanhamento Operações','Panorama das demandas do Planner: fila atual, entradas, finalizações, atrasos e carga da equipe.'],operationsProductivity:['Produtividade Operações','Conclusões por colaborador, categoria e dia no período selecionado.'],operationsTasks:['Consultar demandas','Consulta detalhada da exportação do Microsoft Planner.']};
  const t=titles[view]||['Painel',''];el('pageTitle').textContent=t[0];el('pageSubtitle').textContent=t[1];
  const isOps=view.startsWith('operations');el('filterPanel').style.display=(isOps||view==='rules'||view==='home')?'none':'';el('opsShared').style.display=isOps?'':'none';document.querySelector('.topbar-actions').style.display=isOps?'none':'';
  if(el('dropzone'))el('dropzone').style.display=(isOps||view==='home')?'none':(state.data.length?'none':'flex');
  if(isOps&&opsState.data.length)opsRenderAll();
  if(view==='person')renderPerson();
  if(view==='home')renderHome();
  if(view==='rules')renderRules();
  if(view==='plan')renderPlan();
  if(view==='inconsistencies')renderInc();
  setTimeout(()=>Object.values(state.charts).forEach(c=>c.resize()),50);
}
function debounce(fn,ms){let t;return(...args)=>{clearTimeout(t);t=setTimeout(()=>fn(...args),ms)}}

// ==============================
// NÍVEL, LINKS, PERÍODOS RÁPIDOS
// ==============================
const lvlBadge=r=>{const l=r?.__parsed?.level;return l&&l!=='Outros'?`<span class="lvl lvl-${l==='Pós'?'pos':'grd'}">${l}</span>`:'';};
const cardLink=r=>{const u=clean(r?.['Card URL']),n=escapeHtml(r?.['Card Name']||'—');return u?`<a class="card-link" href="${escapeHtml(u)}" target="_blank" rel="noopener">${n}</a>`:n;};
function quickRange(kind){const t=new Date(),d0=new Date(t.getFullYear(),t.getMonth(),t.getDate());let s=new Date(d0);if(kind==='week')s.setDate(s.getDate()-((d0.getDay()+6)%7));else if(kind==='7d')s.setDate(s.getDate()-6);else if(kind==='month')s=new Date(t.getFullYear(),t.getMonth(),1);return [dayKey(s),dayKey(d0)];}
function wireQuickRanges(){document.querySelectorAll('.quick-range').forEach(g=>g.addEventListener('click',ev=>{const b=ev.target.closest('button[data-r]');if(!b)return;const [s,e]=quickRange(b.dataset.r),si=el(g.dataset.start),ei=el(g.dataset.end);si.value=s;ei.value=e;g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));si.dispatchEvent(new Event('change'));ei.dispatchEvent(new Event('change'));}));}

// ==============================
// PRODUTIVIDADE: DISPONÍVEL NA ETAPA
// ==============================
function renderAvail(){
  const lvl=el('availLevel').value;
  const cur=state.data.filter(r=>!isFinished(r)&&r.__current.def&&(!lvl||r.__parsed.level===lvl));
  const counts=countBy(cur,r=>r.__current.def.key);
  const sel=el('availStage'),prev=sel.value,done=state.prodCompleted||[];
  if(!sel.options.length||sel.dataset.n!==String(counts.length)){
    const best=countBy(done,e=>e.key)[0]?.[0];
    sel.innerHTML=STAGE_MAP.filter(s=>counts.some(c=>c[0]===s.key)||done.some(e=>e.key===s.key)).map(s=>`<option value="${escapeHtml(s.key)}">${escapeHtml(s.label)}</option>`).join('');
    sel.dataset.n=String(counts.length);
    sel.value=[...sel.options].some(o=>o.value===prev)?prev:(best&&[...sel.options].some(o=>o.value===best)?best:sel.options[0]?.value||'');
  }
  const key=sel.value;
  const rows=cur.filter(r=>r.__current.def.key===key).sort((a,b)=>(a.__current.mode==='Fila'?0:1)-(b.__current.mode==='Fila'?0:1)||(b.__current.days||0)-(a.__current.days||0));
  const queue=rows.filter(r=>r.__current.mode==='Fila').length;
  el('availDone').textContent=num(done.filter(e=>e.key===key&&(!lvl||e.row.__parsed.level===lvl)).length);
  el('availQueue').textContent=num(queue);el('availProd').textContent=num(rows.length-queue);el('availTotal').textContent=num(rows.length);
  el('availBody').innerHTML=rows.length?rows.slice(0,300).map(r=>{const c=r.__current;return `<tr><td><span class="status-pill ${c.mode==='Fila'?'active':'finished'}">${escapeHtml(c.mode)}</span></td><td><span class="detail-card-name">${cardLink(r)}</span></td><td>${escapeHtml(r.__parsed.code||'—')}</td><td>${lvlBadge(r)||'—'}</td><td>${escapeHtml(c.list)}</td><td>${escapeHtml(c.person||'—')}</td><td>${c.days==null?'—':num(c.days)}</td></tr>`;}).join(''):'<tr><td class="empty" colspan="7">Nenhum card nesta etapa.</td></tr>';
}

// ==============================
// TELA PESSOA
// ==============================
function populatePersonPeople(){
  const box=el('personPeople'),cur=new Set([...box.querySelectorAll('input:checked')].map(x=>x.value));
  if(box.dataset.ready&&box.dataset.rows===String(state.filtered.length))return;
  const names=countBy(personEvents(state.filtered).filter(e=>e.person),e=>e.person).map(x=>x[0]);
  box.innerHTML=names.map(n=>`<label class="person-check" data-n="${escapeHtml(norm(n))}"><input type="checkbox" value="${escapeHtml(n)}" ${cur.has(n)?'checked':''}><span>${escapeHtml(n)}</span></label>`).join('')||'<span class="empty-mini">Sem responsáveis.</span>';
  box.dataset.ready='1';box.dataset.rows=String(state.filtered.length);
  box.querySelectorAll('input').forEach(i=>i.addEventListener('change',renderPerson));
}
function renderPerson(){
  if(!state.data.length)return;
  populatePersonPeople();
  if(!el('personStart').value&&!el('personEnd').value){const [s,e]=quickRange('week');el('personStart').value=s;el('personEnd').value=e;}
  const sel=[...el('personPeople').querySelectorAll('input:checked')].map(x=>x.value);
  const s=el('personStart').value?new Date(el('personStart').value+'T00:00:00'):null,e=el('personEnd').value?new Date(el('personEnd').value+'T23:59:59.999'):null;
  const inR=d=>d&&(!s||d>=s)&&(!e||d<=e),out=el('personResults');
  const all=personEvents(state.filtered).filter(x=>sel.includes(x.person));
  const done=all.filter(x=>inR(x.end)),nowAct=all.filter(x=>x.start&&!x.end&&!isFinished(x.row));
  const mins=a=>a.filter(x=>Number.isFinite(x.hours)).reduce((t,x)=>t+x.hours*60,0);
  el('perDone').textContent=num(done.length);el('perMin').textContent=fmtMin(mins(done));
  el('perDays').textContent=num(new Set(done.map(x=>dayKey(x.end))).size);el('perNow').textContent=num(nowAct.length);
  const keys=[];if(s&&e)for(let d=new Date(s);d<=e&&keys.length<400;d.setDate(d.getDate()+1))keys.push(dayKey(d));else keys.push(...unique(done.map(x=>dayKey(x.end))));
  const colors=palette(sel.length);
  createChart('chartPersonDaily',{type:'bar',data:{labels:keys.map(k=>fmtShortDate(new Date(k+'T12:00:00'))),datasets:sel.map((p,i)=>({label:p,data:keys.map(k=>done.filter(x=>x.person===p&&dayKey(x.end)===k).length),backgroundColor:colors[i],borderRadius:4}))},options:{...chartDefaults,plugins:{...chartDefaults.plugins,legend:{display:true,position:'bottom'}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,ticks:{precision:0}}}}});
  if(!sel.length){out.innerHTML='<div class="empty panel">Selecione uma ou mais pessoas para rastrear o período.</div>';return;}
  const chips=(arr,fn)=>countBy(arr,fn).map(([k,v])=>`<span class="stage-chip"><b>${escapeHtml(k)}</b> ${num(v)}</span>`).join('');
  out.innerHTML=sel.map(p=>{
    const mine=all.filter(x=>x.person===p),d=mine.filter(x=>inR(x.end)),act=nowAct.filter(x=>x.person===p);
    const items=[...d.map(x=>({t:x.end,k:'done',x})),...mine.filter(x=>inR(x.start)&&!inR(x.end)).map(x=>({t:x.start,k:'start',x}))].sort((a,b)=>b.t-a.t);
    const days=new Map();items.forEach(i=>{const k=dayKey(i.t);if(!days.has(k))days.set(k,[]);days.get(k).push(i);});
    const wd=k=>new Date(k+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'});
    const tl=items.length?[...days.entries()].map(([k,list])=>`<div class="tl-day"><h4>${wd(k)} <span>${num(list.filter(i=>i.k==='done').length)} concluída(s)</span></h4>${list.map(({t,k,x})=>`<div class="tl-row"><time>${t.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</time><span class="tl-kind ${k}">${k==='done'?'Concluiu':'Iniciou'}</span><b>${escapeHtml(x.label)}</b><span class="tl-card">${cardLink(x.row)}</span><span>${escapeHtml(productivityDeliveryLabel(x))} ${lvlBadge(x.row)}</span><em>${k==='done'&&x.hours!=null?fmtHours(x.hours):''}</em></div>`).join('')}</div>`).join(''):'<div class="empty">Nenhuma atividade no período.</div>';
    const actHtml=act.length?`<div class="tl-now"><strong>Em produção agora (${num(act.length)})</strong>${act.slice(0,15).map(x=>`<div class="tl-row"><time>${x.start?fmtShortDate(x.start):''}</time><span class="tl-kind start">Em curso</span><b>${escapeHtml(x.label)}</b><span class="tl-card">${cardLink(x.row)}</span><span>${lvlBadge(x.row)}</span></div>`).join('')}</div>`:'';
    return `<article class="panel person-card"><div class="panel-head"><div><h2>${escapeHtml(p)}</h2><p>${num(d.length)} concluídas · ${fmtMin(mins(d))} · ${num(new Set(d.map(x=>dayKey(x.end))).size)} dia(s) ativo(s)</p></div></div><div class="chips-row">${chips(d,x=>x.label)}</div><div class="chips-row">${chips(d,x=>x.row.__parsed.level)}${chips(d,productivityType)}</div>${actHtml}${tl}</article>`;
  }).join('');
}


// ==============================
// TELA REGRAS (restrita)
// ==============================
const RULE_ST=['Finalizado','Arquivado','Backlog','Em andamento'],RULE_MODES=['Finalizado','Fila','Validação','Produção'],RULE_AREAS=['Conteúdo','Estúdio','Web','Outros'];
const rulesUI={tab:'guia',profile:'v2',draft:null,dirty:false};
const getP=(o,p)=>p.split('.').reduce((a,k)=>a?.[k],o);
const rulesDraft=()=>rulesUI.draft||(rulesUI.draft=JSON.parse(JSON.stringify(RULES)));
function initAdmin(){
  const q=new URLSearchParams(location.search).get('admin');let on=q==='1';
  try{ if(q==='1')localStorage.setItem('adm','1'); if(q==='0')localStorage.removeItem('adm'); on=on||(q!=='0'&&localStorage.getItem('adm')==='1'); }catch{}
  document.querySelectorAll('.admin-only').forEach(x=>x.hidden=!on);
}
function rtable(path,cols,blank,hint){
  const rows=getP(rulesDraft(),path)||[];
  const cell=(c,r,i)=>{
    const a=`data-p="${path}" data-i="${i}" data-k="${c.k}"`,v=r[c.k];
    if(c.sel) return `<select ${a}>${c.sel.map(o=>`<option value="${escapeHtml(o)}" ${o===(v??'')?'selected':''}>${escapeHtml(o||'—')}</option>`).join('')}</select>`;
    if(c.chk) return `<input type="checkbox" ${a} ${v?'checked':''}>`;
    const val=Array.isArray(v)?v.join(', '):(v??''),bad=c.rx&&val&&(()=>{try{new RegExp(val);return false}catch{return true}})();
    return `<input ${a} ${c.rx?'data-rx="1"':''} ${c.list?'data-l="1"':''} class="${bad?'bad':''}" value="${escapeHtml(val)}">`;
  };
  return `<p class="rl-hint">${hint}</p><div class="table-scroll"><table class="rl"><thead><tr>${cols.map(c=>`<th>${c.h}</th>`).join('')}<th></th></tr></thead><tbody>${rows.map((r,i)=>`<tr>${cols.map(c=>`<td>${cell(c,r,i)}</td>`).join('')}<td class="rl-act"><button data-a="up" data-p="${path}" data-i="${i}" title="Subir">↑</button><button data-a="dn" data-p="${path}" data-i="${i}" title="Descer">↓</button><button data-a="del" data-p="${path}" data-i="${i}" title="Excluir">✕</button></td></tr>`).join('')||'<tr><td colspan="9" class="empty">Nenhuma regra.</td></tr>'}</tbody></table></div><button class="outline-btn" data-a="add" data-p="${path}" data-b='${escapeHtml(JSON.stringify(blank))}'>+ Adicionar linha</button>`;
}
function rulesDiag(){
  const cols=new Set(),g=new Map();state.raw.forEach(r=>{for(const k in r)cols.add(k);});
  state.data.forEach(r=>{const k=(state.profile==='v2'?r.__board+' · ':'')+(clean(r['List Name'])||'(sem lista)');const o=g.get(k)||{n:0,st:r.__rawStatus,et:r.__current?.def?.label||'—',mo:r.__current?.mode||'—'};o.n++;g.set(k,o);});
  const ok=c=>!c||c==='__sem_resp__'?'—':cols.has(c)?'<span class="rl-ok">✓</span>':'<span class="rl-no">✗ não existe</span>';
  return `<p class="rl-hint">Como as regras <b>aplicadas</b> estão lendo os dados carregados (${escapeHtml((SEMESTERS.find(s=>s.id===state.semester)||{}).label||'')}). ${num(state.data.length)} cards · ignorados: ${num(state.ignored.fora)} fora do padrão/modelos e ${num(state.ignored.arq)} arquivados sem produção.</p>
  <div class="table-scroll"><table class="rl"><thead><tr><th>Lista</th><th>Cards</th><th>Status</th><th>Etapa</th><th>Modo</th></tr></thead><tbody>${[...g.entries()].sort((a,b)=>b[1].n-a[1].n).map(([k,o])=>`<tr><td>${escapeHtml(k)}</td><td>${num(o.n)}</td><td>${escapeHtml(o.st)}</td><td>${escapeHtml(o.et)}</td><td>${escapeHtml(o.mo)}</td></tr>`).join('')}</tbody></table></div>
  <p class="rl-hint">Colunas esperadas pelas etapas (✗ = a coluna não existe no CSV; a etapa ficará sem datas).</p>
  <div class="table-scroll"><table class="rl"><thead><tr><th>Etapa</th><th>Início</th><th>Fim</th><th>Responsável</th></tr></thead><tbody>${STAGE_MAP.map(s=>`<tr><td>${escapeHtml(s.label)}${s.wait?' (espera)':''}</td><td>${ok(s.start)}</td><td>${ok(s.end)}</td><td>${ok(s.person)}</td></tr>`).join('')}</tbody></table></div>`;
}
function renderRules(){
  const root=el('rulesRoot');if(!root)return;
  const d=rulesDraft(),p=rulesUI.profile,t=rulesUI.tab,prof=d.perfis[p];
  const tabs=[['guia','Como usar'],['status','Status'],['listas','Lista → Etapa'],['modos','Modo da lista'],['etapas','Etapas e colunas'],['nomes','Nomes dos cards'],['ignorar','Ignorar'],['semestres','Semestres'],['diag','Diagnóstico']];
  const keys=['',...(prof.etapas||[]).map(x=>x.key)];
  const T={
    guia:()=>`<div class="rl-guide">
<h3>Como funciona</h3>
<p>O painel lê o CSV do Trello e usa estas regras para decidir <b>o que está finalizado, em qual etapa cada card está e quem trabalhou nele</b>. Nada aqui altera o Trello.</p>
<ol><li>Escolha a aba da regra que quer mudar (ex.: <b>Status</b>).</li><li>Edite a tabela. Cada linha é uma regra e a <b>primeira que combinar de cima para baixo vale</b>. Use ↑ ↓ para mudar a ordem, ✕ para excluir e <b>+ Adicionar linha</b> para criar.</li><li>Clique em <b>Aplicar e testar</b>. O painel recalcula na hora, mas só para você, e nada é salvo.</li><li>Confira na aba <b>Diagnóstico</b> se cada lista do Trello foi lida do jeito que você queria.</li><li>Deu certo? Clique em <b>Baixar regras.json</b> e substitua o arquivo no GitHub (<i>Add file → Upload files</i>, mesmo nome). Em 1 ou 2 minutos vale para todos.</li></ol>
<p><b>Errou?</b> <i>Descartar alterações</i> volta ao que está salvo; <i>Restaurar padrão</i> volta às regras originais do painel. Nada se perde enquanto você não substituir o arquivo no GitHub.</p>
<h3>Como escrever o texto da regra</h3>
<ul><li>Escreva o <b>nome da lista do Trello sem acento e em MAIÚSCULAS</b>. Ex.: lista "07 Publicado" → <code>PUBLICADO</code>. Basta um pedaço do nome.</li><li><code>A|B</code> significa "A <b>ou</b> B". Ex.: <code>FINALIZ|PUBLICADO</code>.</li><li><code>^</code> no começo = "começa com". Ex.: <code>^00 DEMANDA</code>. <code>\b</code> = palavra inteira. Ex.: <code>\bWEB\b</code> não pega "WEBINAR".</li><li>Caixa <b>vermelha</b> = texto inválido; a regra é ignorada até você corrigir.</li></ul>
<h3>Receitas</h3>
<details><summary>Uma lista nova deve contar como Finalizado</summary><p>Aba <b>Status</b> → <b>+ Adicionar linha</b> → texto: pedaço do nome da lista (ex.: <code>ENTREGUE</code>) → Status: <b>Finalizado</b>. Suba a linha para ficar <b>antes</b> das regras mais amplas. Aplicar e testar → Diagnóstico.</p></details>
<details><summary>Uma lista deixou de contar como Finalizado</summary><p>Aba <b>Status</b> → exclua a linha ou tire o nome da lista do texto dela (ex.: em <code>FINALIZ|TESTER</code>, apague <code>|TESTER</code>). No 2026/2 hoje qualquer lista com TESTER já conta como Finalizado, por regra de negócio.</p></details>
<details><summary>Criaram uma lista nova no Trello (nova etapa)</summary><p>1) Aba <b>Etapas e colunas</b>: crie a etapa com a <b>coluna início</b>, <b>coluna fim</b> e <b>responsável</b> exatamente como estão no CSV. 2) Aba <b>Lista → Etapa</b>: ligue o nome da lista a essa etapa. 3) Aba <b>Modo da lista</b>: diga se é Fila, Produção ou Validação. 4) Diagnóstico: as colunas devem aparecer com ✓.</p></details>
<details><summary>Uma etapa não deve contar nas métricas (ex.: auditoria)</summary><p>É só <b>não ter</b> a etapa em <b>Etapas e colunas</b>. Para etapa de espera (sem minutos), marque <b>Espera</b>.</p></details>
<details><summary>Mudar a área de uma etapa (Conteúdo, Estúdio, Web, Outros)</summary><p>Aba <b>Etapas e colunas</b> → coluna <b>Área</b>.</p></details>
<details><summary>Novo semestre (ex.: 2027/2)</summary><p>Aba <b>Semestres</b> → adicione uma linha <b>no topo</b> (o primeiro abre por padrão): ID, nome, perfil <b>v2</b>, o código que aparece no nome dos cards (ex.: <code>27\.2</code>) e os arquivos CSV separados por vírgula. O robô do Trello precisa baixar esses arquivos também; me avise para incluir.</p></details>
<details><summary>Novo tipo de conteúdo pelo nome do card (como POD ou PEV)</summary><p>Aba <b>Nomes dos cards</b> → Formatos → <b>+ Adicionar linha</b> → Onde procurar: <b>tag</b> (sufixo depois do código), Valor: o sufixo (ex.: <code>PODX</code>), Formato: o nome que aparecerá nos filtros.</p></details>
<details><summary>Descartar cards que não entram na conta</summary><p>Aba <b>Ignorar</b>: listas ignoradas (ex.: <code>MODELOS</code>), padrão de nome válido e arquivados sem produção.</p></details>
<h3>Antes de baixar, confira</h3>
<ul><li>Diagnóstico sem <span class="rl-no">✗</span> nas colunas das etapas.</li><li>Total de cards e finalizados na Visão geral fazem sentido para o que você espera.</li><li>Baixou? Lembre de <b>substituir no GitHub</b>: só então vale para os outros.</li></ul>
</div>`,
    status:()=>rtable(`perfis.${p}.status`,[{k:'padrao',h:'Se a lista do card contém (regex)',rx:1},{k:'status',h:'Status',sel:RULE_ST}],{padrao:'',status:'Finalizado'},'Lê a lista do card (sem acento, MAIÚSCULAS) de cima para baixo; a <b>primeira</b> regra que bater define o status. <code>@ARQUIVADO</code> = card arquivado no Trello. Se nenhuma bater: Em andamento. Só Backlog e Em andamento ficam "ativos"; o resto conta como Finalizado.'),
    listas:()=>rtable(`perfis.${p}.listas`,[{k:'padrao',h:'Se a lista contém (regex)',rx:1},{k:'etapa',h:'Etapa (chave)',sel:keys},{k:'quadro',h:'Só no quadro',sel:['','Conteúdo','Vídeo']}],{padrao:'',etapa:'',quadro:''},'Define qual etapa (e quais colunas de data/responsável) vale para cada lista. Primeira que bater vale. Etapa vazia = lista sem etapa (ex.: backlog, publicado).'),
    modos:()=>rtable(`perfis.${p}.modos`,[{k:'padrao',h:'Se a lista contém (regex)',rx:1},{k:'modo',h:'Modo',sel:RULE_MODES}],{padrao:'',modo:'Fila'},'Fila = esperando; Produção/Validação = alguém trabalhando; Finalizado. Sem regra que bata: Fila.'),
    etapas:()=>rtable(`perfis.${p}.etapas`,[{k:'key',h:'Chave'},{k:'label',h:'Nome'},{k:'area',h:'Área',sel:RULE_AREAS},{k:'start',h:'Coluna início'},{k:'end',h:'Coluna fim'},{k:'person',h:'Coluna responsável'},{k:'wait',h:'Espera',chk:1}],{key:'',label:'',area:'Outros',start:'',end:'',person:'',wait:false},'Etapas medidas e colunas do CSV de onde saem datas e responsável (nome exato da coluna). "Espera" = não gera minutos de produção.'),
    nomes:()=>`<h3>Nível</h3>`+rtable('nivel',[{k:'padrao',h:'Se o nome do card contém (regex)',rx:1},{k:'rotulo',h:'Nível'}],{padrao:'',rotulo:''},'Primeira que bater. Sem match: Outros.')+`<h3>Formatos (2027/1)</h3>`+rtable('formatos',[{k:'onde',h:'Onde procurar',sel:['tag','tipo','unidade']},{k:'valor',h:'Valor'},{k:'rotulo',h:'Formato'}],{onde:'tag',valor:'',rotulo:''},'tag = sufixo depois do código (POD, PEV…); tipo = 2º trecho do nome (BDQ…); unidade = U1/V2/PE.')+`<p class="rl-hint">Formato quando nenhuma regra acima bate:</p><div class="rl-form">${['video:Vídeo sem tema','tema:Vídeo com tema (use {tema})','conteudo:Conteúdo'].map(x=>{const[k,l]=x.split(':');return `<label>${l}<input data-o="formatosPadrao" data-k="${k}" value="${escapeHtml(d.formatosPadrao[k]||'')}"></label>`}).join('')}</div><h3>Rótulos (2026/2)</h3>`+rtable('rotulos',[{k:'chave',h:'Trecho do nome'},{k:'rotulo',h:'Rótulo'}],{chave:'',rotulo:''},'Troca o trecho de produção do nome por um rótulo.'),
    ignorar:()=>{if(!prof.ignorar)prof.ignorar={listas:'',padraoNome:'',arquivadosSemProducao:false};const o=`perfis.${p}.ignorar`,g=prof.ignorar;return `<p class="rl-hint">Cards que o painel descarta ao carregar. Deixe tudo vazio para não ignorar nada.</p><div class="rl-form"><label>Ignorar listas que contêm (regex)<input data-o="${o}" data-k="listas" data-rx="1" value="${escapeHtml(g.listas||'')}"></label><label>Ignorar nomes que NÃO batem com (regex; <code>{token}</code> = código do semestre)<input data-o="${o}" data-k="padraoNome" data-rx="1" value="${escapeHtml(g.padraoNome||'')}"></label><label class="rl-chk"><input type="checkbox" data-o="${o}" data-k="arquivadosSemProducao" ${g.arquivadosSemProducao?'checked':''}> Ignorar arquivados sem nenhuma etapa registrada</label></div>`;},
    semestres:()=>rtable('semestres',[{k:'id',h:'ID'},{k:'label',h:'Nome'},{k:'profile',h:'Perfil de regras',sel:['v1','v2']},{k:'token',h:'Código no nome (regex)',rx:1},{k:'sources',h:'Arquivos CSV (separados por vírgula)',list:1}],{id:'',label:'',profile:'v2',token:'',sources:[]},'O PRIMEIRO semestre abre por padrão. Perfil v1 = formato do 2026/2; v2 = formato numerado do 2027/1.'),
    diag:rulesDiag
  };
  const showProf=['status','listas','modos','etapas','ignorar'].includes(t);
  root.innerHTML=`<article class="panel"><div class="panel-head"><div><h2>Regras do painel</h2><p>Fonte atual: <b>${escapeHtml(state.rulesSource||'—')}</b>${state.rulesModified?' · '+escapeHtml(String(state.rulesModified)):''}. Alterações só valem para todos depois de baixar o <code>regras.json</code> e substituí-lo no repositório.</p></div></div>
  <div class="rl-bar"><button class="outline-btn" data-a="apply">Aplicar e testar</button><button class="outline-btn" data-a="download">Baixar regras.json</button><button class="outline-btn" data-a="import">Importar…</button><button class="outline-btn" data-a="reset">Restaurar padrão</button><button class="outline-btn" data-a="discard">Descartar alterações</button><input type="file" id="rlFile" accept=".json" hidden><span class="rl-dirty" ${rulesUI.dirty?'':'hidden'}>● alterações não baixadas</span></div>
  <div class="rl-bar"><div class="sem-switch">${tabs.map(([k,l])=>`<button data-a="tab" data-t="${k}" class="${k===t?'on':''}">${l}</button>`).join('')}</div>${showProf?`<label class="inline-field"><span>Perfil</span><select data-a="prof"><option value="v1" ${p==='v1'?'selected':''}>v1 · 2026/2</option><option value="v2" ${p==='v2'?'selected':''}>v2 · 2027/1</option></select></label>`:''}</div>
  <div id="rlBody">${T[t]()}</div></article>`;
}
function wireRules(){
  const root=el('rulesRoot');
  const mark=()=>{rulesUI.dirty=true;const b=root.querySelector('.rl-dirty');if(b)b.hidden=false;};
  const chg=ev=>{
    const t=ev.target,d=rulesDraft();
    if(t.dataset.a==='prof'){rulesUI.profile=t.value;renderRules();return;}
    if(!t.dataset.k)return;
    const v=t.type==='checkbox'?t.checked:(t.dataset.l?t.value.split(',').map(x=>x.trim()).filter(Boolean):t.value);
    if(t.dataset.o){getP(d,t.dataset.o)[t.dataset.k]=v;}
    else{const r=getP(d,t.dataset.p)[+t.dataset.i];if(r)r[t.dataset.k]=v;}
    if(t.dataset.rx){let bad=false;try{new RegExp(t.value)}catch{bad=!!t.value}t.classList.toggle('bad',bad);}
    mark();
  };
  root.addEventListener('input',ev=>{if(ev.target.tagName==='INPUT')chg(ev)});
  root.addEventListener('change',ev=>{if(ev.target.tagName==='SELECT'||ev.target.type==='checkbox')chg(ev);if(ev.target.id==='rlFile')importRules(ev.target.files[0]);});
  root.addEventListener('click',ev=>{
    const b=ev.target.closest('button[data-a]');if(!b)return;const a=b.dataset.a,d=rulesDraft();
    if(['up','dn','del','add'].includes(a)){const arr=getP(d,b.dataset.p),i=+b.dataset.i;
      if(a==='add')arr.push(JSON.parse(b.dataset.b));else if(a==='del')arr.splice(i,1);else{const j=a==='up'?i-1:i+1;if(j>=0&&j<arr.length)[arr[i],arr[j]]=[arr[j],arr[i]];}
      mark();renderRules();}
    else if(a==='tab'){rulesUI.tab=b.dataset.t;renderRules();}
    else if(a==='apply'){applyRules(JSON.parse(JSON.stringify(d)));renderSemSwitch();loadSemester(state.semester).then(()=>{renderRules();showToast('Regras aplicadas para teste (ainda não salvas no arquivo)');});}
    else if(a==='download'){const o=JSON.parse(JSON.stringify(d));o.atualizado=new Date().toISOString();const x=document.createElement('a');x.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:'application/json'}));x.download='regras.json';x.click();URL.revokeObjectURL(x.href);rulesUI.dirty=false;renderRules();showToast('Baixado. Substitua regras.json no repositório.');}
    else if(a==='import'){el('rlFile').click();}
    else if(a==='reset'){if(confirm('Restaurar as regras padrão do painel?')){rulesUI.draft=JSON.parse(JSON.stringify(DEFAULT_RULES));rulesUI.dirty=true;renderRules();}}
    else if(a==='discard'){rulesUI.draft=null;rulesUI.dirty=false;renderRules();}
  });
}
function importRules(file){
  if(!file)return;const fr=new FileReader();
  fr.onload=()=>{try{rulesUI.draft=mergeRules(JSON.parse(fr.result));rulesUI.dirty=true;renderRules();showToast('Regras importadas (clique em Aplicar e testar)');}catch(e){showToast('Arquivo inválido: '+e.message);}};
  fr.readAsText(file);
}

// ==============================
// PLANEJAMENTO DA ESTEIRA
// ==============================
const PLAN_DEFAULT={"versao": 1, "atualizado": "", "calendario": {"diasUteis": [1, 2, 3, 4, 5], "feriados": [{"data": "2026-12-25", "nome": "Natal"}, {"data": "2027-01-01", "nome": "Confraternização Universal"}, {"data": "2027-02-08", "nome": "Carnaval"}, {"data": "2027-02-09", "nome": "Carnaval"}, {"data": "2027-03-26", "nome": "Sexta-feira Santa"}, {"data": "2027-04-21", "nome": "Tiradentes"}], "recessos": [{"de": "2026-12-24", "ate": "2027-01-02", "nome": "Recesso de fim de ano (confirme as datas)"}]}, "ritmo": {"janelaDiasUteis": 10, "minDiasComEntrega": 5, "paradoDias": 3}, "noArLista": "PUBLICADO", "etapaFinal": {"Conteúdo": "WEB", "Vídeo": "V QUAL 2"}, "ordemEtapas": {"Conteúdo": ["QUAL1", "QUAL2", "DI", "REV", "DG", "WEB"], "Vídeo": ["V ROTEIRO", "V LIB VALID", "V AGUARD GRAV", "V GRAVAÇÃO", "V QUAL 1", "V EDT", "V EDT EXT", "V QUAL 2"]}, "cenarios": {"desvio": 0.8, "planoB": 1.2}, "semestres": {"2027-1": {"datas": {}, "quadros": {"Conteúdo": {"metaDia": null, "planoB": ""}, "Vídeo": {"metaDia": null, "planoB": ""}}}}};
let PLAN=JSON.parse(JSON.stringify(PLAN_DEFAULT));
const planUI={dirty:false,source:''};
const isObj=x=>x&&typeof x==='object'&&!Array.isArray(x);
function deepMerge(a,b){const o={...a};for(const k in b)o[k]=isObj(a[k])&&isObj(b[k])?deepMerge(a[k],b[k]):b[k];return o;}
async function loadPlan(){
  let base=JSON.parse(JSON.stringify(PLAN_DEFAULT));
  try{const r=await fetch(`planejamento.json?_=${Date.now()}`,{cache:'no-store'});if(r.ok){base=deepMerge(base,await r.json());planUI.source='planejamento.json';}else planUI.source='padrão embutido';}catch{planUI.source='padrão embutido';}
  try{const d=localStorage.getItem('planDraft');if(d){base=deepMerge(JSON.parse(JSON.stringify(PLAN_DEFAULT)),JSON.parse(d));planUI.dirty=true;}}catch{}
  PLAN=base;
}
const planSave=()=>{planUI.dirty=true;try{localStorage.setItem('planDraft',JSON.stringify(PLAN));}catch{}};
const PD=k=>new Date(k+'T12:00:00'),f1=n=>Number.isFinite(n)?n.toLocaleString('pt-BR',{maximumFractionDigits:1}):'—',fd=d=>d?d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'}):'—';
function isUtil(d){const c=PLAN.calendario,k=dayKey(d);return c.diasUteis.includes(d.getDay())&&!c.feriados.some(f=>f.data===k)&&!c.recessos.some(r=>k>=r.de&&k<=r.ate);}
function addUteis(from,n){const d=new Date(from);d.setHours(12,0,0,0);let i=0,g=0;while(i<n&&g++<4000){d.setDate(d.getDate()+1);if(isUtil(d))i++;}return d;}
function uteisBetween(a,b){let n=0;const d=new Date(a),e=new Date(b);d.setHours(12,0,0,0);e.setHours(12,0,0,0);while(d<e){d.setDate(d.getDate()+1);if(isUtil(d))n++;}return n;}
const mondayOf=d=>{const x=new Date(d);x.setHours(12,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x;};
const planSem=()=>{const s=PLAN.semestres[state.semester]||(PLAN.semestres[state.semester]={datas:{},quadros:{}});s.datas=s.datas||{};s.quadros=s.quadros||{};return s;};
function planQuadro(q){
  const lv=el('filterLevel').value,qk=q+(lv?'#'+lv:''),sem=planSem(),qc=sem.quadros[qk]||(sem.quadros[qk]={metaDia:null,planoB:''}),hoje=new Date();hoje.setHours(12,0,0,0);
  const all=state.filtered.filter(r=>r.__board===q&&r.__parsed.unit),noAr=r=>rxTest(PLAN.noArLista,norm(r['List Name']));
  const endCol=(STAGE_MAP.find(s=>s.key===PLAN.etapaFinal[q])||{}).end;
  const arr=r=>parseDate(r[endCol])||parseDate(r['Last Activity Date']);
  const done=all.filter(noAr),jan=+PLAN.ritmo.janelaDiasUteis||10;
  let ws=new Date(hoje),c=0,g=0;while(c<jan&&g++<4000){ws.setDate(ws.getDate()-1);if(isUtil(ws))c++;}
  const inWin=d=>d&&d>ws&&d<=new Date(hoje.getTime()+864e5),dates=done.map(arr).filter(Boolean);
  const winD=dates.filter(inWin),dias=new Set(winD.map(dayKey)).size,realOk=dias>=(+PLAN.ritmo.minDiasComEntrega||5);
  const real=realOk?winD.length/jan:null;
  const rank=u=>u==='PE'?[2,0]:[1,parseInt(u.slice(1))||0];
  const units=unique(all.map(r=>r.__parsed.unit)).map(u=>{const us=all.filter(r=>r.__parsed.unit===u),dn=us.filter(noAr).length;return {u,total:us.length,done:dn,rem:us.length-dn,own:sem.datas[`${qk}|${u}`]||'',due:sem.datas[`${qk}|${u}`]||qc.entregaGeral||''};})
    .sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999')||rank(a.u)[0]-rank(b.u)[0]||rank(a.u)[1]-rank(b.u)[1]);
  let cum=0,required=0;
  units.forEach(x=>{cum+=x.rem;x.cum0=cum;x.cum=cum;if(x.due){const n=uteisBetween(hoje,PD(x.due));x.need=n>0?cum/n:(cum>0?Infinity:0);required=Math.max(required,x.need);}});
  const meta=Number.isFinite(+qc.metaDia)&&+qc.metaDia>0?+qc.metaDia:(required>0&&Number.isFinite(required)?required:null);
  const rates={ideal:meta,desvio:meta?meta*PLAN.cenarios.desvio:null,planoB:meta?meta*PLAN.cenarios.planoB:null,real};
  const proj=(r,x)=>x.cum<=0?null:(r>0?addUteis(hoje,Math.ceil(x.cum/r)):null);
  units.forEach(x=>{x.p={};for(const k in rates)x.p[k]=proj(rates[k],x);x.diff={};for(const k in rates)x.diff[k]=(x.due&&x.p[k])?(x.p[k]>PD(x.due)?uteisBetween(PD(x.due),x.p[k]):-uteisBetween(x.p[k],PD(x.due))):null;});
  const totalRem=cum,tot=all.length,ends=[...units.map(x=>x.due&&PD(x.due)),...units.map(x=>x.p.desvio||x.p.ideal)].filter(Boolean);
  const weeks=[];if(ends.length){const last=new Date(Math.max(...ends)),w0=mondayOf(hoje);for(let i=0;i<30;i++){const s=new Date(w0);s.setDate(s.getDate()+7*i);const e=new Date(s);e.setDate(e.getDate()+6);weeks.push({s,e});if(e>=last)break;}}
  weeks.forEach(w=>{const past=w.e<=hoje||w.s<=hoje;w.real=w.s<=hoje?(w.e<=hoje?dates.filter(d=>d<=new Date(w.e.getTime()+864e5-1)).length:done.length):null;
    w.ut=0;for(let d=new Date(w.s);d<=w.e;d.setDate(d.getDate()+1))if(isUtil(d)&&d>hoje)w.ut++;
    for(const k of['ideal','desvio','planoB']){w.p=w.p||{};w.p[k]=(rates[k]&&w.e>hoje)?Math.min(tot,done.length+rates[k]*uteisBetween(hoje,w.e)):null;}
    w.units=units.filter(x=>x.p.ideal&&x.p.ideal>=w.s&&x.p.ideal<=new Date(w.e.getTime()+864e5-1)).map(x=>x.u).join(', ');});
  // gargalos
  const ord=PLAN.ordemEtapas[q]||[],em=all.filter(r=>r.__status==='Em andamento');
  const bn=ord.map((key,i)=>{const st=STAGE_MAP.find(s=>s.key===key);if(!st)return null;
    const here=em.filter(r=>r.__current.def?.key===key),fila=here.filter(r=>r.__current.mode==='Fila').length,
      parados=here.filter(r=>(r.__current.days??0)>=PLAN.ritmo.paradoDias).length,
      feitos=all.reduce((n,r)=>n+r.__events.filter(e=>e.key===key&&inWin(e.end)).length,0),rit=feitos/jan;
    const ms=(qc.metasEtapa||{})[key],meta=+ms>0?+ms:null,pend=r=>!noAr(r)&&!r.__events.some(e=>e.key===key&&e.end);
      const falta=all.filter(pend).length;let cs=0,need=0;const cu={};units.forEach(x=>{cs+=all.filter(r=>r.__parsed.unit===x.u&&pend(r)).length;cu[x.u]=cs;if(x.due){const n=uteisBetween(hoje,PD(x.due));need=Math.max(need,n>0?cs/n:(cs>0?Infinity:0));}});
      const fin=r=>falta<=0?null:(r>0?addUteis(hoje,Math.ceil(falta/r)):null);
      const ideal=meta||(need>0&&Number.isFinite(need)?need:null);
      return {key,cu,ideal,meta,falta,need,pm:fin(meta),pr:fin(rit),label:st.label,total:here.length,fila,prod:here.length-fila,parados,rit,esv:rit>0?Math.ceil(here.length/rit):null,seg:ord.slice(i+1).map(k=>(STAGE_MAP.find(s=>s.key===k)||{}).label).filter(Boolean)};}).filter(Boolean);
  units.forEach(x=>{let worst=null,stuck=false;bn.forEach(b=>{const c=b.cu[x.u];if(c>0){if(b.rit>0){const d=addUteis(hoje,Math.ceil(c/b.rit));if(!worst||d>worst)worst=d;}else stuck=true;}});x.pA=stuck?null:worst;x.stuck=stuck;x.dA=(x.due&&x.pA)?(x.pA>PD(x.due)?uteisBetween(PD(x.due),x.pA):-uteisBetween(x.pA,PD(x.due))):null;});
  const act=bn.filter(b=>b.falta>0),rateA=act.length?Math.min(...act.map(b=>b.rit)):null,ovr={rate:rateA,stuck:units.some(x=>x.stuck&&x.cum>0),pA:units.reduce((m,x)=>x.pA&&(!m||x.pA>m)?x.pA:m,null)};
  weeks.forEach(w=>{w.p.atual=(rateA!=null&&w.e>hoje)?Math.min(tot,done.length+rateA*uteisBetween(hoje,w.e)):null;});
  bn.forEach(b=>{b.ratio=b.ideal?b.rit/b.ideal:null;b.st=b.falta<=0?'done':!b.ideal?'none':b.ratio>=1?'ok':b.ratio>=.7?'mid':'bad';});
  {let cand=bn.filter(b=>b.falta>0&&b.ratio!=null&&b.ratio<1&&b.total>0);if(!cand.length)cand=bn.filter(b=>b.falta>0&&b.ratio!=null&&b.ratio<1);const w=cand.length?cand.reduce((m,b)=>(b.ratio<m.ratio||(b.ratio===m.ratio&&b.total>m.total))?b:m):(bn.some(b=>b.ideal)?null:bn.filter(b=>b.falta>0&&b.total>0).sort((a,b)=>b.total-a.total)[0]);if(w)w.worst=true;}
  const dkeys=ord.map(k=>STAGE_MAP.find(s=>s.key===k)).filter(Boolean).map(s=>({key:s.key,label:s.label})),dl=[];
  {const d=new Date(hoje);let c2=0,g2=0;while(c2<jan&&g2++<4000){if(isUtil(d)){dl.push(new Date(d));c2++;}d.setDate(d.getDate()-1);}}
  const arrK=dates.map(dayKey),daily=dl.map(d=>{const k=dayKey(d),st={};dkeys.forEach(s=>{st[s.key]=all.reduce((n,r)=>n+r.__events.filter(e=>e.key===s.key&&e.end&&dayKey(e.end)===k).length,0);});return {d,noAr:arrK.filter(x=>x===k).length,st};});
  return {qk,lv,ovr,daily,dkeys,q,qc,units,rates,required,real,realOk,dias,jan,weeks,bn,tot,doneN:done.length,totalRem,meta};
}
function planChartDraw(P){
  const id='planChart_'+P.q;if(!el(id)||!P.weeks.length)return;
  createChart(id,{type:'line',data:{labels:P.weeks.map(w=>fd(w.s)),datasets:[
    {label:'Realizado',data:P.weeks.map(w=>w.real),borderColor:ACCENT,backgroundColor:ACCENT,tension:.2,spanGaps:false},
    {label:'Ideal',data:P.weeks.map(w=>w.p.ideal),borderColor:'#2f9e67',tension:.2},
    {label:'Com desvio',data:P.weeks.map(w=>w.p.desvio),borderColor:'#e4a03a',tension:.2},
    {label:'Plano B',data:P.weeks.map(w=>w.p.planoB),borderColor:'#5c6bc0',borderDash:[6,4],tension:.2},
    {label:'Total de cards',data:P.weeks.map(()=>P.tot),borderColor:'#c3c6cf',borderDash:[2,4],pointRadius:0}]},
    options:{...chartDefaults,plugins:{...chartDefaults.plugins,datalabels:{display:false},legend:{display:true,position:'bottom',labels:{boxWidth:10,usePointStyle:true,font:{size:10}}}}}});
}
const TIPS={noAr:'Cards que já estão na lista PUBLICADO do Trello. É o que conta como entregue.',restam:'Cards deste quadro que ainda não chegaram em PUBLICADO.',nec:'Quantos cards por dia útil precisam ir ao ar, a partir de hoje, para cumprir todas as datas definidas no passo 1. Considera feriados e recesso.',real:'Média de cards que realmente chegaram ao ar por dia útil nos últimos dias úteis (janela configurável). Só aparece com um mínimo de dias com entrega.',sit:'Das unidades com data definida, quantas atrasam no cenário escolhido.',cenario:'Muda a velocidade usada nas previsões. Ideal = meta cumprida todo dia; Com desvio = time rende menos que a meta (fator configurável); Plano B = ritmo acelerado (fator configurável); Real = ritmo que o time entrega hoje.',ideal:'Ideal: o time entrega exatamente a meta todos os dias (meta geral, ou o ritmo necessário se a meta estiver vazia).',desvio:'Com desvio: o time rende só uma fração da meta (padrão 80%), simulando imprevistos.',planoB:'Plano B: ritmo acelerado (padrão 120% da meta) com as ações descritas no campo Plano B.',realT:'Real: usa o ritmo que o time está de fato entregando hoje. Fica sem valor se o histórico for curto.',resumo:'Frases prontas com a previsão de cada unidade e o gargalo, no cenário escolhido.',passo1:'Defina para cada unidade a data em que ela precisa estar no ar. Com isso o sistema calcula o ritmo necessário.',metaGeral:'Meta de cards por dia útil no ar para o quadro todo. Vazio = usa o ritmo necessário para cumprir as datas.',planoBtxt:'Texto livre: o que será feito (reforço de equipe, hora extra, etc.) se o plano atrasar.',unid:'Unidade do curso (U1, U2…, PE). O número pequeno é cards no ar / total de cards.',restamC:'Cards da unidade que ainda não estão no ar.',dataNoAr:'Data limite para a unidade estar toda em PUBLICADO.',prev:'Quando a unidade fica toda no ar, no cenário escolhido, contando os cards das unidades anteriores primeiro.',sitC:'Compara a previsão com a data definida, em dias úteis.',passo2:'Meta diária de cada equipe (etapa). Compare com o ritmo real e veja quando a etapa termina.',equipe:'Equipe responsável por aquela etapa do fluxo.',meta:'Quantos cards por dia útil a equipe deve concluir nesta etapa. O número cinza é o ritmo necessário para cumprir as datas.',realD:'Cards que a equipe concluiu por dia útil, em média, na janela recente.',falta:'Cards ainda não publicados que não concluíram esta etapa.',naEtapa:'Cards parados nesta etapa agora (fila + em produção).',parados:'Cards na etapa há mais dias que o limite de "parado" configurado, sem movimentação.',termina:'Data em que a etapa zera o que falta, mantendo a meta da equipe.',sitE:'Ritmo real comparado com a meta da equipe.',realTab:'Quantos cards cada equipe concluiu em cada dia útil recente, e quantos foram ao ar. A média diária é o ritmo real.',semana:'Cards no ar acumulados por semana: realizado até hoje e previsto nos três cenários.',cfg:'Calendário (dias úteis, feriados, recessos), o que significa "no ar" e os fatores dos cenários.'};
const tip=k=>`<span class="tip" tabindex="0" data-t="${escapeHtml(TIPS[k])}">ⓘ</span>`;
Object.assign(TIPS,{entrega:'Data em que TODAS as unidades precisam estar no ar. Todos os gráficos e números se ajustam a ela. Você também pode definir uma data diferente para cada unidade na tabela de unidades.',ritAtual:'Ritmo do gargalo: a equipe mais lenta define quantos cards por dia o fluxo todo consegue entregar.',idealDia:'Cards por dia útil que precisam ser concluídos para bater a(s) data(s) de entrega.',prevGeral:'Quando todos os cards estarão no ar se o ritmo atual de cada equipe continuar. A equipe mais lenta define a data.',filaT:'Cards aguardando início nesta etapa (lista de espera).',prodT:'Cards sendo trabalhados agora nesta etapa.',feitosVs:'Barras = cards concluídos em cada dia. Linha tracejada = ideal por dia para bater a data. Verde = bateu o ideal, vermelho = ficou abaixo.',gargT:'Equipe com maior distância entre o ritmo atual e o ideal. É onde o fluxo está travando.',statusE:'Verde: ritmo ≥ ideal. Amarelo: entre 70% e 99% do ideal. Vermelho: abaixo de 70% ou sem saída.',progresso:'Cards já no ar / total da unidade.',prevAtual:'Quando a unidade fica pronta mantendo o ritmo atual de cada equipe.'});
const ST={ok:'Em dia',mid:'Atenção',bad:'Atrasado',none:'Sem meta',done:'Concluída'};
function svgLines(labels,series,H=230){
  const W=760,L=44,R=12,T=10,B=26,vals=series.flatMap(s=>s.data).filter(v=>v!=null),mx=Math.max(1,...vals),ys=v=>T+(H-T-B)*(1-v/mx),xs=i=>L+(W-L-R)*(labels.length<2?0:i/(labels.length-1));
  const step=Math.max(1,Math.ceil(labels.length/12)),ticks=[0,.25,.5,.75,1].map(t=>Math.round(mx*t));
  const path=s=>{let d='',pen=false;s.data.forEach((v,i)=>{if(v==null){pen=false;return;}d+=(pen?'L':'M')+xs(i).toFixed(1)+' '+ys(v).toFixed(1);pen=true;});return d;};
  return `<svg viewBox="0 0 ${W} ${H}" class="plan-svg" role="img">${ticks.map(t=>`<line x1="${L}" x2="${W-R}" y1="${ys(t)}" y2="${ys(t)}" stroke="#e6e9f0"/><text x="${L-6}" y="${ys(t)+3}" text-anchor="end" font-size="10" fill="#889">${num(t)}</text>`).join('')}${labels.map((l,i)=>i%step?'':`<text x="${xs(i)}" y="${H-8}" text-anchor="middle" font-size="10" fill="#889">${l}</text>`).join('')}${series.map(s=>`<path d="${path(s)}" fill="none" stroke="${s.color}" stroke-width="2.4" pathLength="1" ${s.dash?'stroke-dasharray="6 4"':'class="draw"'} stroke-linejoin="round"/>${s.data.map((v,i)=>v==null||(s.dash&&i>0)?'':`<circle cx="${xs(i).toFixed(1)}" cy="${ys(v).toFixed(1)}" r="4" fill="${s.color}"/>`).join('')}`).join('')}</svg><div class="plan-leg">${series.map(s=>`<span><i style="background:${s.color}"></i>${s.name}</span>`).join('')}</div>`;
}
function renderPlan(){
  const root=el('planRoot');if(!root)return;
  if(state.profile!=='v2'){root.innerHTML='<article class="panel"><p class="rl-hint">O planejamento usa o formato do 2027/1. Selecione o semestre <b>2027/1</b> no topo.</p></article>';return;}
  const q=planUI.q||'Conteúdo',p=planQuadro(q),rt=p.rates,qc=p.qc,hoje=new Date(),team=planUI.team||'noar';
  const dd=d=>d?d.toLocaleDateString('pt-BR'):'—',pill=(c,t)=>`<span class="pl-pill pl-${c}">${t}</span>`;
  const dueU=p.units.filter(x=>x.due&&x.cum>0),dueAll=p.units.filter(x=>x.due).map(x=>x.due).sort().pop(),ovr=p.ovr;
  const idealNo=p.required>0&&Number.isFinite(p.required)?p.required:(rt.ideal||null);
  const pctDone=p.tot?Math.round(100*p.doneN/p.tot):0,gar=p.bn.find(b=>b.worst),late=dueU.filter(x=>x.stuck||(x.dA!=null&&x.dA>0));
  const sit=!dueU.length?['none','Defina a entrega']:late.length?['bad',`${late.length} unidade(s) em risco`]:['ok','No prazo'];
  const uSit=x=>x.cum<=0?pill('ok','No ar'):!x.due?pill('none','Sem data'):x.stuck?pill('bad','Parada'):x.dA==null?pill('none','—'):x.dA>0?pill('bad','Atrasa '+x.dA+' d.u.'):pill('ok',x.dA===0?'No prazo':'Folga '+(-x.dA)+' d.u.');
  const reads=[];
  reads.push(`Hoje há <b>${num(p.doneN)} de ${num(p.tot)}</b> cards no ar (${pctDone}%). ${ovr.stuck?'<span class="pl-late">Há equipe sem concluir nada no período — a previsão de término não pode ser calculada.</span>':ovr.pA?`No ritmo atual, tudo estará no ar em <b>${dd(ovr.pA)}</b>.`:''}`);
  if(dueAll&&idealNo)reads.push(`Para entregar até <b>${dd(PD(dueAll))}</b>, o ideal é <b>${f1(idealNo)} cards por dia útil</b>${ovr.rate!=null?`; o ritmo atual do fluxo é <b>${f1(ovr.rate)}</b>`:''}.`);
  else reads.push('Informe a <b>data de entrega</b> acima para ver o ideal por dia e a situação de cada equipe.');
  if(gar)reads.push(`<b>Maior gargalo: ${escapeHtml(gar.label)}</b> — ${num(gar.fila)} na fila, conclui ${f1(gar.rit)}/dia${gar.ideal?` (ideal ${f1(gar.ideal)})`:''}. ${gar.seg.length?'Impacta: '+escapeHtml(gar.seg.join(', '))+'.':''}`);
  const kpi=(l,v,s,t,c='')=>`<div class="${c}"><small>${l} ${t?tip(t):''}</small><b>${v}</b><span>${s}</span></div>`;
  const wks=p.weeks;
  const chart=wks.length&&(idealNo||ovr.rate!=null)?svgLines(wks.map(w=>fd(w.s)),[{name:'Realizado',color:'#1f6feb',data:wks.map(w=>w.real)},{name:'Ideal para a data',color:'#2f9e67',data:wks.map(w=>w.p.ideal),dash:1},{name:'Ritmo atual',color:'#d33',data:wks.map(w=>w.p.atual),dash:1}]):'<p class="rl-hint">Informe a data de entrega para ver a curva.</p>';
  // feitos por dia vs ideal
  const days=[...p.daily].reverse(),tb=team==='noar'?null:p.bn.find(b=>b.key===team),val=r=>team==='noar'?r.noAr:r.st[team],idl=team==='noar'?idealNo:(tb&&tb.ideal),mxd=Math.max(1,idl||0,...days.map(val));
  const bars=`<div class="plan-bars">${idl?`<i class="plan-ideal" style="bottom:${100*idl/mxd}%"><em>ideal ${f1(idl)}</em></i>`:''}${days.map(r=>{const v=val(r),good=idl?v>=idl:true;return `<div class="pb"><span class="pbv">${v}</span><div class="pbar ${idl?(good?'g':'r'):'n'}" style="height:${100*v/mxd}%"></div><small>${r.d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})}</small></div>`;}).join('')}</div>`;
  const tchips=`<div class="plan-tabs sm"><button data-pa="team" data-v="noar" class="${team==='noar'?'on':''}">No ar</button>${p.bn.map(b=>`<button data-pa="team" data-v="${b.key}" class="${team===b.key?'on':''}">${escapeHtml(b.label)}</button>`).join('')}</div>`;
  const teamRows=p.bn.map(b=>`<tr class="st-${b.st}"><td><b>${escapeHtml(b.label)}</b>${b.worst?' <span class="pl-pill pl-bad">▲ Maior gargalo</span>':''}</td><td>${num(b.fila)}</td><td>${num(b.prod)}</td><td><b>${f1(b.rit)}</b></td><td>${b.ideal?f1(b.ideal):'—'}</td><td class="pl-cmp">${b.ideal?`<div class="cmp"><i class="c-${b.st}" style="width:${Math.min(100,100*b.rit/b.ideal)}%"></i></div><small>${Math.round(100*b.rit/b.ideal)}% do ideal</small>`:'—'}</td><td>${num(b.falta)}</td><td>${b.falta<=0?'—':b.pr?dd(b.pr):(b.rit>0?'—':'sem saída')}</td><td>${pill(b.st,ST[b.st])}</td></tr>`).join('');
  const unitRows=p.units.map(x=>`<tr><td><b>${x.u}</b></td><td class="pl-cmp"><div class="cmp"><i class="c-ok" style="width:${x.total?100*x.done/x.total:0}%"></i></div><small>${num(x.done)}/${num(x.total)}</small></td><td>${num(x.rem)}</td><td><input type="date" data-d="${p.qk}|${x.u}" value="${x.own}" title="Em branco usa a entrega geral"></td><td>${x.cum<=0?'—':x.stuck?'indefinida':dd(x.pA)}</td><td>${uSit(x)}</td></tr>`).join('');
  const c=PLAN.calendario,wd=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
  const lst=(k,cols,blank)=>`<table class="rl"><thead><tr>${cols.map(x=>`<th>${x[1]}</th>`).join('')}<th></th></tr></thead><tbody>${c[k].map((r,i)=>`<tr>${cols.map(([f,,t])=>`<td><input ${t==='d'?'type="date"':''} data-l="${k}" data-i="${i}" data-k="${f}" value="${escapeHtml(r[f]||'')}"></td>`).join('')}<td class="rl-act"><button data-pa="del" data-l="${k}" data-i="${i}">✕</button></td></tr>`).join('')}</tbody></table><button class="outline-btn" data-pa="add" data-l="${k}" data-b='${JSON.stringify(blank)}'>+ Adicionar</button>`;
  const CNm={ideal:'Ideal',desvio:'Com desvio',planoB:'Plano B'},cellP=(x,k)=>x.cum<=0?'no ar':x.p[k]?dd(x.p[k]):'—';
  root.innerHTML=`<article class="panel"><div class="panel-head"><div><h2>Planejamento — ${escapeHtml((SEMESTERS.find(s=>s.id===state.semester)||{}).label||'')}</h2><p>Escopo: ${p.lv?`<b>${escapeHtml(p.lv)}</b>`:'<span class="pl-late">todos os níveis misturados — escolha o Nível nos filtros acima</span>'} · ${num(state.filtered.length)} cards considerados. As datas de entrega ficam salvas por quadro e nível.</p></div></div>
  <div class="rl-bar"><div class="plan-tabs">${['Conteúdo','Vídeo'].map(x=>`<button data-pa="tab" data-v="${x}" class="${x===q?'on':''}">${x}</button>`).join('')}</div><span class="plan-sp"></span><label class="plan-eg">Data de entrega ${tip('entrega')} <input type="date" data-eg="${p.qk}" value="${qc.entregaGeral||''}"></label></div>
  <div class="plan-kpis"><div class="k-${sit[0]}"><small>Situação ${tip('sit')}</small><b>${sit[1]}</b><span>${dueU.length?dd(PD(dueAll))+' · entrega':'sem data de entrega'}</span></div>${kpi('No ar',pctDone+'%',`${num(p.doneN)} de ${num(p.tot)} cards`,'noAr')}${kpi('Previsão de término',ovr.stuck?'indefinida':dd(ovr.pA),'no ritmo atual','prevGeral')}${kpi('Ritmo atual',ovr.rate!=null?f1(ovr.rate):'—','cards/dia (gargalo)','ritAtual')}${kpi('Ideal por dia',idealNo?f1(idealNo):'—','para bater a entrega','idealDia')}</div></article>
  <article class="panel plan-card"><h3>Curva até a entrega — acumulado de cards no ar ${tip('semana')}</h3>${chart}<ul class="plan-read">${reads.map(x=>`<li>${x}</li>`).join('')}</ul></article>
  <article class="panel plan-card"><h3>Equipes — fila, ritmo e projeção ${tip('passo2')}</h3><div class="table-scroll"><table class="rl plan-teams"><thead><tr><th>Equipe</th><th>Fila ${tip('filaT')}</th><th>Em produção ${tip('prodT')}</th><th>Concluídos/dia ${tip('realD')}</th><th>Ideal/dia ${tip('idealDia')}</th><th>Ritmo vs ideal</th><th>Falta passar ${tip('falta')}</th><th>Termina (ritmo atual) ${tip('termina')}</th><th>Status ${tip('statusE')}</th></tr></thead><tbody>${teamRows}</tbody></table></div><p class="rl-hint">Verde = em dia · amarelo = atenção · vermelho = atrasado. ▲ marca o maior gargalo ${tip('gargT')}</p></article>
  <article class="panel plan-card"><h3>Feitos por dia × ideal por dia ${tip('feitosVs')}</h3>${tchips}${bars}</article>
  <article class="panel plan-card"><h3>Unidades — progresso e previsão ${tip('prevAtual')}</h3><div class="table-scroll"><table class="rl"><thead><tr><th>Unidade</th><th>Progresso ${tip('progresso')}</th><th>Restam</th><th>Entrega ${tip('dataNoAr')}</th><th>Previsão (ritmo atual)</th><th>Situação</th></tr></thead><tbody>${unitRows}</tbody></table></div></article>
  <article class="panel plan-card"><details class="plan-cfg"><summary>Ajustes avançados e cenários ${tip('cfg')}</summary>
  <div class="rl-form plan-q" style="max-width:none"><label>Meta geral (cards/dia útil no ar) ${tip('metaGeral')}<input type="number" min="0" step="0.1" data-q="${p.qk}" data-f="metaDia" value="${qc.metaDia??''}" placeholder="${idealNo?f1(idealNo):''}"></label><label>Plano B (o que será feito se atrasar) ${tip('planoBtxt')}<textarea rows="2" data-q="${p.qk}" data-f="planoB">${escapeHtml(qc.planoB||'')}</textarea></label></div>
  <h3>Meta própria por equipe (opcional — vazio usa o ideal calculado)</h3><div class="rl-form" style="max-width:none;grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">${p.bn.map(b=>`<label>${escapeHtml(b.label)}<input type="number" min="0" step="0.1" data-q="${p.qk}" data-me="${b.key}" value="${b.meta??''}" placeholder="${b.need>0&&Number.isFinite(b.need)?f1(b.need):''}"></label>`).join('')}</div>
  <h3>Cenários (a partir da meta/ideal) ${tip('cenario')}</h3><div class="table-scroll"><table class="rl"><thead><tr><th>Unidade</th>${Object.keys(CNm).map(k=>`<th>${CNm[k]} (${f1(rt[k])}/dia) ${tip(k)}</th>`).join('')}</tr></thead><tbody>${p.units.map(x=>`<tr><td><b>${x.u}</b></td>${Object.keys(CNm).map(k=>`<td>${cellP(x,k)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <h3>Real — cards por dia ${tip('realTab')}</h3><div class="table-scroll"><table class="bi-table"><thead><tr><th>Dia</th><th>No ar</th>${p.dkeys.map(s=>`<th>${escapeHtml(s.label)}</th>`).join('')}</tr></thead><tbody>${p.daily.map(r=>`<tr><td>${r.d.toLocaleDateString('pt-BR',{weekday:'short',day:'2-digit',month:'2-digit'})}</td><td><b>${r.noAr}</b></td>${p.dkeys.map(s=>`<td>${r.st[s.key]}</td>`).join('')}</tr>`).join('')}<tr class="bi-total"><td><b>Média/dia</b></td><td><b>${f1(p.daily.reduce((n,r)=>n+r.noAr,0)/(p.daily.length||1))}</b></td>${p.dkeys.map(s=>`<td><b>${f1(p.daily.reduce((n,r)=>n+r.st[s.key],0)/(p.daily.length||1))}</b></td>`).join('')}</tr></tbody></table></div>
  <h3>Semana a semana</h3><div class="table-scroll"><table class="bi-table"><thead><tr><th>Semana</th><th>Dias úteis</th><th>Realizado</th><th>Ideal</th><th>Com desvio</th><th>Plano B</th><th>Ritmo atual</th></tr></thead><tbody>${wks.map(w=>`<tr><td>${fd(w.s)} – ${fd(w.e)}</td><td>${w.ut}</td><td>${w.real==null?'—':num(w.real)}</td>${['ideal','desvio','planoB','atual'].map(k=>`<td>${w.p[k]==null?'—':num(Math.round(w.p[k]))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <h3>Calendário e parâmetros</h3><div class="rl-form" style="max-width:none"><div><b>Dias úteis</b><div class="rl-bar">${[1,2,3,4,5,6,0].map(d=>`<label class="rl-chk"><input type="checkbox" data-wd="${d}" ${c.diasUteis.includes(d)?'checked':''}> ${wd[d]}</label>`).join('')}</div></div>
  <div><b>Feriados</b>${lst('feriados',[['data','Data','d'],['nome','Nome']],{data:'',nome:''})}</div><div><b>Recessos (período)</b>${lst('recessos',[['de','De','d'],['ate','Até','d'],['nome','Nome']],{de:'',ate:'',nome:''})}</div>
  <label>Lista que significa "no ar" (regex, sem acento/MAIÚSCULAS)<input data-g="noArLista" value="${escapeHtml(PLAN.noArLista)}"></label>
  <label>Etapa final do Conteúdo (chave)<input data-g="etapaFinal.Conteúdo" value="${escapeHtml(PLAN.etapaFinal['Conteúdo'])}"></label><label>Etapa final do Vídeo (chave)<input data-g="etapaFinal.Vídeo" value="${escapeHtml(PLAN.etapaFinal['Vídeo'])}"></label>
  <label>Janela do ritmo real (dias úteis)<input type="number" data-g="ritmo.janelaDiasUteis" value="${PLAN.ritmo.janelaDiasUteis}"></label><label>Mínimo de dias com entrega para confiar no ritmo real<input type="number" data-g="ritmo.minDiasComEntrega" value="${PLAN.ritmo.minDiasComEntrega}"></label><label>Card parado após (dias sem movimento)<input type="number" data-g="ritmo.paradoDias" value="${PLAN.ritmo.paradoDias}"></label>
  <label>Cenário "com desvio": fator sobre a meta<input type="number" step="0.05" data-g="cenarios.desvio" value="${PLAN.cenarios.desvio}"></label><label>Cenário "plano B": fator sobre a meta<input type="number" step="0.05" data-g="cenarios.planoB" value="${PLAN.cenarios.planoB}"></label></div>
  <div class="rl-bar"><span class="rl-hint">Fonte: ${escapeHtml(planUI.source)}${planUI.dirty?' · rascunho local não baixado':''}</span><button class="outline-btn" data-pa="download">Baixar planejamento.json</button><button class="outline-btn" data-pa="import">Importar…</button><button class="outline-btn" data-pa="discard">Descartar rascunho local</button><input type="file" id="plFile" accept=".json" hidden></div></details></article>`;
}
function wirePlan(){
  const box=document.createElement('div');box.id='tipBox';document.body.appendChild(box);let pin=null;
  const show=t=>{box.textContent=t.dataset.t;box.style.display='block';const r=t.getBoundingClientRect(),w=box.offsetWidth;box.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';const below=r.bottom+box.offsetHeight+10<innerHeight;box.style.top=(below?r.bottom+6:r.top-box.offsetHeight-6)+'px';};
  const hide=()=>{box.style.display='none';pin=null;};
  document.addEventListener('mouseover',e=>{const t=e.target.closest&&e.target.closest('.tip');if(t&&!pin)show(t);});
  document.addEventListener('mouseout',e=>{if(e.target.closest&&e.target.closest('.tip')&&!pin)hide();});
  document.addEventListener('focusin',e=>{const t=e.target.closest&&e.target.closest('.tip');if(t)show(t);});
  document.addEventListener('focusout',e=>{if(e.target.closest&&e.target.closest('.tip'))hide();});
  document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.tip');if(t){e.preventDefault();e.stopPropagation();if(pin===t)hide();else{pin=t;show(t);}}else if(pin)hide();},true);
  const root=el('planRoot');
  root.addEventListener('change',ev=>{
    const t=ev.target,s=planSem();let ok=true;
    if(t.id==='plFile'){const f=t.files[0];if(!f)return;const fr=new FileReader();fr.onload=()=>{try{PLAN=deepMerge(JSON.parse(JSON.stringify(PLAN_DEFAULT)),JSON.parse(fr.result));planSave();renderPlan();showToast('Planejamento importado');}catch(e){showToast('Arquivo inválido: '+e.message);}};fr.readAsText(f);return;}
    if(t.dataset.d){if(t.value)s.datas[t.dataset.d]=t.value;else delete s.datas[t.dataset.d];}
    else if(t.dataset.eg){const qq=s.quadros[t.dataset.eg]||(s.quadros[t.dataset.eg]={});qq.entregaGeral=t.value;}
    else if(t.dataset.me){const q=s.quadros[t.dataset.q]||(s.quadros[t.dataset.q]={});(q.metasEtapa=q.metasEtapa||{})[t.dataset.me]=t.value===''?null:+t.value;}
    else if(t.dataset.q){const q=s.quadros[t.dataset.q]||(s.quadros[t.dataset.q]={});q[t.dataset.f]=t.dataset.f==='metaDia'?(t.value===''?null:+t.value):t.value;}
    else if(t.dataset.g){const p=t.dataset.g.split('.'),k=p.pop(),o=p.reduce((a,x)=>a[x],PLAN);o[k]=t.type==='number'?+t.value:t.value;}
    else if(t.dataset.wd!==undefined){const d=+t.dataset.wd,a=PLAN.calendario.diasUteis;PLAN.calendario.diasUteis=t.checked?[...new Set([...a,d])]:a.filter(x=>x!==d);}
    else if(t.dataset.l){PLAN.calendario[t.dataset.l][+t.dataset.i][t.dataset.k]=t.value;}
    else ok=false;
    if(ok){planSave();renderPlan();}
  });
  root.addEventListener('click',ev=>{
    const b=ev.target.closest('button[data-pa]');if(!b)return;const a=b.dataset.pa;
    if(a==='tab'){planUI.q=b.dataset.v;planUI.team='noar';renderPlan();}
    else if(a==='team'){planUI.team=b.dataset.v;renderPlan();}
    else if(a==='cen'){planUI.cen=b.dataset.v;renderPlan();}
    else if(a==='add'){PLAN.calendario[b.dataset.l].push(JSON.parse(b.dataset.b));planSave();renderPlan();}
    else if(a==='del'){PLAN.calendario[b.dataset.l].splice(+b.dataset.i,1);planSave();renderPlan();}
    else if(a==='download'){const o=JSON.parse(JSON.stringify(PLAN));o.atualizado=new Date().toISOString();const x=document.createElement('a');x.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:'application/json'}));x.download='planejamento.json';x.click();URL.revokeObjectURL(x.href);showToast('Baixado. Substitua planejamento.json no repositório.');}
    else if(a==='import')el('plFile').click();
    else if(a==='discard'){try{localStorage.removeItem('planDraft');}catch{}planUI.dirty=false;loadPlan().then(renderPlan);}
  });
}

// ==============================
// INCONSISTÊNCIAS DO TRELLO
// ==============================
const INC={
  toleranciaFuturoMin:10,      // data fim/início depois de "agora" + X min = erro
  sobreposicaoMinMin:5,        // sobreposição mínima (min) entre dois horários da mesma pessoa
  duracaoMinMin:5,             // ignora intervalos menores que X min (cliques em lote)
  maxHorasMesmoDia:14,         // intervalos maiores que isso não entram na checagem de sobreposição
  toleranciaOrdemMin:5,
  ignoraSalto:['V EDT EXT','V LIB VALID','V AGUARD GRAV','AGUARD CONT','PENDÊNCIA','EXTRA 01','EXTRA 02'],
  ordemEtapas:{'Conteúdo':['QUAL1','QUAL2','DI','REV','DG','WEB'],'Vídeo':['V ROTEIRO','V GRAVAÇÃO','V EDT','V QUAL 2']},
  ordemRigida:{'Conteúdo':true,'Vídeo':false}
};
const INC_TIPOS={
  data_futura:{nome:'Data no futuro',grav:'Alta',desc:'Início ou fim preenchido com data/hora que ainda não aconteceu.'},
  fim_antes_inicio:{nome:'Fim antes do início',grav:'Alta',desc:'A data de conclusão é anterior à data de início da mesma etapa.'},
  sobreposicao:{nome:'Horários sobrepostos',grav:'Alta',desc:'A mesma pessoa aparece com dois horários que se cruzam no mesmo dia (ex.: 08:46–10:50 e 10:41–12:35).'},
  sem_inicio:{nome:'Conclusão sem início',grav:'Média',desc:'Tem data de conclusão, mas não tem data de início na etapa.'},
  sem_fim:{nome:'Etapa passou sem conclusão',grav:'Média',desc:'A etapa tem início, mas não tem data de conclusão, e o card já avançou para etapas seguintes ou foi finalizado.'},
  etapa_sem_datas:{nome:'Etapa pulada (sem datas)',grav:'Média',desc:'O card tem datas em etapas seguintes, mas nenhuma data nesta etapa.'},
  sem_responsavel:{nome:'Datas sem responsável',grav:'Média',desc:'Etapa com data de início/conclusão, mas sem responsável preenchido.'},
  etapa_atual_sem_inicio:{nome:'Card na etapa sem data de início',grav:'Média',desc:'O card está na lista de uma etapa em produção, mas a data de início dela não foi preenchida.'},
  ordem_invertida:{nome:'Etapas fora de ordem',grav:'Baixa',desc:'Uma etapa começou antes de a etapa anterior ser concluída.'},
  conclusao_na_etapa:{nome:'Conclusão preenchida, card ainda na etapa',grav:'Baixa',desc:'O card continua na lista da etapa em produção, mas a data de conclusão já está preenchida.'}
};
const INC_ORD={sobreposicao:0,data_futura:1,fim_antes_inicio:2};
const incUI={tipo:'',pessoa:'',etapa:'',grav:'',limit:150,off:new Set()};
try{JSON.parse(localStorage.getItem('incOff')||'[]').forEach(x=>incUI.off.add(x));}catch{}
Object.entries(INC_TIPOS).forEach(([k,v])=>{TIPS['inc_'+k]=v.desc;});
Object.assign(TIPS,{incRegras:'Desmarque um tipo para ignorá-lo na análise. A escolha fica salva neste navegador.',incPessoa:'Quantidade de ocorrências por colaborador. Clique na linha para filtrar.'});
const TZ_BR='America/Sao_Paulo';
const brDT=d=>d?d.toLocaleString('pt-BR',{timeZone:TZ_BR,day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}).replace(', ',' '):'—';
const brD=d=>d?d.toLocaleDateString('pt-BR',{timeZone:TZ_BR,day:'2-digit',month:'2-digit',year:'numeric'}):'—';
const brT=d=>d?d.toLocaleTimeString('pt-BR',{timeZone:TZ_BR,hour:'2-digit',minute:'2-digit'}):'—';
const brDay=d=>d.toLocaleDateString('en-CA',{timeZone:TZ_BR});
function incCompute(){
  const out=[],now=new Date(),tolF=INC.toleranciaFuturoMin*60000,sel=new Set(state.filtered);
  const add=(r,tipo,o)=>out.push({tipo,grav:INC_TIPOS[tipo].grav,quadro:r.__board,card:clean(r['Card Name']),url:clean(r['Card URL']),etapa:'',pessoa:'',detalhe:'',card2:'',url2:'',...o});
  for(const r of state.filtered){
    const ev=new Map(r.__events.map(e=>[e.key,e])),ord=INC.ordemEtapas[r.__board]||[],fin=isFinished(r);
    for(const e of r.__events){
      const who=e.person||'';
      if(e.start&&e.start>new Date(now.getTime()+tolF))add(r,'data_futura',{etapa:e.label,pessoa:who,detalhe:`Início em ${brDT(e.start)}, mas agora é ${brDT(now)}`,data:e.start});
      if(e.end&&e.end>new Date(now.getTime()+tolF))add(r,'data_futura',{etapa:e.label,pessoa:who,detalhe:`Fim em ${brDT(e.end)}, mas agora é ${brDT(now)}`,data:e.end});
      if(e.start&&e.end&&e.end<e.start)add(r,'fim_antes_inicio',{etapa:e.label,pessoa:who,detalhe:`Início: ${brDT(e.start)} · Fim: ${brDT(e.end)}`,data:e.start});
      if(!e.start&&e.end)add(r,'sem_inicio',{etapa:e.label,pessoa:who,detalhe:`Conclusão em ${brDT(e.end)} sem data de início`,data:e.end});
      if(!e.wait&&(e.start||e.end)&&!who)add(r,'sem_responsavel',{etapa:e.label,detalhe:`${e.start?'Início '+brDT(e.start):''}${e.start&&e.end?' · ':''}${e.end?'Fim '+brDT(e.end):''} sem responsável`,data:e.start||e.end});
    }
    ord.forEach((k,i)=>{
      if(INC.ignoraSalto.includes(k))return;
      const e=ev.get(k),has=e&&(e.start||e.end),lbl=(STAGE_MAP.find(s=>s.key===k)||{}).label||k;
      const later=ord.slice(i+1).some(x=>{const y=ev.get(x);return y&&(y.start||y.end);});
      if(later&&!has)add(r,'etapa_sem_datas',{etapa:lbl,detalhe:'Há datas em etapas seguintes, mas nenhuma nesta etapa'});
      else if(e&&e.start&&!e.end&&(later||fin))add(r,'sem_fim',{etapa:lbl,pessoa:e.person,detalhe:`Início ${brDT(e.start)}, sem data de conclusão (card já avançou)`,data:e.start});
      if(INC.ordemRigida[r.__board]&&i>0){const p=ev.get(ord[i-1]);if(p&&p.end&&e&&e.start&&e.start<new Date(p.end.getTime()-INC.toleranciaOrdemMin*60000)){const pl=(STAGE_MAP.find(s=>s.key===ord[i-1])||{}).label;add(r,'ordem_invertida',{etapa:lbl,pessoa:e.person,detalhe:`${lbl} começou em ${brDT(e.start)}, antes de ${pl} concluir (${brDT(p.end)})`,data:e.start});}}
    });
    const cur=r.__current;
    if(!fin&&cur&&cur.def&&(cur.mode==='Produção'||cur.mode==='Validação')){
      if(!cur.start)add(r,'etapa_atual_sem_inicio',{etapa:cur.def.label,pessoa:cur.person,detalhe:`Card está em “${cur.list}” mas ${cur.def.start} está vazio`});
      if(cur.mode==='Produção'&&cur.end)add(r,'conclusao_na_etapa',{etapa:cur.def.label,pessoa:cur.person,detalhe:`Card em “${cur.list}” com conclusão em ${brDT(cur.end)}`,data:cur.end});
    }
  }
  // sobreposição de horários (mesma pessoa, mesmo dia)
  const g=new Map(),minD=INC.duracaoMinMin*60000,maxD=INC.maxHorasMesmoDia*3600000;
  for(const r of state.data)for(const e of r.__events){
    if(e.wait||!e.start||!e.end||e.end<=e.start)continue;const d=e.end-e.start;if(d<minD||d>maxD||brDay(e.start)!==brDay(e.end))continue;
    splitPeople(e.person).forEach(p=>{const k=norm(p)+'|'+brDay(e.start);(g.get(k)||g.set(k,[]).get(k)).push({p,r,e});});
  }
  const minO=INC.sobreposicaoMinMin*60000;
  g.forEach(list=>{if(list.length<2)return;list.sort((a,b)=>a.e.start-b.e.start);
    for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length&&list[j].e.start<list[i].e.end;j++){
      const A=list[i],B=list[j],ov=Math.min(A.e.end,B.e.end)-B.e.start;if(ov<minO)continue;
      if(A.r===B.r&&A.e.key===B.e.key)continue;
      if(!sel.has(A.r)&&!sel.has(B.r))continue;
      out.push({tipo:'sobreposicao',grav:'Alta',quadro:A.r.__board,card:clean(A.r['Card Name']),url:clean(A.r['Card URL']),card2:clean(B.r['Card Name']),url2:clean(B.r['Card URL']),etapa:A.e.label===B.e.label?A.e.label:`${A.e.label} vs ${B.e.label}`,pessoa:A.p,detalhe:`Data: ${brD(A.e.start)} · Horários: ${brT(A.e.start)} | ${brT(A.e.end)} vs ${brT(B.e.start)} | ${brT(B.e.end)} (${Math.round(ov/60000)} min em comum)`,data:A.e.start});
    }});
  const key=x=>x.pessoa?x.pessoa:'';
  out.forEach(x=>{if(!x.pessoa)x.pessoa='';});
  out.sort((a,b)=>({Alta:0,Média:1,Baixa:2}[a.grav]-{Alta:0,Média:1,Baixa:2}[b.grav])||(INC_ORD[a.tipo]??9)-(INC_ORD[b.tipo]??9)||(b.data||0)-(a.data||0));
  return out;
}
function renderInc(){
  const root=el('incRoot');if(!root)return;
  if(!state.data.length){root.innerHTML='<article class="panel"><p class="rl-hint">Carregue os dados do Trello para analisar.</p></article>';return;}
  const all=incCompute().filter(x=>!incUI.off.has(x.tipo)),P=x=>x.pessoa||'(sem responsável)';
  const flt=all.filter(x=>(!incUI.tipo||x.tipo===incUI.tipo)&&(!incUI.grav||x.grav===incUI.grav)&&(!incUI.pessoa||P(x)===incUI.pessoa)&&(!incUI.etapa||x.etapa===incUI.etapa));
  const cards=new Set(all.map(x=>x.url||x.card)),total=state.filtered.length||1;
  const byTipo=countBy(all,x=>x.tipo),cnt=Object.fromEntries(byTipo.map(([k,v])=>[k,v]));
  const grav=g=>all.filter(x=>x.grav===g).length,pessoas=new Set(all.map(P));
  const kpi=(l,v,s,c='')=>`<div class="${c}"><small>${l}</small><b>${v}</b><span>${s}</span></div>`;
  const pill=g=>`<span class="pl-pill ${g==='Alta'?'pl-bad':g==='Média'?'pl-mid':'pl-none'}">${g}</span>`;
  const tb=new Map();all.forEach(x=>{const k=P(x),o=tb.get(k)||{Alta:0,Média:0,Baixa:0,t:0};o[x.grav]++;o.t++;tb.set(k,o);});
  const ranking=[...tb.entries()].sort((a,b)=>b[1].t-a[1].t).slice(0,12);
  const etapas=unique(all.map(x=>x.etapa)),pes=unique(all.map(P));
  const shown=flt.slice(0,incUI.limit);
  const link=(t,u)=>u?`<a href="${escapeHtml(u)}" target="_blank" rel="noopener">${escapeHtml(t)}</a>`:escapeHtml(t);
  root.innerHTML=`<article class="panel"><div class="panel-head"><div><h2>Inconsistências no Trello</h2><p>Erros de preenchimento feitos pelos colaboradores. Analisando <b>${num(state.filtered.length)}</b> cards (use os filtros acima para recortar). Horários em Brasília.</p></div></div>
  <div class="plan-kpis">${kpi('Ocorrências',num(all.length),'no recorte',all.length?'k-bad':'k-ok')}${kpi('Cards afetados',num(cards.size),`${Math.round(100*cards.size/total)}% dos cards`)}${kpi('Colaboradores',num(pessoas.size),'com ocorrência')}${kpi('Gravidade alta',num(grav('Alta')),'corrigir primeiro',grav('Alta')?'k-bad':'k-ok')}${kpi('Média / Baixa',`${num(grav('Média'))} / ${num(grav('Baixa'))}`,'ajustes de rotina')}</div>
  <div class="inc-chips">${Object.entries(INC_TIPOS).filter(([k])=>!incUI.off.has(k)).map(([k,v])=>`<button data-ic="${k}" class="${incUI.tipo===k?'on':''}">${v.nome} <b>${num(cnt[k]||0)}</b>${tip('inc_'+k)}</button>`).join('')}</div>
  <details class="plan-cfg"><summary>Tipos analisados ${tip('incRegras')}</summary><div class="inc-rules">${Object.entries(INC_TIPOS).map(([k,v])=>`<label class="rl-chk"><input type="checkbox" data-ir="${k}" ${incUI.off.has(k)?'':'checked'}> ${v.nome}</label>`).join('')}</div></details></article>
  <article class="panel plan-card"><h3>Por colaborador ${tip('incPessoa')}</h3>${ranking.length?`<div class="table-scroll"><table class="rl inc-rank"><thead><tr><th>Colaborador</th><th>Alta</th><th>Média</th><th>Baixa</th><th>Total</th></tr></thead><tbody>${ranking.map(([n,o])=>`<tr data-ip="${escapeHtml(n)}" class="${incUI.pessoa===n?'sel':''}"><td><b>${escapeHtml(n)}</b></td><td>${o.Alta||'—'}</td><td>${o['Média']||'—'}</td><td>${o.Baixa||'—'}</td><td><b>${o.t}</b></td></tr>`).join('')}</tbody></table></div>`:'<p class="rl-hint">Nenhuma ocorrência. Tudo certo no recorte atual.</p>'}</article>
  <article class="panel plan-card"><div class="rl-bar"><h3 style="margin:0">Ocorrências (${num(flt.length)})</h3><span class="plan-sp"></span>
  <select data-if="grav"><option value="">Gravidade: todas</option>${['Alta','Média','Baixa'].map(g=>`<option ${incUI.grav===g?'selected':''}>${g}</option>`).join('')}</select>
  <select data-if="pessoa"><option value="">Colaborador: todos</option>${pes.map(n=>`<option ${incUI.pessoa===n?'selected':''}>${escapeHtml(n)}</option>`).join('')}</select>
  <select data-if="etapa"><option value="">Etapa: todas</option>${etapas.map(n=>`<option ${incUI.etapa===n?'selected':''}>${escapeHtml(n)}</option>`).join('')}</select>
  ${(incUI.tipo||incUI.grav||incUI.pessoa||incUI.etapa)?'<button class="outline-btn" data-ia="clear">Limpar filtros</button>':''}<button class="outline-btn" data-ia="csv">Exportar CSV</button></div>
  ${shown.length?`<div class="table-scroll"><table class="rl inc-table"><thead><tr><th>Gravidade</th><th>Tipo</th><th>Card</th><th>Quadro</th><th>Etapa</th><th>Colaborador</th><th>O que está errado</th></tr></thead><tbody>${shown.map(x=>`<tr><td>${pill(x.grav)}</td><td>${INC_TIPOS[x.tipo].nome}</td><td>${link(x.card,x.url)}${x.card2?`<br><small>vs ${link(x.card2,x.url2)}</small>`:''}</td><td>${x.quadro}</td><td>${escapeHtml(x.etapa||'—')}</td><td>${escapeHtml(P(x))}</td><td>${escapeHtml(x.detalhe)}</td></tr>`).join('')}</tbody></table></div>${flt.length>shown.length?`<button class="outline-btn" data-ia="more">Mostrar mais (${num(flt.length-shown.length)} restantes)</button>`:''}`:'<p class="rl-hint">Nenhuma ocorrência neste filtro.</p>'}</article>`;
  root._flt=flt;
}
function wireInc(){
  const root=el('incRoot');
  root.addEventListener('click',ev=>{
    const c=ev.target.closest('[data-ic]'),p=ev.target.closest('[data-ip]'),a=ev.target.closest('[data-ia]');
    if(ev.target.closest('.tip'))return;
    if(c){incUI.tipo=incUI.tipo===c.dataset.ic?'':c.dataset.ic;incUI.limit=150;renderInc();}
    else if(p){incUI.pessoa=incUI.pessoa===p.dataset.ip?'':p.dataset.ip;incUI.limit=150;renderInc();}
    else if(a){
      if(a.dataset.ia==='clear'){incUI.tipo=incUI.grav=incUI.pessoa=incUI.etapa='';incUI.limit=150;renderInc();}
      else if(a.dataset.ia==='more'){incUI.limit+=300;renderInc();}
      else if(a.dataset.ia==='csv'){const rows=(root._flt||[]).map(x=>({Gravidade:x.grav,Tipo:INC_TIPOS[x.tipo].nome,Card:x.card,'Link':x.url,'Card (2)':x.card2,Quadro:x.quadro,Etapa:x.etapa,Colaborador:x.pessoa||'(sem responsável)','O que está errado':x.detalhe}));if(!rows.length)return showToast('Nada para exportar');downloadCsv(rows,'inconsistencias_trello.csv');}
    }
  });
  root.addEventListener('change',ev=>{
    const t=ev.target;
    if(t.dataset.if){incUI[t.dataset.if]=t.value;incUI.limit=150;renderInc();}
    else if(t.dataset.ir){t.checked?incUI.off.delete(t.dataset.ir):incUI.off.add(t.dataset.ir);try{localStorage.setItem('incOff',JSON.stringify([...incUI.off]));}catch{}if(incUI.tipo&&incUI.off.has(incUI.tipo))incUI.tipo='';renderInc();}
  });
}

function renderHome(){
  const d=state.data||[],set=(id,v)=>{const x=el(id);if(x)x.textContent=v;};
  set('homeTotal',d.length?num(d.length):'—');set('homeActive',d.length?num(d.filter(r=>r.__status==='Em andamento').length):'—');set('homeDone',d.length?num(d.filter(r=>isFinished(r)).length):'—');
  const u=(el('lastUpdate')?el('lastUpdate').textContent:'').replace(/^Última atualização:\s*/,'').split('·')[0].trim();set('homeUpdate',d.length&&u&&u!=='—'?u:'—');
}
function wireEvents(){
  document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)switchView(g.dataset.go);});
  el('csvFile').addEventListener('change',e=>loadCSVFile(e.target.files[0]));
  ['dragenter','dragover'].forEach(evt=>el('dropzone').addEventListener(evt,e=>{e.preventDefault();el('dropzone').classList.add('dragover')}));
  ['dragleave','drop'].forEach(evt=>el('dropzone').addEventListener(evt,e=>{e.preventDefault();el('dropzone').classList.remove('dragover')}));el('dropzone').addEventListener('drop',e=>loadCSVFile(e.dataTransfer.files[0]));
  document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>switchView(b.dataset.view)));
  document.querySelectorAll('#filtersGrid input, #filtersGrid select').forEach(inp=>inp.addEventListener(inp.type==='search'?'input':'change',debounce(applyFilters,inp.type==='search'?180:0)));
  el('resetFilters').addEventListener('click',resetFilters);el('toggleFilters').addEventListener('click',()=>{const g=el('filtersGrid');g.classList.toggle('hidden');el('toggleFilters').textContent=g.classList.contains('hidden')?'Expandir':'Recolher'});
  el('toggleSidebar').addEventListener('click',()=>{if(innerWidth<900)el('sidebar').classList.toggle('mobile-open');else el('sidebar').classList.toggle('collapsed')});
  el('pageSize').addEventListener('change',()=>{state.page=1;renderTable()});el('prevPage').addEventListener('click',()=>{state.page--;renderTable()});el('nextPage').addEventListener('click',()=>{state.page++;renderTable()});
  el('exportFiltered').addEventListener('click',exportFiltered);el('closeModal').addEventListener('click',()=>el('cardModal').close());el('cardModal').addEventListener('click',e=>{if(e.target===el('cardModal'))el('cardModal').close()});
  el('productivityStart').addEventListener('change',renderProductivity);el('productivityEnd').addEventListener('change',renderProductivity);
  el('selectAllPeople').addEventListener('click',()=>{el('productivityPeople').querySelectorAll('input').forEach(i=>i.checked=true);renderProductivity();});
  el('clearPeople').addEventListener('click',()=>{el('productivityPeople').querySelectorAll('input').forEach(i=>i.checked=false);renderProductivity();});
  el('exportProductivityData').addEventListener('click',exportProductivityData);el('exportProductivitySlide').addEventListener('click',exportProductivitySlide);
  wireQuickRanges();wireRules();wirePlan();wireInc();
  el('semSwitch').addEventListener('click',ev=>{const b=ev.target.closest('button[data-sem]');if(!b||b.dataset.sem===state.semester)return;resetFilters();loadSemester(b.dataset.sem);});
  el('toggleAvail').addEventListener('click',()=>{const p=el('availPanel');p.hidden=!p.hidden;el('toggleAvail').textContent=p.hidden?'Ver disponíveis na etapa':'Ocultar disponíveis';if(!p.hidden){renderAvail();p.scrollIntoView({behavior:'smooth',block:'nearest'});}});
  ['availStage','availLevel'].forEach(id=>el(id).addEventListener('change',()=>{if(id==='availLevel')el('availStage').dataset.n='';renderAvail();}));
  ['personStart','personEnd'].forEach(id=>el(id).addEventListener('change',renderPerson));
  el('personClear').addEventListener('click',()=>{el('personPeople').querySelectorAll('input').forEach(i=>i.checked=false);renderPerson();});
  el('personSearch').addEventListener('input',e=>{const q=norm(e.target.value);el('personPeople').querySelectorAll('.person-check').forEach(l=>l.style.display=l.dataset.n.includes(q)?'':'none');});
  el('opsFile').addEventListener('change',e=>opsLoadFile(e.target.files[0]));
  ['opsSearch','opsCategory','opsDemand','opsStatus','opsResponsible','opsPriority','opsStart','opsEnd'].forEach(id=>el(id).addEventListener(el(id).type==='search'?'input':'change',debounce(opsApplyFilters,el(id).type==='search'?180:0)));
  el('opsResetFilters').addEventListener('click',opsReset);el('opsExport').addEventListener('click',opsExportFiltered);
  el('opsPageSize').addEventListener('change',()=>{opsState.page=1;opsRenderTasksTable()});el('opsPrevPage').addEventListener('click',()=>{opsState.page--;opsRenderTasksTable()});el('opsNextPage').addEventListener('click',()=>{opsState.page++;opsRenderTasksTable()});
}

async function loadCSVFromUrl(src,label='dados.csv',sourceMode='server'){
  const sep=src.includes('?')?'&':'?',url=`${src}${sep}_=${Date.now()}`;const res=await fetch(url,{cache:'no-store'});if(!res.ok)throw new Error(`HTTP ${res.status}`);const text=await res.text();const modified=res.headers.get('Last-Modified');setLastUpdate(modified?new Date(modified):new Date(),sourceMode);Papa.parse(text,{header:true,skipEmptyLines:'greedy',complete:r=>onParsed(r.data,label,sourceMode),error:e=>{throw e;}});
}
const fetchCsv=src=>new Promise(async(res,rej)=>{try{const sep=src.includes('?')?'&':'?',r=await fetch(`${src}${sep}_=${Date.now()}`,{cache:'no-store'});if(!r.ok)throw new Error(`${src}: HTTP ${r.status}`);const text=await r.text(),m=r.headers.get('Last-Modified');Papa.parse(text,{header:true,skipEmptyLines:'greedy',complete:x=>res({rows:x.data,modified:m?new Date(m):new Date()}),error:rej});}catch(e){rej(e)}});
function renderSemSwitch(){el('semSwitch').innerHTML=SEMESTERS.map(s=>`<button type="button" data-sem="${s.id}" class="${s.id===state.semester?'on':''}">${s.label}</button>`).join('');}
async function loadSemester(id){
  const sem=SEMESTERS.find(s=>s.id===id)||SEMESTERS[0];
  state.semester=sem.id;state.profile=sem.profile;STAGE_MAP=sem.profile==='v2'?STAGE_MAP_V2:STAGE_MAP_V1;renderSemSwitch();
  const res=await Promise.allSettled(sem.sources.map(fetchCsv)),ok=res.filter(r=>r.status==='fulfilled').map(r=>r.value);
  if(!ok.length){el('dropzone').classList.remove('loaded');el('dropzone').querySelector('strong').textContent=`Dados de ${sem.label} não encontrados`;el('dropzone').querySelector('span').textContent=`Coloque ${sem.sources.join(' e ')} na mesma pasta do index.html.`;return;}
  setLastUpdate(new Date(Math.max(...ok.map(x=>x.modified.getTime()))),'server');
  onParsed(ok.flatMap(x=>x.rows),sem.sources.join(' + '),'server',sem.profile);
  const bad=res.filter(r=>r.status==='rejected');if(bad.length)showToast(`Fonte indisponível: ${bad.map(b=>b.reason?.message||'erro').join('; ')}`);
}
async function autoLoadData(){
  const p=new URLSearchParams(location.search),q=p.get('csv');
  if(q){try{state.profile='v1';await loadCSVFromUrl(q,q.split('/').pop()?.split('?')[0]||'dados.csv','server');}catch(e){console.warn('Falha no carregamento do CSV:',e);}return;}
  await loadSemester(state.semester||p.get('sem')||SEMESTERS[0].id);
}

Chart.defaults.font.family='Inter, system-ui, sans-serif';Chart.defaults.color='#696d77';
wireEvents();initAdmin();switchView("home");Promise.all([loadRules(),loadPlan()]).finally(()=>{autoLoadData();opsLoadFromUrl();});
// Recarrega dados.csv e operacoes.xlsx a cada 10 min para quem deixa o painel aberto
setInterval(async()=>{if(!rulesUI.dirty)await loadRules();autoLoadData();opsLoadFromUrl();},10*60*1000);
