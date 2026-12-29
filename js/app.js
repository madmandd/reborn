const state = { skills: [], scenarios: [], domain: 'Tất cả', query: '', savedOnly: false, bookmarks: new Set() };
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
try { state.bookmarks = new Set(JSON.parse(localStorage.getItem('reborn-bookmarks') || '[]')); } catch (_) {}

function renderDomains() {
  const domains = [
    ['Khoa học hành vi (Behavioral Science)','Tâm lý học nhân cách, thiên kiến nhận thức, cảm xúc và giới hạn suy luận.'],
    ['Quan sát hành vi (Behavioral Observation)','Mức nền hành vi, ngôn ngữ cơ thể, vi biểu cảm và đặc trưng cận ngôn ngữ.'],
    ['Giao tiếp & khơi gợi thông tin (Communication & Elicitation)','Lắng nghe, đặt câu hỏi, thiết lập quan hệ, ranh giới và nhận diện dò hỏi.'],
    ['Ảnh hưởng & đàm phán (Influence & Negotiation)','Thuyết phục, định khung, BATNA, ZOPA, nhượng bộ và phòng vệ.'],
    ['An ninh con người (Human Security)','Kỹ nghệ xã hội, xác minh độc lập, OSINT phòng vệ và ứng phó sự cố.'],
    ['Tư duy chiến lược (Strategic Analysis)','Phân tích quyền lực, các bên liên quan, lý thuyết trò chơi và chất lượng quyết định.'],
    ['Ứng dụng thương mại (Commercial Application)','Khám phá khách hàng, bán hàng tư vấn, xử lý phản đối và định vị.'],
    ['Mentalism & trình diễn (Mentalism & Performance)','Đọc nguội và nghệ thuật trình diễn đọc suy nghĩ; không đại diện khoa học đọc vị.']
  ];
  $('#domainGrid').innerHTML = domains.map((d,i) =>
    '<button type="button" class="domain-card ' + (i > 5 ? 'specialization' : '') + '" data-domain="' + esc(d[0]) + '"><small>' + (i > 5 ? 'SPECIALIZATION' : 'CORE DISCIPLINE') + ' / 0' + (i+1) + '</small><h3>' + esc(d[0]) + '</h3><p>' + esc(d[1]) + '</p><span class="domain-arrow">↗</span></button>'
  ).join('');
  $$('#domainGrid [data-domain]').forEach(button => button.addEventListener('click', () => {
    state.domain = button.dataset.domain;
    state.savedOnly = false;
    $('#savedOnly').textContent = 'Kỹ năng đã lưu ☆';
    renderFilters();
    renderSkills();
  }));
}
function renderFilters() {
  const available = new Set(state.skills.map(s => s.domain));
  const ordered = [
    'Khoa học hành vi (Behavioral Science)',
    'Quan sát hành vi (Behavioral Observation)',
    'Giao tiếp & khơi gợi thông tin (Communication & Elicitation)',
    'Ảnh hưởng & đàm phán (Influence & Negotiation)',
    'An ninh con người (Human Security)',
    'Tư duy chiến lược (Strategic Analysis)',
    'Ứng dụng thương mại (Commercial Application)',
    'Mentalism & trình diễn (Mentalism & Performance)'
  ].filter(domain => available.has(domain));
  const domains = ['Tất cả'].concat(ordered);
  $('#filters').innerHTML = domains.map(d =>
    '<button class="filter ' + (d === state.domain ? 'active' : '') + '" data-domain="' + esc(d) + '">' + esc(d) + '</button>'
  ).join('');
  $$('#filters [data-domain]').forEach(button => button.addEventListener('click', () => {
    state.domain = button.dataset.domain;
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
  const prerequisiteLinks = (skill.prerequisites || []).map(id => {
    const target = state.skills.find(s => s.id === id);
    return target ? '<a href="#skill-' + esc(id) + '">' + esc(target.title) + '</a>' : '';
  }).filter(Boolean).join(' · ');
  const terms = (skill.terms || []).map(term => '<li><strong>' + esc(term.en) + '</strong> — ' + esc(term.vi) + '</li>').join('');
  const outcomes = (skill.learningOutcomes || []).map(item => '<li>' + esc(item) + '</li>').join('');
  const trackLabel = skill.domainKind === 'core' ? 'Chuyên ngành cốt lõi (Core Discipline)' : 'Nhánh chuyên biệt (Specialization Track)';
  return '<article class="skill-card" id="skill-' + esc(skill.id) + '">' +
    '<div class="skill-head"><div class="skill-overline"><span class="skill-domain">' + esc(skill.domain) + '</span><span class="skill-level">' + esc(skill.level) + '</span></div>' +
    '<h3>' + esc(skill.title) + '</h3><p class="summary">' + esc(skill.summary) + '</p><small class="skill-classification">' + esc(skill.subdomain || '') + '</small></div>' +
    '<div class="skill-foot"><small>' + esc(skill.id.toUpperCase()) + '</small><div>' +
    '<button class="bookmark ' + (saved ? 'saved' : '') + '" data-bookmark="' + esc(skill.id) + '" aria-label="Lưu kỹ năng">' + (saved ? '★' : '☆') + '</button>' +
    '<button class="expand" data-expand="' + esc(skill.id) + '">Mở playbook ↗</button></div></div>' +
    '<div class="skill-detail" id="detail-' + esc(skill.id) + '" hidden>' +
    '<h4>Phân loại chuyên môn</h4><p>' + esc(trackLabel + ' · ' + (skill.subdomain || '')) + '</p>' +
    '<h4>Loại tri thức và nền tảng bằng chứng</h4><p>' + esc(skillTypeLabels[skill.skillType] || skill.skillType || 'Chưa phân loại') + ' · ' + esc(skill.evidenceLabel || 'Chưa được đánh giá') + '</p>' +
    (terms ? '<h4>Thuật ngữ Anh–Việt</h4><ul>' + terms + '</ul>' : '') +
    (outcomes ? '<h4>Đầu ra năng lực</h4><ul>' + outcomes + '</ul>' : '') +
    '<h4>Kiến thức tiên quyết</h4><p>' + (prerequisiteLinks || 'Không yêu cầu kiến thức tiên quyết được khai báo.') + '</p>' +
    '<h4>Khi nào dùng</h4><p>' + esc(skill.when) + '</p>' +
    '<h4>Quy trình thực hành</h4><ul>' + (skill.steps || []).map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' +
    '<h4>Câu nói / mẫu diễn đạt</h4><div class="say">“' + esc(skill.say) + '”</div>' +
    '<h4>Phòng vệ / kiểm tra ngược</h4><p>' + esc(skill.counter) + '</p>' +
    '<h4>Giới hạn cần nhớ</h4><p>' + esc(skill.caution) + '</p>' +
    '<h4>Kết nối trong REBORN</h4><p>' + (related || 'Đang chờ liên kết bổ sung.') + '</p>' +
    '<div class="skill-sources"><a href="' + esc(skill.source) + '" target="_blank" rel="noopener">Nguồn tham khảo ↗</a></div></div></article>';
}
function renderSkills() {
  const query = state.query.toLocaleLowerCase('vi');
  const visible = state.skills.filter(skill => {
    const domainOK = state.domain === 'Tất cả' || skill.domain === state.domain;
    const savedOK = !state.savedOnly || state.bookmarks.has(skill.id);
    const bilingualTerms = (skill.terms || []).flatMap(term => [term.en, term.vi]);
    const learningTerms = (skill.learningOutcomes || []).concat(skill.prerequisites || []);
    const haystack = [skill.title, skill.summary, skill.domain, skill.subdomain, skill.level, skill.when, skill.evidenceLabel].concat(skill.steps || [], skill.related || [], bilingualTerms, learningTerms).join(' ').toLocaleLowerCase('vi');
    return domainOK && savedOK && (!query || haystack.includes(query));
  });
  $('#skillGrid').innerHTML = visible.map(skillCard).join('');
  $('#skillCount').textContent = visible.length + ' / ' + state.skills.length + ' KỸ NĂNG';
  $('#empty').style.display = visible.length ? 'none' : 'block';
  $$('[data-expand]').forEach(button => button.addEventListener('click', () => {
    const detail = $('#detail-' + button.dataset.expand);
    const open = detail.hidden;
    detail.hidden = !open;
    button.textContent = open ? 'Thu gọn ↑' : 'Mở playbook ↗';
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
