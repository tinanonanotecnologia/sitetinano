const fs=require('node:fs'), posts=require('./articles.json');
const root='https://www.tinano.com.br', defaultDate='2026-12-16';

// Preserve the first publication time across builds. Backdated videos need an explicit timestamp.
const videoDates = require('./video-dates.json');
const brazilTime = new Intl.DateTimeFormat('sv-SE', {
  timeZone:'America/Sao_Paulo', dateStyle:'short', timeStyle:'medium', hourCycle:'h23'
});
const now = brazilTime.format(new Date()).replace(' ','T')+'-03:00';
let added=false;
for(const post of posts){
 const data=post[8];
 if(!data?.video) continue;
 const stamp=data.uploadDate || videoDates[data.video] || now;
 if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}-03:00$/.test(stamp) ||
    !Number.isFinite(Date.parse(stamp)) ||
    brazilTime.format(new Date(stamp)).replace(' ','T')+'-03:00'!==stamp ||
    (!data.uploadDate && !videoDates[data.video] && data.date && !stamp.startsWith(data.date+'T'))){
   throw new Error('Informe uploadDate no formato AAAA-MM-DDTHH:mm:ss-03:00 para '+data.video);
 }
 if(videoDates[data.video]!==stamp){videoDates[data.video]=stamp;added=true}
 data.date ||= stamp.slice(0,10);
}
if(added) fs.writeFileSync('video-dates.json',JSON.stringify(videoDates,null,2)+'\n');
const url=p=>'/blog/'+p[1], image=p=>'/assets/blog/'+p[0]+(p[8]?.video?'.jpg':p[8]?.store?'.png':'.webp');
const resources='<script defer src="/assets/analytics.js"></script><link rel="stylesheet" href="/assets/blog/blog.css"><script defer src="/assets/blog/blog.js"></script>';
const home=fs.readFileSync('index.html','utf8');
function cards(list,tag='h2'){
 return '<div class="j-grid">'+list.map(p=>`
 <article class="j-item"><a class="j-card" href="${url(p)}">
 ${p[8]?.video?`<div style="display:flex;align-items:center;justify-content:center;gap:5%;aspect-ratio:16/9;background:linear-gradient(115deg,#061630,#063e74);border-radius:20px 20px 0 0;overflow:hidden;container-type:inline-size"><img src="${image(p)}" alt="" style="width:31.64%;border-radius:0"><div style="font:700 7cqw/1.15 Lexend,sans-serif;color:white">${p[8].card||'5 sites<br>gratuitos'}<div style="color:#26efff;font-size:3.6cqw;margin-top:1em">▶ Assistir${p[8].duration?' · '+p[8].duration+' s':''}</div></div></div>`:`<img src="${image(p)}" width="${p[8]?.store?1280:1440}" height="${p[8]?.store?800:810}" loading="lazy" alt="${p[5]}">`}
 <div class="j-body"><small>${p[2]}</small><${tag}>${p[3]}</${tag}><span>Ler artigo　→</span></div>
 </a></article>`).join('')+'</div>';
}
const section=`<div class="wrap journal">
 <div class="j-top"><div><span class="eyebrow">Blog Tinano</span><h2>Últimos artigos<b>.</b></h2></div>
 <a class="j-more" href="/blog">Ver todos os artigos　↗</a></div>
 ${cards(posts.slice(0,3),'h3')}
</div>`;
const start='<!-- BLOG INICIO -->',end='<!-- BLOG FIM -->';
const block=start+'\n'+section+'\n'+end;
const html=home.includes(start)?home.slice(0,home.indexOf(start))+block+home.slice(home.indexOf(end)+end.length):
 home.replace('</head>',resources+'</head>').replace('<a href="#faq">','<a href="#blog">Blog</a><a href="#faq">')
 .replace('id="faq" data-tone="light"','id="blog" data-tone="light"')
 .replace('<div class="seg-band">',block+'\n    <div class="seg-band" id="faq">');
if(!html.includes(block))throw Error('Blog section missing');
const base=home.slice(home.indexOf(':root{'),home.indexOf('/* ---------- canvas'));
const fonts=home.split('\n').find(x=>x.includes('fonts.googleapis.com/css'));
// Reuse the home navigation and its styles in both blog templates.
const headerCSS=html.slice(html.indexOf('/* ---------- header ---------- */'),html.indexOf('/* ---------- sections ---------- */'));
const chat=html.match(/<symbol id="ico-chat"[^>]*>[\s\S]*?<\/symbol>/)[0];
const header=html.match(/<header class="hdr"[^>]*>[\s\S]*?<\/header>/)[0]
 .replace('src="assets/', 'src="/assets/')
 .replace(/<a href="#blog">/, '<a href="/blog" aria-current="page">')
 .replace(/(<a[^>]* href=")#([^"]+)"/g, '$1/#$2"')
 .replace('href="/#topo"', 'href="/"');
const navigation=header.match(/<nav[^>]*>[\s\S]*?<\/nav>/)[0];
const menu='<svg aria-hidden="true" width="0" height="0" style="position:absolute">'+chat+'</svg>'+
 header.replace(navigation,navigation+'<details class="compact"><summary>Menu</summary>'+navigation+'</details>');
const style=`
.follow{display:flex;gap:18px;align-items:flex-start;background:#0b1f44;color:white;padding:clamp(18px,4vw,32px);border-radius:22px;max-width:860px;margin:36px auto}
.follow img{border-radius:50%;border:2px solid #00c2e7;flex:none}
.follow strong{font:600 1.4rem var(--f-display)}
.follow p{color:#e1efff;line-height:1.55;margin:8px 0 14px}
.follow a{display:inline-block;color:#8cecff;padding:12px;text-underline-offset:4px}
.follow a:first-of-type{background:#55e4fa;color:#0b1f44;font-weight:700;border-radius:14px;text-decoration:none}
.follow a:focus-visible,.follow a:hover{outline:3px solid #ff8b61;outline-offset:3px}
@media(max-width:540px){.follow{display:block;text-align:center}.follow img{display:block;margin:0 auto 12px}}

body{background:var(--paper);color:var(--ink)}
${headerCSS}
html{scroll-padding-top:calc(84px + env(safe-area-inset-top,0px))}
.hdr{position:sticky;background:var(--abyss);color:white;box-shadow:0 1px 0 var(--line-d)}
.hdr .btn-coral{background:var(--cyan);color:var(--navy)}
.hdr .btn-coral:hover,.hdr .btn-coral:focus-visible{background:#7FE6FA}
.hdr .nav [aria-current]{opacity:1;color:var(--cyan)}
.compact{display:none}
@media(max-width:999px){
 .hdr-in{gap:8px}
 .hdr-in>.nav{display:none}
 .compact{display:block;order:3;color:white;font:500 .92rem var(--f-display)}
 .compact summary{cursor:pointer;padding:12px 5px}
 .compact .nav{position:absolute;inset:100% 0 auto;display:grid;gap:0;background:var(--abyss);padding:10px var(--gutter);max-height:calc(100dvh - 80px);overflow:auto;box-shadow:0 12px 20px #08173333}
 .compact .nav a{padding:14px 0;border-top:1px solid var(--line-d)}
 .hdr .brand-logo{width:clamp(100px,32vw,150px)}
 .hdr .btn{margin-left:auto;font-size:.8rem;padding:12px}
}
@media(max-width:359px){.hdr .btn svg{display:none}.hdr-in{gap:4px}}
footer{background:var(--abyss);color:white}
footer div{display:flex;align-items:center;justify-content:space-between;min-height:82px;gap:15px}
footer a{font:500 14px var(--f-display);text-decoration:none}
footer a:hover{color:var(--cyan)}
main{padding-block:54px 80px}
.story{max-width:860px;margin:auto}
.story h1{font-size:clamp(2rem,4.6vw,3.6rem);line-height:1.1;margin:18px 0}
.story h2,.related{font-size:clamp(1.4rem,3vw,1.9rem);line-height:1.22;margin:40px 0 16px}
.story nav{background:white;padding:22px;border-radius:16px;margin-block:28px}.story nav ul{columns:2;column-width:230px;margin-bottom:0}.story nav li{break-inside:avoid}.story ol li::marker{font-weight:700;color:var(--deep)}.story ol[start]{padding-left:38px}.story h2[id]{scroll-margin-top:25px}
.story img{width:100%;height:auto;border-radius:20px;margin:28px 0 12px}
.story p,.story li,.intro{font-size:clamp(1.05rem,1.6vw,1.18rem);line-height:1.78;color:#293d5c;margin:0 0 1em;overflow-wrap:anywhere}
.story :is(p,h2,ul,ol){max-width:69ch;margin-inline:auto}
.story h2{max-width:none}
.story a{color:var(--deep);text-underline-offset:4px}
.install{display:flex;align-items:center;flex-wrap:wrap;gap:12px 20px;margin:14px 0 30px}
.story .install a{background:#0b1f44;color:white;padding:14px 20px;border-radius:24px;font:500 1rem var(--f-display);text-decoration:none}
.story .install a:hover{background:#0066a8}
.story small{color:var(--ink-2)}
.story :is(ul,ol){padding-left:24px}
.story li{margin-bottom:.65em}
.story code{background:#e2ebf7;padding:2px 5px}
.intro{max-width:65ch;margin-bottom:35px}
footer div{flex-wrap:wrap;padding-block:20px}
`;

const follow = `<aside class="follow" aria-label="Acompanhe a Tinano">
<img src="/assets/blog/nano-perfil.jpg" alt="" width="72" height="72" loading="lazy">
<div><strong>Gostou do conteúdo?</strong>
<p>Para acompanhar a Tinano na Pesquisa Google, procure nosso domínio e marque a caixa ao lado do nome. Se ele ainda não aparecer, acompanhe pelo feed RSS.</p>
<a href="https://www.google.com/preferences/favorites?q=tinano.com.br" target="_blank" rel="noopener noreferrer">☆ Adicionar aos favoritos do Google</a>
<a href="/feed.xml">Feed RSS</a></div></aside>`;
const xml=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const feed=`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Blog Tinano</title><link>${root}/blog</link><language>pt-BR</language>
<description>Guias de tecnologia, segurança digital e inteligência artificial da Tinano.</description>
<atom:link href="${root}/feed.xml" rel="self" type="application/rss+xml"/>
${posts.map(p=>`<item><title>${xml(p[3])}</title><link>${root+url(p)}</link><guid>${root+url(p)}</guid><description>${xml(p[4])}</description><category>${xml(p[2])}</category><pubDate>${new Date((p[8]?.date||defaultDate)+'T00:00:00-03:00').toUTCString()}</pubDate></item>`).join('\n')}
</channel></rss>`;
function page(p){
 const product=p?.[8],date=product?.date||defaultDate;
 const install=product?.store?`<div class="install"><a href="${product.store}">Adicionar ${product.name} ao Chrome ↗</a><small>Abre a Chrome Web Store</small></div>`:'';
 const path=p?url(p):'/blog',title=p?p[3]+' | Tinano':'Blog Tinano | IA, Windows, segurança e extensões';
 const desc=p?p[4]:'Guias de inteligência artificial, Windows, Kali Linux, segurança digital e extensões do Chrome. Compare ferramentas e encontre soluções para tarefas do dia a dia.';
 const photo=root+image(p||posts[0]);
 const schema={'@context':'https://schema.org','@type':p?'BlogPosting':'Blog',url:root+path,name:title,description:desc,image:photo, publisher:{'@type':'Organization',name:'Tinano',url:root+'/', '@id':root+'/#tinano',logo:root+'/assets/tinano-header-logo.png'}};
 if(p)Object.assign(schema,{headline:p[3],articleSection:p[2],inLanguage:"pt-BR",author:{'@type':'Organization',name:'Equipe Tinano',url:root+'/blog#equipe'},isPartOf:{'@type':'Blog',url:root+'/blog',name:'Blog Tinano'},datePublished:date,mainEntityOfPage:root+path});
 if(product?.video) schema.video={
   '@type':'VideoObject',name:p[5],description:desc,thumbnailUrl:photo,
   contentUrl:root+product.video,uploadDate:videoDates[product.video],duration:product.duration?'PT'+product.duration+'S':undefined
 };
 const content=p?`<article class="story"><a class="eyebrow" href="/blog">Blog Tinano</a>　/　${p[2]}
 <h1>${p[3]}</h1><small><a rel="author" href="/blog#equipe">Equipe Tinano</a> · <time datetime="${date}">${new Date(date+'T12:00:00Z').toLocaleDateString('pt-BR',{dateStyle:'long'})}</time></small>
 ${product?.video?`<video controls playsinline preload="metadata" aria-label="${p[5]}" poster="${image(p)}" width="1080" height="1920" style="display:block;width:min(100%,420px,40vh);height:auto;margin:24px auto;border-radius:18px;background:#061630" src="${product.video}"><a href="${product.video}">Assistir ao vídeo</a></video>`:`<img src="${image(p)}" width="${p[8]?.store?1280:1440}" height="${p[8]?.store?800:810}" alt="${p[5]}">`}
 ${install}${p[6].map(x=>x.startsWith('## ')?'<h2>'+x.slice(3)+'</h2>':x.startsWith('<')?x:'<p>'+x+'</p>').join('\n')}
 ${install}<h2>Referências</h2><ul>${p[7].map(([label,href])=>'<li><a href="'+href+'">'+label+'</a></li>').join('')}</ul></article>
 ${follow}<h2 class="related">Continue lendo</h2>${cards([...posts.slice(posts.indexOf(p)+1),...posts].slice(0,3),'h3')}`:
 `<div class="j-top"><div><span class="eyebrow">Tecnologia na prática</span><h1>Blog Tinano<b>.</b></h1></div></div>
 <p class="intro">Explore guias de IA, Windows, segurança e extensões para navegadores. Encontre ferramentas por tarefa e veja exemplos de uso.</p>${cards(posts)}<section id="equipe" style="scroll-margin-top:120px"><h2 class="related">Equipe Tinano</h2><p class="intro">A equipe da Tinano, em Maringá (PR), escreve guias de tecnologia, segurança digital e inteligência artificial. Consulte as referências no fim de cada artigo. Para sugerir uma correção, escreva para <a href="mailto:contato@tinano.com.br">contato@tinano.com.br</a>.</p></section>${follow}`;
 return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><link rel="alternate" type="application/rss+xml" title="Blog Tinano" href="/feed.xml">${p?`<meta name="author" content="Equipe Tinano"><meta property="article:published_time" content="${date}">`:""}<meta name="viewport" content="width=device-width,initial-scale=1">
 ${p?`<meta property="og:image:alt" content="${p[5]}"><meta name="robots" content="max-image-preview:large">`:""}<title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${root+path}">
 <meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${photo}"><meta property="og:url" content="${root+path}"><meta property="og:type" content="${p?'article':'website'}">
 <link rel="icon" href="/favicon.svg">${fonts}<style>${base+style}</style>${resources}<link rel="stylesheet" href="/assets/nano.css"><script defer src="/assets/nano.js"></script>
 <script type="application/ld+json">${JSON.stringify(schema)}</script></head>
 <body class="light">${menu}
 <main class="wrap">${content}</main><footer><div class="wrap"><a href="/">Tinano</a><a href="/#contato">Fale com a gente ↗</a></div></footer></body></html>`;
}
for(const prefix of ['','dist/']){
 fs.mkdirSync(prefix+'blog',{recursive:true});
 fs.writeFileSync(prefix+'index.html',html);
 fs.writeFileSync(prefix+'blog.html',page(null));
 for(const p of posts)fs.writeFileSync(prefix+url(p).slice(1)+'.html',page(p));
 fs.writeFileSync(prefix+'sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/','/blog',...posts.map(url)].map(x=>'\n<url><loc>'+root+x+'</loc></url>').join('')+'\n</urlset>');
 fs.writeFileSync(prefix+'feed.xml',feed);
 fs.writeFileSync(prefix+'robots.txt','User-agent: *\nAllow: /\nSitemap: '+root+'/sitemap.xml\n');
}
fs.cpSync('assets/blog','dist/assets/blog',{recursive:true});

fs.copyFileSync('assets/analytics.js','dist/assets/analytics.js');

for(const file of ['nano.css','nano.js']) fs.copyFileSync('assets/'+file,'dist/assets/'+file);
