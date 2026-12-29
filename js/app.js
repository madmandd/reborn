const state = { skills: [], scenarios: [], domain: 'Tất cả', bundle: null, query: '', savedOnly: false, bookmarks: new Set() };
const $ = (q, root = document) => root.querySelector(q);
const $$ = (q, root = document) => Array.from(root.querySelectorAll(q));
const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const skillTypeLabels = {
  framework: 'Khung thực hành (Framework)',
  technique: 'Kỹ thuật (Technique)',
  'communication-method': 'Phương pháp giao tiếp (Communication Method)',
  'negotiation-framework': 'Khung đàm phán (Negotiation Framework)',
  'defensive-protocol': 'Quy trình phòng vệ (Defensive Protocol)',
  'observation-method': 'Phương pháp quan sát (Observation Method)',
  'observation-framework': 'Khung mô tả quan sát (Observation Framework)',
  'performance-method': 'Kỹ thuật trình diễn (Performance Method)',
  'psychological-concept': 'Khái niệm tâm lý học (Psychological Concept)',
  'personality-model': 'Mô hình tính cách (Personality Model)',
  'influence-framework': 'Khung phân tích ảnh hưởng (Influence Framework)',
  'communication-framework': 'Khung truyền đạt (Communication Framework)',
  'interpersonal-protocol': 'Quy trình tương tác cá nhân (Interpersonal Protocol)',
  'security-concept': 'Khái niệm an ninh (Security Concept)',
  'security-protocol': 'Quy trình an ninh (Security Protocol)',
  'defensive-communication-method': 'Phương pháp giao tiếp phòng vệ (Defensive Communication Method)',
  'security-method': 'Phương pháp tự kiểm toán an ninh (Security Self-Audit Method)',
  'research-method': 'Phương pháp nghiên cứu khách hàng (Research Method)',
  'sales-framework': 'Khung bán hàng (Sales Framework)',
  'sales-method': 'Phương pháp chẩn đoán bán hàng (Sales Method)',
  'marketing-framework': 'Khung marketing (Marketing Framework)',
  'interpretive-framework': 'Lăng kính diễn giải (Interpretive Framework)',
  'strategic-framework': 'Khung phân tích chiến lược (Strategic Framework)',
  'analytical-model': 'Mô hình phân tích (Analytical Model)',
  'decision-tool': 'Công cụ cải thiện quyết định (Decision Tool)'
};
const DOMAIN_BUNDLES = [
  {
    "id": "understand-people",
    "index": "01",
    "kind": "CORE LEARNING CLUSTER",
    "title": "Hiểu con người & quan sát hành vi",
    "en": "Behavioral Understanding & Observation",
    "domainIds": [
      "behavioral-science",
      "behavioral-observation"
    ],
    "purpose": "Hiểu cách con người nhận thức, cảm nhận và biểu hiện; học quan sát có kỷ luật trước khi diễn giải.",
    "outcome": "Tách dữ kiện quan sát khỏi suy đoán; kiểm tra ít nhất hai giả thuyết thay thế.",
    "start": "Thiên kiến nhận thức → cảm xúc → khác biệt tính cách → mức nền → giọng nói → nét mặt.",
    "task": "Quan sát một cuộc hội thoại tự nguyện trong 3 phút. Ghi dữ kiện nhìn/nghe thấy, viết hai cách giải thích khác nhau và một câu hỏi trung tính để kiểm tra.",
    "deliverable": "Bảng quan sát: dữ kiện / giả thuyết / câu hỏi kiểm chứng.",
    "fit": "Khi muốn hiểu hành vi mà không vội kết luận ý định."
  },
  {
    "id": "communicate",
    "index": "02",
    "kind": "CORE LEARNING CLUSTER",
    "title": "Giao tiếp & xử lý tương tác",
    "en": "Communication & Interaction",
    "domainIds": [
      "communication-interaction"
    ],
    "purpose": "Xây nền lắng nghe, đặt câu hỏi, thiết lập quan hệ và duy trì ranh giới trong hội thoại.",
    "outcome": "Dẫn dắt cuộc trao đổi rõ mục tiêu, hiểu đúng nhu cầu và giữ giới hạn cá nhân.",
    "start": "Lắng nghe chủ động → rapport → câu hỏi mở → đồng cảm chiến thuật → ranh giới.",
    "task": "Thực hiện cuộc trò chuyện 5 phút với người tham gia tự nguyện. Không ngắt lời; tóm tắt hai lần và hỏi xác nhận trước khi phản hồi.",
    "deliverable": "Bản tóm tắt vấn đề, nhu cầu và câu hỏi còn mở.",
    "fit": "Khi cần lắng nghe, hỏi đúng trọng tâm, xử lý bất đồng hoặc nói rõ giới hạn."
  },
  {
    "id": "influence-negotiate",
    "index": "03",
    "kind": "CORE LEARNING CLUSTER",
    "title": "Ảnh hưởng & đàm phán",
    "en": "Influence & Negotiation",
    "domainIds": [
      "influence-negotiation"
    ],
    "purpose": "Hiểu cách thông điệp và áp lực tác động lựa chọn; chuẩn bị phương án, điều kiện và giới hạn trước khi thương lượng.",
    "outcome": "Lập kế hoạch đàm phán có BATNA, điểm dừng, tiêu chí khách quan và phương án trao đổi.",
    "start": "Ảnh hưởng xã hội → chuẩn bị → BATNA/ZOPA → tiêu chí → neo → nhượng bộ → MESO.",
    "task": "Chọn giao dịch rủi ro thấp. Lập mục tiêu, điểm dừng, BATNA; chuẩn bị hai phương án và một điều kiện nhượng bộ.",
    "deliverable": "Phiếu chuẩn bị đàm phán một trang.",
    "fit": "Khi cần thuyết phục minh bạch, thương lượng điều khoản hoặc chống sức ép."
  },
  {
    "id": "strategic-analysis",
    "index": "04",
    "kind": "CORE LEARNING CLUSTER",
    "title": "Phân tích tình huống & tư duy chiến lược",
    "en": "Strategic Analysis",
    "domainIds": [
      "strategic-analysis"
    ],
    "purpose": "Phân tích động cơ, lợi ích, quyền lực, phụ thuộc và giả định trước khi lựa chọn hành động.",
    "outcome": "Lập bản đồ bên liên quan và phân tích tình huống bằng nhiều giả thuyết.",
    "start": "Thiên kiến & hiệu chỉnh → động cơ xã hội → bản đồ quyền lực → lý thuyết trò chơi.",
    "task": "Chọn vấn đề trong công việc có ít nhất ba bên. Ghi ai quyết định, ai ảnh hưởng, ai chịu tác động và giả định cần xác minh.",
    "deliverable": "Bản đồ stakeholder kèm ba giả thuyết cạnh tranh.",
    "fit": "Khi vấn đề có nhiều bên, lợi ích xung đột hoặc phụ thuộc lẫn nhau."
  },
  {
    "id": "human-security",
    "index": "05",
    "kind": "CORE LEARNING CLUSTER",
    "title": "An ninh con người & phòng vệ",
    "en": "Human Security & Defense",
    "domainIds": [
      "human-security"
    ],
    "purpose": "Nhận diện cách lòng tin, thẩm quyền, khẩn cấp và thông tin công khai có thể bị lợi dụng; thiết kế xác minh và ứng phó.",
    "outcome": "Biết dừng hành động rủi ro, xác minh độc lập, giảm phơi lộ thông tin và ứng phó sự cố cơ bản.",
    "start": "Threat model → dò hỏi thông tin → xác minh → OSINT tự kiểm toán → incident response.",
    "task": "Phân tích email hoặc cuộc gọi lừa đảo mẫu đã công khai. Xác định tài sản bị nhắm, thủ pháp gây áp lực, điểm cần xác minh và bước phòng vệ.",
    "deliverable": "Threat model phòng vệ và checklist xác minh.",
    "fit": "Khi cần bảo vệ tài khoản, tiền, thông tin hoặc xác minh yêu cầu đáng ngờ."
  },
  {
    "id": "commercial",
    "index": "06",
    "kind": "SPECIALIZATION TRACK",
    "title": "Ứng dụng thương mại",
    "en": "Commercial Application",
    "domainIds": [
      "commercial-application"
    ],
    "purpose": "Áp dụng nghiên cứu nhu cầu, bán hàng tư vấn và định vị vào sản phẩm hoặc dịch vụ thực tế.",
    "outcome": "Xây hồ sơ khách hàng, quy trình khám phá nhu cầu và định vị giá trị có thể chứng minh.",
    "start": "Customer Discovery → Jobs-to-be-Done → SPIN → xử lý phản đối → STP/4P.",
    "task": "Phỏng vấn ba khách hàng tiềm năng về lần gần nhất họ mua hoặc dùng dịch vụ; phân tích vấn đề, giải pháp thay thế và tiêu chí lựa chọn.",
    "deliverable": "Bảng insight khách hàng và bản định vị một trang.",
    "fit": "Khi nghiên cứu khách hàng, phát triển dịch vụ, bán hàng hoặc định vị thương hiệu."
  },
  {
    "id": "mentalism",
    "index": "07",
    "kind": "SPECIALIZATION TRACK",
    "title": "Mentalism & trình diễn",
    "en": "Mentalism & Performance",
    "domainIds": [
      "mentalism-performance"
    ],
    "purpose": "Nghiên cứu cold reading và trình diễn giải trí, đồng thời nhận diện cơ chế tạo cảm giác đọc vị.",
    "outcome": "Phân biệt hiệu ứng trình diễn với bằng chứng tâm lý; xây tiết mục có đồng thuận và giới hạn rõ.",
    "start": "Hiệu ứng Barnum → cold reading → mentalism → phân tích hit/miss.",
    "task": "Phân tích màn trình diễn công khai hoặc viết kịch bản 3–5 phút cho người tham gia tự nguyện; không dùng thông tin riêng tư.",
    "deliverable": "Bảng phân tích kỹ thuật hoặc kịch bản biểu diễn có quy tắc đồng thuận.",
    "fit": "Khi học trình diễn giải trí và phân tích cold reading có đồng thuận."
  }
];
try { state.bookmarks = new Set(JSON.parse(localStorage.getItem('reborn-bookmarks') || '[]')); } catch (_) {}

function renderDomains() {
  $('#domainGrid').innerHTML = DOMAIN_BUNDLES.map(bundle => {
    const items = state.skills.filter(skill => bundle.domainIds.includes(skill.domainId));
    const domains = [...new Set(items.map(skill => skill.domain))];
    const special = bundle.kind === 'SPECIALIZATION TRACK';
    return '<article class="bundle-card ' + (special ? 'specialization' : '') + '">' +
      '<div class="bundle-card-top"><span>' + esc(bundle.kind) + ' / ' + esc(bundle.index) + '</span><span>' + items.length + ' BÀI HỌC</span></div>' +
      '<h3>' + esc(bundle.title) + '</h3><p class="bundle-en">' + esc(bundle.en) + '</p>' +
      '<div class="bundle-block"><small>MỤC ĐÍCH / PURPOSE</small><p>' + esc(bundle.purpose) + '</p></div>' +
      '<div class="bundle-block"><small>KHI NÀO NÊN HỌC / WHEN TO USE</small><p>' + esc(bundle.fit) + '</p></div>' +
      '<div class="bundle-block"><small>ĐẦU RA / OUTCOME</small><p>' + esc(bundle.outcome) + '</p></div>' +
      '<div class="bundle-block"><small>THỨ TỰ HỌC / LEARNING ORDER</small><p>' + esc(bundle.start) + '</p></div>' +
      '<div class="bundle-practice"><small>BÀI TẬP TỔNG HỢP / FIELD EXERCISE</small><p>' + esc(bundle.task) + '</p><b>Đầu ra: ' + esc(bundle.deliverable) + '</b></div>' +
      '<div class="bundle-footer"><span>' + esc(domains.join(' · ')) + '</span><button type="button" data-bundle="' + esc(bundle.id) + '">Học cụm này <i>↗</i></button></div></article>';
  }).join('');
  $$('[data-bundle]').forEach(button => button.addEventListener('click', () => {
    state.bundle = button.dataset.bundle;
    state.domain = 'Tất cả';
    state.savedOnly = false;
    $('#savedOnly').textContent = 'Kỹ năng đã lưu ☆';
    renderFilters();
    renderSkills();
    $('#skills').scrollIntoView({behavior:'smooth',block:'start'});
  }));
}
function renderFilters() {
  const available = new Set(state.skills.map(s => s.domain));
  const ordered = [
    'Khoa học hành vi (Behavioral Science)',
    'Quan sát hành vi (Behavioral Observation)',
    'Giao tiếp & tương tác (Communication & Interaction)',
    'Ảnh hưởng & đàm phán (Influence & Negotiation)',
    'An ninh con người (Human Security)',
    'Tư duy chiến lược (Strategic Analysis)',
    'Ứng dụng thương mại (Commercial Application)',
    'Mentalism & trình diễn (Mentalism & Performance)'
  ].filter(domain => available.has(domain));
  const domains = ['Tất cả'].concat(ordered);
  $('#filters').innerHTML = domains.map(d =>
    '<button class="filter ' + (!state.bundle && d === state.domain ? 'active' : '') + '" data-domain="' + esc(d) + '">' + esc(d) + '</button>'
  ).join('');
  $$('[data-domain]').forEach(button => button.addEventListener('click', () => {
    state.domain = button.dataset.domain;
    state.bundle = null;
    state.savedOnly = false;
    $('#savedOnly').textContent = 'Kỹ năng đã lưu ☆';
    renderFilters();
    renderSkills();
  }));
}
function skillCard(skill) {
  const saved = state.bookmarks.has(skill.id);
  const related = (skill.related || []).map(id => {
    const target = state.skills.find(s => s.id === id);
    return target ? '<a href="#skill-' + esc(id) + '">' + esc(target.title) + '</a>' : '';
  }).filter(Boolean).join(' · ');
  const prerequisites = (skill.prerequisites || []).map(id => {
    const target = state.skills.find(s => s.id === id);
    return target ? '<a href="#skill-' + esc(id) + '">' + esc(target.title) + '</a>' : '';
  }).filter(Boolean).join(' · ');
  const terms = (skill.terms || []).map(term => '<li><strong>' + esc(term.en) + '</strong> — ' + esc(term.vi) + '</li>').join('');
  const outcomes = (skill.learningOutcomes || []).map(item => '<li>' + esc(item) + '</li>').join('');
  const cases = (skill.useCases || [skill.when]).map(item => '<li>' + esc(item) + '</li>').join('');
  const ex = skill.exercise || {};
  const practice = '<div class="exercise-panel"><div class="exercise-head"><div><small>BÀI TẬP THỰC HÀNH / PRACTICE</small><h4>' + esc(ex.title || 'Bài tập ứng dụng') + '</h4></div><span>' + esc(ex.estimatedMinutes || 15) + ' PHÚT</span></div>' +
    '<div class="exercise-step"><b>1. Tình huống</b><p>' + esc(ex.scenario || skill.when || '') + '</p></div>' +
    '<div class="exercise-step"><b>2. Yêu cầu thực hiện</b><p>' + esc(ex.instructions || '') + '</p></div>' +
    '<div class="exercise-output"><small>ĐẦU RA CẦN CÓ</small><p>' + esc(ex.deliverable || '') + '</p></div>' +
    '<div class="exercise-check"><small>TIÊU CHÍ HOÀN THÀNH</small><p>' + esc(ex.successCriteria || '') + '</p></div></div>';
  const track = skill.domainKind === 'core' ? 'Chuyên ngành cốt lõi (Core Discipline)' : 'Nhánh chuyên biệt (Specialization Track)';
  return '<article class="skill-card" id="skill-' + esc(skill.id) + '">' +
    '<div class="skill-head"><div class="skill-overline"><span class="skill-domain">' + esc(skill.domain) + '</span><span class="skill-level">' + esc(skill.level) + '</span></div>' +
    '<h3>' + esc(skill.title) + '</h3><div class="definition-label">ĐỊNH NGHĨA / DEFINITION</div><p class="summary">' + esc(skill.definition || skill.summary) + '</p>' +
    '<div class="skill-quick-meta"><span>' + esc(skill.subdomain || '') + '</span><span>THỰC HÀNH ' + esc(ex.estimatedMinutes || 15) + ' PHÚT</span></div></div>' +
    '<div class="skill-foot"><small>' + esc(skill.levelId ? skill.levelId.toUpperCase() : skill.id.toUpperCase()) + '</small><div>' +
    '<button class="bookmark ' + (saved ? 'saved' : '') + '" data-bookmark="' + esc(skill.id) + '" aria-label="Lưu bài học">' + (saved ? '★' : '☆') + '</button>' +
    '<button class="expand" data-expand="' + esc(skill.id) + '">Xem trường hợp & bài tập ↓</button></div></div>' +
    '<div class="skill-detail" id="detail-' + esc(skill.id) + '" hidden>' +
    '<div class="lesson-section"><small class="lesson-kicker">01 / USE CASES</small><h4>Trường hợp nên sử dụng</h4><ul>' + cases + '</ul></div>' +
    practice +
    '<div class="lesson-section"><small class="lesson-kicker">03 / METHOD</small><h4>Quy trình thực hiện</h4><ol>' + (skill.steps || []).map(x => '<li>' + esc(x) + '</li>').join('') + '</ol></div>' +
    (outcomes ? '<div class="lesson-section"><small class="lesson-kicker">04 / LEARNING OUTCOME</small><h4>Sau bài này, bạn cần làm được</h4><ul>' + outcomes + '</ul></div>' : '') +
    '<div class="lesson-section"><small class="lesson-kicker">05 / KNOWLEDGE MAP</small><h4>Phân loại & kiến thức tiên quyết</h4><p>' + esc(track + ' · ' + (skill.subdomain || '')) + '</p><p>' + (prerequisites || 'Không yêu cầu kiến thức tiên quyết.') + '</p></div>' +
    (terms ? '<div class="lesson-section"><small class="lesson-kicker">06 / GLOSSARY</small><h4>Thuật ngữ Anh–Việt</h4><ul class="glossary-list">' + terms + '</ul></div>' : '') +
    '<div class="lesson-section"><small class="lesson-kicker">07 / LIMITS & DEFENSE</small><h4>Giới hạn và cách kiểm tra ngược</h4><p>' + esc(skill.caution) + '</p><p>' + esc(skill.counter) + '</p><div class="say">' + esc(skill.say) + '</div></div>' +
    '<div class="lesson-section"><small class="lesson-kicker">08 / EVIDENCE</small><h4>Nền tảng tri thức</h4><p>' + esc(skillTypeLabels[skill.skillType] || skill.skillType || 'Chưa phân loại') + ' · ' + esc(skill.evidenceLabel || 'Chưa được đánh giá') + '</p><p><b>Kết nối kiến thức:</b> ' + (related || 'Chưa có liên kết chéo.') + '</p><div class="skill-sources"><a href="' + esc(skill.source) + '" target="_blank" rel="noopener">Mở nguồn tham khảo ↗</a></div></div></div></article>';
}
function renderSkills() {
  const query = state.query.toLocaleLowerCase('vi');
  const selectedBundle = DOMAIN_BUNDLES.find(bundle => bundle.id === state.bundle);
  const visible = state.skills.filter(skill => {
    const domainOK = selectedBundle ? selectedBundle.domainIds.includes(skill.domainId) : (state.domain === 'Tất cả' || skill.domain === state.domain);
    const savedOK = !state.savedOnly || state.bookmarks.has(skill.id);
    const bilingualTerms = (skill.terms || []).flatMap(term => [term.en, term.vi]);
    const learningTerms = (skill.learningOutcomes || []).concat(skill.prerequisites || []);
    const exerciseTerms = skill.exercise ? [skill.exercise.title,skill.exercise.scenario,skill.exercise.instructions,skill.exercise.deliverable,skill.exercise.successCriteria] : [];
    const haystack = [skill.title, skill.summary, skill.definition, skill.domain, skill.subdomain, skill.level, skill.when, skill.evidenceLabel].concat(skill.useCases || [],skill.steps || [],skill.related || [],bilingualTerms,learningTerms,exerciseTerms).join(' ').toLocaleLowerCase('vi');
    return domainOK && savedOK && (!query || haystack.includes(query));
  });
  $('#skillGrid').innerHTML = visible.map(skillCard).join('');
  $('#skillCount').textContent = visible.length + ' / ' + state.skills.length + (state.bundle ? ' BÀI HỌC TRONG CỤM ĐANG CHỌN' : ' BÀI HỌC');
  const bundleStatus = $('#bundleStatus');
  if (bundleStatus) { bundleStatus.hidden = !selectedBundle; bundleStatus.innerHTML = selectedBundle ? '<span>ĐANG HỌC CỤM: <b>' + esc(selectedBundle.title) + '</b></span><button type="button" id="clearBundle">Xem tất cả bài học ×</button>' : ''; }
  const clearBundle = $('#clearBundle');
  if (clearBundle) clearBundle.addEventListener('click', () => { state.bundle = null; renderFilters(); renderSkills(); });
  $('#empty').style.display = visible.length ? 'none' : 'block';
  $$('[data-expand]').forEach(button => button.addEventListener('click', () => {
    const detail = $('#detail-' + button.dataset.expand);
    const open = detail.hidden;
    detail.hidden = !open;
    button.textContent = open ? 'Thu gọn ↑' : 'Xem trường hợp & bài tập ↓';
  }));
  $$('[data-bookmark]').forEach(button => button.addEventListener('click', () => {
    const id = button.dataset.bookmark;
    if (state.bookmarks.has(id)) state.bookmarks.delete(id); else state.bookmarks.add(id);
    localStorage.setItem('reborn-bookmarks', JSON.stringify(Array.from(state.bookmarks)));
    renderSkills();
  }));
}
function openScenario(id) {
  const scenario = state.scenarios.find(s => s.id === id);
  if (!scenario) return;
  $$('[data-scenario]').forEach(button => button.classList.toggle('active', button.dataset.scenario === id));
  $('#scenarioResult').classList.add('open');
  $('#scenarioTitle').textContent = scenario.title;
  $('#scenarioIntent').textContent = scenario.intent;
  $('#scenarioSkills').innerHTML = scenario.skills.map(skillID => {
    const skill = state.skills.find(s => s.id === skillID);
    return skill ? '<li><a href="#skill-' + esc(skillID) + '">' + esc(skill.title) + '</a></li>' : '';
  }).join('');
  $('#scenarioChecklist').innerHTML = scenario.check.map(item => '<li>' + esc(item) + '</li>').join('');
  $('#scenarioLine').textContent = '“' + scenario.line + '”';
}
function renderScenarios() {
  $('#scenarioQuick').innerHTML = state.scenarios.map((s,i) =>
    '<button class="quick-option ' + (i === 0 ? 'active' : '') + '" data-scenario="' + esc(s.id) + '"><span>' + esc(s.title) + '</span><span>↗</span></button>'
  ).join('');
  $$('[data-scenario]').forEach(button => button.addEventListener('click', () => openScenario(button.dataset.scenario)));
  if (state.scenarios.length) openScenario(state.scenarios[0].id);
}
function initNotes() {
  const key = 'reborn-fieldbook-v2';
  const form = $('#noteForm');
  const status = $('#noteStatus');
  const records = () => { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch (_) { return []; } };
  const update = () => { status.textContent = records().length + ' ghi chú đang lưu cục bộ trên trình duyệt này.'; };
  form.addEventListener('submit', event => {
    event.preventDefault();
    const row = { date: new Date().toLocaleString('vi-VN') };
    $$('[data-note]', form).forEach(field => row[field.dataset.note] = field.value.trim());
    const all = records();
    all.unshift(row);
    localStorage.setItem(key, JSON.stringify(all));
    form.reset();
    update();
  });
  $('#exportNotes').addEventListener('click', () => {
    const all = records();
    if (!all.length) { status.textContent = 'Chưa có ghi chú để xuất.'; return; }
    const labels = {context:'Bối cảnh',observation:'Quan sát',hypothesis:'Giả thuyết',action:'Hành động',result:'Kết quả'};
    const markdown = '# REBORN / Field Notes\n\n' + all.map((row,i) =>
      '## ' + (i+1) + '. ' + (row.situation || 'Tình huống') + '\n\n_' + row.date + '_\n\n' +
      Object.keys(labels).map(k => '**' + labels[k] + '**\n\n' + (row[k] || '—')).join('\n\n')
    ).join('\n\n---\n\n');
    const url = URL.createObjectURL(new Blob([markdown], {type:'text/markdown;charset=utf-8'}));
    const a = document.createElement('a'); a.href = url; a.download = 'reborn-field-notes.md'; a.click(); URL.revokeObjectURL(url);
  });
  $('#clearNotes').addEventListener('click', () => {
    if (confirm('Xóa toàn bộ ghi chú REBORN trên trình duyệt hiện tại?')) { localStorage.removeItem(key); update(); }
  });
  update();
}
async function init() {
  try {
    const responses = await Promise.all([fetch('data/skills.json'), fetch('data/scenarios.json')]);
    if (!responses[0].ok || !responses[1].ok) throw new Error('Không tải được JSON');
    const data = await Promise.all(responses.map(response => response.json()));
    state.skills = data[0]; state.scenarios = data[1];
    renderDomains(); renderFilters(); renderSkills(); renderScenarios();
    $('#loading').hidden = true; $('#manual') && ($('#manual').hidden = false);
    $('#search').addEventListener('input', event => { state.query = event.target.value; renderSkills(); });
    $('#savedOnly').addEventListener('click', () => {
      state.savedOnly = !state.savedOnly;
      $('#savedOnly').textContent = state.savedOnly ? 'Đang xem kỹ năng đã lưu ★' : 'Kỹ năng đã lưu ☆';
      renderSkills();
    });
    initNotes();
  } catch (error) {
    $('#loading').textContent = 'Không tải được thư viện kỹ năng. Hãy tải lại trang hoặc kiểm tra thư mục data/.';
    console.error(error);
  }
}
document.addEventListener('DOMContentLoaded', init);
