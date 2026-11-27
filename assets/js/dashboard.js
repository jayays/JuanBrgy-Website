// JuanBrgy dashboard script: sidebar toggle, "coming soon" toasts
lucide.createIcons();

const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
function setSidebar(open) {
  sidebar.classList.toggle('open', open);
  overlay.classList.toggle('show', open);
}
document.getElementById('menuBtn').addEventListener('click', () => setSidebar(true));
overlay.addEventListener('click', () => setSidebar(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setSidebar(false); });

// Pages that are not built yet show a message instead of a broken link
const toast = document.getElementById('toast');
let timer;
document.querySelectorAll('[data-soon]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    toast.textContent = el.dataset.soon + ' will be built in a later phase.';
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 2800);
    setSidebar(false);
  });
});
