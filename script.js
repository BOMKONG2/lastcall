// ---------- Live clock ----------
function tickClock(){
  document.querySelectorAll('.clock').forEach(function(el){
    var d = new Date();
    var pad = function(n){return String(n).padStart(2,'0');};
    el.textContent = 'LOCAL TIME ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  });
}
setInterval(tickClock, 1000);
tickClock();

// ---------- Content matrix (dispatch.html) ----------
var CONTENT_MATRIX = {
  "준비": {
    label: "준비 · 티켓팅 · 체크인 · 전면 무료",
    cells: {
      "오프라인": "창업·AI 트렌드 오픈 토크 밋업 (진입장벽 0)",
      "웨비나": "'이런 지원금도 있어?' 지원사업 소개 + AI 사업계획서 1p 5분 체험",
      "뉴스레터": "정부지원·AI 트렌드 큐레이션 (관망층 리텐션)",
      "아티클": "'지원사업 처음이라면' 입문·종류 정리 SEO",
      "SNS": "밈·카드뉴스로 인지, 단톡방 입장 유도"
    }
  },
  "지원": {
    label: "지원 · 게이트 · LAST CALL · 무료 참관 + 유료 첨삭",
    cells: {
      "오프라인": "프롬프트 바자회 / 마감 3일 벼락치기 첨삭 라이브 [기수제]",
      "웨비나": "Kstartup 공고 작성법, 항목별 작성 웨비나",
      "뉴스레터": "마감 임박 '라스트콜' 스팟 발송, 이번 주 마감 공고",
      "아티클": "항목별(문제인식·실현가능성·성장전략) 작성법 SEO",
      "SNS": "D-3 카운트다운, 단톡방 실시간 Q&A"
    }
  },
  "선정": {
    label: "선정 · 탑승 완료 · 이륙 · 전면 무료",
    cells: {
      "오프라인": "합격 축하 네트워킹 밋업",
      "웨비나": "협약 체결·수행 예고편 웨비나",
      "뉴스레터": "합격자 인터뷰, 협약 체크리스트",
      "아티클": "협약 체결 절차·주의사항",
      "SNS": "합격 인증 이벤트(이륙 스탬프)·공유 챌린지"
    }
  },
  "수행": {
    label: "수행 · 비행 중 · 무료 세션 + 유료 템플릿",
    cells: {
      "오프라인": "월간 기내식 토크 (잡담형 네트워킹)",
      "웨비나": "중간보고서 팁 + 젠닥 보고서 자동화 데모",
      "뉴스레터": "수행 실무 팁 + 정산 예열 콘텐츠",
      "아티클": "중간보고서·정산 대비 실무 아티클",
      "SNS": "창업자 일상·팁 숏폼, 단톡방 실무 Q&A"
    }
  },
  "정산": {
    label: "정산 · 착륙·수하물 · 무료 Q&A + 유료 자동화",
    cells: {
      "오프라인": "정산 지옥 탈출반 드롭인 라이브 [기수제]",
      "웨비나": "정산 서류 작성법 웨비나",
      "뉴스레터": "정산 체크리스트 + 완주 축하·재탑승 안내",
      "아티클": "정산 서류·영수증 정리 SEO",
      "SNS": "'정산 지옥' 공감 밈, 완주 인증 챌린지"
    }
  }
};

function initLoungeMatrix(){
  var tabs = document.querySelectorAll('.pill-tab[data-stage]');
  if(!tabs.length) return;
  var caption = document.querySelector('.matrix-caption');
  var grid = document.querySelector('.grid-5[data-matrix]');
  var channelOrder = ["오프라인","웨비나","뉴스레터","아티클","SNS"];

  function render(stage){
    var data = CONTENT_MATRIX[stage];
    caption.textContent = data.label;
    grid.innerHTML = channelOrder.map(function(ch){
      return '<div class="matrix-card"><div class="ch">'+ch+'</div><p>'+data.cells[ch]+'</p></div>';
    }).join('');
  }

  tabs.forEach(function(tab){
    tab.addEventListener('click', function(){
      tabs.forEach(function(t){t.classList.remove('active');});
      tab.classList.add('active');
      render(tab.getAttribute('data-stage'));
    });
  });
  render('준비');
}

// ---------- Self check-in (meetups.html) ----------
var SELF_TAG = {
  "LC-01": {
    stage:"준비",
    question:"사업계획서, 어디까지 와 있나요?",
    options:["관심만 (개념 없음)","아이템 있으나 시작 못함","초안은 썼으나 미지원"]
  },
  "LC-02": {
    stage:"지원",
    question:"지원사업 지원, 몇 번째인가요?",
    options:["처음 넣어봄 (공고 탐색 중)","넣었다 떨어진 재도전","마감 임박 실전 작성 중 (기수제 유료)"]
  },
  "LC-03": {
    stage:"선정",
    question:"합격 인증하기",
    options:["인증샷 올리고 이륙 스탬프 받기"]
  },
  "LC-04": {
    stage:"수행",
    question:"수행 어느 시점인가요?",
    options:["세부 구간은 준비 중입니다 (착수~중간보고~정산 임박)"]
  },
  "LC-05": {
    stage:"정산",
    question:"정산 시작했나요?",
    options:["정산 서류 체크리스트 받기"]
  }
};

function initSelfCheckin(){
  var opts = document.querySelectorAll('.gate-opt[data-gate]');
  if(!opts.length) return;
  var panel = document.querySelector('.tagging-panel');

  function render(code){
    var d = SELF_TAG[code];
    panel.innerHTML =
      '<div class="k">SELF-TAGGING · GATE '+d.stage+'</div>'+
      '<h4>'+d.question+'</h4>'+
      '<div class="chip-row">'+ d.options.map(function(o){return '<span class="chip">'+o+'</span>';}).join('') +'</div>';
    panel.style.display = 'block';
  }

  opts.forEach(function(opt){
    opt.addEventListener('click', function(){
      opts.forEach(function(o){o.classList.remove('active');});
      opt.classList.add('active');
      render(opt.getAttribute('data-gate'));
    });
  });

  // open LC-01 by default if URL has #gate
  if(location.hash === '#gate'){
    opts[0].click();
  }
}

// ---------- Magazine filter ----------
function initMagazineFilter(){
  var pills = document.querySelectorAll('.filter-row .pill-tab[data-filter]');
  if(!pills.length) return;
  var cards = document.querySelectorAll('.article-card[data-stage]');

  pills.forEach(function(p){
    p.addEventListener('click', function(){
      pills.forEach(function(x){x.classList.remove('active');});
      p.classList.add('active');
      var f = p.getAttribute('data-filter');
      cards.forEach(function(c){
        var show = (f === '전체') || (c.getAttribute('data-stage') === f);
        c.style.display = show ? '' : 'none';
      });
    });
  });
}

// ---------- Black box (blackbox.html) ----------
var BB_STORAGE_KEY = 'lastcall_blackbox_posts';
var BB_SEED = [
  {id:'seed-1', gate:'지원', text:'사업계획서 문제인식 파트를 세 번째 다시 쓰고 있습니다. 이게 맞는 방향인지도 모르겠어요.', time: Date.now() - 1000*60*60*3, likes: 12},
  {id:'seed-2', gate:'준비', text:'아직 아이템도 명확하지 않은데 지원사업부터 알아보는 게 맞는 걸까요. 다들 이렇게 시작하나요.', time: Date.now() - 1000*60*60*20, likes: 8},
  {id:'seed-3', gate:'선정', text:'붙었는데 오히려 더 막막합니다. 이제부터 진짜 시작이라는 게 실감 나서요.', time: Date.now() - 1000*60*60*40, likes: 5}
];

function bbLoad(){
  try{
    var raw = localStorage.getItem(BB_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){ return []; }
}
function bbSave(posts){
  try{ localStorage.setItem(BB_STORAGE_KEY, JSON.stringify(posts)); }catch(e){}
}
function bbTimeAgo(ts){
  var diff = Math.max(0, Date.now() - ts);
  var h = Math.floor(diff / (1000*60*60));
  if(h < 1) return '방금 전';
  if(h < 24) return h + '시간 전';
  return Math.floor(h/24) + '일 전';
}

function initBlackbox(){
  var list = document.getElementById('bbList');
  if(!list) return;
  var input = document.getElementById('bbInput');
  var gateSelect = document.getElementById('bbGate');
  var submitBtn = document.getElementById('bbSubmit');

  function render(){
    var userPosts = bbLoad();
    var all = userPosts.concat(BB_SEED).sort(function(a,b){ return b.time - a.time; });
    list.innerHTML = all.map(function(p){
      return '<div class="blackbox-post" data-id="'+p.id+'">'
        + '<div class="blackbox-post-head"><span class="bb-gate">GATE · '+p.gate+'</span><span>'+bbTimeAgo(p.time)+'</span></div>'
        + '<p>'+p.text.replace(/</g,'&lt;')+'</p>'
        + '<button class="blackbox-like" data-id="'+p.id+'">🤍 공감 <span class="bb-like-count">'+p.likes+'</span></button>'
        + '</div>';
    }).join('') || '<p class="sub">아직 기록이 없습니다. 첫 기록을 남겨보세요.</p>';

    list.querySelectorAll('.blackbox-like').forEach(function(btn){
      btn.addEventListener('click', function(){
        var id = btn.getAttribute('data-id');
        var userPosts = bbLoad();
        var found = userPosts.find(function(p){ return p.id === id; });
        if(found){
          found.likes += 1;
          bbSave(userPosts);
          render();
        } else {
          var countEl = btn.querySelector('.bb-like-count');
          countEl.textContent = parseInt(countEl.textContent, 10) + 1;
          btn.disabled = true;
        }
      });
    });
  }

  submitBtn.addEventListener('click', function(){
    var text = input.value.trim();
    if(!text) return;
    var posts = bbLoad();
    posts.unshift({
      id: 'p-' + Date.now(),
      gate: gateSelect.value,
      text: text,
      time: Date.now(),
      likes: 0
    });
    bbSave(posts);
    input.value = '';
    render();
  });

  render();
}

// ---------- Auth tabs (login.html) ----------
function initAuthTabs(){
  var tabs = document.querySelectorAll('.auth-tabs .pill-tab[data-auth]');
  if(!tabs.length) return;
  var panels = document.querySelectorAll('[data-auth-panel]');

  tabs.forEach(function(tab){
    tab.addEventListener('click', function(){
      tabs.forEach(function(t){t.classList.remove('active');});
      tab.classList.add('active');
      var target = tab.getAttribute('data-auth');
      panels.forEach(function(p){
        p.style.display = (p.getAttribute('data-auth-panel') === target) ? 'flex' : 'none';
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', function(){
  initLoungeMatrix();
  initSelfCheckin();
  initMagazineFilter();
  initBlackbox();
  initAuthTabs();
});
