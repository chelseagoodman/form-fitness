// FORM v427: per-entry food diary copy action; copies never enter Quick Add.
(function(){
'use strict';
const localToday=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const today=()=>typeof TODAY==='function'?TODAY():localToday();
const validDate=v=>/^\d{4}-\d{2}-\d{2}$/.test(String(v||''))&&String(v)<=today();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const friendly=d=>d===today()?'today':new Date(d+'T12:00:00').toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric',year:'numeric'});
function addDays(value,n){const d=new Date(value+'T12:00:00');d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
window.formFoodCopyOpen=function(foodId){
 const food=(db.foods||[]).find(x=>String(x?.id)===String(foodId));
 if(!food)return alert('That food entry could not be found. Refresh Nutrition and try again.');
 const source=String(food.date||'');
 if(!validDate(source))return alert('This food entry does not have a valid diary date.');
 let suggested=source<today()?addDays(source,1):addDays(source,-1);
 if(suggested>today())suggested=today();
 const destination=validDate(suggested)?suggested:today();
 modal(`<h2>Copy food to another day</h2><p class="tiny muted"><b>${esc(food.name||'Food')}</b> · ${esc(friendly(source))}</p><p class="tiny muted">The original entry will stay on its date. This copy will not be added to Quick Add.</p><label for="formFoodCopyDestination">Copy to date</label><input id="formFoodCopyDestination" type="date" max="${today()}" value="${destination}"><div class="actions"><button class="button" type="button" onclick="formFoodCopyApply('${esc(foodId)}')">Copy food</button><button class="button secondary" type="button" onclick="close()">Cancel</button></div>`);
};
window.formFoodCopyApply=function(foodId){
 const food=(db.foods||[]).find(x=>String(x?.id)===String(foodId));
 if(!food)return alert('That food entry could not be found. Refresh Nutrition and try again.');
 const destination=String(document.getElementById('formFoodCopyDestination')?.value||'');
 if(!validDate(destination))return alert('Choose a valid date that is not in the future.');
 if(destination===food.date)return alert('Choose a different date from the original entry.');
 const copy={id:uid(),date:destination,name:String(food.name||'Food'),calories:Number(food.calories)||0,protein:Number(food.protein)||0,carbs:Number(food.carbs)||0,fat:Number(food.fat)||0};
 if(!Array.isArray(db.foods))db.foods=[];
 db.foods.push(copy);
 if(!save()){db.foods.pop();return}
 close();if(typeof render==='function')render();
 alert(`${copy.name} copied to ${friendly(destination)}.`);
};
const oldNutrition=window.nutrition;
if(typeof oldNutrition==='function')window.nutrition=function(){
 let html=oldNutrition.apply(this,arguments);
 const remove=/<button class="button secondary small" onclick="removeFood\('([^']*)'\)">Remove<\/button>/g;
 html=html.replace(remove,(button,id)=>`<div style="display:flex;align-items:center;gap:6px;flex:0 0 auto"><button class="button secondary small" type="button" data-food-id="${esc(id)}" aria-label="Copy food to another date" onclick="formFoodCopyOpen(this.dataset.foodId)">Copy</button>${button}</div>`);
 return html;
};
})();
