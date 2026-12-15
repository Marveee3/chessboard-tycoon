import{t as s,S as a,s as o}from"./index-od-ZNpq9.js";
class p{constructor(){this.root=null}enter(){const t=document.getElementById("hud"),e=document.createElement("div");e.className="menu-scene",e.innerHTML=`
      <div class="menu-center">
        <div class="menu-title">
          <div class="menu-super">${s("menu.title.superIdle")}</div>
          <div class="menu-chess">${s("menu.title.chess")}<span class="menu-king">♔</span></div>
        </div>
        <div class="menu-buttons">
          <button class="btn btn-play">${s("menu.play")}</button>
          <button class="btn btn-hats">${s("menu.hatCollection")}</button>
        </div>
      </div>
    `,t.appendChild(e),this.root=e,e.querySelector(".btn-play").addEventListener("click",()=>{a.init(),a.play("uiClick"),o.showGame()}),e.querySelector(".btn-hats").addEventListener("click",()=>{a.play("uiClick"),o.showHats()})}exit(){var t;(t=this.root)==null||t.remove(),this.root=null}update(){}render(t){const e=document.getElementById("game");e&&(t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,e.width,e.height))}}export{p as MenuScene};
