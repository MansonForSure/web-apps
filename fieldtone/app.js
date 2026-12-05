import {PhotoEngine} from './engine.js';

const $ = id => document.getElementById(id);
const stocks = {
  field: ['01', 'Warm earth tones and soft, muted greens.'],
  chrome: ['02', 'Cool shadows and crisp, saturated color.'],
  mono: ['03', 'A silver print in tones of black and white.'],
  fade: ['04', 'Lifted shadows and a faded, warm finish.'],
};
const colors = {clear:null, paper:'#f4efe4', sage:'#b4bfa5', ink:'#26362f'};
const frameBudget=2048, stage=$('stage'), strength=$('strength'), divider=$('divider');
const coastURL=$('original').src, portraitURL=new URL('./assets/portrait.jpg',import.meta.url).href;
let mode='film',sourceKind='coast',preset='field',backdrop='clear',source=null,output=null;
let raf=0,ticket=0,plate=0,busy=false,exporting=false,filmPath='Starting…';
let generation=0, maskState=null, currentTask=null, cutCanvas=null;

function notify(text=''){ $('message').textContent=text;$('message').hidden=!text; }
function canSave(){ $('save').disabled=!output||busy||exporting; }
function showOutput(canvas){if(canvas.parentNode!==$('edited'))$('edited').replaceChildren(canvas);output=canvas;canSave();}
const engine=new PhotoEngine(path=>{
  filmPath=path==='CPU'?'CPU fallback':'WebGL';
  if(mode==='film'){$('processor').textContent=filmPath;if(source)scheduleRender();}
});
function renderFilm(){
  if(!source||mode!=='film')return;
  try{showOutput(engine.render(preset,Number(strength.value)/100));}
  catch{output=null;canSave();notify('This image could not be processed. Try a smaller JPEG or PNG.');}
}
function scheduleRender(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;renderFilm();});}
function syncControls(){
  for(const b of document.querySelectorAll('[data-stock]'))b.setAttribute('aria-pressed',String(b.dataset.stock===preset));
  $('stockCount').textContent=stocks[preset][0]+' / 04';$('stockDesc').textContent=stocks[preset][1];
  $('amount').value=strength.value+'%';strength.style.setProperty('--fill',strength.value+'%');scheduleRender();
}
function compare(){stage.style.setProperty('--split',divider.value+'%');divider.setAttribute('aria-valuetext',divider.value+' percent original');}
function splitMode(on){stage.classList.toggle('full',!on);$('view').setAttribute('aria-pressed',String(on));$('view').querySelector('span').textContent=on?'Split view':'Edited view';$('compareHint').lastChild.textContent=on?'Drag to compare':'Edited frame';divider.disabled=!on;}
$('view').addEventListener('click',()=>splitMode(stage.classList.contains('full')));
divider.addEventListener('input',compare);
let dragId=null;
function positionSplit(e){const box=stage.getBoundingClientRect();divider.value=String(Math.round(Math.max(0,Math.min(1,(e.clientX-box.left)/box.width))*100));compare();}
divider.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();dragId=e.pointerId;divider.focus({preventScroll:true});divider.setPointerCapture(e.pointerId);positionSplit(e);});
divider.addEventListener('pointermove',e=>{if(dragId===e.pointerId)positionSplit(e);});
for(const name of ['pointerup','pointercancel','lostpointercapture'])divider.addEventListener(name,()=>{dragId=null;});
for(const b of document.querySelectorAll('[data-stock]'))b.addEventListener('click',()=>{preset=b.dataset.stock;syncControls();});
strength.addEventListener('input',syncControls);
$('reset').addEventListener('click',()=>{preset='field';strength.value='75';syncControls();notify('Film stock and intensity reset.');});

function aiStatus(phase,text,detail){$('frameStatus').hidden=phase==='ready'||mode!=='cutout';$('frameStatus').textContent=phase==='working'?'AI working…':phase==='empty'?'No person found':phase==='error'?'See AI controls':'';$('aiReadout').dataset.phase=phase;$('cutoutStatus').textContent=text;$('aiDetail').textContent=detail;$('retryAI').hidden=phase!=='error';}
function holdPreview(){output=null;$('edited').replaceChildren();stage.classList.add('awaiting');stage.classList.remove('alpha');$('view').disabled=true;$('compareHint').hidden=true;divider.disabled=true;canSave();}
function updateMatte(){
  for(const b of document.querySelectorAll('[data-backdrop]'))b.setAttribute('aria-pressed',String(b.dataset.backdrop===backdrop));
  $('matteHelp').textContent=backdrop==='clear'?'The checkerboard is a preview. Your PNG keeps its transparency.':'Your PNG will include this solid-color background.';
}
function displayMask(){
  if(mode!=='cutout'||!source||maskState?.frame!==source)return;
  const {mask,backend,coverage}=maskState;$('processor').textContent='AI · '+backend;
  if(coverage<0.005){holdPreview();aiStatus('empty','No person detected.','Try a closer portrait, or open the sample below.');return;}
  if(!cutCanvas)cutCanvas=document.createElement('canvas');
  if(cutCanvas.width!==source.width||cutCanvas.height!==source.height){cutCanvas.width=source.width;cutCanvas.height=source.height;}
  const ctx=cutCanvas.getContext('2d');ctx.globalCompositeOperation='copy';ctx.drawImage(source,0,0);
  ctx.globalCompositeOperation='destination-in';ctx.drawImage(mask,0,0,source.width,source.height);
  if(colors[backdrop]){ctx.globalCompositeOperation='destination-over';ctx.fillStyle=colors[backdrop];ctx.fillRect(0,0,source.width,source.height);}
  ctx.globalCompositeOperation='source-over';stage.classList.remove('awaiting');stage.classList.toggle('alpha',backdrop==='clear');
  $('view').disabled=false;$('compareHint').hidden=false;divider.disabled=stage.classList.contains('full');showOutput(cutCanvas);
  aiStatus('ready','Cutout ready.','BodyPix · '+backend+' inference · processed on this device');
}
async function prepareCutout(){
  if(mode!=='cutout'||!source)return;
  if(maskState?.frame===source){displayMask();return;}
  if(currentTask?.frame===source)return;
  const frame=source,version=generation;const task={frame};currentTask=task;
  const active=()=>mode==='cutout'&&source===frame&&generation===version&&currentTask===task;
  holdPreview();$('processor').textContent='AI · preparing';aiStatus('working','Loading the on-device model…','First use downloads the model from this site. Your photo stays here.');
  try{
    const {segmentPerson}=await import('./ai/inference.js');if(!active())return;
    const prediction=await segmentPerson(frame,text=>{if(active())aiStatus('working',String(text),'Your photo stays on this device.');});
    if(!active())return;
    if(!prediction.mask||!Number.isFinite(prediction.coverage))throw Error('Incomplete mask');
    maskState={frame,...prediction};displayMask();
  }catch{if(active()){holdPreview();$('processor').textContent='AI · unavailable';aiStatus('error','Could not finish the cutout.','Check your connection for the first model download, or try a smaller photo. Film lab is still available.');}}
  finally{if(currentTask===task)currentTask=null;}
}
for(const b of document.querySelectorAll('[data-backdrop]'))b.addEventListener('click',()=>{backdrop=b.dataset.backdrop;updateMatte();displayMask();});
$('retryAI').addEventListener('click',()=>{maskState=null;if(!source||sourceKind==='coast')loadFrame(null,'Sample portrait','portrait');else prepareCutout();});
function setMode(next,initial=false){
  if(!initial&&next===mode)return;
  mode=next;generation++;currentTask=null;notify('');$('frameStatus').hidden=true;const ai=mode==='cutout';
  $('modeFilm').setAttribute('aria-pressed',String(!ai));$('modeCutout').setAttribute('aria-pressed',String(ai));
  $('cutPanel').hidden=!ai;$('filmPanel').hidden=ai;$('reset').hidden=ai;$('panelTitle').textContent=ai?'AI development':'Development';
  $('saveText').textContent=ai?'Export cutout':'Export image';stage.querySelector('.flag.right').textContent=ai?'Cutout':'Edited';
  stage.classList.toggle('cutout-frame',ai);stage.classList.remove('alpha','awaiting');$('view').disabled=false;$('compareHint').hidden=false;
  if(!initial){try{history.replaceState(null,'',location.pathname+location.search+(ai?'#cutout':''));}catch{/* sandboxed preview */}}
  if(ai){
    holdPreview();$('processor').textContent='AI · preparing';splitMode(true);updateMatte();
    if(!source||sourceKind==='coast'){aiStatus('working','Opening the sample portrait…','You can also take a photo or open an image.');loadFrame(null,'Sample portrait','portrait');}
    else prepareCutout();
  }else{
    $('processor').textContent=filmPath;splitMode(true);
    if(!source||sourceKind==='coast'&&busy)loadFrame(null);else renderFilm();
  }
}
$('modeFilm').addEventListener('click',()=>setMode('film'));$('modeCutout').addEventListener('click',()=>setMode('cutout'));
$('trySample').addEventListener('click',()=>{notify('');loadFrame(null,'Sample portrait','portrait');});
window.addEventListener('hashchange',()=>setMode(location.hash==='#cutout'?'cutout':'film'));
function decode(url){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=url;});}
async function loadFrame(file,label='Sample frame',kind=file?'user':'coast'){
  const mine=++ticket;busy=true;canSave();notify(file?'Opening your image locally…':'');let url='';
  try{
    if(file&&(file.size>64*1024*1024||file.size===0))throw Error('Choose a non-empty image under 64 MB.');
    if(file&&/svg/i.test(file.type+' '+file.name))throw Error('Choose a camera photo, JPEG, PNG, or WebP instead of a vector image.');
    url=file?URL.createObjectURL(file):kind==='portrait'?portraitURL:coastURL;
    const img=await decode(url);if(mine!==ticket)return;
    if(!img.naturalWidth||!img.naturalHeight)throw Error('This file has no readable image.');
    const scale=Math.min(1,frameBudget/Math.max(img.naturalWidth,img.naturalHeight));
    const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
    const ctx=canvas.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,canvas.width,canvas.height);
    generation++;currentTask=null;maskState=null;engine.setSource(canvas);source=canvas;sourceKind=kind;
    canvas.id='original';canvas.setAttribute('role','img');canvas.setAttribute('aria-label',file?'Original image':kind==='portrait'?'Original sample portrait':'Original coastal sample');$('original').replaceWith(canvas);
    stage.classList.toggle('user-frame',kind!=='coast');$('dimensions').textContent=`${canvas.width} × ${canvas.height} PX`;
    $('imageName').textContent=file?(file.name.replace(/\.[^.]+$/,'')||'Untitled frame'):kind==='portrait'?'Field portrait':'Pacific coast';
    $('plate').textContent='PLATE '+String(++plate).padStart(3,'0');$('sourceLabel').lastChild.textContent=' '+label;divider.value='50';compare();splitMode(true);notify('');
    if(mode==='cutout')prepareCutout();else renderFilm();
  }catch(err){if(mine===ticket){notify(err instanceof Error&&err.message&&!/memory|load|decode/i.test(err.message)?err.message:'Your browser could not open this image. Try a JPEG, PNG, or WebP; HEIC support varies.');if(mode==='cutout'&&!source){aiStatus('error','Could not open this frame.','Try opening a local photo or use the sample portrait.');$('processor').textContent='AI · waiting';}}}
  finally{if(file&&url)URL.revokeObjectURL(url);if(mine===ticket){busy=false;canSave();}}
}
for(const [button,input,label] of [['take','cameraFile','Camera input'],['open','libraryFile','Local image']]){
  $(button).addEventListener('click',()=>$(input).click());
  $(input).addEventListener('change',e=>{const file=e.target.files?.[0];e.target.value='';if(file)loadFrame(file,label);});
}
$('save').addEventListener('click',()=>{
  if(!source||busy||exporting)return;if(mode==='film')renderFilm();if(!output)return;exporting=true;canSave();
  const filename=mode==='film'?`fieldtone-${preset}.png`:`fieldtone-cutout-${backdrop==='clear'?'transparent':backdrop}.png`;
  try{output.toBlob(blob=>{exporting=false;canSave();if(!blob){notify('Export failed. Try a smaller photo and export again.');return;}
    const href=URL.createObjectURL(blob),a=document.createElement('a');a.href=href;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),60000);notify(`Exported ${filename}. Check your browser’s downloads.`);
  },'image/png');}catch{exporting=false;canSave();notify('The browser could not create the PNG. Try opening this page directly in Safari or Chrome.');}
});
$('guideOpen').addEventListener('click',()=>$('guide').showModal());$('guideClose').addEventListener('click',()=>$('guide').close());
$('guide').addEventListener('click',e=>{if(e.target!==$('guide'))return;const r=$('guide').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('guide').close();});
setMode(location.hash==='#cutout'?'cutout':'film',true);
