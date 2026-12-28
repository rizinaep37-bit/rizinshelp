document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('.chips button').forEach(o=>o.setAttribute('aria-pressed',o===b));
 document.querySelectorAll('.clips figure').forEach(f=>f.hidden=b.dataset.f!=='all'&&f.dataset.k!==b.dataset.f);
});
document.querySelector('.copy').onclick=e=>{const b=e.target;navigator.clipboard.writeText('rizin.aepppp').then(()=>b.textContent='Copied rizin.aepppp',()=>b.textContent='Discord: rizin.aepppp')};
