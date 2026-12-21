(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));
  const projects = window.JOES_EDITS;
  const film = projects.find(v => v.slug === 'elephants-in-the-village') || projects[0];
  const drive = p => 'https://drive.google.com/file/d/' + encodeURIComponent(p.driveId);
  const categories = ['Featured','All work','Reels','Ads','Hospitality','Property','Weddings','Education','AI film','Web'];
  for (const v of projects) if (!categories.includes(v.category)) categories.push(v.category);
  let category = 'Featured';
  let visible = [];
  let current = null;
  let queue = [];
  let trigger = null;
  let exitHash = '';
  const player = $('#player');
  const gallery = $('#gallery');
  const search = $('#search');
  const filters = $('#filters');
  const more = $('#more');
  const menu = $('#menu');
  const header = $('#header');
  const glyph = name => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
  $('#year').textContent = new Date().getFullYear();
  $('#watch .film-time').textContent = film.duration;
  $('#watch strong').textContent = film.title;
  $('#watch').href = drive(film) + '/view';

  function showMenu(open) {
    header.classList.toggle('open', open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menu.addEventListener('click', () => showMenu(!header.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!header.contains(event.target) || event.target.closest('a')) showMenu(false);
  });
  header.addEventListener('focusout', e => {
    if (e.relatedTarget && !header.contains(e.relatedTarget)) showMenu(false);
  });
  function updateNav() {
    header.classList.toggle('scrolled',scrollY > 22);
    const links = $$('#nav a');
    let active = null;
    for (const a of links) {
      a.removeAttribute('aria-current');
      if ($(a.hash).getBoundingClientRect().top <= 145) active = a;
    }
    if (active && $('#contact').getBoundingClientRect().top > innerHeight * .7) active.setAttribute('aria-current','location');
  }
  addEventListener('scroll',updateNav,{passive:true});
  addEventListener('resize',() => { if(innerWidth > 750) showMenu(false); updateNav(); });
  updateNav();

  function makeCard(video, i) {
    const a = document.createElement('a');
    a.href = '#watch/' + video.slug;
    a.className = 'card';
    a.setAttribute('aria-label', 'Play ' + video.title + ', ' + video.series + ', duration ' + video.duration);
    a.innerHTML = '<span class="cover"><img alt="" width="540" height="680"><span class="mini-play">' + glyph('play') + '</span><span class="duration"></span></span><strong></strong><span class="card-footer"><span></span></span>';
    const img = a.querySelector('img');
    img.loading = i < 4 ? 'eager' : 'lazy';
    img.decoding = 'async';
    img.src = video.poster;
    a.querySelector('.cover').classList.add(video.shape);
    a.querySelector('.duration').textContent = video.duration;
    a.querySelector('strong').textContent = video.title;
    a.querySelector('.card-footer span').textContent = video.category;
    a.querySelector('.card-footer').append(document.createTextNode(video.series));
    a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      openPlayer(video,visible,a);
    });
    return a;
  }
  function words(value) {
    return value.toLowerCase().replace(/[_ .·:/;–-]+/g,' ').trim();
  }
  function render() {
    const query = words(search.value);
    visible = projects.filter(p => {
      if (category === 'Featured' && !p.featured) return false;
      if (category !== 'All work' && category !== 'Featured' && category !== p.category) return false;
      const content = words([p.title,p.category,p.series,p.source,p.shape,p.group || ''].join(' '));
      return !query || query.split(' ').every(q => content.includes(q));
    });
    for (const b of filters.children) b.setAttribute('aria-pressed',String(category === b.dataset.name));
    gallery.replaceChildren(...visible.map(makeCard));
    $('#summary').textContent = visible.length + (visible.length === 1 ? ' video' : ' videos');
    $('#empty').hidden = !!visible.length;
    more.hidden = !!query || !visible.length;
    $('#more span').textContent = category === 'All work' ? 'Back to featured work' : 'View all ' + projects.length + ' videos';
  }
  function choose(name,scroll=false) {
    category = name;
    search.value = '';
    render();
    const active = filters.querySelector('[aria-pressed=true]');
    filters.scrollLeft = Math.max(0,active.offsetLeft - filters.offsetLeft - 20);
    if (scroll) {
      $('#work').scrollIntoView({block:'start'});
      active.focus({preventScroll:true});
    }
  }
  for (const name of categories) {
    if (!['Featured','All work'].includes(name) && !projects.some(p=>p.category===name)) continue;
    const button = document.createElement('button');
    button.textContent = name === 'All work' ? 'All work (' + projects.length + ')' : name;
    button.dataset.name = name;
    button.addEventListener('click',()=>choose(name));
    filters.append(button);
  }
  search.addEventListener('input',() => {
    category = search.value.trim() ? 'All work' : 'Featured';
    filters.scrollLeft = 0;
    render();
  });
  search.addEventListener('keydown',e => {if(e.key==='Escape'){e.preventDefault();choose('Featured');}});
  $('#reset').addEventListener('click',()=>choose('All work',true));
  more.addEventListener('click',()=>choose(category === 'All work' ? 'Featured' : 'All work',true));
  for(const link of $$('[data-select]')) link.addEventListener('click',()=>choose(link.dataset.select));
  render();

  // Only the selected Drive preview is loaded, and it is removed on close.
  function shareUrl(video) {
    if (location.protocol === 'file:') return drive(video) + '/view';
    return location.href.split('#')[0] + '#watch/' + video.slug;
  }
  function refreshPlayer(video) {
    current = video;
    $('#type').textContent = video.category + ' · ' + video.duration;
    $('#series').textContent = video.series;
    $('#playerTitle').textContent = video.title;
    $('#notice').textContent = '';
    $('#manualLink').hidden = true;
    $('#openDrive').href = drive(video) + '/view';
    player.className = video.shape;
    const variants = video.group ? projects.filter(p=>p.group === video.group) : [];
    $('#variants').hidden = variants.length < 2;
    $('#version').replaceChildren(...variants.map(p => new Option(p.title+' · '+p.duration,p.slug,false,p===video)));
    if (!queue.includes(video)) queue = projects;
    $('#prev').hidden = $('#next').hidden = queue.length < 2;
    const frame = document.createElement('iframe');
    frame.title = video.title + ' • Google Drive video player';
    frame.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = drive(video) + '/preview';
    $('#screen').replaceChildren(frame);
    player.scrollTop = 0;
    if (location.protocol !== 'file:' && location.hash !== '#watch/'+video.slug) {
      history.replaceState(history.state,'','#watch/'+video.slug);
    }
  }
  function openPlayer(video, list, source, direct=false) {
    if (!video) return;
    if (!player.showModal) { location.href = drive(video) + '/view'; return; }
    if (!player.open) {
      trigger = source || document.activeElement;
      queue = list;
      exitHash = direct ? '' : location.hash;
      if (!direct && location.protocol !== 'file:') history.pushState({watching:true},'','#watch/'+video.slug);
      player.showModal();
    }
    refreshPlayer(video);
  }
  function closePlayer(restore=true) {
    if(!player.open) return;
    $('#screen').replaceChildren();
    player.close();
    current = null;
    if (restore && location.hash.startsWith('#watch/')) {
      if (history.state?.watching) history.back();
      else history.replaceState(null,'',location.pathname + location.search + exitHash);
    }
    if(trigger?.isConnected)trigger.focus({preventScroll:true});
  }
  const step = delta => {
    if (!current || !queue.length) return;
    refreshPlayer(queue[(queue.indexOf(current)+delta+queue.length)%queue.length]);
  };
  $('#watch').addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    openPlayer(film,projects,$('#watch'));
  });
  $('#prev').addEventListener('click',()=>step(-1));
  $('#next').addEventListener('click',()=>step(1));
  $('#version').addEventListener('change',e=>refreshPlayer(projects.find(p=>p.slug===e.target.value)));
  $('#close').addEventListener('click',()=>closePlayer());
  player.addEventListener('cancel', e=>{e.preventDefault();closePlayer();});
  player.addEventListener('click',e=>{if(e.target===player)closePlayer();});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && header.classList.contains('open')){showMenu(false);menu.focus();}
    if(!player.open || e.target.closest('select,input'))return;
    if (e.key==='ArrowRight') step(1);
    if (e.key==='ArrowLeft') step(-1);
  });
  $('#copy').addEventListener('click', async()=>{
    const url = shareUrl(current);
    try{
      await navigator.clipboard.writeText(url);
      $('#notice').textContent = location.protocol==='file:'?'Drive link copied.':'Video link copied.';
    }catch{
      const field = $('#manualLink');
      field.value=url;
      field.hidden=false;
      field.select();
      $('#notice').textContent='Select and copy the link below.';
    }
  });
  function readLocation() {
    const slug = location.hash.startsWith('#watch/') ? location.hash.slice(7) : '';
    const video = projects.find(p=>p.slug===slug);
    if(video && current!==video)openPlayer(video,projects,null,true);
    else if(!video && player.open)closePlayer(false);
  }
  addEventListener('hashchange',readLocation);
  readLocation();
})();
