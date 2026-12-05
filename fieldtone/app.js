import {PhotoEngine} from './engine.js';

const $ = id => document.getElementById(id);
const stocks = {
  field: ['01', 'Warm earth tones and soft, muted greens.'],
  chrome: ['02', 'Cool shadows and crisp, saturated color.'],
  mono: ['03', 'A silver print in tones of black and white.'],
  fade: ['04', 'Lifted shadows and a faded, warm finish.'],
};
let preset='field', source=null, output=null, raf=0, ticket=0, plate=0, busy=false, exporting=false;
const frameBudget=2048;
const stage=$('stage'), strength=$('strength'), divider=$('divider');
const sampleURL=$('original').src;
function notify(text='') { $('message').textContent=text; $('message').hidden=!text; }
function canSave(){ $('save').disabled=!output || busy || exporting; }
const engine=new PhotoEngine(path=>{
  $('processor').textContent=path==='CPU'?'CPU fallback':'WebGL';
  if(source) scheduleRender();
});
function render(){
  if(!source) return;
  try{
    const image=engine.render(preset,Number(strength.value)/100);
    if(image.parentNode!==$('edited')) $('edited').replaceChildren(image);
    output=image;
  }catch{output=null;notify('This image could not be processed. Try a smaller JPEG or PNG.');}
  canSave();
}
function scheduleRender(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;render();});}
function syncControls(){
  for(const button of document.querySelectorAll('[data-stock]'))button.setAttribute('aria-pressed',String(button.dataset.stock===preset));
  $('stockCount').textContent=stocks[preset][0]+' / 04';$('stockDesc').textContent=stocks[preset][1];
  $('amount').value=strength.value+'%';strength.style.setProperty('--fill',strength.value+'%');scheduleRender();
}
function compare(){stage.style.setProperty('--split',divider.value+'%');divider.setAttribute('aria-valuetext',divider.value+' percent original');}
function splitMode(on){stage.classList.toggle('full',!on);$('view').setAttribute('aria-pressed',String(on));$('view').querySelector('span').textContent=on?'Split view':'Edited view';$('compareHint').lastChild.textContent=on?'Drag to compare':'Edited frame';divider.disabled=!on;}
$('view').addEventListener('click',()=>splitMode(stage.classList.contains('full')));
divider.addEventListener('input',compare);
// The large transparent range is keyboard-accessible, but its native thumb geometry differs on phones.
// Set the split by exact frame coordinates for pointers, leaving vertical page scrolling intact.
let dragId=null;
function positionSplit(e){const box=stage.getBoundingClientRect();divider.value=String(Math.round(Math.max(0,Math.min(1,(e.clientX-box.left)/box.width))*100));compare();}
divider.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();dragId=e.pointerId;divider.focus({preventScroll:true});divider.setPointerCapture(e.pointerId);positionSplit(e);});
divider.addEventListener('pointermove',e=>{if(dragId===e.pointerId)positionSplit(e);});
for(const name of ['pointerup','pointercancel','lostpointercapture'])divider.addEventListener(name,()=>{dragId=null;});
for(const button of document.querySelectorAll('[data-stock]'))button.addEventListener('click',()=>{preset=button.dataset.stock;syncControls();});
strength.addEventListener('input',syncControls);
$('reset').addEventListener('click',()=>{preset='field';strength.value='75';syncControls();notify('Film stock and intensity reset.');});

async function decode(url){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=url;});}
async function loadFrame(file,label='Sample frame'){
  const mine=++ticket;busy=true;canSave();notify(file?'Opening your image locally…':'');
  let url='';
  try{
    if(file && (file.size>64*1024*1024 || file.size===0))throw Error('Choose a non-empty image under 64 MB.');
    if(file && /svg/i.test(file.type+' '+file.name))throw Error('Choose a camera photo, JPEG, PNG, or WebP instead of a vector image.');
    url=file?URL.createObjectURL(file):sampleURL;
    const img=await decode(url);if(mine!==ticket)return;
    if(!img.naturalWidth || !img.naturalHeight)throw Error('This file has no readable image.');
    const scale=Math.min(1,frameBudget/Math.max(img.naturalWidth,img.naturalHeight));
    const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
    const ctx=canvas.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,canvas.width,canvas.height);
    engine.setSource(canvas);source=canvas;
    // Compare to the exact same downsampled pixels, and don't retain the phone-sized decoded photo.
    const old=$('original');canvas.id='original';canvas.setAttribute('role','img');canvas.setAttribute('aria-label',file?'Original image':'Original coastal sample');old.replaceWith(canvas);
    stage.classList.toggle('user-frame',!!file);
    $('dimensions').textContent=`${canvas.width} × ${canvas.height} PX`;
    $('imageName').textContent=file?(file.name.replace(/\.[^.]+$/,'')||'Untitled frame'):'Pacific coast';
    $('plate').textContent='PLATE '+String(++plate).padStart(3,'0');$('sourceLabel').lastChild.textContent=' '+label;
    divider.value='50';compare();splitMode(true);render();if(output)notify('');
  }catch(err){if(mine===ticket)notify(err instanceof Error&&err.message&&!/memory|load|decode/i.test(err.message)?err.message:'Your browser could not open this image. Try a JPEG, PNG, or WebP; HEIC support varies.');}
  finally{if(file&&url)URL.revokeObjectURL(url);if(mine===ticket){busy=false;canSave();}}
}
for(const [button,input,label] of [['take','cameraFile','Camera input'],['open','libraryFile','Local image']]){
  $(button).addEventListener('click',()=>$(input).click());
  $(input).addEventListener('change',e=>{const file=e.target.files?.[0];e.target.value='';if(file)loadFrame(file,label);});
}
$('save').addEventListener('click',()=>{
  if(!source||busy||exporting)return;
  render();if(!output)return;exporting=true;canSave();
  const filename=`fieldtone-${preset}.png`;
  try{output.toBlob(blob=>{
    exporting=false;canSave();if(!blob){notify('Export failed. Try a smaller photo and export again.');return;}
    const href=URL.createObjectURL(blob), a=document.createElement('a');a.href=href;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),60000);notify(`Exported ${filename}. Check your browser’s downloads.`);
  },'image/png');}catch{exporting=false;canSave();notify('The browser could not create the PNG. Try opening this page directly in Safari or Chrome.');}
});
$('guideOpen').addEventListener('click',()=>$('guide').showModal());$('guideClose').addEventListener('click',()=>$('guide').close());
$('guide').addEventListener('click',e=>{if(e.target!==$('guide'))return;const r=$('guide').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('guide').close();});
loadFrame(null);
