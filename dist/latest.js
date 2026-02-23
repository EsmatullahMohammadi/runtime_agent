"use strict";(()=>{function f(){let s=r=>{window.parent?.document?.dispatchEvent(new CustomEvent("NEXT_RUNTIME_ERROR",{detail:{error:r,timestamp:Date.now()}}))};window.onerror=function(r,n,o,p,c){let t=c?.stack;t&&(console.log("runtime error=======>",t),s(t))},window.addEventListener("unhandledrejection",r=>{let o=r.reason?.stack;o&&(console.log("unhandledrejection error=======>",o),s(o))});let d=console.error;console.error=(...r)=>{try{let n="";for(let o of r){if(o instanceof Error)n+=o.stack||o.message;else if(typeof o=="object")try{n+=JSON.stringify(o)}catch{n+=String(o)}else n+=String(o);n+=" "}n&&(console.log("hidration error======>",n.trim()),s(n.trim()))}catch{}d(...r)}}function w(){let s="preview",d=null,r="",n="",o=!1,p=()=>{let e=sessionStorage.getItem("active_project_id");if(!e)return;let a=sessionStorage.getItem(`working_mode_${e}`);(a==="editing"||a==="preview")&&(s=a,d=e)},c=()=>{document?.querySelector(".resize-handles-overlay")?.remove()},t=()=>{!r||!n||window.open(`${r}/dashboard/project/${n}?tab=Preview&target=ai`,"_blank")},i=()=>{if(!o||document.getElementById("craft-runtime-badge"))return;let e=document.createElement("div");e.id="craft-runtime-badge",e.style.position="fixed",e.style.bottom="16px",e.style.right="16px",e.style.zIndex="9999",e.style.cursor="pointer",e.innerHTML=`
      <div style="
        display:flex;
        align-items:center;
        gap:6px;
        padding:6px 10px;
        border-radius:999px;
        background:rgba(17,17,17,0.9);
        backdrop-filter:blur(12px);
        border:1px solid rgba(255,255,255,0.1);
        box-shadow:0 10px 30px rgba(0,0,0,0.3);
        font-size:10px;
        font-weight:bold;
        color:#ddd;
      ">
        Built with CraftApp
      </div>
    `,e.onclick=t,document.body.appendChild(e)},u=()=>{let{pathname:e}=window.parent.location;n=e.split("/customer/")[1]?.split("/")[0],r=window.parent.origin,e.startsWith("/customer/")&&"craftapp-ai"==="craftapp-ai"&&(o=!0,i())},l=(e,a)=>{s=e,d=a,sessionStorage.setItem("active_project_id",a),sessionStorage.setItem(`working_mode_${a}`,e),e==="preview"&&c(),e==="editing"&&g()},m=()=>{document.addEventListener("UPDATE_WORKING_MODE",e=>{let a=e;l(a.detail.mode,a.detail.projectId)})},g=()=>{window.DragAndDropRuntimeInit&&window.DragAndDropRuntimeInit()},y=()=>{window.PathTrackerRuntimeInit&&window.PathTrackerRuntimeInit()};p(),u(),m(),y(),s==="editing"&&g()}function h(){if(typeof window>"u")return;let s=t=>{console.log("laoding===========>",t),window.parent?.document?.dispatchEvent(new CustomEvent("NEXT_NAV_LOADING",{detail:{loading:t}}))},d=t=>{let i=t.replace(/[0-9a-fA-F\-]{36}/g,":id");return i=i.replace(/\b\d+\b/g,":id"),i=i.replace(/\/+$/,""),i||"/"},r=t=>t.replace(/^\/customer\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/,""),n=d(r(window.location.pathname))+window.location.search,o=()=>{let t=d(r(window.location.pathname))+window.location.search;t!==n&&(n=t,s(!1))};document.addEventListener("click",t=>{let i=t.target?.closest("a");if(!i||!i.href||i.href.startsWith("#")||i.target==="_blank")return;let u=new URL(i.href,window.location.origin),l=u.pathname;l=r(l);let m=d(l)+u.search,g=d(r(window.location.pathname))+window.location.search;m!==g&&s(!0)});let p=history.pushState;history.pushState=function(...t){p.apply(this,t),setTimeout(o,0)};let c=history.replaceState;history.replaceState=function(...t){c.apply(this,t),setTimeout(o,0)},window.addEventListener("popstate",()=>{setTimeout(o,0)})}(function(){f(),h(),w()})();})();
