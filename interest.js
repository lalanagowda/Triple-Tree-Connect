(()=>{
const form=document.getElementById('interestForm'),upload=form.querySelector('[type=file]'),note=upload.nextElementSibling
upload.onchange=()=>{
 const file=upload.files[0]
 const error=file&&(!['image/png','image/jpeg'].includes(file.type)||file.size>5242880)?'Choose a PNG or JPEG up to 5 MB.':''
 upload.setCustomValidity(error)
 note.textContent=error||file?.name||'Choose or drop an image here'
}
upload.onchange()
const encode=s=>btoa(s).match(/.{1,76}/g).join('\r\n')
form.onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(form),file=upload.files[0],subject=form.dataset.role+' enquiry | Triple Tree Connect'
 const body=Array.from(data).filter(([,v])=>v.trim()).map(([k,v])=>k+': '+v.trim()).join('\n\n')
 requestData={subject,body,copyTo:data.get('Email'),filename:'Enquiry.txt'}
 openModal(`<h2 id="modalTitle">Review enquiry</h2><p>To ${email}</p><div class="letter">${esc(body)}</div><p class="form-note">${file?'Image: '+esc(file.name)+'. Download the draft to include your image.':'Open the draft in your email app.'} Review it and press Send. If your app cannot edit a downloaded draft, copy the message into a new email${file?' and attach your image manually':''}.</p><div class="modal-actions">${file?'':'<button class="btn btn-green" data-send-email>Open email draft</button>'}<button class="btn btn-green" id="saveDraft">Download draft${file?' with image':''}</button><button class="btn btn-outline" data-copy>Copy message</button></div><p id="modalStatus" role="status"></p>`)
 document.getElementById('saveDraft').onclick=async()=>{
 const sep='TTC-'+Date.now()
 const lines=['X-Unsent: 1','To: '+email,'Subject: '+subject,'MIME-Version: 1.0','Content-Type: multipart/mixed; boundary="'+sep+'"','','--'+sep,'Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',encode(Array.from(new TextEncoder().encode(body),n=>String.fromCharCode(n)).join(''))]
 if(file){
 const bytes=new Uint8Array(await file.arrayBuffer())
 let raw=''
 for(let i=0;i<bytes.length;i+=16384)raw+=String.fromCharCode(...bytes.subarray(i,i+16384))
 lines.push('--'+sep,'Content-Type: '+file.type,'Content-Disposition: attachment; filename="image.'+(file.type==='image/png'?'png':'jpg')+'"','Content-Transfer-Encoding: base64','',encode(raw))
 }
 lines.push('--'+sep+'--','')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'message/rfc822'}))
 a.download=form.dataset.role+'-enquiry.eml'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }
}
})()
