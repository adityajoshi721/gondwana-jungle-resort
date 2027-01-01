import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
const site='https://gondwanajungleresorts.com', email='frontoffice@gondwanajungleresorts.com';
const pages=['index.html','tadoba-stay.html','tadoba-safari-guide.html'];
const html=Object.fromEntries([...pages,'privacy.html'].map(p=>[p,readFileSync('dist/'+p,'utf8')]));
const sitemap=readFileSync('dist/sitemap.xml','utf8');
const fileFor=path=>'dist'+(path==='/'?'/index.html':path);
const titles=new Set();
for(const page of pages) {
 const text=html[page], url=site+(page==='index.html'?'/':'/'+page);
 const title=text.match(/<title>([^<]+)/)[1], description=text.match(/name="description" content="([^"]+)"/)[1];
 assert.ok(title.length<=65,`${page} title is ${title.length} characters`);
 assert.ok(description.length>=70&&description.length<=180,`${page} description is ${description.length} characters`);
 assert.ok(!titles.has(title),'Duplicate title');titles.add(title);
 assert.equal(text.match(/<h1[\s>]/g).length,1,page+' needs exactly one h1');
 assert.ok(text.includes(`rel="canonical" href="${url}"`),page+' canonical');
 assert.ok(sitemap.includes(`<loc>${url}</loc>`),page+' missing from sitemap');
 const graph=JSON.parse(text.match(/application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
 assert.equal(graph.find(x=>x['@type']==='Hotel').email,email);
 assert.ok(!JSON.stringify(graph).includes('aggregateRating'),'Self-serving ratings are not allowed');
 for(const [tag] of text.matchAll(/<img[^>]*>/g)) assert.ok(/ alt="/.test(tag),`${page}: image without alt: ${tag}`);
 for(const [,path,hash] of text.matchAll(/(?:href|src|poster)="(\/[^"#?]*)?(#[^"]+)?"/g)) {
  const target=path?fileFor(path):'dist/'+page;
  assert.ok(existsSync(target),`${page}: broken link ${path}`);
  if(hash) assert.ok(readFileSync(target,'utf8').includes(`id="${hash.slice(1)}"`),`${page}: missing anchor ${path||''}${hash}`);
 }
}
for(const [page,text] of Object.entries(html)) {
 assert.ok(text.includes('mailto:'+email),page+' contact email');
 assert.ok(!text.includes('gondwana357@gmail.com'),page+' still shows the old email');
}
for(const [,loc] of sitemap.matchAll(/<image:loc>([^<]+)/g)) assert.ok(existsSync('dist'+loc.replace(site,'')),loc);
console.log('PASS: titles, descriptions, headings, canonicals, sitemap, structured data, alt text, links and contact email.');
