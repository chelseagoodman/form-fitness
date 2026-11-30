'use strict';
(()=>{
 const uid=document.querySelector('meta[name="form-account-id"]')?.content;
 if(!uid||!/^[a-f0-9]{32}$/.test(uid))return;
 const storage=window.localStorage,proto=Storage.prototype,prefix=`form-user:${uid}:`;
 const native={get:proto.getItem,set:proto.setItem,remove:proto.removeItem,key:proto.key,length:Object.getOwnPropertyDescriptor(proto,'length')};
 const rawKeys=()=>{const out=[];for(let i=0;i<native.length.get.call(storage);i++){const k=native.key.call(storage,i);if(k!==null)out.push(k)}return out};
 const legacyMarker='form-account-v431-legacy-imported';
 const legacy={};if(native.get.call(storage,legacyMarker)!=='1')for(const k of rawKeys())if(!k.startsWith('form-user:')&&k!==legacyMarker&&/^form/i.test(k))legacy[k]=native.get.call(storage,k);
 const all=()=>rawKeys().filter(k=>k.startsWith(prefix)&&k!==prefix+'revision'&&k!==prefix+'dirty').map(k=>[k.slice(prefix.length),native.get.call(storage,k)]);
 let revision=Number(native.get.call(storage,prefix+'revision')||0),ready=false,busy=false,timer=0,conflicted=false;
 function notice(text,kind='info'){let n=document.getElementById('form431SyncNotice');if(!n){n=document.createElement('div');n.id='form431SyncNotice';n.style.cssText='position:fixed;z-index:10000;top:auto;bottom:calc(138px + env(safe-area-inset-bottom,0px));left:8px;right:8px;padding:10px 12px;border-radius:10px;background:#26382e;color:#edf6f1;font:13px system-ui;box-shadow:0 2px 12px #0008';document.body.append(n)}n.textContent=text;n.style.background=kind==='error'?'#6b302d':'#26382e';n.hidden=false;if(kind==='info')setTimeout(()=>{n.hidden=true},4500)}
 function saveRevision(n){revision=n;native.set.call(storage,prefix+'revision',String(n))}
 function snapshot(){const out={};for(const [k,v] of all()){try{out[k]=JSON.parse(v)}catch{out[k]=v}}return out}
 function stripImages(v){if(Array.isArray(v))return v.map(stripImages);if(v&&typeof v==='object'){const o={};for(const [k,x] of Object.entries(v))if(!/^(photo|photos|image|images|imagedata|photodata|imagebase64|dataurl|scanimage)$/i.test(k))o[k]=stripImages(x);return o}return typeof v==='string'&&/^data:image\//i.test(v)?null:v}
 function keepLocalImages(remote,local){if(Array.isArray(remote))return remote.map((x,i)=>i<((Array.isArray(local)&&local.length)||0)?keepLocalImages(x,local[i]):x);if(remote&&typeof remote==='object'){const out={...remote};if(local&&typeof local==='object')for(const [k,v] of Object.entries(local)){if(/^(photo|photos|image|images|imagedata|photodata|imagebase64|dataurl|scanimage)$/i.test(k))out[k]=v;else if(k in out)out[k]=keepLocalImages(out[k],v)}return out}return remote}
 async function sync(){if(!ready||busy||conflicted)return;busy=true;try{const r=await fetch('/api/account/data',{method:'PUT',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({revision,data:stripImages(snapshot())})});const j=await r.json();if(r.status===409){conflicted=true;notice(j.error||'Cloud data changed on another device. Reload before editing.', 'error');return}if(!r.ok)throw Error(j.error||'Cloud sync failed');saveRevision(j.revision);native.remove.call(storage,prefix+'dirty')}catch(e){notice('Cloud sync is waiting: '+e.message,'error')}finally{busy=false}}
 function schedule(){if(!ready)return;native.set.call(storage,prefix+'dirty','1');clearTimeout(timer);timer=setTimeout(sync,1200)}
 proto.getItem=function(k){if(this!==storage)return native.get.call(this,k);return native.get.call(this,prefix+String(k))};
 proto.setItem=function(k,v){if(this!==storage)return native.set.call(this,k,v);native.set.call(this,prefix+String(k),String(v));schedule()};
 proto.removeItem=function(k){if(this!==storage)return native.remove.call(this,k);native.remove.call(this,prefix+String(k));schedule()};
 proto.key=function(i){if(this!==storage)return native.key.call(this,i);const ks=rawKeys().filter(k=>k.startsWith(prefix)&&k!==prefix+'revision'&&k!==prefix+'dirty');return ks[i]?.slice(prefix.length)??null};
 Object.defineProperty(proto,'length',{configurable:true,get(){if(this!==storage)return native.length.get.call(this);return rawKeys().filter(k=>k.startsWith(prefix)&&k!==prefix+'revision'&&k!==prefix+'dirty').length}});
 document.documentElement.style.visibility='hidden';
 function importLegacy(){if(!Object.keys(legacy).length)return false;const yes=confirm('This device has older FORM data saved locally. Import it into this signed-in account and sync it? Use this only for your own former data. Your old local copy will remain untouched. Photos and scan images will stay on this device and will not upload. This legacy data will not be offered to another account on this browser.');if(!yes)return false;for(const [k,v] of Object.entries(legacy))native.set.call(storage,prefix+k,v);native.set.call(storage,legacyMarker,'1');return true}
 function restore(data){for(const key of rawKeys())if(key.startsWith(prefix)&&key!==prefix+'revision'&&key!==prefix+'dirty')native.remove.call(storage,key);if(data&&typeof data==='object')for(const [k,v] of Object.entries(data))native.set.call(storage,prefix+k,typeof v==='string'?v:JSON.stringify(v))}
 (async()=>{try{const r=await fetch('/api/account/data',{credentials:'same-origin'});if(!r.ok)throw Error('Cloud data could not be loaded');const remote=await r.json(),local=all().length>0,dirty=native.get.call(storage,prefix+'dirty')==='1';if(remote.data){if(dirty){if(revision<remote.revision){conflicted=true;notice('This device has unsynced changes and a newer cloud copy exists. Do not edit here; reload after choosing the correct copy.','error')}else await sync()}else if(!local||remote.revision>revision){restore(keepLocalImages(remote.data,snapshot()));saveRevision(remote.revision)}else if(local&&remote.revision===0){await sync()}}
 else if(!local&&importLegacy()){ready=true;await sync()}
 else if(local){ready=true;await sync()}
 ready=true;document.documentElement.style.visibility='';if(typeof render==='function')render();
 }catch(e){ready=false;document.documentElement.style.visibility='';notice('Cloud sync unavailable. Changes are stored on this device only: '+e.message,'error')}})();
})();
