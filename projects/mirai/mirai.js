// Interactive architecture: hover or focus lights a box and its links, click pins it.
// Without JavaScript the diagram and the panel's usage hint still render.
(() => {
  const graph = document.querySelector('#m-graph');
  if (!graph) return;
  // projects/mirai/en/ loads this same script; the page's lang picks the text.
  const EN = document.documentElement.lang === 'en';
  const MINE = EN ? 'Mine' : '내 담당', TEAM = EN ? 'Teammate' : '팀원', BOTH = EN ? 'Co-built' : '함께 만듦', EXT = EN ? 'External' : '외부 서비스';
  const MADE = EN ? 'What I built' : '만든 것';
  const KO_D = {
    c1: { title: '방문자 · 회원 화면', owner: MINE, what: 'CCIFJ 공개 사이트를 저장한 사본(791페이지)에 AI 개요·채팅·My Page를 추가한 화면', made: '원본 HTML은 건드리지 않고 응답할 때 Mirai 스크립트를 삽입하고, 로그인·가입 폼을 회원 API에 연결', why: '실제 TYPO3 사이트에도 스크립트 한 줄로 붙일 수 있다는 걸 보여주려고' },
    c2: { title: '직원 워크스페이스', owner: MINE, what: '승인·매칭 검토·CRM·자료실·인사이트를 한곳에서 보는 직원 화면 (4개 언어)', made: '두 직원 화면을 /admin/ 하나로 합치고, Odoo 16 CRM 구조를 리버스 엔지니어링해 유사한 화면·레코드 흐름과 행사 캘린더를 직접 구현', why: '직원이 기존에 쓰던 Odoo와 비슷한 환경에서 에이전트 결과를 검토하고 승인하도록' },
    c3: { title: 'WhatsApp', owner: TEAM, what: '회원이 WhatsApp으로 물으면 홈페이지와 같은 A1이 출처 링크와 함께 답함', madeLabel: '연결한 것', made: '팀원이 담당한 WhatsApp 웹훅 채널을 Node 서버 코어의 A1 인터페이스와 연결', why: '별도 게이트웨이 없이 메신저에서도 같은 A1 답변을 돌려주려고' },
    c4: { title: 'Prisme.ai', owner: TEAM, what: 'Prisme.ai 대화창에서 A1을 부르는 서명 브리지. 다른 에이전트도 CCIFJ 정보를 플러그인처럼 꺼내 씀', madeLabel: '연결한 것', made: 'Node 서버의 브리지가 받아 홈페이지와 같은 A1 답을 돌려줌', why: '기존 도구 안에서도 같은 답이 나오도록' },
    deploy: { title: 'GitHub Actions → Azure', owner: BOTH, what: 'main에 머지되면 Azure App Service에 배포하고 상태를 확인', made: 'Azure OIDC 로그인(저장된 시크릿 없음)과 배포 후 헬스체크. Python 런타임을 ZIP에 묶는 건 팀원', why: 'PR이 머지될 때마다 같은 방식으로 배포되게' },
    core: { title: '웹 서버 코어', owner: MINE, what: '브라우저와 외부 채널의 요청을 받는 Node.js 서버. 인증, 권한, 저장, 에이전트 호출을 맡음', made: '세션 쿠키 로그인, 같은 출처 JSON 요청 검사, 응답 압축과 캐시', why: '에이전트 결과를 받은 Node 서버가 데이터 쓰기와 권한 검사를 처리하도록' },
    gate: { title: '승인 게이트', owner: MINE, what: '에이전트가 만든 제안 문안은 직원이 승인해야만 발송', made: '직원이 본 문안 해시가 일치해야 승인, 승인 후 고치면 초안으로 되돌림(409), 승인·발송 각 단계에서 행 잠금과 상태 확인', why: '승인 뒤 문안을 고쳐도 그대로 발송될 수 있는 경쟁 상태를 코드 리뷰에서 찾았기 때문' },
    docs: { title: '자료실', owner: MINE, what: '직원이 올린 PDF·DOCX를 요약·일정 등록·회원 메일·A1 지식으로 바꿈', made: '브라우저 텍스트 추출, 스캔본 OCR, 중복 파일 검사, 공개한 자료만 A1 검색에 포함', why: 'CCIFJ 자료를 A1이 쪽 번호까지 출처로 쓰게 하려고' },
    insight: { title: '인사이트 에이전트 v1', owner: MINE, what: '기업 기록에서 후속 지원할 기업을 골라 제안 보고서를 씀 (이후 A4 직원 채팅으로 확장)', made: 'plan(최대 3곳) → 업종 뉴스 검색 → report. ID를 enum으로 묶은 strict JSON Schema를 서버에서 재검증', why: '모델이 반환한 기업 ID와 출처를 검증하려고' },
    a1: { title: 'A1 · Multilingual Concierge', owner: TEAM, what: '방문자 질문에 출처 번호를 붙여 답하고, 근거가 없으면 추측하지 않고 담당자 연결로 안내', madeLabel: '연결한 것', made: '웹 AI 개요·채팅·WhatsApp·Prisme.ai가 같은 A1 인터페이스를 쓰도록 연결', why: '근거 없는 답이 회원에게 나가지 않도록' },
    a2: { title: 'A2 · Personal Membership Manager', owner: TEAM, what: '새 회원의 목표·관심사로 행사·서비스를 고르고, 왜 맞는지 설명', madeLabel: '연결한 것', made: '추천·여정 인터페이스를 My Page 대시보드에 연결', why: '회원이 할 일을 먼저 보여주려고' },
    a3: { title: 'A3 · Evidence-based B2B Matching', owner: BOTH, what: '소개 요청을 후보 기업과 조건별 근거(충족·미충족·미확인)로 정리', made: '직원 매칭 검토·제안 UI와 승인 게이트 연결은 본인이, Python 자동 매칭·웹 근거 보강 파이프라인은 팀원이 구현', why: '기업 소개는 근거와 함께 직원의 검토·승인을 거치도록' },
    a4: { title: 'A4 · Demand Insight', owner: BOTH, what: 'A1·A2·A3에서 모인 데이터를 코드로 집계해 회원 수요와 변화 추이를 직원에게 보여줌', made: '인사이트 에이전트 v1과 직원 워크스페이스는 본인이, 코드 집계 수치 기반의 A4 직원 채팅 확장은 팀원이 구현', why: '숫자는 코드가 계산하고 모델은 인용·해석만 맡아 수치 환각을 막으려고' },
    d1: { title: 'Azure MySQL', owner: MINE, what: '회원·대화·케이스·결정·CRM 기록 (전용 DB)', made: '앱 계정은 읽기·쓰기만 허용하고 TLS를 필수 적용. 관리자 권한과 다른 DB 접근이 거부되는지 확인', why: '앱이 뚫려도 스키마와 다른 서비스 DB는 못 건드리게' },
    d2: { title: 'Blob Storage', owner: MINE, what: '저장본 사이트의 이미지 3,826개(781MiB)', made: '쓰는 이미지만 분리해 올리고 응답할 때 URL을 바꿔 끼움. 791페이지에서 깨진 이미지 0건 확인', why: '저장소와 배포 ZIP을 가볍게 유지하려고 (ZIP 20.7MiB)' },
    d3: { title: 'Odoo CRM · 모의 연동', owner: MINE, what: '상담·매칭·제안 발송을 Odoo CRM 리드·활동·GetResponse 메일로 넘기는 모의 환경', made: 'Odoo 16 CRM 구조와 화면 흐름을 리버스 엔지니어링해 비슷하게 구현하고, 실제 API 형식의 요청을 outbox에 쌓아 모의/실연동 모드로 전환할 수 있게 설계', why: '실제 CCIFJ Odoo 계정 없이도 해커톤에서 동일한 CRM 업무 흐름과 연동 구조를 검증하려고' },
    d4: { title: '프랑스 공공 기업 API', owner: EXT, what: 'recherche-entreprises·BODACC로 기업 등록 정보와 공고 조회', madeLabel: '연결한 것', made: '출처가 남는 기업 리서치를 회원 등록과 연결하고, 등록되지 않은 재무 정보는 비워 둠', why: '기업 정보를 공개 출처로만 채우려고' },
    d5: { title: 'Mistral · Claude · OpenAI', owner: EXT, what: '에이전트의 모델 호출과 임베딩', madeLabel: '나눈 방식', made: '팀원 에이전트는 Mistral·Claude, 인사이트 에이전트 v1은 OpenAI Responses API를 호출', why: 'JSON Schema에 맞는 구조화 출력을 받아 서버에서 검증하려고' },
    d6: { title: 'SQLite', owner: TEAM, what: '에이전트 상태와 지식 인덱스(임베딩)', madeLabel: '손댄 것', made: 'Azure 공유 저장소에서 에이전트 준비 상태 확인이 느려지지 않게 조회를 바꿈', why: '앱 시작과 상태 확인이 빨라야 해서' }
  };
  const EN_D = {
    c1: { title: 'Visitor · member pages', owner: MINE, what: 'A saved copy of 791 public CCIFJ pages extended with an AI overview, chat and My Page', made: 'Leaves the original HTML untouched, inserts the Mirai script when a page is served, and connects the login and sign-up forms to the member API', why: 'To show it could be added to the real TYPO3 site with a single script tag' },
    c2: { title: 'Staff workspace', owner: MINE, what: 'One staff screen for approvals, match reviews, CRM, the document library and insights (4 languages)', made: 'Merged two staff screens into /admin/, reverse-engineered Odoo 16 CRM layouts to build a matching CRM workflow, and added an event calendar', why: 'So staff can review and approve agent results in a familiar Odoo-like workspace' },
    c3: { title: 'WhatsApp', owner: TEAM, what: 'When members ask on WhatsApp, the same A1 as on the website answers with source links', madeLabel: 'Integration', made: 'A teammate handled the WhatsApp webhook channel, wired into the Node server core A1 interface', why: 'To deliver the same sourced A1 answers inside WhatsApp as on the website' },
    c4: { title: 'Prisme.ai', owner: TEAM, what: 'A signed bridge that calls A1 from the Prisme.ai chat, so other agents can pull CCIFJ information like a plugin', madeLabel: 'Integration', made: 'The bridge in the Node server takes the call and returns the same A1 answer as the website', why: 'So the same answer comes back inside existing tools too' },
    deploy: { title: 'GitHub Actions → Azure', owner: BOTH, what: 'Deploys to Azure App Service on every merge to main and checks that it is healthy', made: 'Azure OIDC login (no stored secrets) and a post-deploy health check. Bundling the Python runtime into the ZIP was a teammate\'s work', why: 'So every merged PR is deployed the same way' },
    core: { title: 'Web server core', owner: MINE, what: 'The Node.js server that receives requests from the browser and external channels. It handles authentication, permissions, storage and agent calls', made: 'Session-cookie login, same-origin JSON request validation, and response compression and caching', why: 'So agents only return results, while Node handles data writes and permission checks' },
    gate: { title: 'Approval gate', owner: MINE, what: 'Proposal drafts from the agents are sent only after staff approve them', made: 'Approval requires the hash of the text staff reviewed; editing after approval resets it to draft (409); each approval and send step locks the row and checks state', why: 'Because a code review found a race condition where edited text could go out without approval' },
    docs: { title: 'Document library', owner: MINE, what: 'Turns PDFs and DOCX files uploaded by staff into summaries, calendar entries, member emails and knowledge for A1', made: 'Browser text extraction, OCR for scans, duplicate checks, and only published documents indexed for A1 search', why: 'So A1 can cite CCIFJ documents down to the page number' },
    insight: { title: 'Insight agent v1', owner: MINE, what: 'Picks companies to follow up with from company records and writes a proposal report (later extended into the A4 staff chat)', made: 'plan (up to 3 companies) → industry news search → report. A strict JSON Schema with IDs bound to an enum, checked again on the server', why: 'To validate the company IDs and sources returned by the model' },
    a1: { title: 'A1 · Multilingual Concierge', owner: TEAM, what: 'Answers visitor questions with numbered sources; when there is no evidence, it does not guess and points to a staff contact instead', madeLabel: 'Integration', made: 'Connected the AI overview, chat, WhatsApp and Prisme.ai to the same A1 interface', why: 'So answers without evidence never reach members' },
    a2: { title: 'A2 · Personal Membership Manager', owner: TEAM, what: 'Picks events and services from a new member\'s goals and interests, and explains why they fit', madeLabel: 'Integration', made: 'Wired the recommendation and journey interfaces to the My Page dashboard', why: 'To show members what to do first' },
    a3: { title: 'A3 · Evidence-based B2B Matching', owner: BOTH, what: 'Organizes an introduction request into candidate companies with evidence for each condition (met, not met, unconfirmed)', made: 'I built the staff matching review UI, proposal flow and approval gate integration; a teammate built the Python automatic matching and public-web enrichment pipeline', why: 'So company introductions go through evidence-backed staff review and approval' },
    a4: { title: 'A4 · Demand Insight', owner: BOTH, what: 'Aggregates data from A1, A2 and A3 in code to show staff member demand and trends', made: 'I built Insight agent v1 and the staff workspace; a teammate extended it into the A4 staff chat citing code-computed aggregates only', why: 'So code computes every figure and the model only cites and interprets it, preventing number hallucination' },
    d1: { title: 'Azure MySQL', owner: MINE, what: 'Member, conversation, case, decision and CRM records (dedicated DB)', made: 'The app account has read/write only with TLS required. Verified that admin privileges and access to other databases are refused', why: 'So even if the app were compromised, it could not touch the schema or other services\' databases' },
    d2: { title: 'Blob Storage', owner: MINE, what: '3,826 images (781 MiB) from the saved copy of the site', made: 'Uploaded only the images in use and rewrote their URLs when serving pages. Confirmed 0 broken images across 791 pages', why: 'To keep the repository and the deployment ZIP light (ZIP 20.7 MiB)' },
    d3: { title: 'Odoo CRM · mock sync', owner: MINE, what: 'Built-in mock environment passing inquiries, matches and sent proposals into Odoo CRM leads, activities and GetResponse emails', made: 'Reverse-engineered Odoo 16 CRM layouts and record flows to build a close working replica, queuing real-format API requests in an outbox that switches between mock and live modes', why: 'To verify the real CRM workflow and integration end to end without live external CCIFJ accounts' },
    d4: { title: 'French public company APIs', owner: EXT, what: 'Looks up company registration data and official notices through recherche-entreprises and BODACC', madeLabel: 'Integration', made: 'Links sourced company research to member registration, and leaves financial data blank when it is not registered', why: 'To fill company information only from public sources' },
    d5: { title: 'Mistral · Claude · OpenAI', owner: EXT, what: 'Model calls for the agents and embeddings', madeLabel: 'How we split it', made: 'Teammates\' agents call Mistral and Claude; insight agent v1 calls the OpenAI Responses API', why: 'To receive structured output and validate it against JSON Schema' },
    d6: { title: 'SQLite', owner: TEAM, what: 'Agent state and the knowledge index (embeddings)', madeLabel: 'What I changed', made: 'Changed the queries so agent readiness checks do not slow down on Azure shared storage', why: 'Because app startup and health checks need to be fast' }
  };
  const D = EN ? EN_D : KO_D;
  const CH = ['l_c1', 'l_c2', 'l_c3', 'l_c4', 'bus1', 'in_core'];
  const R = {
    c1: [['c1', 'core'], ['l_c1', 'bus1', 'in_core']],
    c2: [['c2', 'core'], ['l_c2', 'bus1', 'in_core']],
    c3: [['c3', 'core', 'a1'], ['l_c3', 'bus1', 'in_core', 'np']],
    c4: [['c4', 'core', 'a1'], ['l_c4', 'bus1', 'in_core', 'np']],
    deploy: [['deploy', 'core', 'gate', 'docs', 'insight', 'a1', 'a2', 'a3', 'a4'], ['dep']],
    core: [['c1', 'c2', 'c3', 'c4', 'core', 'gate', 'docs', 'insight', 'a1', 'a2', 'a3', 'a4', 'd1', 'd2', 'd3', 'd4'], [...CH, 'out_core', 'bus2', 'to_d1', 'to_d2', 'to_d3', 'to_d4', 'np']],
    gate: [['gate', 'core', 'c2', 'a3', 'd1', 'd3'], ['l_c2', 'bus1', 'in_core', 'g_a3', 'g_out', 'out_core', 'bus2', 'to_d1']],
    docs: [['docs', 'core', 'c2', 'a1', 'd1'], ['l_c2', 'bus1', 'in_core', 'np', 'out_core', 'bus2', 'to_d1']],
    insight: [['insight', 'core', 'c2', 'd5'], ['l_c2', 'bus1', 'in_core', 'ins']],
    a1: [['a1', 'core', 'c1', 'c3', 'c4', 'd5', 'd6'], ['l_c1', 'l_c3', 'l_c4', 'bus1', 'in_core', 'np', 'py_llm', 'py_sql']],
    a2: [['a2', 'core', 'c1', 'd5', 'd6'], ['l_c1', 'bus1', 'in_core', 'np', 'py_llm', 'py_sql']],
    a3: [['a3', 'core', 'c1', 'c2', 'gate', 'd3', 'd5'], ['l_c1', 'l_c2', 'bus1', 'in_core', 'np', 'g_a3', 'g_out', 'py_llm']],
    a4: [['a4', 'core', 'c2', 'insight', 'd5'], ['l_c2', 'bus1', 'in_core', 'np', 'py_llm']],
    d1: [['d1', 'core'], ['out_core', 'bus2', 'to_d1']],
    d2: [['d2', 'core', 'c1'], ['l_c1', 'bus1', 'in_core', 'out_core', 'bus2', 'to_d2']],
    d3: [['d3', 'core', 'gate'], ['g_out', 'out_core', 'bus2', 'to_d3']],
    d4: [['d4', 'core', 'c2'], ['l_c2', 'bus1', 'in_core', 'out_core', 'bus2', 'to_d4']],
    d5: [['d5', 'a1', 'a2', 'a3', 'a4', 'insight'], ['py_llm', 'ins']],
    d6: [['d6', 'a1', 'a2'], ['py_sql']]
  };
  const KIND = { [MINE]: 'mine', [TEAM]: 'team', [BOTH]: 'both', [EXT]: 'ext' };
  const nodes = [...graph.querySelectorAll('.m-node')];
  const edges = [...graph.querySelectorAll('.m-edges path[data-e]')];
  const $ = id => document.getElementById(id);
  const panel = { title: $('m-p-title'), owner: $('m-p-owner'), path: $('m-p-path'), what: $('m-p-what'), madeK: $('m-p-made-k'), made: $('m-p-made'), why: $('m-p-why') };
  const hint = { title: panel.title.textContent, what: panel.what.textContent, madeK: panel.madeK.textContent, made: panel.made.textContent, why: panel.why.textContent };
  let hover = null, pinned = null;

  function render() {
    const active = hover || pinned;
    const rel = active ? R[active] : null;
    nodes.forEach(node => {
      const id = node.dataset.id;
      node.classList.toggle('dim', !!rel && !rel[0].includes(id));
      node.classList.toggle('active', id === active);
      node.classList.toggle('pinned', id === pinned);
      node.setAttribute('aria-pressed', String(id === pinned));
    });
    edges.forEach(path => {
      const on = !!rel && rel[1].includes(path.dataset.e);
      path.classList.toggle('on', on);
      path.classList.toggle('dim', !!rel && !on);
      if (path.dataset.head) path.setAttribute('marker-end', `url(#m-head${on ? '-on' : rel ? '-dim' : ''})`);
    });
    const d = active ? D[active] : null;
    panel.title.textContent = d ? d.title : hint.title;
    panel.owner.hidden = !d;
    if (d) { panel.owner.textContent = d.owner; panel.owner.dataset.kind = KIND[d.owner]; }
    panel.path.textContent = (d && d.path) ? d.path : '';
    panel.path.hidden = !(d && d.path);
    panel.what.textContent = d ? d.what : hint.what;
    panel.madeK.textContent = d ? (d.madeLabel || MADE) : hint.madeK;
    panel.made.textContent = d ? d.made : hint.made;
    panel.why.textContent = d ? d.why : hint.why;
  }

  nodes.forEach(node => {
    const id = node.dataset.id;
    const enter = () => { hover = id; render(); };
    const leave = () => { hover = null; render(); };
    node.addEventListener('mouseenter', enter);
    node.addEventListener('mouseleave', leave);
    node.addEventListener('focus', enter);
    node.addEventListener('blur', leave);
    node.addEventListener('click', () => { pinned = pinned === id ? null : id; render(); });
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && pinned) { pinned = null; render(); } });
  render();

  // The fixed-size diagram first fits its box; zooming in lets you scroll around it.
  const scroll = graph.parentElement;
  const scrollHint = document.querySelector('.m-arch-hint');
  if (scrollHint) scrollHint.style.display = 'none';
  const sizer = document.createElement('div');
  sizer.className = 'm-sizer';
  graph.before(sizer);
  sizer.append(graph);
  const bar = document.createElement('div');
  bar.className = 'm-zoom';
  const mk = (text, label) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.setAttribute('aria-label', label);
    return b;
  };
  const zoomOut = mk('－', EN ? 'Zoom out' : '축소'), zoomIn = mk('＋', EN ? 'Zoom in' : '확대'), zoomFit = mk(EN ? 'Fit' : '맞춤', EN ? 'Fit to the box' : '상자에 맞추기');
  const pct = document.createElement('span');
  pct.className = 'm-zoom-pct';
  bar.append(zoomOut, pct, zoomIn, zoomFit);
  scroll.before(bar);
  let zoom = 1, fitScale = 1;
  const fit = () => {
    fitScale = Math.min(1, scroll.clientWidth / graph.offsetWidth);
    const maxZoom = Math.max(1, 2 / fitScale);
    if (zoom > maxZoom) zoom = maxZoom;
    const scale = fitScale * zoom;
    graph.style.transform = scale === 1 ? '' : `scale(${scale})`;
    sizer.style.width = `${graph.offsetWidth * scale}px`;
    sizer.style.height = `${graph.offsetHeight * scale}px`;
    scroll.classList.toggle('zoomed', zoom > 1);
    pct.textContent = `${Math.round(scale * 100)}%`;
    zoomOut.disabled = zoom <= 1;
    zoomFit.disabled = zoom === 1;
    zoomIn.disabled = scale >= 1.995;
  };
  const setZoom = z => { zoom = Math.min(Math.max(1, z), Math.max(1, 2 / fitScale)); fit(); };
  zoomIn.addEventListener('click', () => setZoom(zoom * 1.5));
  zoomOut.addEventListener('click', () => setZoom(zoom / 1.5));
  zoomFit.addEventListener('click', () => setZoom(1));
  graph.closest('.m-arch')?.addEventListener('ax-refresh', fit);
  fit();
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(scroll);
  else window.addEventListener('resize', fit);
})();
