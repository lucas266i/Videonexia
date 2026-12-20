const assert=require('node:assert/strict');global.window=global;
require('../official.js');require('../catalog-v12.js');require('../prompt.js');
const full={officialvideo:true,officialaudio:true,othervideo:true,otheraudio:true,samples:false};
const all=[...VNOfficialCatalog,...VNExpandedTracks];
const get=(q,f=full)=>{const spec=VNPrompt.parse(q,all),tracks=VNPrompt.rank(spec,all,f).slice(0,spec.count);assert(tracks.every(t=>VNPrompt.accept(t,spec)&&VNPrompt.permitted(t,f)));return {spec,tracks}};
for(const [q,count,g] of [['30 canciones de salsa de descarga',30,'salsa descarga'],['50 jibaros',50,'jibara'],['Son cubano 40 canciones',40,'son cubano']]){
 const {spec,tracks}=get(q);assert.equal(spec.genre,g);assert.equal(tracks.length,count);assert.equal(new Set(tracks.map(t=>t.id)).size,count);assert.equal(new Set(tracks.map(VNPrompt.key)).size,count);
}
for(const q of ['100 salsa de descarga','100 jibaros','100 son cubano'])assert.equal(get(q,{...full,samples:true}).tracks.length,100);
assert.equal(VNPrompt.parse('1 salsa',all).count,5);assert.equal(VNPrompt.parse('200 salsa',all).count,100);
assert.equal(get('Cali Pachanguero').tracks[0].author,'Grupo Niche');
assert(get('5 canciones de Grupo Niche').tracks.every(t=>VNPrompt.matchesArtist(t,['grupo niche'])));
assert.equal(get('5 canciones de género inventado zzz').tracks.length,0);
assert(get('10 salsa dura sin romántica').tracks.every(t=>!/romantica/.test(VNPrompt.normal(t.genre))));
assert(!get('40 son cubano').tracks.some(t=>t.title==='Dos Gardenias'||t.title==='Que Bueno Baila Usted'));
for(const k of ['officialvideo','officialaudio','othervideo','otheraudio']){const f={officialvideo:false,officialaudio:false,othervideo:false,otheraudio:false,samples:false,[k]:true};get('100 jibaros',f)}
console.log('Todas las pruebas del motor de listas han pasado.');
