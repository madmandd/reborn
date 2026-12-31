const state = { skills: [], scenarios: [], domain: 'Tất cả', query: '', savedOnly: false, focusSkill: null, bookmarks: new Set(), completedLessons: new Set() };
const $ = (q, root = document) => root.querySelector(q);
const $$ = (q, root = document) => Array.from(root.querySelectorAll(q));
const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const skillTypeLabels = {
  framework:'Khung thực hành', technique:'Kỹ thuật',
  'communication-method':'Phương pháp giao tiếp', 'negotiation-framework':'Khung đàm phán',
  'defensive-protocol':'Quy trình phòng vệ', 'observation-method':'Phương pháp quan sát',
  'observation-framework':'Khung mô tả quan sát', 'performance-method':'Kỹ thuật trình diễn',
  'psychological-concept':'Khái niệm tâm lý học', 'personality-model':'Mô hình tính cách',
  'influence-framework':'Khung phân tích ảnh hưởng', 'communication-framework':'Khung truyền đạt',
  'interpersonal-protocol':'Quy trình tương tác cá nhân', 'security-concept':'Khái niệm an ninh',
  'security-protocol':'Quy trình an ninh', 'defensive-communication-method':'Phương pháp giao tiếp phòng vệ',
  'security-method':'Phương pháp tự kiểm toán an ninh', 'research-method':'Phương pháp nghiên cứu',
  'sales-framework':'Khung bán hàng', 'sales-method':'Phương pháp chẩn đoán bán hàng',
  'marketing-framework':'Khung marketing', 'interpretive-framework':'Lăng kính diễn giải',
  'strategic-framework':'Khung phân tích chiến lược', 'analytical-model':'Mô hình phân tích',
  'decision-tool':'Công cụ cải thiện quyết định'
};
const LEARNING_STAGES = [
  {
    id:"human-security", no:"01",
    title:"Phòng vệ trước giả mạo đối tác trong thanh toán",
    purpose:"Tập trung vào một rủi ro có thật trong giao dịch doanh nghiệp: kẻ gian giả danh nhà cung cấp hoặc chiếm quyền tài khoản đối tác để yêu cầu đổi tài khoản thụ hưởng. Nghiên cứu toàn bộ chuỗi từ thu thập thông tin, gây áp lực, xác minh đến ứng phó.",
    outcome:"Có thể tạm giữ một yêu cầu bất thường, xác minh qua kênh độc lập, phân tách quyền thanh toán và xử lý có tổ chức khi xảy ra sự cố.",
    assessment:"Hoàn thành hồ sơ xử lý một yêu cầu đổi tài khoản: mô hình đe dọa, biên bản xác minh, quy trình phê duyệt kép, bộ chứng cứ và kế hoạch ứng phó.",
    lessons:["social-engineering","verification","elicitation","osint","incident-response"],
    units:[
      {title:"01. Hiểu thủ đoạn và các điểm bị khai thác",lessons:["social-engineering","elicitation","osint"]},
      {title:"02. Xác minh và kiểm soát lệnh thanh toán",lessons:["verification"]},
      {title:"03. Ngăn thiệt hại và khôi phục",lessons:["incident-response"]}
    ]
  }
];
const SPECIALIZATION_TRACKS = [
  {
    id:"commercial", no:"01",
    title:"Phòng vệ trước giả mạo nhà cung cấp và đổi tài khoản thanh toán",
    purpose:"Một chuyên đề duy nhất, đi từ cơ chế tấn công đến quy trình kiểm soát có thể áp dụng cho cửa hàng, doanh nghiệp nhỏ, bộ phận kế toán, mua hàng và vận tải.",
    entry:"Không yêu cầu nền tảng an ninh mạng. Cần một quy trình thanh toán hoặc một chuỗi giao dịch mẫu để thực hành.",
    outcome:"Thiết kế được quy trình xác minh thay đổi người thụ hưởng, phê duyệt tách biệt và ứng phó khi phát hiện chuyển khoản bất thường.",
    assessment:"Nộp bộ hồ sơ gồm sơ đồ luồng thanh toán, kịch bản xác minh, bảng phân quyền và kế hoạch ứng phó sự cố.",
    lessons:["social-engineering","elicitation","osint","verification","incident-response"]
  }
];
const STAGE_VISUALS = {
  foundations: { url:"https://images.pexels.com/photos/10141014/pexels-photo-10141014.jpeg?cs=srgb&dl=pexels-cottonbro-10141014.jpg&fm=jpg", alt:"Chân dung nghiêng trong ánh sáng tương phản" },
  "people-observation": { url:"https://images.pexels.com/photos/32731969/pexels-photo-32731969/free-photo-of-close-up-portrait-of-a-focused-eye.jpeg?auto=compress&dpr=1&h=750&w=1260", alt:"Cận cảnh mắt người trong ánh sáng tự nhiên" },
  communication: { url:"https://images.pexels.com/photos/4262001/pexels-photo-4262001.jpeg?auto=compress&dpr=1&h=750&w=1260", alt:"Hai người đang trao đổi trực tiếp" },
  "strategic-influence": { url:"https://images.pexels.com/photos/36973940/pexels-photo-36973940/free-photo-of-strategic-chess-pieces-on-a-board.jpeg?auto=compress&dpr=1&h=750&w=1260", alt:"Quân cờ trên bàn cờ, hình ảnh ẩn dụ cho chiến lược" },
  negotiation: { url:"https://images.pexels.com/photos/7693144/pexels-photo-7693144.jpeg?auto=compress&dpr=1&h=750&w=1260", alt:"Bắt tay trên bàn tài liệu thương lượng" },
  "human-security": { url:"https://images.pexels.com/photos/4973899/pexels-photo-4973899.jpeg?auto=compress&dpr=1&h=750&w=1260", alt:"Máy tính hiển thị biểu tượng khóa bảo mật" }
};
const TRACK_VISUALS = {
  commercial: { url:"https://images.pexels.com/photos/6964119/pexels-photo-6964119.jpeg?auto=compress&cs=tinysrgb&w=2000", alt:"Hai người đối chiếu chứng từ tài chính, sử dụng máy tính và điện thoại tại bàn làm việc" },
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
      '</div><button type="button" class="lesson-open" data-open-lesson="' + esc(id) + '">Mở nội dung <span>↗</span></button></li>';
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
    const shortLabels = {
      'social-engineering':'Nhận diện',
      'elicitation':'Dò hỏi',
      'osint':'Dấu vết số',
      'verification':'Xác minh',
      'incident-response':'Ứng phó'
    };
    const stepList = items => (items || []).map((item,index) =>
      '<li><span class="track-step-no">' + String(index+1).padStart(2,'0') + '</span><p>' + esc(item) + '</p></li>'
    ).join('');

    $('#trackGrid').innerHTML = SPECIALIZATION_TRACKS.map(track => {
      const lessonMarkup = track.lessons.map((id,index) => {
        const skill = state.skills.find(item => item.id === id);
        if (!skill) return '';
        const exercise = skill.exercise || {};
        const completed = state.completedLessons.has(id);
        const prerequisites = (skill.prerequisites || []).map(preId =>
          state.skills.find(item => item.id === preId)?.title
        ).filter(Boolean);
        const terms = (skill.terms || []).map(term =>
          '<div class="track-term"><b>' + esc(term.vi) + '</b><span>' + esc(term.en) + '</span></div>'
        ).join('');

        return '<details class="track-lesson' + (completed ? ' is-complete' : '') + '" id="lesson-' + esc(id) + '" name="track-lessons" data-lesson-id="' + esc(id) + '" ' + (index === 0 ? 'open' : '') + '>' +
          '<summary><span class="track-lesson-number">' + String(index+1).padStart(2,'0') + '</span>' +
          '<span class="track-lesson-heading"><small>BÀI ' + String(index+1).padStart(2,'0') + ' / ' + esc(skill.level || 'NỀN TẢNG') + '</small>' +
          '<b>' + esc(skill.title) + '</b><em>' + esc(skill.summary || '') + '</em></span>' +
          '<span class="track-lesson-time">' + esc(exercise.estimatedMinutes || 20) + ' phút <i aria-hidden="true">+</i></span></summary>' +
          '<div class="track-lesson-body">' +
            '<section class="track-teaching-block track-definition"><small>01 / KIẾN THỨC CỐT LÕI</small><p>' + esc(skill.definition || skill.summary || '') + '</p></section>' +
            '<section class="track-teaching-block"><small>02 / KHI NÀO CẦN ÁP DỤNG</small><p>' + esc(skill.when || '') + '</p></section>' +
            '<section class="track-teaching-block"><small>03 / QUY TRÌNH THỰC HIỆN</small><ol class="track-step-list">' + stepList(skill.steps) + '</ol></section>' +
            '<section class="track-teaching-block"><small>04 / KẾT QUẢ HỌC TẬP</small><ul class="track-outcomes">' +
              (skill.learningOutcomes || []).map(item => '<li>' + esc(item) + '</li>').join('') +
            '</ul></section>' +
            '<section class="track-exercise"><div class="track-exercise-head"><small>05 / BÀI TẬP THỰC HÀNH</small><b>' + esc(exercise.estimatedMinutes || 20) + ' PHÚT</b></div>' +
              '<h4>' + esc(exercise.title || 'Bài tập ứng dụng') + '</h4>' +
              '<div class="track-exercise-part"><b>Tình huống</b><p>' + esc(exercise.scenario || '') + '</p></div>' +
              '<div class="track-exercise-part"><b>Yêu cầu thực hiện</b><p>' + esc(exercise.instructions || '') + '</p></div>' +
              '<div class="track-exercise-result"><small>SẢN PHẨM CẦN TẠO</small><p>' + esc(exercise.deliverable || '') + '</p></div>' +
              '<div class="track-exercise-result"><small>TIÊU CHÍ HOÀN THÀNH</small><p>' + esc(exercise.successCriteria || '') + '</p></div>' +
            '</section>' +
            '<section class="track-teaching-block"><small>06 / GIỚI HẠN VÀ BIỆN PHÁP PHÒNG VỆ</small>' +
              '<p>' + esc(skill.caution || '') + '</p><p class="track-counter"><b>Hành động an toàn:</b> ' + esc(skill.counter || '') + '</p>' +
            '</section>' +
            (skill.say ? '<section class="track-model-sentence"><small>CÂU NÓI CÓ THỂ DÙNG TRONG THỰC TẾ</small><p>“' + esc(skill.say) + '”</p></section>' : '') +
            (terms ? '<section class="track-teaching-block"><small>07 / THUẬT NGỮ CẦN NHỚ</small><div class="track-terms">' + terms + '</div></section>' : '') +
            '<div class="track-lesson-foot"><span>' +
              (prerequisites.length ? 'Kiến thức nên học trước: ' + esc(prerequisites.join(' · ')) : 'Bài học nền tảng · Không yêu cầu kiến thức tiên quyết') +
            '</span>' +
            (skill.source ? '<a href="' + esc(skill.source) + '" target="_blank" rel="noopener noreferrer">Mở nguồn tham khảo ↗</a>' : '') +
            '<button type="button" class="track-complete-button" data-complete-lesson="' + esc(id) + '" aria-pressed="' + String(completed) + '">' +
              (completed ? '✓ Đã hoàn thành · Bỏ đánh dấu' : 'Đánh dấu đã hoàn thành') +
            '</button></div>' +
          '</div></details>';
      }).join('');

      const navMarkup = track.lessons.map((id,index) =>
        '<a href="#lesson-' + esc(id) + '" data-jump-lesson="' + esc(id) + '" title="' + esc(state.skills.find(item => item.id === id)?.title || '') + '">' +
          '<span>' + String(index+1).padStart(2,'0') + '</span>' + esc(shortLabels[id] || 'Bài học') +
        '</a>'
      ).join('');

      return '<article class="specialization-track specialization-track-full">' +
        '<figure class="track-image"><img src="' + esc((TRACK_VISUALS[track.id] || {}).url || "") + '" alt="' + esc((TRACK_VISUALS[track.id] || {}).alt || "") + '" loading="eager" decoding="async">' +
          '<figcaption><span>HỒ SƠ THỰC HÀNH</span>Đối chiếu chứng từ, thông tin liên hệ và yêu cầu thanh toán trong một tình huống doanh nghiệp.</figcaption></figure>' +
        '<div class="track-body">' +
          '<div class="track-top"><span>CHUYÊN ĐỀ TRỌNG TÂM / PHẦN ' + esc(track.no) + '</span><span>' + track.lessons.length + ' BÀI HỌC · THEO TRÌNH TỰ</span></div>' +
          '<h3>' + esc(track.title) + '</h3>' +
          '<p class="track-purpose">' + esc(track.purpose) + '</p>' +
          '<div class="track-entry"><small>ĐIỂM XUẤT PHÁT</small><p>' + esc(track.entry) + '</p></div>' +
          '<div class="track-outcome-banner"><small>NĂNG LỰC CẦN ĐẠT</small><p>' + esc(track.outcome) + '</p></div>' +
          '<section class="track-progress" aria-label="Tiến độ học tập">' +
            '<div class="track-progress-head"><div><small>TIẾN ĐỘ CỦA BẠN</small><b id="trackProgressText">0 / ' + track.lessons.length + ' bài hoàn thành</b></div>' +
            '<span id="trackProgressPercent">0%</span></div>' +
            '<div class="track-progress-rail" role="progressbar" aria-label="Tiến độ hoàn thành khóa học" aria-valuemin="0" aria-valuemax="' + track.lessons.length + '" aria-valuenow="0" id="trackProgressBar"><span id="trackProgressFill"></span></div>' +
            '<p>Tiến độ được lưu trên trình duyệt hiện tại. Hãy đánh dấu sau khi hoàn thành cả phần đọc và bài tập.</p>' +
          '</section>' +
          '<nav class="track-navigation" aria-label="Điều hướng năm bài học"><span>ĐI ĐẾN BÀI</span>' + navMarkup + '</nav>' +
          '<div class="track-curriculum-heading"><small>GIÁO TRÌNH / 01 — 05</small><h4>Năm bước của một quy trình phòng vệ</h4>' +
            '<p>Học theo thứ tự. Mỗi bài giải quyết một phần của cùng một tình huống, từ nhận diện dấu hiệu đến hành động khi sự cố đã xảy ra.</p></div>' +
          '<div class="track-lessons">' + lessonMarkup + '</div>' +
          '<div class="track-assessment"><small>ĐÁNH GIÁ CUỐI CHUYÊN ĐỀ</small><p>' + esc(track.assessment) + '</p></div>' +
        '</div></article>';
    }).join('');

    $$('[data-jump-lesson]').forEach(link => link.addEventListener('click', event => {
      event.preventDefault();
      const id = link.dataset.jumpLesson;
      const target = $('#lesson-' + id);
      if (!target) return;
      target.open = true;
      target.scrollIntoView({behavior:'smooth',block:'start'});
    }));
    $$('[data-complete-lesson]').forEach(button => button.addEventListener('click', () => {
      const id = button.dataset.completeLesson;
      if (state.completedLessons.has(id)) state.completedLessons.delete(id);
      else state.completedLessons.add(id);
      try { localStorage.setItem('reborn-specialization-progress-v1', JSON.stringify(Array.from(state.completedLessons))); } catch (_) {}
      updateSpecializationProgress(track);
    }));
    updateSpecializationProgress(track);
  }
  $$('[data-open-lesson]').forEach(button => button.addEventListener('click', () => openLesson(button.dataset.openLesson)));
}
function updateSpecializationProgress(track) {
  if (!track) return;
  const completed = track.lessons.filter(id => state.completedLessons.has(id)).length;
  const total = track.lessons.length;
  const percent = total ? Math.round(completed / total * 100) : 0;
  const text = $('#trackProgressText');
  const percentText = $('#trackProgressPercent');
  const fill = $('#trackProgressFill');
  const bar = $('#trackProgressBar');
  if (text) text.textContent = completed + ' / ' + total + ' bài hoàn thành';
  if (percentText) percentText.textContent = percent + '%';
  if (fill) fill.style.width = percent + '%';
  if (bar) bar.setAttribute('aria-valuenow', String(completed));
  $$('[data-complete-lesson]').forEach(button => {
    const done = state.completedLessons.has(button.dataset.completeLesson);
    button.setAttribute('aria-pressed', String(done));
    button.textContent = done ? '✓ Đã hoàn thành · Bỏ đánh dấu' : 'Đánh dấu đã hoàn thành';
    const lesson = button.closest('.track-lesson');
    if (lesson) lesson.classList.toggle('is-complete', done);
  });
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
  const track=skill.domainKind==='core'?'Nội dung cốt lõi':'Chuyên đề trọng tâm';
  return '<article class="skill-card" id="skill-'+esc(skill.id)+'">'+
    '<div class="skill-head"><div class="skill-overline"><span class="skill-domain">'+esc(skill.domain)+'</span><span class="skill-level">'+esc(skill.level)+'</span></div>'+
    '<h3>'+esc(skill.title)+'</h3><div class="definition-label">ĐỊNH NGHĨA</div><p class="summary">'+esc(skill.definition||skill.summary)+'</p>'+
    '<div class="skill-quick-meta"><span>'+esc(skill.subdomain||'')+'</span><span>THỜI LƯỢNG '+esc(ex.estimatedMinutes||15)+' PHÚT</span></div></div>'+
    '<div class="skill-foot"><small>BÀI HỌC REBORN</small><div>'+
    '<button class="bookmark '+(saved?'saved':'')+'" data-bookmark="'+esc(skill.id)+'" aria-label="Lưu bài học">'+(saved?'★':'☆')+'</button>'+
    '<button class="expand" data-expand="'+esc(skill.id)+'">Mở phân tích & bài tập ↓</button></div></div>'+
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
    button.textContent = open ? 'Thu gọn ↑' : 'Mở phân tích & bài tập ↓';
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
  const targets = document.querySelectorAll('.editorial-hero,.route-heading,.route-card,.section-heading,.curriculum-stage,.specialization-track,.track-image,.track-progress,.track-curriculum-heading,.track-lesson,.track-exercise,.track-assessment,.skill-card,.scenario-picker,.scenario-result,.notebook,.source-grid article,.framework-step,.playbook-grid article,.dossier-section,.dossier-card,.dossier-step,.dossier-source,.payment-case-card');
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
    try { state.completedLessons=new Set(JSON.parse(localStorage.getItem('reborn-specialization-progress-v1')||'[]')); } catch (_) { state.completedLessons=new Set(); }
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