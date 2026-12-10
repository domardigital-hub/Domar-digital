
const menu=document.querySelector('.menu'),links=document.querySelector('.links');
if(menu)menu.onclick=()=>{links.style.display=links.style.display==='flex'?'none':'flex';links.style.flexDirection='column';links.style.position='absolute';links.style.top='70px';links.style.right='4%';links.style.padding='20px';links.style.background='#fff';links.style.border='1px solid #e6eaf0';links.style.borderRadius='15px'};
document.querySelectorAll('.demo-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();f.querySelector('.msg').textContent='Thank you! Your enquiry has been submitted. We will contact you shortly.';f.reset()}));
