(() => {
 const copy = {
  en: {
   eyebrow:'03 / A FEW WORDS FROM YOU',heading:'kind',headingHand:'words.',note:'your experience matters.',intro:'One sample, and room for your stories. The three latest client reviews appear here.',
   formNote:'worked together?',formTitle:'Leave a little note.',formIntro:'Tell me about your experience. Your name, rating and review will be public.',telegram:'Prefer a chat? Telegram ↗',
   name:'Your name *',role:'Company / role (optional)',rating:'Your rating *',message:'Your review *',namePlaceholder:'Your name',rolePlaceholder:'Company or project',messagePlaceholder:'What was it like working together?',
   submit:'Publish review',sending:'Publishing…',publicNote:'Please share only details you want to make public.',notReady:'Reviews will open soon. You can reach me on Telegram in the meantime.',
   unavailable:'Reviews could not be loaded. Please try again later.',success:'Thank you! Your review has been published below.',invalid:'Enter a name (2–60 characters), a rating, and a review (10–1000 characters).',rate_limit:'Please wait a minute before submitting another review.',error:'Your review was not confirmed. Please check your connection and try again.',
   demo:'DEMO · SAMPLE',demoName:'Demo client',demoRole:'Illustrative review — not a real client testimonial',demoMessage:'A thoughtful interface, clear communication, and care in the small details.',reviewsLabel:'Client feedback',stars:'out of 5',client:'Client',
  },
  uz: {
   eyebrow:'03 / SIZNING FIKRLARINGIZ',heading:'samimiy',headingHand:'fikrlar.',note:'tajribangiz men uchun muhim.',intro:'Bitta namuna va sizning fikrlaringiz uchun joy. Bu yerda mijozlarning eng so‘nggi 3 ta fikri ko‘rinadi.',
   formNote:'birga ishlaganmizmi?',formTitle:'Fikringizni yozib qoldiring.',formIntro:'Hamkorlik tajribangiz haqida yozing. Ismingiz, bahongiz va fikringiz hammaga ko‘rinadi.',telegram:'Suhbatlashamizmi? Telegram ↗',
   name:'Ismingiz *',role:'Kompaniya / lavozim (ixtiyoriy)',rating:'Bahongiz *',message:'Fikringiz *',namePlaceholder:'Ismingiz',rolePlaceholder:'Kompaniya yoki loyiha',messagePlaceholder:'Birga ishlash sizda qanday taassurot qoldirdi?',
   submit:'Fikrni yuborish',sending:'Yuborilmoqda…',publicNote:'Faqat hammaga ko‘rinishini istagan ma’lumotlarni yozing.',notReady:'Fikr qoldirish tez orada ochiladi. Hozircha Telegram orqali yozishingiz mumkin.',
   unavailable:'Fikrlarni yuklab bo‘lmadi. Birozdan keyin qayta urinib ko‘ring.',success:'Rahmat! Fikringiz ro‘yxatga qo‘shildi.',invalid:'Ism (2–60 belgi), baho va fikringizni (10–1000 belgi) kiriting.',rate_limit:'Yana fikr yuborishdan oldin bir daqiqa kuting.',error:'Fikringiz saqlangani tasdiqlanmadi. Internetni tekshirib, qayta urinib ko‘ring.',
   demo:'DEMO · NAMUNA',demoName:'Namuna mijoz',demoRole:'Bu namuna — haqiqiy mijoz fikri emas',demoMessage:'Qulay interfeys, tushunarli muloqot va mayda detallargacha e’tibor.',reviewsLabel:'Mijozlar fikrlari',stars:'/ 5',client:'Mijoz',
  },
  ru: {
   eyebrow:'03 / ВАШИ ВПЕЧАТЛЕНИЯ',heading:'тёплые',headingHand:'отзывы.',note:'ваш опыт важен для меня.',intro:'Один пример и место для ваших историй. Здесь появятся 3 последних отзыва клиентов.',
   formNote:'работали вместе?',formTitle:'Поделитесь впечатлениями.',formIntro:'Расскажите о совместной работе. Ваше имя, оценка и отзыв будут видны всем.',telegram:'Лучше поговорить? Telegram ↗',
   name:'Ваше имя *',role:'Компания / должность (необязательно)',rating:'Ваша оценка *',message:'Ваш отзыв *',namePlaceholder:'Ваше имя',rolePlaceholder:'Компания или проект',messagePlaceholder:'Какие впечатления остались от совместной работы?',
   submit:'Опубликовать отзыв',sending:'Публикуем…',publicNote:'Указывайте только те сведения, которые хотите сделать публичными.',notReady:'Отзывы скоро откроются. Пока вы можете написать мне в Telegram.',
   unavailable:'Не удалось загрузить отзывы. Попробуйте позже.',success:'Спасибо! Ваш отзыв опубликован.',invalid:'Введите имя (2–60 символов), оценку и отзыв (10–1000 символов).',rate_limit:'Подождите минуту перед отправкой следующего отзыва.',error:'Сохранение отзыва не подтверждено. Проверьте соединение и попробуйте снова.',
   demo:'ДЕМО · ПРИМЕР',demoName:'Демо-клиент',demoRole:'Пример — не отзыв реального клиента',demoMessage:'Продуманный интерфейс, понятное общение и внимание к мелочам.',reviewsLabel:'Отзывы клиентов',stars:'из 5',client:'Клиент',
  }
 };
 const form=document.querySelector('#feedback-form');
 const list=document.querySelector('#review-list');
 const submit=form.querySelector('button[type="submit"]');
 const status=document.querySelector('#feedback-status');
 const availability=document.querySelector('#feedback-availability');
 let reviews=[];let configured=false;let busy=false;let loading=false;let state='notReady';let statusKey='';let currentLanguage=document.documentElement.lang;let generation=0;
 const t=()=>copy[currentLanguage]||copy.en;
 function node(tag,className,text){const element=document.createElement(tag);element.className=className;if(text!==undefined)element.textContent=text;return element;}
 function renderReviews(){
  const items=[{demo:true,name:t().demoName,role:t().demoRole,message:t().demoMessage,rating:5},...reviews.slice(0,3)];
  list.replaceChildren();
  for(const review of items){
   const card=node('article',`review-card${review.demo?' review-demo':''}`);
   const top=node('div','review-top');const rating=Math.min(5,Math.max(1,Number(review.rating)||5));
   const stars=node('span','review-stars','★'.repeat(rating)+'☆'.repeat(5-rating));stars.setAttribute('aria-label',`${rating} ${t().stars}`);top.append(stars);
   if(review.demo)top.append(node('span','demo-label',t().demo));
   else if(review.created_at){const date=new Date(review.created_at);if(!Number.isNaN(date.getTime())){const time=node('time','review-date',new Intl.DateTimeFormat(currentLanguage,{month:'short',day:'numeric',year:'numeric'}).format(date));time.dateTime=date.toISOString();top.append(time);}}
   const quote=node('blockquote','',review.message);const author=node('div','review-author');
   const avatar=node('span','review-avatar',Array.from(review.name||t().client)[0].toUpperCase());avatar.setAttribute('aria-hidden','true');
   const details=node('div','');details.append(node('strong','',review.name),node('small','',review.role||t().client));author.append(avatar,details);card.append(top,quote,author);list.append(card);
  }
  document.querySelector('#feedback-count').textContent=`${String(items.length).padStart(2,'0')} / 04`;
  list.setAttribute('aria-label',t().reviewsLabel);
 }
 function updateControls(){
  submit.disabled=busy||!configured;
  submit.querySelector('[data-feedback-copy]').textContent=t()[busy?'sending':'submit'];
  form.setAttribute('aria-busy',String(busy));
  availability.hidden=state==='ready';availability.textContent=t()[state]||'';
  status.textContent=t()[statusKey]||'';status.dataset.state=statusKey==='success'?'success':'error';
 }
 function translate(){
  currentLanguage=document.documentElement.lang;
  document.querySelectorAll('[data-feedback-copy]').forEach(el=>el.textContent=t()[el.dataset.feedbackCopy]);
  document.querySelectorAll('[data-feedback-placeholder]').forEach(el=>el.placeholder=t()[el.dataset.feedbackPlaceholder]);
  form.querySelectorAll('[name="rating"]').forEach(input=>input.setAttribute('aria-label',`${input.value} ${t().stars}`));
  renderReviews();updateControls();
 }
 async function loadReviews(){
  if(loading||busy)return;loading=true;const token=++generation;
  try{
   const response=await fetch('/api/feedback',{cache:'no-store',signal:AbortSignal.timeout(10000)});
   if(!response.ok)throw new Error();const data=await response.json();
   if(typeof data.configured!=='boolean'||!Array.isArray(data.reviews))throw new Error();
   if(token!==generation)return;
   configured=data.configured;if(!configured)statusKey='';reviews=data.reviews.slice(0,3);state=configured?'ready':'notReady';renderReviews();
  }catch{if(token===generation){state='unavailable';configured=false;}}
  finally{loading=false;updateControls();}
 }
 form.addEventListener('input',()=>{
  document.querySelector('#message-count').textContent=`${form.elements.message.value.length} / 1000`;
  const rating=Number(form.elements.rating.value);
  form.querySelectorAll('.rating-choice').forEach(label=>label.classList.toggle('rated',Number(label.querySelector('input').value)<=rating));
 });
 form.addEventListener('submit',async event=>{
  event.preventDefault();if(busy||!configured)return;
  const data={name:form.elements.name.value.trim(),role:form.elements.role.value.trim(),message:form.elements.message.value.trim(),rating:Number(form.elements.rating.value),website:form.elements.website.value};
  if(!form.reportValidity()||data.name.length<2||data.message.length<10){statusKey='invalid';updateControls();return;}
  busy=true;generation++;statusKey='';updateControls();
  try{
   const response=await fetch('/api/feedback',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(12000)});
   const result=await response.json();
   if(!response.ok||!result.review?.id){statusKey=result.error==='rate_limit'?'rate_limit':result.error==='invalid'?'invalid':result.error==='not_configured'?'notReady':'error';if(result.error==='not_configured'){configured=false;state='notReady';}return;}
   reviews=[result.review,...reviews.filter(review=>review.id!==result.review.id)].slice(0,3);renderReviews();form.reset();form.dispatchEvent(new Event('input'));statusKey='success';
  }catch{statusKey='error';}
  finally{busy=false;updateControls();}
 });
 document.addEventListener('portfolio:language',translate);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadReviews();});
 setInterval(()=>{if(!document.hidden)loadReviews();},60000);
 translate();loadReviews();
})();
