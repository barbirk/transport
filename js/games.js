/**
 * LES TRANSPORTS QC 1905 — GAMES ENGINE
 */
const GAMES = {

  /* ── MATCHING ── */
  initMatch(gd, container) {
    const lang = getLang();
    let sel = null, matched = 0;
    const total = gd.pairs.length;
    const terms = gd.pairs.map((p,i)=>({id:`t${i}`,text:p.term[lang],pi:i,side:'term'}));
    const defs  = gd.pairs.map((p,i)=>({id:`d${i}`,text:p.def[lang], pi:i,side:'def'}));
    const sdefs = [...defs].sort(()=>Math.random()-.5);
    container.innerHTML=`
      <div class="game-instructions">${t('match.instructions')}</div>
      <div class="match-score">🔗 <span id="mc">0</span>/${total}</div>
      <div class="match-columns">
        <div><div class="match-col-title">${lang==='fr'?'Termes':'Terms'}</div><div class="match-items" id="tc"></div></div>
        <div><div class="match-col-title">${lang==='fr'?'Définitions':'Definitions'}</div><div class="match-items" id="dc"></div></div>
      </div><div id="mr"></div>`;
    const tc=container.querySelector('#tc'), dc=container.querySelector('#dc');
    function mk(item,parent){
      const el=document.createElement('div');
      el.className='match-item'; el.textContent=item.text;
      el.dataset.pi=item.pi; el.dataset.side=item.side;
      el.addEventListener('click',()=>handle(el,item)); parent.appendChild(el);
    }
    terms.forEach(i=>mk(i,tc)); sdefs.forEach(i=>mk(i,dc));
    function handle(el,item){
      if(el.classList.contains('matched-correct'))return;
      if(!sel){el.classList.add('selected');sel={el,item};return;}
      if(sel.el===el){el.classList.remove('selected');sel=null;return;}
      if(sel.item.side===item.side){sel.el.classList.remove('selected');el.classList.add('selected');sel={el,item};return;}
      if(sel.item.pi===item.pi){
        sel.el.classList.remove('selected');
        [sel.el,el].forEach(e=>{e.classList.add('matched-correct');e.style.pointerEvents='none';});
        matched++; document.getElementById('mc').textContent=matched; sel=null;
        if(matched===total)setTimeout(()=>APP.showResults({score:matched,total,xp:gd.xp,type:'game',id:gd.id}),600);
      } else {
        [sel.el,el].forEach(e=>{e.classList.add('matched-wrong');});
        setTimeout(()=>{[sel.el,el].forEach(e=>e.classList.remove('matched-wrong'));sel=null;},700);
        sel=null;
      }
    }
  },

  /* ── TIMELINE ── */
  initTimeline(gd, container) {
    const lang=getLang();
    const events=[...gd.events].sort(()=>Math.random()-.5);
    const sorted=[...gd.events].sort((a,b)=>a.year-b.year);
    container.innerHTML=`
      <div class="game-instructions">${t('timeline.instructions')}</div>
      <div class="timeline-cards" id="tlc"></div>
      <div style="text-align:center;margin-top:16px"><button class="btn-accent" id="chk-tl">${t('timeline.check')}</button></div>
      <div id="tl-fb" style="margin-top:12px"></div>`;
    const tlc=container.querySelector('#tlc');
    let dragSrc=null,tSrc=null,tClone=null;
    function render(list){
      tlc.innerHTML='';
      list.forEach((ev,i)=>{
        const c=document.createElement('div');
        c.className='timeline-card'; c.draggable=true; c.dataset.id=ev.id;
        c.innerHTML=`<div class="tc-num">${i+1}</div><span class="tc-year">${ev.year}</span><span>${ev.label[lang]}</span>`;
        c.addEventListener('dragstart',e=>{dragSrc=c;c.classList.add('dragging');e.dataTransfer.effectAllowed='move';});
        c.addEventListener('dragend',()=>c.classList.remove('dragging'));
        c.addEventListener('dragover',e=>{e.preventDefault();});
        c.addEventListener('drop',e=>{
          e.preventDefault();
          if(dragSrc&&dragSrc!==c){
            const fi=[...tlc.children].indexOf(dragSrc),ti=[...tlc.children].indexOf(c);
            const arr=events.splice(0);const[mv]=arr.splice(fi,1);arr.splice(ti,0,mv);
            events.length=0;arr.forEach(x=>events.push(x));render(events);
          }
        });
        c.addEventListener('touchstart',e=>{
          const touch=e.touches[0];tSrc=c;
          tClone=c.cloneNode(true);
          Object.assign(tClone.style,{position:'fixed',zIndex:'1000',opacity:'0.9',width:c.offsetWidth+'px',pointerEvents:'none',left:(touch.clientX-c.offsetWidth/2)+'px',top:(touch.clientY-c.offsetHeight/2)+'px'});
          document.body.appendChild(tClone);c.classList.add('dragging');
        },{passive:false});
        c.addEventListener('touchmove',e=>{
          if(!tSrc||!tClone)return;e.preventDefault();
          const touch=e.touches[0];
          tClone.style.left=(touch.clientX-tClone.offsetWidth/2)+'px';
          tClone.style.top=(touch.clientY-tClone.offsetHeight/2)+'px';
        },{passive:false});
        c.addEventListener('touchend',e=>{
          if(!tSrc)return;
          const touch=e.changedTouches[0];
          if(tClone){tClone.style.visibility='hidden';}
          const tgt=document.elementFromPoint(touch.clientX,touch.clientY)?.closest('.timeline-card');
          if(tClone){tClone.remove();tClone=null;}
          tSrc.classList.remove('dragging');
          tlc.querySelectorAll('.timeline-card').forEach(x=>x.classList.remove('drop-target'));
          if(tgt&&tgt!==tSrc){
            const fi=[...tlc.children].indexOf(tSrc),ti=[...tlc.children].indexOf(tgt);
            const arr=events.splice(0);const[mv]=arr.splice(fi,1);arr.splice(ti,0,mv);
            events.length=0;arr.forEach(x=>events.push(x));render(events);
          }
          tSrc=null;
        });
        tlc.appendChild(c);
      });
    }
    render(events);
    container.querySelector('#chk-tl').addEventListener('click',()=>{
      const cards=[...tlc.querySelectorAll('.timeline-card')];
      let correct=0;
      cards.forEach((c,i)=>{
        const id=parseInt(c.dataset.id);
        if(id===sorted[i].id){c.classList.add('correct');correct++;}else c.classList.add('wrong');
      });
      const fb=container.querySelector('#tl-fb');
      if(correct===sorted.length){
        fb.innerHTML=`<div class="quiz-feedback correct">🎉 ${lang==='fr'?'Parfait!':'Perfect!'}</div>`;
        setTimeout(()=>APP.showResults({score:correct,total:sorted.length,xp:gd.xp,type:'game',id:gd.id}),1500);
      } else {
        fb.innerHTML=`<div class="quiz-feedback wrong">⚠️ ${correct}/${sorted.length} ${lang==='fr'?'dans le bon ordre. Essaie encore!':'in the right order. Try again!'}</div>`;
        setTimeout(()=>{cards.forEach(c=>c.classList.remove('correct','wrong'));fb.innerHTML='';},2000);
      }
    });
  },

  /* ── WORD SCRAMBLE ── */
  initScramble(gd, container) {
    const lang=getLang();
    const words=[...gd.words].sort(()=>Math.random()-.5);
    let idx=0,score=0;
    function scramble(w){let a=w.split('');for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a.join('');}
    function norm(s){return s.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
    function next(){
      if(idx>=words.length){APP.showResults({score,total:words.length,xp:gd.xp,type:'game',id:gd.id});return;}
      const w=words[idx];let sc=scramble(w.word);
      while(sc===w.word&&w.word.length>1)sc=scramble(w.word);
      container.innerHTML=`
        <div class="scramble-score">⭐ ${score}/${words.length}</div>
        <div class="game-instructions">${t('scramble.instructions')}</div>
        <div class="scramble-word">${sc}</div>
        <div class="scramble-hint">💡 ${w.hint[lang]}</div>
        <div class="scramble-input-row">
          <input type="text" id="sc-i" class="scramble-input" placeholder="${lang==='fr'?'Ta réponse…':'Your answer…'}" maxlength="25" autocomplete="off"/>
          <button class="btn-accent" id="sc-c">${t('game.check')}</button>
        </div>
        <div id="sc-fb" style="text-align:center;margin-top:8px;min-height:40px"></div>
        <div style="text-align:center;margin-top:12px">
          <button class="btn-outline" id="sc-skip" style="font-size:.8rem">${lang==='fr'?'Passer':'Skip'}</button>
        </div>`;
      const inp=container.querySelector('#sc-i'),fb=container.querySelector('#sc-fb');
      inp.focus();
      function check(){
        if(norm(inp.value.trim())===norm(w.word)){
          inp.classList.add('correct');
          fb.innerHTML=`<span style="color:var(--accent-green);font-weight:800">✅ ${lang==='fr'?'Bravo!':'Well done!'}</span>`;
          score++;APP.awardXP(5);setTimeout(()=>{idx++;next();},1200);
        } else {
          inp.classList.add('wrong');
          fb.innerHTML=`<span style="color:var(--accent-red);font-weight:800">❌ ${lang==='fr'?'Essaie encore!':'Try again!'}</span>`;
          setTimeout(()=>{inp.classList.remove('wrong');inp.value='';inp.focus();fb.innerHTML='';},1000);
        }
      }
      container.querySelector('#sc-c').addEventListener('click',check);
      inp.addEventListener('keydown',e=>{if(e.key==='Enter')check();});
      container.querySelector('#sc-skip').addEventListener('click',()=>{
        fb.innerHTML=`<span style="color:var(--text-muted);font-size:.85rem">${lang==='fr'?`Réponse: ${w.word}`:`Answer: ${w.word}`}</span>`;
        setTimeout(()=>{idx++;next();},1200);
      });
    }
    next();
  },

  /* ── SORT / CATEGORIZE ── */
  initSort(gd, container) {
    const lang=getLang();
    const items=[...gd.items].sort(()=>Math.random()-.5);
    let placed=0;
    container.innerHTML=`
      <div class="game-instructions">${t('sort.instructions')}</div>
      <div class="sort-items" id="sort-items">
        ${items.map((item,i)=>`<div class="sort-item" draggable="true" data-idx="${i}" data-cat="${item.category}">${item.icon} ${item.label[lang]}</div>`).join('')}
      </div>
      <div class="sort-bins" id="sort-bins">
        ${gd.categories.map(cat=>`
          <div class="sort-bin" data-cat="${cat.id}">
            <div class="sort-bin-title">${cat.icon} ${cat.label[lang]}</div>
            <div class="sort-bin-drop" id="bin-${cat.id}"></div>
          </div>`).join('')}
      </div>
      <div id="sort-fb" style="text-align:center;margin-top:12px"></div>`;
    const allItems=container.querySelectorAll('.sort-item');
    const bins=container.querySelectorAll('.sort-bin-drop');
    let dragEl=null;
    allItems.forEach(el=>{
      el.addEventListener('dragstart',e=>{dragEl=el;el.classList.add('dragging');e.dataTransfer.effectAllowed='move';});
      el.addEventListener('dragend',()=>el.classList.remove('dragging'));
      el.addEventListener('touchstart',e=>{
        dragEl=el;el.classList.add('dragging');
        e.stopPropagation();
      },{passive:true});
      el.addEventListener('touchend',e=>{
        if(!dragEl)return;
        const touch=e.changedTouches[0];
        const bin=document.elementFromPoint(touch.clientX,touch.clientY)?.closest('.sort-bin-drop');
        if(bin){drop(dragEl,bin);}
        dragEl.classList.remove('dragging');dragEl=null;
      });
    });
    bins.forEach(bin=>{
      bin.addEventListener('dragover',e=>{e.preventDefault();bin.classList.add('over');});
      bin.addEventListener('dragleave',()=>bin.classList.remove('over'));
      bin.addEventListener('drop',e=>{e.preventDefault();bin.classList.remove('over');if(dragEl)drop(dragEl,bin);});
    });
    function drop(item,bin){
      bin.appendChild(item);
      const correct=item.dataset.cat===bin.id.replace('bin-','');
      item.classList.add(correct?'sort-correct':'sort-wrong');
      if(correct){placed++;APP.awardXP(5);}
      if(placed===items.length){
        setTimeout(()=>APP.showResults({score:placed,total:items.length,xp:gd.xp,type:'game',id:gd.id}),800);
      }
    }
  },

  /* ── FILL IN THE BLANK ── */
  initFillIn(gd, container) {
    const lang=getLang();
    const qs=[...gd.questions].sort(()=>Math.random()-.5);
    let idx=0,score=0;
    function next(){
      if(idx>=qs.length){APP.showResults({score,total:qs.length,xp:gd.xp,type:'game',id:gd.id});return;}
      const q=qs[idx];
      const choices=[...q.choices[lang]].sort(()=>Math.random()-.5);
      container.innerHTML=`
        <div class="scramble-score">⭐ ${score}/${qs.length}</div>
        <div class="game-instructions">${t('fillin.instructions')}</div>
        <div class="fillin-sentence">${q.sentence[lang].replace('___','<span class="fillin-blank" id="blank">___</span>')}</div>
        <div class="fillin-choices" id="choices">
          ${choices.map(c=>`<button class="choice-btn">${c}</button>`).join('')}
        </div>
        <div id="fi-fb" style="text-align:center;margin-top:12px;min-height:40px"></div>`;
      container.querySelectorAll('.choice-btn').forEach(btn=>{
        btn.addEventListener('click',()=>{
          const correct=btn.textContent===q.answer[lang];
          document.getElementById('blank').textContent=btn.textContent;
          document.getElementById('blank').style.color=correct?'var(--accent-green)':'var(--accent-red)';
          container.querySelectorAll('.choice-btn').forEach(b=>b.disabled=true);
          btn.classList.add(correct?'correct':'wrong');
          const fb=document.getElementById('fi-fb');
          if(correct){
            fb.innerHTML=`<span style="color:var(--accent-green);font-weight:800">✅ ${lang==='fr'?'Bravo!':'Correct!'}</span><br><small>${q.explanation[lang]}</small>`;
            score++;APP.awardXP(5);
          } else {
            fb.innerHTML=`<span style="color:var(--accent-red);font-weight:800">❌ ${lang==='fr'?`La bonne réponse: ${q.answer[lang]}`:`Answer: ${q.answer[lang]}`}</span><br><small>${q.explanation[lang]}</small>`;
          }
          setTimeout(()=>{idx++;next();},2000);
        });
      });
    }
    next();
  },

  /* ── TRUE / FALSE ── */
  initTrueFalse(gd, container) {
    const lang=getLang();
    const stmts=[...gd.statements].sort(()=>Math.random()-.5);
    let idx=0,score=0;
    function next(){
      if(idx>=stmts.length){APP.showResults({score,total:stmts.length,xp:gd.xp,type:'game',id:gd.id});return;}
      const s=stmts[idx];
      container.innerHTML=`
        <div class="scramble-score">⭐ ${score}/${stmts.length}</div>
        <div class="game-instructions">${t('truefalse.instructions')}</div>
        <div class="tf-statement">${s.text[lang]}</div>
        <div class="tf-buttons">
          <button class="tf-btn tf-true" data-val="true">✅ ${lang==='fr'?'Vrai':'True'}</button>
          <button class="tf-btn tf-false" data-val="false">❌ ${lang==='fr'?'Faux':'False'}</button>
        </div>
        <div id="tf-fb" style="text-align:center;margin-top:16px;min-height:50px"></div>`;
      container.querySelectorAll('.tf-btn').forEach(btn=>{
        btn.addEventListener('click',()=>{
          const userAnswer = btn.dataset.val === 'true';
          const correct = userAnswer === s.answer;
          container.querySelectorAll('.tf-btn').forEach(b=>b.disabled=true);
          btn.classList.add(correct?'tf-correct':'tf-wrong');
          if(!correct){
            container.querySelector(`.tf-btn[data-val="${s.answer}"]`).classList.add('tf-correct');
          }
          const fb=document.getElementById('tf-fb');
          if(correct){
            fb.innerHTML=`<span style="color:var(--accent-green);font-weight:800;font-size:1.2rem">✅ ${lang==='fr'?'Bravo!':'Correct!'}</span><br><small>${s.explanation[lang]}</small>`;
            score++;APP.awardXP(5);
          } else {
            fb.innerHTML=`<span style="color:var(--accent-red);font-weight:800;font-size:1.2rem">❌ ${lang==='fr'?'Pas tout à fait!':'Not quite!'}</span><br><small>${s.explanation[lang]}</small>`;
          }
          setTimeout(()=>{idx++;next();},2200);
        });
      });
    }
    next();
  }
};
