/* Animated product screens. Sample records and rewards stay in this browser. */
import { meals, workouts } from './journey';

const darkSurfaces = new Map();
function darkSurface(color) {
 if (darkSurfaces.has(color)) return darkSurfaces.get(color);
 let surface = color;
 if (/^#[\da-f]{6}$/i.test(color)) {
  const rgb = [1, 3, 5].map(offset => Number.parseInt(color.slice(offset, offset + 2), 16));
  if (Math.min(...rgb) >= 126) {
   surface = `rgb(${rgb.map((channel, index) => Math.round(channel * .18 + [12, 18, 15][index])).join(',')})`;
  }
 }
 darkSurfaces.set(color, surface);
 return surface;
}

export const storyPaint={
 screen(name,state={},motion={}){
  const c=this.canvas||(this.canvas=document.createElement('canvas')),textureWidth=motion.textureWidth||512;if(c.width!==textureWidth){c.width=textureWidth;c.height=Math.round(textureWidth*1500/720);}
  const x=c.getContext('2d'),t=motion.time||0,entry=motion.entry??1,action=motion.action??1;
  const ease=v=>1-Math.pow(1-Math.max(0,Math.min(1,v)),3);
  const palettes={home:['#d6f46c','#24462e','#fafbef'],report:['#ffd0b8','#a63f12','#fff9f3'],eat:['#b9ed9b','#286036','#f5faef'],move:['#e3d4f6','#5a3a8a','#faf6ff'],habit:['#f8e3a0','#8a5f10','#fffaf0'],consult:['#bfe7e0','#1f6b62','#f2fbf9'],compare:['#cbdcf5','#2f5f8f','#f6f9ff']};
  const dark=motion.dark===true;
  const [lightAccent,lightDeep,lightPaper]=palettes[name]||palettes.home;
  const accent=dark?darkSurface(lightAccent):lightAccent,deep=dark?lightAccent:lightDeep;
  const paper=dark?'#17231c':lightPaper,ink=dark?'#eef5ea':'#203b2b',muted=dark?'#d4e1d5':'#465b49';
  const badgeFill=dark?'#2b4033':ink;
  const surface=color=>dark&&color!==ink&&color!==deep?darkSurface(color):color;
  x.setTransform(c.width/720,0,0,c.height/1500,0,0);x.globalAlpha=1;x.fillStyle=paper;x.fillRect(0,0,720,1500);
  c.screenText=[];
  const text=(s,a,b,size=24,color=ink,weight=400)=>{
   x.fillStyle=color;x.font=`${weight} ${size}px GobhiWork,Arial`;
   const opacity=x.globalAlpha;
   if(motion.captureText){const m=x.getTransform(),sx=720/c.width,sy=1500/c.height;c.screenText.push({text:String(s),x:a,y:b,size,color,weight,opacity,transform:[m.a*sx,m.b*sy,m.c*sx,m.d*sy,m.e*sx,m.f*sy]});}
   x.globalAlpha=opacity*(motion.textOpacity??1);x.fillText(s,a,b);x.globalAlpha=opacity;
  };
  const box=(a,b,w,h,r,color)=>{x.fillStyle=surface(color);x.beginPath();x.roundRect(a,b,w,h,r);x.fill();};
  const circle=(a,b,r,color)=>{x.fillStyle=surface(color);x.beginPath();x.arc(a,b,r,0,Math.PI*2);x.fill();};
  const line=y=>{x.strokeStyle=dark?'#9fb19c45':'#203b2b18';x.lineWidth=2;x.beginPath();x.moveTo(48,y);x.lineTo(672,y);x.stroke();};
  const panel=(delay,fn)=>{const e=ease((entry-delay)/(1-delay));x.save();x.globalAlpha=e;x.translate(0,(1-e)*45);fn(e);x.restore();};
  const badge=(s,a,b,w=175)=>{box(a,b,w,40,20,badgeFill);text(s,a+17,b+27,18,'#fffef5',600);};
  const subtitle=(s,y)=>text(s,48,y,24,muted,600);
  const heading=(a,b,sub)=>{text(a,48,222,64,ink,800);text(b,48,286,64,deep,800);subtitle(sub,337);};
  const growingCheck=(a,b,amount,color=deep)=>{const p=ease(amount);x.strokeStyle=color;x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(a,b);if(p<.34)x.lineTo(a+8*p/.34,b+8*p/.34);else{x.lineTo(a+8,b+8);const q=(p-.34)/.66;x.lineTo(a+8+15*q,b+8-18*q);}x.stroke();};
  const button=s=>{const foreground=dark?'#16211a':'#fffdf4';box(48,1248,624,76,38,deep);text(s,82,1296,28,foreground,800);text('\u2192',610+Math.sin(t*2)*4,1297,30,foreground);};
  const delight=motion.delight||{reveal:1,save:1,hasEvent:false,mapFrom:0};
  const sparkle=(a,b,r,color,opacity=1)=>{x.save();x.globalAlpha*=opacity;x.strokeStyle=color;x.lineWidth=2.5;x.beginPath();x.moveTo(a-r,b);x.lineTo(a+r,b);x.moveTo(a,b-r);x.lineTo(a,b+r);x.stroke();x.restore();};
  const flourish=(a,b)=>{if(motion.still||!delight.hasEvent||delight.save>=1)return;const p=delight.save;for(let i=0;i<7;i++){const angle=i*2.399,spread=18+p*58;sparkle(a+Math.cos(angle)*spread,b+Math.sin(angle)*spread,3+(i%2)*2,i%2?deep:'#b68a32',Math.sin(p*Math.PI)*.8);}};
  text('9:41',48,58,20,ink,600);[0,1,2].forEach(i=>box(608+i*9,48-i*4,5,10+i*4,1,ink));box(647,41,24,13,3,ink);
  text('PHOOL GOBHI',48,147,18,muted,600);circle(643,139,27,accent);text('G',631,149,25,deep,800);
  const first=state.reportSaved;
  const row=(py,label,value,done,delay)=>panel(delay,()=>{box(48,py,624,112,26,done?accent:surface('#eef0e2'));circle(100,py+56,26,done?'#fffdf4':surface('#dfe5cf'));if(done)growingCheck(88,py+56,delight.hasEvent?delight.save:1);text(label,148,py+49,19,muted,600);text(value,148,py+86,29,done?deep:ink,800);});
  const sampleTag=s=>text(s,48,1210,18,muted,600);
  const report=(a,b,w,h,r,day,value,sub)=>{box(a,b,w,h,r,accent);badge(day,a+26,b+26,Math.min(w-52,day.length*13+54));text('HbA1c',a+28,b+112,26,deep,800);text(value,a+28,b+h-112,value.length>5?66:96,deep,800);text(sub,a+28,b+h-58,20,deep,600);};
  if(name==='home'){
   heading('YOUR REPORT.','YOUR NEXT MOVE.','A plan for the weeks between tests.');
   row(382,'DAY 0','Add your lab report',first,0);
   row(520,'THIS WEEK','Plan meals and movement',state.foodSaved||state.strengthSaved,.1);
   row(658,'DAY 90','Line up your next report',state.compared,.2);
   text(first?'YOUR STARTING POINT IS SET.':'START WITH ONE WEEK.',48,880,27,deep,800);subtitle('Pick changes you can fit into your day.',934);subtitle('Review and adjust at your follow-up.',976);
   button(first?'Starting point set':'Start from your report');
  }else if(name==='report'){
   heading('START WITH','YOUR REPORT.','Set a starting point for follow-up.');
   panel(0,()=>{report(48,382,624,330,32,first?'DAY 0 · BASELINE SET':'DAY 0 · SAMPLE REPORT','6.1 %','3-month average · sample result');x.fillStyle=surface('#fffaf0');x.beginPath();x.roundRect(76,682,568,10,5);x.fill();circle(76+568*.46,687,11,deep);});
   row(742,'THIS WEEK','Plan one meal',first,.1);
   row(880,'MOVEMENT','Choose a routine',false,.2);
   row(1018,'FOLLOW-UP','Review what changed',false,.3);
   sampleTag('Sample result');button(first?'Starting point set':'Start from this report');
  }else if(name==='eat'){
   heading('PLAN YOUR','NEXT PLATE.','Choose a meal you already enjoy.');
   const meal=meals[state.meal||'dal'],mealDone=state.foodSaved&&state.loggedMeal===state.meal;
   panel(0,()=>{box(48,382,624,300,32,accent);badge('MEAL IDEA',76,410,150);text(meal.name,77,512,32,deep,800);subtitle('Sample serving',558);
    [['Protein',meal.protein],['Carbs',meal.carbs],['Fat',meal.fat]].forEach((a,i)=>{const px=76+i*190;box(px,586,172,70,20,surface('#fffaf0'));text(a[0],px+16,613,17,muted,600);text(a[1],px+16,644,26,deep,800);});
    if(mealDone){x.save();x.globalAlpha=ease(motion.mealSave??1);box(470,410,172,40,20,badgeFill);text('PICKED',489,437,17,'#fff8ef',600);growingCheck(606,430,motion.mealSave??1,'#fff8ef');x.restore();}
   });
   row(710,'PREP AHEAD',state.meal==='paneer'?'Chop the veg ahead':'Use leftover dal',mealDone,.12);
   row(848,'MAKE IT FIT',state.meal==='paneer'?'Get the paneer ready':'Add the sabzi you have',false,.2);
   panel(.3,()=>{text(mealDone?'ONE MEAL PLANNED.':'START WITH ONE MEAL.',48,1040,27,deep,800);subtitle('Pick a day to try it.',1094);});
   sampleTag('Sample meal idea');button(mealDone?'Meal picked':'Plan this meal');
  }else if(name==='move'){
   heading('MAKE TIME','TO MOVE.','Choose a routine that fits today.');
   const workout=workouts[state.workout||'home'];
   panel(0,()=>{box(48,382,624,196,30,state.strengthSaved?accent:surface('#ece4f6'));badge('SAMPLE ROUTINE',76,410,195);text(workout.title,77,504,32,deep,800);subtitle(workout.exercise,550);
    if(state.strengthSaved){circle(620,436,24,badgeFill);growingCheck(609,436,delight.hasEvent?delight.save:1,'#fff8ef');flourish(620,436);}
   });
   row(606,'AT HOME','Start with a chair',state.workout==='home',.12);
   row(744,'AT THE GYM','Ask for help with form',state.workout==='gym',.2);
   row(882,'SET ASIDE TIME','Pick a slot you can keep',false,.28);
   panel(.35,()=>{text(state.strengthSaved?'ROUTINE PICKED.':'START WHERE YOU ARE.',48,1060,27,deep,800);subtitle('Try the option that fits your day.',1114);});
   sampleTag('Sample routine');button(state.strengthSaved?'Routine picked':'Choose this routine');
  }else if(name==='habit'){
   heading('MISSED A DAY?','TRY A RESET.','Pick one thing for tomorrow.');
   panel(0,()=>{box(48,382,624,300,32,accent);badge('TOMORROW',76,410,150);text('Plan one lunch',77,540,56,deep,800);subtitle('Choose something easy to prep.',596);if(state.habitReset) growingCheck(597,624,1);});
   row(710,'PREP','Decide what’s for lunch',state.habitReset,.12);
   row(848,'RESTART','Start with the next meal',false,.2);
   sampleTag('Sample reset after a busy day');button(state.habitReset?'Reset picked':'Pick this reset');
  }else if(name==='consult'){
   heading('FIND THE','RIGHT PLAN.','Talk to the Phool Gobhi team.');
   [['YOUR WEEK','What fits your schedule?','Meals, movement and time','#ece4f6',150],['PLAN OPTIONS','Compare 30 and 90 days','Ask what support is available','#fbe9c7',182],['FOLLOW-UP','Talk to your doctor','Discuss your results and targets','#dcebb4',156]].forEach((c,i)=>{
    panel(i*.1,()=>{const y0=382+i*174;box(48,y0,624,150,30,i===0?accent:surface(c[3]));badge(c[0],76,y0+24,c[4]);text(c[1],77,y0+100,30,deep,800);text(c[2],77,y0+132,20,muted,600);});
   });
   panel(.35,()=>{text('GET A CLEAR NEXT STEP.',48,1000,27,deep,800);subtitle('Request a call to talk through the plans.',1054);});
   sampleTag('Plan introduction');button('Next: follow-up');
  }else if(name==='compare'){
   heading('DAY 90.','SIDE BY SIDE.','Your Day 90 test, lined up.');
   const showing=state.compared;
   panel(0,()=>{report(48,382,300,350,28,'DAY 0','6.1 %','sample');
    box(372,382,300,350,28,showing?accent:surface('#e9eddd'));badge('DAY 90',398,408,showing?150:150);text('HbA1c',400,494,26,deep,800);text('– . – %',400,606,70,deep,800);text(showing?'your result':'yours goes here',400,660,20,deep,600);});
   panel(.15,()=>{const g=Math.max(0,Math.min(1,motion.historyProgress??1));box(48,764,624,270,30,showing?surface('#dcebb4'):surface('#eef0e2'));
    text('IN BETWEEN',77,818,19,muted,600);
    ['Meals that fit your week','A routine you can repeat','A reset for busy days','Questions for your doctor'].forEach((l,i)=>{const arrive=ease(g*1.8-i*.2);x.save();x.globalAlpha=arrive;circle(92,866+i*48,12,showing?deep:surface('#cfd8bc'));text(l,120,874+i*48,26,ink,600);x.restore();});
   });
   text(showing?'READY TO REVIEW.':'READY FOR FOLLOW-UP.',48,1098,27,deep,800);subtitle(showing?'Talk through the next step with your doctor.':'Compare your results when you have them.',1146);sampleTag('Day 90 is blank in this sample');button(showing?'Back to your two reports':'Compare Day 0 and Day 90');
  }
  if(action<1&&motion.hasAction){x.save();x.globalAlpha=Math.sin(action*Math.PI);for(let i=0;i<10;i++){const a=i*2.399,rad=45+action*245;x.save();x.translate(360+Math.cos(a)*rad,1030+Math.sin(a)*rad*.48-action*80);x.rotate(a+action*3);box(-4,-8,8,16,2,[accent,deep,'#efb93e','#ed7a5b'][i%4]);x.restore();}x.restore();}
  line(1375);
  const tabs=[['⌂','Day 0'],['◐','Eat'],['↗','Move'],['↻','Habits'],['✦','Talk'],['◎','Day 90']],current={report:'Day 0',home:'Day 0',eat:'Eat',move:'Move',habit:'Habits',consult:'Talk',compare:'Day 90'}[name];
  tabs.forEach((a,i)=>{const center=720/tabs.length*(i+.5),px=center-14,selected=a[1]===current;if(selected)box(center-52,1388,104,49,24,accent);
   text(a[0],px,1424,34,selected?deep:muted);
   x.font='600 19px GobhiWork,Arial';const labelWidth=x.measureText(a[1]).width;text(a[1],center-labelWidth/2,1462,19,selected?deep:muted,600);
  });return c;
 },
 speech(){
  const canvas=document.createElement('canvas');
  canvas.width=1200;canvas.height=650;
  const context=canvas.getContext('2d');
  const center=canvas.width/2;
  context.textAlign='center';
  context.fillStyle='#24462e';
  context.font='800 64px GobhiWork,Arial';
  context.fillText('Your report. Your next move.',center,231,820);
  context.fillStyle='#425c46';
  context.font='600 46px GobhiWork,Arial';
  context.fillText('Make a plan for meals and movement.',center,311,820);
  context.fillStyle='#425c46';
  context.font='600 34px GobhiWork,Arial';
  context.fillText('Get back on track when life gets busy.',center,382,820);
  return canvas;
 },
 back(){const c=document.createElement('canvas');c.width=360;c.height=760;const x=c.getContext('2d');x.fillStyle='#314e3b';x.fillRect(0,0,360,760);x.fillStyle='#7b9271';x.textAlign='center';x.font='600 29px GobhiWork,Arial';x.fillText('G',180,418);x.font='400 12px GobhiWork,Arial';x.fillText('phool gobhi',180,455);return c;}
};
