/* Small, deterministic recommendation/classification engine for concise Spanish or English prompts. */
(() => {
 const normal = s => String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const titleWords = s => normal(s).split(' ').filter(w=>w.length>2&&!['los','las','una','con','para','oficial','video','official','canciones','musica','lista','temas','similar','similares','artistas','originales','original','playlist','anos','decada','exitos','mejores','hits'].includes(w)&&!/^\d+$/.test(w));
 const overlap = (a,b) => {const x=titleWords(a),y=new Set(titleWords(b));return x.length?x.filter(v=>y.has(v)).length/x.length:0};
 const genres = [
  [/salsa (?:dura|brava|clasica)|papo felix|senor flauta/,'salsa dura','salsa dura'],
  [/salsa romantica|salsa sensual/,'salsa romantica','salsa romántica'],
  [/salsa colombiana|salsa cale[nñ]a/,'salsa colombiana','salsa colombiana'],
  [/\bsalsa\b/,'salsa','salsa'],[/\bmerengue\b/,'merengue','merengue'],
  [/son cubano|musica cubana|buena vista social club/,'son cubano','son cubano'],
  [/\bjibara?\b|\bjibaro\b|decimas|aguinaldo/,'jibara','jíbaro puerto rico'],
  [/\bbachata\b/,'bachata','bachata'],[/\bbolero\b/,'bolero','bolero'],
  [/\bjazz\b/,'jazz','jazz'],[/\brock\b/,'rock','rock'],
  [/electronica|\bdance\b|\bhouse\b|\bdisco\b/,'electronica','electrónica'],
  [/francesa|chanson/,'francesa','música francesa'],[/italiana/,'italiana','música italiana'],[/japonesa|j pop/,'japonesa','música japonesa'],[/mambo/,'mambo','mambo'],[/boogaloo/,'boogaloo','boogaloo'],[/balada|pop latino/,'pop latino','balada latina']
 ];
 function parse(prompt,catalog=[]){const raw=String(prompt).trim(),p=normal(raw);const countMatch=raw.match(/\b(\d{1,3})\s*(?:canciones|temas|pistas|videos|tracks)\b/i)||raw.match(/(?:lista|playlist)\s+de\s+(\d{1,3})\b/i)||raw.match(/^\s*(\d{1,3})\s+(?=\D)/);const count=Math.min(100,Math.max(1,Number(countMatch?.[1]||20)));const decade=p.match(/(?:anos|decada(?: de)?|de los)\s+(\d{2,4})(?:\b|s)/)||p.match(/\b(\d{2}|19\d{2}|20\d{2})(?:s| s)\b/);let range=null;if(decade){let year=Number(decade[1]);if(year<100)year+=year>=30?1900:2000;range=[Math.floor(year/10)*10,Math.floor(year/10)*10+9]}
 const year=p.match(/\b(19\d\d|20\d\d)\b/);if(!range&&year){range=[+year[1],+year[1]]}
 const g=genres.find(([re])=>re.test(p));const artistCandidates=[];for(const item of catalog){for(const name of item.author.split(/\s+y\s+/)){const a=normal(name);if(a.length>3&&p.includes(a))artistCandidates.push(a)}}const artists=[...new Set(artistCandidates)].sort((a,b)=>b.length-a.length);const similar=/\b(similar|similares|parecidas?|estilo)\b/.test(p);
 let search=g?.[2]||raw.replace(/\b\d{1,3}\s*(canciones|temas|pistas|videos|tracks)\b/ig,'').replace(/^\s*\d{1,3}\s+/,'').replace(/\b(?:lista|playlist|crea|crear|generar|generame|de reproducci[oó]n|oficiales?|originales?|sin covers|sin versiones)\b/ig,' ').replace(/\s+/g,' ').trim();if(artists.length&&!similar)search=artists[0];return {raw,p,count,genre:g?.[1]||'',search:search||raw,range,artists,similar,live:/\b(en vivo|directo|live)\b/.test(p),covers:/\b(con covers|versiones de otros|homenajes)\b/.test(p)};}
 function qualifiesGenre(item,g){if(!g)return true;const t=normal(item.genre);if(g==='salsa dura')return /salsa/.test(t)&&/dura|clasica/.test(t)&&!/romantica/.test(t);if(g==='salsa romantica')return /salsa/.test(t)&&/romantica/.test(t);if(g==='salsa colombiana')return /salsa/.test(t)&&/colombiana/.test(t);if(g==='son cubano')return /son cubano|musica cubana/.test(t);return t.includes(g)}
 function matchesArtist(item,artists){const a=normal(item.author);return artists.some(v=>a.includes(v));}
 function rank(spec,catalog){const wanted=spec.artists.length&&!spec.similar, out=[];for(const x of catalog){const aMatch=matchesArtist(x,spec.artists);if(wanted&&!aMatch)continue;if(spec.range&&(!x.year||+x.year<spec.range[0]||+x.year>spec.range[1]))continue;if(spec.genre&&!qualifiesGenre(x,spec.genre)&&!aMatch)continue;if(!spec.genre&&!wanted&&!(spec.artists.length&&aMatch)&&overlap(spec.search,x.title+' '+x.author+' '+x.genre)<0.45)continue;if(spec.live&&x.officialKind!=='live')continue;if(!spec.live&&x.officialKind==='live')continue;const score=(aMatch?35:0)+(qualifiesGenre(x,spec.genre)?12:0)+(x.officialKind==='video'?6:x.officialKind==='audio'?4:2)+overlap(spec.search,x.title+' '+x.author+' '+x.genre)*8;out.push({x,score})}out.sort((a,b)=>b.score-a.score||a.x.author.localeCompare(b.x.author,'es'));const seen=new Set();return out.map(x=>x.x).filter(x=>{const k=normal(x.author+' '+x.title);if(seen.has(k))return false;seen.add(k);return true});}
 window.VNPrompt={normal,parse,rank,overlap,qualifiesGenre,matchesArtist};
})();
