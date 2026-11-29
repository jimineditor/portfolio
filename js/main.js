// ---- EDIT NAVIGATION ----
  // 1. YouTube 링크 넣는 곳: 아래 VIDEOS 배열에 url 또는 id 값을 넣습니다.
  // 2. 롱폼 영상 예시: {cat:"롱폼", channel:"DONGHAK", url:"https://www.youtube.com/watch?v=zKo46LYb7J8", views:32000}
  // 3. 숏폼 영상 예시: {cat:"숏폼", url:"https://www.youtube.com/shorts/YouTube영상ID"}
  // 4. 카테고리는 숏폼 / 롱폼 두 가지뿐입니다. (CATS 배열)
  // 5. 롱폼에서 맨 앞에 보여줄 채널 수정: LONG_PRIORITY 배열을 수정합니다.
  // 6. 롱폼 채널 필터 버튼 순서 수정: LONG_CHANNELS 배열을 수정합니다.

// ---- DATA ----
  // 카테고리 표시 순서
  const CATS = ["ALL","숏폼","롱폼"];
  const CAT_META = {
    "숏폼": {itemLabel:"SHORTS", note:"Vertical edits", layout:"shorts"},
    "롱폼": {itemLabel:"VIDEOS", note:"Landscape edits"}
  };
  // 롱폼에서 맨 앞(1번칸부터)에 노출할 채널. 앞에 적을수록 먼저 나옵니다.
  // 그 뒤 나머지 채널은 조회수 높은 순입니다.
  const LONG_PRIORITY = ["DONGHAK"];
  // 롱폼 채널 필터 버튼 순서. 여기에 없어도 영상 데이터에 있는 채널은 자동으로 뒤에 추가됩니다.
  const LONG_CHANNELS = ["DONGHAK","도현","학살","T1 Buzz","메이플스토리&랜드","BELOSREA","POKER FACE","O2 BLAST"];
  // YouTube 링크 넣는 곳
  // url에는 YouTube 전체 주소를, id에는 YouTube 영상 ID만 넣습니다. 둘 중 하나만 있으면 됩니다.
  // channel: 롱폼 카드에 표시되는 채널/프로젝트 이름
  // views: 조회수 (숫자만 채워주면 높은 순으로 자동 정렬됩니다. 0이면 입력 순서 유지)
  const VIDEOS = [
    // ---- 롱폼 ----
    {cat:"롱폼", channel:"DONGHAK", id:"zKo46LYb7J8", views:32000},
    {cat:"롱폼", channel:"DONGHAK", id:"4MydIVad-XQ", views:8900},
    {cat:"롱폼", channel:"DONGHAK", id:"TTy53pMlAlo", views:7700},
    {cat:"롱폼", channel:"DONGHAK", id:"we1kgvH7Cag", views:4400},
    {cat:"롱폼", channel:"DONGHAK", id:"7LaxTO_OqUU", views:39611},
    {cat:"롱폼", channel:"DONGHAK", id:"wIHvx9ZdPio", views:37849},
    {cat:"롱폼", channel:"DONGHAK", id:"YHJxxOm9VxQ", views:29503},
    {cat:"롱폼", channel:"DONGHAK", id:"pcWJ6xw_gJw", views:40393},
    {cat:"롱폼", channel:"도현", id:"JLEoL-tUtg8", views:22336},
    {cat:"롱폼", channel:"도현", id:"c3HubhviESM", views:9983},
    {cat:"롱폼", channel:"도현", id:"JGVn_LJ1LFU", views:6438},
    {cat:"롱폼", channel:"도현", id:"bgejHnqXOy0", views:6015},
    {cat:"롱폼", channel:"학살", id:"gpfHXQ7AoLI", views:59935},
    {cat:"롱폼", channel:"학살", id:"7mIKS74z6h0", views:31609},
    {cat:"롱폼", channel:"학살", id:"6h413-FnjbI", views:24007},
    {cat:"롱폼", channel:"T1 Buzz", id:"RhHoPjfRIhY", views:7523},
    {cat:"롱폼", channel:"메이플스토리&랜드", id:"TC8pSM7A93A", views:17000},
    {cat:"롱폼", channel:"메이플스토리&랜드", id:"5eeRgnahwY8", views:15000},
    {cat:"롱폼", channel:"메이플스토리&랜드", id:"Jrnrbc12iUI", views:11000},
    {cat:"롱폼", channel:"메이플스토리&랜드", id:"1yaCMYXKkt8", views:9500},
    {cat:"롱폼", channel:"메이플스토리&랜드", id:"yKj93qMkA9Q", views:8700},
    {cat:"롱폼", channel:"메이플스토리&랜드", id:"N4t-u13EMls", views:1900},
    {cat:"롱폼", channel:"BELOSREA", id:"AYBZJNnfFBo", views:10000},
    {cat:"롱폼", channel:"BELOSREA", id:"9XoPTgCx7dc", views:4000},
    {cat:"롱폼", channel:"BELOSREA", id:"_4L5FOT4j4Q", views:3700},
    {cat:"롱폼", channel:"BELOSREA", id:"O8X5A4gGOeE", views:3100},
    {cat:"롱폼", channel:"POKER FACE", id:"c0Ae9LyM5GA", views:2600},
    {cat:"롱폼", channel:"POKER FACE", id:"G-4zT0cBVyk", views:2200},
    {cat:"롱폼", channel:"POKER FACE", id:"Cvt9-6HC6Qk", views:1800},
    {cat:"롱폼", channel:"POKER FACE", id:"3OG_muLOLUY", views:1300},
    {cat:"롱폼", channel:"POKER FACE", id:"znYFGdSfXy4", views:1100},
    {cat:"롱폼", channel:"O2 BLAST", id:"spqnOP4mbJ4", views:4500},
    {cat:"롱폼", channel:"O2 BLAST", id:"-HToJmu7J0w", views:3400},
    {cat:"롱폼", channel:"O2 BLAST", id:"WLt-YHicJzU", views:3200},
    {cat:"롱폼", channel:"O2 BLAST", id:"US9eDmHtxTI", views:2700},
    {cat:"롱폼", channel:"O2 BLAST", id:"3zQOKucDGv8", views:2300},
    // ---- 숏폼 (입력 순서대로 표시, 조회수는 화면에 표시하지 않습니다) ----
    {cat:"숏폼", id:"mx9RksSBma8"},
    {cat:"숏폼", id:"DHx7Nh2pp_E"},
    {cat:"숏폼", id:"JsED7H-2FfA"},
    {cat:"숏폼", id:"dNIs9KPYTsY"},
    {cat:"숏폼", id:"qaSdZWZ4Mhs"},
    {cat:"숏폼", id:"ko0KWkyrE1c"},
    {cat:"숏폼", id:"dibMR_cjNAA"},
    {cat:"숏폼", id:"S3AoMDONFcU"}
  ];

  // 보안: YouTube 영상 ID 형식(영문/숫자/_/- 11자)이 아닌 항목은 화면에 넣지 않습니다.
  const VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;
  function isValidVideo(v){
    const ok = VIDEO_ID_RE.test(videoId(v));
    if(!ok) console.warn('영상 ID 형식이 올바르지 않아 제외했습니다:', v);
    return ok;
  }
  const ITEMS = VIDEOS.filter(isValidVideo);
  // 보안: HTML에 값을 넣을 때는 항상 이스케이프합니다.
  function esc(value){
    return String(value==null ? "" : value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  }

  const filtersEl = document.getElementById('filters');
  const catWrap = document.getElementById('catWrap');
  let current = "ALL";
  let currentChannel = "all"; // 롱폼 채널 필터 ("all" 또는 채널 이름)

  CATS.forEach(c=>{
    const n = c==="ALL" ? ITEMS.length : ITEMS.filter(v=>v.cat===c).length;
    const b=document.createElement('button');
    b.className='chip'+(c==="ALL"?' active':'');
    b.innerHTML=`${esc(c)} <span class="n">${n}</span>`;
    b.onclick=()=>{current=c;document.querySelectorAll('.chip').forEach(x=>x.classList.remove('active'));b.classList.add('active');render();};
    filtersEl.appendChild(b);
  });

  function youtubeId(value){
    if(!value) return "";
    const raw=String(value).trim();
    try{
      const url=new URL(raw);
      const parts=url.pathname.split('/').filter(Boolean);
      if(url.hostname.includes('youtu.be')) return parts[0] || raw;
      if(parts[0]==='shorts' || parts[0]==='embed') return parts[1] || raw;
      return url.searchParams.get('v') || raw;
    }catch(e){
      return raw;
    }
  }
  function videoId(v){return youtubeId(v.id || v.url);}
  function thumbUrl(v){
    const id=typeof v==='object' ? videoId(v) : youtubeId(v);
    return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  }
  function fmtShort(n){
    if(!n) return "";
    if(n>=1000){
      let k=n/1000;
      k = k>=100 ? Math.round(k) : Math.round(k*10)/10;
      return k+"K";
    }
    return n.toLocaleString();
  }
  function fmtViews(n){
    if(!n) return "";
    return "조회수 약 "+fmtShort(n);
  }
  function catMeta(cat){
    return CAT_META[cat] || {};
  }
  function isShortCat(cat){
    return catMeta(cat).layout === "shorts";
  }
  function priorityRank(v){
    const i=LONG_PRIORITY.indexOf(v.channel);
    return i<0 ? LONG_PRIORITY.length : i;
  }
  // 숏폼: 입력 순서 그대로 / 롱폼: 우선 채널 먼저 → 조회수 높은 순 → 입력 순서
  function sortedVideos(cat){
    const list=ITEMS.filter(v=>v.cat===cat).map((v,i)=>({...v,i}));
    if(isShortCat(cat)) return list;
    return list.sort((a,b)=> (priorityRank(a)-priorityRank(b)) || ((b.views||0)-(a.views||0)) || (a.i-b.i));
  }
  // 롱폼 채널 필터 목록: [{key,label,count}] (전체 + 채널별)
  function channelDefs(list){
    const present=list.map(v=>v.channel).filter(Boolean);
    const names=[...LONG_CHANNELS.filter(n=>present.includes(n)), ...present.filter((n,i)=>!LONG_CHANNELS.includes(n) && present.indexOf(n)===i)];
    return [
      {key:"all",label:"전체",count:list.length},
      ...names.map(n=>({key:n,label:n,count:list.filter(v=>v.channel===n).length}))
    ];
  }
  function makeChannelFilter(defs){
    const nav=document.createElement('div');
    nav.className='channel-filter';
    nav.setAttribute('role','group');
    nav.setAttribute('aria-label','채널 필터');
    defs.forEach(def=>{
      const btn=document.createElement('button');
      btn.type='button';
      btn.className='subchip'+(currentChannel===def.key?' active':'');
      btn.setAttribute('aria-pressed',currentChannel===def.key?'true':'false');
      btn.innerHTML=`${esc(def.label)} <span class="n">${def.count}</span>`;
      btn.onclick=()=>{currentChannel=def.key;render();};
      nav.appendChild(btn);
    });
    return nav;
  }
  function makeThumb(v,isShort){
    const t=document.createElement('div');
    const id=videoId(v);
    const format=isShort?"short":"wide";
    const label=isShort ? "숏폼" : (v.channel || "롱폼");
    t.className='thumb'+(isShort?' thumb-short':'');
    t.setAttribute('tabindex','0');
    t.setAttribute('role','button');
    t.setAttribute('aria-label',label+' 영상 재생');
    const viewsBadge = (isShort || !v.views) ? "" : `<span class="views-badge"><svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>${fmtShort(v.views)}</span>`;
    // 롱폼: 누구(어느 채널/프로젝트) 작업물인지 썸네일 좌상단에 배지로 표시
    const channelBadge = (isShort || !v.channel) ? "" : `<span class="channel-badge">${esc(v.channel)}</span>`;
    t.innerHTML=`
      <img src="${thumbUrl(v)}" loading="lazy" alt="${esc(label)}">
      ${channelBadge}
      ${viewsBadge}
      <div class="play"><span><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></div>`;
    t.addEventListener('click',()=>openVideo(id,format));
    t.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openVideo(id,format);}});
    return t;
  }

  function render(){
    catWrap.innerHTML='';
    const cats = CATS.filter(c=>c!=="ALL" && (current==="ALL"||current===c));
    cats.forEach(cat=>{
      const allList=sortedVideos(cat);
      const isLongCat=!isShortCat(cat);
      const chDefs=isLongCat ? channelDefs(allList) : [];
      if(isLongCat && !chDefs.some(d=>d.key===currentChannel)) currentChannel="all";
      const list=(isLongCat && currentChannel!=="all") ? allList.filter(v=>v.channel===currentChannel) : allList;
      const idxNum = String(CATS.indexOf(cat)).padStart(2,'0');
      const meta = catMeta(cat);
      const isShorts = isShortCat(cat);
      const block=document.createElement('div');
      block.className='cat-block reveal'+(isShorts?' cat-shorts':'');
      block.innerHTML=`<div class="cat-head">
          <span class="cat-idx">${idxNum}</span>
          <span class="cat-name">${esc(cat)}</span>
          <span class="cat-count">${list.length===allList.length ? list.length : list.length+"/"+allList.length} ${meta.itemLabel || "VIDEOS"}</span>
          ${meta.note ? `<span class="cat-note">${esc(meta.note)}</span>` : ""}
        </div>`;

      if(isLongCat) block.appendChild(makeChannelFilter(chDefs));

      const grid=document.createElement('div');
      grid.className='grid'+(isShorts?' grid-shorts':' grid-long');
      list.forEach((v,idx)=>{
        const card=document.createElement('article');
        card.className='card'+(isShorts?' card-short':'');
        card.style.setProperty('--delay', `${Math.min(idx * 45, 360)}ms`);
        card.appendChild(makeThumb(v,isShorts));
        if(!isShorts){
          const body=document.createElement('div');
          body.className='card-body';
          body.innerHTML=`<div class="card-cat">${esc(v.channel)}</div>
            <div class="card-views">${fmtViews(v.views)}</div>`;
          card.appendChild(body);
        }
        grid.appendChild(card);
      });
      if(isShorts){
        const slider=document.createElement('div');
        slider.className='shorts-slider';
        const controls=document.createElement('div');
        controls.className='shorts-controls';
        controls.innerHTML=`
          <button class="slider-btn" type="button" data-slide="-1" aria-label="숏폼 이전">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"></path></svg>
          </button>
          <button class="slider-btn" type="button" data-slide="1" aria-label="숏폼 다음">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>
          </button>`;
        slider.appendChild(controls);
        slider.appendChild(grid);
        block.appendChild(slider);
        requestAnimationFrame(()=>setupShortsSlider(slider,grid));
      }else{
        block.appendChild(grid);
      }
      catWrap.appendChild(block);
      // 다시 그려도 선택된 채널 칩이 화면 안에 보이도록, 칩 줄(모바일은 가로 스크롤)을 선택 칩 기준으로 맞춥니다.
      const cf=block.querySelector('.channel-filter');
      const activeChip=cf && cf.querySelector('.active');
      if(activeChip) cf.scrollLeft=activeChip.offsetLeft-(cf.clientWidth-activeChip.offsetWidth)/2;
      requestAnimationFrame(()=>observeReveals(block));
    });
  }
  function setupShortsSlider(slider,track){
    const buttons=slider.querySelectorAll('[data-slide]');
    const prefersReduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // 한 번 누를 때 화면에 보이는 카드 수만큼(데스크톱 4장) 한 페이지씩 넘깁니다.
    const step=()=>{
      const card=track.querySelector('.card');
      if(!card) return Math.max(track.clientWidth * .8, 240);
      const styles=window.getComputedStyle(track);
      const gap=parseFloat(styles.columnGap || styles.gap) || 20;
      const unit=card.getBoundingClientRect().width + gap;
      const visible=Math.max(1,Math.floor((track.clientWidth + gap) / unit));
      return unit * visible;
    };
    const update=()=>{
      const max=Math.max(track.scrollWidth-track.clientWidth,0);
      const atStart=track.scrollLeft<=2;
      const atEnd=track.scrollLeft>=max-2;
      slider.classList.toggle('is-start',atStart);
      slider.classList.toggle('is-end',atEnd);
      buttons.forEach(btn=>{
        const dir=Number(btn.dataset.slide);
        btn.disabled=(dir<0 && atStart) || (dir>0 && atEnd) || max===0;
      });
    };
    buttons.forEach(btn=>{
      btn.addEventListener('click',()=>{
        track.scrollBy({
          left:Number(btn.dataset.slide)*step(),
          behavior:prefersReduced?'auto':'smooth'
        });
      });
    });
    track.addEventListener('scroll',()=>requestAnimationFrame(update),{passive:true});
    window.addEventListener('resize',update);
    update();
  }

  // ---- REVEAL ON SCROLL ----
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  function observeReveals(root){
    (root||document).querySelectorAll('.reveal:not(.in)').forEach(el=>io.observe(el));
    if(root && root.classList && root.classList.contains('reveal') && !root.classList.contains('in')) io.observe(root);
  }
  render();
  observeReveals();

  // ---- NAV ----
  const hdr=document.getElementById('hdr');
  window.addEventListener('scroll',()=>{hdr.classList.toggle('scrolled',window.scrollY>20);});
  const menuBtn=document.getElementById('menuBtn');
  const navlinks=document.getElementById('navlinks');
  menuBtn.onclick=()=>navlinks.classList.toggle('open');
  navlinks.querySelectorAll('a').forEach(a=>a.onclick=()=>navlinks.classList.remove('open'));

  // ---- COPY DISCORD (helper) ----
  function copyDiscord(btn){
    navigator.clipboard.writeText('jimin719').then(()=>{
      const t=btn.textContent;btn.textContent='복사됨!';
      setTimeout(()=>btn.textContent=t,1500);
    });
  }
  const copyBtn=document.getElementById('copyDiscord');
  if(copyBtn) copyBtn.onclick=()=>copyDiscord(copyBtn);

  // ---- MODAL (video + contact popup) ----
  const modal=document.getElementById('modal');
  const modalBox=document.getElementById('modalBox');
  const modalContent=document.getElementById('modalContent');
  const modalClose=document.getElementById('modalClose');

  function openModal(html){
    modalContent.innerHTML=html;
    modal.classList.add('open');
    document.body.style.overflow='hidden';
    modalClose.focus();
  }
  function closeModal(){
    modal.classList.remove('open');
    modalContent.innerHTML=''; // stop video
    document.body.style.overflow='';
  }
  function openVideo(id,format){
    const videoClass = format==="short" ? "video-wrap video-wrap-short" : "video-wrap";
    if(!VIDEO_ID_RE.test(id)) return;
    // youtube-nocookie: 재생 전 추적 쿠키를 심지 않는 YouTube 도메인 / sandbox: iframe 권한 최소화
    // (referrer는 YouTube 임베드 인식에 필요해 origin만 전달합니다)
    openModal(`<div class="${videoClass}"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1" sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe></div>`);
  }
  const KAKAO_URL='https://open.kakao.com/o/s4NuyKXi';
  function openContactModal(){
    openModal(`<div class="modal-contact">
        <div class="modal-kicker">Video Editor</div>
        <h3>Jimin</h3>
        <p class="modal-intro">게임 콘텐츠와 유튜브 영상을 중심으로 컷 편집, 자막, 타이포그래피, 썸네일 디자인까지 다루는 영상 편집자입니다.</p>
        <div class="modal-profile">
          <div><span>Focus</span><strong>Game Content · YouTube</strong></div>
          <div><span>Strength</span><strong>Rhythm Cut · Subtitle · Motion</strong></div>
          <div><span>Career</span><strong>O2 BLAST · POKER FACE · DONGHAK</strong></div>
        </div>
        <p class="modal-note">영상 편집 의뢰와 협업 문의는 아래 연락처로 편하게 남겨주세요.</p>
        <div class="row">
          <a href="https://discord.com/users/jimin719" target="_blank" rel="noopener" class="btn btn-primary">Discord · jimin719</a>
          <a href="${KAKAO_URL}" target="_blank" rel="noopener" class="btn btn-ghost">카카오톡 오픈채팅</a>
          <a href="mailto:jimin0377@naver.com" class="btn btn-ghost">Email 보내기</a>
          <button type="button" class="btn btn-ghost" id="copyDiscordModal">아이디 복사</button>
        </div>
        <div class="modal-contact-info">
          <p>DISCORD <strong>jimin719</strong></p>
          <p>EMAIL <strong>jimin0377@naver.com</strong></p>
          <p>KAKAOTALK <strong><a href="${KAKAO_URL}" target="_blank" rel="noopener">오픈채팅 바로가기</a></strong></p>
        </div>
      </div>`);
    const cb=document.getElementById('copyDiscordModal');
    if(cb) cb.onclick=()=>copyDiscord(cb);
  }

  document.getElementById('openContact').onclick=openContactModal;
  modalClose.onclick=closeModal;
  modal.addEventListener('click',e=>{ if(e.target===modal) closeModal(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&modal.classList.contains('open')) closeModal(); });

// ---- SUBTLE MOTION ENHANCEMENTS ----
window.addEventListener('load', () => {
  requestAnimationFrame(() => document.body.classList.remove('is-loading'));
});

const canAnimatePointer = window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (canAnimatePointer) {
  window.addEventListener('pointermove', (event) => {
    document.body.style.setProperty('--mx', event.clientX + 'px');
    document.body.style.setProperty('--my', event.clientY + 'px');
  }, { passive: true });
}
