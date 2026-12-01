// Shared helpers: copy-to-clipboard + toast
function twpToast(msg){
  let t=document.querySelector('.toast');
  if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t);}
  t.textContent=msg;t.classList.add('show');
  clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),1800);
}
async function twpCopy(text){
  try{await navigator.clipboard.writeText(text);twpToast('Copied!');}
  catch(e){
    const ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();
    try{document.execCommand('copy');twpToast('Copied!');}catch(_){twpToast('Press Ctrl+C to copy');}
    ta.remove();
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-copy-target]');
  if(!b)return;
  const el=document.getElementById(b.dataset.copyTarget);
  if(el)twpCopy(el.value!==undefined&&el.tagName!=='PRE'?el.value:el.innerText);
});
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
