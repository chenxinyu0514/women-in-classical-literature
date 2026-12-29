(()=>{
const i=+document.currentScript.dataset.room, base=new URL('./',document.currentScript.src), paths=['index.html','meng/index.html','peony/index.html','honglou/index.html','compare/index.html#compare','index.html#exit'],names=['游园图','淇水之畔','春色与梦痕','帕影与诗泪','情痕与辞声','出园回望'],cues=['','听她回望淇水那一岸','随杜丽娘两入花园','在潇湘馆，读两方旧帕','听三种心声，辨两种读法','']
const node=document.createElement('div');document.body.append(node)
const ui=node.attachShadow({mode:'open'}),get=x=>ui.querySelector(x)
const params = new URLSearchParams(location.search)
function url(n, enter = false) {
  const target = new URL(paths[n], base)
  if (enter && n > 0 && n < 5) target.searchParams.set('enter', '1')
  return target.href
}
if (i) {
ui.innerHTML=`<style>
:host{all:initial;font:16px/1.6 "Songti SC","Noto Serif CJK SC",serif}*{box-sizing:border-box}button,a{cursor:pointer;font:inherit;text-decoration:none;color:inherit;background:none;padding:0;border:none}#tab{position:fixed;z-index:10010;top:50%;left:0;transform:translateY(-50%);padding:13px 6px;writing-mode:vertical-rl;letter-spacing:.22em;border:1px solid #c6aa72;background:#16382fea;color:#fbe8c5;box-shadow:0 3px 12px #0003;border-radius:0 5px 5px 0;font-size:14px}#tab:hover{background:#8a4228}dialog{color:#233d34;background:#fff6e4;border:1px solid #b89b69;width:min(400px,92vw);max-height:86dvh;padding:24px;overflow:auto;box-shadow:0 12px 80px #0006}dialog::backdrop{background:#081a18a8}#close{float:right;font-size:26px;line-height:1.1}strong{font-size:21px;font-weight:500}a{display:block;padding:10px 0;border-bottom:1px solid #ab8b5644}a:hover,a[aria-current]{color:#963720}
.gate{position:fixed;inset:0;z-index:20000;pointer-events:none;perspective:1300px;overflow:hidden;animation:gone 1.65s both}.gate div{position:absolute;inset:0 50% 0 0;background:linear-gradient(#092a23aa,#092a23ba),url("${new URL('honglou/gate.webp',base).href}") center/cover;background-size:200% 100%;background-position:left;transform-origin:left;animation:door 1s .59s both;border-right:2px solid #c7a878}.gate div+div{inset:0 0 0 50%;background-position:right;transform-origin:right;--angle:79deg}.gate span{position:absolute;left:0;right:0;top:40%;text-align:center;color:#ffefc8;letter-spacing:.14em;text-shadow:0 2px 6px black;animation:gone .96s both}.gate b{display:block;font-size:clamp(30px,4vw,52px);font-weight:400}@keyframes gone{0%,62%{opacity:1}100%{opacity:0}}@keyframes door{to{transform:rotateY(var(--angle,-79deg))}}
@media(max-width:600px){#tab{padding:9px 3px;font-size:13px;top:42%}}</style>
<button id="tab">游园</button>
<dialog>
  <button id="close" aria-label="关闭">×</button>
  <strong>游园导览</strong>
  ${names.map((s,k)=>'<a data-id="'+k+'" href="'+url(k)+'" '+(i===k?'aria-current="page"':'')+'>'+['返回　','壹　','贰　','叁　','肆　','终　'][k]+s+(i===k?'　· 此处':k===i+1?'　→':'')+'</a>').join('')}
</dialog>`
const dialog = get('dialog')
get('#tab').onclick = () => dialog.showModal()
get('#close').onclick = () => dialog.close()
}
document.addEventListener('click',e=>{
 const a=e.composedPath().find(x=>x.tagName==='A');if(!a||e.ctrlKey||e.metaKey||a.target==='_blank'||a.getAttribute('href')?.startsWith('#'))return
 const u=new URL(a.href)
 const k=paths.findIndex((p,k)=>new URL(p,base).pathname===u.pathname&&(k===5?u.hash==='#exit':k!==0||u.hash!=='#exit'))
 if(k<0||u.origin!==base.origin)return
 if(k===i&&a.dataset.id!==undefined){e.preventDefault();get('dialog').close();return}
 if(k===i || location.protocol==="file:")return
 e.preventDefault();const target=new URL(url(k,true));if(u.hash)target.hash=u.hash;location.href=target.href
},true)
if(i&&params.has('enter')){
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const gate=document.createElement('aside');gate.className='gate';gate.innerHTML='<div></div><div></div><span>第'+ '一二三四'[i-1]+'展区<b>'+names[i]+'</b>'+cues[i]+'</span>';ui.append(gate);setTimeout(()=>gate.remove(),1700)
 }
 const dest=new URL(location.href);dest.searchParams.delete('enter');try{history.replaceState(null,'',dest)}catch{}
}
})()
