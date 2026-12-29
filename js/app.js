const state = { skills: [], scenarios: [], domain: 'Tất cả', query: '', savedOnly: false, focusSkill: null, bookmarks: new Set() };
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
const LEARNING_STAGES = [
  {
    "id": "foundations",
    "no": "01",
    "title": "Nền tảng nhận thức & tự điều chỉnh",
    "en": "Cognitive Foundations",
    "purpose": "Hiểu cách mình tiếp nhận thông tin, hình thành đánh giá và phản ứng trước cảm xúc. Đây là lớp nền để tránh đọc sai tình huống.",
    "outcome": "Nhận diện thiên kiến trong suy luận, phân biệt cảm xúc với hành động và ghi lại quyết định theo cách có thể kiểm tra.",
    "assessment": "Hoàn thành một Decision Journal có dữ kiện, giả định, mức tin cậy và điều kiện đổi ý.",
    "lessons": [
      "cognitive-bias",
      "emotion-regulation",
      "ocean",
      "barnum-effect",
      "decision-journal"
    ]
  },
  {
    "id": "observation",
    "no": "02",
    "title": "Quan sát & mô tả hành vi",
    "en": "Behavioral Observation",
    "purpose": "Ghi nhận điều nhìn/nghe thấy trước khi diễn giải. Tín hiệu chỉ giúp đặt câu hỏi, không tự chứng minh cảm xúc, ý định hay sự thật.",
    "outcome": "Mô tả được mức nền, thay đổi trong giọng nói và chuyển động khuôn mặt với giới hạn suy luận rõ ràng.",
    "assessment": "Tạo bảng quan sát gồm dữ kiện, ít nhất hai giả thuyết thay thế và câu hỏi kiểm chứng.",
    "lessons": [
      "baseline-reading",
      "voice-signals",
      "microexpressions"
    ]
  },
  {
    "id": "communication",
    "no": "03",
    "title": "Giao tiếp & xử lý tương tác",
    "en": "Communication & Interaction",
    "purpose": "Chuyển từ quan sát sang trao đổi: lắng nghe, tạo sự tin cậy, đặt câu hỏi và giữ ranh giới mà không ép buộc.",
    "outcome": "Dẫn dắt một cuộc trò chuyện có mục tiêu, xác nhận đúng nhu cầu và phản hồi quyết đoán.",
    "assessment": "Thực hiện hội thoại 5 phút, tóm tắt đúng ý người nói và đưa ra một yêu cầu hoặc giới hạn rõ ràng.",
    "lessons": [
      "active-listening",
      "rapport",
      "calibrated-questions",
      "tactical-empathy",
      "boundaries"
    ]
  },
  {
    "id": "strategic-analysis",
    "no": "04",
    "title": "Phân tích tình huống & hệ thống",
    "en": "Strategic Analysis",
    "purpose": "Phân tích vấn đề như một hệ thống nhiều bên: lợi ích, động cơ, quyền lực, phụ thuộc và giả định có thể sai.",
    "outcome": "Lập bản đồ bên liên quan, tạo nhiều giả thuyết và hiểu cách lựa chọn của một bên tác động tới bên khác.",
    "assessment": "Hoàn thiện sơ đồ stakeholder cùng ba giả thuyết cạnh tranh và dữ kiện cần xác minh.",
    "lessons": [
      "human-nature",
      "power-mapping",
      "game-theory"
    ]
  },
  {
    "id": "influence-negotiation",
    "no": "05",
    "title": "Ảnh hưởng & đàm phán",
    "en": "Influence & Negotiation",
    "purpose": "Dùng hiểu biết hành vi để cấu trúc thông điệp, chuẩn bị thương lượng và bảo vệ lợi ích bằng tiêu chí có thể kiểm chứng.",
    "outcome": "Xây kế hoạch đàm phán với BATNA, điểm dừng, tiêu chí khách quan, gói đề nghị và phương án phòng vệ trước áp lực.",
    "assessment": "Nộp một negotiation brief gồm mục tiêu, BATNA, reservation point, ZOPA giả định, tiêu chí và phương án nhượng bộ.",
    "lessons": [
      "influence",
      "framing",
      "nego-prep",
      "objective-criteria",
      "batna-zopa",
      "anchoring",
      "conditional-concessions",
      "meso",
      "hardball-defense"
    ]
  },
  {
    "id": "human-security",
    "no": "06",
    "title": "An ninh con người & phòng vệ",
    "en": "Human Security & Defense",
    "purpose": "Nhận diện rủi ro nhắm vào con người, dữ liệu và quyền truy cập; biết dừng, xác minh và ứng phó an toàn.",
    "outcome": "Lập threat model cơ bản, xác minh qua kênh độc lập, tự kiểm toán dấu chân số và giảm thiệt hại khi có sự cố.",
    "assessment": "Hoàn thành một threat model phòng vệ và checklist ứng phó cho tình huống giả lập.",
    "lessons": [
      "social-engineering",
      "verification",
      "elicitation",
      "osint",
      "incident-response"
    ]
  }
];
const SPECIALIZATION_TRACKS = [
  {
    "id": "commercial",
    "no": "A",
    "title": "Ứng dụng thương mại",
    "en": "Commercial Application",
    "purpose": "Áp dụng khám phá nhu cầu, bán hàng tư vấn và định vị vào sản phẩm hoặc dịch vụ thật.",
    "entry": "Nên học sau giai đoạn 03 và 05 của lộ trình chính.",
    "outcome": "Tạo được hồ sơ nhu cầu, cuộc tư vấn có cấu trúc và định vị giá trị có bằng chứng.",
    "assessment": "Một báo cáo Customer Discovery và bản định vị sản phẩm/dịch vụ.",
    "lessons": [
      "customer-discovery",
      "spin-selling",
      "objection-handling",
      "positioning"
    ]
  },
  {
    "id": "mentalism",
    "no": "B",
    "title": "Mentalism & trình diễn",
    "en": "Mentalism & Performance",
    "purpose": "Nghiên cứu kỹ thuật trình diễn tạo ấn tượng đọc suy nghĩ và cơ chế nhận thức đằng sau chúng; không coi đó là khoa học đọc vị.",
    "entry": "Nên học sau giai đoạn 01 và 03; cần hiểu hiệu ứng Barnum, thiên kiến và lắng nghe.",
    "outcome": "Phân tích được cold reading, ghi nhận hit/miss và xây tiết mục có đồng thuận.",
    "assessment": "Bản phân tích một màn trình diễn hoặc kịch bản 3–5 phút có quy tắc đồng thuận.",
    "lessons": [
      "cold-reading",
      "mentalism"
    ]
  }
];
try { state.bookmarks = new Set(JSON.parse(localStorage.getItem('reborn-bookmarks') || '[]')); } catch (_) {}

function renderLearningSystem() {
  const lessonRow = (id, index) => {
    const skill = state.skills.find(item => item.id === id);
    if (!skill) return '';
    const prereq = (skill.prerequisites || []).map(preId => state.skills.find(item => item.id === preId)?.title).filter(Boolean);
    return '<li class="curriculum-lesson">' +
      '<span class="lesson-number">' + String(index + 1).padStart(2,'0') + '</span>' +
      '<div class="curriculum-lesson-main"><div class="curriculum-lesson-title"><b>' + esc(skill.title) + '</b><span class="skill-level">' + esc(skill.level) + '</span></div>' +
      '<p>' + esc(skill.definition || skill.summary) + '</p>' +
      (prereq.length ? '<small>TIÊN QUYẾT: ' + esc(prereq.join(' · ')) + '</small>' : '<small>KHÔNG CẦN KIẾN THỨC TIÊN QUYẾT</small>') +
      '</div><button type="button" class="lesson-open" data-open-lesson="' + esc(id) + '">Mở bài học <span>↗</span></button></li>';
  };
  $('#domainGrid').innerHTML = LEARNING_STAGES.map((stage, stageIndex) =>
    '<details class="curriculum-stage" ' + (stageIndex === 0 ? 'open' : '') + '>' +
      '<summary><span class="stage-index">' + esc(stage.no) + '</span><span class="stage-heading"><small>GIAI ĐOẠN ' + esc(stage.no) + ' / ' + esc(stage.en.toUpperCase()) + '</small><b>' + esc(stage.title) + '</b><em>' + stage.lessons.length + ' bài học · ' + esc(stage.outcome) + '</em></span><span class="stage-chevron">+</span></summary>' +
      '<div class="stage-body"><div class="stage-purpose"><small>MỤC TIÊU GIAI ĐOẠN</small><p>' + esc(stage.purpose) + '</p></div>' +
      '<ol class="curriculum-lesson-list">' + stage.lessons.map((id,i) => lessonRow(id,i)).join('') + '</ol>' +
      '<div class="stage-assessment"><small>CHECKPOINT / ĐIỀU KIỆN HOÀN THÀNH</small><p>' + esc(stage.assessment) + '</p></div></div></details>'
  ).join('');

  $('#trackGrid').innerHTML = SPECIALIZATION_TRACKS.map(track =>
    '<article class="specialization-track"><div class="track-top"><span>NHÁNH TỰ CHỌN / TRACK ' + esc(track.no) + '</span><span>' + track.lessons.length + ' BÀI</span></div>' +
    '<h3>' + esc(track.title) + '</h3><p class="track-en">' + esc(track.en) + '</p>' +
    '<p class="track-purpose">' + esc(track.purpose) + '</p>' +
    '<div class="track-entry"><small>ĐIỀU KIỆN NÊN CÓ</small><p>' + esc(track.entry) + '</p></div>' +
    '<ol class="track-lessons">' + track.lessons.map((id,i) => {
      const skill=state.skills.find(item=>item.id===id);
      return skill ? '<li><span>' + String(i+1).padStart(2,'0') + '</span><div><b>' + esc(skill.title) + '</b><small>' + esc(skill.definition || skill.summary) + '</small></div><button type="button" data-open-lesson="' + esc(id) + '">Mở ↗</button></li>' : '';
    }).join('') + '</ol>' +
    '<div class="track-assessment"><small>ĐẦU RA CUỐI NHÁNH</small><p>' + esc(track.assessment) + '</p></div></article>'
  ).join('');

  $$('[data-open-lesson]').forEach(button => button.addEventListener('click', () => openLesson(button.dataset.openLesson)));
}
function renderFilters() {
  const ordered = [
    'Tất cả',
    'Khoa học hành vi (Behavioral Science)',
    'Quan sát hành vi (Behavioral Observation)',
    'Giao tiếp & tương tác (Communication & Interaction)',
    'Ảnh hưởng & đàm phán (Influence & Negotiation)',
    'An ninh con người (Human Security)',
    'Tư duy chiến lược (Strategic Analysis)',
    'Ứng dụng thương mại (Commercial Application)',
    'Mentalism & trình diễn (Mentalism & Performance)'
  ];
  const available = new Set(state.skills.map(s => s.domain));
  const domains = ordered.filter((domain,i) => i === 0 || available.has(domain));
  $('#filters').innerHTML = domains.map(d =>
    '<button class="filter ' + (d === state.domain ? 'active' : '') + '" data-domain="' + esc(d) + '">' + esc(d) + '</button>'
  ).join('');
  $$('#filters [data-domain]').forEach(button => button.addEventListener('click', () => {
    state.domain = button.dataset.domain;
    state.focusSkill = null;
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
  const visible = state.skills.filter(skill => {
    const domainOK = state.domain === 'Tất cả' || skill.domain === state.domain;
    const focusOK = !state.focusSkill || skill.id === state.focusSkill;
    const savedOK = !state.savedOnly || state.bookmarks.has(skill.id);
    const bilingualTerms = (skill.terms || []).flatMap(term => [term.en, term.vi]);
    const learningTerms = (skill.learningOutcomes || []).concat(skill.prerequisites || []);
    const exerciseTerms = skill.exercise ? [skill.exercise.title,skill.exercise.scenario,skill.exercise.instructions,skill.exercise.deliverable,skill.exercise.successCriteria] : [];
    const haystack = [skill.title, skill.summary, skill.definition, skill.domain, skill.subdomain, skill.level, skill.when, skill.evidenceLabel].concat(skill.useCases || [],skill.steps || [],skill.related || [],bilingualTerms,learningTerms,exerciseTerms).join(' ').toLocaleLowerCase('vi');
    return domainOK && focusOK && savedOK && (!query || haystack.includes(query));
  });
  $('#skillGrid').innerHTML = visible.map(skillCard).join('');
  $('#skillCount').textContent = visible.length + ' / ' + state.skills.length + (state.focusSkill ? ' BÀI ĐANG ĐƯỢC CHỌN' : ' BÀI TRONG THƯ VIỆN');
  const focusStatus = $('#lessonFocusStatus');
  if (focusStatus) { focusStatus.hidden = !state.focusSkill; focusStatus.innerHTML = state.focusSkill ? '<span>ĐANG MỞ BÀI: <b>' + esc(state.skills.find(s => s.id === state.focusSkill)?.title || '') + '</b></span><button type="button" id="clearLessonFocus">Trở về toàn bộ thư viện ×</button>' : ''; }
  const clearFocus = $('#clearLessonFocus');
  if (clearFocus) clearFocus.addEventListener('click', () => { state.focusSkill = null; renderSkills(); });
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
function openLesson(id) {
  state.focusSkill = id;
  state.domain = 'Tất cả';
  state.savedOnly = false;
  state.query = '';
  $('#search').value = '';
  $('#savedOnly').textContent = 'Kỹ năng đã lưu ☆';
  renderFilters();
  renderSkills();
  const detail = $('#detail-' + id);
  const button = $('[data-expand="' + id + '"]');
  if (detail) detail.hidden = false;
  if (button) button.textContent = 'Thu gọn ↑';
  $('#skills').scrollIntoView({behavior:'smooth',block:'start'});
  setTimeout(() => {
    const target = $('#skill-' + id);
    if (target) target.scrollIntoView({behavior:'smooth',block:'center'});
  }, 180);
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
    renderLearningSystem(); renderFilters(); renderSkills(); renderScenarios();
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
