/* Third Eye — local notification scheduler.
   Uses @capacitor/local-notifications when running inside the APK.
   In a plain browser this file does nothing (safe no-op). */
(function(){
  function cap(){ return window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications; }

  function randInt(n){ return Math.floor(Math.random()*n); }
  function pickQuote(){ const q=window.TE_QUOTES||["Practice today."]; return q[randInt(q.length)]; }

  /* Two random times per day between 08:30 and 21:30, at least 3h apart */
  function twoRandomTimes(dayOffset){
    const base=new Date();
    base.setDate(base.getDate()+dayOffset);
    function at(minOfDay){
      const d=new Date(base);
      d.setHours(0, minOfDay, 0, 0);
      return d;
    }
    const start=8*60+30, end=21*60+30;
    let m1=start+randInt(end-start-180);
    let m2=m1+180+randInt(end-(m1+180));
    return [at(m1), at(m2)];
  }

  async function scheduleAll(){
    const LN=cap(); if(!LN) return;
    try{
      const perm=await LN.requestPermissions();
      if(perm.display!=="granted") return;
      await LN.cancel({notifications:(await LN.getPending()).notifications||[]}).catch(()=>{});
      const notifs=[]; let id=1;
      for(let day=0; day<7; day++){                 /* schedule a rolling week */
        for(const when of twoRandomTimes(day)){
          if(when<=new Date()) continue;
          notifs.push({
            id:id++,
            title:"👁️ Third Eye",
            body:pickQuote(),
            schedule:{ at:when },
            smallIcon:"ic_stat_eye",
            sound:null
          });
        }
      }
      if(notifs.length) await LN.schedule({notifications:notifs});
    }catch(e){ console.warn("notif scheduling failed", e); }
  }

  /* Re-schedule on every app launch so the rolling week never runs out */
  if(document.readyState==="complete") scheduleAll();
  else window.addEventListener("load", scheduleAll);
})();
