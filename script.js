document.getElementById('themeBtn').onclick=()=>document.body.classList.toggle('dark');
document.getElementById('contactForm').addEventListener('submit',async(e)=>{
e.preventDefault();
const data={name:name.value,email:email.value,message:message.value};
try{
await fetch('http://localhost:5000/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
status.innerText='Message Sent';
}catch(err){status.innerText='Backend not connected';}
});