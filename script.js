document.addEventListener("DOMContentLoaded", function() {
  // Samples
  const samples = [
    {id:1,name:'DI water', protein:false, lipid:false, starch:false, reducing:false},
    {id:2,name:'Positive control', protein:true, lipid:true, starch:true, reducing:true},
    {id:3,name:'Bread', protein:false, lipid:false, starch:true, reducing:true}, // Bread negative for protein
    {id:4,name:'Cheese Bread', protein:true, lipid:true, starch:false, reducing:true}, // Cheese Bread negative for starch
    {id:5,name:'Banana', protein:false, lipid:false, starch:true, reducing:true},
    {id:6,name:'Milk', protein:true, lipid:true, starch:false, reducing:true}
  ];

  // Create tubes
  const tubeContainer = document.getElementById('tubes');
  samples.forEach(s=>{
    const div = document.createElement('div');
    div.className='tube';
    div.dataset.id = s.id;
    div.innerHTML=`
      <div class="tube-label">${s.id}. ${s.name}</div>
      <div class="test-tube"><div class="liquid" id="liquid-${s.id}"></div></div>
      <div class="controls">
        <label><input type="checkbox" class="sel" value="${s.id}"> select</label>
        <div class="outcome" id="out-${s.id}">No test performed</div>
      </div>`;
    tubeContainer.appendChild(div);
  });

  // Legends
  const legendColors = {
    protein:[
      {color:'#4b0082',text:'Purple — Proteins present'},
      {color:'#0057ff',text:'Blue — No protein'}
    ],
    lipid_ethanol:[
      {color:'#ffffff',text:'Cloudy/white — Lipids present'},
      {color:'transparent',text:'No emulsion — No lipids'}
    ],
    starch:[
      {color:'#000000',text:'Blue-black — Starch present'},
      {color:'#a36a00',text:'Brown/yellow — No starch'}
    ],
    reducing:[
      {color:'#ffff00',text:'Yellow — low glucose'},
      {color:'#ffa500',text:'Orange — moderate glucose'},
      {color:'#ff4500',text:'Bright orange — high glucose/positive control'},
      {color:'#ffffff',text:'Whitish — low/no glucose'}
    ]
  };

  function updateLegend(test){
    const legend = document.getElementById('legend');
    legend.innerHTML='<strong>Color Key:</strong>';
    if(test==='none') return;
    legendColors[test].forEach(l=>{
      const div = document.createElement('div');
      div.style.display='inline-flex';
      div.style.alignItems='center';
      div.style.margin='4px';
      div.innerHTML=`<div class="sw" style="background:${l.color}"></div> ${l.text}`;
      legend.appendChild(div);
    });
  }

  // Reset
  function resetAll(){
    samples.forEach(s=>{
      document.getElementById('liquid-'+s.id).style.background='#dfefff';
      document.getElementById('out-'+s.id).textContent='No test performed';
      document.querySelector('.sel[value="'+s.id+'"]').checked=false;
    });
    document.getElementById('test').value='none';
    updateLegend('none');
  }
  document.getElementById('reset').addEventListener('click',resetAll);

  // Apply test
  document.getElementById('apply').addEventListener('click',()=>{
    const test=document.getElementById('test').value;
    updateLegend(test);
    const checked=Array.from(document.querySelectorAll('.sel:checked')).map(i=>parseInt(i.value));
    if(test==='none'){alert('Choose a test'); return;}
    if(checked.length===0){alert('Select at least one tube'); return;}

    const control = samples.find(s=>s.id===2);
    control.protein=(test==='protein');
    control.lipid=(test==='lipid_ethanol');
    control.starch=(test==='starch');
    control.reducing=(test==='reducing');

    checked.forEach(id=>{
      const s=samples.find(x=>x.id===id);
      const li=document.getElementById('liquid-'+id);
      const out=document.getElementById('out-'+id);

      if(test==='protein'){
        if(s.protein){li.style.background='#4b0082';out.textContent='Proteins present';} 
        else {li.style.background='#0057ff';out.textContent='No protein detected';}
      } 
      else if(test==='lipid_ethanol'){
        if(s.lipid){li.style.background='#ffffff';li.style.opacity=1;out.textContent='Lipids present';}
        else {li.style.background='#dfefff';out.textContent='No lipids';}
      } 
      else if(test==='starch'){
        if(s.starch){li.style.background='#000000';out.textContent='Starch present';}
        else {li.style.background='#a36a00';out.textContent='No starch';}
      } 
      else if(test==='reducing'){
        if(s.id===2) li.style.background='#ff4500';
        else if(s.name==='Bread') li.style.background='#ffff00';
        else if(s.name==='Cheese Bread') li.style.background='#800080';
        else if(s.name==='Banana') li.style.background='#ffa500';
        else if(s.name==='Milk') li.style.background='#ffffff';
        else li.style.background='#ffff00';
        out.textContent='Reducing sugars observed';
      }
    });
  });

  resetAll();
});
