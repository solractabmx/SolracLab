const owner="solractabmx";
const list=document.getElementById("repo-list"),errorBox=document.getElementById("repo-error");
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function date(v){return v?new Date(v).toLocaleDateString("es-MX",{year:"numeric",month:"short",day:"numeric"}):"Sin fecha";}
async function load(){try{
const [rr,ur]=await Promise.all([fetch("https://api.github.com/users/"+owner+"/repos?per_page=100&sort=updated&type=public"),fetch("https://api.github.com/users/"+owner)]);
if(!rr.ok||!ur.ok)throw Error("GitHub no respondió correctamente. Intenta más tarde.");
const repos=await rr.json(),user=await ur.json();
document.getElementById("repo-count").textContent=user.public_repos??repos.length;
document.getElementById("followers").textContent=user.followers??0;
const visible=repos.filter(r=>!r.fork).slice(0,9);
list.innerHTML=visible.length?visible.map(r=>'<article class="repo-card"><h3>▤ '+esc(r.name)+'</h3><p>'+esc(r.description||"Proyecto público de GitHub.")+'</p><div class="repo-meta"><span>★ '+r.stargazers_count+' · Forks '+r.forks_count+'</span><span>'+date(r.updated_at)+'</span></div><p class="repo-open"><a href="'+esc(r.html_url)+'" target="_blank" rel="noreferrer">Abrir repositorio ↗</a></p></article>').join(""):'<div class="loading">No se encontraron repositorios públicos.</div>';
}catch(e){list.innerHTML="";errorBox.hidden=false;errorBox.textContent=e.message;}}
load();
