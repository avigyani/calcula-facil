function v(id){return document.getElementById(id).value;}
function money(s){if(typeof s!=='string')return +s||0;s=s.trim().replace(/R\$/g,'').replace(/\s/g,'');if(!s)return 0;
if(s.indexOf(',')>-1)s=s.replace(/\./g,'').replace(',','.');var n=parseFloat(s);return isNaN(n)?0:n;}
function fmt(n){return n.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});}
function brl(n){return 'R$ '+fmt(n);}
function rows(list){return '<table class="res">'+list.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>';}).join('')+'</table>';}
function out(html){document.getElementById('resultado').innerHTML=html;}
/* INSS 2026 - Portaria Interministerial MPS/MF 13/2026 */
function inss(sal){var faixas=[[1621.00,0.075],[2902.84,0.09],[4354.27,0.12],[8475.55,0.14]],total=0,ant=0;
for(var i=0;i<faixas.length;i++){if(sal>ant){total+=(Math.min(sal,faixas[i][0])-ant)*faixas[i][1];ant=faixas[i][0];}else break;}
return Math.round(total*100+1e-6)/100;}
/* IRRF 2026 - tabela progressiva + reducao Lei 15.270/2025 */
function irrfTabela(base){var f=[[2428.80,0,0],[2826.65,0.075,182.16],[3751.05,0.15,394.16],[4664.68,0.225,675.49],[Infinity,0.275,908.73]];
for(var i=0;i<f.length;i++){if(base<=f[i][0])return Math.max(0,base*f[i][1]-f[i][2]);}return 0;}
function irrf(rendimento,inssVal,dep){var legal=rendimento-inssVal-(dep||0)*189.59;
var simpl=rendimento-607.20;var imposto=Math.min(irrfTabela(Math.max(0,legal)),irrfTabela(Math.max(0,simpl)));
var reducao=0;if(rendimento<=5000)reducao=Math.min(imposto,312.89);
else if(rendimento<=7350)reducao=Math.min(imposto,Math.max(0,978.62-0.133145*rendimento));
return Math.round(Math.max(0,imposto-reducao)*100)/100;}
function compartilhar(){var d={title:document.title,url:location.href};
if(navigator.share){navigator.share(d).catch(function(){});}
else if(navigator.clipboard){navigator.clipboard.writeText(location.href);alert('Link copiado!');}}