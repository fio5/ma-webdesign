// API_URL: Google Apps Script web app URL (set after deploying apps-script.gs). Empty = draft/preview mode.
window.API_URL = "https://script.google.com/macros/s/AKfycbyxS5lPienKxlye4UbRkpuJdXzbhj2N69cR6LBFQEQCDltd9t83MzTApxreGk-8fzks/exec";
window.DEFAULT_CONFIG = {
  brand:{name:"MA_WebDesign", name_ar:"MA_WebDesign", tagline:"WEB DESIGN + DEVELOPMENT", tagline_ar:"تصميم وتطوير المواقع", footer:"Web Design + Development", footer_ar:"تصميم وتطوير المواقع", year:"2026"},
  theme:{bg:"#070b16", bg2:"#0c1226", ink:"#eef2fb", muted:"#8f9ab6", blue:"#2f6bff", blue2:"#5aa2ff", amber:"#ffb454"},
  hero:{title:"Your business deserves a site that <b>pulls people in</b>.", title_ar:"شغلك يستاهل موقع <b>يشدّ الناس</b>", lead:"", lead_ar:"", cta1:"Start a project", cta1_ar:"ابدأ مشروعك", cta2:"See my work", cta2_ar:"شاهد أعمالي"},
  contact:{whatsapp:"201121866814", phone:"01121866814", handle:"@MA_WebDesign", email:"", title:"Have a project in mind? <b>Let's talk.</b>", title_ar:"عندك مشروع في بالك؟ <b>خلّينا نتكلم.</b>", text:"Message me on WhatsApp or leave a note and I will get back to you.", text_ar:"راسلني على واتساب أو اترك رسالة وسأرد عليك.", button:"Chat on WhatsApp", button_ar:"تحدث معي على واتساب", showForm:true},
  social:[],
  services:{tag:"SERVICES", tag_ar:"الخدمات", title:"Everything your brand needs to <b>launch online.</b>", title_ar:"كل ما تحتاجه علامتك للانطلاق <b>على الإنترنت.</b>", items:[
    {title:"Website design", title_ar:"تصميم المواقع", text:"Custom layouts, typography and motion that fit your brand, on desktop and mobile.", text_ar:"تصاميم وخطوط وحركة مصممة خصيصًا لتناسب علامتك، على الكمبيوتر والموبايل.", price:"", price_ar:""},
    {title:"Development", title_ar:"البرمجة والتطوير", text:"Fast, clean code. Responsive pages with smooth interactions and no bloat.", text_ar:"كود نظيف وسريع. صفحات متجاوبة مع تفاعلات سلسة وبدون تعقيد زائد.", price:"", price_ar:""},
    {title:"Online stores", title_ar:"المتاجر الإلكترونية", text:"Product pages, cart and ordering flows, including WhatsApp ordering for local shops.", text_ar:"صفحات منتجات وسلة وطلب، بما في ذلك الطلب عبر واتساب للمحلات المحلية.", price:"", price_ar:""}]},
  work:{tag:"SELECTED WORK", tag_ar:"من أعمالي", title:"A store built from <b>scratch.</b>", title_ar:"متجر مبني <b>من الصفر.</b>", items:[
    {title:"Sandy's Touch", title_ar:"Sandy's Touch", category:"E-COMMERCE", category_ar:"تجارة إلكترونية", text:"An online store with a soft, elegant look, product browsing and a simple ordering flow.", text_ar:"متجر إلكتروني بشكل ناعم وأنيق، مع تصفح للمنتجات وطريقة طلب بسيطة.", chips:"UI design, Development, E-commerce", chips_ar:"تصميم واجهات, تطوير, تجارة إلكترونية", url:"https://sandystouch.github.io/sandys-touch/", image:""}]},
  process:{tag:"PROCESS", tag_ar:"طريقة العمل", title:"Simple, clear, <b>no surprises.</b>", title_ar:"بسيطة وواضحة، <b>بدون مفاجآت.</b>", items:[
    {title:"Talk", title_ar:"نتحدث", text:"You tell me about your brand and what you need.", text_ar:"تخبرني عن علامتك وما تحتاجه."},
    {title:"Design", title_ar:"نصمم", text:"I shape the look and you approve it.", text_ar:"أصمم الشكل وأنت توافق عليه."},
    {title:"Build", title_ar:"نبني", text:"Clean code, tested on phone and desktop.", text_ar:"كود نظيف، مجرَّب على الموبايل والكمبيوتر."},
    {title:"Launch", title_ar:"نطلق", text:"Your site goes live and I stay available.", text_ar:"موقعك يصبح متاحًا وأبقى معك للمتابعة."}]},
  testimonials:{tag:"CLIENTS", tag_ar:"العملاء", title:"What clients <b>say.</b>", title_ar:"ماذا يقول <b>العملاء.</b>", items:[]},
  ui:{whatsapp:"WhatsApp", whatsapp_ar:"واتساب", visit:"Visit the site ↗", visit_ar:"زيارة الموقع ↗", contact:"CONTACT", contact_ar:"تواصل", name_ph:"Your name", name_ph_ar:"اسمك", contact_ph:"Phone or email", contact_ph_ar:"رقم الهاتف أو البريد", msg_ph:"Tell me about your project", msg_ph_ar:"احكِ لي عن مشروعك", send:"Send message", send_ar:"إرسال الرسالة", sent:"Sent. Thank you!", sent_ar:"تم الإرسال. شكرًا لك!", fail:"Could not send. Please use WhatsApp.", fail_ar:"تعذر الإرسال. استخدم واتساب من فضلك."},
  sections:[{id:"services",label:"Services",label_ar:"الخدمات",show:true},{id:"work",label:"Work",label_ar:"الأعمال",show:true},{id:"testimonials",label:"Testimonials",label_ar:"آراء العملاء",show:true},{id:"process",label:"Process",label_ar:"طريقة العمل",show:true},{id:"contact",label:"Contact",label_ar:"تواصل",show:true}]
};
