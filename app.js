const langs=['ko','en','th'],l=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang'))),t=s=>s.split('|')[l]||s.split('|')[0]
document.documentElement.lang=langs[l]
const nav=['소개|About|ประวัติ','연구|Research|งานวิจัย','출판물|Publications|ผลงาน','이력|Experience|ประสบการณ์','미디어|Media|สื่อ','연락처|Contact|ติดต่อ'],ids=['about','research','publications','career','media','contact']
const arrow='<span aria-hidden="true">↗</span>',ext='target="_blank" rel="noopener noreferrer"'
const icon=d=>'<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'
const mail=icon('M2 5h20v14H2ZM2 5l10 8L22 5')
const title=(en,txt)=>`<div class="title"><small>${en}</small><h2>${t(txt)}</h2></div>`
const rows=(heading,data)=>`<div class="rows"><h3>${t(heading)}</h3>${data.map(([yr,a,b,c])=>`<div class="line"><time>${yr}</time><div>${t(a)}${b?`<p>${t(b)}${c?' · '+t('지도교수|Advisor|อาจารย์ที่ปรึกษา')+' '+c:''}</p>`:''}</div></div>`).join('')}</div>`
document.querySelector('#app').innerHTML=`
<header><div class="wrap top"><a class="brand" href="#about"><i>JL</i>Jeongwoo Lee</a>
<nav id="nav">${nav.map((v,i)=>`<a href="#${ids[i]}">${t(v)}</a>`).join('')}</nav>
<div class="langs">${langs.map((a,i)=>`<a href="?lang=${a}" lang="${a}" class="${i===l?'active':''}">${['KO','EN','TH'][i]}</a>`).join('')}</div><button id="menu" aria-controls="nav" aria-expanded="false" aria-label="${t('메뉴|Menu|เมนู')}">${icon('M2 6h20M2 12h20M2 18h20')}</button></div></header>
<main><section id="about" class="wrap hero"><div class="intro">
<small><em></em> ${t('정치학 연구자|Political scientist|นักวิจัยรัฐศาสตร์')}</small>
<h1>${t('이정우|Jeongwoo Lee|Jeongwoo Lee')}</h1>
<div class="sub">${t('Jeongwoo Lee|이정우|อี จองอู')}</div>
<p>${t('태국 정치와 민주주의를 연구합니다. 태국의 청년들이 언제, 왜 거리로 나서고 또 언제 침묵하는지에 관심을 두고 있습니다.|I study Thai politics and democracy. I ask when and why young people in Thailand take to the streets, and when they choose to stay silent.|ผมศึกษาการเมืองและประชาธิปไตยไทย โดยสนใจว่าเมื่อใดและเพราะเหตุใดคนรุ่นใหม่ในไทยจึงออกมาชุมนุมบนท้องถนน และเมื่อใดที่พวกเขาเลือกที่จะเงียบ')}</p>
<p>${t('고려대학교 아세아문제연구원에서 연구하며 동남아시아 지역연구자 네트워크 reSEArcher의 대표를 맡고 있습니다.|I work at Korea University’s Asiatic Research Institute and lead reSEArcher, a network of Southeast Asia scholars.|ผมทำงานวิจัยที่สถาบันวิจัยเอเชียศึกษา มหาวิทยาลัยโคเรีย และเป็นผู้แทนเครือข่ายนักวิจัยเอเชียตะวันออกเฉียงใต้ reSEArcher')}</p>
<div class="actions"><a class="btn" href="mailto:${email}">${mail}${t('이메일|Email|อีเมล')}</a></div></div>
<div class="portrait"><img src="portrait.webp" alt="Jeongwoo Lee"><svg class="seal" viewBox="0 0 128 128" aria-hidden="true"><circle cx="64" cy="64" r="63" fill="#144c41"/><circle cx="64" cy="64" r="57" fill="none" stroke="#c4c9ac" stroke-width=".65"/><defs><path id="ring" d="M64 64m-43 0a43 43 0 1 1 86 0a43 43 0 1 1 -86 0"/></defs><text font-size="9" fill="ivory" letter-spacing="1.6"><textPath href="#ring" textLength="269">POLITICAL SCIENCE ✳ THAI POLITICS ✳ </textPath></text><g stroke="#f8eccb" stroke-width="1" fill="none">${Array.from({length:12},(_,i)=>`<ellipse cx="64" cy="49" rx="7" ry="15" transform="rotate(${i*30} 64 64)"/>`).join('')}</g></svg></div></section>
<section id="research" class="tint"><div class="wrap block">${title('01 / RESEARCH', '연구 분야|Research interests|ประเด็นวิจัย')}<div class="topics">${topics.map((v,i)=>`<div><i>0${i+1}</i>${t(v)}</div>`).join('')}</div>
<div class="split"><figure><img loading="lazy" src="methods.webp" alt=""><figcaption>${t('태국 시민사회 연구방법론 강연|Lecture on field methods in Thai civil society research|การบรรยายเรื่องวิธีวิจัยภาคประชาสังคมไทย')} · 2026.10.29</figcaption></figure>${rows('연구비 수혜|Research grants|ทุนวิจัย',grants)}</div></div></section>
<section class="wrap block" id="publications">${title('02 / PUBLICATIONS','출판물|Publications|ผลงานตีพิมพ์')}
<div class="cards books">${books.map(([img,n,p,y,r,url,tr])=>`<a href="${url}" ${ext}><div class="cover"><img loading="lazy" src="${img}" alt=""></div><time>${t(r)} · ${y}</time><h4>${n} ${arrow}</h4>${l?'<p>'+tr.split('|')[l-1]+'</p>':''}<p>${p}</p></a>`).join('')}</div>
<h3>${t('학술지 논문|Journal articles|บทความวิชาการ')}</h3>${articles.map(([y,n,j,u,c])=>`<a class="line paper" href="${u}" ${ext}><time>${y}</time><div>${n}<p>${c?t('공저|With|เขียนร่วมกับ')+' '+c+' · ':''}${j}</p></div>${arrow}</a>`).join('')}</section>
<section class="tint" id="career"><div class="wrap block">${title('03 / PROFILE','학력과 활동|Academic profile|การศึกษาและกิจกรรม')}<div class="split"><figure><img src="forum.webp" loading="lazy" alt=""><figcaption>The Global State of Democracy Report 2026</figcaption></figure><div>${rows('학력|Education|การศึกษา',education)}${rows('경력|Appointments|ประสบการณ์ทำงาน',jobs)}${rows('학술 및 사회 활동|Public service|กิจกรรมเพื่อสังคม',service)}${rows('수상|Awards|รางวัล',awards)}</div></div></div></section>
<section id="media" class="wrap block">${title('04 / MEDIA','방송과 강연|Interviews and talks|บทสัมภาษณ์และการบรรยาย')}<div class="cards">${videos.map(([id,d,ch,n])=>`<a href="https://www.youtube.com/watch?v=${id}" ${ext}><div class="video"><img loading="lazy" src="video-${id}.jpg" alt=""></div><time>${d} · ${ch}</time><h4>${t(n)} ${arrow}</h4></a>`).join('')}</div><h3>${t('언론 기고|Commentary|บทความแสดงความคิดเห็น')}</h3><a class="line paper" href="https://thedunia.org/thailand-smart-authoritarianism-2026-election/" ${ext}><time>2026.02.12</time><div>2026년 타이 총선과 스마트한 권위주의의 대두<p>두니아 · DUNIA</p></div>${arrow}</a></section></main>
<footer id="contact"><div class="wrap block"><small>05 / CONTACT</small><p>${t('연구 협업과 강연 문의는 이메일로 부탁드립니다.|For research collaborations and speaking invitations, please email me.|ติดต่อเรื่องความร่วมมือทางวิชาการและการเชิญบรรยายได้ทางอีเมล')}</p><a href="mailto:${email}">${email} ${arrow}</a><div>© Jeongwoo Lee<a href="#about">${t('맨 위로|Back to top|กลับด้านบน')} ↑</a></div></div></footer>`
const menu=document.querySelector('#menu'),navBar=document.querySelector('nav')
menu.onclick=()=>menu.setAttribute('aria-expanded',navBar.classList.toggle('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target)){navBar.classList.remove('open');menu.setAttribute('aria-expanded','false')}})
document.querySelectorAll('.langs a').forEach(a=>a.onclick=()=>a.hash=location.hash)
function mark(){let i=ids.findLastIndex(id=>document.getElementById(id).getBoundingClientRect().top<150);if(innerHeight+scrollY>=document.body.scrollHeight-4)i=5;Array.from(navBar.children).forEach((a,k)=>a.classList.toggle('active',k===Math.max(0,i)))}
window.addEventListener('scroll',mark);mark()
