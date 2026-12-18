'use strict';
window.bank={
title:'直角三角形の合同',
topics:['直角と斜辺','合同な組','合同の条件','対応と合同式','証明の準備'],
make(type,seed) {
  const v=seed%10, odd=v%2, variant=seed%5;
  let state=(seed+1)*18731+type*27;
  const random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);
  const shuffle=values=>{
    const t=[...values];
    for(let i=t.length-1;i>0;i--){
      let j=Math.floor(random()*(i+1));[t[i],t[j]]=[t[j],t[i]];
    }
    return t;
  };
  const [a,b,c,d,e,f,h,k,m]=shuffle(["ABCDEFGHK","PQRSTUVWX","DEFGHJKLM"][seed%3]);
  const pts={}, layers=[[],[],[],[],[],[]], joined=new Set();
  const pt=(s,x,y,dx,dy)=>{pts[s]=[x,y,dx,dy]};
  const layout=(s,coords,cx=260,cy=180,deg=0,flip=1)=>{
    const rad=deg*Math.PI/180,co=Math.cos(rad),si=Math.sin(rad);
    [...s].forEach((ch,i)=>{
      const [x,y,u,w]=coords[i];
      pt(ch,cx+x*co*flip-y*si,cy+x*si*flip+y*co,u*co*flip-w*si,u*si*flip+w*co)
    });
  };
  const xy=s=>pts[s].slice(0,2).join(',');
  const at=(s,t,r)=>{let [x,y]=pts[s],[u,w]=pts[t],p=r/Math.hypot(u-x,w-y);return [x+(u-x)*p,y+(w-y)*p]};
  const tap=(g,value)=>g==null?'':` data-g="${g}" data-v="${value}"`;
  const path=(i,cmd,style='')=>layers[i].push(`<path d="${cmd}" ${style}/>`);
  const line=(s,g,value=s)=>{
    const id=[...s].sort().join('');
    const cmd='M'+xy(s[0])+'L'+xy(s[1]);
    if(!joined.has(id))path(0,cmd);
    joined.add(id);
    if(g!=null)path(2,cmd,`class="edge-hit" stroke="transparent" stroke-width="22"`+tap(g,value));
  };
  const tri=(s,g)=>{
    for(let j=0;j<3;j++)line(s[j]+s[(j+1)%3]);
    if(g!=null)path(1,'M'+[...s].map(xy).join('L')+'Z','class="area-hit" stroke="none" fill="transparent"'+tap(g,'△'+s));
  };
  const mark=(s,n=1)=>{
    const [x,y]=pts[s[0]],[u,w]=pts[s[1]],r=Math.hypot(x-u,y-w);
    for(let j=0;j<n;j++){
      const p=.5+6*(j-(n-1)/2)/r,tx=x+(u-x)*p,ty=y+(w-y)*p,dx=(w-y)*8/r,dy=(x-u)*8/r;
      path(3,`M${tx-dx},${ty-dy}L${tx+dx},${ty+dy}`,'stroke="#b65824" pointer-events="none"')
    }
  };
  const angle=(s,right=false,n=1,g)=>{
    const [u,o,w]=s,[x,y]=pts[o];
    for(let j=0;j<n;j++){
      const r=right?17:26+6*j,[i,l]=at(o,u,r),[p,q]=at(o,w,r),sweep=(i-x)*(q-y)>(l-y)*(p-x)?1:0;
      const part=right?`L${i+p-x},${l+q-y}`:`A${r},${r} 0 0 ${sweep} `;
      path(3,`M${i},${l}${part} ${p},${q}`,'stroke="#b65824" pointer-events="none"')
    }
    if(g!=null)hitAngle(s,g)
  };
  const hitAngle=(s,g)=>{
    const [u,o,w]=s,[x,y]=pts[o],[i,l]=at(o,u,48),[p,q]=at(o,w,48),sweep=(i-x)*(q-y)>(l-y)*(p-x)?1:0;
    path(2,`M${x},${y}L${i},${l}A48,48 0 0 ${sweep} ${p},${q}Z`,'class="area-hit" fill="transparent" stroke="none"'+tap(g,'∠'+s))
  };
  const finish=(prompt,groups,hints,explanation)=>{
    for(const [s,[x,y,dx,dy]] of Object.entries(pts)){
      const i=groups.findIndex(z=>z.options?.includes(s));
      layers[4].push(`<circle cx="${x}" cy="${y}" r="4" fill="#123652" stroke="none" pointer-events="none"/><text x="${x+dx}" y="${y+dy+7}" text-anchor="middle" fill="#14334d" stroke="none" font-size="23" font-weight="700" pointer-events="none">${s}</text>`);
      if(i>=0)layers[5].push(`<circle cx="${x+dx*.65}" cy="${y+dy*.65}" r="24" class="area-hit" fill="transparent" stroke="none"${tap(i,s)}/>`)
    }
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 360" fill="none" stroke="#127b7b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><style>.edge-hit.is-selected{stroke:#1176ee;stroke-width:9;stroke-dasharray:14 6}.area-hit.is-selected{fill:#1681f33d;stroke:#1265bc;stroke-width:3;stroke-dasharray:6 4}</style>${layers.flat().join('')}</svg>`;
    return {prompt,groups,hints,explanation,svg,signature:type+'-'+v,seed,type,version:1};
  };
  const group=(label,options,answer,max=1)=>({label,options:shuffle(options),answer:Array.isArray(answer)?answer:[answer],...(max?{max}:{})});
  const sides=s=>[s[0]+s[1],s[1]+s[2],s[0]+s[2]];
  const triLabels=ts=>ts.map(t=>'△'+t);

  const leg='斜辺と他の１辺',acute='斜辺と１つの鋭角',sas='２組の辺とその間の角',none='条件が足りない';
  const t=a+b+c,z=d+e+f,extra=h+k+m;
  function rightTriangle(s,x,y,size,rot,mirror,ratio){
    const w=size*ratio;
    layout(s,[[-w,-size,-15,-15],[-w,size,-17,15],[w,size,17,15]],x,y,rot,mirror);
    tri(s,type===1?0:null);angle(s,true);
  }
  if(type===4){
    const w=112+12*variant;
    layout(a+b+c+d,[[0,-103,0,-22],[0,103,0,23],[-w,103,-16,16],[w,103,16,16]],260,180,odd?180:0,1);
    const u=a+b+d, target=b+c+'＝'+b+d;
    tri(a+c+d,0);tri(t,0);tri(u,0);angle(t,true);angle(u,true);
    if(odd){angle(b+a+c);angle(b+a+d)}else{mark(a+c);mark(a+d)}
    return finish(`${a+b}⊥${c+d} です。合同な２つの三角形、図の印から直接使える理由、合同から新たにいえることを選ぼう。`,
      [group('合同な２つ',triLabels([t,u,a+c+d]),triLabels([t,u]),2),
      group('理由',[(a+c)+'＝'+(a+d)+'、'+a+b+' は共通', '∠'+b+a+c+'＝∠'+b+a+d+'、'+a+b+' は共通',target+'、'+a+b+' は共通'],
        odd?'∠'+b+a+c+'＝∠'+b+a+d+'、'+a+b+' は共通':(a+c)+'＝'+(a+d)+'、'+a+b+' は共通'),
      group('対応する辺',[target,b+c+'＝'+a+b,a+c+'＝'+b+d],target)],
      ['垂線の両側の直角三角形を見よう。','両方の三角形に含まれる辺と、印から先にわかることを使おう。'],
      'どちらも直角で '+a+b+' は共通。'+(odd?'その両端の角がそれぞれ等しい。':'斜辺も等しい。')+' よって △'+t+'≡△'+u+'。対応する辺から '+target+'。これを先に使うことはできない。')
  }
  if(type===1){
    const arr=shuffle([t,z,extra]),ratio=[1.06,1.38,.81,1.55,.66][variant];
    arr.forEach((s,i)=>{
      rightTriangle(s,[134,383,260][i],[91,91,269][i],s===extra&&odd?53/1.14:53,((v+i)%2)*180,(v+i)%3?1:-1,s===extra?ratio*1.14:ratio);
      if(s!==extra)mark(s[0]+s[2]);
      mark(odd?s[1]+s[2]:s[0]+s[1],2)
    });
    return finish('図の印から、合同といえる直角三角形を２つ選ぼう。',
      [group('合同な組',triLabels(arr),triLabels([t,z]),2)],
      ['直角の向かいの辺を見つけよう。','斜辺と、もう１辺の印をそれぞれ比べよう。'],
      '△'+t+' と △'+z+' は、斜辺と他の１辺がそれぞれ等しい。１辺だけが等しいとわかっても合同とはいえない。')
  }
  const ratio=[1.31,.75,1.47,.88,1.17][variant],size=ratio>1.35?61:71;
  const code=v%5;
  rightTriangle(t,130,180,size,odd?180:0,v%3?1:-1,ratio);
  rightTriangle(z,390,180,size*(type===2&&code===2 ? .76 : 1),[90,270,0,180,90][variant],odd?1:-1,type===2&&code===4 ? .81:ratio);
  if(type===0){
    const all=[...t,...z],edges=[...sides(t),...sides(z)];
    edges.forEach(s=>line(s,1));
    return finish('２つの直角三角形で、それぞれ直角の頂点と斜辺を選ぼう。',
      [group('直角の頂点を２つ',all,[b,e],2),group('斜辺を２つ',edges,[a+c,d+f],2)],
      ['小さな四角い印がある角を探そう。','斜辺は直角の頂点に触れていない辺だよ。'],
      '直角の頂点は '+b+' と '+e+'。その向かいの '+a+c+' と '+d+f+' が斜辺。')
  }
  if(type===3){
    for(const s of [t,z]){mark(s[0]+s[2]);if(odd)angle(s[1]+s[0]+s[2]);else mark(s[1]+s[2],2)}
    return finish('対応する頂点を同じ順に並べて、合同式を完成させよう。',
      [{label:'合同式',options:[...shuffle(t),...shuffle(z)],answer:[...t,...z],congruence:true}],
      ['直角の頂点どうしを対応させよう。','同じ印を手がかりに残りの頂点も対応させよう。'],
      b+' と '+e+' は直角。印から '+a+' と '+d+'、'+c+' と '+f+' が対応する。例えば △'+t+'≡△'+z+'。')
  }
  const reason=[acute,sas,none,leg,none][code];
  for(const s of [t,z]){
    if(reason===acute||reason===leg)mark(s[0]+s[2]);
    if(reason===sas||code===4)mark(s[0]+s[1]);
    if(reason===leg||reason===sas)mark(s[1]+s[2],2);
    if(reason===acute||code===2)angle(s[1]+s[0]+s[2]);
  }
  return finish('図の印から合同といえるかな？ 直接使える条件も選ぼう。',
    [group('合同の判断',['いえる','まだいえない'],reason===none?'まだいえない':'いえる'),group('理由',[acute,leg,sas,none],reason)],
    ['角の印と辺の印を分けて見よう。','直角をはさむ２辺を使う場合は、一般の合同条件も考えよう。'],
    reason===none?(code===2?'同じ形を２倍に拡大しても角は同じ。大きさが決まらない。':'直角をはさむ１辺が同じでも、もう１辺を長くできる。'):'２つの直角三角形で'+reason+'がそれぞれ等しいので合同。')
}
};

