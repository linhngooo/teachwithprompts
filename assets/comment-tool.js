(function(){
  const $=id=>document.getElementById(id);
  const data={
    reading:{
      strengths:['read{s} with growing fluency and expression','use{s} picture clues and context to figure out new words','retell{s} stories in the correct order','ask{s} thoughtful questions about what {sub} read{s}','enjoy{s} choosing books during independent reading'],
      next:['reading aloud at home for 10–15 minutes each night','stopping to check understanding after each page','sounding out longer words by breaking them into parts','finding evidence in the text to support {pos} answers','trying slightly more challenging books']
    },
    writing:{
      strengths:['share{s} creative, original ideas in {pos} writing','write{s} complete sentences with capital letters and periods','use{s} describing words to make writing interesting','organize{s} ideas with a clear beginning, middle and end','take{s} pride in revising {pos} work'],
      next:['adding more details to each sentence','checking spelling of high-frequency words','using transition words such as first, next and finally','rereading work aloud to catch mistakes','writing a few sentences at home each week, such as a short journal']
    },
    math:{
      strengths:['explain{s} {pos} thinking clearly when solving problems','{is} confident with addition and subtraction facts','use{s} drawings and models to solve word problems','keep{s} trying when a problem is challenging','work{s} carefully and check{s} {pos} answers'],
      next:['practicing math facts for a few minutes each day','reading word problems twice before solving','showing each step of {pos} work','using a number line or drawing to check answers','talking about math in daily life, such as counting change or measuring']
    },
    speaking:{
      strengths:['{is} becoming more confident speaking in English','listen{s} carefully and follow{s} classroom directions','use{s} new vocabulary in conversation','join{s} in songs, chants and partner talk','answer{s} questions in full sentences more often'],
      next:['speaking in full sentences instead of single words','practicing new vocabulary at home through songs or picture books','asking questions when {sub} {does} not understand','speaking a little louder so classmates can hear {obj}','taking more turns in group discussions']
    },
    behavior:{
      strengths:['{is} kind and respectful to classmates','follow{s} classroom routines independently','participate{s} eagerly in class activities','work{s} well with partners and in small groups','take{s} responsibility for {pos} materials'],
      next:['staying focused during independent work time','raising {pos} hand and waiting for a turn to speak','using calm words to solve small problems with friends','completing tasks within the given time','checking that homework is finished and returned']
    }
  };
  const subjName={reading:'reading',writing:'writing',math:'math',speaking:'English speaking and listening',behavior:'class'};
  const P={she:{sub:'she',obj:'her',pos:'her',s:'s',is:'is',does:'does'},he:{sub:'he',obj:'him',pos:'his',s:'s',is:'is',does:'does'},they:{sub:'they',obj:'them',pos:'their',s:'',is:'are',does:'do'}};
  const levelLine={
    excelling:['{N} is excelling in {S} this term.','{N} has shown outstanding progress in {S}.','{N} consistently goes beyond expectations in {S}.'],
    meeting:['{N} is meeting grade-level expectations in {S}.','{N} has made steady progress in {S} this term.','{N} is doing well in {S}.'],
    approaching:['{N} is working toward grade-level expectations in {S}.','{N} is making progress in {S} and is getting closer to grade-level goals.','{N} is building {pos} skills in {S}.'],
    support:['{N} is still developing {pos} skills in {S} and benefits from extra support.','{N} needs additional support to reach grade-level goals in {S}.','{N} is working hard in {S}, and some skills still need more practice.']
  };
  const strengthLine={warm:['I love how {sub} {strength}.','It has been wonderful to see that {sub} {strength}.','A real strength is that {sub} {strength}.'],
                      formal:['{Sub} {strength}.','Notably, {sub} {strength}.','One area of strength is that {sub} {strength}.']};
  const nextLine={warm:['Next, {sub} will benefit from {next}.','To keep growing, {N} can focus on {next}.','A great next step is {next}.'],
                  formal:['The next goal is {next}.','{N} will benefit from {next}.','Continued focus on {next} is recommended.']};
  const closeLine={warm:['Thank you for your support at home!','I am excited to see {pos} progress next term.','Keep up the great work, {N}!'],
                   formal:['Thank you for your continued support.','I look forward to {pos} continued progress.','']};
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
  function fillSelects(){
    const d=data[$('area').value];
    $('strength').innerHTML=d.strengths.map((s,i)=>`<option value="${i}">${s.replace(/\{s\}/g,'s').replace(/\{is\}/g,'is').replace(/\{does\}/g,'does').replace(/\{sub\}/g,'they').replace(/\{obj\}/g,'them').replace(/\{\w+\}/g,'their')}</option>`).join('');
    $('next').innerHTML=d.next.map((s,i)=>`<option value="${i}">${s.replace(/\{does\}/g,'does').replace(/\{sub\}/g,'they').replace(/\{obj\}/g,'them').replace(/\{\w+\}/g,'their')}</option>`).join('');
  }
  function fix(s,v){return s.replace(/\{(\w+)\}/g,(m,k)=>v[k]!==undefined?v[k]:m);}
  function gen(){
    const pr=$('pronoun').value, p=P[pr], area=$('area').value, d=data[area], tone=$('tone').value;
    const N=$('name').value.trim()||'Your child';
    const v={N,S:subjName[area],sub:p.sub,Sub:cap(p.sub),obj:p.obj,pos:p.pos,s:p.s,is:p.is,does:p.does};
    v.strength=fix(d.strengths[$('strength').value],v);
    v.next=fix(d.next[$('next').value],v);
    const out=[];
    for(let i=0;i<3;i++){
      let s=[fix(levelLine[$('level').value][i],v),fix(strengthLine[tone][i],v),fix(nextLine[tone][(i+1)%3],v),fix(pick(closeLine[tone]),v)].filter(Boolean).join(' ');
      s=s.replace(/\s+/g,' ').trim();
      out.push(s);
    }
    $('results').innerHTML=out.map((c,i)=>`<label for="c${i}">Option ${i+1}</label><textarea id="c${i}" style="min-height:110px;margin-bottom:8px">${c}</textarea><button class="btn small" data-copy-target="c${i}" style="margin-bottom:18px">Copy option ${i+1}</button>`).join('');
    $('cout').hidden=false;
  }
  $('area').addEventListener('change',fillSelects);
  $('gen').addEventListener('click',gen);
  $('again').addEventListener('click',gen);
  fillSelects();
})();
