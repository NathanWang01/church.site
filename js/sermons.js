(function(){
  const listEl = document.getElementById('sermon-list');
  const emptyEl = document.getElementById('sermon-empty');
  const searchEl = document.getElementById('sermon-search');
  if(!listEl) return;

  let all = [];
  let q = "";

  const fmtDate = (iso) => {
    try {
      const d = new Date(iso + 'T00:00:00');
      return d.toLocaleDateString(undefined, { year:'numeric', month:'short', day:'numeric' });
    } catch { return iso; }
  };

  const renderList = () => {
    const query = q.trim().toLowerCase();
    let items = all.slice();

    if (query) {
      items = items.filter(s => {
        const hay = [
          s.title, s.speaker, s.book, s.scripture, s.service
        ].filter(Boolean).join(' ').toLowerCase();
        return hay.includes(query);
      });
    }

    emptyEl.style.display = items.length ? 'none' : 'block';

    listEl.innerHTML = items.map(s => {
      const hasImg = Boolean(s.image);
      const imgEl = hasImg
        ? `<img class="thumb" src="${s.image}" alt="">`
        : `<div class="thumb fallback">No Image</div>`;

      const metaBits = [
        s.date ? fmtDate(s.date) : '',
        s.scripture || s.book || '',
        s.speaker || '',
        s.service || ''
      ].filter(Boolean);

      const metaHtml = metaBits.map((m,i)=> i ? `<span class="dot"></span>${m}` : m).join('');

      const linksHtml = `
        ${s.video ? `<a class="btn btn-solid icon video" href="${s.video}" target="_blank" rel="noopener">Watch</a>` : ''}
        ${s.audio ? `<a class="btn btn-outline icon" href="${s.audio}" target="_blank" rel="noopener">Listen</a>` : ''}
        ${s.notes ? `<a class="btn btn-outline" href="${s.notes}" target="_blank" rel="noopener">Notes</a>` : ''}
      `.trim();

      return `
        <li class="sermon-item">
          <div class="sermon-card">
            <div>${imgEl}</div>
            <div>
              <h3 class="sermon-title">${s.title}</h3>
              <div class="sermon-meta">${metaHtml}</div>
            </div>
            <div class="sermon-actions">
              ${linksHtml || '<span class="muted">No media</span>'}
            </div>
          </div>
        </li>
      `;
    }).join('');
  };

  const init = async () => {
    try{
      const res = await fetch('../data/sermons.json', { cache:'no-store' });
      if(!res.ok) throw new Error('HTTP '+res.status);
      all = await res.json();
      // Sort newest first
      all.sort((a,b)=> String(b.date).localeCompare(String(a.date)));
      renderList();
    }catch(err){
      console.error('Sermons load error:', err);
      listEl.innerHTML = `<li class="muted">Unable to load sermons right now.</li>`;
    }
  };

  searchEl?.addEventListener('input', (e)=>{ q = e.target.value; renderList(); });

  init();
})();
