setInterval(() => {
   let d, h, m, s, hrotation, mrotation, srotation, ampm;
   d =new Date();
   h = d.getHours();
   m = d.getMinutes();
   s = d.getSeconds();
   hrotation = h*30 +m/2;
   mrotation = m*6 ;
   srotation = s*6;
   if(h>=12){
    ampm = pm
   }else{
    ampm = am
   }
   Hhand.style.transform = `rotate(${hrotation}deg)`;
   Mhand.style.transform = `rotate(${mrotation}deg)`;
   Shand.style.transform = `rotate(${srotation}deg)`;
   Meridiem.innerHTML = ampm;
}, 1000);