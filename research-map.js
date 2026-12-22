(() => {
  const root=document.getElementById('research-map');
  if (!root) return;
  const main = root.closest('main');
  const interestLinks = main.querySelectorAll('.interests li a');
  const names = Array.from(interestLinks, link => link.hash.slice(1));

  // J and P correspond to journal articles and preprints on the Research page.
  const research = {
    "P5": {
      "url": "https://arxiv.org/abs/2612.34821",
      "title": "No-Go Theorem on Strong-to-Weak Spontaneous Symmetry Breaking",
      "authors": "Zi-Xi Fang, Chen Fang, <strong>Kai Zhang</strong>",
      "venue": "<em>arXiv</em>:2612.34821 (2026).",
      "year": "2026"
    },
    "P4": {
      "url": "https://arxiv.org/abs/2610.00474",
      "title": "Algebraic Relaxation of Strong-to-Weak Symmetry-Breaking Order via Charge-Sector Broadening",
      "authors": "Zi-Xi Fang, <strong>Kai Zhang</strong>",
      "venue": "<em>arXiv</em>:2610.00474 (2026).",
      "year": "2026"
    },
    "P3": {
      "url": "https://arxiv.org/abs/2604.27585",
      "title": "Observation of Universal Spectral Moments and the Dynamic Dispersive-to-Proliferative Transition",
      "authors": "Jia-Xin Zhong, Chang Shu, Nan Cheng, Jee Woo Kim, <strong>Kai Zhang</strong>, Kai Sun, Yun Jing",
      "venue": "<em>arXiv</em>:2604.27585 (2026).",
      "year": "2026"
    },
    "P2": {
      "url": "https://arxiv.org/abs/2604.12939",
      "title": "Dynamical Poles in Non-Hermitian Impurity Scattering",
      "authors": "Ao Yang, <strong>Kai Zhang</strong>, Chen Fang",
      "venue": "<em>arXiv</em>:2604.12939 (2026).",
      "year": "2026"
    },
    "P1": {
      "url": "https://arxiv.org/abs/2603.06363",
      "title": "Universal Dynamical Scaling of Strong-to-Weak Spontaneous Symmetry Breaking in Open Quantum Systems",
      "authors": "Chang Shu, <strong>Kai Zhang</strong>, Zhu-Xi Luo, Yizhi You, Kai Sun",
      "venue": "<em>arXiv</em>:2603.06363 (2026).",
      "year": "2026"
    },
    "J21": {
      "url": "https://doi.org/10.1360/SSPMA-2025-0106",
      "title": "Development and current situation of generalized Brillouin zone theory (in Chinese)",
      "authors": "Zeqi Xu, <strong>Kai Zhang</strong>, Zhesen Yang",
      "venue": "<em>Sci. Sin. Phys. Mech. Astron.</em> <strong>56</strong>, 267201 (2026).",
      "year": "2026"
    },
    "J20": {
      "url": "https://journals.aps.org/prb/abstract/10.1103/vvf8-ktpq",
      "title": "Dynamical quantum phase transitions and many-body backflow in open quantum systems",
      "authors": "<strong>Kai Zhang</strong>, Chang Shu, Kai Sun",
      "venue": "<em>Phys. Rev. B</em> <strong>113</strong>, L180302 (2026).",
      "year": "2026"
    },
    "J19": {
      "url": "https://journals.aps.org/prl/abstract/10.1103/9dhm-k5kf",
      "title": "Algebraic States in Continuum in d > 1 Dimensional Non-Hermitian Systems",
      "authors": "Ao Yang, <strong>Kai Zhang</strong>, Chen Fang",
      "venue": "<em>Phys. Rev. Lett.</em> <strong>136</strong>, 156603 (2026).",
      "year": "2026"
    },
    "J18": {
      "url": "https://journals.aps.org/prb/abstract/10.1103/3927-n25r",
      "title": "Ultraspectral sensitivity and nonlocal bound states in algebraic non-Hermitian skin effect",
      "authors": "Chang Shu, <strong>Kai Zhang</strong>, Kai Sun",
      "venue": "<em>Phys. Rev. B</em> <strong>112</strong>, 235152 (2025).",
      "year": "2025"
    },
    "J17": {
      "url": "https://www.nature.com/articles/s41467-025-65682-3",
      "title": "Reply to: Bias-induced electrostatic magnetoresistance in ferromagnet/chiral systems",
      "authors": "Yufei Zhao, <strong>Kai Zhang</strong>, Jiewen Xiao, Kai Sun, Binghai Yan",
      "venue": "<em>Nat. Commun.</em> <strong>16</strong>, 9864 (2025).",
      "year": "2025"
    },
    "J16": {
      "url": "https://journals.aps.org/prx/abstract/10.1103/cwwd-bclc",
      "title": "Algebraic Non-Hermitian Skin Effect and Generalized Fermi Surface Formula in Arbitrary Dimensions",
      "authors": "<strong>Kai Zhang</strong>, Chang Shu, Kai Sun",
      "venue": "<em>Phys. Rev. X</em> <strong>15</strong>, 031039 (2025).",
      "year": "2025"
    },
    "J15": {
      "url": "https://journals.aps.org/prb/abstract/10.1103/rrxt-s2jp",
      "title": "Non-Bloch Dirac points and phase diagram in the stacked non-Hermitian Su-Schrieffer-Heeger model",
      "authors": "Megan Schoenzeit, Chang Shu, <strong>Kai Zhang</strong>, Kai Sun",
      "venue": "<em>Phys. Rev. B</em> <strong>111</strong>, L241109 (2025).",
      "year": "2025"
    },
    "J14": {
      "url": "https://www.nature.com/articles/s42005-025-02037-w",
      "title": "Tailoring bound state geometry in high-dimensional non-hermitian systems",
      "authors": "Ao Yang, Zi-Xi Fang, <strong>Kai Zhang</strong>, Chen Fang",
      "venue": "<em>Commun. Phys.</em> <strong>8</strong>, 124 (2025).",
      "year": "2025"
    },
    "J13": {
      "url": "https://www.nature.com/articles/s41467-024-55433-1",
      "title": "Magnetochiral charge pumping due to charge trapping and skin effect in chirality-induced spin selectivity",
      "authors": "Yufei Zhao, <strong>Kai Zhang</strong>, Jiewen Xiao, Kai Sun, Binghai Yan",
      "venue": "<em>Nat. Commun.</em> <strong>16</strong>, 37 (2025).",
      "year": "2025"
    },
    "J12": {
      "url": "https://link.aps.org/doi/10.1103/PhysRevLett.133.216401",
      "title": "Universal Spectral Moment Theorem and Its Applications in Non-Hermitian Systems",
      "authors": "Nan Cheng, Chang Shu, <strong>Kai Zhang</strong>, Xiaoming Mao, Kai Sun",
      "venue": "<em>Phys. Rev. Lett.</em> <strong>133</strong>, 216401 (2024).",
      "year": "2024"
    },
    "J11": {
      "url": "https://link.aps.org/doi/10.1103/PhysRevB.109.184302",
      "title": "Loss-induced universal one-way transport in periodically driven systems",
      "authors": "Chang Shu, <strong>Kai Zhang</strong>, Kai Sun",
      "venue": "<em>Phys. Rev. B</em> <strong>109</strong>, 184302 (2024).",
      "year": "2024"
    },
    "J10": {
      "url": "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.109.053503",
      "title": "Topologically protected exceptional points and reentrant PT phase in an exact ternary model",
      "authors": "Chulwon Lee, <strong>Kai Zhang</strong>, Jinyan Miao, Kai Sun, Hui Deng",
      "venue": "<em>Phys. Rev. A</em> <strong>109</strong>, 053503 (2024).",
      "year": "2024"
    },
    "J9": {
      "url": "https://link.aps.org/doi/10.1103/PhysRevB.109.165127",
      "title": "Edge theory of non-Hermitian skin modes in higher dimensions",
      "authors": "<strong>Kai Zhang</strong>, Zhesen Yang, Kai Sun",
      "venue": "<em>Phys. Rev. B</em> <strong>109</strong>, 165127 (2024).",
      "year": "2024"
    },
    "J8": {
      "url": "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.109.023317",
      "title": "Geometry-dependent skin effect and anisotropic Bloch oscillations in a non-Hermitian optical lattice",
      "authors": "Yi Qin, <strong>Kai Zhang</strong>, Linhu Li",
      "venue": "<em>Phys. Rev. A</em> <strong>109</strong>, 023317 (2024).",
      "year": "2024"
    },
    "J7": {
      "url": "https://doi.org/10.1016/j.scib.2023.09.013",
      "title": "Observation of the geometry-dependent skin effect and dynamical degeneracy splitting",
      "authors": "Tuo Wan, <strong>Kai Zhang</strong>, Junkai Li, Zhesen Yang, Zhaoju Yang",
      "venue": "<em>Sci. Bull.</em> <strong>68</strong>, 2330–2335 (2023).",
      "year": "2023"
    },
    "J6": {
      "url": "https://link.aps.org/doi/10.1103/PhysRevB.108.165132",
      "title": "Point-gap bound states in non-Hermitian systems",
      "authors": "Zi-Xi Fang, Chen Fang, <strong>Kai Zhang</strong>",
      "venue": "<em>Phys. Rev. B</em> <strong>108</strong>, 165132 (2023).",
      "year": "2023"
    },
    "J5": {
      "url": "https://link.aps.org/doi/10.1103/PhysRevLett.131.036402",
      "title": "Dynamical Degeneracy Splitting and Directional Invisibility in Non-Hermitian Systems",
      "authors": "<strong>Kai Zhang</strong>, Chen Fang, Zhesen Yang",
      "venue": "<em>Phys. Rev. Lett.</em> <strong>131</strong>, 036402 (2023).",
      "year": "2023"
    },
    "J4": {
      "url": "https://www.nature.com/articles/s41467-022-30161-6",
      "title": "Universal non-Hermitian skin effect in two and higher dimensions",
      "authors": "<strong>Kai Zhang</strong>, Zhesen Yang, Chen Fang",
      "venue": "<em>Nat. Commun.</em> <strong>13</strong>, 2496 (2022).",
      "year": "2022"
    },
    "J3": {
      "url": "https://link.aps.org/doi/10.1103/PhysRevLett.125.226402",
      "title": "Non-Hermitian Bulk-Boundary Correspondence and Auxiliary Generalized Brillouin Zone Theory",
      "authors": "Zhesen Yang, <strong>Kai Zhang</strong>, Chen Fang, Jiangping Hu",
      "venue": "<em>Phys. Rev. Lett.</em> <strong>125</strong>, 226402 (2020).",
      "year": "2020"
    },
    "J2": {
      "url": "https://journals.aps.org/prresearch/abstract/10.1103/PhysRevResearch.2.043167",
      "title": "Helical damping and dynamical critical skin effect in open quantum systems",
      "authors": "Chun-Hui Liu, <strong>Kai Zhang</strong>, Zhesen Yang, Shu Chen",
      "venue": "<em>Phys. Rev. Research</em> <strong>2</strong>, 043167 (2020).",
      "year": "2020"
    },
    "J1": {
      "url": "https://link.aps.org/doi/10.1103/PhysRevLett.125.126402",
      "title": "Correspondence between Winding Numbers and Skin Modes in Non-Hermitian Systems",
      "authors": "<strong>Kai Zhang</strong>, Zhesen Yang, Chen Fang",
      "venue": "<em>Phys. Rev. Lett.</em> <strong>125</strong>, 126402 (2020).",
      "year": "2020"
    }
  };
  const ids = Object.keys(research);
  const preprints = ids.filter(k => k.startsWith('P')).length;
  root.querySelector('.km-head').insertAdjacentHTML('beforeend', `
      <div class="km-key">
        <span><i></i>${ids.length - preprints} publications</span>
        <span><i class="km-pre"></i>${preprints} preprints</span>
      </div>`);
  root.insertAdjacentHTML('beforeend', `
    <div class="km-layout">
      <div class="km-graph" role="group" aria-label="Research topics and papers. Select a topic or a paper to see its reference.">
        <svg class="km-curves" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="km-chart-title">
          <title id="km-chart-title">Each loop represents a research area. Filled dots are journal articles, and open circles are preprints.</title>
          <defs>
            <linearGradient id="km-indigo" x1="0" y1="0.8" x2="1" y2="0.25">
              <stop stop-color="var(--km-blue)"/><stop offset=".54" stop-color="var(--km-slate)"/><stop offset=".86" stop-color="var(--km-rust)"/><stop offset="1" stop-color="var(--km-orange)"/>
            </linearGradient>
            <linearGradient id="km-ochre" x1="0" y1="0.8" x2="1" y2="0.1">
              <stop stop-color="var(--km-rust)"/><stop offset=".48" stop-color="var(--km-orange)"/><stop offset="1" stop-color="var(--km-rust)"/>
            </linearGradient>
            <linearGradient id="km-blues" x1="0.1" y1="0.2" x2="1" y2="0.8">
              <stop stop-color="var(--km-orange)"/><stop offset=".4" stop-color="var(--km-slate)"/><stop offset="1" stop-color="var(--km-blue)"/>
            </linearGradient>
          </defs>
          <g class="km-bundles" fill="none"></g>
        </svg>
        <div class="km-topics"></div>
        <div class="km-halo" aria-hidden="true"></div>
      </div>
      <div class="km-reader" role="group" aria-label="Selected paper">
        <div class="km-nav">
          <span class="km-chapter"></span>
          <div class="km-step">
            <button type="button" data-step="-1" aria-label="Previous paper">‹</button>
            <span class="km-position"></span>
            <button type="button" data-step="1" aria-label="Next paper">›</button>
          </div>
        </div>
        <div class="km-reference" aria-live="polite" aria-atomic="true">
          <h3><a class="km-paper" rel="noopener noreferrer" target="_blank"><span></span>&nbsp;<span class="km-out" aria-hidden="true">↗</span></a></h3>
          <p class="km-authors"></p>
          <p class="km-venue"></p>
          <a class="more km-jump">View highlights <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </div>`);


  const find = s => root.querySelector(s);
  const graph=find('.km-graph');
  const area=find('.km-topics');
  const curves=find('.km-curves');
  const halo=find('.km-halo');
  const svgNS='http://www.w3.org/2000/svg';
  // The locations group related papers. They do not encode a citation or time axis.
  const fields=[
    ['Non-Hermitian<br>Physics',[193,219],[180,157],'J1'],
    ['Mixed-State<br>Phases of<br class="km-narrow"> Matter',[536,111],[90,435],'P5'],
    ['Nonequilibrium<br>Many-Body<br class="km-narrow"> Dynamics',[542,334],[270,435],'J20']
  ];
  const topics=[
    {label:'Spectral topology',f:0,keys:['J1','J3','J15','J10','J21'],wide:[0,193,22],phone:[0,180,21]},
    {label:'Skin effect<br>& geometry',f:0,keys:['J4','J9','J8','J7'],wide:[54,334,63],phone:[58,311,44]},
    {label:'Algebraic<br>localization',f:0,keys:['J16','J18','J19'],wide:[127,331,375],phone:[122,308,266]},
    {label:'Bound states',f:0,keys:['J6','J14','P2'],wide:[180,191,421],phone:[180,180,286]},
    {label:'Transport',f:0,keys:['J11','J13','J17'],wide:[233,54,380],phone:[238,50,264]},
    {label:'Spectral<br>dynamics',f:0,keys:['J5','J12','P3'],wide:[307,55,59],phone:[302,49,44]},
    {label:'No-go<br class="km-narrow"> theorem',f:1,keys:['P5'],wide:[-31,475,17],phone:[-32,46,330]},
    {label:'Order<br class="km-narrow"> relaxation',f:1,keys:['P4'],wide:[31,615,17],phone:[32,134,330]},
    {label:'Dynamical scaling',f:1,keys:['P1'],wide:[202,490,222],phone:[180,90,544]},
    {label:'Many-body backflow',f:2,keys:['J20'],wide:[39,642,222],phone:[0,270,330]},
    {label:'Helical damping',f:2,keys:['J2'],wide:[170,566,430],phone:[180,270,544]}
  ];
  const keys=topics.flatMap(t=>t.keys);
  const paperButtons={};
  const layer=find('.km-bundles');
  const bundles=fields.map((field,i)=>{
    const group=document.createElementNS(svgNS,'g');
    group.setAttribute('stroke','url(#'+['km-indigo','km-ochre','km-blues'][i]+')');
    layer.append(group);
    return group;
  });
  function plain(label) {return label.replaceAll(/<br[^>]*>/g,' ').replaceAll('  ',' ')}
  function control(className,markup,description,key) {
    const b=document.createElement('button');
    b.className=className;
    b.type='button';
    b.innerHTML=markup;
    b.setAttribute('aria-label',description);
    b.dataset.key=key;
    b.addEventListener('click',()=>select(key,true));
    area.append(b);
    return b;
  }
  fields.forEach((field,i)=>{
    field.btn=control('km-field',field[0],plain(field[0]),field[3]);
    field.btn.dataset.n=i;
    for(const t of topics.filter(g=>g.f===i)) {
      t.name=plain(t.label);
      t.btn=control('km-label',t.label,t.name,t.keys[0]);
      for(const k of t.keys){
        const paper=research[k];
        const b=control('km-node','<span aria-hidden="true"></span>',paper.title+' ('+paper.year+')',k);
        if(k.startsWith('P')) b.dataset.pre='';
        b.title=paper.title+' · '+paper.year;
        paperButtons[k]=b;
      }
    }
  });
  const rad=Math.PI/180;
  const cap=(x,min,max)=>Math.max(min,Math.min(max,x));
  const bump=(a,dir,w)=>Math.exp((Math.cos(a-dir*rad)-1)*w);
  function track(i,t,phone) {
    const s=Math.sin(t),c=Math.cos(t);
    if(phone) {
      if(!i) return [180+138*s,157-88*c-2*Math.sin(2*t)];
      const side=i===1?-1:1, k=bump(t,-side*45,7);
      return [180+side*(90+3*k)+79*s,435-69*c+side*3*s-12*k];
    }
    if(!i) {
      const n=bump(t,90,9);
      return [193+152*s+64*n,221-151*c+10*Math.sin(2*t)-8*n];
    }
    const side=i===1?-1:1, k=bump(t,i===1?-116:-64,6.7);
    return [545+135*s-71*k,222+side*111-64*c+side*7.5*s-side*55*k];
  }
  function drawOrbit(i,phone) {
    const lines=bundles[i];
    const pts=[];
    const samples=172;
    const turn=Math.PI*2;
    for(let j=0;j<samples;j++){
      const a=j/samples*turn;
      const [x,y]=track(i,a,phone);
      const [xx,yy]=track(i,a+.001,phone);
      const l=Math.hypot(yy-y,xx-x);
      pts.push({x,y,nx:(y-yy)/l,ny:(xx-x)/l,a});
    }
    const thick=phone?(i===0?13:9):(i===0?19:15);
    const group=document.createDocumentFragment();
    for(let j=0;j<18;j++) {
      const u=j/18*turn;
      const p=document.createElementNS(svgNS,'path');
      const path=pts.map(({x,y,nx,ny,a})=>{
        const beta=(i===0?1.5:1)*a+.25+i*.66;
        const dist=thick*(Math.sin(beta)*Math.cos(u)+.32*Math.cos(beta)*Math.sin(u)+.125*Math.sin(2*u+3*a));
        const lean=thick*.42*Math.sin(u)*Math.sin(a*2.0+.54);
        return (x+nx*dist+ny*lean).toFixed(2)+' '+(y+ny*dist-nx*lean).toFixed(2)
      });
      if(i===0) {
        // Half twist: follow the opposite filament around the second lap.
        const second=pts.map(({x,y,nx,ny,a})=>{
          const beta=1.5*a+.25;
          const dist=thick*(-Math.sin(beta)*Math.cos(u)-.32*Math.cos(beta)*Math.sin(u)+.125*Math.sin(2*u+3*a));
          const lean=-thick*.42*Math.sin(u)*Math.sin(a*2.0+.54);
          return (x+nx*dist+ny*lean).toFixed(2)+' '+(y+ny*dist-nx*lean).toFixed(2)
        });
        path.push(...second);
      }
      p.setAttribute('d','M'+path.join('L')+'Z');
      p.setAttribute('stroke-width',phone?'.57':'.72');
      p.setAttribute('opacity',i===0?'.61':'.69');
      p.setAttribute('stroke-linejoin','round');
      group.append(p);
      if(!i && j===8) break;
    }
    lines.replaceChildren(group);
  }
  let prevSize=-1,prevShape=false;
  const valid=k=>keys.includes(k);
  let active='J1';
  function layout() {
    const width=graph.clientWidth;
    if(!width||prevSize===width) return;
    const phone=graph.clientHeight>width;
    const w=phone?360:720, h=phone?566:444;
    halo.classList.remove('glide');
    if (prevSize<0 || prevShape!==phone) {
      curves.setAttribute('viewBox','0 0 '+w+' '+h);
      for(let i=0;i<3;i++)drawOrbit(i,phone);
    }
    prevSize=width;prevShape=phone;
    function put(el,[x,y]){
      el.style.left=(x/w*100)+'%';
      el.style.top=(y/h*100)+'%';
    }
    fields.forEach(field=>put(field.btn,field[phone?2:1]));
    for(const t of topics){
      const [angle,x,y]=phone?t.phone:t.wide;
      put(t.btn,[x,y]);
      const spacing=phone?10.1:8.15;
      t.keys.forEach((key,j)=>{
        const a=(angle+spacing*(j-(t.keys.length-1)*.5))*rad;
        const b=paperButtons[key];
        const [px,py]=track(t.f,a,phone);
        put(b,[px,py]);
        const gaps=[-1,1].map(dir=>{
          const [xx,yy]=track(t.f,a+dir*spacing*rad,phone);
          return Math.max(Math.abs(xx-px),Math.abs(yy-py))*width/w;
        });
        b.style.setProperty('--km-hit',(t.keys.length===1?(cap(width/w*26,16,32)):cap(Math.min(...gaps)-.3,8,27))+'px');
      });
    }
    moveHalo();
  }
  function moveHalo(){
    const mark=paperButtons[active];
    halo.style.left=mark.style.left;
    halo.style.top=mark.style.top;
  }
  function select(k,interactive=false) {
    if(!valid(k))return;
    active=k;
    const paper=research[k];
    const section=topics.find(t=>t.keys.includes(k));
    const number=keys.indexOf(k)+1;
    for(const [id,b] of Object.entries(paperButtons)){
      b.classList.toggle('chosen',id===k);
      b.classList.toggle('neighbor',section.keys.includes(id));
      if(id===k)b.setAttribute('aria-current','true');
      else b.removeAttribute('aria-current');
    }
    topics.forEach(t=>t.btn.classList.toggle('chosen',t===section));
    bundles.forEach((g,i)=>g.classList.toggle('chosen',section.f===i));
    if(interactive)halo.classList.add('glide');
    moveHalo();
    find('.km-chapter').textContent=section.name;
    find('.km-position').textContent=String(number).padStart(2,'0')+' / '+keys.length;
    find('.km-paper').href=paper.url;
    const label=find('.km-paper span');
    label.replaceChildren();
    paper.title.split(' ').forEach((word,i)=>{
      if(i)label.append(' ');
      if(!word.includes('-'))return label.append(word);
      const part=document.createElement('span');
      part.className='km-word';
      part.textContent=word;
      label.append(part);
    });
    find('.km-authors').innerHTML=paper.authors;
    find('.km-venue').innerHTML=paper.venue;
    syncSelection(section.f, k, interactive);
  }
  function step(delta){ select(keys[(keys.indexOf(active)+delta+keys.length)%keys.length],true); }
  root.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>step(Number(b.dataset.step))));
  root.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||!['ArrowRight','ArrowLeft'].includes(e.key))return;
    e.preventDefault();
    step(e.key==='ArrowRight'?1:-1);
    if(e.target.classList.contains('km-node'))paperButtons[active].focus({preventScroll:true});
  });
  // Use the paper identifier so a shared selection survives renumbering.
  const fragments = new Map(keys.map(k => [k, '#research-map/' + research[k].url.split('/').pop()]));
  const jump = find('.km-jump');
  function syncSelection(field, key, interactive) {
    jump.href = '#' + names[field];
    main.dataset.area = names[field];
    interestLinks.forEach((link, i) => {
      if (i === field) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    const fragment = fragments.get(key);
    if (interactive && location.hash !== fragment) {
      history.replaceState(history.state, '', fragment);
    }
  }

  function openArea(i) {
    if (i >= 0 && main.dataset.area !== names[i]) select(fields[i][3]);
  }
  function readLocation() {
    const key = keys.find(k => fragments.get(k) === location.hash);
    if (key) {
      select(key);
      root.scrollIntoView({block: 'start', behavior: 'instant'});
    } else {
      openArea(names.indexOf(location.hash.slice(1)));
    }
  }
  interestLinks.forEach((link,i) => link.addEventListener('click', () => openArea(i)));
  window.addEventListener('hashchange', readLocation);
  main.querySelector('.home-map').hidden = false;
  main.querySelector('.km-entry a').hidden = false;
  select(keys[0]);
  layout();
  readLocation();
  new ResizeObserver(layout).observe(graph);
})();
