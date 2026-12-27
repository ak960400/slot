    /* ===== 가로 화면 최적화 (12-26): 휴대폰을 눕혔을 때(높이가 낮은 가로) 메뉴를 넓게 쓰고 칸을 촘촘히. 가로 화면에서는 메뉴를 가운데로(오른쪽 그림이 없는 화면).
       다른 창과 같은 파일을 고치지 않으려고 page.css 대신 여기서 스타일을 넣는다 ===== */
    document.head.insertAdjacentHTML("beforeend", `<style id="landcss">
#menu:has(.chl){padding-bottom:max(84px,calc(70px + env(safe-area-inset-bottom)))!important}#menu[data-v=names] h1,#menu[data-v=new] h1{position:relative!important;top:auto!important;left:auto!important;right:auto!important;translate:none!important}
@media (min-aspect-ratio:1/1){#menu:not([data-v=start],[data-v=names],[data-v=new],[data-v=home],[data-v=pin],[data-v=cls])>div:not(#mart){margin:auto!important}#menu:not([data-v=start],[data-v=names],[data-v=new],[data-v=home],[data-v=pin],[data-v=cls]) #mart::after{background:#08080bb0!important}}
@media (orientation:landscape) and (max-height:560px){
#menu:not([data-v=start],[data-v=names],[data-v=new],[data-v=home],[data-v=pin],[data-v=cls])>div:not(#mart){width:min(94vw,1100px)!important;max-width:none!important;margin:0 auto!important}
.chl{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:7px!important}.rdl{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px!important}#mbox [data-hb=next]{padding:6px 12px!important;min-height:0!important;margin-bottom:6px!important}
.chl .mode{min-height:62px!important;padding:7px 9px!important}.chl .mode b{font-size:18px!important}.chl .mode small{font-size:12px!important;display:-webkit-box!important;-webkit-line-clamp:1!important;-webkit-box-orient:vertical!important;overflow:hidden!important}#menu:has(.chl){padding-bottom:78px!important}
.rdl button{min-height:70px!important;padding:7px 9px!important}.rdl b{font-size:15px!important}.rdl small{font-size:12px!important}
.mor{grid-template-columns:repeat(4,minmax(0,1fr))!important}.mor .btn{min-height:46px!important}
.myg{grid-template-columns:repeat(10,minmax(0,1fr))!important}.myg .cell{width:38px!important;height:38px!important}
.zn{padding:6px 12px!important}.zn h2{font-size:20px!important}#menu .zn p:not(.zel){display:none}#menu:has(.zn) .fls{max-height:calc(100vh - 190px)!important;margin:6px 0!important}
.zns{grid-template-columns:repeat(4,minmax(0,1fr))!important}.zns button{min-height:0!important}
.xpl{gap:6px!important}
#menu .mt{margin:4px 0!important}.ncl img{aspect-ratio:16/9!important}.ncl small{display:none!important}.ncl{margin:4px 0 6px!important}#menu[data-v=new] h1,#menu[data-v=names] h1{width:min(300px,40vw)!important}
}
</style>`);
