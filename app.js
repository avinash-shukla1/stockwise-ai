(() => {
'use strict';

const VERSION = 'vyapardrishti-demo-v1';
const LEGACY_VERSION = 'stockwise-ai-demo-v1';
const CATEGORIES = ['Dairy','Snacks','Staples','Beverages','Personal Care','Household','Other'];
const NAV = {overview:'Overview',inventory:'Inventory',sales:'Sales',purchases:'Purchases',insights:'Stock Watch',planner:'Purchase Planner',reports:'Reports',settings:'Settings & Data'};
const ICONS = {
 'layout-dashboard':'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
 package:'<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="M3 7v10l9 5 9-5V7M12 12v10"/>',
 'shopping-bag':'<path d="M4 8h16l-1 13H5L4 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
 truck:'<path d="M3 5h12v12H3zM15 9h4l3 4v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
 sparkles:'<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16ZM4 3l.5 1.5L6 5l-1.5.5L4 7l-.5-1.5L2 5l1.5-.5L4 3Z"/>',
 chart:'<path d="M3 3v18h18"/><path d="m7 15 4-4 3 2 5-7"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1l2-1.6-2-3.4-2.4 1a8 8 0 0 0-1.7-1L14.5 3h-4l-.3 3a8 8 0 0 0-1.7 1l-2.4-1-2 3.4 2 1.6A8 8 0 0 0 6 12a8 8 0 0 0 .1 1l-2 1.6 2 3.4 2.4-1a8 8 0 0 0 1.7 1l.3 3h4l.3-3a8 8 0 0 0 1.7-1l2.4 1 2-3.4-2-1.6A8 8 0 0 0 19 12Z"/>',
 lightbulb:'<path d="M9 18h6M10 22h4M9 14c-2-1.2-3-3-3-5a6 6 0 1 1 12 0c0 2-1 3.8-3 5l-1 3h-4l-1-3Z"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 arrow:'<path d="M5 12h14m-7-7 7 7-7 7"/>',
 'arrow-up-right':'<path d="M7 17 17 7M8 7h9v9"/>',
 'arrow-down-left':'<path d="M17 7 7 17M16 17H7V8"/>',
 'trending-up':'<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>',
 'trending-down':'<path d="m3 7 6 6 4-4 8 8M15 17h6v-6"/>',
 wallet:'<path d="M20 7V5a2 2 0 0 0-2-2H5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h15V7H5a3 3 0 0 1-3-3"/><path d="M16 14h5v-4h-5a2 2 0 0 0 0 4Z"/>',
 'alert-triangle':'<path d="m12 3 10 18H2L12 3Z"/><path d="M12 9v5M12 18h.01"/>',
 'alert-circle':'<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
 'calendar-clock':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/><circle cx="12" cy="15.5" r="2.7"/><path d="M12 14v1.5l1 1"/>',
 'package-minus':'<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="M3 7v10l9 5 9-5V7M12 12v10M9 7h6"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>',
 download:'<path d="M12 3v13m-5-5 5 5 5-5M4 18v3h16v-3"/>',
 reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
 chevron:'<path d="m9 18 6-6-6-6"/>',
 'shield-check':'<path d="M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
 'circle-dollar':'<circle cx="12" cy="12" r="9"/><path d="M15 8.5c-.8-.9-2-1.5-3.2-1.5-1.8 0-3.3.8-3.3 2.5 0 3 7 1.7 7 5 0 1.6-1.6 2.5-3.5 2.5-1.5 0-2.7-.6-3.5-1.7M12 5v14"/>',
 'bar-chart':'<path d="M4 20V9h4v11M10 20V4h4v16M16 20v-7h4v7M2 20h20"/>',
 'file-text':'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
 filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
 edit:'<path d="m4 20 5-.8L20 8a2 2 0 0 0-4-4L5 15 4 20ZM14 6l4 4"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',
 database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v7c0 4 18 4 18 0V5M3 12v7c0 4 18 4 18 0v-7"/>',
 zap:'<path d="m13 2-9 12h7l-1 8 10-12h-7l0-8Z"/>',
 'hand-coins':'<path d="M2 15h5l3 3h6l6-5a2 2 0 0 0-3-2l-3 2h-5"/><path d="M2 12h5l5 3h4M3 8a5 5 0 1 1 10 0"/>',
 'book-open':'<path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1ZM12 6v14"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
 'x':'<path d="M18 6 6 18M6 6l12 12"/>'
};
function icon(name, cls='') { return `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]||ICONS.info}</svg>`; }
function escapeHtml(s) {return String(s == null ? '' : s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function currency(n) {return '₹'+Math.round(Number(n)||0).toLocaleString('en-IN');}
function num(n) {return Math.round(Number(n)||0).toLocaleString('en-IN');}
function dt(days=0){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+days);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
function niceDate(x){if(!x)return 'Not set';const d=new Date(x+'T12:00:00');return d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});}
function daysUntil(x){if(!x)return Infinity;const a=new Date(x+'T12:00:00');const b=new Date();b.setHours(12,0,0,0);return Math.round((a-b)/86400000);}
function relativeDate(x){if(!x)return 'No expiry';const d=daysUntil(x);if(d===0)return 'Today';if(d===-1)return 'Yesterday';if(d<0)return `${Math.abs(d)} days ago`;if(d===1)return 'Tomorrow';return `${d} days left`;}
function id(){return 'id-'+Date.now()+'-'+Math.random().toString(36).slice(2,7);}
function seed() {
  const rows=[
    ['Amul Fresh Milk 500ml','MILK-501','Dairy',24,30,24,98,410,3,2,10],
    ['Parle-G Family Pack','BISC-102','Snacks',40,50,72,18,74,75,4,8],
    ['Aashirvaad Atta 5kg','ATTA-305','Staples',230,275,14,21,89,160,3,7],
    ['Sunfeast Marie Light','BISC-204','Snacks',30,40,40,12,36,5,4,8],
    ['Dove Shampoo 180ml','SHMP-451','Personal Care',128,165,39,0,0,290,7,5],
    ['Fortune Sunflower Oil 1L','OIL-210','Staples',135,165,29,27,118,160,3,7],
    ['Tata Salt 1kg','SALT-115','Staples',22,28,18,42,145,300,3,8],
    ['Britannia Bread 400g','BRD-101','Dairy',32,40,22,49,201,2,1,8],
    ['Surf Excel Easy Wash 500g','SOAP-662','Household',95,122,55,8,45,250,5,8],
    ['Maggi Masala Noodles 70g','NOOD-199','Snacks',12,15,140,110,440,110,2,30],
    ['Colgate Toothpaste 100g','TPST-215','Personal Care',49,65,24,10,42,330,5,6],
    ['Real Orange Juice 1L','JUIC-305','Beverages',95,120,28,4,16,6,5,6]
  ];
  const products=rows.map((p,i)=>({id:'p'+(i+1),name:p[0],sku:p[1],category:p[2],cost:p[3],price:p[4],stock:p[5],sold7:p[6],sold30:p[7],expiry:dt(p[8]),lead:p[9],safety:p[10]}));
  const tx=[];
  for(let d=29;d>=0;d--){
    const picks=[(d*3+1)%products.length,(d*5+3)%products.length,(d*7+9)%products.length];
    picks.forEach((k,j)=>{
      const p=products[k],qty=1+((d+j*3)%8);
      tx.push({id:'TX-'+String(tx.length+1001),productId:p.id,name:p.name,qty,price:p.price,total:p.price*qty,date:dt(-d),time:(9+j*3)+':'+String(10+j*15).padStart(2,'0')});
    });
  }
  const purchases=[
    {id:'PO-2005',productId:'p10',name:products[9].name,qty:100,cost:12,total:1200,date:dt(-1)},
    {id:'PO-2004',productId:'p1',name:products[0].name,qty:50,cost:24,total:1200,date:dt(-2)},
    {id:'PO-2003',productId:'p7',name:products[6].name,qty:70,cost:22,total:1540,date:dt(-3)},
    {id:'PO-2002',productId:'p2',name:products[1].name,qty:55,cost:40,total:2200,date:dt(-5)},
    {id:'PO-2001',productId:'p3',name:products[2].name,qty:20,cost:230,total:4600,date:dt(-7)}
  ];
  return {products,transactions:tx,purchases,created:dt(),shop:'Sharma Kirana Store'};
}
function load(){try{const s=JSON.parse(localStorage.getItem(VERSION) || localStorage.getItem('kirananazar-demo-v1') || localStorage.getItem(LEGACY_VERSION));if(s&&Array.isArray(s.products)&&Array.isArray(s.transactions)&&Array.isArray(s.purchases))return s;}catch(e){}return seed();}
let state=load();
let ui={page:'overview',filter:'all',search:'',chartRange:'7',modal:null,planDays:7,extraSafety:0};
let toastTimer;
function persist(){try{localStorage.setItem(VERSION,JSON.stringify(state));}catch(e){toast('Unable to save changes: storage is full',true);}}
function stats(p){
 const rate=Math.max(0,(Number(p.sold7)||0)/7*.65+(Number(p.sold30)||0)/30*.35);
 const reorderPoint=Math.ceil(rate*(Number(p.lead)||0)+(Number(p.safety)||0));
 const low=p.stock<=reorderPoint;
 const days=daysUntil(p.expiry);
 const projectedSale=Number.isFinite(days)?Math.max(0,Math.floor(rate*Math.max(0,days))):Infinity;
 const expireUnits=days<=45?Math.max(0,p.stock-projectedSale):0;
 const dead=Number(p.sold30)<=2 && p.stock>0;
 const cover=rate>0?p.stock/rate:Infinity;
 const margin=p.price>0?(p.price-p.cost)/p.price*100:0;
 return {rate,reorderPoint,low,days,projectedSale,expireUnits,expireValue:expireUnits*p.cost,dead,cover,margin,orderQty:Math.max(0,Math.ceil(rate*((Number(p.lead)||0)+7)+(Number(p.safety)||0)-p.stock))};
}
function insights(){
 const result=[];
 state.products.forEach(p=>{
   const s=stats(p);
   if(s.expireUnits>0){result.push({type:'expiry',severity:s.days<=7?'Critical':'Attention',priority:s.days<=7?0:2,icon:'calendar-clock',tone:'red',product:p,heading:s.days<0?`${p.name} is expired`:`${p.name} may expire before selling`,description:`${num(s.expireUnits)} of ${num(p.stock)} units may remain unsold before ${niceDate(p.expiry)}.`,reason:`Projected sales: ${num(s.projectedSale)} units · Demand: ${s.rate.toFixed(1)}/day · ${relativeDate(p.expiry)}`,impact:s.expireValue,action:'Consider a safe discount and reduce the next order. Review batch dates before selling.'});}
   if(s.low && s.rate>0){result.push({type:'reorder',severity:p.stock<s.rate*(p.lead||1)?'Critical':'Attention',priority:p.stock<s.rate*(p.lead||1)?1:3,icon:'package-minus',tone:'orange',product:p,heading:`Restock ${p.name} soon`,description:`Only ${num(p.stock)} units in stock, below the ${num(s.reorderPoint)}-unit reorder point.`,reason:`Estimated demand: ${s.rate.toFixed(1)}/day · Supplier lead time: ${p.lead} days · Suggested order: ${num(s.orderQty)} units`,impact:s.orderQty,action:'Check supplier availability and place a purchase order for the suggested quantity.'});}
   if(s.dead){result.push({type:'dead',severity:'Review',priority:4,icon:'trending-down',tone:'blue',product:p,heading:`Capital tied up in ${p.name}`,description:`No meaningful recorded sales in the last 30 days; ${num(p.stock)} units are still unsold.`,reason:`30-day units sold: ${num(p.sold30)} · Stock investment: ${currency(p.stock*p.cost)}`,impact:p.stock*p.cost,action:'Pause replenishment, review pricing and consider a clearance promotion.'});}
 });
 return result.sort((a,b)=>a.priority-b.priority||b.impact-a.impact);
}
function totalStockValue(){return state.products.reduce((t,p)=>t+p.stock*p.cost,0);}
function riskValue(){return state.products.reduce((t,p)=>{const s=stats(p);return t+(s.dead?p.stock*p.cost:s.expireValue);},0);}
function salesInDays(d){const cut=dt(-(d-1));return state.transactions.filter(x=>x.date>=cut);}
function revenueInDays(d){return salesInDays(d).reduce((t,x)=>t+x.total,0);}
function totalCostInDays(d){return salesInDays(d).reduce((t,x)=>t+(state.products.find(p=>p.id===x.productId)?.cost||0)*x.qty,0);}
function dataForChart(days){let points=[];for(let i=days-1;i>=0;i--){const date=dt(-i);const total=state.transactions.filter(x=>x.date===date).reduce((t,x)=>t+x.total,0);points.push({date,total});}if(days===30){const bucket=[];for(let k=0;k<6;k++){const part=points.slice(k*5,(k+1)*5);bucket.push({label:`${part[0].date.slice(8)} ${new Date(part[0].date+'T12:00:00').toLocaleDateString('en-IN',{month:'short'})}`,total:part.reduce((a,x)=>a+x.total,0)});}return bucket;}return points.map(p=>({label:new Date(p.date+'T12:00:00').toLocaleDateString('en-IN',{weekday:'short'}),total:p.total}));}
function chartSvg(data){
 const w=690,h=205,l=48,r=15,t=15,b=30;const max=Math.max(...data.map(p=>p.total),100);const upper=Math.ceil(max/1000)*1000||1000;const plotW=w-l-r,plotH=h-t-b;const xy=data.map((p,i)=>({x:l+(data.length===1?plotW/2:plotW*i/(data.length-1)),y:t+plotH-p.total/upper*plotH,v:p.total}));
 const line=xy.map((p,i)=>(i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)).join(' ');const area=line+` L${xy.at(-1).x} ${t+plotH} L${xy[0].x} ${t+plotH} Z`;
 let grid='';for(let i=0;i<=4;i++){const y=t+plotH*i/4;grid+=`<line x1="${l}" x2="${w-r}" y1="${y}" y2="${y}" class="chart-grid-line"/><text x="${l-12}" y="${y+4}" text-anchor="end" class="chart-grid-label">${Math.round((upper*(4-i)/4)/1000)}k</text>`;}
 return `<svg class="sales-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Sales revenue chart"><defs><linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#39c7a6" stop-opacity=".22"/><stop offset="100%" stop-color="#39c7a6" stop-opacity="0"/></linearGradient></defs>${grid}<path d="${area}" fill="url(#salesFill)"/><path d="${line}" stroke="#13b78e" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${xy.map(p=>`<circle cx="${p.x}" cy="${p.y}" r="3.5" fill="#fff" stroke="#13b78e" stroke-width="2"/>`).join('')}${xy.map((p,i)=>`<text x="${p.x}" y="${h-7}" text-anchor="middle" class="chart-x-label">${escapeHtml(data[i].label)}</text>`).join('')}</svg>`;
}
function metric(title,value,foot,ico,tone,footClass=''){return `<div class="metric-card"><div class="metric-top"><span class="metric-label">${title}</span><span class="metric-icon ${tone}">${icon(ico)}</span></div><strong class="metric-value">${value}</strong><div class="metric-foot ${footClass}">${foot}</div></div>`;}
function pageHeading(eyebrow,title,description,actions=''){return `<div class="page-heading"><div><div class="eyebrow">${icon('sparkles')}${eyebrow}</div><h1 class="page-title">${title}</h1><p class="page-desc">${description}</p></div>${actions?`<div class="heading-actions">${actions}</div>`:''}</div>`;}
function pill(cls,label){return `<span class="pill ${cls}"><span class="dot"></span>${label}</span>`;}
function prodStatus(p){const s=stats(p);if(s.days<0)return pill('red','Expired');if(s.expireUnits>0 && s.days<=7)return pill('red','Expiry risk');if(s.low)return pill('orange','Low stock');if(s.dead)return pill('blue','Dead stock');if(s.expireUnits>0)return pill('orange','Expiry risk');return pill('green','Healthy');}
function avatar(p){const cname=p.category.toLowerCase().replaceAll(' ','-');return `<div class="product-avatar ${cname}">${escapeHtml(p.name.split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase())}</div>`;}
function tableProducts(list,limit){const rows=(limit?list.slice(0,limit):list);if(!rows.length)return `<div class="empty-state">${icon('package')}<strong>No products found</strong><p>Try a different filter or add your first product.</p></div>`;return `<div class="table-wrap"><table class="data-table"><thead><tr><th>PRODUCT</th><th>STOCK</th><th>EXPIRY</th><th>MARGIN</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>${rows.map(p=>{let s=stats(p),width=Math.min(100,Math.round(p.stock/Math.max(1,s.reorderPoint*2)*100));return `<tr><td><div class="product-cell">${avatar(p)}<div><strong>${escapeHtml(p.name)}</strong><span class="sub">${escapeHtml(p.sku)} · ${escapeHtml(p.category)}</span></div></div></td><td><strong>${num(p.stock)} units</strong><div class="stock-bar ${s.low?'danger':s.cover>70?'warn':''}"><span style="width:${width}%"></span></div></td><td>${niceDate(p.expiry)}<span class="sub" style="display:block;color:${s.days<=7?'#cf7272':'#a3adba'};font-size:10px;margin-top:5px">${relativeDate(p.expiry)}</span></td><td><strong>${s.margin.toFixed(1)}%</strong></td><td>${prodStatus(p)}</td><td><button class="table-action" data-edit="${escapeHtml(p.id)}">Edit ${icon('chevron')}</button></td></tr>`;}).join('')}</tbody></table></div>`;}
function renderOverview(){
 const low=state.products.filter(p=>stats(p).low).length,expiry=state.products.filter(p=>stats(p).expireUnits>0).length,signals=insights(),sample=state.products.slice(0,6),range=Number(ui.chartRange),chart=dataForChart(range);
 const actions=`<button class="btn btn-secondary" data-modal="add-product">${icon('plus')} Add product</button><button class="btn btn-primary" data-modal="sale">${icon('shopping-bag')} Record sale</button>`;
 return `${pageHeading('SHOP SNAPSHOT','Today at your shop','Stock, sales and items that may need your attention.',actions)}
 <section class="hero"><div class="hero-content"><div class="hero-badge">${icon('package')} A CLEARER VIEW OF YOUR STORE</div><h2>Know your shelves. Keep your stock moving.</h2><p>Track what sells, flag what might expire, and make the next purchase with more confidence.</p><div class="hero-actions"><button class="btn btn-primary" data-nav="insights">Explore stock checks ${icon('arrow')}</button><button class="btn btn-secondary" data-nav="planner">Plan purchases</button></div></div><div class="hero-visual"><div class="shop-ledger"><div class="ledger-header"><span>THE SHOP NOTEBOOK</span><span>EXAMPLE</span></div><div class="ledger-row"><span>Milk / 500 ml</span><strong class="ledger-low">Order soon</strong></div><div class="ledger-row"><span>Marie biscuits</span><strong class="ledger-risk">Expiry check</strong></div><div class="ledger-row"><span>Sunflower oil</span><strong class="ledger-ok">In stock</strong></div><div class="ledger-end">A little clarity, every day.</div></div></div></section>
 <section class="metric-grid" aria-label="Key metrics">
 ${metric('Inventory investment',currency(totalStockValue()),`${num(state.products.length)} active products`,'wallet','blue')}
 ${metric('Sales today',currency(revenueInDays(1)),`${num(salesInDays(1).length)} transactions today`,'trending-up','green')}
 ${metric('At-risk stock',currency(riskValue()),`${num(expiry)} products with expiry exposure`,'alert-triangle','pink','warn')}
 ${metric('Low stock products',num(low),`${num(signals.filter(s=>s.type==='reorder').length)} reorder recommendations`,'package-minus','orange','warn')}
 </section>
 <div class="content-grid"><section class="panel panel-pad"><div class="panel-head"><div><h2 class="panel-title">Sales performance</h2><p class="panel-caption">Revenue generated from recorded transactions</p></div><div class="segmented"><button data-range="7" class="${ui.chartRange==='7'?'active':''}">7 days</button><button data-range="30" class="${ui.chartRange==='30'?'active':''}">30 days</button></div></div><div class="chart-revenue"><strong>${currency(revenueInDays(range))}</strong><span>Last ${range} days</span></div>${chartSvg(chart)}</section>
 <section class="panel panel-pad"><div class="panel-head"><div><h2 class="panel-title">Smart alerts</h2><p class="panel-caption">Actions worth your attention</p></div><button class="panel-link" data-nav="insights">View all ${icon('arrow')}</button></div><div class="signal-list">${signals.slice(0,4).map(s=>`<div class="signal"><div class="signal-icon ${s.tone}">${icon(s.icon)}</div><div class="signal-body"><strong>${escapeHtml(s.product.name)}</strong><p>${escapeHtml(s.description)}</p></div></div>`).join('')||'<div class="signal-empty">No critical alerts right now.</div>'}</div></section></div>
 <section class="panel"><div class="panel-head" style="padding:19px 20px 0"><div><h2 class="panel-title">Inventory snapshot</h2><p class="panel-caption">Watch the health of your key products</p></div><button class="panel-link" data-nav="inventory">View all products ${icon('arrow')}</button></div>${tableProducts(sample,6)}</section>`;
}
function renderInventory(){
 const filters=[['all','All products'],['low','Low stock'],['expiry','Expiry risk'],['dead','Dead stock'],['healthy','Healthy']];
 let list=state.products.filter(p=>{const s=stats(p);return ui.filter==='all'||(ui.filter==='low'&&s.low)||(ui.filter==='expiry'&&s.expireUnits>0)||(ui.filter==='dead'&&s.dead)||(ui.filter==='healthy'&&!s.low&&!s.dead&&!s.expireUnits);});
 if(ui.search.trim()){const q=ui.search.trim().toLowerCase();list=list.filter(p=>[p.name,p.sku,p.category].some(t=>t.toLowerCase().includes(q)));}
 return `${pageHeading('PRODUCT CATALOG','Inventory management','All products, available stock, expiration dates and margins in one place.',`<button class="btn btn-secondary" data-action="export-csv">${icon('download')} Export CSV</button><button class="btn btn-primary" data-modal="add-product">${icon('plus')} Add product</button>`)}
 <section class="simple-grid" style="margin-bottom:19px"><div class="simple-stat"><span class="hint">Total SKUs</span><strong>${num(state.products.length)}</strong><small>Products in your catalog</small></div><div class="simple-stat"><span class="hint">Inventory at cost</span><strong>${currency(totalStockValue())}</strong><small>Total cash invested in stock</small></div><div class="simple-stat"><span class="hint">Needs attention</span><strong>${num(state.products.filter(p=>stats(p).low||stats(p).dead||stats(p).expireUnits).length)}</strong><small>Low, expiring or slow-moving</small></div></section>
 <section class="panel"><div class="toolbar"><div class="searchbox">${icon('search')}<input id="productSearch" type="search" placeholder="Search products or SKU..." value="${escapeHtml(ui.search)}" aria-label="Search products"/></div><div class="toolbar-actions"><button class="btn btn-secondary btn-sm" data-modal="purchase">${icon('truck')} Add purchase</button><button class="btn btn-secondary btn-sm" data-modal="sale">${icon('shopping-bag')} Record sale</button></div></div><div class="toolbar" style="border-bottom:none;padding-bottom:11px"><div class="filter-row">${filters.map(([key,label])=>`<button class="filter-chip ${ui.filter===key?'active':''}" data-filter="${key}">${label}</button>`).join('')}</div><span style="color:#a0aebb;font-size:10px">${num(list.length)} products</span></div>${tableProducts(list)}</section>`;
}
function ledgerRows(type){const arr=(type==='sales'?state.transactions:state.purchases).slice().sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id)).slice(0,20);return arr.map(item=>`<div class="list-row">${avatar({name:item.name,category:state.products.find(p=>p.id===item.productId)?.category||'Other'})}<div><div class="list-row-title">${escapeHtml(item.name)}</div><div class="list-row-sub">${escapeHtml(item.id)} · ${num(item.qty)} units · ${niceDate(item.date)}</div></div><div class="list-row-right"><strong>${currency(item.total)}</strong><small>${type==='sales'?'Sale':'Purchase'}</small></div></div>`).join('')||'<div class="signal-empty">No transactions yet</div>';}
function renderSales(){const sales=salesInDays(7),total=sales.reduce((s,x)=>s+x.total,0),units=sales.reduce((s,x)=>s+x.qty,0),gross=Math.max(0,total-totalCostInDays(7));return `${pageHeading('REVENUE TRACKING','Sales ledger','Record each sale and keep your inventory updated automatically.',`<button class="btn btn-primary" data-modal="sale">${icon('plus')} Record new sale</button>`)}
 <div class="simple-grid" style="margin-bottom:19px"><div class="simple-stat"><span class="hint">7-day sales</span><strong>${currency(total)}</strong><small>Across ${num(sales.length)} transactions</small></div><div class="simple-stat"><span class="hint">Units sold (7d)</span><strong>${num(units)}</strong><small>Products sold across the store</small></div><div class="simple-stat"><span class="hint">Estimated gross profit</span><strong>${currency(gross)}</strong><small>Revenue minus product cost</small></div></div>
 <div class="split-panels"><section class="panel panel-pad"><div class="panel-head"><div><h2 class="panel-title">Recent sales</h2><p class="panel-caption">Latest transactions first</p></div><button class="panel-link" data-modal="sale">Add sale ${icon('plus')}</button></div>${ledgerRows('sales')}</section><section class="panel panel-pad"><div class="panel-head"><div><h2 class="panel-title">Sales trend</h2><p class="panel-caption">Revenue over the last 7 days</p></div></div>${chartSvg(dataForChart(7))}<div class="tip" style="margin-top:12px">${icon('info')} Sales updates stock and the demo's recent-demand counters immediately.</div></section></div>`;}
function renderPurchases(){const items=state.purchases,amount=items.reduce((s,x)=>s+x.total,0),units=items.reduce((s,x)=>s+x.qty,0);return `${pageHeading('SUPPLY MANAGEMENT','Purchase ledger','Keep product quantities current as new deliveries arrive.',`<button class="btn btn-primary" data-modal="purchase">${icon('plus')} Record purchase</button>`)}
 <div class="simple-grid" style="margin-bottom:19px"><div class="simple-stat"><span class="hint">Total purchase entries</span><strong>${num(items.length)}</strong><small>Orders in demo history</small></div><div class="simple-stat"><span class="hint">Units purchased</span><strong>${num(units)}</strong><small>Across all product categories</small></div><div class="simple-stat"><span class="hint">Total spend recorded</span><strong>${currency(amount)}</strong><small>Recorded inventory acquisitions</small></div></div>
 <section class="panel panel-pad"><div class="panel-head"><div><h2 class="panel-title">Purchase history</h2><p class="panel-caption">Restocks and supplier deliveries</p></div><button class="panel-link" data-modal="purchase">New purchase ${icon('plus')}</button></div>${ledgerRows('purchases')}</section>`;}
function insightCard(s){const amount=s.type==='reorder'?`${num(s.impact)} units`:currency(s.impact),unit=s.type==='reorder'?'SUGGESTED ORDER':s.type==='expiry'?'ESTIMATED EXPOSURE':'CASH TIED UP';return `<article class="insight-card"><div class="insight-header"><div style="display:flex;align-items:center;gap:10px"><span class="signal-icon ${s.tone}">${icon(s.icon)}</span><h3>${escapeHtml(s.heading)}</h3></div>${pill(s.severity==='Critical'?'red':s.severity==='Attention'?'orange':'blue',s.severity)}</div><p>${escapeHtml(s.description)}</p><div class="reason"><strong>Why this alert?</strong><br/>${escapeHtml(s.reason)}</div><p style="color:#405e54;font-weight:700">${escapeHtml(s.action)}</p><div class="insight-footer"><div class="insight-dollar">${amount}<small>${unit}</small></div><button class="btn btn-secondary btn-sm" data-edit="${escapeHtml(s.product.id)}">View product ${icon('chevron')}</button></div></article>`;}
function renderInsights(){const arr=insights(),expiry=arr.filter(x=>x.type==='expiry').reduce((s,x)=>s+x.impact,0),low=arr.filter(x=>x.type==='reorder').length,dead=arr.filter(x=>x.type==='dead').reduce((s,x)=>s+x.impact,0);return `${pageHeading('STOCK CHECK','What needs attention?','Simple, explainable estimates from product history, lead times and expiry dates.',`<button class="btn btn-secondary" data-nav="inventory">${icon('package')} Manage products</button>`)}
 <div class="insight-hero"><div><h3>Check the shelf before your next order.</h3><p>Every alert explains its calculation. These checks use sales-rate rules, not a trained forecasting model or a live backend.</p></div><span class="insight-bubble">${icon('sparkles')}</span></div>
 <section class="simple-grid" style="margin-bottom:20px"><div class="simple-stat"><span class="hint">Expiry cost exposure</span><strong>${currency(expiry)}</strong><small>Potential unsold stock at purchase cost</small></div><div class="simple-stat"><span class="hint">Reorder recommendations</span><strong>${num(low)}</strong><small>Products under reorder threshold</small></div><div class="simple-stat"><span class="hint">Dead-stock investment</span><strong>${currency(dead)}</strong><small>Products with nearly zero 30-day sales</small></div></section>
 <div class="insight-cards">${arr.map(insightCard).join('')||'<div class="panel panel-pad">All products look healthy. No recommendations right now.</div>'}</div>
 <div class="note">${icon('info')} <span><strong>Methodology:</strong> Daily demand = 65% × (last-7-day units ÷ 7) + 35% × (last-30-day units ÷ 30). Reorder point = daily demand × supplier lead days + safety units. Expiry exposure = unsold forecast units × purchase cost. Predictions are estimates, not guarantees. Days before expiry are treated as available sales days; expired items should not be sold.</span></div>`;}

function planRows(){
 const days=ui.planDays,buffer=ui.extraSafety;
 return state.products.map(p=>{
  const s=stats(p);
  const needsReview=s.days<0 || (Number.isFinite(s.days) && s.days<=Math.max(3,Number(p.lead)||0));
  const stagnant=s.rate<=0.05 && p.stock>0;
  const target=Math.ceil(s.rate*(Math.max(0,Number(p.lead)||0)+days)+(Number(p.safety)||0)+buffer);
  const qty=needsReview||stagnant?0:Math.max(0,target-p.stock);
  const flag=needsReview?'Review expiry':stagnant?'Slow-moving':qty>0?'Add to order':'Stock covered';
  return {p,s,qty,flag,cost:qty*p.cost,target,needsReview,stagnant};
 }).sort((a,b)=>b.qty-a.qty || a.p.name.localeCompare(b.p.name));
}
function exportPurchasePlan(){
 const head=['SKU','Product','Stock Units','Demand Per Day','Supplier Lead Days','Target Stock','Recommended Order Units','Unit Cost INR','Planned Cost INR','Decision'];
 const data=planRows().map(x=>[x.p.sku,x.p.name,x.p.stock,x.s.rate.toFixed(2),x.p.lead,x.target,x.qty,x.p.cost,x.cost,x.flag]);
 const csv=[head,...data].map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n');
 downloadFile('vyapardrishti-purchase-plan-'+dt()+'.csv','\uFEFF'+csv,'text/csv;charset=utf-8');
 toast('Purchase plan exported');
}
function renderPlanner(){
 const rows=planRows(),selected=rows.filter(r=>r.qty>0);
 const totalUnits=selected.reduce((a,r)=>a+r.qty,0),totalCost=selected.reduce((a,r)=>a+r.cost,0);
 const flagged=rows.filter(r=>r.needsReview||r.stagnant).length;
 const dayButton=[3,7,14].map(d=>'<button class="'+(ui.planDays===d?'active':'')+'" data-plan-days="'+d+'">'+d+' days</button>').join('');
 const bufferButton=[0,5,10].map(n=>'<button class="'+(ui.extraSafety===n?'active':'')+'" data-plan-buffer="'+n+'">+'+n+'</button>').join('');
 return `${pageHeading('PURCHASE PLANNING','Plan your next stock order','Estimate purchase quantities and spend before contacting suppliers.',`<button class="btn btn-secondary" data-action="export-plan">${icon('download')} Download order list</button>`)} 
 <section class="planner-intro"><div><div class="planner-kicker">PLANNING WORKSHEET</div><h2>Order the right amount, not just more stock.</h2><p>Use recent demand, supplier lead days and safety stock to prepare a rough purchase list.</p></div><div class="planner-stamp">STORE / WEEKLY CHECK</div></section>
 <section class="planner-controls">
 <div><div class="planner-label">Stock coverage after supplier delivery</div><div class="segmented">${dayButton}</div></div>
 <div><div class="planner-label">Extra safety units per item</div><div class="segmented">${bufferButton}</div></div>
 <div class="planner-method">These are transparent estimates. Products with expired/near-expiry stock or very low demand are held for manual review.</div>
 </section>
 <section class="planner-summary">
 <div><span>Planned purchase cost</span><strong>${currency(totalCost)}</strong><small>At current unit purchase cost</small></div>
 <div><span>Units to order</span><strong>${num(totalUnits)}</strong><small>Across ${num(selected.length)} products</small></div>
 <div><span>Items to review</span><strong>${num(flagged)}</strong><small>Expiry or slow-moving inventory</small></div>
 </section>
 <section class="panel planner-table"><div class="panel-head"><div><h2 class="panel-title">Suggested purchase list</h2><p class="panel-caption">Sorted by recommended quantity. A plan, not an automatic order.</p></div><button class="btn btn-secondary btn-sm" data-modal="purchase">${icon('plus')} Record delivery</button></div>
 <div class="table-wrap"><table class="data-table"><thead><tr><th>PRODUCT</th><th>STOCK</th><th>EST. / DAY</th><th>TO ORDER</th><th>EST. COST</th><th>DECISION</th></tr></thead><tbody>${rows.map(r=>`<tr><td><div class="product-cell">${avatar(r.p)}<div><strong>${escapeHtml(r.p.name)}</strong><span class="sub">${escapeHtml(r.p.sku)} · Lead ${num(r.p.lead)} days</span></div></div></td><td>${num(r.p.stock)}</td><td>${r.s.rate.toFixed(1)}</td><td><strong class="${r.qty?'planner-qty':''}">${r.qty?num(r.qty)+' units':'—'}</strong></td><td>${r.qty?currency(r.cost):'—'}</td><td><span class="planner-flag ${r.qty?'order':r.needsReview?'review':r.stagnant?'slow':'covered'}">${escapeHtml(r.flag)}</span></td></tr>`).join('')}</tbody></table></div>
 </section>
 <div class="planner-note"><strong>How it works:</strong> Target stock = demand per day × (supplier lead days + selected coverage days) + safety stock + optional buffer. Recommended quantity = max(0, target − current stock). Review flagged products before ordering.</div>
 `;
}

function renderReports(){const seven=salesInDays(7),total=seven.reduce((s,x)=>s+x.total,0),profit=total-totalCostInDays(7);const margin=total>0?profit/total*100:0;const byProduct={};seven.forEach(x=>{if(!byProduct[x.productId])byProduct[x.productId]={name:x.name,qty:0,revenue:0};byProduct[x.productId].qty+=x.qty;byProduct[x.productId].revenue+=x.total;});const top=Object.values(byProduct).sort((a,b)=>b.revenue-a.revenue).slice(0,6),days=dataForChart(7),max=Math.max(...days.map(x=>x.total),1);const cats={};state.products.forEach(p=>cats[p.category]=(cats[p.category]||0)+p.cost*p.stock);const topCat=Object.entries(cats).sort((a,b)=>b[1]-a[1]).slice(0,6),maxCat=Math.max(...topCat.map(x=>x[1]),1);return `${pageHeading('SHOP PERFORMANCE','Reports & analytics','Simple numbers that explain where your stock and profits are going.',`<button class="btn btn-secondary" data-action="export-csv">${icon('download')} Export inventory CSV</button>`)}
 <section class="simple-grid" style="margin-bottom:20px"><div class="simple-stat"><span class="hint">7-day revenue</span><strong>${currency(total)}</strong><small>Recorded sales</small></div><div class="simple-stat"><span class="hint">7-day gross profit</span><strong>${currency(profit)}</strong><small>Before expenses, tax or wastage</small></div><div class="simple-stat"><span class="hint">Gross profit margin</span><strong>${margin.toFixed(1)}%</strong><small>On 7-day sales</small></div></section>
 <div class="split-panels"><section class="panel panel-pad"><div class="panel-head"><div><h2 class="panel-title">Daily revenue</h2><p class="panel-caption">Last seven days</p></div></div><div class="report-legend"><span><span class="legend-dot"></span> Sales amount (₹)</span></div><div class="report-bar-grid">${days.map(d=>`<div class="report-col"><div class="report-bar" style="height:${Math.max(3,d.total/max*145)}px" title="${escapeHtml(d.label)}: ${currency(d.total)}"></div><label>${escapeHtml(d.label)}</label></div>`).join('')}</div><div style="height:26px"></div></section>
 <section class="panel panel-pad"><div class="panel-head"><div><h2 class="panel-title">Inventory investment by category</h2><p class="panel-caption">Based on product purchase costs</p></div></div>${topCat.map(([name,value])=>`<div style="margin-bottom:15px"><div class="small-stat"><span>${escapeHtml(name)}</span><strong>${currency(value)}</strong></div><div class="progress"><span style="width:${value/maxCat*100}%"></span></div></div>`).join('')}</section></div>
 <section class="panel panel-pad"><div class="panel-head"><div><h2 class="panel-title">Top-selling products</h2><p class="panel-caption">Ranked by revenue in the last 7 days</p></div></div>${top.map((x,i)=>`<div class="list-row"><div class="product-avatar" style="background:#edf7f3;color:#0da584">${i+1}</div><div><div class="list-row-title">${escapeHtml(x.name)}</div><div class="list-row-sub">${num(x.qty)} units sold</div></div><div class="list-row-right"><strong>${currency(x.revenue)}</strong><small>Revenue</small></div></div>`).join('')||'<div class="signal-empty">No sales recorded</div>'}</section>`;}
function renderSettings(){return `${pageHeading('DEMO SETTINGS','Your workspace & data','Manage the local prototype data and learn what is included.')}<section class="panel panel-pad"><div class="panel-head"><div><h2 class="panel-title">Workspace information</h2><p class="panel-caption">This is a local demonstration, not a connected business account</p></div></div><div class="settings-row"><div><strong>Store name</strong><p>${escapeHtml(state.shop)}</p></div>${pill('green','Demo store')}</div><div class="settings-row"><div><strong>Data persistence</strong><p>Your changes are stored only in this browser using localStorage.</p></div>${pill('blue','This device')}</div><div class="settings-row"><div><strong>Export inventory</strong><p>Download a CSV with current stock, pricing, expiry, and forecast metrics.</p></div><button class="btn btn-secondary btn-sm" data-action="export-csv">${icon('download')} Export CSV</button></div><div class="settings-row"><div><strong>Backup all demo data</strong><p>Download product, sales and purchase entries as a JSON file.</p></div><button class="btn btn-secondary btn-sm" data-action="export-json">${icon('download')} Backup JSON</button></div><div class="settings-row"><div><strong>Reset demo</strong><p>Restore the original sample dataset. This deletes changes in this browser.</p></div><button class="btn btn-danger btn-sm" data-action="confirm-reset">${icon('reset')} Reset demo</button></div></section><section class="panel panel-pad" style="margin-top:18px"><div class="panel-head"><div><h2 class="panel-title">What is included</h2><p class="panel-caption">Prototype scope and technical limitations</p></div></div><div class="method-grid"><div class="method-item"><div class="method-num">01 / DONE</div><strong>Inventory & transactions</strong><p>Record products, edit quantities, and log sales and purchases using local data.</p></div><div class="method-item"><div class="method-num">02 / DEMO</div><strong>Forecasting rules</strong><p>Weighted demand averages and expiry/reorder heuristics, fully explained to the user.</p></div><div class="method-item"><div class="method-num">03 / NEXT</div><strong>Production integrations</strong><p>Backend API, MongoDB, authentication, supplier integration and evaluated ML models are future work.</p></div></div></section>`;}
function render(){
 document.querySelector('#page').innerHTML=({overview:renderOverview,inventory:renderInventory,sales:renderSales,purchases:renderPurchases,insights:renderInsights,planner:renderPlanner,reports:renderReports,settings:renderSettings}[ui.page]||renderOverview)();
 document.getElementById('breadcrumbPage').textContent=NAV[ui.page];
 document.querySelectorAll('[data-nav]').forEach(x=>x.classList.toggle('active',x.getAttribute('data-nav')===ui.page));
 document.title=`${NAV[ui.page]} | VyaparDrishti`;
}
function navigate(page){if(!NAV[page])return;ui.page=page;ui.search='';ui.filter='all';ui.chartRange='7';closeMenu();render();window.scrollTo({top:0,behavior:'smooth'});}
function closeMenu(){document.getElementById('sidebar').classList.remove('open');document.getElementById('mobileBackdrop').classList.remove('open');}
function openMenu(){document.getElementById('sidebar').classList.add('open');document.getElementById('mobileBackdrop').classList.add('open');}
function toast(message,bad=false){const root=document.getElementById('toastRoot');root.innerHTML=`<div class="toast">${icon(bad?'alert-circle':'check')}${escapeHtml(message)}</div>`;clearTimeout(toastTimer);toastTimer=setTimeout(()=>root.innerHTML='',3500);}
function field(label,name,type='text',value='',extra='',col=''){return `<div class="field ${col}"><label for="f-${name}">${label}</label><input id="f-${name}" name="${name}" type="${type}" value="${escapeHtml(value)}" ${extra}/></div>`;}
function selectField(label,name,options,current='',col=''){return `<div class="field ${col}"><label for="f-${name}">${label}</label><select id="f-${name}" name="${name}" required>${options.map(x=>{const v=typeof x==='string'?x:x.value,l=typeof x==='string'?x:x.label;return `<option value="${escapeHtml(v)}" ${String(v)===String(current)?'selected':''}>${escapeHtml(l)}</option>`;}).join('')}</select></div>`;}
function modal(type,arg){ui.modal={type,arg};let title='',desc='',body='',submit='Save';
 if(type==='add-product'||type==='edit-product'){
  const p=type==='edit-product'?state.products.find(p=>p.id===arg):null;if(type==='edit-product'&&!p)return;
  title=p?'Edit product':'Add new product';desc=p?'Update inventory and forecasting inputs.':'Create a new inventory item.';submit=p?'Save changes':'Add product';
  body=`<div class="field-grid">${field('Product name *','name','text',p?.name||'','required maxlength="90"','full')}${field('SKU / Product code *','sku','text',p?.sku||'','required maxlength="25"')}${selectField('Category *','category',CATEGORIES,p?.category||'Staples')}${field('Purchase cost (₹) *','cost','number',p?.cost??'','required min="0" step="0.01"')}${field('Selling price (₹) *','price','number',p?.price??'','required min="0" step="0.01"')}${field('Available stock *','stock','number',p?.stock??'','required min="0" step="1"')}${field('Expiry date','expiry','date',p?.expiry||'')}${field('Sold in last 7 days','sold7','number',p?.sold7??0,'required min="0" step="1"')}${field('Sold in last 30 days','sold30','number',p?.sold30??0,'required min="0" step="1"')}${field('Supplier lead time (days)','lead','number',p?.lead??3,'required min="0" max="365" step="1"')}${field('Safety stock (units)','safety','number',p?.safety??5,'required min="0" step="1"')}</div><div class="form-note">${icon('info')} Forecasts update automatically from these inputs. No cloud service or ML model is connected.</div>`;
 }else if(type==='sale'||type==='purchase'){
  const sale=type==='sale';title=sale?'Record a sale':'Record a purchase';desc=sale?'Deduct sold units from inventory.':'Increase stock after a supplier delivery.';submit=sale?'Save sale':'Save purchase';
  body=`<div class="field-grid">${selectField('Product *','productId',[{value:'',label:'Select a product'},...state.products.map(p=>({value:p.id,label:p.name+' ('+p.stock+' in stock)'}))],'','full')}${field('Quantity *','qty','number',1,'required min="1" step="1"')}${field(sale?'Selling price / unit (₹)':'Purchase cost / unit (₹)','unitPrice','number','','required min="0" step="0.01"')}${field('Date *','date','date',dt(),`required max="${dt()}"`,'full')}</div><div class="form-note" id="transactionHint">${sale?'Stock will decrease and recent-demand counters will increase.':'Stock will increase. The product purchase cost will be updated to the entered cost.'}</div>`;
 }else if(type==='about'){
  title='About VyaparDrishti';desc='A stock and sales notebook for local shops';submit='Close';body=`<p style="font-size:12px;line-height:1.8;color:#61748a;margin:0">VyaparDrishti is a working frontend demo for small retail stores. It includes inventory management, sales/purchase records, live dashboards, explainable low-stock and expiry calculations, browser-local storage, CSV exports and responsive layouts.</p><div class="note" style="margin-top:14px">${icon('info')} This demonstration is not connected to a backend or trained machine-learning system. Sample transactions and forecasts should not be used for real purchasing decisions.</div>`;
 }else if(type==='reset'){
  title='Reset demo data?';desc='This action cannot be undone.';submit='Yes, reset everything';body='<p style="line-height:1.7;color:#596e84">Your product edits, sales and purchases saved on this device will be replaced with the original sample dataset.</p>';
 }
 const formType=(type==='about')?'none':type;
 document.getElementById('modalRoot').innerHTML=`<div class="modal-backdrop" id="modalBackdrop"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><div class="modal-head"><div><h2 class="modal-title" id="modalTitle">${title}</h2><p class="modal-sub">${desc}</p></div><button class="modal-close" type="button" data-action="close-modal" aria-label="Close modal">×</button></div><div class="modal-body"><div class="error-msg" id="modalError" role="alert"></div><form id="modalForm" data-form="${formType}">${body}<div class="modal-actions"><button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button><button type="${formType==='none'?'button':'submit'}" class="btn ${type==='reset'?'btn-danger':'btn-primary'}" ${formType==='none'?'data-action="close-modal"':''}>${submit}</button></div></form></div></div></div>`;
 document.body.style.overflow='hidden';
 const f=document.getElementById('modalForm');if(type==='sale'||type==='purchase'){
   f.elements.productId.addEventListener('change',()=>{const p=state.products.find(p=>p.id===f.elements.productId.value);f.elements.unitPrice.value=p?(type==='sale'?p.price:p.cost):'';});
 }
 f.addEventListener('submit',onSubmit);
 const focus=type==='add-product'?f.elements.name:(type==='sale'||type==='purchase')?f.elements.productId:null;if(focus)focus.focus();
}
function closeModal(){ui.modal=null;document.getElementById('modalRoot').innerHTML='';document.body.style.overflow='';}
function showError(txt){const el=document.getElementById('modalError');el.textContent=txt;el.classList.add('show');}
function onSubmit(event){event.preventDefault();const type=ui.modal?.type;if(!type)return;
 if(type==='reset'){state=seed();persist();closeModal();navigate('overview');toast('Demo restored to original sample data');return;}
 const form=event.currentTarget;const v=Object.fromEntries(new FormData(form));
 if(type==='add-product'||type==='edit-product'){
   const n=String(v.name||'').trim(),sku=String(v.sku||'').trim().toUpperCase(),cost=Number(v.cost),price=Number(v.price),stock=Number(v.stock),sold7=Number(v.sold7),sold30=Number(v.sold30),lead=Number(v.lead),safety=Number(v.safety);
   if(!n||!sku)return showError('Product name and SKU are required.');
   if([cost,price,stock,sold7,sold30,lead,safety].some(x=>!Number.isFinite(x)||x<0)||[stock,sold7,sold30,lead,safety].some(x=>!Number.isInteger(x)))return showError('Please enter valid prices and non-negative whole-number quantities.');
   if(price<cost)return showError('Selling price is below cost. Increase the selling price or check the purchase cost.');
   if(state.products.some(p=>p.sku.toUpperCase()===sku&&(type==='add-product'||p.id!==ui.modal.arg)))return showError('This SKU already exists. Use a unique product code.');
   const entry={id:type==='edit-product'?ui.modal.arg:id(),name:n,sku,category:v.category,cost,price,stock,sold7,sold30,lead,safety,expiry:v.expiry||''};
   if(type==='add-product')state.products.unshift(entry);else state.products=state.products.map(p=>p.id===ui.modal.arg?entry:p);
   persist();closeModal();ui.filter='all';ui.search='';navigate('inventory');toast(type==='add-product'?'Product added successfully':'Product updated successfully');return;
 }
 if(type==='sale'||type==='purchase'){
   const p=state.products.find(p=>p.id===v.productId),qty=Number(v.qty),unitPrice=Number(v.unitPrice),date=v.date;
   if(!p)return showError('Choose a product.');
   if(!Number.isInteger(qty)||qty<=0)return showError('Quantity must be a positive whole number.');
   if(!Number.isFinite(unitPrice)||unitPrice<0)return showError('Unit price must be zero or higher.');
   if(!date||date>dt())return showError('Select a valid date up to today.');
   if(type==='sale'&&qty>p.stock)return showError(`Only ${num(p.stock)} units available. Reduce the sale quantity.`);
   if(type==='sale'&&p.expiry&&daysUntil(p.expiry)<0)return showError('Expired products cannot be sold.');
   const sale=type==='sale';p.stock+=sale?-qty:qty;
   if(sale){
    if(date>=dt(-6))p.sold7+=qty;
    if(date>=dt(-29))p.sold30+=qty;
    state.transactions.push({id:'TX-'+Date.now().toString(36).toUpperCase(),productId:p.id,name:p.name,qty,price:unitPrice,total:qty*unitPrice,date,time:new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})});
   }else{
    p.cost=unitPrice;
    state.purchases.push({id:'PO-'+Date.now().toString(36).toUpperCase(),productId:p.id,name:p.name,qty,cost:unitPrice,total:qty*unitPrice,date});
   }
   persist();closeModal();navigate(sale?'sales':'purchases');toast(sale?'Sale recorded and stock updated':'Purchase recorded and stock updated');return;
 }
}
function downloadFile(name,content,type){const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function exportCsv(){const keys=['SKU','Product','Category','Stock','Purchase Cost','Selling Price','Expiry Date','Sold 7 Days','Sold 30 Days','Supplier Lead Days','Safety Stock','Demand Per Day','Reorder Point','Risk Units','Risk Value'];const values=state.products.map(p=>{const s=stats(p);return [p.sku,p.name,p.category,p.stock,p.cost,p.price,p.expiry,p.sold7,p.sold30,p.lead,p.safety,s.rate.toFixed(2),s.reorderPoint,s.expireUnits,s.expireValue];});const escapeCsv=x=>'"'+String(x??'').replaceAll('"','""')+'"';const csv=[keys,...values].map(r=>r.map(escapeCsv).join(',')).join('\r\n');downloadFile(`vyapardrishti-inventory-${dt()}.csv`, '\uFEFF'+csv,'text/csv;charset=utf-8');toast('Inventory CSV exported');}
function handleClick(e){
 const nav=e.target.closest('[data-nav]');if(nav){navigate(nav.dataset.nav);return;}
 const md=e.target.closest('[data-modal]');if(md){modal(md.dataset.modal);return;}
 const edit=e.target.closest('[data-edit]');if(edit){modal('edit-product',edit.dataset.edit);return;}
 const filter=e.target.closest('[data-filter]');if(filter){ui.filter=filter.dataset.filter;render();return;}
 const range=e.target.closest('[data-range]');if(range){ui.chartRange=range.dataset.range;render();return;}
 const horizon=e.target.closest('[data-plan-days]');if(horizon){ui.planDays=Number(horizon.dataset.planDays);render();return;}
 const buffer=e.target.closest('[data-plan-buffer]');if(buffer){ui.extraSafety=Number(buffer.dataset.planBuffer);render();return;}
 const act=e.target.closest('[data-action]');if(!act)return;
 switch(act.dataset.action){
 case 'toggle-menu':document.getElementById('sidebar').classList.contains('open')?closeMenu():openMenu();break;
 case 'close-menu':closeMenu();break;
 case 'close-modal':closeModal();break;
 case 'show-about':modal('about');break;
 case 'confirm-reset':modal('reset');break;
 case 'export-csv':exportCsv();break;
 case 'export-plan':exportPurchasePlan();break;
 case 'export-json':downloadFile(`vyapardrishti-data-${dt()}.json`,JSON.stringify(state,null,2),'application/json');toast('Demo data backup exported');break;
 }
}
function init(){
 document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
 document.addEventListener('click',handleClick);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(ui.modal)closeModal();else closeMenu();}});
 document.getElementById('modalRoot').addEventListener('click',e=>{if(e.target.id==='modalBackdrop')closeModal();});
 document.getElementById('page').addEventListener('input',e=>{
   if(e.target.id==='productSearch'){
     const input=e.target;const start=input.selectionStart??input.value.length;ui.search=input.value;render();const newInput=document.getElementById('productSearch');if(newInput){newInput.focus();try{newInput.setSelectionRange(start,start);}catch(_){}}
   }
 });
 render();
}
init();
})();
