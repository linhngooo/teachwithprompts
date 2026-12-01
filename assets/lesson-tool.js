(function(){
  const $=id=>document.getElementById(id);
  const formats={
    gradual:'Use the gradual release model: I Do (teacher models), We Do (guided practice), You Do (independent practice).',
    '5e':'Use the 5E model: Engage, Explore, Explain, Elaborate, Evaluate.',
    hunter:'Use the Madeline Hunter lesson design: anticipatory set, objective and purpose, input, modeling, checking for understanding, guided practice, independent practice, closure.',
    stations:'Organize the lesson as small-group learning stations. Describe each station, how many minutes students spend there, and how they rotate.',
    simple:'Use a simple structure: warm-up, main activity, wrap-up.'
  };
  function build(){
    const topic=$('topic').value.trim();
    if(!topic){$('topic').focus();twpToast('Please add a topic first');return;}
    const grade=$('grade').value, subject=$('subject').value, mins=$('minutes').value||45;
    const std=$('standard').value.trim(), extra=$('extra').value.trim();
    const groups=[...document.querySelectorAll('.checks:not(#includes) input:checked')].map(i=>i.value);
    const inc=[...document.querySelectorAll('#includes input:checked')].map(i=>i.value);
    let p=`You are an experienced ${grade} ${subject} teacher and instructional coach in the United States.\n\n`;
    p+=`Write a complete, ready-to-teach ${mins}-minute lesson plan on: "${topic}".\n`;
    if(std) p+=`Align the lesson to this standard: ${std}.\n`;
    p+=`\nLesson format: ${formats[$('format').value]}\n`;
    if(groups.length) p+=`\nMy class includes ${groups.join('; ')}. Plan specific supports for them.\n`;
    if(inc.length) p+=`\nInclude:\n`+inc.map(x=>`- ${x}`).join('\n')+'\n';
    if(extra) p+=`\nClassroom context: ${extra}\n`;
    p+=`\nRequirements:\n- Activities must be realistic for one teacher and fit exactly into ${mins} minutes.\n- Use age-appropriate language and examples for ${grade}.\n- Format the plan with clear headings and bullet points so I can print it.\n- Do not invent specific book titles or websites unless you are sure they exist; if unsure, describe the type of resource instead.\n\nBefore writing, ask me up to 2 short questions if anything important is missing. Otherwise, start writing the plan.`;
    $('prompt').value=p; $('out').hidden=false; $('prompt').scrollIntoView({behavior:'smooth',block:'center'});
  }
  $('build').addEventListener('click',build);
  $('reset').addEventListener('click',()=>{['topic','standard','extra'].forEach(i=>$(i).value='');$('out').hidden=true;});
})();
