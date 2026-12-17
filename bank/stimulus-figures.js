/* JHS LS3 Mathematics stimuli v4.2.0. Original classroom facsimiles, never live messages.
   Draw in the common 320-unit coordinate space used by SVG and the study PDF. */
globalThis.ls3MathFigures = (() => {
  const figures=new Map();
  const navy='#153456', teal='#076963', rust='#9C3827', gold='#FFCF60', white='#FFFFFF',
        sky='#E5F2FC', mint='#DDF4EC', cream='#FFF2CE', ink='#172E42', slate='#54667B';
  const add=(n,height,description,draw)=>figures.set('LS3-JHS-'+String(n).padStart(3,'0'),{width:320,height,description,draw});
  // Approximate Arial advances also leave room for the PDF's Helvetica.
  function wrap(value,size,bold){
    const span=s=>[...s].reduce((sum,c)=>sum+(' ilI.,:;!\'|'.includes(c)?.29:'ftjr()/-'.includes(c)?.37:'MWmw%@'.includes(c)?.91:/[A-Z]/.test(c)?.7:bold?.6:.55),0)*size;
    const rows=[''];
    for(const word of value.split(' ')){
      const next=(rows.at(-1)+' '+word).trim();
      if(span(next)>280)rows.push(word);
      else rows[rows.length-1]=next;
    }
    return rows;
  }
  function banner(g,title,c){
    g.box(0,0,320,36,c);
    g.label(title,14,24,16,true,white);
    g.box(282,9,22,3,gold);g.box(282,16,22,3,gold);g.box(282,23,15,3,gold);
  }
  const sea='#80C9E5', blue='#146196', stone='#526782', earth='#915435',leaf='#458336';
  const pts=s=>s.split(' ').map(p=>p.split(',').map(Number));
  function diagram(n,title,alt,caption,draw,h=165){
    const rows=caption?wrap(caption,15,false):[];
    add(n,h+44+rows.length*20,[title,alt,caption].filter(Boolean).join('. '),g=>{
      banner(g,title,navy);
      g.box(0,36,320,h,sky);
      const box=(x,y,w,d,c)=>g.box(x,y+36,w,d,c);
      const txt=(s,x,y,size=15,c=ink,b=true)=>g.label(s,x,y+36,size,b,c);
      const path=(p,c=ink,w=2,fill)=>g.path((typeof p==='string'?pts(p):p).map(([x,y])=>[x,y+36]),fill?{fill,closed:true}:{stroke:c,weight:w});
      const poly=(p,c)=>path(p,null,0,c);
      const oval=(x,y,a,b,c,s)=>g.path(Array.from({length:36},(_,i)=>[x+a*Math.cos(i*Math.PI/18),y+36+b*Math.sin(i*Math.PI/18)]),{...(c?{fill:c}:{}),...(s?{stroke:s,weight:2}:{}),closed:true});
      const disc=(x,y,r,c)=>oval(x,y,r,r,c);
      const arrow=(x,y,u,v,c=navy,w=3)=>{
        const t=Math.atan2(v-y,u-x),a=Math.cos(t),b=Math.sin(t),k=w+6;
        path([[x,y],[u-k*a/2,v-k*b/2]],c,w);
        poly([[u,v],[u-k*a+k*b*.65,v-k*b-k*a*.65],[u-k*a-k*b*.65,v-k*b+k*a*.65]],c);
      };
      const arc=(x,y,r,a,b)=>Array.from({length:61},(_,i)=>polar(x,y,r,a+(b-a)*i/60));
      const region=(p,fill=mint)=>{const v=typeof p==='string'?pts(p):p;poly(v,fill);path([...v,v[0]],navy,2.5)};
      draw({box,txt,path,poly,oval,disc,arrow,arc,region});
      rows.forEach((s,i)=>g.label(s,12,h+55+i*20,15,false,ink));
    });
  }
  function table(n,title,heads,rows,foot=''){
    const h=38*(rows.length+1)+6;
    diagram(n,title,[heads,...rows].map(r=>r.join(', ')).join('. '),foot,({box,txt})=>{
      [heads,...rows].forEach(([a,b],i)=>{
        box(0,3+i*38,320,37,i?(i%2?white:sky):teal);
        txt(a,10,27+i*38,15,i?ink:white,!i);txt(b,169,27+i*38,15,i?ink:white,!i);
      });
    },h);
  }

  const polar=(x,y,r,a)=>[x+r*Math.cos(a*Math.PI/180),y-r*Math.sin(a*Math.PI/180)];
  // Numbered tiles keep the original order without grouping equal values.
  function series(n,title,values,foot='',columns=values.length){
    const h=Math.ceil(values.length/columns)*63+9,w=304/columns;
    diagram(n,title,values.join(', '),foot,({txt,box})=>{
      values.forEach((v,i)=>{
        const x=8+i%columns*w,y=7+Math.floor(i/columns)*63;
        box(x,y,w-3,56,white);box(x,y,w-3,21,teal);
        txt(String(i+1),x+w/2-6,y+16,13,white);
        const size=String(v).length>4?14:17;
        txt(String(v),x+w/2-size*String(v).length*.29-2,y+46,size);
      });
    },h);
  }
  function overlap(n,total,a,b,u,v,both,subject){
    diagram(n,subject,a+' '+u+' total, '+b+' '+v+' total, both '+both+'. Group size '+total,'',({txt,oval,box})=>{
      box(7,7,306,189,white);txt('Group size: '+total,97,30);
      txt(a+' ('+u+')',23,59,14,teal);txt(b+' ('+v+')',181,59,14,blue);
      oval(111,126,77,58,null,teal);oval(209,126,77,58,null,blue);
      txt('Both',144,122,14);txt(String(both),both<10?155:150,143,17);
      txt('?',76,135,20);txt('?',235,135,20);
    },204);
  }
  function balls(n,colors,caption){
    const names={G:'green',Y:'yellow',W:'white',R:'red',B:'blue'},inks={G:teal,Y:gold,W:white,R:rust,B:blue};
    const counts=[...new Set(colors)].map(c=>colors.split(c).length-1+' '+names[c]).join(', ');
    diagram(n,n===8?'Box of balls':'Bag of balls',counts,caption,({txt,box,oval})=>{
      box(10,8,300,115,navy);
      [...colors].forEach((c,i)=>{
        const x=42+i%5*59,y=39+Math.floor(i/5)*53;
        oval(x,y,22,22,inks[c]);txt(c,x-6,y+6,16,'YW'.includes(c)?ink:white);
      });
      txt(counts,28,148,16);
    });
  }
  // x and y scales are equal except on the labeled linear cost plots.
  function plane(n,title,labels,bounds,caption,draw){
    const [xmin,xmax,ymin,ymax,dx,dy,tick=1]=bounds;
    const X=x=>160+(x-(xmin+xmax)/2)*dx,Y=y=>26+(ymax-y)*dy;
    diagram(n,title,labels,caption,p=>{
      const {box,path,txt,disc}=p;
      const left=X(xmin),right=X(xmax),top=Y(ymax),bottom=Y(ymin);
      box(left,top,right-left,bottom-top,white);
      for(let x=xmin;x<=xmax;x++){
        path([[X(x),top],[X(x),bottom]],x===0?navy:'#C0D3DB',x===0?1.8:1);
        txt(String(x),X(x)-(x<0?8:4),bottom+16,12);
      }
      for(let y=ymin;y<=ymax;y+=tick){
        path([[left,Y(y)],[right,Y(y)]],y===0?navy:'#C0D3DB',y===0?1.8:1);
        txt(String(y),left-(y<0||y>9?22:14),Y(y)+4,12);
      }
      txt('x',right+8,Y(0)+5,14);txt('y',X(0)-4,16,14);
      const point=(x,y)=>disc(X(x),Y(y),4.5,rust);
      const route=(pairs,closed=false)=>{
        const v=pairs.map(([x,y])=>[X(x),Y(y)]);
        path(closed?[...v,v[0]]:v,teal,3);
      };
      draw({...p,X,Y,point,route});
    },Y(ymin)+27);
  }
  function linePlot(n,title,points,bounds,caption,ends){
    const labels=points.map(v=>'('+v.join(', ')+')').join(' and ');
    plane(n,title,labels,bounds,caption,({route,point,txt,X,Y})=>{
      route(ends);
      points.forEach(([x,y],i)=>{
        point(x,y);txt('('+x+', '+y+')',X(x)+(i?-67:12),Y(y)+(i?-9:21),14);
      });
    });
  }
  function arcQuestion(n,angle,central){
    diagram(n,central?'Circular playground':'Circle and arc',(central?'Central':'Inscribed')+' angle marked ? intercepts the highlighted '+angle+' degree arc.','',({arc,path,oval,txt,disc})=>{
      const x=160,y=121,r=87,a=90-angle/2,b=90+angle/2;
      oval(x,y,r,r,white,navy);
      path(arc(x,y,r,a,b),rust,5);
      const vertex=central?[x,y]:[x,y+r];
      path([polar(x,y,r,a),vertex,polar(x,y,r,b)],teal,3);disc(...vertex,4,navy);
      path(arc(...vertex,24,90-angle/(central?2:4),90+angle/(central?2:4)),navy);
      txt('?',155,vertex[1]-32,18);txt(angle+'°',140,23,16,rust);
    },223);
  }
  const gardens=(n,title,w,h,base,side,inside,foot='',diagonal=false)=>{
    diagram(n,title,[base,side,inside,diagonal?'diagonal marked':''].filter(Boolean).join(', '),foot,({region,path,txt})=>{
      const x=(320-w)/2,y=17;
      region([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
      if(diagonal)path([[x,y+h],[x+w,y]],rust,3);
      if(base)txt(base,160-base.length*4,y+h+24);
      if(side)txt(side,x+w+8,y+h/2+6);
      if(inside)txt(inside,160-inside.length*4,y+h/2+6,15);
    },h+54);
  };
  series(1,'Daily temperatures (°C)',[26,27,29,30,28,27,31],'One reading per day for a week.');
  diagram(4,'Cone-shaped paper cup','Opening radius 3 cm. Perpendicular height 8 cm.','Use pi = 3.14.',({oval,path,poly,txt,disc})=>{
    poly('97,35 160,203 223,35',mint);path('97,35 160,203 223,35',navy,3);
    oval(160,35,63,17,white,navy);path('223,35 160,35 160,203',rust);
    path('160,47 172,47 172,35',navy);disc(160,35,3,navy);
    txt('3 cm',180,15);path('164,114 224,114',stone,1);txt('8 cm',228,119);
  },216);
  table(5,'Food sets',['Set','Members'],[['A','rice, fish, egg'],['B','fish, egg, bread']]);
  table(6,'Trader’s debt record',['Entry','Amount'],[['Starting balance','-PHP 800'],['Paid toward debt','PHP 500'],['Borrowed again','PHP 350']]);
  plane(7,'Neighborhood map','Clinic (2, 3), school (2, 9)',[0,7,0,10,21,21],'One unit represents one kilometer.',({point,X,Y,txt})=>{
    point(2,3);point(2,9);txt('Clinic (2, 3)',X(2)+9,Y(3)-7,14);txt('School (2, 9)',X(2)+9,Y(9)-7,14);
  });
  balls(8,'GYGWGGYWGY','One ball is drawn at random.');
  linePlot(9,'Delivery cost',[[0,20],[4,60]],[0,6,0,80,36,2.3,10],'The cost follows a linear rule.',[[0,20],[6,80]]);
  diagram(10,'Interior angles','Irregular pentagon with successive angles 90, 105, 115, 110 degrees and x.','',({region,path,txt})=>{
    // Exterior turns of 75, 65, 70 and 60 degrees close the shape.
    const B=[220,183],C=polar(...B,96,75),D=polar(...C,94,140),E=polar(...D,114,210);
    region([[E[0],183],B,C,D,E]);path([[E[0],168],[E[0]+15,168],[E[0]+15,183]]);
    txt('90°',96,163);txt('105°',176,165);txt('115°',197,99);txt('110°',154,64);txt('x',91,100,19,rust);
  },202);
  plane(11,'Circle on a grid','Center (3, -2), radius 4',[-2,8,-7,3,20,20],'Center (3, -2). Radius 4 units.',({X,Y,point,oval,path})=>{
    oval(X(3),Y(-2),80,80,null,teal);point(3,-2);path([[X(3),Y(-2)],[X(7),Y(-2)]],rust,3);
  });
  overlap(14,60,'Morning','Afternoon',34,25,13,'Class schedule preferences');
  table(15,'Supply budget',['Item','Amount'],[['Limit','PHP 500'],['Already spent','PHP 100'],['Each notebook','PHP 40']],'Let n be the number of notebooks.');
  series(16,'Weekly savings goal (PHP)',[100,140,180,220,'?'],'The goal increases by PHP 40 each week.');
  function mapping(n,pairs){
    const inputs=[...new Set(pairs.map(v=>v[0]))];
    diagram(n,'Relation',pairs.map(v=>'('+v.join(', ')+')').join(', '),'',({disc,txt,arrow})=>{
      txt('x',70,24);txt('y',240,24);
      const y=i=>60+i*51;
      for(let [i,[x,v]] of pairs.entries()){
        const from=y(inputs.indexOf(x))+(inputs.length===2?23:0);
        arrow(99,from,221,y(i),teal);
        disc(75,from,19,navy);txt(String(x),70,from+6,17,white);
        disc(245,y(i),19,navy);txt(String(v),240,y(i)+6,17,white);
      }
    },192);
  }
  mapping(17,[[1,2],[2,4],[3,6]]);
  arcQuestion(18,80,true);
  diagram(19,'Parallelogram','Adjacent interior angles are 65 degrees and an unknown angle.','',({region,arc,path,txt})=>{
    const x=48,y=145,s=polar(x,y,126,65);
    region([[x,y],[x+169,y],[s[0]+169,s[1]],s]);
    path(arc(x,y,30,0,65));path(arc(x+169,y,28,65,180));txt('65°',84,123);txt('?',188,112,19,rust);
  });
  function elevation(n,title,angle,base,height,foot,kind){
    const w=Math.min(202,157/Math.tan(angle*Math.PI/180)),h=w*Math.tan(angle*Math.PI/180);
    const x=kind==='light'?100:60,y=h+36,r=x+w;
    diagram(n,title,[angle+' degree elevation',base,height].filter(Boolean).join(', '),foot,({path,box,disc,arc,txt})=>{
      if(kind==='tree'){box(r-5,y-h,10,h,earth);disc(r,y-h+21,21,leaf);disc(r-11,y-h+32,18,leaf);disc(r+10,y-h+32,17,leaf)}
      if(kind==='window'){box(r,y-h-27,45,h+27,stone);box(r,y-h-12,25,24,gold)}
      if(kind==='light'){disc(r,y-h,12,gold);disc(x,y,5,ink);txt('Eye level',14,y+5,13)}
      path([[x,y],[r,y],[r,y-h]],navy,3);path([[x,y],[r,y-h]],rust,2.5);
      path([[r-11,y],[r-11,y-11],[r,y-11]]);
      path(arc(x,y,34,0,angle),teal);txt(angle+'°',x+52,y-9,15);
      txt(base,x+w/2-base.length*4,y+25);txt(height,r+10,y-h/2+4,16,kind==='window'?white:ink);
    },y+39);
  }
  elevation(20,'Tree and shadow',45,'10 m','?','Sun angle 45 degrees. Use tan 45 degrees = 1.','tree');
  table(21,'Tricycle fare card',['Charge','Rate'],[['Base fare','PHP 15'],['Per kilometer','PHP 8']],'k is the distance traveled in kilometers.');
  series(22,'Sari-sari store customers',[4,6,4,8,4],'Daily counts over five days.');
  table(23,'Assessment report',['Measure','Result'],[['Percentile rank','90th']]);
  overlap(24,40,'Mathematics','Science',23,18,8,'Subjects learners like');
  diagram(25,'One roll','A fair six-sided die. Each face has an equal chance.','Roll the fair six-sided die once.',({region,disc})=>{
    region('86,43 171,58 171,144 86,129',white);region('171,58 224,29 224,115 171,144',mint);region('86,43 139,14 224,29 171,58',cream);
    for(const [x,y] of [[106,69],[129,94],[152,119],[151,36],[184,75],[211,103]])disc(x,y,6,navy);
  });
  diagram(26,'Playground boundary','Closed outline with five straight edges.','',({region})=>region('41,79 134,15 272,51 235,144 70,143'));
  table(27,'Cell count model',['Time','Count'],[['Start','1 cell'],['Each hour','Doubles'],['After 5 hours','?']]);
  diagram(28,'Elevator position','The car is on floor minus five. Ground is zero.','',({box,txt})=>{
    for(let i=0;i<=5;i++){let y=6+29*i;box(76,y,104,27,i===5?teal:white);txt(i===0?'0':'-'+i,118,y+19,15,i===5?white:navy);if(i===0||i===5)txt(i?'Elevator':'Ground',192,y+19)}
  },185);
  table(29,'Restaurant menu',['Choose one','Options'],[['Rice meal','A, B, C'],['Drink','1, 2']],'Choose one meal and one drink.');
  diagram(30,'Identical pens','Three pens cost PHP 45. Price for five unknown.','Same price per pen.',({box,poly,txt})=>{
    for(let i=0;i<2;i++){
      for(let j=0;j<3+2*i;j++){const x=19+30*j,y=11+77*i;box(x,y,10,48,teal);box(x,y+6,10,4,gold);poly([[x,y+48],[x+10,y+48],[x+5,y+59]],navy)}
      txt(i?'5 pens: ?':'3 pens: PHP 45',169,47+77*i,16);
    }
  });
  series(31,'Coin toss record',[...'HTHHTTHTHH'],'H = heads, T = tails.',5);

  function bars(n,title,unit,labels,values,max,step){
    diagram(n,title,unit+'. '+labels.map((s,i)=>s+' '+values[i]).join(', '),'',({box,txt})=>{
      txt(unit,12,22);
      const y=v=>191-v*144/max;
      for(let i=0;i<=max;i+=step){
        box(39,y(i),272,1,i===0?navy:'#AEC4D1');txt(String(i),9,y(i)+5,13);
      }
      const w=270/values.length;
      values.forEach((v,i)=>{
        const x=39+w*(i+.5);
        box(x-w*.28,y(v),w*.56,191-y(v),teal);
        txt(String(v),x-9,y(v)-7,16);txt(labels[i],x-labels[i].length*4,213,14);
      });
    },228);
  }
  bars(32,'Daily clinic visits','Visits',['Mon','Tue','Wed','Thu'],[12,18,15,20],20,5);
  series(33,'Quiz scores',[6,7,7,8,12],'One score per learner.');
  function wall(n,ladder){
    const w=ladder?65:114,h=ladder?156:152,x=106,y=182;
    diagram(n,ladder?'Ladder against a wall':'Rope tied to a pole',ladder?'Foot 5 m from wall, top 12 m high. Unknown ladder length.':'Rope 10 m, attachment 8 m above ground, horizontal distance unknown.','',({box,txt,path})=>{
      box(x-14,9,14,y-9,stone);box(31,y,258,6,earth);
      path([[x,y-14],[x+14,y-14],[x+14,y]]);
      path([[x,y-h],[x+w,y]],rust,4);
      if(ladder){
        path([[x+11,y-h],[x+w+11,y]],rust,3);
        for(let j=1;j<10;j++)path([[x+w*j/10,y-h+h*j/10],[x+w*j/10+11,y-h+h*j/10]],rust,2);
      }
      txt(ladder?'12 m':'8 m',42,108);txt(ladder?'?':'10 m',x+w*.56+19,99,17);
      txt(ladder?'5 m':'?',x+w/2-10,209);
    },219);
  }
  wall(35,true);
  diagram(36,'Road map','Straight road extending indefinitely in both directions','',({box,arrow})=>{
    box(0,36,320,63,stone);arrow(160,67,4,67,white,4);arrow(160,67,316,67,white,4);
  },135);
  gardens(37,'Square garden',136,136,'?','','144 m²','Area: 144 square meters.');
  table(38,'Town temperatures',['Town','Temperature'],[['A','-4 °C'],['B','2 °C'],['C','-1 °C'],['D','0 °C']]);
  function vertices(n,title,points,caption){
    const Xmax=Math.max(...points.map(v=>v[0]))+1,Ymax=Math.max(...points.map(v=>v[1]))+1;
    const step=Math.min(39,Math.floor(233/Xmax),Math.floor(200/Ymax));
    const labels=points.map(([x,y],i)=>'ABCD'[i]+'('+x+', '+y+')');
    plane(n,title,labels.join(', '),[0,Xmax,0,Ymax,step,step],labels.join('   ')+(caption?'   '+caption:''),({point,route,txt,X,Y})=>{
      route(points,points.length>2);
      points.forEach(([x,y],i)=>{point(x,y);txt('ABCD'[i],X(x)+6,Y(y)-7,14)});
    });
  }
  vertices(39,'Triangular garden',[[0,0],[4,0],[0,3]]);
  table(40,'Family budget',['Item','Pesos'],[['Available','3,500'],['Food','1,200'],['Bills','850'],['Remaining','?']]);

  // Set B
  table(41,'Vendor order',['Notebooks','Order details'],[['Quantity','n'],['Unit price','PHP 35'],['Delivery','PHP 60 once']]);
  series(42,'Fair die  /  Roll record',[2,3,5,6,1,2,3,4,5,5,6,3],'Results in order of the 12 rolls.',6);
  arcQuestion(43,110,false);
  table(44,'Freezer log',['Stage','Reading'],[['Start','-6 °C'],['Rise','11 °C'],['End','?']]);
  diagram(45,'Beam of light','A beam starting at the pointer and continuing in one direction','',({box,disc,arrow,txt})=>{
    box(17,49,86,31,navy);box(94,53,19,23,stone);disc(113,64,5,rust);arrow(114,64,304,64,rust,4);txt('Source',32,106);txt('Light',200,43);
  },128);
  series(46,'Seedlings planted each week',[3,6,12,24,'?'],'The same pattern continues.');
  series(47,'Daily transport costs (PHP)',[30,40,50,40,40]);
  plane(48,'Straight footbridge','Endpoints A(-4, 2) and B(6, 2)',[-5,7,0,5,20,20],'A(-4, 2) and B(6, 2)',({point,route,txt,X,Y})=>{
    route([[-4,2],[6,2]]);for(const x of [-4,6]){point(x,2);txt(x<0?'A':'B',X(x)-6,Y(2)-11)}
  });
  wall(49,false);
  diagram(51,'Sales posts  /  Units sold','Both charts rise from 100 units to 110. Chart A starts at 0. Chart B starts at 99.','',({box,txt})=>{
    for(let i of [0,1]){
      const x=i*159+3,min=i?99:0,y=v=>180-(v-min)/(110-min)*127;
      box(x,4,155,212,white);txt('Chart '+(i?'B':'A'),x+48,24);
      for(const v of (i?[99,105,110]:[0,55,110])){
        txt(String(v),x+4,y(v)+4,12);box(x+31,y(v),119,1,v===min?navy:'#BDCBD5');
      }
      for(let j=0;j<2;j++){
        const v=100+10*j,a=x+43+j*57;
        box(a,y(v),37,180-y(v),teal);txt(String(v),a+6,y(v)-7,14);txt(j?'Later':'First',a+3,201,13);
      }
    }
  },222);
  table(52,'Store balance sheet',['Entry','Balance'],[['Debt A','-PHP 25.50'],['Debt B','-PHP 18.75']]);
  overlap(53,50,'Vegetables','Fish',28,20,12,'Purchases in a survey');
  plane(54,'Straight line','Slope 3 and y-intercept -2',[-1,3,-5,7,17,17],'Slope 3. The y-intercept is -2.',({route,point})=>{
    route([[-1,-5],[3,7]]);point(0,-2);
  });
  diagram(57,'Regular tile','Regular hexagon with one unknown interior angle.','',({region,path,arc,txt})=>{
    region(Array.from({length:6},(_,i)=>polar(160,97,90,i*60)));
    path(arc(70,97,29,-60,60),rust,3);txt('?',106,104,20,rust);
  },194);
  function trig(n,width,height,opposite,adjacent,hyp){
    diagram(n,'Right triangle','Angle theta opposite '+opposite+'. Hypotenuse '+hyp+(adjacent?'. Remaining side '+adjacent:''),'',({region,txt,arc,path})=>{
      const x=39,y=height+42,r=x+width;
      region([[x,y],[r,y],[r,42]]);
      path([[r-12,y],[r-12,y-12],[r,y-12]]);
      path(arc(x,y,48,0,Math.atan2(height,width)*180/Math.PI),teal);
      txt('θ',x+62,y-3,15,rust);txt(hyp,x+width*.5-26,y-height*.5-17);
      if(adjacent)txt(adjacent,x+width/2-15,y+26);txt(opposite,r+6,y-height/2+4);
    },height+80);
  }
  trig(58,216,63,'7 cm','24 cm','25 cm');
  diagram(59,'Straight trail (km)','Two hikers at -7 km and +2 km.','',({path,txt,disc})=>{
    path('15,74 305,74');for(let j=-8;j<=3;j++){
      const x=28+(j+8)*24;path([[x,68],[x,81]]);txt(String(j),x-(j<0?8:4),99,13);
      if(j===-7||j===2){disc(x,74,6,rust);txt('Hiker',x-19,49,14)}
    }
  },119);
  diagram(60,'Two fair coin tosses','Two trials, neither outcome known.','Toss one fair coin twice.',({oval,txt})=>{
    for(const x of [83,235]){oval(x,58,40,40,gold,earth);txt('?',x-8,67,26);txt(x===83?'Toss 1':'Toss 2',x-23,125)}
  },140);
  table(61,'Class scores',['Class','Scores'],[['A','79, 80, 81'],['B','60, 80, 100']],'Both classes have a mean of 80.');
  mapping(62,[[1,4],[1,6],[2,8]]);
  elevation(64,'Window above level ground',30,'12 m','?','Use 0.577 for tan 30 degrees.','window');
  linePlot(65,'Line through two points',[[2,5],[6,13]],[0,8,0,16,26,13,2],'',[[0,1],[7.5,16]]);
  series(66,'Commute times (minutes)',[10,15,10,20,15,10]);
  diagram(67,'News graphic','Reported cases up. An upward arrow is the only graphic.','',({box,txt,arrow})=>{
    box(0,0,320,130,navy);txt('REPORTED',18,48,23,white);txt('CASES UP',18,86,25,gold);arrow(178,106,288,22,gold,11);
  },130);
  diagram(68,'Choose one from each row','Four shirts, three pairs of pants and two pairs of shoes.','',({poly,txt,oval})=>{
    for(let i=0;i<4;i++){
      const x=120+i*52,c=[teal,rust,blue,stone][i];
      poly([[x-18,21],[x-6,11],[x,17],[x+6,11],[x+18,21],[x+13,32],[x+10,29],[x+10,50],[x-10,50],[x-10,29],[x-13,32]],c);
      if(i<3)poly([[x-14,67],[x+14,67],[x+16,110],[x+3,110],[x,83],[x-3,110],[x-16,110]],c);
      if(i<2)for(let d of [-9,9])oval(x+d,144,7,15,c);
    }
    txt('Shirts',14,36);txt('Pants',14,92);txt('Shoes',14,150);
  },174);
  vertices(69,'Floor plan',[[1,1],[6,1],[6,5],[1,5]]);
  table(70,'Same task',['Workers','Days'],[['4','12'],['6','?']],'All workers have the same constant work rate.');
  table(71,'Snack stall',['Item','Amount'],[['Each snack sold','PHP 50'],['Supplies','PHP 120'],['Snacks sold','s']],'E represents net earnings.');
  diagram(73,'Storage cube','Volume 216 cubic centimeters. Unknown edge.','',({region,txt})=>{
    region('76,53 187,53 187,164 76,164',white);region('187,53 245,15 245,126 187,164',sea);region('76,53 134,15 245,15 187,53');
    txt('216 cm³',98,115,16);txt('?',124,187,18,rust);
  },198);
  gardens(74,'Rectangular garden',161,93,'(x + 4) m','(x + 2) m','');
  diagram(76,'Ordered test scores','Four equal groups of observations separated by Q1, Q2 and Q3.','Scores are arranged from lowest to highest.',({box,txt,path})=>{
    for(let i=0;i<4;i++){box(12+i*74,54,72,44,teal);txt('Group '+(i+1),20+i*74,81,14,white)}
    for(let i=1;i<4;i++){const x=11+i*74;path([[x,41],[x,105]]);txt('Q'+i,x-11,32)}
  },119);
  diagram(77,'Square pyramid','Base edges 6 cm each. Perpendicular height 9 cm.','',({region,path,txt})=>{
    region('58,176 120,132 262,132 200,176',mint);
    for(let p of [[58,176],[120,132],[262,132],[200,176]])path([[160,13],p],navy,2);
    for(let y=13;y<153;y+=10)path([[160,y],[160,y+6]],rust,2);
    path('160,142 172,142 172,154 160,154',rust);
    path('79,100 160,100',rust,1.5);
    txt('9 cm',36,105,15,rust);txt('6 cm',105,201);txt('6 cm',239,170);
  },212);
  table(78,'Club membership',['Set','Members'],[['ALS club M','Ana, Ben, Cora, Dino'],['Study group G','Ben, Dino']]);
  gardens(79,'Rectangle',174,105,'(x + 2) m','?','x² + 5x + 6','Area in square meters. Use x > 0.');
  gardens(80,'Classroom',186,124,'9 m','6 m','','',true);

  // Set C
  table(81,'Motorcycle  /  Same route',['Speed','Travel time'],[['40 km/h','5 hours'],['50 km/h','?']]);
  series(82,'Sorted scores',[2,4,6,8,10,12,14],'Use the median of each half. Exclude the overall median.');
  diagram(83,'Four-digit PIN','Four empty digit slots. Digits 0 to 9 can repeat.','Use digits 0 through 9. Repeats are allowed.',({box,txt})=>{
    for(let i=0;i<4;i++){let x=21+i*71;box(x,16,61,71,navy);box(x+3,19,55,65,white);txt('?',x+23,61,24)}
  },101);
  table(84,'Delivery earnings',['Day','Change'],[['Monday','Gain PHP 400'],['Tuesday','Loss PHP 150'],['Wednesday','Gain PHP 275']]);
  diagram(86,'Tabletop','Two marked corners joined by one straight edge of a rectangular table.','',({region,path,disc,txt})=>{
    region('44,40 276,40 276,146 44,146',cream);path('44,40 276,40',rust,5);
    for(const x of [44,276]){disc(x,40,6,navy);txt(x===44?'A':'B',x-5,25)}
  });
  trig(87,184,138,'9 cm','','15 cm');
  table(89,'Two sets',['Set','Rule'],[['X','Even, 2 to 10'],['Y','Multiples of 3']],'Y uses the numbers from 1 to 12.');
  plane(91,'Location map','Water station (-3, -2) and relief center (5, 4)',[-4,6,-3,5,23,23],'Water station (-3, -2). Relief center (5, 4).',({point,txt,X,Y})=>{
    point(-3,-2);point(5,4);txt('Water station',X(-3)+7,Y(-2)-7,13);txt('Relief center',X(5)-86,Y(4)-7,13);
  });
  balls(93,'RBBRBBRBRB','Draw two balls without replacement.');
  diagram(94,'Triangular logos','Corresponding sides 3, 4, 5 and 6, 8, 10. Corresponding angles match.','Corresponding angles are equal.',({region,path,txt})=>{
    for(let i of [1,2]){
      const x=i===1?26:147,y=155,w=i*72,h=i*54;
      region([[x,y],[x+w,y],[x,y-h]]);path([[x,y-10],[x+10,y-10],[x+10,y]]);
      txt(String(i*3),x-17,y-h/2);txt(String(i*4),x+w/2-4,y+22);txt(String(i*5),x+w/2+6,y-h/2-8);
    }
  },190);
  overlap(95,40,'Smartphone','Laptop',30,16,9,'Device use');
  diagram(96,'Rhombus','The full horizontal diagonal is 24 cm. The full vertical diagonal is 10 cm.','',({region,path,txt})=>{
    region('30,94 150,44 270,94 150,144');
    path('30,94 270,94',teal);path('150,44 150,144',teal);
    path('30,35 30,25 270,25 270,35');txt('24 cm',130,19);
    path('275,44 284,44 284,144 275,144');txt('10 cm',252,166);
  },180);
  diagram(97,'Calculator display','0.272727... with 27 repeating forever','The digits 27 repeat forever.',({box,txt})=>{
    box(28,12,264,139,navy);box(42,27,236,53,mint);txt('0.272727...',89,64,30);
    for(let i=0;i<5;i++)for(let j=0;j<2;j++)box(43+48*i,90+26*j,40,19,i===4?gold:white);
  });
  plane(98,'Diameter endpoints','Diameter from (-2, 4) to (4, 4)',[-3,5,0,8,24,24],'Endpoints (-2, 4) and (4, 4).',({X,Y,oval,route,point})=>{
    oval(X(1),Y(4),72,72,null,navy);route([[-2,4],[4,4]]);point(-2,4);point(4,4);
  });
  table(100,'Ages of learners',['Age','Frequency'],[['15','2'],['16','5'],['17','4'],['18','3']]);
  table(103,'Monthly internet plan',['Charge','Amount'],[['Base plan','PHP 350'],['Per extra GB','PHP 25'],['Family limit','PHP 550']]);
  series(104,'Five scores',[8,9,10,11,12]);
  linePlot(105,'Two points on a line',[[1,4],[3,8]],[0,5,0,12,36,17],'',[[0,2],[5,12]]);
  elevation(106,'Rescue team sight line',60,'?','15 m','The light is 15 m above eye level. Use 1.732 for tan 60 degrees.','light');
  plane(107,'Emergency team grid','P(1, 1) and Q(4, 5)',[0,6,0,6,32,32],'Each unit is one meter.',({route,point,txt,X,Y})=>{
    route([[1,1],[4,5]]);point(1,1);point(4,5);txt('P(1, 1)',X(1)+9,Y(1)+7);txt('Q(4, 5)',X(4)-57,Y(5)-7);
  });
  table(108,'Water dispenser',['Hours (x)','Liters (y)'],[['1','?'],['2','?'],['3','?']],'Rule: y = 5x. Only the listed hours are allowed.');
  diagram(109,'Spherical decoration','Radius from the center to the surface is 3 cm.','Use pi = 3.14.',({oval,path,disc,txt})=>{
    oval(160,102,85,85,mint,navy);oval(160,102,85,21,null,teal);
    path('160,102 245,102',rust,3);disc(160,102,4,navy);txt('3 cm',176,95);
  },202);
  vertices(110,'Quadrilateral',[[0,0],[4,0],[4,3],[0,3]]);
  table(112,'Taxi fare model',['Variable','Meaning'],[['x','Kilometers'],['y','Fare in pesos']],'Fare rule: y = 12x + 40.');
  bars(114,'Daily shop sales','Pesos',['Day 1','Day 2','Day 3','Day 4','Day 5'],[200,220,230,250,600],600,150);
  bars(115,'Attendance doubled!','Learners',['Before','After'],[24,30],30,6);
  diagram(116,'Intersecting chords','Angle x opens toward the 70 degree arc. Its vertical opposite intercepts the 130 degree arc.','',({arc,oval,path,txt})=>{
    const point=a=>polar(160,118,99,a);
    const [a,b,c,d]=[35,115,245,325].map(point);
    const ix=a[0]+(118-a[1])*(c[0]-a[0])/(c[1]-a[1]);
    oval(160,118,99,99,white,navy);
    path([a,c],navy,2.5);path([b,d],navy,2.5);
    path(arc(160,118,99,-35,35),rust,5);path(arc(160,118,99,115,245),teal,5);
    path(arc(ix,118,18,-50,50),rust,2.5);txt('x',ix+24,123,19,rust);
    txt('70°',269,123,16,rust);txt('130°',12,123,16,teal);
  },235);
  series(117,'Complete population',[2,4,6]);
  table(118,'Weekly savings',['Schedule','Amount'],[['Week 1','PHP 80'],['Increase per week','PHP 25'],['Week 6 alone','?']]);
  table(119,'Two ALS program surveys',['Program','Participants'],[['A','30 learners'],['B','3 student leaders']],'A selected learners at random. B asked only the three leaders.');
  table(120,'Coin experiment',['Outcome','Count'],[['Heads','17'],['Tails','13']],'Total tosses: 30.');
  return figures;
})();

// Retain the illustration (or text-only stimulus) used by pre-update snapshots.
((figures)=>{
  function register(id,height,stimulus,description,draw){
    const old=figures.get(id);
    figures.set(id,{width:320,height,description,previous:{stimulus,figure:old},draw:g=>draw(g,old)});
  }
  // Each option names a fixed panel so shuffling does not move a plotted line.
  function drawGraphs(g,lines){
    const line=(x,y,u,v,stroke,weight=2)=>g.path([[x,y],[u,v]],{stroke,weight});
    lines.forEach(([slope,b],i)=>{
      const x=80+160*(i%2), y=113+151*Math.floor(i/2);
      g.box(x-74,y-75,148,148,'#ffffff');
      g.label('Graph '+(i+1),x-63,y-59,13,true,'#153456');
      for(let j=-5;j<=5;j++){
        const color=j===0?'#253f54':'#c4d4dd';
        line(x+10*j,y-50,x+10*j,y+50,color);
        line(x-50,y+10*j,x+50,y+10*j,color);
      }
      for(const [t,dx,dy,size] of [['x',54,4,12],['y',4,-54,12],['0',-10,12,10],['5',46,13,11],['5',-10,-40,11],['−5',-17,62,11]])
        g.label(t,x+dx,y+dy,size,false,'#153456');
      line(x+10*(-5-b)/slope,y+50,x+10*(5-b)/slope,y-50,'#b44019',3);
      for(const u of [0,1]){
        const v=slope*u+b;
        g.path(Array.from({length:24},(_,k)=>[x+10*u+3.2*Math.cos(k*Math.PI/12),y-10*v+3.2*Math.sin(k*Math.PI/12)]),{closed:true,fill:'#073f56'});
      }
    });
  }
  register('LS3-JHS-054',345,"A straight line has slope 3 and y-intercept −2.","Four lines are shown. Graph 1 passes through (0, 2) and (1, 5). Graph 2 passes through (0, −2) and (1, −5). Graph 3 passes through (0, −2) and (1, 1). Graph 4 passes through (0, 2) and (1, −1).",(g)=>{
    g.box(0,0,320,345,"#eff6fa");
    g.box(0,0,320,32,"#153456");
    g.label("Each grid square is 1 unit",10,22,15,true,"#ffffff");
    drawGraphs(g,[[3,2],[-3,-2],[3,-2],[-3,2]]);
  });
  register('LS3-JHS-105',345,"A line passes through (1, 4) and (3, 8).","Four lines are shown. Graph 1 passes through (0, −2) and (1, 0). Graph 2 passes through (0, 2) and (1, 4). Graph 3 passes through (0, 2) and (1, 0). Graph 4 passes through (0, −2) and (1, −4).",(g)=>{
    g.box(0,0,320,345,"#eff6fa");
    g.box(0,0,320,32,"#153456");
    g.label("Each grid square is 1 unit",10,22,15,true,"#ffffff");
    drawGraphs(g,[[2,-2],[2,2],[-2,2],[-2,-2]]);
  });
})(globalThis.ls3MathFigures);

// Set D • Original math diagrams and simulated records for offline practice.
(function(){
 const ink='#143653',teal='#087263',sky='#eaf4fa',white='#ffffff',mint='#d4f0e6',gold='#ffd36c',rust='#903f28'
 const figures=globalThis.ls3MathFigures
 function add(n,height,title,paint){
  figures.set('LS3-JHS-'+n,{width:320,height,description:descriptions[n],draw(g){
   const B=(x,y,w,h,c=white)=>g.box(x,y,w,h,c)
   const T=(text,x,y,z=15,b=false,c=ink)=>g.label(text,x,y,z,b,c)
   const F=(points,fill)=>g.path(points,{fill,closed:true})
   B(0,0,320,height,sky);B(0,0,320,34,ink);T(title,12,23,16,true,white)
   paint(B,T,F)
  }})
 }
 const descriptions={
  "134": "Four graphs use one unit per grid square. Graph 1 passes through (0, 1) and (1, 3), 2 through (0, −1) and (1, −3), 3 through (0, 1) and (1, −1), 4 through (0, −1) and (1, 1).",
  "137": "A straight line passes through P(−2, 4) and Q(4, 1).",
  "140": "A triangular sail and its model have corresponding lengths in centimeters. The bases measure 20 and 5, the upright sides 48 and 12, and the sloping sides 52 and 13, respectively.",
  "143": "A right triangular brace has vertical side 12 cm, horizontal side 5 cm and sloping side 13 cm. Angle P is between the horizontal and sloping sides.",
  "144": "A straight sight line from ground point A to the top of a vertical mast makes a 35° angle with level ground. A is 20 m from the base. Use tan 35° ≈ 0.70.",
  "145": "A, B and C lie on a circle. The arc AB that does not contain C measures 136°.",
  "147": "A triangular plot has corners A(−2, 1), B(4, 1) and C(1, 5). Each grid square is one unit on each side.",
  "150": "Books borrowed per learner and frequency in learners are 0 books, 3 learners; 1 book, 8 learners; 2 books, 6 learners; 3 books, 2 learners.",
  "151": "A post says “Orders tripled!” Its bars start at 30 orders. Week 1 ends at 40 and Week 2 at 60.",
  "159": "Right triangle RST has a right angle at S. RS is 8 cm, ST is 15 cm and RT is 17 cm."
}



 const line=(F,x,y,u,v,c=ink,w=2)=>{const d=Math.hypot(u-x,v-y),a=w*(y-v)/(2*d),b=w*(u-x)/(2*d);F([[x+a,y+b],[u+a,v+b],[u-a,v-b],[x-a,y-b]],c)}
 const circle=(F,x,y,r,c=ink)=>F(Array.from({length:64},(_,i)=>[x+r*Math.cos(i*Math.PI/32),y+r*Math.sin(i*Math.PI/32)]),c)
 function grid(B,T,x,y,k,l,r,b,t,offset=k===24?6:-13){
 B(x-k*l,y-k*t,(l+r)*k,(b+t)*k)
 for(let j=-l;j<=r;j++)B(x+j*k-.6,y-k*t,j?1:2,(t+b)*k,j?'#bacbd6':ink)
 for(let j=-b;j<=t;j++)B(x-k*l,y-j*k-.6,(l+r)*k,j?1:2,j?'#bacbd6':ink)
 T('x',x+k*r+4,y+5,13,true);T('y',x+offset,y-k*t+13,13,true)
 }
 add(134,342,'One square = 1 unit on each axis',(B,T,F)=>{
 for(let i=0;i<4;i++){
 let x=80+160*(i%2),y=121+150*Math.floor(i/2),m=[2,-2,-2,2][i],b=[1,-1,1,-1][i]
 grid(B,T,x,y,14,4,4,4,4,m>0?-13:5)
 T('Graph '+(i+1),x-30,y-65,14,true)
 line(F,x+14*(-4-b)/m,y+56,x+14*(4-b)/m,y-56,teal,3)
 for(let j=0;j<=1;j++)circle(F,x+14*j,y-14*(m*j+b),4)
 }
 })
 add(137,233,'Line through P and Q',(B,T,F)=>{
 grid(B,T,132,185,24,4,6,1,5)
 line(F,36,65,276,185,teal,3)
 circle(F,84,89,4);circle(F,228,161,4)
 B(77,57,76,23);T('P (−2, 4)',81,74,15,true)
 B(209,129,66,23);T('Q (4, 1)',214,146,15,true)
 })
 function table(B,T,rows,x){
 rows.forEach((r,i)=>r.forEach((v,j)=>{B(x[j],43+i*33,x[j+1]-x[j]-2,31,i?white:mint);T(v,x[j]+8,64+i*33,15,!i)}))
 }
 add(140,182,'Corresponding lengths in cm',(B,T)=>{
 table(B,T,[['Side','Sail','Model'],['Base','20','5'],['Upright','48','12'],['Sloping','52','13']],[9,141,220,313])
 })
 add(143,257,'Triangular brace',(B,T,F)=>{
 const a=120,b=192,y=224.8
 F([[a,y],[b,y],[b,52]],ink);F([[a+4,y-2],[b-2,y-2],[b-2,62]],white)
 B(b-14,y-14,14,2,ink);B(b-14,y-14,2,14,ink)
 T('P',101,230,17,true);T('5 cm',136,245);T('12 cm',204,144);T('13 cm',89,130)
 })
 add(144,253,'Sight line to the top of a mast',(B,T,F)=>{
 F([[45,188],[239,188],[239,52]],white);line(F,45,188,239,52,teal,3)
 B(26,187,246,3,ink);B(237,50,4,139,ink);B(224,174,15,2,ink);B(224,174,2,14,ink)
 T('Mast',247,116,15,true);T('A',33,207,16,true);T('20 m',128,210,16,true)
 T('35°',102,171,16,true);T('Use tan 35° ≈ 0.70',88,238,16,true)
 })
 add(145,244,'Points on a circle',(B,T,F)=>{
 const x=160,y=133,r=77,a=r*Math.sin(68*Math.PI/180),b=r*Math.cos(68*Math.PI/180)
 circle(F,x,y,r+1);circle(F,x,y,r-1,white)
 for(let k of [-1,1]){line(F,x,y-r,x+k*a,y+b,teal,3);circle(F,x+k*a,y+b,4);T(k<0?'A':'B',x+k*(a+12)-5,y+b+8,16,true)}
 circle(F,x,y-r,4);T('C',154,49,15,true);T('Arc AB = 136°',108,233,15,true)
 })
 add(147,235,'Plot map • One unit per square',(B,T,F)=>{
 grid(B,T,133,192,23,4,6,1,6)
 const pts=[[87,169],[225,169],[156,77]]
 pts.forEach(([x,y],i)=>{line(F,x,y,...pts[(i+1)%3],teal,2);circle(F,x,y,4)})
 T('A',71,175,16,true);T('B',233,175,16,true);T('C',166,74,16,true)
 T('0',117,208,13);T('1',152,208,13);T('1',119,164,13)
 })
 add(150,216,'Library borrowing record',(B,T)=>table(B,T,[['Books per learner','Learners'],['0','3'],['1','8'],['2','6'],['3','2']],[11,189,311]))
 add(151,233,'Posted claim • “Orders tripled!”',(B,T)=>{
 T('Orders',9,55,14,true)
 for(let j=0;j<4;j++){T(String(30+10*j),26,191-j*40,15);B(50,185-j*40,249,1,ink)}
 B(50,65,2,121,ink)
 B(80,145,68,40,teal);B(201,65,68,120,teal);T('40',104,136,15,true);T('60',225,57,15,true)
 T('Week 1',87,209,15,true);T('Week 2',208,209,15,true)
 })
 add(159,210,'Right triangle RST',(B,T,F)=>{
 F([[53,169],[263,169],[53,57]],white)
 line(F,53,169,263,169);line(F,53,169,53,57);line(F,53,57,263,169)
 B(53,156,14,2,ink);B(65,156,2,13,ink)
 T('R',34,57,16,true);T('S',34,176,16,true);T('T',271,175,16,true)
 T('15 cm',126,191);T('8 cm',9,118);T('17 cm',160,100)
 })
})();