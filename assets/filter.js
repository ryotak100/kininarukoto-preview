"use strict";
const one=id=>document.getElementById(id), q=one('q'), cat=one('cat'), reset=one('reset'), list=Array.from(document.querySelectorAll('.cards li'));
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,m=>String.fromCharCode(m.charCodeAt(0)-96));
const data=list.map(l=>[l,norm(l.dataset.search+" "+l.textContent),l.dataset.topics.split(" ")]);
function filter(){
 const words=norm(q.value).trim().split(/\s+/).filter(Boolean);let n=0;
 for(const [l,text,topics] of data){
   l.hidden=!!((cat.value&&!topics.includes(cat.value))||words.some(w=>!text.includes(w)));
   if(!l.hidden)n++;
 }
 one("results").textContent=n?n+"本を表示":"見つかりませんでした";
 reset.hidden=!words.length&&!cat.value;
}
function clear(){cat.value=q.value="";filter()}
function reveal(){const l=one(location.hash.slice(1));if(l&&l.hidden&&l.matches('.cards li')){clear();l.scrollIntoView()}}
one('tools').hidden=false;
q.addEventListener("input",filter);cat.addEventListener("change",filter);reset.addEventListener('click',()=>{clear();q.focus()});
window.addEventListener("pageshow",()=>{filter();reveal()});window.addEventListener("hashchange",reveal);filter();reveal();
