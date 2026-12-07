const $ = (id) => document.getElementById(id);
const modal = $("modal"), content = $("toolContent"), message = $("toolMessage");
let activeTool = "";
$("year").textContent = new Date().getFullYear();
if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

$("searchInput").addEventListener("input", e => {
  const q = e.target.value.toLowerCase().trim(); let visible = 0;
  document.querySelectorAll(".tool-card").forEach(card => {
    const show = (card.innerText + " " + card.dataset.search).toLowerCase().includes(q);
    card.hidden = !show; if(show) visible++;
  });
  document.querySelectorAll(".category-block").forEach(block => block.hidden = ![...block.querySelectorAll(".tool-card")].some(c=>!c.hidden));
  $("resultCount").textContent = visible + " tools";
  $("noResults").hidden = visible !== 0;
});
document.querySelectorAll(".tool-card").forEach(card => card.addEventListener("click",()=>openTool(card.dataset.tool)));
$("closeModal").addEventListener("click",closeTool);
modal.addEventListener("click",e=>{if(e.target===modal)closeTool()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeTool()});
function closeTool(){modal.hidden=true;content.innerHTML="";message.textContent="";document.body.style.overflow=""}
function openTool(tool){
  activeTool=tool;message.textContent="";modal.hidden=false;document.body.style.overflow="hidden";
  const titles={"pdf-jpg":"PDF to JPG / PDF से JPG","jpg-pdf":"JPG to PDF / फोटो से PDF","merge-pdf":"Merge PDF / PDF जोड़ें","split-pdf":"Split PDF / PDF अलग करें","compress-image":"Image Compressor / फोटो का साइज कम करें","resize-image":"Image Resizer / फोटो का आकार बदलें","convert-image":"Image Converter / फोटो का फॉर्मेट बदलें","crop-image":"Image Cropper / फोटो काटें","age":"Age Calculator / उम्र कैलकुलेटर","percentage":"Percentage Calculator / प्रतिशत कैलकुलेटर","emi":"EMI Calculator / EMI कैलकुलेटर","word":"Word Counter / शब्द गिनें"};
  $("modalTitle").textContent=titles[tool]||"Tool"; content.innerHTML=templates[tool](); wire(tool);
}
const fileField=(id,multiple=false,accept="*/*")=>`<div class="field"><label for="${id}">Choose file / फाइल चुनें</label><input class="file-input" id="${id}" type="file" accept="${accept}" ${multiple?"multiple":""}></div>`;
const btn=(label="Process / शुरू करें")=>`<button class="primary-btn" id="runTool">${label}</button>`;
const templates={
"pdf-jpg":()=>`${fileField("file",false,"application/pdf")}<div class="field"><label>Page number / पेज नंबर</label><input id="pageNum" type="number" min="1" value="1"></div><p class="muted-help">PDF का चुना हुआ पेज JPG इमेज के रूप में डाउनलोड होगा।</p>${btn("Convert to JPG / JPG बनाएं")}`,
"jpg-pdf":()=>`${fileField("files",true,"image/jpeg,image/png,image/webp")}<p class="muted-help">एक या अधिक JPG/PNG/WebP इमेज चुनें। हर इमेज PDF के अलग पेज पर होगी।</p>${btn("Create PDF / PDF बनाएं")}`,
"merge-pdf":()=>`${fileField("files",true,"application/pdf")}<p class="muted-help">PDF फाइलों को जिस क्रम में चुनेंगे, उसी क्रम में जोड़ा जाएगा।</p>${btn("Merge PDFs / PDF जोड़ें")}`,
"split-pdf":()=>`${fileField("file",false,"application/pdf")}<div class="field"><label>Pages / पेज (उदाहरण: 1,3,5-7)</label><input id="pages" placeholder="1,3,5-7"></div><p class="muted-help">चुने हुए पेज एक नई PDF में सेव होंगे।</p>${btn("Extract pages / पेज निकालें")}`,
"compress-image":()=>`${fileField("file",false,"image/*")}<div class="row-fields"><div class="field"><label>Quality / क्वालिटी (10–100%)</label><input id="quality" type="number" min="10" max="100" value="75"></div><div class="field"><label>Output format</label><select id="format"><option value="image/jpeg">JPG</option><option value="image/webp">WebP</option></select></div></div><p class="muted-help">कम quality चुनने पर फाइल छोटी होगी। पारदर्शी PNG का बैकग्राउंड JPG में सफेद हो सकता है।</p>${btn("Compress image / साइज कम करें")}`,
"resize-image":()=>`${fileField("file",false,"image/*")}<div class="row-fields"><div class="field"><label>Width / चौड़ाई (px)</label><input id="width" type="number" min="1" placeholder="जैसे 800"></div><div class="field"><label>Height / ऊंचाई (px)</label><input id="height" type="number" min="1" placeholder="जैसे 600"></div></div><label class="muted-help"><input id="keepRatio" type="checkbox" checked> Keep aspect ratio / अनुपात बनाए रखें</label><p></p>${btn("Resize & download / डाउनलोड करें")}`,
"convert-image":()=>`${fileField("file",false,"image/*")}<div class="field"><label>Convert to / किसमें बदलें</label><select id="format"><option value="image/jpeg">JPG</option><option value="image/png">PNG</option><option value="image/webp">WebP</option></select></div>${btn("Convert image / बदलें")}`,
"crop-image":()=>`${fileField("file",false,"image/*")}<div class="row-fields"><div class="field"><label>Left (px)</label><input id="left" type="number" min="0" value="0"></div><div class="field"><label>Top (px)</label><input id="top" type="number" min="0" value="0"></div><div class="field"><label>Width (px)</label><input id="width" type="number" min="1" placeholder="Width"></div><div class="field"><label>Height (px)</label><input id="height" type="number" min="1" placeholder="Height"></div></div><p class="muted-help">Crop coordinates original image pixels में हैं।</p>${btn("Crop & download / डाउनलोड करें")}`,
"age":()=>`<div class="field"><label>Date of birth / जन्मतिथि</label><input id="dob" type="date"></div>${btn("Calculate age / उम्र निकालें")}<div id="calcResult"></div>`,
"percentage":()=>`<div class="field"><label>Obtained value / प्राप्त अंक</label><input id="obtained" type="number" placeholder="जैसे 420"></div><div class="field"><label>Total value / कुल अंक</label><input id="total" type="number" placeholder="जैसे 500"></div>${btn("Calculate / निकालें")}<div id="calcResult"></div>`,
"emi":()=>`<div class="field"><label>Loan amount (₹) / लोन राशि</label><input id="principal" type="number" min="1" placeholder="जैसे 500000"></div><div class="row-fields"><div class="field"><label>Annual interest (%) / सालाना ब्याज</label><input id="rate" type="number" min="0" step="0.01" placeholder="जैसे 10"></div><div class="field"><label>Tenure (years) / अवधि</label><input id="years" type="number" min="1" placeholder="जैसे 5"></div></div>${btn("Calculate EMI / EMI निकालें")}<div id="calcResult"></div><p class="muted-help">यह अनुमान है। बैंक की फीस, टैक्स और बदलती ब्याज दरें शामिल नहीं हैं।</p>`,
"word":()=>`<div class="field"><label>Enter or paste text / टेक्स्ट लिखें</label><textarea id="textInput" placeholder="यहां अपना टेक्स्ट लिखें..."></textarea></div><div class="result" id="wordResult">Words: 0 | Characters: 0 | बिना spaces: 0</div>`
};
function wire(tool){
 const run=$("runTool");
 if(tool==="word"){const t=$("textInput");const update=()=>{const s=t.value;const words=s.trim()?s.trim().split(/\s+/u).length:0;$("wordResult").textContent=`Words / शब्द: ${words}  |  Characters / अक्षर: ${s.length}  |  बिना spaces: ${s.replace(/\s/g,"").length}`};t.addEventListener("input",update);return}
 if(!run)return;
 run.addEventListener("click",async()=>{
  message.textContent="";run.disabled=true;run.textContent="Please wait / कृपया प्रतीक्षा करें...";
  try{await actions[tool]()}catch(err){message.textContent=err.message||"Something went wrong. / कुछ समस्या हुई।"}
  finally{run.disabled=false;run.textContent="Process again / फिर से करें"}
 });
}
function downloadBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)}
function getFile(id){const f=$(id)?.files?.[0];if(!f)throw Error("Please choose a file first. / पहले फाइल चुनें।");return f}
function readArray(file){return file.arrayBuffer()}
function loadImage(file){return new Promise((resolve,reject)=>{const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{URL.revokeObjectURL(url);resolve(img)};img.onerror=()=>reject(Error("Image could not be opened."));img.src=url})}
function canvasBlob(canvas,type,quality){return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error("Could not create image.")),type,quality))}
function imageCanvas(img,w=img.naturalWidth,h=img.naturalHeight){const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(img,0,0,w,h);return c}
function saveResult(html){$("calcResult").innerHTML=html}
const actions={
"pdf-jpg":async()=>{const f=getFile("file");if(!window.pdfjsLib)throw Error("PDF library did not load. Check your internet connection.");const pdf=await pdfjsLib.getDocument({data:await readArray(f)}).promise;const n=Number($("pageNum").value);if(n<1||n>pdf.numPages)throw Error(`Choose a page from 1 to ${pdf.numPages}.`);const page=await pdf.getPage(n),viewport=page.getViewport({scale:1.7}),canvas=document.createElement("canvas");canvas.width=viewport.width;canvas.height=viewport.height;await page.render({canvasContext:canvas.getContext("2d"),viewport}).promise;downloadBlob(await canvasBlob(canvas,"image/jpeg",.92),`toolsathi-page-${n}.jpg`);},
"jpg-pdf":async()=>{const files=[...$("files").files];if(!files.length)throw Error("Choose at least one image.");if(!window.PDFLib)throw Error("PDF library did not load. Check your internet connection.");const doc=await PDFLib.PDFDocument.create();for(const f of files){const img=await loadImage(f),c=imageCanvas(img);const jpg=await canvasBlob(c,"image/jpeg",.92),bytes=await jpg.arrayBuffer();const embedded=await doc.embedJpg(bytes),page=doc.addPage([embedded.width,embedded.height]);page.drawImage(embedded,{x:0,y:0,width:embedded.width,height:embedded.height});}downloadBlob(new Blob([await doc.save()],{type:"application/pdf"}),"toolsathi-images.pdf");},
"merge-pdf":async()=>{const files=[...$("files").files];if(files.length<2)throw Error("Choose at least two PDF files.");if(!window.PDFLib)throw Error("PDF library did not load. Check your internet connection.");const out=await PDFLib.PDFDocument.create();for(const f of files){const src=await PDFLib.PDFDocument.load(await readArray(f));const pages=await out.copyPages(src,src.getPageIndices());pages.forEach(p=>out.addPage(p));}downloadBlob(new Blob([await out.save()],{type:"application/pdf"}),"toolsathi-merged.pdf");},
"split-pdf":async()=>{const f=getFile("file");if(!window.PDFLib)throw Error("PDF library did not load. Check your internet connection.");const src=await PDFLib.PDFDocument.load(await readArray(f)),raw=$("pages").value.trim();if(!raw)throw Error("Enter page numbers, for example 1,3,5-7.");const indexes=new Set();for(const part of raw.split(",")){const bits=part.trim().split("-").map(Number);if(bits.some(x=>!Number.isInteger(x)))throw Error("Invalid page range.");const start=bits[0],end=bits[1]||start;if(start<1||end>src.getPageCount()||end<start)throw Error(`Pages must be between 1 and ${src.getPageCount()}.`);for(let n=start;n<=end;n++)indexes.add(n-1);}const out=await PDFLib.PDFDocument.create(),pages=await out.copyPages(src,[...indexes].sort((a,b)=>a-b));pages.forEach(p=>out.addPage(p));downloadBlob(new Blob([await out.save()],{type:"application/pdf"}),"toolsathi-pages.pdf");},
"compress-image":async()=>{const f=getFile("file"),img=await loadImage(f);let q=Number($("quality").value);if(q<10||q>100)throw Error("Quality must be from 10 to 100.");const blob=await canvasBlob(imageCanvas(img),$("format").value,q/100);downloadBlob(blob,"toolsathi-compressed."+(blob.type==="image/webp"?"webp":"jpg"));message.textContent=`Original: ${(f.size/1024).toFixed(1)} KB · New: ${(blob.size/1024).toFixed(1)} KB`;},
"resize-image":async()=>{const f=getFile("file"),img=await loadImage(f);let w=Number($("width").value),h=Number($("height").value);if(!w||!h||w<1||h<1)throw Error("Enter valid width and height.");if($("keepRatio").checked){const ratio=img.naturalWidth/img.naturalHeight;if(w&&h){if(w/img.naturalWidth<h/img.naturalHeight)h=Math.round(w/ratio);else w=Math.round(h*ratio);}}const blob=await canvasBlob(imageCanvas(img,w,h),"image/png");downloadBlob(blob,"toolsathi-resized.png");},
"convert-image":async()=>{const f=getFile("file"),img=await loadImage(f),type=$("format").value,blob=await canvasBlob(imageCanvas(img),type,.92);downloadBlob(blob,"toolsathi-converted."+({ "image/jpeg":"jpg","image/png":"png","image/webp":"webp"}[type]));},
"crop-image":async()=>{const f=getFile("file"),img=await loadImage(f),x=Number($("left").value),y=Number($("top").value),w=Number($("width").value),h=Number($("height").value);if(!w||!h||x<0||y<0||x+w>img.naturalWidth||y+h>img.naturalHeight)throw Error(`Crop area must fit inside image (${img.naturalWidth} × ${img.naturalHeight}).`);const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(img,x,y,w,h,0,0,w,h);downloadBlob(await canvasBlob(c,"image/png"),"toolsathi-cropped.png");},
"age":async()=>{const v=$("dob").value;if(!v)throw Error("Select your date of birth.");const dob=new Date(v+"T00:00:00"),now=new Date();if(dob>now)throw Error("Date of birth cannot be in the future.");let y=now.getFullYear()-dob.getFullYear(),m=now.getMonth()-dob.getMonth(),d=now.getDate()-dob.getDate();if(d<0){m--;d+=new Date(now.getFullYear(),now.getMonth(),0).getDate()}if(m<0){y--;m+=12}saveResult(`<div class="result"><b>${y} years, ${m} months, ${d} days</b><br>उम्र: ${y} साल, ${m} महीने, ${d} दिन</div>`);},
"percentage":async()=>{const a=Number($("obtained").value),b=Number($("total").value);if(!Number.isFinite(a)||!Number.isFinite(b)||b<=0||a<0)throw Error("Enter valid numbers; total must be greater than zero.");saveResult(`<div class="result"><b>${(a/b*100).toFixed(2)}%</b><br>प्रतिशत: ${(a/b*100).toFixed(2)}%</div>`);},
"emi":async()=>{const p=Number($("principal").value),annual=Number($("rate").value),years=Number($("years").value);if(p<=0||annual<0||years<=0||![p,annual,years].every(Number.isFinite))throw Error("Enter valid loan amount, interest and tenure.");const r=annual/1200,n=years*12,emi=r===0?p/n:p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1),total=emi*n;saveResult(`<div class="result"><b>Monthly EMI: ₹${emi.toLocaleString("en-IN",{maximumFractionDigits:2})}</b><br>Total payment: ₹${total.toLocaleString("en-IN",{maximumFractionDigits:2})}<br>Total interest: ₹${(total-p).toLocaleString("en-IN",{maximumFractionDigits:2})}</div>`);}
};
