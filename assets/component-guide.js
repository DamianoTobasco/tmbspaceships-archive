/* Named leaders for the main 3D viewer. Labels use the same camera, time and
 * part coordinates as the geometry. Section groups keep nearby fittings apart. */
(function () {
  'use strict';
  const data = window.ComponentData;
  const evidence = { drawing:'Source detail', model:'Model interpretation', effect:'Illustrated effect' };
  const motion = {
    piston: (t,lv) => .065 * lv.A[2] * Math.sin(t * 2.6),
    diaphragm: (t,lv) => .038 * lv.A[2] * Math.sin(t * 3.6),
    magnet: (t,lv) => -.021 * lv.A[2] * Math.sin(t * 4.2)
  };
  function parts(key, primary) {
    const sheet = data[key];
    return primary.map(p => ({...p,short:sheet.short[p.n]})).concat(sheet.extras.map(p => {
      const track = window.Pais3D?.scenes[key]?.tracks?.[p.n];
      if (track) return {...p, track};
      if (!p.motion) return p;
      return {...p, track: (_,t,lv) => [p.at[0] + motion[p.motion](t,lv), p.at[1], p.at[2]]};
    }));
  }
  function mount(host,key,all,pins,primaryCount,choose) {
    const sheet = data[key];
    const exploded = host.classList.contains("exploded");
    const byId = new Map(all.map((p,i) => [p.n,i]));
    const stage = host.querySelector('.p3d-stage');
    const box = host.querySelector('.p3d-pins');
    const names = all.slice(0,primaryCount).map(p => p.n);
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS,'svg');
    svg.setAttribute('aria-hidden','true');
    svg.classList.add('part-lines');
    box.prepend(svg);
    const leaders = pins.map((button,i) => {
      const p = all[i];
      const g = document.createElementNS(svgNS,'g');
      g.style.display = 'none';
      g.innerHTML = '<path/><circle r="3"/>';
      svg.appendChild(g);
      const id = document.createElement('small'), label = document.createElement('span');
      id.textContent = p.n;
      label.textContent = p.short;
      button.replaceChildren(id,label);
      button.setAttribute('aria-label',p.n + ' · ' + p.name);
      button.title = p.name;
      button.hidden = true;
      button.addEventListener('pointerenter',() => g.classList.add('hot'));
      button.addEventListener('pointerleave',() => g.classList.remove('hot'));
      button.addEventListener('focus',() => g.classList.add('focused'));
      button.addEventListener('blur',() => g.classList.remove('focused'));
      return {g,path:g.firstChild,point:g.lastChild};
    });
    const nav = document.createElement('div');
    nav.className = 'component-nav';
    nav.setAttribute('role','group');
    nav.setAttribute('aria-label','Component labels');
    nav.innerHTML = '<button type="button" aria-label="Previous label group">‹</button>' +
      '<label><span aria-live="polite"></span><select aria-label="Label group or component"></select></label>' +
      '<button type="button" aria-label="Next label group">›</button>';
    stage.appendChild(nav);
    const picker = nav.querySelector('select'), title = nav.querySelector('span');
    let current, pages, visible = [], small, selected = -1;
    function caption() {
      const i = pages.indexOf(current);
      title.textContent = current.name + ' · ' + (i+1) + '/' + pages.length;
      picker.value = 'group-' + i;
    }
    function setPage(page) {
      current = page;
      caption();
      choose(page.section, page.ids.map(n => all[byId.get(n)]));
    }
    function rebuild(narrow) {
      small = narrow;
      const n = small ? Math.ceil(names.length / Math.ceil(names.length/6)) : names.length;
      const overview = [];
      for (let i=0; i<names.length; i+=n) {
        overview.push({name:'Overview',ids:names.slice(i,i+n)});
      }
      pages = exploded ? overview : overview.concat(sheet.groups);
      current = pages.includes(current) ? current :
        pages.find(g => g.ids.includes(all[selected]?.n)) || pages[0];
      picker.replaceChildren();
      const options = document.createElement('optgroup');
      options.label = 'Label groups';
      pages.forEach((g,i) => options.append(new Option(g.name + ' · ' + (i+1) + '/' + pages.length,'group-'+i)));
      picker.append(options);
      for (const [i,group] of ['Parts and systems','Component details'].entries()) {
        const list = document.createElement('optgroup');
        list.label = group;
        all.forEach((p,j) => {
          if (Boolean(p.parent) === Boolean(i)) list.append(new Option(p.n + ' · ' + p.name,'part-'+j));
        });
        picker.append(list);
      }
      caption();
    }
    rebuild(matchMedia('(max-width:680px)').matches);
    picker.addEventListener('change', () => {
      const [action,index] = picker.value.split('-');
      if (action === 'group') setPage(pages[+index]);
      else {
        const item = all[+index];
        const group = pages.find(g => g.ids.includes(item.n));
        setPage(group);
        pins[+index].click();
        host.querySelector('[data-p3d="unpin"]')?.focus({preventScroll:true});
      }
    });
    nav.querySelectorAll('button').forEach((button,i) => {
      button.addEventListener('click', () => setPage(pages[(pages.indexOf(current)+(i?1:-1)+pages.length)%pages.length]));
    });
    function section(name) {
      const first = name && pages.find(page => page.section === name);
      if (first) current = first;
      else if (current.section) current = pages[0];
      caption();
    }
    function select(index) {
      selected = index;
      if (index >= 0 && !current.ids.includes(all[index].n)) {
        current = pages.find(page => page.ids.includes(all[index].n));
        caption();
      }
    }
    function fit(w,h) {
      const narrow = w < 660;
      // Opening the caption can narrow the canvas. Keep the same set of
      // pages in the picker while the user is inspecting a single detail.
      if (selected < 0 && narrow !== small) rebuild(narrow);
      if (selected >= 0) return [w,h];
      // Two label rails on desktops, two rows on phones.
      return small ? [w-10,Math.max(84,h-100)] : [w-2*rail(w)-20,h-12];
    }
    const rail = w => Math.min(184,Math.floor(w*.202));
    function line(i,x,y,elbowX,elbowY,target,vertical,via) {
      const {g,path,point} = leaders[i];
      const px = Math.round(target.x), py = Math.round(target.y);
      const near = vertical ? px + ',' + (py+Math.sign(y-py)*9) : (px+Math.sign(x-px)*10) + ',' + py;
      path.setAttribute('d','M'+x+','+y+' L'+elbowX+','+elbowY+' '+(via || near)+' '+px+','+py);
      point.setAttribute('cx',px);
      point.setAttribute('cy',py);
      g.classList.toggle('selected',i === selected);
    }
    function frame(w,h,project) {
      const ids = selected < 0 ? current.ids : [all[selected].n];
      const targets = ids.map(n => {
        const i = byId.get(n), pt = project(i);
        return pt && {i, ...pt};
      }).filter(Boolean);
      const next = targets.map(t => t.i);
      for (const i of visible) if (!next.includes(i)) {
        pins[i].hidden = true;
        leaders[i].g.style.display = 'none';
      }
      for (const i of next) if (!visible.includes(i)) {
        pins[i].hidden = false;
        pins[i].tabIndex = 0;
        leaders[i].g.style.display = '';
      }
      visible = next;
      const vertical = w < 660;
      box.classList.toggle('stack-labels',vertical);
      const inlet = current.name === 'Inlet' && selected < 0;
      let groups;
      if (inlet && !vertical) {
        const left = p => ['9a','9b','9c','9d'].includes(all[p.i].n);
        groups = [targets.filter(left),targets.filter(p => !left(p))];
      } else {
        targets.sort((a,b) => vertical ? a.y-b.y : a.x-b.x);
        const split = vertical && selected >= 0 ? 0 : Math.ceil(targets.length/2);
        groups = [targets.slice(0,split),targets.slice(split)];
      }
      groups.forEach((group,side) => {
        if (!group.length) return;
        const axis = vertical ? 'x' : 'y';
        group.sort((a,b) => a[axis]-b[axis]);
        const span = Math.min(42,Math.floor((h-4)/group.length));
        const cell = Math.floor(w/group.length);
        let floor = span/2 + 2;
        group.forEach((p,j) => {
          const el = pins[p.i];
          let x,y;
          if (vertical) {
            x = Math.round(cell*(j+.5));
            y = side ? Math.floor(h-22) : 22;
            el.style.width = Math.min(182,cell-4) + 'px';
            el.style.transform = 'translate('+x+'px,'+y+'px) translate(-50%,-50%)';
            line(p.i,x,y+(side?-18:18),x,y+(side?-26:26),p,true);
          } else {
            const width = rail(w);
            const ceil = h-2-span*(group.length-j-.5);
            const ideal = p.y*.62 + h*(j+.5)/group.length*.38;
            y = Math.round(Math.min(ceil, Math.max(floor,ideal)));
            floor = y+span;
            x = side ? Math.floor(w-width) : width;
            el.style.width = width+'px';
            el.style.transform = 'translate('+(side?x:0)+'px,'+y+'px) translateY(-50%)';
            // Both right-hand anchors are level. Route the reservoir leader
            // beneath the fins so it cannot be mistaken for the magnetron.
            let via;
            if (inlet && all[p.i].n === '9') {
              const bottom = Math.round(Math.min(p.y + h*.14,h-6));
              via = Math.round(p.x+Math.min(175,(x-p.x)*.6))+','+bottom+' '+Math.round(p.x+28)+','+bottom;
            }
            line(p.i,x,y,x+(side?-11:11),y,p,false,via);
          }
          el.classList.toggle('far-side',!!side);
        });
      });
    }
    function sectionFor(number, active) {
      // A shared component can be present in several sections. Keep the
      // current close-up when possible. Primary entries also have an overview.
      const group = sheet.groups.find(page => page.section && page.ids.includes(number));
      if (!group) return;
      if (group.section === active || !names.includes(number) || number === group.primary) return group.section;
    }
    return {frame,fit,section,sectionFor,select,show(on) {
      nav.hidden = !on || exploded;
      host.classList.toggle('named-view',on);
    }};
  }
  window.ComponentGuide = {parts,mount,evidence};
})();
