const quickLinks=[...document.querySelectorAll(".quick-link")];
const sections=quickLinks.map(link=>document.querySelector(link.getAttribute("href"))).filter(Boolean);
quickLinks.forEach(link=>link.addEventListener("click",()=>document.querySelector(".quick-nav")?.classList.remove("open")));
document.getElementById("mobileNavToggle")?.addEventListener("click",()=>document.querySelector(".quick-nav")?.classList.toggle("open"));
if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)quickLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));}),{rootMargin:"-18% 0px -65% 0px"});sections.forEach(section=>observer.observe(section));}
const pageIndex=document.getElementById("pageIndex"),pageSize=document.getElementById("pageSize"),keyword=document.getElementById("keyword"),requestUrl=document.getElementById("requestUrl");
function buildUrl(){if(!pageIndex||!pageSize||!keyword||!requestUrl)return;const p=Math.max(1,Number(pageIndex.value)||1),s=Number(pageSize.value),k=encodeURIComponent(keyword.value.trim());requestUrl.textContent=`/api/vi-tri/phan-trang-tim-kiem?pageIndex=${p}&pageSize=${s}&keyword=${k}`;}
if(pageIndex&&pageSize&&keyword){["input","change"].forEach(evt=>[pageIndex,pageSize,keyword].forEach(el=>el.addEventListener(evt,buildUrl)));pageIndex.addEventListener("blur",()=>{pageIndex.value=Math.max(1,Math.floor(Number(pageIndex.value))||1);buildUrl();});document.getElementById("copyUrl")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(requestUrl.textContent);const b=document.getElementById("copyUrl");b.textContent="Đã copy!";setTimeout(()=>b.textContent="Copy URL",1300);}catch{alert("Không thể copy tự động. Hãy chọn và copy URL.");}});buildUrl();}

const lightbox=document.getElementById("lightbox");if(lightbox&&lightbox.showModal){const lbImg=document.getElementById("lightboxImg"),lbCap=document.getElementById("lightboxCaption");document.querySelectorAll(".zoomable").forEach(btn=>btn.addEventListener("click",()=>{lbImg.src=btn.dataset.src;lbImg.alt=btn.dataset.caption||"";lbCap.textContent=btn.dataset.caption||"";lightbox.showModal();}));lightbox.querySelector(".lightbox-close").addEventListener("click",()=>lightbox.close());lightbox.addEventListener("click",e=>{if(e.target===lightbox)lightbox.close();});}
document.querySelectorAll(".copy-code").forEach(btn=>btn.addEventListener("click",async()=>{const code=btn.closest(".code-block").querySelector("code").textContent;try{await navigator.clipboard.writeText(code);btn.textContent="Đã copy!";setTimeout(()=>btn.textContent="Copy",1300);}catch{alert("Không thể copy tự động. Hãy chọn và copy code.");}}));
(()=>{const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");const dedent=t=>{const l=t.replace(/^\n+|\s+$/g,"").split("\n");const rest=l.slice(1).filter(x=>x.trim());const m=rest.length?Math.min(...rest.map(x=>x.match(/^ */)[0].length)):0;return[l[0].trimStart(),...l.slice(1).map(x=>x.slice(Math.min(m,x.match(/^ */)[0].length)))].join("\n");};const re=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|\b(const|let|var|function|return|if|else|for|while|new|async|await|true|false|null|undefined)\b|\b(\d+(?:\.\d+)?)\b|\b(Math|console|JSON|window|document)\b|([A-Za-z_$][\w$]*)(?=\s*\()|([=+\-*/<>!]+)/g;document.querySelectorAll(".code-block code.language-js").forEach(el=>{const src=dedent(el.textContent);let out="",i=0,m;re.lastIndex=0;while((m=re.exec(src))){out+=esc(src.slice(i,m.index));const c=m[1]?"com":m[2]?"str":m[3]?"kw":m[4]?"num":m[5]?"obj":m[6]?"fn":"op";out+=`<span class="tok-${c}">${esc(m[0])}</span>`;i=re.lastIndex;}el.innerHTML=out+esc(src.slice(i));});})();

// ===== Tải bài học: PDF (html2pdf) & Markdown =====
(()=>{
  const btn=document.getElementById("downloadPdf");if(!btn)return;
  // html2canvas-pro thay cho html2canvas gốc vì Bootstrap 6 dùng màu oklch()/color-mix() mà html2canvas 1.x không đọc được
  const LIBS=["https://cdn.jsdelivr.net/npm/html2canvas-pro@2.6.6/dist/html2canvas-pro.min.js","https://cdn.jsdelivr.net/npm/html2pdf.js@0.14.0/dist/html2pdf.min.js"];
  const loadScript=src=>new Promise((ok,fail)=>{const s=Object.assign(document.createElement("script"),{src,onload:ok,onerror:()=>fail(new Error("Không tải được "+src))});document.head.appendChild(s);});
  let libsReady;const loadLibs=()=>libsReady??=LIBS.reduce((p,src)=>p.then(()=>loadScript(src)),Promise.resolve()).catch(e=>{libsReady=null;throw e;});
  const SVG_PROPS=["fill","stroke","stroke-width","stroke-dasharray","font-size","font-weight","font-family","text-anchor","dominant-baseline","opacity"];
  const inlineSvgStyles=(src,dst)=>{const a=[src,...src.querySelectorAll("*")],b=[dst,...dst.querySelectorAll("*")];a.forEach((el,i)=>{const cs=getComputedStyle(el);b[i]&&SVG_PROPS.forEach(p=>b[i].style.setProperty(p,cs.getPropertyValue(p)));});};
  const buildContent=()=>{
    const wrap=document.createElement("div");wrap.className="pdf-export";
    const hero=document.querySelector(".hero"),main=document.querySelector("main");
    [hero,main].forEach(el=>{if(!el)return;const c=el.cloneNode(true);
      el.querySelectorAll("svg").forEach((svg,i)=>inlineSvgStyles(svg,c.querySelectorAll("svg")[i]));
      c.querySelectorAll("img[loading]").forEach(img=>img.removeAttribute("loading"));
      // Giữ tiêu đề section (eyebrow + h2 + đoạn mô tả) đi cùng khối nội dung đầu tiên, tránh tiêu đề "mồ côi" cuối trang
      c.querySelectorAll(".content-section").forEach(sec=>{const kids=[...sec.children];const h=kids.findIndex(k=>k.tagName==="H2");if(h<0)return;let end=h+1;while(kids[end]&&(kids[end].tagName==="P"||kids[end].classList.contains("flow-legend")))end++;const group=kids.slice(0,Math.min(end+1,kids.length));const keep=document.createElement("div");keep.className="pdf-keep";sec.insertBefore(keep,group[0]);group.forEach(k=>keep.appendChild(k));});
      // Thụt lề lại JSON mẫu
      c.querySelectorAll("pre > code:not([class*=language-])").forEach(code=>{try{code.textContent=JSON.stringify(JSON.parse(code.textContent),null,2);}catch{}});
      c.querySelectorAll("button:not(.zoomable),.copy-code,#copyUrl").forEach(b=>b.remove());
      c.querySelectorAll("input,select").forEach(f=>{const orig=el.querySelector("#"+f.id);if(orig)f.setAttribute("value",orig.value);});
      wrap.appendChild(c);});
    return wrap;
  };
  btn.addEventListener("click",async()=>{
    const label=btn.innerHTML;btn.disabled=true;btn.textContent="Đang tạo PDF…";
    document.querySelector(".quick-nav")?.classList.remove("open");
    try{
      await loadLibs();
      await window.html2pdf().set({
        margin:[10,8,12,8],filename:"pagination-search-api.pdf",
        image:{type:"jpeg",quality:0.95},
        html2canvas:{scale:2,useCORS:true,backgroundColor:"#ffffff",logging:false},
        jsPDF:{unit:"mm",format:"a4",orientation:"portrait"},
        pagebreak:{mode:["css","legacy"],avoid:[".pdf-keep","h2","h3","figure","pre","table","tr","img",".usecase",".list-group-item",".field",".request-box",".flowchart-wrap",".alert"]}
      }).from(buildContent()).save();
    }catch(err){console.error(err);alert("Không thể tạo PDF tự động. Trang sẽ mở hộp thoại In, hãy chọn \"Lưu dưới dạng PDF\".");window.print();}
    finally{btn.disabled=false;btn.innerHTML=label;}
  });
})();
(()=>{
  const btn=document.getElementById("downloadMd");if(!btn)return;
  const clean=t=>t.replace(/\s+/g," ");
  const dedent=t=>{const l=t.replace(/^\n+|\s+$/g,"").split("\n");const ind=l.slice(1).filter(x=>x.trim()).map(x=>x.match(/^ */)[0].length);const m=ind.length?Math.min(...ind):0;const first=l[0].match(/^ */)[0].length;const base=first>0?Math.min(first,m):m;return l.map((x,i)=>i===0?x.trimStart():x.slice(Math.min(base,x.match(/^ */)[0].length))).join("\n");};
  const inline=node=>[...node.childNodes].map(n=>{
    if(n.nodeType===3)return clean(n.textContent);
    if(n.nodeType!==1)return "";
    const tag=n.tagName.toLowerCase(),txt=()=>inline(n).trim();
    if(n.matches("button.zoomable")){const img=n.querySelector("img");return img?`![${img.alt||n.dataset.caption||""}](${img.getAttribute("src").replace(/^\.\//,"")})`:"";}
    if(n.matches("button,input,select,script,svg,small.field-help,[aria-hidden=true]"))return "";
    if(tag==="code")return "`"+n.textContent.trim()+"`";
    if(tag==="strong"||tag==="b")return txt()?`**${txt()}**`:"";
    if(tag==="em"||tag==="i")return txt()?`*${txt()}*`:"";
    if(tag==="a")return `[${txt()}](${n.href})`;
    if(tag==="img")return `![${n.alt||""}](${n.getAttribute("src").replace(/^\.\//,"")})`;
    if(tag==="br")return "  \n";
    return inline(n);
  }).join("");
  const cell=c=>inline(c).trim().replace(/\|/g,"\\|");
  const block=node=>{
    let out=[];
    node.childNodes.forEach(n=>{
      if(n.nodeType===3){const t=clean(n.textContent).trim();if(t)out.push(t);return;}
      if(n.nodeType!==1||n.matches("input,select,script,dialog,.eyebrow,.request-box-head,[aria-hidden=true]"))return;
      if(n.matches("button.zoomable")){out.push(inline(n));const c=n.dataset.caption;if(c&&c!==n.querySelector("img")?.alt)out.push(`*${c}*`);return;}
      if(n.matches("button"))return;
      if(n.classList.contains("usecase-images")){out.push([...n.querySelectorAll("button.zoomable")].map(inline).join("\n\n"));return;}
      if(n.classList.contains("field")){const code=n.querySelector("label code")?.textContent.trim(),type=n.querySelector(".field-type")?.textContent.trim(),help=n.querySelector(".field-help")?.textContent.trim();out.push(`- \`${code}\`${type?` (${type})`:""}${help?` – ${help}`:""}`);return;}
      if(n.classList.contains("list-group-item")){const head=n.querySelector("strong")?.textContent.trim(),desc=n.querySelector("p")?inline(n.querySelector("p")).trim():"";out.push(`- **${head}**${desc?` – ${desc}`:""}`);return;}
      if(n.classList.contains("row")||n.classList.contains("list-group")){const items=[...n.children].map(c=>block({childNodes:[c]})).filter(Boolean);out.push(items.join("\n"));return;}
      const tag=n.tagName.toLowerCase();
      if(/^h[1-6]$/.test(tag)){out.push("#".repeat(Math.min(6,+tag[1]))+" "+inline(n).trim());return;}
      if(tag==="p"){const t=inline(n).trim();if(t)out.push(t);return;}
      if(tag==="pre"){const c=n.querySelector("code")||n;let lang=(c.className.match(/language-(\w+)/)||[])[1]||"";let src=dedent(c.textContent);if(!lang&&/^[{\[]/.test(src)){try{src=JSON.stringify(JSON.parse(src),null,2);lang="json";}catch{}}out.push("```"+lang+"\n"+src+"\n```");return;}
      if(tag==="ul"||tag==="ol"){out.push([...n.children].filter(li=>li.tagName==="LI").map((li,i)=>(tag==="ol"?`${i+1}. `:"- ")+inline(li).trim()).join("\n"));return;}
      if(tag==="table"){const rows=[...n.querySelectorAll("tr")].map(r=>[...r.children].map(cell));if(!rows.length)return;const w=Math.max(...rows.map(r=>r.length));const line=r=>"| "+Array.from({length:w},(_,i)=>r[i]||"").join(" | ")+" |";out.push([line(rows[0]),"|"+" --- |".repeat(w),...rows.slice(1).map(line)].join("\n"));return;}
      if(tag==="svg"){const t=n.querySelector("title")?.textContent.trim(),d=n.querySelector("desc")?.textContent.replace(/\s+/g," ").trim();out.push(`> **Sơ đồ${t?": "+t:""}**${d?"\n>\n> "+d:""}\n>\n> *(Xem sơ đồ đầy đủ trên trang web)*`);return;}
      if(tag==="img"||tag==="figure"&&!n.querySelector("p,ul,table")){const img=n.querySelector("img")||n;if(img.tagName==="IMG")out.push(inline(img.parentElement===n?n:img.parentElement).trim()||inline(n).trim());const cap=n.querySelector("figcaption");if(cap)out.push(`*${inline(cap).trim()}*`);return;}
      if(n.id==="requestUrl"){out.push("```\n"+n.textContent.trim()+"\n```");return;}
      if(n.classList.contains("alert")){out.push("> "+inline(n).trim());return;}
      if(tag==="code"&&n.parentElement.tagName!=="PRE"){out.push("`"+n.textContent.trim()+"`");return;}
      if(tag==="label"||tag==="span"||tag==="small"){const t=inline(n).trim();if(t)out.push(t);return;}
      const sub=block(n);if(sub)out.push(sub);
    });
    return out.join("\n\n");
  };
  btn.addEventListener("click",()=>{
    const hero=document.querySelector(".hero");
    const title=hero?.querySelector("h1")?.textContent.trim()||document.title;
    const lead=hero?.querySelector(".lead")?inline(hero.querySelector(".lead")).trim():"";
    const ep=hero?.querySelector(".endpoint"),endpoint=ep?[...ep.children].map(c=>c.textContent.trim()).join(" "):"";
    const parts=[`# ${title}`,lead,endpoint?"```http\n"+endpoint+"\n```":"",block(document.querySelector("main"))].filter(Boolean);
    const md=parts.join("\n\n").replace(/\n{3,}/g,"\n\n")+"\n";
    const url=URL.createObjectURL(new Blob([md],{type:"text/markdown;charset=utf-8"}));
    const a=Object.assign(document.createElement("a"),{href:url,download:"pagination-search-api.md"});
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
})();
