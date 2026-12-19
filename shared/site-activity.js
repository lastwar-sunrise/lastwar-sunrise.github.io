"use strict";
(function(){
    const scriptUrl=document.currentScript&&document.currentScript.src;
    const intervalMs=5*60*1000,minGapMs=60*1000;
    let client=null,initializing=null,pending=false,lastUser="",lastAttempt=0;
    function loadScript(src){
        return new Promise((resolve,reject)=>{
            const script=document.createElement("script");
            script.src=src;script.onload=resolve;script.onerror=reject;
            document.head.appendChild(script);
        });
    }
    async function getClient(){
        if(client)return client;
        if(initializing)return initializing;
        initializing=(async()=>{
            let existing=window.SunrisePresenceClient;
            if(!existing){
                if(typeof SupabaseUrl==="undefined"||typeof SupabasePublishableKey==="undefined"){
                    if(!scriptUrl)return null;
                    await loadScript(new URL("../train/config.js",scriptUrl).href);
                }
                const key="sb-"+new URL(SupabaseUrl).hostname.split(".")[0]+"-auth-token";
                try{if(!localStorage.getItem(key))return null;}catch{return null;}
                if(!window.supabase||!window.supabase.createClient)
                    await loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2");
                existing=window.supabase.createClient(SupabaseUrl,SupabasePublishableKey,{
                    auth:{autoRefreshToken:false,detectSessionInUrl:false}
                });
            }
            client=existing;
            client.auth.onAuthStateChange(event=>{
                if(event==="SIGNED_OUT"){lastUser="";lastAttempt=0;return;}
                if(event==="SIGNED_IN"||event==="INITIAL_SESSION")setTimeout(report,0);
            });
            return client;
        })().catch(()=>null).finally(()=>{initializing=null;});
        return initializing;
    }
    async function report(){
        if(document.visibilityState==="hidden"||navigator.onLine===false||pending)return;
        pending=true;
        try{
            const db=await getClient();
            if(!db)return;
            const session=await db.auth.getSession();
            if(session.error)return;
            const user=session.data.session&&session.data.session.user;
            if(!user){lastUser="";lastAttempt=0;return;}
            if(lastUser!==user.id){lastUser=user.id;lastAttempt=0;}
            const now=Date.now();
            if(lastAttempt&&now-lastAttempt<minGapMs)return;
            lastAttempt=now;
            const result=await db.rpc("record_site_activity");
            if(result.error){lastAttempt=0;return;}
            if(result.data===true)document.dispatchEvent(new Event("sunriseActivityRecorded"));
        }catch{lastAttempt=0;}
        finally{pending=false;}
    }
    function start(){
        report();
        document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")report();});
        window.addEventListener("pageshow",report);
        window.addEventListener("online",report);
        window.addEventListener("storage",event=>{if(event.key&&event.key.endsWith("-auth-token"))report();});
        setInterval(report,intervalMs);
    }
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});
    else start();
})();
