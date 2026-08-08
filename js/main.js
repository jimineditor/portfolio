// ---- EDIT NAVIGATION ----
  // 1. YouTube 링크 넣는 곳: 아래 VIDEOS 배열에 url 또는 id 값을 넣습니다.
  // 2. 일반 영상 예시: {cat:"DONGHAK", url:"https://www.youtube.com/watch?v=zKo46LYb7J8", views:32000}
  // 3. 쇼츠 영상 예시: {cat:"쇼츠", url:"https://www.youtube.com/shorts/YouTube영상ID", views:0, format:"short", field:"게임", videoType:"하이라이트", client:"DONGHAK"}
  // 4. 카테고리 순서 수정: CATS 배열을 수정합니다.
  // 5. 쇼츠 예약 슬롯 수 수정: CAT_META["쇼츠"].reserveSlots 값을 수정합니다.
  // 6. 쇼츠 분야/영상분류/외주주 선택지 수정: CAT_META["쇼츠"].classifications 값을 수정합니다.

// ---- DATA ----
  // 카테고리 표시 순서
  const CATS = ["ALL","쇼츠","도현","학살","T1 Buzz","메이플스토리&랜드","DONGHAK","BELOSREA","POKER FACE","O2 BLAST"];
  const CAT_META = {
    "쇼츠": {
      itemLabel: "SHORTS",
      note: "Vertical edits",
      layout: "shorts",
      reserveSlots: 6,
      classifications: {
        fields: ["게임","유튜브","브랜디드","예능/밈","기타"],
        videoTypes: ["하이라이트","클립","광고","정보/리뷰","티저","기타"],
        clients: ["DONGHAK","BELOSREA","POKER FACE","O2 BLAST","기타"]
      }
    }
  };
  // YouTube 링크 넣는 곳
  // url에는 YouTube 전체 주소를, id에는 YouTube 영상 ID만 넣습니다. 둘 중 하나만 있으면 됩니다.
  // views: 조회수 (숫자만 채워주면 카테고리별로 높은 순으로 자동 정렬됩니다. 0이면 입력 순서 유지)
  const VIDEOS = [
    {cat:"도현", id:"JLEoL-tUtg8", views:22336},
    {cat:"도현", id:"c3HubhviESM", views:9983},
    {cat:"도현", id:"JGVn_LJ1LFU", views:6438},
    {cat:"도현", id:"bgejHnqXOy0", views:6015},
    {cat:"학살", id:"gpfHXQ7AoLI", views:59935},
    {cat:"학살", id:"7mIKS74z6h0", views:31609},
    {cat:"학살", id:"6h413-FnjbI", views:24007},
    {cat:"T1 Buzz", id:"RhHoPjfRIhY", views:7523},
    {cat:"쇼츠", id:"mx9RksSBma8", views:0, format:"short"},
    {cat:"쇼츠", id:"DHx7Nh2pp_E", views:0, format:"short"},
    {cat:"쇼츠", id:"JsED7H-2FfA", views:0, format:"short"},
    {cat:"쇼츠", id:"dNIs9KPYTsY", views:0, format:"short"},
    {cat:"메이플스토리&랜드", id:"TC8pSM7A93A", views:17000},
    {cat:"메이플스토리&랜드", id:"5eeRgnahwY8", views:15000},
    {cat:"메이플스토리&랜드", id:"Jrnrbc12iUI", views:11000},
    {cat:"메이플스토리&랜드", id:"1yaCMYXKkt8", views:9500},
    {cat:"메이플스토리&랜드", id:"yKj93qMkA9Q", views:8700},
    {cat:"메이플스토리&랜드", id:"N4t-u13EMls", views:1900},
    {cat:"DONGHAK", id:"zKo46LYb7J8", views:32000},
    {cat:"DONGHAK", id:"4MydIVad-XQ", views:8900},
    {cat:"DONGHAK", id:"TTy53pMlAlo", views:7700},
    {cat:"DONGHAK", id:"we1kgvH7Cag", views:4400},
    {cat:"BELOSREA", id:"AYBZJNnfFBo", views:10000},
    {cat:"BELOSREA", id:"9XoPTgCx7dc", views:4000},
    {cat:"BELOSREA", id:"_4L5FOT4j4Q", views:3700},
    {cat:"BELOSREA", id:"O8X5A4gGOeE", views:3100},
    {cat:"POKER FACE", id:"c0Ae9LyM5GA", views:2600},
    {cat:"POKER FACE", id:"G-4zT0cBVyk", views:2200},
    {cat:"POKER FACE", id:"Cvt9-6HC6Qk", views:1800},
    {cat:"POKER FACE", id:"3OG_muLOLUY", views:1300},
    {cat:"POKER FACE", id:"znYFGdSfXy4", views:1100},
    {cat:"O2 BLAST", id:"spqnOP4mbJ4", views:4500},
    {cat:"O2 BLAST", id:"-HToJmu7J0w", views:3400},
    {cat:"O2 BLAST", id:"WLt-YHicJzU", views:3200},
    {cat:"O2 BLAST", id:"US9eDmHtxTI", views:2700},
    {cat:"O2 BLAST", id:"3zQOKucDGv8", views:2300},
    // 쇼츠 영상은 아래 예시처럼 추가하면 세로형 가로 슬라이더에 표시됩니다.
    // {cat:"쇼츠", url:"https://www.youtube.com/shorts/YouTube영상ID", views:0, format:"short", field:"게임", videoType:"하이라이트", client:"DONGHAK"}
  ];

  const filtersEl = document.getElementById('filters');
  const catWrap = document.getElementById('catWrap');
  let current = "ALL";
  let currentShortsFilter = "all";

  CATS.forEach(c=>{
    const n = c==="ALL" ? VIDEOS.length : VIDEOS.filter(v=>v.cat===c).length;
    const b=document.createElement('button');
    b.className='chip'+(c==="ALL"?' active':'');
    b.innerHTML=`${c} <span class="n">${n}</span>`;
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
    return (window.__resources && window.__resources['t_'+id]) || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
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
  function videoFormat(v){
    return v.format || (catMeta(v.cat).layout === "shorts" ? "short" : "wide");
  }
  function uniqueValues(values){
    return values.filter((value,index,self)=>value && self.indexOf(value)===index);
  }
  function shortField(v){
    return v.field || "미분류";
  }
  function shortVideoType(v){
    return v.videoType || "유형 미정";
  }
  function shortClient(v){
    return v.client || "미정";
  }
  function parseShortFilter(key){
    const idx=key.indexOf(':');
    if(idx<0) return {type:key,value:""};
    return {type:key.slice(0,idx),value:key.slice(idx+1)};
  }
  function matchesShortFilter(v,key){
    const filter=parseShortFilter(key);
    if(filter.type==="all") return true;
    if(filter.type==="field") return shortField(v)===filter.value;
    if(filter.type==="videoType") return shortVideoType(v)===filter.value;
    if(filter.type==="client") return shortClient(v)===filter.value;
    return true;
  }
  function shortFilterDefs(list,meta){
    const cfg=meta.classifications || {};
    const fields=uniqueValues([
      ...(cfg.fields || []),
      ...list.map(v=>v.field).filter(Boolean),
      ...(list.some(v=>!v.field) ? ["미분류"] : [])
    ]);
    const videoTypes=uniqueValues([
      ...(cfg.videoTypes || []),
      ...list.map(v=>v.videoType).filter(Boolean),
      ...(list.some(v=>!v.videoType) ? ["유형 미정"] : [])
    ]);
    const clients=uniqueValues([
      ...(cfg.clients || []),
      ...list.map(v=>v.client).filter(Boolean),
      ...(list.some(v=>!v.client) ? ["미정"] : [])
    ]);
    return [
      {key:"all",group:"all",label:"전체",count:list.length},
      ...fields.map(value=>({key:`field:${value}`,group:"field",label:value,count:list.filter(v=>matchesShortFilter(v,`field:${value}`)).length})),
      ...videoTypes.map(value=>({key:`videoType:${value}`,group:"videoType",label:value,count:list.filter(v=>matchesShortFilter(v,`videoType:${value}`)).length})),
      ...clients.map(value=>({key:`client:${value}`,group:"client",label:value,count:list.filter(v=>matchesShortFilter(v,`client:${value}`)).length}))
    ];
  }
  function shortFilterLabel(key){
    const filter=parseShortFilter(key);
    if(filter.type==="field") return {kicker:"FIELD",title:filter.value,meta:"분야 예약"};
    if(filter.type==="videoType") return {kicker:"TYPE",title:filter.value,meta:"영상 분류 예약"};
    if(filter.type==="client") return {kicker:"CLIENT",title:filter.value,meta:"외주주 예약"};
    return {kicker:"SHORTS",title:"분류 슬롯",meta:"추가 예정"};
  }
  function makeShortsSubnav(list,meta,defs){
    const nav=document.createElement('div');
    nav.className='shorts-subnav';
    nav.setAttribute('aria-label','쇼츠 추가 분류');
    const groups=[
      {key:"all",label:"보기"},
      {key:"field",label:"분야"},
      {key:"videoType",label:"영상"},
      {key:"client",label:"외주주"}
    ];
    groups.forEach(group=>{
      const groupDefs=defs.filter(def=>def.group===group.key);
      if(!groupDefs.length) return;
      const row=document.createElement('div');
      row.className='shorts-subrow';
      const label=document.createElement('span');
      label.className='shorts-sub-label';
      label.textContent=group.label;
      row.appendChild(label);
      groupDefs.forEach(def=>{
        const btn=document.createElement('button');
        btn.type='button';
        btn.className='subchip'+(currentShortsFilter===def.key?' active':'');
        btn.innerHTML=`${def.label} <span class="n">${def.count}</span>`;
        btn.onclick=()=>{
          currentShortsFilter=def.key;
          render();
        };
        row.appendChild(btn);
      });
      nav.appendChild(row);
    });
    return nav;
  }
  function makeThumb(v,idx){
    const t=document.createElement('div');
    const format=videoFormat(v);
    const id=videoId(v);
    t.className='thumb'+(format==="short"?' thumb-short':'');
    t.setAttribute('tabindex','0');
    t.setAttribute('role','button');
    t.setAttribute('aria-label',v.cat+' 영상 재생');
    const viewsBadge = format==="short" ? "" : `<span class="views-badge"><svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>${fmtShort(v.views)}</span>`;
    t.innerHTML=`
      <img src="${thumbUrl(v)}" loading="lazy" alt="${v.cat}"
           >
      <span class="rank${idx===0?' top':''}">#${idx+1}</span>
      ${viewsBadge}
      <div class="play"><span><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></div>`;
    t.addEventListener('click',()=>openVideo(id,format));
    t.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openVideo(id,format);}});
    return t;
  }
  function makeReserveSlot(cat,idx,filterKey){
    const filter=shortFilterLabel(filterKey);
    const card=document.createElement('article');
    card.className='card card-short card-reserve';
    card.style.setProperty('--delay', `${Math.min(idx * 45, 360)}ms`);
    card.innerHTML=`
      <div class="thumb thumb-short thumb-reserve" aria-hidden="true">
        <span class="rank">${String(idx + 1).padStart(2,'0')}</span>
        <div class="reserve-frame">
          <span class="reserve-kicker">${filter.kicker}</span>
          <span class="reserve-title">${filter.title}</span>
        </div>
      </div>
      <div class="card-body">
        <div class="card-cat">${cat}</div>
        <div class="card-views">${filter.meta}</div>
      </div>`;
    return card;
  }

  function render(){
    catWrap.innerHTML='';
    const cats = CATS.filter(c=>c!=="ALL" && (current==="ALL"||current===c));
    cats.forEach((cat,ci)=>{
      // 조회수 내림차순 (동률은 입력 순서 유지)
      const rawList=VIDEOS.filter(v=>v.cat===cat)
        .map((v,i)=>({...v,i}))
        .sort((a,b)=> (b.views-a.views) || (a.i-b.i));

      const idxNum = String(CATS.indexOf(cat)).padStart(2,'0');
      const meta = catMeta(cat);
      const isShorts = meta.layout==="shorts";
      const shortDefs = isShorts ? shortFilterDefs(rawList,meta) : [];
      if(isShorts && !shortDefs.some(def=>def.key===currentShortsFilter)) currentShortsFilter="all";
      const list = isShorts && currentShortsFilter!=="all"
        ? rawList.filter(v=>matchesShortFilter(v,currentShortsFilter))
        : rawList;
      const itemLabel = meta.itemLabel || "VIDEOS";
      const countText = isShorts && currentShortsFilter!=="all" && rawList.length ? `${list.length}/${rawList.length}` : list.length;
      const block=document.createElement('div');
      block.className='cat-block reveal'+(isShorts?' cat-shorts':'');
      block.innerHTML=`<div class="cat-head">
          <span class="cat-idx">${idxNum}</span>
          <span class="cat-name">${cat}</span>
          <span class="cat-count">${countText} ${itemLabel}</span>
          <span class="cat-note">${meta.note || "Sorted by views"}</span>
        </div>`;

      const grid=document.createElement('div');
      grid.className='grid'+(isShorts?' grid-shorts':'')+(list.length===0?' grid-empty':'');
      if(list.length){
        list.forEach((v,idx)=>{
          const card=document.createElement('article');
          card.className='card'+(videoFormat(v)==="short"?' card-short':'');
          card.style.setProperty('--delay', `${Math.min(idx * 45, 360)}ms`);
          card.appendChild(makeThumb(v,idx));
          const body=document.createElement('div');
          body.className='card-body';
          body.innerHTML=videoFormat(v)==="short"
            ? `<div class="card-cat">#${idx+1} · ${v.cat}</div>
              <div class="short-meta"><span>${shortField(v)}</span><span>${shortVideoType(v)}</span><span>${shortClient(v)}</span></div>`
            : `<div class="card-cat">#${idx+1} · ${v.cat}</div>
              <div class="card-views">${fmtViews(v.views)}</div>`;
          card.appendChild(body);
          grid.appendChild(card);
        });
      }else if(isShorts){
        const slots = meta.reserveSlots || 3;
        for(let i=0;i<slots;i++) grid.appendChild(makeReserveSlot(cat,i,currentShortsFilter));
      }
      if(isShorts){
        const slider=document.createElement('div');
        slider.className='shorts-slider';
        const controls=document.createElement('div');
        controls.className='shorts-controls';
        controls.innerHTML=`
          <button class="slider-btn" type="button" data-slide="-1" aria-label="쇼츠 이전">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"></path></svg>
          </button>
          <button class="slider-btn" type="button" data-slide="1" aria-label="쇼츠 다음">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>
          </button>`;
        slider.appendChild(makeShortsSubnav(rawList,meta,shortDefs));
        slider.appendChild(controls);
        slider.appendChild(grid);
        block.appendChild(slider);
        requestAnimationFrame(()=>setupShortsSlider(slider,grid));
      }else{
        block.appendChild(grid);
      }
      catWrap.appendChild(block);
      requestAnimationFrame(()=>observeReveals(block));
    });
  }
  function setupShortsSlider(slider,track){
    const buttons=slider.querySelectorAll('[data-slide]');
    const prefersReduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step=()=>{
      const card=track.querySelector('.card');
      if(!card) return Math.max(track.clientWidth * .8, 240);
      const styles=window.getComputedStyle(track);
      const gap=parseFloat(styles.columnGap || styles.gap) || 24;
      return card.getBoundingClientRect().width + gap;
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
    openModal(`<div class="${videoClass}"><iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>`);
  }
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
          <a href="mailto:jimin0377@naver.com" class="btn btn-ghost">Email 보내기</a>
          <button type="button" class="btn btn-ghost" id="copyDiscordModal">아이디 복사</button>
        </div>
        <div class="modal-contact-info">
          <p>DISCORD <strong>jimin719</strong></p>
          <p>EMAIL <strong>jimin0377@naver.com</strong></p>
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
