(async function renderMeetings(){
  const root = document.getElementById('meetings');
  if(!root) return;
  try{
    const res = await fetch('../data/meetings.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    root.innerHTML = data.map(m => `
      <div class="card">
        <h3>${m.title}</h3>
        <p class="muted mt-1">${m.time ?? ""}</p>
        ${m.venue ? `<p class="mt-1">${m.venue}</p>` : ""}
      </div>
    `).join('');
  }catch(err){
    console.error('Meetings load error:', err);
    root.innerHTML = `<p class="muted">Unable to load meetings right now.</p>`;
  }
})();
