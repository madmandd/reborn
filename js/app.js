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
    id: "foundations", no: "01",
    title: "Nền tảng nhận thức & tự điều chỉnh",
    purpose: "Hiểu cách bản thân tiếp nhận thông tin, hình thành phán đoán và phản ứng trước cảm xúc. Đây là nền tảng để giảm sai lệch khi đánh giá con người và tình huống.",
    outcome: "Nhận diện thiên kiến, phân biệt cảm xúc với hành động, hiểu khác biệt cá nhân và ghi lại quyết định có thể kiểm tra.",
    assessment: "Hoàn thành nhật ký quyết định gồm dữ kiện, giả định, mức độ tin cậy, bằng chứng trái chiều và điều kiện khiến bạn đổi ý.",
    lessons: ["cognitive-bias","emotion-regulation","ocean","barnum-effect","decision-journal"]
  },
  {
    id: "people-observation", no: "02",
    title: "Hiểu con người & quan sát hành vi",
    purpose: "Kết nối hiểu biết về động cơ con người với việc quan sát có kỷ luật. Mô tả điều nhìn thấy và nghe thấy trước khi đưa ra giả thuyết.",
    outcome: "Phân tích động cơ ở mức giả thuyết; ghi nhận mức nền, giọng nói và chuyển động khuôn mặt mà không biến tín hiệu thành kết luận.",
    assessment: "Lập hồ sơ quan sát gồm bối cảnh, dữ kiện, mức nền, ít nhất hai cách giải thích khác nhau và câu hỏi kiểm chứng.",
    lessons: ["human-nature","baseline-reading","voice-signals","microexpressions"]
  },
  {
    id: "communication", no: "03",
    title: "Giao tiếp & tương tác",
    purpose: "Chuyển từ quan sát sang trao đổi có mục tiêu: lắng nghe, xây dựng tin cậy, đặt câu hỏi, phản hồi và giữ ranh giới.",
    outcome: "Thực hiện cuộc trò chuyện có cấu trúc, xác nhận đúng nhu cầu và nêu yêu cầu hoặc giới hạn rõ ràng.",
    assessment: "Thực hiện hội thoại thực hành, tóm tắt đúng ý người nói, đặt câu hỏi làm rõ và kết thúc bằng bước tiếp theo được hai bên hiểu.",
    lessons: ["active-listening","rapport","calibrated-questions","tactical-empathy","boundaries"]
  },
  {
    id: "strategic-influence", no: "04",
    title: "Phân tích chiến lược & ảnh hưởng",
    purpose: "Hiểu cấu trúc quan hệ, quyền lực và phụ thuộc trước khi lựa chọn cách tác động. Phân biệt ảnh hưởng có trách nhiệm với thao túng.",
    outcome: "Lập bản đồ bên liên quan, phân tích tương tác chiến lược và thiết kế thông điệp có định khung phù hợp với lợi ích thực tế.",
    assessment: "Hoàn thiện bản đồ bên liên quan, phân tích tình huống nhiều bên và viết hai cách định khung thông điệp minh bạch.",
    lessons: ["power-mapping","game-theory","influence","framing"],
    units: [
      {title:"A. Cấu trúc quan hệ & phụ thuộc",lessons:["power-mapping","game-theory"]},
      {title:"B. Ảnh hưởng & định khung thông điệp",lessons:["influence","framing"]}
    ]
  },
  {
    id: "negotiation", no: "05",
    title: "Đàm phán & bảo vệ lợi ích",
    purpose: "Chuẩn bị trước khi thương lượng, xác định phương án thay thế và tiêu chí đánh giá; sau đó mới sử dụng chiến thuật trao đổi và phòng vệ trước áp lực.",
    outcome: "Xây dựng kế hoạch đàm phán có mục tiêu, điểm dừng, BATNA, vùng thỏa thuận giả định, tiêu chí khách quan và phương án nhượng bộ.",
    assessment: "Nộp kế hoạch đàm phán gồm mục tiêu, giới hạn, BATNA, ZOPA giả định, tiêu chí độc lập, gói đề nghị và phương án ứng phó áp lực.",
    lessons: ["nego-prep","batna-zopa","objective-criteria","anchoring","conditional-concessions","meso","hardball-defense"],
    units: [
      {title:"A. Chuẩn bị & tiêu chí thương lượng",lessons:["nego-prep","batna-zopa","objective-criteria"]},
      {title:"B. Thiết kế đề nghị & trao đổi điều kiện",lessons:["anchoring","conditional-concessions","meso"]},
      {title:"C. Nhận diện & phòng vệ trước áp lực",lessons:["hardball-defense"]}
    ]
  },
  {
    id: "human-security", no: "06",
    title: "An ninh con người & phòng vệ",
    purpose: "Nhận diện rủi ro nhắm vào con người, thông tin và quyền truy cập; biết dừng, xác minh độc lập, bảo vệ dấu chân số và ứng phó khi có sự cố.",
    outcome: "Lập mô hình đe dọa cơ bản, phát hiện hành vi khơi gợi thông tin, xác minh yêu cầu và giảm thiệt hại khi có sự cố.",
    assessment: "Hoàn thành mô hình đe dọa phòng vệ và quy trình xử lý tình huống giả lập từ nhận diện đến khôi phục.",
    lessons: ["social-engineering","elicitation","verification","osint","incident-response"],
    units: [
      {title:"A. Nhận diện rủi ro từ tương tác",lessons:["social-engineering","elicitation"]},
      {title:"B. Xác minh & bảo vệ dấu chân số",lessons:["verification","osint"]},
      {title:"C. Ứng phó & khôi phục",lessons:["incident-response"]}
    ]
  }
];
const SPECIALIZATION_TRACKS = [
  {
    id:"commercial", no:"A", title:"Ứng dụng thương mại",
    purpose:"Áp dụng khám phá nhu cầu, bán hàng tư vấn, xử lý phản đối và định vị vào sản phẩm hoặc dịch vụ thật.",
    entry:"Nên hoàn thành giai đoạn 03 (Giao tiếp & tương tác) và giai đoạn 05 (Đàm phán & bảo vệ lợi ích).",
    outcome:"Tạo hồ sơ nhu cầu, cuộc tư vấn có cấu trúc và định vị giá trị dựa trên bằng chứng.",
    assessment:"Một báo cáo khám phá khách hàng và bản định vị sản phẩm hoặc dịch vụ.",
    lessons:["customer-discovery","spin-selling","objection-handling","positioning"]
  },
  {
    id:"mentalism", no:"B", title:"Nghệ thuật trình diễn (Mentalism)",
    purpose:"Nghiên cứu kỹ thuật biểu diễn tạo ấn tượng đọc suy nghĩ và cơ chế nhận thức đằng sau chúng; không xem đây là khoa học đọc vị.",
    entry:"Nên hoàn thành giai đoạn 01 và 03; cần hiểu hiệu ứng Barnum, thiên kiến nhận thức và lắng nghe chủ động.",
    outcome:"Phân tích được kỹ thuật đọc nguội, ghi nhận cả dự đoán đúng và sai, đồng thời xây dựng tiết mục có sự đồng thuận.",
    assessment:"Bản phân tích một màn trình diễn hoặc kịch bản ngắn có quy tắc đồng thuận rõ ràng.",
    lessons:["cold-reading","mentalism"]
  }
];
try { state.bookmarks = new Set(JSON.parse(localStorage.getItem('reborn-bookmarks') || '[]')); } catch (_) {}

const STAGE_VISUALS = {
  foundations: { url:"https://images.pexels.com/photos/10141014/pexels-photo-10141014.jpeg?cs=srgb&dl=pexels-cottonbro-10141014.jpg&fm=jpg", alt:"Chân dung nghiêng trong ánh sáng tương phản" },
  "people-observation": { url:"https://images.pexels.com/photos/32731969/pexels-photo-32731969/free-photo-of-close-up-portrait-of-a-focused-eye.jpeg?auto=compress&dpr=1&h=750&w=1260", alt:"Cận cảnh mắt người trong ánh sáng tự nhiên" },
  communication: { url:"https://images.pexels.com/photos/4262001/pexels-photo-4262001.jpeg?auto=compress&dpr=1&h=750&w=1260", alt:"Hai người đang trao đổi trực tiếp" },
  "strategic-influence": { url:"https://images.pexels.com/photos/36973940/pexels-photo-36973940/free-photo-of-strategic-chess-pieces-on-a-board.jpeg?auto=compress&dpr=1&h=750&w=1260", alt:"Quân cờ trên bàn cờ, hình ảnh ẩn dụ cho chiến lược" },
  negotiation: { url:"https://images.pexels.com/photos/7693144/pexels-photo-7693144.jpeg?auto=compress&dpr=1&h=750&w=1260", alt:"Bắt tay trên bàn tài liệu thương lượng" },
  "human-security": { url:"https://images.pexels.com/photos/4973899/pexels-photo-4973899.jpeg?auto=compress&dpr=1&h=750&w=1260", alt:"Máy tính hiển thị biểu tượng khóa bảo mật" }
};
const TRACK_VISUALS = {
  commercial: { url:"https://images.pexels.com/photos/23496866/pexels-photo-23496866/free-photo-of-two-men-talking.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=750&w=1260", alt:"Hai doanh nhân trao đổi tại bàn làm việc" },
  mentalism: { url:"https://images.pexels.com/photos/6254939/pexels-photo-6254939.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=750&w=1260", alt:"Nghệ sĩ biểu diễn tiết mục ảo thuật bài tây cận cảnh" }
};

function renderLearningSystem() {
  const lessonRow = (id,index) => {
    const skill = state.skills.find(item => item.id === id);
    if (!skill) return "";
    const prereq = (skill.prerequisites || []).map(preId => state.skills.find(item => item.id === preId)?.title).filter(Boolean);
    return '<li class="curriculum-lesson">' +
      '<span class="lesson-number">' + String(index + 1).padStart(2,'0') + '</span>' +
      '<div class="curriculum-lesson-main"><div class="curriculum-lesson-title"><b>' + esc(skill.title) + '</b><span class="skill-level">' + esc(skill.level) + '</span></div>' +
      '<p>' + esc(skill.definition || skill.summary) + '</p>' +
      (prereq.length ? '<small>NÊN NẮM TRƯỚC: ' + esc(prereq.join(' · ')) + '</small>' : '<small>KHÔNG CẦN KIẾN THỨC TIÊN QUYẾT</small>') +
      '</div><button type="button" class="lesson-open" data-open-lesson="' + esc(id) + '">Mở bài <span>↗</span></button></li>';
  };
  if ($('#domainGrid')) {
    $('#domainGrid').innerHTML = LEARNING_STAGES.map((stage,stageIndex) => {
      const units = stage.units || [{title:"Nội dung giai đoạn",lessons:stage.lessons}];
      const unitMarkup = units.map(unit =>
        '<section class="curriculum-unit"><h4 class="curriculum-unit-title">' + esc(unit.title) + '</h4>' +
        '<ol class="curriculum-lesson-list">' +
        unit.lessons.map(id => lessonRow(id,stage.lessons.indexOf(id))).join('') +
        '</ol></section>'
      ).join('');
      return '<details class="curriculum-stage" ' + (stageIndex===0?'open':'') + '>' +
        '<summary><span class="stage-visual"><img src="' + esc((STAGE_VISUALS[stage.id] || {}).url || "") + '" alt="' + esc((STAGE_VISUALS[stage.id] || {}).alt || "") + '" loading="lazy" decoding="async"></span><span class="stage-index">' + esc(stage.no) + '</span><span class="stage-heading"><small>GIAI ĐOẠN ' + esc(stage.no) + ' · ' + stage.lessons.length + ' BÀI HỌC</small><b>' + esc(stage.title) + '</b><em>' + esc(stage.outcome) + '</em></span><span class="stage-chevron">+</span></summary>' +
        '<div class="stage-body"><div class="stage-purpose"><small>MỤC TIÊU GIAI ĐOẠN</small><p>' + esc(stage.purpose) + '</p></div>' +
        unitMarkup +
        '<div class="stage-assessment"><small>ĐIỂM KIỂM TRA CUỐI GIAI ĐOẠN</small><p>' + esc(stage.assessment) + '</p></div></div></details>';
    }).join('');
  
  
  }

  if ($('#trackGrid')) {
    $('#trackGrid').innerHTML = SPECIALIZATION_TRACKS.map(track =>
      '<article class="specialization-track"><div class="track-image"><img src="' + esc((TRACK_VISUALS[track.id] || {}).url || "") + '" alt="' + esc((TRACK_VISUALS[track.id] || {}).alt || "") + '" loading="lazy" decoding="async"><span>REBORN / SPECIAL STUDY</span></div><div class="track-top"><span>CHUYÊN ĐỀ TỰ CHỌN / NHÁNH ' + esc(track.no) + '</span><span>' + track.lessons.length + ' BÀI</span></div>' +
      '<h3>' + esc(track.title) + '</h3><p class="track-purpose">' + esc(track.purpose) + '</p>' +
      '<div class="track-entry"><small>KIẾN THỨC ĐẦU VÀO</small><p>' + esc(track.entry) + '</p></div>' +
      '<ol class="track-lessons">' + track.lessons.map((id,i) => {
        const skill=state.skills.find(item=>item.id===id);
        return skill ? '<li><span>' + String(i+1).padStart(2,'0') + '</span><div><b>' + esc(skill.title) + '</b><small>' + esc(skill.definition || skill.summary) + '</small></div><button type="button" data-open-lesson="' + esc(id) + '">Mở bài ↗</button></li>' : '';
      }).join('') + '</ol>' +
      '<div class="track-assessment"><small>ĐẦU RA CUỐI CHUYÊN ĐỀ</small><p>' + esc(track.assessment) + '</p></div></article>'
    ).join('');
  
  
  }

  $$('[data-open-lesson]').forEach(button => button.addEventListener('click', () => openLesson(button.dataset.openLesson)));
}
function renderFilters() {
  if (!$('#filters')) return;
  const ordered = [
    'Tất cả',
    'Khoa học hành vi',
    'Quan sát hành vi',
    'Giao tiếp & tương tác',
    'Tư duy chiến lược',
    'Ảnh hưởng & đàm phán',
    'An ninh con người',
    'Ứng dụng thương mại',
    'Nghệ thuật trình diễn'
  ];
  const available = new Set(state.skills.map(s=>s.domain));
  const domains = ordered.filter((domain,i)=>i===0||available.has(domain));
  $('#filters').innerHTML = domains.map(d =>
    '<button class="filter ' + (d===state.domain?'active':'') + '" data-domain="' + esc(d) + '">' + esc(d) + '</button>'
  ).join('');
  $$('#filters [data-domain]').forEach(button=>button.addEventListener('click',()=>{
    state.domain=button.dataset.domain; state.focusSkill=null; renderFilters(); renderSkills();
  }));
}
function skillCard(skill) {
  const saved=state.bookmarks.has(skill.id);
  const related=(skill.related||[]).map(id=>{
    const target=state.skills.find(s=>s.id===id);
    return target?'<a href="#skill-'+esc(id)+'">'+esc(target.title)+'</a>':'';
  }).filter(Boolean).join(' · ');
  const prerequisites=(skill.prerequisites||[]).map(id=>{
    const target=state.skills.find(s=>s.id===id);
    return target?'<a href="#skill-'+esc(id)+'">'+esc(target.title)+'</a>':'';
  }).filter(Boolean).join(' · ');
  const terms=(skill.terms||[]).map(term=>'<li><strong>'+esc(term.vi)+'</strong> <span>(' + esc(term.en) + ')</span></li>').join('');
  const outcomes=(skill.learningOutcomes||[]).map(item=>'<li>'+esc(item)+'</li>').join('');
  const cases=(skill.useCases||[skill.when]).map(item=>'<li>'+esc(item)+'</li>').join('');
  const ex=skill.exercise||{};
  const practice='<div class="exercise-panel"><div class="exercise-head"><div><small>BÀI TẬP THỰC HÀNH</small><h4>'+esc(ex.title||'Bài tập ứng dụng')+'</h4></div><span>'+esc(ex.estimatedMinutes||15)+' PHÚT</span></div>'+
    '<div class="exercise-step"><b>1. Tình huống</b><p>'+esc(ex.scenario||skill.when||'')+'</p></div>'+
    '<div class="exercise-step"><b>2. Yêu cầu thực hiện</b><p>'+esc(ex.instructions||'')+'</p></div>'+
    '<div class="exercise-output"><small>ĐẦU RA CẦN CÓ</small><p>'+esc(ex.deliverable||'')+'</p></div>'+
    '<div class="exercise-check"><small>TIÊU CHÍ HOÀN THÀNH</small><p>'+esc(ex.successCriteria||'')+'</p></div></div>';
  const track=skill.domainKind==='core'?'Chuyên ngành cốt lõi':'Chuyên đề tự chọn';
  return '<article class="skill-card" id="skill-'+esc(skill.id)+'">'+
    '<div class="skill-head"><div class="skill-overline"><span class="skill-domain">'+esc(skill.domain)+'</span><span class="skill-level">'+esc(skill.level)+'</span></div>'+
    '<h3>'+esc(skill.title)+'</h3><div class="definition-label">ĐỊNH NGHĨA</div><p class="summary">'+esc(skill.definition||skill.summary)+'</p>'+
    '<div class="skill-quick-meta"><span>'+esc(skill.subdomain||'')+'</span><span>THỜI LƯỢNG '+esc(ex.estimatedMinutes||15)+' PHÚT</span></div></div>'+
    '<div class="skill-foot"><small>BÀI HỌC REBORN</small><div>'+
    '<button class="bookmark '+(saved?'saved':'')+'" data-bookmark="'+esc(skill.id)+'" aria-label="Lưu bài học">'+(saved?'★':'☆')+'</button>'+
    '<button class="expand" data-expand="'+esc(skill.id)+'">Xem nội dung & bài tập ↓</button></div></div>'+
    '<div class="skill-detail" id="detail-'+esc(skill.id)+'" hidden>'+
    '<div class="lesson-section"><small class="lesson-kicker">01 / TÌNH HUỐNG SỬ DỤNG</small><h4>Trường hợp nên sử dụng</h4><ul>'+cases+'</ul></div>'+
    practice+
    '<div class="lesson-section"><small class="lesson-kicker">03 / QUY TRÌNH</small><h4>Các bước thực hiện</h4><ol>'+(skill.steps||[]).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></div>'+
    (outcomes?'<div class="lesson-section"><small class="lesson-kicker">04 / NĂNG LỰC ĐẠT ĐƯỢC</small><h4>Sau bài này, bạn cần làm được</h4><ul>'+outcomes+'</ul></div>':'')+
    '<div class="lesson-section"><small class="lesson-kicker">05 / VỊ TRÍ TRONG HỆ THỐNG</small><h4>Phân loại & kiến thức cần học trước</h4><p>'+esc(track+' · '+(skill.subdomain||''))+'</p><p>'+(prerequisites||'Không yêu cầu kiến thức tiên quyết.')+'</p></div>'+
    (terms?'<div class="lesson-section"><small class="lesson-kicker">06 / THUẬT NGỮ</small><h4>Giải nghĩa thuật ngữ chuyên ngành</h4><ul class="glossary-list">'+terms+'</ul></div>':'')+
    '<div class="lesson-section"><small class="lesson-kicker">07 / GIỚI HẠN & PHÒNG VỆ</small><h4>Giới hạn và cách kiểm tra ngược</h4><p>'+esc(skill.caution)+'</p><p>'+esc(skill.counter)+'</p><div class="say">'+esc(skill.say)+'</div></div>'+
    '<div class="lesson-section"><small class="lesson-kicker">08 / NGUỒN TRI THỨC</small><h4>Nền tảng và loại bằng chứng</h4><p>'+esc(skillTypeLabels[skill.skillType]||skill.skillType||'Chưa phân loại')+' · '+esc(skill.evidenceLabel||'Chưa được đánh giá')+'</p><p><b>Kiến thức liên quan:</b> '+(related||'Chưa có liên kết chéo.')+'</p><div class="skill-sources"><a href="'+esc(skill.source)+'" target="_blank" rel="noopener">Mở nguồn tham khảo ↗</a></div></div></div></article>';
}
function renderSkills() {
  if (!$('#skillGrid')) return;
  const query = ($('#search')?.value || state.query).toLocaleLowerCase('vi');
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
  if ($('#skillCount')) $('#skillCount').textContent = visible.length + ' / ' + state.skills.length + (state.focusSkill ? ' BÀI ĐANG ĐƯỢC CHỌN' : ' BÀI TRONG THƯ VIỆN');
  const focusStatus = $('#lessonFocusStatus');
  if (focusStatus) { focusStatus.hidden = !state.focusSkill; focusStatus.innerHTML = state.focusSkill ? '<span>ĐANG MỞ BÀI: <b>' + esc(state.skills.find(s => s.id === state.focusSkill)?.title || '') + '</b></span><button type="button" id="clearLessonFocus">Trở về toàn bộ thư viện ×</button>' : ''; }
  const clearFocus = $('#clearLessonFocus');
  if (clearFocus) clearFocus.addEventListener('click', () => { state.focusSkill = null; renderSkills(); });
  if ($('#empty')) $('#empty').style.display = visible.length ? 'none' : 'block';
  $$('[data-expand]').forEach(button => button.addEventListener('click', () => {
    const detail = $('#detail-' + button.dataset.expand);
    const open = detail.hidden;
    detail.hidden = !open;
    button.textContent = open ? 'Thu gọn ↑' : 'Xem nội dung & bài tập ↓';
  }));
  $$('[data-bookmark]').forEach(button => button.addEventListener('click', () => {
    const id = button.dataset.bookmark;
    if (state.bookmarks.has(id)) state.bookmarks.delete(id); else state.bookmarks.add(id);
    localStorage.setItem('reborn-bookmarks', JSON.stringify(Array.from(state.bookmarks)));
    renderSkills();
  }));
}
function openLesson(id) {
  if (!$('#skillGrid')) { window.location.href = '/reborn/library/?skill=' + encodeURIComponent(id); return; }
  state.focusSkill = id;
  state.domain = 'Tất cả';
  state.savedOnly = false;
  state.query = '';
  if ($('#search')) $('#search').value = '';
  if ($('#savedOnly')) $('#savedOnly').textContent = 'Bài đã lưu ☆';
  renderFilters();
  renderSkills();
  const detail = $('#detail-' + id);
  const button = $('[data-expand="' + id + '"]');
  if (detail) detail.hidden = false;
  if (button) button.textContent = 'Thu gọn ↑';
  if ($('#skills')) $('#skills').scrollIntoView({behavior:'smooth',block:'start'});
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
    return skill ? '<li><a href="/reborn/library/?skill=' + encodeURIComponent(skillID) + '">' + esc(skill.title) + '</a></li>' : '';
  }).join('');
  $('#scenarioChecklist').innerHTML = scenario.check.map(item => '<li>' + esc(item) + '</li>').join('');
  $('#scenarioLine').textContent = '“' + scenario.line + '”';
}
function renderScenarios() {
  if (!$('#scenarioQuick')) return;
  $('#scenarioQuick').innerHTML = state.scenarios.map((s,i) =>
    '<button class="quick-option ' + (i === 0 ? 'active' : '') + '" data-scenario="' + esc(s.id) + '"><span>' + esc(s.title) + '</span><span>↗</span></button>'
  ).join('');
  $$('[data-scenario]').forEach(button => button.addEventListener('click', () => openScenario(button.dataset.scenario)));
  if (state.scenarios.length) openScenario(state.scenarios[0].id);
}
function initNotes() {
  if (!$('#noteForm')) return;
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
    const markdown = '# REBORN / Nhật ký thực địa\n\n' + all.map((row,i) =>
      '## ' + (i+1) + '. ' + (row.situation || 'Tình huống') + '\n\n_' + row.date + '_\n\n' +
      Object.keys(labels).map(k => '**' + labels[k] + '**\n\n' + (row[k] || '—')).join('\n\n')
    ).join('\n\n---\n\n');
    const url = URL.createObjectURL(new Blob([markdown], {type:'text/markdown;charset=utf-8'}));
    const a = document.createElement('a'); a.href = url; a.download = 'reborn-ghi-chu-thuc-dia.md'; a.click(); URL.revokeObjectURL(url);
  });
  $('#clearNotes').addEventListener('click', () => {
    if (confirm('Xóa toàn bộ ghi chú REBORN trên trình duyệt hiện tại?')) { localStorage.removeItem(key); update(); }
  });
  update();
}
function initMotion() {
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  const targets = document.querySelectorAll('.editorial-hero,.route-heading,.route-card,.section-heading,.curriculum-stage,.specialization-track,.skill-card,.scenario-picker,.scenario-result,.notebook,.source-grid article,.framework-step,.playbook-grid article');
  document.documentElement.classList.add('motion-ready');
  targets.forEach((item,index) => { item.classList.add('motion-item'); item.style.setProperty('--motion-delay', Math.min(index % 6,5) * 55 + 'ms'); });
  if (!('IntersectionObserver' in window)) { targets.forEach(item => item.classList.add('is-visible')); return; }
  const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }); }, {threshold:0.12,rootMargin:'0px 0px -35px 0px'});
  targets.forEach(item => observer.observe(item));
}

function initRouteNavigation() {
  const toggle = $('#navToggle'); const nav = $('#primaryNav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => { const open = nav.classList.toggle('is-open'); toggle.setAttribute('aria-expanded',String(open)); toggle.setAttribute('aria-label',open?'Đóng điều hướng':'Mở điều hướng'); });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click',() => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded','false'); }));
  }
  document.querySelectorAll('[data-route]').forEach(link => { if (link.dataset.route === document.body.dataset.route) link.setAttribute('aria-current','page'); });
}

async function init() {
  try {
    const responses = await Promise.all([fetch('/reborn/data/skills.json'),fetch('/reborn/data/scenarios.json')]);
    if (!responses[0].ok || !responses[1].ok) throw new Error('Không tải được JSON');
    const data = await Promise.all(responses.map(response => response.json()));
    state.skills=data[0]; state.scenarios=data[1];
    try { state.bookmarks=new Set(JSON.parse(localStorage.getItem('reborn-bookmarks')||'[]')); } catch (_) { state.bookmarks=new Set(); }
    if ($('#domainGrid') || $('#trackGrid')) renderLearningSystem();
    if ($('#filters')) renderFilters();
    if ($('#skillGrid')) {
      renderSkills();
      const search=$('#search'); if(search) search.addEventListener('input',event=>{state.query=event.target.value;renderSkills();});
      const saved=$('#savedOnly');
      if(saved) saved.addEventListener('click',()=>{state.savedOnly=!state.savedOnly;saved.textContent=state.savedOnly?'Đang xem bài đã lưu ★':'Bài đã lưu ☆';renderSkills();});
      const params=new URLSearchParams(window.location.search); const lessonID=params.get('skill');
      if(lessonID && state.skills.some(skill=>skill.id===lessonID)) { openLesson(lessonID); const target=$('#skill-'+lessonID); if(target) setTimeout(()=>target.scrollIntoView({behavior:'smooth',block:'start'}),120); }
      else if(params.get('saved')==='1' && saved) { state.savedOnly=true;saved.textContent='Đang xem bài đã lưu ★';renderSkills(); }
    }
    if ($('#scenarioQuick')) renderScenarios();
    if ($('#noteForm')) initNotes();
    if ($('#loading')) $('#loading').hidden=true;
    if ($('#manual')) $('#manual').hidden=false;
    initRouteNavigation(); initMotion();
  } catch(error) { if($('#loading')) $('#loading').textContent='Không tải được dữ liệu REBORN. Hãy tải lại trang hoặc kiểm tra kết nối.'; console.error(error); }
}
document.addEventListener('DOMContentLoaded',init);