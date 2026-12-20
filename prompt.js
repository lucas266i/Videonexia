/* Videonexia 1.2: strict intent, independently verified metadata, no broad fallback. */
(() => {
 const normal=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const phrase=(hay,needle)=>(' '+normal(hay)+' ').includes(' '+normal(needle)+' ');
 const stop=new Set('los las una unas unos con para del por que como quiero quisiera dame pon ponme crea crear generame genera generar haz hazme canciones cancion temas tema pistas pista videos video audios audio musica musical music track tracks playlist lista listas reproduccion oficial oficiales original originales artista artistas version versiones solo solamente sin de la el al en y o a un 5 best top mejores exitos exito hits quiero escuchar escucha escucharme estilo tipo parecidas parecidos similares similar anos decada'.split(' '));
 const words=s=>normal(s).split(' ').filter(x=>x.length>1&&!stop.has(x)&&!/^\d+$/.test(x));
 const overlap=(a,b)=>{const x=words(a),y=new Set(words(b));return x.length?x.filter(w=>y.has(w)).length/x.length:0};
 const rules=[
 ['descarga',/\b(descargas?|jam sessions?|jam session cuban[ao]?)\b/,'descarga salsa','descargas'],
 ['jibara',/\b(jibar[oa]s?|decimas?|trovadores? puertorriquen[oa]s?|musica tipica (?:de )?puerto rico|seis (?:mapeye|chorreao|cangrejero|cayeya?no)|aguinaldos? puertorriquen[oa]s?)\b/,'música jíbara Puerto Rico','música jíbara'],
 ['salsa romantica',/\bsalsa\s+(?:de\s+)?(?:romantica|sensual|erotica)\b/,'salsa romántica','salsa romántica'],
 ['salsa dura',/\bsalsa\s+(?:de\s+)?(?:dura|brava|clasica|vieja|de calle)|\bpapo felix\b|\bsenor flauta\b/,'salsa dura','salsa dura'],
 ['salsa colombiana',/\bsalsa\s+(?:colombiana|calena)\b/,'salsa colombiana','salsa colombiana'],
 ['son montuno',/\bson(?:es)? montunos?\b/,'son montuno','son montuno'],
 ['son cubano',/\bson(?:es)? cuban[oa]s?\b/,'son cubano','son cubano'],
 ['musica cubana',/\bmusica cubana\b/,'música cubana','música cubana'],
 ['salsa',/\bsalsa\b/,'salsa','salsa'],
 ['merengue',/\bmerengues?\b/,'merengue','merengue'],
 ['bachata',/\bbachatas?\b/,'bachata','bachata'],
 ['bolero',/\bboleros?\b/,'bolero','bolero'],
 ['latin jazz',/\b(?:latin jazz|jazz latino|jazz afrocubano)\b/,'latin jazz','latin jazz'],
 ['jazz',/\bjazz\b/,'jazz','jazz'],
 ['rock',/\brock\b/,'rock','rock'],
 ['electronica',/\b(electronica|dance|house|techno|disco)\b/,'música electrónica','electrónica'],
 ['francesa',/\b(francesa|chanson)\b/,'música francesa','música francesa'],
 ['italiana',/\bitaliana\b/,'música italiana','música italiana'],
 ['japonesa',/\b(japonesa|j pop)\b/,'música japonesa','música japonesa'],
 ['mambo',/\bmambos?\b/,'mambo','mambo'],
 ['boogaloo',/\bboogaloo\b/,'boogaloo','boogaloo'],
 ['guaracha',/\bguarachas?\b/,'guaracha','guaracha'],
 ['chachacha',/\b(cha cha cha|chachacha)\b/,'chachachá','chachachá'],
 ['vallenato',/\bvallenatos?\b/,'vallenato','vallenato'],
 ['cumbia',/\bcumbias?\b/,'cumbia','cumbia'],
 ['reggaeton',/\breg(?:ga?e?to?n|uet[oó]n)\b/,'reggaetón','reggaetón'],
 ['reggae',/\breggae\b/,'reggae','reggae'],
 ['tango',/\btangos?\b/,'tango','tango'],
 ['soul',/\bsoul\b/,'soul','soul'],
 ['blues',/\bblues\b/,'blues','blues'],
 ['hip hop',/\b(?:hip hop|rap)\b/,'hip hop','hip hop'],
 ['pop latino',/\b(?:baladas?|pop latino)\b/,'balada latina','pop latino'],
 ['pop',/\bpop\b/,'pop','pop']
 ];
 const aliases={
  'descarga':['descarga','jam session','jam sessions'],
  'jibara':['jibara','jibaro','decima','seis mapeye','seis chorreao','seis andino','seis controversia','aguinaldo'],
  'salsa dura':['salsa dura','salsa clasica','salsa brava','descarga salsa','salsa descarga'],
  'salsa romantica':['salsa romantica','salsa sensual'],
  'salsa colombiana':['salsa colombiana'],
  'son cubano':['son cubano','son montuno','son tradicional cubano'],
  'musica cubana':['musica cubana','son cubano','son montuno','descarga cubana','mambo cubano'],
  electronica:['electronica','electronic','dance','house','techno','disco'],
  francesa:['francesa','chanson','french pop'],japonesa:['japonesa','j pop'],italiana:['italiana','italian pop'],
  'latin jazz':['latin jazz','jazz latino','jazz afrocubano'],
  reggaeton:['reggaeton','regueton'],chachacha:['chachacha','cha cha cha'],
  'hip hop':['hip hop','rap'],'pop latino':['pop latino','latin pop','balada latina'],
 };
 const strict=new Set(['descarga','jibara','salsa dura','salsa romantica','salsa colombiana','son cubano','son montuno','musica cubana','latin jazz','mambo','boogaloo','guaracha','chachacha']);
 const countryRules=[['colombia',/\b(colombia|colombian[oa]s?|calen[oa]s?)\b/],['puerto rico',/\b(puerto rico|puertorriquen[oa]s?|boricuas?)\b/],['cuba',/\b(cuba|cuban[oa]s?)\b/],['venezuela',/\b(venezuela|venezolan[oa]s?)\b/],['republica dominicana',/\b(republica dominicana|dominican[oa]s?)\b/]];
 function artistNames(catalog){return [...new Set(catalog.flatMap(x=>[x.author,x.actualAuthor].filter(Boolean)).map(normal))].filter(x=>x.length>3).sort((a,b)=>b.length-a.length)}
 function parse(raw,catalog=[],fallback=30){
  raw=String(raw||'').trim();let p=normal(raw);
  const countMatch=p.match(/\b(\d{1,3})\s*(?:canciones?|temas?|pistas?|videos?|audios?|tracks?)\b/)||p.match(/(?:lista|playlist)\s+de\s+(\d{1,3})\b/)||p.match(/^\s*(\d{1,3})(?:\s|$)/);
  const count=Math.min(100,Math.max(5,Number(countMatch?.[1]||fallback||30)));
  const decade=p.match(/(?:anos|decada(?: de)?|de los)\s+(\d{2,4})\b/)||p.match(/\b(\d{2}|19\d{2}|20\d{2})(?:s| s)\b/);let range=null;
  const between=p.match(/\b(?:entre|desde|de)\s+(19\d{2}|20\d{2})\s+(?:a|hasta|y)\s+(19\d{2}|20\d{2})\b/);
  if(between)range=[Math.min(+between[1],+between[2]),Math.max(+between[1],+between[2])];
  else if(decade){let y=+decade[1];if(y<100)y+=y>=30?1900:2000;range=[Math.floor(y/10)*10,Math.floor(y/10)*10+9]}
  const year=p.match(/\b(19\d{2}|20\d{2})\b/);if(!range&&year)range=[+year[1],+year[1]];
  // Remove negated styles before classifying the positive request.
  const excluded=[];let positive=p.replace(/\b(?:sin|excepto|no quiero|no)\s+(salsa romantica|romantica|salsa dura|boleros?|mambos?|guarachas?|covers?|karaoke|remixes?|en vivo|reggaeton|bachata|merengue)\b/g,(_,x)=>{excluded.push(x);return ' '});
  const matched=rules.filter(([,re])=>re.test(positive));
  let primary=matched[0];let genre=primary?.[0]||'';
  if(genre==='descarga'&&/\bsalsa\b/.test(positive))genre='salsa descarga';
  const similar=/\b(similar|similares|parecidas?|parecidos?|estilo de)\b/.test(positive);
  let artists=[];for(const name of artistNames(catalog)){if(phrase(positive,name)&&!artists.some(a=>phrase(a,name)))artists.push(name)}
  // Match common alias spellings without accepting a similarly-named singer.
  const alias=[['grupo niche','niche'],['chuito el de bayamon','chuito'],['arsenio rodriguez','arsenio'],['german rosario','german rosario'],['hector lavoe','lavoe'],['cachao','cachao lopez'],['septeto nacional ignacio pineiro','septeto nacional']];
  for(const [a,b] of alias)if(phrase(positive,b)&&!artists.some(x=>phrase(x,a)||phrase(a,x)))artists.push(a);
  const country=countryRules.find(([k,re])=>re.test(positive)&&!(genre==='son cubano'||genre==='son montuno'||genre==='jibara'||genre==='musica cubana'))?.[0]||'';
  let residual=positive;for(const [,re] of matched)residual=residual.replace(re,' ');for(const a of artists)residual=(' '+residual+' ').replace(' '+a+' ',' ').trim();
  for(const [,re] of countryRules)residual=residual.replace(re,' ');
  residual=residual.replace(/\b(?:clasicos?|clasicas?|dura|brava|romanticas?|romanticos?|sensual|antiguas?|antiguos?|viejas?|viejos?|en vivo|directo|live|instrumental(?:es)?|bailables?|bailar|naviden[oa]s?|navidad|aguinaldos?|seis|decimas?)\b/g,' ');
  let terms=words(residual).filter(w=>!['rock','salsa','musica','son','cubano','cubana','puerto','rico','jibaro','jibara','jibaros','jibaras','descarga','descargas','originales','original','oficiales'].includes(w));
  if(!genre&&!artists.length)terms=words(positive);
  const search=artists.length&&!similar?artists.join(' '):primary?.[2]||terms.join(' ')||raw;
  const instrumental=/\binstrumental(?:es)?\b/.test(positive);
  const seasonal=/\b(naviden[oa]s?|navidad|aguinaldos?)\b/.test(positive);
  const flavor=genre==='jibara'&&/\bseis\b/.test(positive)?'seis':'';
  return {raw,p,count,range,genre,search,artists,similar,terms,excluded,country,instrumental,seasonal,flavor,live:/\b(en vivo|directo|live)\b/.test(positive),covers:/\b(con covers|versiones de otros)\b/.test(positive)};
 }
 function qualifiesGenre(item,g){
  if(!g)return true;
  const t=normal(item.genre),n=normal(item.title+' '+(item.album||''));
  // 'salsa descarga' is a subtype; never permit romantic salsa, nor "descarga" from a random title.
  if(g==='salsa descarga')return phrase(t,'salsa')&&phrase(t,'descarga')&&!phrase(t,'romantica');
  if(g==='descarga')return /\bdescargas?\b|jam session/.test(t)&&!phrase(t,'romantica');
  if(g==='salsa dura')return /\bsalsa\b/.test(t)&&/\b(dura|clasica|brava)\b/.test(t)&&!/romantica|sensual/.test(t);
  if(g==='salsa romantica')return /\bsalsa\b/.test(t)&&/romantica|sensual/.test(t);
  if(g==='salsa colombiana')return /\bsalsa\b/.test(t)&&/colombiana/.test(t);
  if(g==='son cubano')return /\bson cubano\b|\bson montuno\b/.test(t)&&!/(?:^| )bolero(?:$| )|\bmambo\b|\bguaracha\b/.test(t);
  if(g==='jibara')return /\bjibar[oa]s?\b/.test(t)&&!/\bsalsa\b|\bplena\b|\bbomba\b/.test(t);
  return (aliases[g]||[g]).some(a=>phrase(t,a));
 }
 function matchesArtist(x,artists){return artists.some(a=>phrase(x.author,a)||phrase(x.actualAuthor,a)||(a==='cachao'&&/\bcachao\b/.test(normal(x.author)))||(a==='septeto nacional ignacio pineiro'&&/septeto nacional/.test(normal(x.author))))}
 function key(x){let a=normal(x.author).replace(/^the /,'').replace(/\b(and his orchestra|y su orquesta|y su conjunto|y su combo)\b/g,'').trim();
  if(/\bcachao\b/.test(a))a='cachao';if(/\bchuito (el )?de bayamon\b/.test(a))a='chuito el de bayamon';
  let t=normal(String(x.title||'').replace(/\s*\([^)]*\)|\s*\[[^\]]*\]/g,'').replace(/\s+-\s+(remastered|remasterizado|en vivo|live).*$/i,''));return a+'|'+t;
 }
 function accept(x,spec){
  if(!x||!x.title||!x.author)return false;
  const t=normal(x.title),g=normal(x.genre),data=normal(x.title+' '+x.author+' '+(x.album||'')+' '+x.genre);
  if(!spec.covers&&/\b(cover|karaoke|reaction|reaccion|remix|compilacion|mosaico|medley|tutorial|documentary|documental|behind the scenes|entrevista|tributo|full album|album completo)\b/.test(t))return false;
  if(spec.genre&&!qualifiesGenre(x,spec.genre))return false;
  if(spec.artists.length&&!spec.similar&&!matchesArtist(x,spec.artists))return false;
  if(spec.range&&(!x.year||+x.year<spec.range[0]||+x.year>spec.range[1]))return false;
  if(spec.country&&!phrase(g,spec.country)&&!(spec.country==='colombia'&&phrase(g,'colombiana'))&&!(spec.country==='cuba'&&phrase(g,'cubana'))&&!(spec.country==='venezuela'&&phrase(g,'venezolana')))return false;
  if(spec.instrumental&&!/\binstrumental(?:es)?\b/.test(data))return false;
  if(spec.seasonal&&!/\b(navidad|navidades|naviden[oa]s?|aguinaldos?|parranda|reyes|epifania)\b/.test(data))return false;
  if(spec.flavor&&!/\bseis\b/.test(data))return false;
  if(spec.live&&x.officialKind!=='live'&&!/\b(en vivo|live|directo)\b/.test(data))return false;
  if(spec.excluded.some(e=>phrase(data,e)||(e==='romantica'&&phrase(g,'romantica'))))return false;
  // Preserve unmatched prompt terms rather than silently broadening a genre request.
  if(spec.terms.length&&!spec.terms.every(w=>phrase(data,w)))return false;
  if(!spec.genre&&!spec.artists.length&&!spec.terms.length)return false;
  return true;
 }
 function priority(x){return x.source==='music'?0:x.officialStatus==='checked'?x.officialKind==='video'?40:35:x.officialStatus==='probable'?x.officialKind==='video'?30:25:x.officialKind==='audio'?15:20}
 function permitted(x,filters){if(!filters)return true;if(x.source==='music')return !!filters.samples;const kind=x.officialKind==='audio'?'audio':'video';return x.officialStatus==='checked'||x.officialStatus==='probable'?!!filters['official'+kind]:!!filters['other'+kind]}
 function rank(spec,catalog,filters){
  const map=new Map();
  for(const x of catalog){if(!accept(x,spec)||!permitted(x,filters))continue;const k=key(x),old=map.get(k);if(!old||priority(x)>priority(old))map.set(k,x)}
  const out=[];const groups=new Map();for(const x of [...map.values()].sort((a,b)=>priority(b)-priority(a)||a.author.localeCompare(b.author,'es'))){const p=priority(x);if(!groups.has(p))groups.set(p,new Map());const by=groups.get(p),a=normal(x.author);if(!by.has(a))by.set(a,[]);by.get(a).push(x)}
  for(const by of groups.values()){let more=true;while(more){more=false;for(const vals of by.values())if(vals.length){out.push(vals.shift());more=true}}}
  return out;
 }
 // Public metadata is only accepted if style is supported by independent genre/album evidence.
 function classify(item,spec){
  if(accept(item,spec))return item;
  const g=spec.genre;if(!g)return null;
  const t=normal(item.title),al=normal(item.album),a=normal(item.author),genre=normal(item.genre);
  let tag='';
  if(g==='salsa descarga'||g==='descarga'){
   if(/\bdescargas?\b|jam session/.test(t)&&/\bsalsa\b/.test(genre)&&!/romantica|remix/.test(t+' '+al))tag='salsa descarga';
   else if(/\bdescargas?\b|jam session/.test(al)&&/tico all stars|alegre all stars|cesta all stars|fania all stars/.test(a)&&!/bolero|romantica/.test(t))tag='salsa descarga';
   else if(g==='descarga'&&/cachao|julio gutierrez/.test(a)&&/jam sessions?|descarga cubana/.test(al))tag='descarga cubana latin jazz';
  }else if(g==='jibara'){
   if(/\bjibar[oa]s?\b|\bseis mapeye\b|aguinaldos/.test(al)&&/ramito|chuito el de bayamon|ecos de borinquen|german rosario|luis miranda|mapeye|maso rivera|odilio gonzal/.test(a)&&!/salsa|plena|mambo|bomba/.test(t+' '+genre))tag='musica jibara puerto rico';
  }else if(g==='son cubano'||g==='son montuno'){
   if(/\bson (cubano|montuno)\b/.test(t+' '+al)&&/septeto|sexteto|arsenio rodriguez|conjunto|trio matamoros|compay segundo|sonora matancera|eliades ochoa|roberto faz|sierra maestra/.test(a)&&!/bolero|mambo|guaracha|cha cha|rumba|danzon/.test(t))tag=g==='son montuno'&&/\bson montuno\b/.test(t+' '+al)?'son cubano son montuno':g==='son cubano'?'son cubano':'';
  }else if(strict.has(g)&&phrase(al,g)&&!phrase(t,'cover'))tag=g;
  if(!tag)return null;
  const x={...item,genre:tag};return accept(x,spec)?x:null;
 }
 function queries(spec){
  const g=spec.genre;const expansions={'salsa descarga':['salsa descarga','descarga salsa jam','Tico All Stars descargas','Alegre All Stars jam session','Fania All Stars descarga'],'descarga':['descarga cubana','Cachao descarga','Julio Gutierrez Cuban Jam Session','descarga salsa'],'jibara':['musica jibara Puerto Rico','Ramito aguinaldos','Chuito el de Bayamon música jíbara','Ecos de Borinquen','Germán Rosario jíbara','Luis Miranda pico de oro','Mapeyé seis'],'son cubano':['son cubano','Sexteto Habanero son cubano','Septeto Nacional Ignacio Piñeiro son','Conjunto Gloria Matancera son cubano','Arsenio Rodriguez son montuno','Septeto Santiaguero son cubano'],'son montuno':['son montuno','Arsenio Rodriguez son montuno','Conjunto Chappottin son montuno']};
  return [...new Set(spec.artists.length&&!spec.similar?spec.artists.map(a=>[a,g,...spec.terms].filter(Boolean).join(' ')):[spec.search,[g,spec.country,...spec.terms].filter(Boolean).join(' '),...(expansions[g]||[g])].filter(Boolean))].slice(0,8);
 }
 window.VNPrompt={normal,phrase,parse,rank,overlap,qualifiesGenre,matchesArtist,key,accept,permitted,classify,queries,priority};
})();
