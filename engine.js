(function(root,factory){const e=factory();if(typeof module==='object'&&module.exports)module.exports=e;else root.Engine=e;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const cats=[['add','Addition'],['sub','Subtraction'],['mul','Multiplication'],['div','Division'],['decimal','Decimals'],['fraction','Fractions'],['percent','Percentages'],['ratio','Ratio & proportion'],['square','Squares'],['cube','Cubes'],['sqrt','Square roots'],['cbrt','Cube roots'],['power','Powers'],['surd','Surds'],['log','Logarithms'],['trig','Trigonometry'],['sci','Scientific notation'],['approx','Approximation'],['unit','Unit conversion'],['linear','Linear equations'],['quadratic','Quadratic equations'],['simultaneous','Simultaneous equations'],['mixed','Mixed expressions'],['formula','PCM formula drills']];
function rng(seed){let x=seed>>>0;return()=>{x+=0x6D2B79F5;let t=x;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function make(seed,index,category='all',difficulty='jee'){const r=rng((seed+Math.imul(index+1,2654435761))>>>0), n=(a,b)=>a+Math.floor(r()*(b-a+1)), pick=a=>a[n(0,a.length-1)],d=difficulty==='easy'?0:difficulty==='hard'?2:1;let id=category==='all'?pick(cats)[0]:category;if(!cats.some(c=>c[0]===id))id='mul';let a,b,c,k,p,q,v,expr,ans,tip='',note='Enter a number or fraction.',tol=1e-8;const set=(e,x,t)=>{expr=e;ans=x;tip=t;};
switch(id){
case 'add': a=n(100,10**(3+d)-1);b=n(100,10**(3+d)-1);set(`${a} + ${b}`,a+b,'Round one addend, then compensate.');break;
case 'sub':a=n(500,10**(3+d)-1);b=n(100,a);set(`${a} − ${b}`,a-b,'Subtract a rounded number, then add back the difference.');break;
case 'mul':a=n(12,d===0?49:d===1?109:199);b=n(12,d===0?49:d===1?109:199);set(`${a} × ${b}`,a*b,'Use distributivity; numbers near 100 are especially quick.');break;
case 'div':b=n(7,20+d*20);a=n(12,40+d*30);set(`${a*b} ÷ ${b}`,a,'Factor the divisor or reverse multiplication.');break;
case 'decimal':a=n(12,95);b=n(11,99);p=n(1,2+d);q=n(1,2);set(`${a/10**p} × ${b/10**q}`,a*b/10**(p+q),'Multiply integers, then restore decimal places.');break;
case 'fraction':a=n(1,12);b=pick([6,8,12,15,18]);c=n(1,12);k=pick([4,6,9,12,18]);set(`${a}/${b} + ${c}/${k}`,a/b+c/k,'Use the LCM of denominators.');break;
case 'percent':a=pick([12.5,17.5,25,37.5,62.5,7.5,15,35]);b=n(4,80)*20;set(`${a}% of ${b}`,a*b/100,'Use familiar fractions: 12.5% = 1/8.');break;
case 'ratio':a=n(2,12);b=n(2,15);k=n(3,25);set(`${a} : ${b} = ${a*k} : x`,b*k,'Find the scale factor first.');break;
case 'square':a=n(12,d===0?45:d===1?115:199);set(`${a}²`,a*a,'Use (a+b)² with a nearby round number.');break;
case 'cube':a=n(3,12+d*9);set(`${a}³`,a**3,'Use a² × a or expand (a+b)³.');break;
case 'sqrt':a=n(12,40+d*45);set(`√${a*a}`,a,'Use nearby perfect squares and the last digit.');break;
case 'cbrt':a=n(3,15+d*10);set(`∛${a**3}`,a,'Use cube ranges and last digits.');break;
case 'power':a=n(2,5);b=n(2,4+d);c=n(1,3);set(`${a}^${b} × ${a}^${c}`,a**(b+c),'Add exponents for the same base.');break;
case 'surd':k=pick([2,3,5,7]);a=n(2,9);b=n(2,9);set(`(√${a*a*k} + √${b*b*k}) ÷ √${k}`,a+b,'Extract perfect-square factors.');break;
case 'log':a=pick([2,3,5,10]);b=n(-3,4+d);set(`log₍${a}₎(${b<0?'1/'+a**(-b):a**b})`,b,'Rewrite the argument as a power of the base.');break;
case 'trig':{let t=pick([['sin 30°',.5],['cos 60°',.5],['tan 45°',1],['sin 45°',Math.SQRT1_2],['cos 30°',Math.sqrt(3)/2],['tan 60°',Math.sqrt(3)],['sin 75°',(Math.sqrt(6)+Math.sqrt(2))/4],['cos 120°',-.5]]);if(d===0)t=pick([['sin 30°',.5],['cos 60°',.5],['tan 45°',1]]);set(t[0],t[1],'Recall special angles or use angle addition.');tol=.0006;note='Round to 3 decimal places if needed.';break;}
case 'sci':a=n(2,9)*n(2,8);b=n(2,9);p=n(-8,8);q=n(-8,8);set(`(${a/10} × 10^${p}) ÷ (${b/10} × 10^${q})`,a/b*10**(p-q),'Divide coefficients and subtract powers of 10.');note='Scientific notation (e.g. 3.2e5) accepted; 3 significant figures or better.';tol=.005;break;
case 'approx':a=pick([.01,.02,.03,.04,.06,.08,-.02,-.04]);set(`√(${1+a}) ≈ ?`,Math.sqrt(1+a),'For small x, √(1+x) ≈ 1+x/2.');note='Round to 2 decimal places.';tol=.0051;break;
case 'unit':a=n(3,25)*18;set(`${a} km/h = ? m/s`,a/3.6,'Multiply by 5/18.');break;
case 'linear':a=n(2,15);b=n(2,30);k=n(-8,18);set(`${a}x + ${b} = ${a*k+b}; find x`,k,'Isolate x, then divide.');break;
case 'quadratic':a=n(-9,9);b=n(-9,9);if(a===b)b++;set(`x² ${-(a+b)>=0?'+':'−'} ${Math.abs(a+b)}x ${a*b>=0?'+':'−'} ${Math.abs(a*b)} = 0; larger root?`,Math.max(a,b),'Factor using the sum and product of roots.');break;
case 'simultaneous':a=n(2,8);b=n(2,8);p=n(-5,9);q=n(-5,9);set(`${a}x + ${b}y = ${a*p+b*q}; x − y = ${p-q}; find x`,p,'Substitute y = x − (x−y) into the first equation.');break;
case 'mixed':a=n(2,9);b=n(2,9);c=n(3,12);k=n(2,8);set(`(${a*b} × ${c} + ${b*k}) ÷ ${b}`,a*c+k,'Factor out the common divisor first.');break;
case 'formula':{let t=n(0,4);a=n(2,9);b=n(2,9);c=n(2,9);if(t===0)set(`Physics: F = ma = ${a}.5 × ${b}`, (a+.5)*b,'Multiply the coefficients.');else if(t===1)set(`Chemistry: n = m/M = ${a*b} ÷ ${b}`,a,'Cancel common factors.');else if(t===2)set(`Physics: E = ½mv² = ½ × ${2*a} × ${b}²`,a*b*b,'Cancel the factor of 2 first.');else if(t===3)set(`Chemistry: π = iCRT = ${a} × 0.0${b} × 0.082 × 300`,a*b/100*.082*300,'0.082 × 300 = 24.6; multiply the rest.');else set(`Maths: determinant [${a}, ${b}; ${c}, ${a+1}]`,a*(a+1)-b*c,'For a 2×2 determinant, use ad − bc.');break;}
}
return {id,category:cats.find(c=>c[0]===id)[1],expr,ans,tip,note,tol};}
function parse(s){s=String(s).trim().replace(/−/g,'-');const num='[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:e[+-]?\\d+)?';if(new RegExp('^'+num+'$','i').test(s))return Number(s);const m=s.match(new RegExp('^('+num+')\\s*/\\s*('+num+')$','i'));return m?Number(m[1])/Number(m[2]):NaN;}
function correct(q,s){const v=parse(s);if(!Number.isFinite(v))return false;const diff=Math.abs(v-q.ans);return q.id==='sci'?diff<=Math.abs(q.ans)*q.tol:q.id==='approx'||q.id==='trig'?diff<=q.tol:diff<=Math.max(1e-12,Math.abs(q.ans)*q.tol);}
function format(x){return Number(x.toPrecision(10)).toString();}
return{cats,make,parse,correct,format};});
