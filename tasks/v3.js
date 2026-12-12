/* tasks v3 — الشكل الجديد + الشات + رشدي. ملف مستقل، بيتحمّل من index.html */
(function(){
"use strict";
var CSS = "/* ================= v3: الشكل الجديد + الشات ================= */\nbody{font-size:16px;line-height:1.62;letter-spacing:.1px}\n.wrap{max-width:680px;padding:0 16px}\n.tbt h1{font-size:21px;letter-spacing:-.4px}\n.tbt p{font-size:12px;opacity:.85}\n.topbar{padding:calc(env(safe-area-inset-top) + 10px) 0 6px}\n\n/* بطاقات أعمق */\n.hero,.todayCard,.group,.card,.report,.castCard,.fcStrip{\n  border-radius:26px;\n  box-shadow:0 1px 0 rgba(34,19,54,.04), 0 2px 6px -2px rgba(34,19,54,.06), 0 22px 40px -28px rgba(34,19,54,.55);\n  border:1px solid color-mix(in srgb,var(--ink) 7%,transparent);\n}\n[data-theme=\"dark\"] .hero,[data-theme=\"dark\"] .todayCard,[data-theme=\"dark\"] .group,[data-theme=\"dark\"] .card,[data-theme=\"dark\"] .castCard{\n  border-color:rgba(255,255,255,.07);box-shadow:0 1px 0 rgba(0,0,0,.5),0 24px 46px -30px rgba(0,0,0,.9);\n}\n.hero{padding:20px 18px 18px;background:\n  radial-gradient(120% 120% at 100% 0%, color-mix(in srgb,var(--violet) 10%,transparent), transparent 55%),\n  var(--card);}\n.ringWrap{width:112px;height:112px}\n.ring{width:112px;height:112px}\n.ringTxt .pc{font-size:30px;letter-spacing:-1.5px}\n.ringTxt .pl{font-size:10.5px;letter-spacing:.6px;text-transform:none;opacity:.8}\n.pill{padding:6px 11px;font-size:12px;background:color-mix(in srgb,var(--ink) 3%,var(--card));border-color:transparent}\n.pill b{font-size:14px}\n.heroBar{height:10px;margin-top:14px}\n.heroBar i{box-shadow:0 0 18px -4px color-mix(in srgb,var(--violet) 70%,transparent)}\n\n/* عناوين الأقسام */\n.shead{margin:20px 4px 10px}\n.shead h2{font-size:18.5px;letter-spacing:-.3px}\n.shead .link{font-size:12.5px;padding:5px 10px;border-radius:999px;background:color-mix(in srgb,var(--violet) 10%,transparent)}\n\n/* الشريط السفلي العايم */\n.tabbar{\n  left:12px;right:12px;bottom:calc(8px + env(safe-area-inset-bottom));\n  border-radius:24px;border:1px solid color-mix(in srgb,var(--ink) 8%,transparent);\n  background:color-mix(in srgb,var(--card) 88%,transparent);\n  box-shadow:0 18px 40px -22px rgba(20,10,35,.6);\n  padding:7px 8px;\n}\n.tab{border-radius:18px;padding:7px 0;gap:3px;transition:background .25s,color .2s,transform .2s}\n.tab.on{background:color-mix(in srgb,var(--violet) 12%,var(--card));color:var(--ink)}\n.tab.on::after{display:none}\n.tab svg{width:22px;height:22px}\n.tab span{font-size:10.5px}\n.view{padding-bottom:calc(var(--nav-h) + env(safe-area-inset-bottom) + 34px)}\n\n/* صفوف التاسكات */\n.titem{padding:13px 14px}\n.titem .tt{font-size:15.5px;line-height:1.45}\n.tick{width:29px;height:29px;border-radius:10px}\n.tick svg{width:16px;height:16px}\n.task{padding:12px 8px}\n.ttext{font-size:15.5px}\n.ghead{padding:15px 14px 11px}\n.gicon{width:42px;height:42px;border-radius:14px;font-size:21px}\n.gtitle{font-size:16.5px}\n.gbar{padding:0 14px 12px}\n.addtask{padding:11px;font-size:14px}\n.btn{border-radius:16px;padding:12px 18px;font-size:14.5px}\n.card{padding:16px}\n.card h3{font-size:16px;margin-bottom:12px}\n.emptyNote{font-size:14.5px;padding:22px 16px}\n\n/* الشخصيات */\n.castGrid{grid-template-columns:1fr 1fr;gap:12px}\n.castCard{padding:14px 12px 12px}\n.castCard .big{width:96px;height:96px;margin-bottom:10px}\n.castCard h3{font-size:16px}\n.castCard .role{font-size:11.5px}\n.castCard .qbtn{font-size:12.5px;padding:8px 14px}\n.chip .cav{width:56px;height:56px}\n.chip span{font-size:10.5px}\n.bubble{border-radius:22px 22px 22px 8px;padding:14px 16px}\n.bmsg{font-size:15.5px}\n.bubble .bav{width:46px;height:46px}\n\n/* ============ الشات ============ */\n.chatScreen{\n  position:fixed;inset:0;z-index:88;display:none;flex-direction:column;\n  background:\n    radial-gradient(120% 80% at 50% 0%, color-mix(in srgb,var(--violet) 12%,transparent), transparent 60%),\n    var(--bg);\n}\n.chatScreen.on{display:flex;animation:chatIn .28s cubic-bezier(.2,.9,.3,1)}\n@keyframes chatIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}\n.chatTop{\n  display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top) + 12px) 14px 10px;\n  border-bottom:1px solid var(--line);\n  background:color-mix(in srgb,var(--card) 88%,transparent);\n  backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);\n}\n.chatTop .cav{width:44px;height:44px;border-radius:50%;overflow:hidden;border:2px solid var(--line);flex:0 0 auto;background:var(--card2)}\n.chatTop .cav svg,.chatTop .cav img{width:100%;height:100%;display:block;object-fit:cover}\n.chatTop .who{flex:1;min-width:0}\n.chatTop .who b{display:block;font-family:TajB,sans-serif;font-size:15px}\n.chatTop .who span{font-size:11.5px;color:var(--mut);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.chatTop .x{width:34px;height:34px;border-radius:50%;background:var(--card2);border:1px solid var(--line);display:grid;place-items:center;font-size:15px;color:var(--mut)}\n.chatLog{flex:1;overflow-y:auto;padding:16px 14px 8px;display:flex;flex-direction:column;gap:9px}\n.cmsg{max-width:84%;padding:10px 13px;border-radius:18px;font-size:14.5px;line-height:1.55;position:relative;animation:msgIn .3s cubic-bezier(.2,1.2,.4,1) both}\n@keyframes msgIn{from{opacity:0;transform:translateY(8px) scale(.97)}to{opacity:1;transform:none}}\n.cmsg.them{align-self:flex-start;background:var(--card);border:1px solid var(--line);border-end-start-radius:6px;box-shadow:var(--sh2)}\n.cmsg.me{align-self:flex-end;background:linear-gradient(150deg,var(--violet),color-mix(in srgb,var(--violet) 70%,var(--coral)));color:#fff;border-end-end-radius:6px;box-shadow:0 10px 22px -14px rgba(139,92,246,.9)}\n.cmsg .tm{display:block;font-size:9.5px;opacity:.55;margin-top:4px;text-align:end}\n.chatDay{align-self:center;font-size:10.5px;color:var(--mut);background:var(--card2);border:1px solid var(--line);padding:3px 10px;border-radius:999px;margin:4px 0}\n.typingBubble{align-self:flex-start;background:var(--card);border:1px solid var(--line);border-radius:18px;border-end-start-radius:6px;padding:12px 14px;display:flex;gap:5px}\n.typingBubble i{width:7px;height:7px;border-radius:50%;background:var(--mut);animation:tdot 1s infinite}\n.typingBubble i:nth-child(2){animation-delay:.15s}\n.typingBubble i:nth-child(3){animation-delay:.3s}\n.chatChips{display:flex;gap:6px;overflow-x:auto;padding:8px 14px 4px;scrollbar-width:none}\n.chatChips::-webkit-scrollbar{display:none}\n.chatChips button{\n  white-space:nowrap;font-size:12.5px;padding:8px 13px;border-radius:999px;\n  background:var(--card);border:1px solid var(--line);box-shadow:var(--sh2);color:var(--ink2);\n}\n.chatChips button:active{transform:scale(.96)}\n.chatBar{display:flex;gap:8px;padding:8px 14px calc(12px + env(safe-area-inset-bottom));align-items:flex-end;background:color-mix(in srgb,var(--bg) 90%,transparent);backdrop-filter:blur(10px)}\n.chatBar textarea{\n  flex:1;resize:none;max-height:110px;min-height:46px;padding:12px 14px;border-radius:20px;\n  border:1px solid var(--line);background:var(--card);font-size:15px;outline:none;line-height:1.4;\n}\n.chatBar textarea:focus{border-color:color-mix(in srgb,var(--violet) 50%,transparent)}\n.chatBar .send{\n  width:46px;height:46px;border-radius:16px;flex:0 0 auto;display:grid;place-items:center;\n  background:linear-gradient(150deg,var(--violet),var(--coral));color:#fff;\n  box-shadow:0 10px 20px -12px rgba(139,92,246,.95);transition:transform .16s;\n}\n.chatBar .send:active{transform:scale(.92)}\n.chatBar .send svg{width:20px;height:20px}\n.cav img,.big img,.iav img,.fav img,.partyCast img{width:100%;height:100%;display:block;object-fit:cover}\n.castHint{font-size:12px;color:var(--mut);margin:2px 4px 10px;text-align:center}\n.tab .badge2{background:var(--coral)}\n@media (max-width:360px){.tbt h1{font-size:19px}.ringWrap,.ring{width:100px;height:100px}}\n\n/* ================= v4: حركة وحياة ================= */\n/* ---------- ممثلين SVG متحركين ---------- */\n.actorWrap{position:relative;display:block;width:100%;height:100%}\n.actorWrap svg{display:block;width:100%;height:100%;overflow:visible}\n.actorWrap .a-head{transform-origin:50px 64px;animation:breath 4.2s ease-in-out infinite}\n.actorWrap .a-body{transform-origin:50px 100px;animation:breathBody 4.2s ease-in-out infinite}\n.actorWrap .a-armL{transform-origin:34px 80px;animation:armSway 5.6s ease-in-out infinite}\n.actorWrap .a-armR{transform-origin:66px 80px;animation:armSway 6.4s ease-in-out infinite reverse}\n.actorWrap .a-lid{transform-box:fill-box;transform-origin:center;transform:scaleY(0);animation:blink 5.4s infinite}\n.actorWrap .a-eye{transform-box:fill-box;transform-origin:center}\n.actorWrap .a-mouth .mOpen{opacity:0;transform-box:fill-box;transform-origin:center top}\n.actorWrap.talk .a-mouth .mLine{opacity:0}\n.actorWrap.talk .a-mouth .mOpen{opacity:1;animation:jaw .24s ease-in-out infinite alternate}\n.actorWrap.talk .a-head{animation:talkNod .7s ease-in-out infinite}\n.actorWrap.talk .a-brow{animation:browUp .7s ease-in-out infinite}\n.actorWrap.wave .a-armR{animation:wave .55s ease-in-out 4}\n.actorWrap.enter{animation:popIn .55s cubic-bezier(.2,1.5,.4,1) both}\n.actorWrap.hit{animation:hit .45s cubic-bezier(.2,1.6,.4,1)}\n.actorWrap.mood-happy .a-mouth .mLine{stroke-dasharray:none}\n.actorWrap.mood-sleep .a-lid{transform:scaleY(1);animation:none}\n.actorWrap.mood-bored .a-head{animation:bored 6s ease-in-out infinite}\n.actorWrap.mood-angry .a-brow{transform:rotate(12deg)}\n@keyframes breath{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-1.4px) rotate(-1.2deg)}}\n@keyframes breathBody{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.015)}}\n@keyframes armSway{0%,100%{transform:rotate(0)}50%{transform:rotate(3.5deg)}}\n@keyframes blink{0%,92%,100%{transform:scaleY(0)}94%,97%{transform:scaleY(1)}}\n@keyframes jaw{from{transform:scaleY(.55)}to{transform:scaleY(1.15)}}\n@keyframes talkNod{0%,100%{transform:rotate(-1.5deg) translateY(0)}50%{transform:rotate(1.8deg) translateY(-1px)}}\n@keyframes browUp{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.2px)}}\n@keyframes wave{0%,100%{transform:rotate(0)}40%{transform:rotate(-34deg)}70%{transform:rotate(-18deg)}}\n@keyframes bored{0%,100%{transform:rotate(-4deg) translateY(1px)}50%{transform:rotate(-2deg) translateY(2px)}}\n@keyframes popIn{from{opacity:0;transform:translateY(18px) scale(.82)}to{opacity:1;transform:none}}\n@keyframes hit{0%{transform:scale(1)}40%{transform:scale(1.14) rotate(-3deg)}100%{transform:scale(1)}}\n\n/* ---------- المسرح ---------- */\n.scene{\n  position:relative;margin:4px 0 12px;max-width:100%;border-radius:26px;overflow:hidden;\n  border:1px solid color-mix(in srgb,var(--ink) 8%,transparent);\n  box-shadow:0 24px 50px -34px rgba(34,19,54,.7);\n  background:\n    radial-gradient(80% 60% at 50% 0%, color-mix(in srgb,var(--amber) 16%,transparent), transparent 70%),\n    linear-gradient(180deg, color-mix(in srgb,var(--violet) 8%,var(--card)), var(--card) 62%);\n  min-height:268px;\n}\n.sceneFloor{\n  position:absolute;left:0;right:0;bottom:0;height:74px;\n  background:linear-gradient(180deg, color-mix(in srgb,var(--ink) 4%,transparent), color-mix(in srgb,var(--ink) 10%,transparent));\n  border-top:1px solid color-mix(in srgb,var(--ink) 7%,transparent);\n}\n.sceneRow{\n  position:relative;display:flex;align-items:flex-end;justify-content:center;gap:0;\n  padding:92px 6px 34px;max-width:100%;overflow:hidden;transition:transform .5s cubic-bezier(.2,.9,.3,1);transform-origin:50% 100%;\n}\n.sceneSlot{width:50px;flex:0 0 auto;position:relative;transition:transform .45s cubic-bezier(.2,1.3,.4,1),filter .3s,opacity .3s;filter:saturate(.55) brightness(.94);opacity:.72}\n.sceneSlot .actorWrap{height:62px}\n.sceneSlot.on{filter:none;opacity:1;transform:translateY(-6px) scale(1.12)}\n.sceneSlot.dim{opacity:.45;transform:translateY(2px) scale(.94)}\n.sceneSlot span.nm{display:block;text-align:center;font-size:9.5px;color:var(--mut);font-family:TajB,sans-serif;margin-top:2px;white-space:nowrap}\n.sceneBubble{\n  position:absolute;left:12px;right:12px;top:10px;min-height:66px;\n  background:color-mix(in srgb,var(--card) 92%,transparent);backdrop-filter:blur(8px);\n  border:1px solid var(--line);border-radius:18px 18px 18px 6px;padding:10px 13px;\n  box-shadow:0 16px 30px -22px rgba(20,10,35,.6);\n  font-size:14px;line-height:1.5;opacity:0;transform:translateY(-6px) scale(.97);\n  transition:opacity .25s,transform .25s;pointer-events:none;\n}\n.sceneBubble.show{opacity:1;transform:none}\n.sceneBubble b{font-family:TajB,sans-serif;font-size:12px;display:block;margin-bottom:2px;color:var(--ink2)}\n.sceneBubble .tick3{display:inline-flex;gap:3px;padding:4px 0}\n.sceneBubble .tick3 i{width:5px;height:5px;border-radius:50%;background:var(--mut);animation:tdot 1s infinite}\n.sceneBubble .tick3 i:nth-child(2){animation-delay:.15s}\n.sceneBubble .tick3 i:nth-child(3){animation-delay:.3s}\n.sceneCtl{position:absolute;bottom:8px;left:0;right:0;display:flex;justify-content:center;gap:8px;z-index:3}\n.sceneCtl button{\n  font-size:11.5px;padding:5px 12px;border-radius:999px;background:color-mix(in srgb,var(--card) 88%,transparent);\n  border:1px solid var(--line);color:var(--mut);backdrop-filter:blur(6px);\n}\n.sceneCtl button:active{transform:scale(.95)}\n.sceneCtl button[hidden]{display:none}\n\n/* ---------- موشن ---------- */\n.view.on{animation:viewIn .32s cubic-bezier(.2,.9,.3,1) both}\n@keyframes viewIn{from{opacity:0;transform:translateY(10px) scale(.995)}to{opacity:1;transform:none}}\n.rippleFx{position:fixed;border-radius:50%;pointer-events:none;z-index:99;background:radial-gradient(circle,rgba(139,92,246,.35),transparent 70%);animation:rip .6s ease-out forwards}\n@keyframes rip{from{transform:scale(.2);opacity:.9}to{transform:scale(2.6);opacity:0}}\n.sheetIn{transform-origin:50% 100%}\n.parallax{will-change:transform}\n.titem{will-change:transform}\n\n#v-today{overflow-x:clip}\n.wrap{overflow-x:clip}\n\n/* ================= v5: تقدّم + ملاحظات ================= */\n.mini.prog{color:var(--violet);border-color:color-mix(in srgb,var(--violet) 30%,transparent);background:color-mix(in srgb,var(--violet) 10%,var(--card));gap:5px}\n.pbar{display:inline-block;width:34px;height:5px;border-radius:999px;background:color-mix(in srgb,var(--ink) 12%,transparent);overflow:hidden;vertical-align:middle}\n.pbar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,var(--violet),var(--coral));transition:width .4s cubic-bezier(.2,.9,.3,1)}\n.mini.est{color:var(--sky);border-color:color-mix(in srgb,var(--sky) 30%,transparent);background:color-mix(in srgb,var(--sky) 9%,var(--card))}\n.mini.noteb{color:var(--amber);border-color:color-mix(in srgb,var(--amber) 32%,transparent);background:color-mix(in srgb,var(--amber) 12%,var(--card))}\n.titem .pmini{display:inline-flex;align-items:center;gap:4px;color:var(--violet)}\n.titem .pmini .pbar{width:28px;height:4px}\n\n.pRow{display:flex;gap:6px;flex-wrap:wrap;margin:2px 0 12px}\n.pBtn{\n  flex:1;min-width:56px;padding:10px 6px;border-radius:14px;font-family:TajB,sans-serif;font-size:13.5px;\n  background:var(--card2);border:1px solid var(--line);transition:.18s;\n}\n.pBtn.on{background:linear-gradient(150deg,var(--violet),var(--coral));color:#fff;border-color:transparent;box-shadow:0 10px 22px -14px rgba(139,92,246,.9)}\n.pBtn:active{transform:scale(.96)}\n.pSlide{margin:2px 0 8px}\n.pSlide input[type=range]{width:100%;accent-color:var(--violet)}\n.pNote{font-size:11.5px;color:var(--mut);margin-bottom:12px;line-height:1.5}\n.pQuick{display:flex;gap:8px}\n.pQuick button{flex:1;padding:11px;border-radius:14px;background:var(--card2);border:1px solid var(--line);font-size:13px;font-family:TajB,sans-serif}\n.pQuick button:active{transform:scale(.97)}\n\n.nList{display:grid;gap:8px;margin-bottom:10px;max-height:46dvh;overflow:auto}\n.nItem{background:var(--card2);border:1px solid var(--line);border-radius:14px;padding:10px 12px}\n.nItem .nTxt{font-size:14px;line-height:1.55;white-space:pre-wrap;word-break:break-word}\n.nItem .nMeta{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:6px;font-size:10.5px;color:var(--mut)}\n.nItem .nMeta button{color:var(--coral);font-size:11.5px}\n.nAdd textarea{\n  width:100%;padding:12px;border-radius:15px;border:1px solid var(--line);background:var(--card2);\n  font-size:14.5px;outline:none;resize:vertical;min-height:76px;line-height:1.5;\n}\n.nAdd textarea:focus{border-color:color-mix(in srgb,var(--violet) 45%,transparent)}\n.nFoot{font-size:11px;color:var(--mut);margin-top:8px;text-align:center}\n.v5row{display:flex;align-items:center;gap:4px;flex:0 0 auto;margin-top:2px}\n.v5prog{\n  min-width:34px;height:25px;padding:0 5px;border-radius:8px;font-family:TajB,sans-serif;font-size:10.5px;\n  background:var(--card2);border:1px solid var(--line);color:var(--mut);transition:.18s;\n}\n.v5prog.mid{background:color-mix(in srgb,var(--violet) 14%,var(--card));border-color:color-mix(in srgb,var(--violet) 32%,transparent);color:color-mix(in srgb,var(--violet) 78%,var(--ink))}\n.v5prog.full{background:color-mix(in srgb,var(--mint) 16%,var(--card));border-color:color-mix(in srgb,var(--mint) 32%,transparent);color:color-mix(in srgb,var(--mint) 70%,var(--ink))}\n.v5prog:active{transform:scale(.93)}\n.v5note{\n  position:relative;width:26px;height:26px;border-radius:9px;display:grid;place-items:center;font-size:12px;\n  background:var(--card2);border:1px solid var(--line);opacity:.75;\n}\n.v5note i{position:absolute;top:-4px;left:-4px;font-size:8.5px;background:var(--amber);color:#3B2A55;border-radius:999px;padding:0 3px;font-style:normal;font-family:TajB,sans-serif}\n.v5note:active{transform:scale(.92)}\n\nbutton.mini.noteb{cursor:pointer}\nbutton.mini.noteb:active{transform:scale(.94)}\n";
var OVERLAY = "<div class=\"chatScreen\" id=\"chatScreen\">\n  <div class=\"chatTop\">\n    <div class=\"cav\" id=\"chatAva\"></div>\n    <div class=\"who\"><b id=\"chatName\"></b><span id=\"chatRole\"></span></div>\n    <button class=\"x\" id=\"chatClose\" aria-label=\"اقفل\">✕</button>\n  </div>\n  <div class=\"chatLog\" id=\"chatLog\"></div>\n  <div class=\"chatChips\" id=\"chatChips\"></div>\n  <div class=\"chatBar\">\n    <textarea id=\"chatInput\" rows=\"1\" placeholder=\"اكتب رسالة…\" aria-label=\"رسالة\"></textarea>\n    <button class=\"send\" id=\"chatSend\" aria-label=\"ابعت\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 12 20 4l-6 16-3.2-6.4z\"/></svg></button>\n  </div>\n</div>";
var st = document.createElement("style");
st.textContent = CSS;
document.head.appendChild(st);
document.body.insertAdjacentHTML("beforeend", OVERLAY);

var C = window.CAST, A = window.APP;
var IMG = "data:image/jpeg;base64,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";
window.__ROSH_IMG__ = IMG;
var ROSH = '<rect width="100" height="100" fill="#FFECEF"/><image href="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAEsASwDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD6YoooqDsCiiigAooooAKKKKACiikJA6mgBaKpapq9npFo91eTJFEgySTXjviL4/R6ddMbaKJ488Bn/nimlclySPb81GLiMtt3jNfKHiX9pTXZjILQxW6HoE6j8a5uP9orxSoCxSxlk5yRyf15qlAh1UfZ93qFrYRmS5njiQd3bArk9U+L/g7So98us2r4OMI4Y/pXxz4u+MPifxeR/aF6VQ/8souFx7iuSa5uHkDuSFI+maagiXVfQ+2Zv2h/BFu6K98+H6MEJFdT4d+IvhjxS2zSdVt7lu4VuR+Ffn42oGYhQPlUYGSeauaRrt74cvEvLKd7aYdCpxn/AOtT5UL2rP0bBB6EGlJA6mviqw/aM8YaVGqnUUnBGcSR5IH1BqbUf2kfF2pW29Ly3gYHGFBUj37/AK0uQr2yPs+ivmb4c/tQzM8dj4lt0KuwVLlGwB/vZ/nX0To+u2OuWKXlnOkkTDOQc1Li0XGakaFFNEsZ6OvPvTqksKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACgnAzQTgV5945+J1n4aV4YnWSdMgjsD700ribsdZrPiG00SAy3MgX2zXlPif492OmOXghklKc4LgAivGfHfxXvtduJDJc7h1CqcAV5hqWqXF/KNpfBNWlYxlPsel+P/jZrHi6QRyMIrZWysMeQv415pc6ncX3mMGLBfQ1US1mjkdpztPTJPT3oN6llG0FuMlurkVSMm2yJYXkZS8gwTzzVlLaInCSLvYkkE478CqQCMoB3pI3IwOCKsW0TJKTJkqoyR/nvQJEkkMMTPLIcgnAGMYp9xfwSxBUTawwMk9eMdKnSwe9M2CGaI/hjFRXGjNGm9sjKqcnjk9AP1oAbYfZTcx5kVCxxgjj2zTtV8qW6ZlO5SRyfXFXIPDryyKkciFyu1UJwS3bPpUUvhy7S4aNriKQIcOwb5c455p2CxSt7D7Tv3vtkJwi9j7/hTptPNvdeSmSQM5+tXILZIL4pE4eNRlmzwB70XsNxLcGSN1dtoLMDgD2oArxWFwwKr5YHX96dufzro/DfxA8Q+EraSx07VLiKFuscb5GfauamlfySk2Qc4GeMVUSUQskkb/MD27UrjPT7T9oPxlp0sRe9SaNG3bZBk/Q19L/CX4pxfEDw8lyJIxewnbcw55X3Hsa+K/tEdySZ15PT5Rj8fWt3wVrmoeE9VTWNIvPLeE5dFXh17qw9KHqVGTTPvexv0vlcorAI23nvVqvIfh/8fvDGuottfXSWF054WUbQfxPFep2mrWN8qtb3MUgbptYHNZtWOiMk0W6KKKkoKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiuY8Z+PdJ8HadNc3k6iRUykY5Ln0AppCbsZ/xE+IEHhWwlVcGZkbaT2Ir5D8V+LbnWriSR7ktuZmJZs9a1fiH8SdQ8a38lzNuWJdyxx5AAFed3UYX5Fl3k/NwKvY55SuOlKONwQtx8zZwasyRrZ28dwY1LHBQehrIa5d5VTAxn6Z7VduU+0WlvljnexPv0H+NMgzpHZ2yJC7kksQOlX9P0kXMZeYYAz9R74q1ZQWSwxPMgDxfeIPXkkVHcazB5RWMMj4+8vrknH0pgWbbS4IFaW4CMyZOf9gd/qT/ACrRsLWznRpfLEixxliDgAE+prkJNTnO+MnhhyPepU1m4gsDbxuQHPPt9PSi6AvQalBZtJli3mSFmHPT0/GpL1p762N2bqOFB8w3Aj6AH1/Cub3tn1PvVtZftYRHjVCOAyDGfrSuBInn+Ws6X0fmnjZvIcVJLq106pC0xCrx+7x8349aLPTA6iaWUbWz5W3ncQf0FTQWsRDuQq5YoPYdqAKYdgpYhdpPJbv9Ku2fiK5tiFSNHI74JOPSmyRqDJ5Y3bTtBPYf5FQJZvySOAAdrHg8Z5pga+oXVrqEA3RMZD02qFCj0rMt9Nlim2SR8EEjpg00jMZAlYADc7AcD0rQsrUIpQSNxgnHYH+p9KAK8pDL5S7uMc1LEZLFRIpOCAzYPY1JfRS7P3AMhAxnIO3/ABNVbS6aMGKXGSPm3DGBQBYkt/OVp1b5TyG6fga6bwH8RNS8MX0CNdS7YZAVVmPA/kRXOW4MduhAJAOPlPUZqaS0huCcptdR8pHGe9CYH394W1pPEOg2WpR4xcRK/wCYrWr5i/Z4+LUtvGNB1iYeTGv+jsx5919/avpi1uY7uBJ4m3I4yDWclY6YSuiWiiipLCiiigAooooAKKKKACiiigAooooAKKKR3WNSzEAAZJNAGX4m1yDw7ot1qM7KqQxlvmOBwK+KfiR46u/Get/anlYQHIVM8KoNek/tH/Ei8vJn0C1fbZpgybT989jn09q+fmLvZHIOCe3erWhhOV2W7y4WSJhyAMMFzxWZLeMXyerbhwOnHApgnLMiMTggr179qps24kEnBxz6GhIzbHzuW2uMhWyBxVuK+aKHcgB2jyyD2BqmxdlwdpHWlWUplMDaw+YdM+9UIkE7uysDjaO/cdx+VQTLtbdnODyKeocHEQYEfMD1+v4VKImkYcbXz93HH/6qTArRRGaUbmC7z1PrVprEuVKAFMgZzxk9qtLaRg5OBjDFD6/4U66UPLCbRSFTLEYxk9/5UBYSXSFsQ0k0wf5QEAPByOlDSLJEqxRoh57dRjmiKJbp40mbcyliOcBx6fWrMc1goJhtT6EE5IOOuO34UAQxRPEPMlOFQEqR78f1qzaiw+ziGRj5gbDHPY96DbRXkoiRSGY7RxjPp+NZs+mXEUzKFYlQAx98dKOZIrlbLQmt/MWF32BcoxB688H/AD6VJJsmz5RDjC5we1UDpVwE3srKPUjnrUaWt1AUYK249BijmFyss5VYmyMsH6epPQ/lmkimKR4K738z5yTnLHpVaQStCw2YRsHPuD2/M0xJZFR1ZSFbkE0XBpm2uooTtjLjHy5HH5YqjqMEnmLIDI5bkFst+pqvYXRRtqtsUEcZ610B1CQw+WHEjuAWxgKi9hzTEZ+Zo7Lb03YCjv17VoRo8gG8ncpBBz1HpUXlsS07bXYqNqrx1PatK3tXKkEc5Ue5JP6cCgaQ25t5bG/jurd9sm4MuDzwM8V9Z/AjxsfEXhxbG7cm9th82f4l7NXy5cBI5Nr53ldgb9cCu1+DuoXtprnkWtxIrSADCsfmGenvTtfQcXyu59gUVXsZRLbR/MWYKM561YrI6gooopAFFFFABRRRQAUUUUAFFFFABVHW7r7Jps8vl+ZhT8vrV6snxQ0SaLctOheMIdy+oprcUtj4Z+IGpXOveJLq5JZQkhVVAwFTPArHRVlLQ8YI+X/9VXPE7pceI9QeDzEilmbYN2SOTjPPpXNw3RC8MQ0L7gC2Cc8EfSqe5ypkU8fzzRMvIztz9ahiZY1LMeowQR196szMssjuHKn7ynNUZXM0g6KB6dKYMcGcA9SD34qYzRzxhHVUbsR/X2qH5nwAuPTJxViz02a6cYjYqT1HWhytuCTexFHvhccFD1xVwW80rAoAPpmul0Xwa9zKC6SceuK9E0rwJBCg3RqSRwCK56mJjE66WElM8i+wTSqu4bmXoelWbOznVSrx7G/hIPT/AD6V6+/gOORywjx9OKt2fgiKF93lZPbjPH1rD64jp+os8ZOhzsPlgZGznI6fhUtjoDM5MkbnJwexBr3WHwZEAfkUFugx1qRfByyFRs5HQqM/pR9aTB4Ox5ppfhWa5REhhaT5uDj5gfr/AJ966W2+HxkleSSEow+ZlIHXtn8a9O0jw7HZDcyKpxjoMn64rRaxif7ybvwrOdd9DWGGS3PHbj4cyTPs2cKxGCvBH+TVTUPhlLaIrGHJCgFgc/WvbhbpGNoQEetV57NJjhgdvoOKz+sSRbw0T56n8CzLF8lqcBSWJHA5PH8q5XUvDM9sjDyWIBxjB49zX1Fd6RFKoUJxXO6r4Rhlh8vZy3J28ZFaRxWupnLBp7HzBJZtAcsp49qfp8amYtIHBAJ3ccccmvV/EXgFIWcogyTxgdK4i78MyRM0ZWRfbGPz9a66ddSOGphnFkGkyq8/mGbai8KMd+w9607jXoLNGZCGYHaG4Iz3x9B/Wuckgu4w0S5UL8uAMEe3tVCVrgv5XRFGAM9PU/Wt07nO1Y3J9ZS7vUy4wOuDgA//AFh09a9Z+CUjW3idLmKNirDbkkdP6V4pb6dMqBwxKDkjj5ff0r074V+Jbnw/rdqQY5gGA2yDGQf89atEn2jbPuZSkY2leWq1VPR75NR06G5RdodQcelXKyZ1IKKKKQwooooAKKKKACiiigAooooAKwvGgc+HrsI23KHJrdrL8T25udDu4wcZQ9s1UdxS2Z8E66ywapN5YBEJY7iOSTnJ+vNcvGVjm3r5hDjb8px16Z9vatzxJcvJrl6YyE8y5cbVGNvJ/Lp0rEmJM0kSLsA6jPQ1bOQrMrQStE56H0oigaWbZz1wTUhHn/6wsWAADD+tdFomk7mjmdeSQW71lKVkaQhzOxJpHhgXJWa4DFSQAh7iu80bw9bWiglF3nHQcCmadAEUcYIAzWtbZ3DOcCvOq1ZO569GhGJtWFpHHgogNdBZxBsHFY1mwKgDOTW5ZtyPSuOTud8UjVihATkdO9WI7cFc4+lRq/y7fUVahYGMe1CQpCxw5bPy+mcVcjTaAcDioYuG6cVbQjGa1Rk2CqxPtUoiOOwpquM8VJv3dc4pk3IzEDxxTZIS3bgVN24U+9AJZsbTj+VFgTKMkWOxqrPENwJ69K1JVGQOtUpwKxkjWLMS/wBLguGMjqOVwRjrXFax4fWXEaIMyZUA88HpXoc65Bz0qhcQISDtGc+lOM3EcoKR4VrPh97WV42jyuzlh14OM5rlH0tEcohBbOcHt9DXufirSUEJnAOW4IryPX7MWqkAYYt1HWvUw1XmR4+Ko8j0M+4keK3jSRU8hu2MHjqD61Jpc3l6nB9nchVZXX6ZrJNxLdCQP8y7yxBPU5x+Hatjw9CkGpweYDtWRSRwDjI/wrtRwM+9PDEgl0KzYKVzGvB+lalUtECDSbXy12p5a4HtirtZvc6lsFFFFIYUUUUAFFFFABRRRQAUUUUAFZfiedrbQL+VRlkgcj8jWpXE/GPWTonw+1e4UMXaBkGDjGRjNNbkydkfCl6jSTSy5+YMX55yc/8A16y5BIjGRsiRid3v71pea74VV3s+F57Z5/lVaSAugXBLY69wMk1bZzJEmk2pllU7c55GRXeaTCqoGIPHrXH6EreaFyQGH44rt7QgR7QOnH1rlqvoduHjpc1bVjwAeK0bb/Wc1k20m0gda17Zd3PevPmepDY17U4K9q2rNzkY6Csizjzjn7vNbFkTnGK52dCNq3fcOeD71oRr8oIHHes61UsQccGtO3BK4KkVSFImHDDJ4zVkLkdarlWBGR3q0jDAGK1Riwi545GKsr1z+FRRnLEYp/mAEACmIl57U3mnAsei4peaBFWUZUnv0+lUZM5IxWhMCMjGKpyjJ4HIrGZrEoSknOfwqpKeT7VblGATiqcnzZI6VkbGTrMaz2rKxwBzXj/inT2ErlMspBKj1Oeley3WHVlYZFec+IohE06nDI33e20/Wu/CSszz8ZG55vbRRmJoxGwG4huOQw55/CrGnyNHMA6D5SGLehP/AOqkEpieaYAEbT5gPXcCQP0NQxI0tyrqcBl2HB6+h/CvXieI0fenguV5/DGnSSSLIWgQ5UYHQVt15x8FtWkuPB+nxyKSPLGCORxxXo9RJWZ0wd0FFFFSUFFFFABRRRQAUUUUAFISAMk4qvcXoiAEaNK56Ba5nxhrT6XYl7mYoZMBYojhvzpOSSuxxi5OyOkk1W0jk8vzQz91Xkj8K4H4wvJrngm+sbW2meSZGRBtIycHH607StS1K0thd6fojCJ/mdnOWYVuW3jjTbhTHewSQOvVXTPNQqvyNHRfqfG9r8J/Ga3aIdGMauQ2+SVFVe3Un39K3E+AniiSFpFl0wuykbVmY47Yztr6U1eOy1cyXtlcxukYyyNwRWGviKwtIvLaeJCOxYCs+eo5WirmsMLTtds+WH8N6n4Z119N1S3a3uYwCAeQynoVPcH1rooBhR0PFdp8T76y8R69pQtY/Ne1ikaWVRkYJG1c9+QTXNJpkoDERyH0+U81tLD1mruL+4x9pTjKykMtQxcHtXQWWCQABWXaWM4YKYpAD1O01v2VvHCAWOPY1yywWIltB/czqp4mkt5L7zTsINwBIPNb9rAEH3eoxWTZXtpFw80S+xNdBZPDKoKSKwPQ9qxqYDEQXNKDS9Doji6MnaMk/mTWxAwB/Kta2TJ3VR2KrYPWrEVwE5B4rnjE0k+xe8oFc9aAu080kdwrIMYOakBBAJ5+laWM7goz9KljTnGBxTM4GevtUiHA+np3qkiWyxGgpWjGegqDzgM84+lKtwtOwriSxgmqc8O0HitHeGQtjp271E0YkTcD271EqTZUaiRhywbieKzpOMqARXQTRjkjHWs65tt3zYGRXO4NM6IzTMKWEhzzmuE8X2n2V3kbJikG1lx09x6V6IyHdz1rK8R6H9vsmO3cY1LYxyfpXRQdpGNdXifPtwGHnkhsOTnPfkcfzqS3RVjRcHPcA9q0b6zaPUGKqGjDEqD6k8iqOFR3KuQVBJB717UXoeBPc+vPgQLSXwBpkkDMXVCr7vUE16RXkP7Ofny+D4JvnEJBXB6EgkZH+etevVMtzSn8IUUUVJoFFFFABRUCyym4ZDHiMdG9anpgFFFFIDmJ9RTw75lzqNyDx8sYPU15vq2q3fi/xDE8CfKrDah6ACneI4r241OWbVZvsUOckyt0HtXC+MfHtjoVu1p4cuPMkYfvLnv9BXI7y06HdFKOvU1fif8AF3UfDmuyabZ3YigWJUynTOOa5Ow+O2sQ2r2sZjupn+6zqCwrH8OfDXX/AIl3K3t4ZLHS2bc95KvzSj0jU/ePv0Hv0rT+JFvpnh/UbHwnottFb2mmQLLMwA8yWV+hdurEL6/3jXs5TlrxmIjCW3U8/F4yNCD5VdmbqHi7XdTnkmuL50aT7yQ/Iv6daoQ3UyncJDuPc8mqyndxU0aZ6HJ9q/TaGBw2Hjy04pHyNbFVqrvKTLy6ld4wLiQfjTvt92T/AMfM3/fRqulrK33YpG+iE1ai0u+k+5ZXTH2hY/0rdyprqjlakzS0VYr9il2ZZG7fvCK2hoWndfs+T7ux/rWLpmiazFdI6aXfkZ5xbv8A4V3Nt4c1maMONJv+f+nd/wDCvMxWIjGWk19500afMtUYiaJpgP8Ax5xn65/xqzDZmybzNOuprOQf3W3IfZkbIIq5c2N1YvsureaB/wC7KhUn86rliDXN7VzW90bKCi9NDc07XjepJHcRJBf2y75I0J2Sx/8APSPPYd17VMNUjcgbxg9MVy13ctZmHUowDJZyCT/eQ8Ov0Kk1j63dvomtvZR3qFnYtDHL8m9c8BW6E4I4OOvGa+SzvKYRXt6Kt3R9DluYS/h1NT0y2vxuwTWpDcggfMK850fXHuH2lWVl7MMEHuCK6a3vyeTwK+TacXZnvpqWqOjmuzGR6fpTX1JVUEMM1lvMXj3dcjvXJeKtZnsQjL8qbgxOewoWrsD0VzuJ9bij3GRwqgZJNYWofEXTdNUPPMFU9OOT+FeU674znvTOluWkQMSoBwP/AK/9K5Q+KIbPJnFrPMSSCYfNIJ/3jgfrXZSwzauzjqYmzsj3AfF/TJpfJtZS0hGRlePzoT4g6y0chTSrondgeXC7A/T1rw1filqtsuyyeWEf7DLHj8EUVueF/iV9unMOuz3aM5+SdLmXA9mG79a6Fh4nNLESPW18S6tcxgy6bqMbHls2z4/lSN4uvLOdVuLK9aEgZY27gD8cVjWgEu24tb65dTyrpdOR/OtOH7VChMOp6nCTz8lyxwfxpSwsWOOKkjofOgnVZ4XV0bnIPSrkKqyrkBgx5+hrnrTXtSgVYpbqS7XPzCdVJI/Lr75FbWn39tdK3kyj5WwVPBQ+hB6Vwywzpu52xxKqKzPIPiZpS6PqjSKqrE2W47YORXngZ5Z/MzyVOQR/n1/SvcPi1pAvdIS5Ayykqx9QRXi6W4UqAMMcjrx713Un7up52IjaR9R/szzLN4HbDNkTuGQ9FPt+lewV47+zOu3wUxJBZp3BI7YxXsVVPcKfwhRRRUlhRRRQAUUUUAFFFFAHxd8WfEOta74jnRnuY8ybEhOc9cAY9a7L4ffA6KxMWpeLSl5c4DpYAkxxN/00P8ZHp0+tdVJolt4i+JdxfLbgWumOJTxw038I/DlvwFdvtqqFJfExYrENWjEFVdoVQFCjAAGAB2FfOHxO4+Iuu5OSJYx+HlLXtXi3x9p3hHbFNFLdXLDIiiwNo9WJ6V4H4w1lPEHirUtVSBoFuWjfy2YEr+7UdR9K+p4bnH604rseLjqcvZczRh307xwtsODg4r6v+GXiXTfEngrSry3ktmmW3SOcEKHSRRgg18oTIJEINU7eG8sXc2d5c2wc5YQyFQT9BXu5vgKmKtyO1jjwtWNO/Mj7nF5Cg/18S/8AAgKDrFrH96/hXHrKP8a+J7aHWr4lY73VbgjqI5ZHx+VNlsL1ZDHPPehx1WSVwR+BNeJHIKsnZyR1PGQXQ+2D4l06P7+q26j3nH+NR/8ACZaGpw2t2YPvOK+Jm0sk/O8rH/acn+tImmQrIGZc496qXDdVK/MCx1Psfdj/AGPWLQJcJDe2so4DYZSPUHt9RXkPj3wmPDWpIbbc9jcgvCzclcdVJ9R/Kov2b9UvZLLVtLmnkmtbVo3hLnOzdn5c/hXf/FCFJfCHmMBuiu0Kn03Ag15uElPDYlUntezNqyjUhzI8S1LnTbsf9MX/AJGuL+JuqizmsGuII7q3m2+ZG/Bx5a8q3VW689PUGu01AZs7gdjE/wD6Ca81+LsnmWmmkdljP/kIV72YK+EkceFdqyNjR9fiheFWnlmRlD29xjmROm1/9odM+2PSvSdFvraaJS7M2fSvA/CV7GdKCMGMsNzgHPGxl4H5g/nXsXhTUFS8he3illjjCbopApBfHzDP93P6V+eYiCTufXYaTcdDvlv7DyQAJsY7KK858fFtQdIbTcq9MsMHn0/xr0XxD4lnOmAS6LaWiHnzYYRkV5d421i2ntNQkgjdAIH8oFslc8Ak+2TUU4K90zSUnazR4/q1800rW1u+yBScEceYfUmsd8A5Y81beB5ThfrVNlCybR8zV6ETz5qz1JYFZm4UD3atm206aRcpPanHY5rn7gyxlQxwcU6OeLyWDCTzexB4NWrkKoo7nY6fq2r6GN8G4Kf4oHyD+FdBpnxN1SQbDcROf9uIZrzS1vbuAeYkjlV4wTxV4XcGoJvA8i8U5VhwH+tJtm0Zxl0PQbrxjrdyCpvWRT2iQL+o5q/4J1W607VFuDI8kczBLgMT8yk9fqOua4rRtRFyPKmBEq8EGuo0tl3BcAHnFK6aszblSV0e5RaPYatIuk6tdQypcLI4WSNwECNhVXaQQSPmJ59K4W/+DtpeRXtxY6isMsVwYY4sMyuMEgnPIz+ldPPNoD2Nhqd4Li9tbaBZZLcnHzbfmG7ksM9jj61xPhH4pR3uqzaPDZzQQyXDTxCR1wqn5QowOMcVN4xOOUZSke1/Anwzc+GfBMS3wCSyyPIV/u5P/wBau7fXNOjmELXcIc9i4rg5dcu9UtI7S132tooAJHDPxz9BXEeNPGOieEFihulkuZ5OVt4cFiB/ESegrjq4tKVkrnbQwUnHXQ+gUdXUMpBB7ilrz34Q+N7bxZpLLAJFMOPkkOSoPbNehVvGSkrowlFxfKwooopkhRRRQAUUUUAef6XpMehWK2zCQOSXlmkXBlc9WJ/zwBVryw3Arav4nmjmMuQhU5rB0+1mstsEhLRsA8bN1xnkfyp0quvKyK1C650z5Y+JXj3Un8Z6lCFie1gnePynXIYA4znqD71jNdx3p+1RqVSVY2AbqPlxj9Kb8Q7GSPxXqxkXDi6lz/30aqacc2MX+4v82Fe3wtJPGv0Ys3pKOFi0XsjFej/B/wCGkPjS5l1PVA/9k2j+X5anBuJOu3PZQOuPXFeXzS+XGTX1F8DlSL4Y6MyAAyrJI+O7Fzmvq87xs6FK1N2bPnMLRUpXkdvYWtpo9sltYW8NnAgwscChFA/Cl1DTNO1mLy9T06zv4z2uYVf9Tz+Rrx39ovxFqulppOladcyWv2qJ7mWSM4JUNtCj8cmvIdH+J3jrw84+y63NOi/8s7j5xXzFLLsRVgq8ep3yqwT5WfResfBHwhqhZraG80uQ9Day7kH/AAB8/oa5O7/ZzuzKPsfiKyeE9TNA6uv4DIP51j+Hf2lr6ILHr+hmQdDNbH+nFdvbftEeB5It0tzdwN/ceBs/yrojicyoLlu3+Jm6FCWtjrPAPgWw8AaQ1jaTPczTP5txcuu0yvjHA7KBwBXMfGrxpBp9lZ6HE6vPJJ9olAP3FAwufqSfyrmfEv7R9q8LQeGbGaWVhjz7hdqL746mvIrrU7zVLyW9vrh7i5mbfJI55Y105bltWrW+sYhf8EzxNdQhyQOqPiOOWF0fA3KR+lcf8T03aVprnukX/oBFO3n1p/xEUS+HtLY/3I/5NXqZrTUcNKxhgG5V1c5vwhZqLa5nlUlEdSPcgH/Gvd/h5YLFAjui75AGIA6Z5ryvw5o040O3YoVjkcysxHX0r2jwThoUlxya/McZLWx9rhInc6rp8ep6NJbbVyyECvnbxBp5Nve208e24hR9ueoA+8P0zX0lGy+Txn2rz7xj4Mm1zXYH0+DfNcqysn95lUn9Vz+VZUJWkaTWjPnOS1TyDGDsL9Wx2rGltYon+Vxx6DFdhqmmSWk5hkXGCRj6HFYV9pDPl4s5r00jCVO6uZ0sEV2FEjEFR94Dmo00y0bIM027sAnX8ae1vdQ8+W2B6Usdy68MrflV3MXSi+hZTSz5JWFSFHdupptvoivKAzd6nhvpWG1fpxWjZWUjsHlkA7hQDmokzWNJD4dKu7Vg0cyug7soJrUs5ZY5lYnkc9KtQxDYAOcDvVi0sWu7iK3jXLzOsagepOP61knqaSjZHq8sBvrOG3SMYj0qFTxxuMa5/ma82+G2jxv4rmuJo12W2VO7sc17LpdupN8RwmREhH91Rgf0rzewZdJvtTKgZkun6exxXPVnpKxlTh76O91fxXHYxCC2G+ZhhVX+vtXlmt6NcahqMt3dMZZn5ZiP0+legafo/wAgupyGmkG71x7VWubCSS9k2oAorz+ax60Vc0/gBby2Gr3EI4jdDke4Ir32vI/hVpgg1V51HJDZx+FeuV6OG/ho8rGW9q7BRRRW5yhRRRQAUUUUAIyqwwwBHvXJ6nqX2jW5bOLYYreEEkdmJ6foa6w9DXAabbOl7qtzIcma6IX/AHVGP5k1UfiRM3aDPnD4yaa8HjbVfl4lkEo9wyg/41x0cXkWkK8j5B/6E9e7/HHwsZ47fX4kyqKLe4x2H8DH26j8q8OuiREoHRUwB/wNq9XhtOGYtd0wzGoqmBi+zKF03yGvqL4FSeZ8LtFz/Csi/wDj5r5auD8hr6d+AD+Z8LtM5+7JMv8A4+a+h4h1jH1PCwnU5X9pkEan4dk9bCUflKP8a8/+GHirw3p+tDS/F+hadeWVy4WK8mjO6Fj2Ygj5T+lejftLxfvvDUh72lwv/kRa8CvLUTKQR2rbCUXWy6MU7b/myZtRrO59kQeAPBJRZIvC2iujAFWEOQR69a8++LPwdspLRvEHhiwjg+zp/plhCuFCj/lrGP8A0Ifj61yXwS+Mb6XJD4V8R3DG2YhLS6kP+rPZGPpX0dbylGWRGGRyCOQa+eVevhK3M23budUqUJxsj4w8oxsRjFODYr2P4yfC9NPEnibQoNthI2bu2Qf8ern+If8ATMn/AL5PtXjTDacV9vg8VTxNJVKf/DHj1acoS5ZEocYrR8RWh1fSNIt1JAJQMfQAnJrJDV0FlqC2dnYzMgkZM4RhwxzxmuXN9MJNnRgF+/idj4m1izm0PQtE0+1S2jsoB5rAfM8jev0H/oVdP4QjCQRqvBwK8+0+RNRvAWIc5yx9SeSa9H8PJ5RRVAHNfk+IleR95hocqO6hUJbdPqaybyW5hmS6snCXUDCWEnpuHQH2PQ/Wt6GMtZjgcCse8jCsQe3FQvdsw0ldHhHxOtzLrdzfxxhIppTIFAxtD8gfgcj6iuVtlVo8PjrXsvjTRLWYNcuB5U/7uQHoGPQ+2f5/WvK9Q0O40qbBBeAthZOx9j6H2r06FVTQRjyKxQk09GOVFRjS4wclR+VaMYPQ80/yxjpXRYfKilDZRxjhBk1OYOBgdKtRw8VJJBtjJxSaCyIoEHQCuk8G6YbnW4pypEVqPPZvccKPxP8AKsOxiLOFCs7udqooyzH0Ar03wxpP9n2nlso3k75j1+bsoPoP51x1pciM5K+iOn0+H7PZEHqcs31NeJeK5r3+2ZILbfAnmtIZB/Flj0r3FHAsZG9s1yuo+G4dW063by8Toz4YDkqSTiuOo3yio2czK8KX1xLFGs8xdlAXmuxt4F8u5kcfMFGPrXN6R4ektZ1ypyD1rrWj3TLFjgDc3vjoPzNclrs7b2Ol+Gto6faZm4AIQfXqf513dY/h7SY9PsIVxh8ZbHcnk1sV7FOHJFRPEqT55uQUUUVRAUUUUAFFFFADZG2ozegrlY4R5IfGDIzSH8STXSX6u9s6J1YYrMuIAgCgcKMCrp7mdb4TF1LTbfVtOuNPu0DwXEZjcEdjXyb4u0C48N6vdabcctBI8Qb+8OGU/iufyNfX7Jg14p+0RoHl2tvrsS4DlYJ2A+6y5KN+pFelgcQsPiI1nsjks6kHS7ngs5zGa9H+HHx0t/AfhWDQpNEuLx4pJH8xZAo+Zs4xXnTOkv3cAnkr/h6iovKGc4FfaYrC08bFO+h5kJSpNprU9I+JPxWt/iVaaT5Wlz6fJYecreY4YOHKkYx9DXn7HcaYnHFPrqw9GNCmqUNkZTblLmKd1aLKvHysOQR1Br0Pw98ffF/h/RoNLMFpemAbVnuM7ivYGuHZc03Z7Vy4nL6Vd3kjSFaUFoelL+0h4zk3odO0h4pFKPG8ZZXU8EEdwa4q6ulvLiSZII7ZZGLCGNiVjz/CCeSB71nIu3tUvmqgyzAfjW2DwdLDXcOplWqSqblhSK6DRrFtWuvJxmK1jySPU1yEmowq2d2AOc13PgnUobOxcnl5eSfWvC4jzKMaLowd2z0cpwjdVVJdC74ftTbai6ns1ekaMzCePHTvXndneRpes+R8xrvNEvEBRwwP9K/PKmrPr6bPUrJ0a0UHHI556VhagcTFfxostXG3GcZHOKZe3EZywOM880pO6IhG0mVG0e21e0uLa6j8yKUbWGf1rzvxFpk/hKRVuT9psp/3e91DBvRXHc+h4Nei2l+kbsQ4x0rnPiBNbanodzbhgznaU5/iB/8A106c3F6Gklc8++w+HtRfNvcyWMhPKA70H4Nhh+ZqdfBUso3W+p2Uq+rB0P8AI1xepaddWTebzgdcVp6JePOgUTFSewNdixMkZW7M6mHwTeKwDXtgPcOx/pWgng2xQL9t1UOO6wJj8Mn/AAqnYaU9yoPnH3JNdDaaGIyvpTeKYuVvdlnSNB0+zKmyhEZYYMpO6Qj0BPT8K30tVSMLGu0DgKKqWsIt8AHpWxEAYw3tXHKTm9Ru0UQsDHZhTwWOOfTrTdPjwsZUbYol3O5Pc9hUWrXCpbyOCMRxuf0qHw/Fc3kZknlxB/yzTPBHqadV2SMqGsmzQ06P7TdtKeEBJOas+GYU1XXGYcxiTP4L/wDXrDv5NRF+um2m1LNxuebuvsK7vwDpiQxS3KrhM+Wn0HU/nWeHjzTRtiZ8tNvudgoCgAdqWiivTPKCiiigAooooAKKKKAEYZqjcxdav1FNHuFVF2Jkrow5Vwa5/wAa+Ho/FHhjUNLcAtLGTGT2ccqfzrqL2IQxtLIyoijJZjgVxer+LLht0Gi2wkfobmYYRfovVvxwK0nVjGPvGFOjNy91HyjDoP2aTULS9jO8ITCvO5JAwyRUlh4H1+/i3RQyBiflVl6j654r1u98LuNUn1C7kEtwzK7tgckn0HArsLC1SFVAAUY5PrWNHNK9BWpSaR60sDCp71Ranimk/BfxPfODeXFrYx+pJc/lXWW37P0Usfz+I7jd32wLj+dekSTIq8SAU3+1RbDlq1eeYx/bJWWUP5Tze5/Z4k62/iGVj6NAP6GuR8R/BvxDpEbTQTrcxqCThSDj6V73b+JYkB3Mox61XvfE+nzIy+bFjByCRip/trFdajK/s6l/KfLEemtg+ZdyAjqAtVJrQtIVjlkZR1zxWx4nu4ZfEGoGwbNvJOzIR0x6iqKjaBxgU3mOJmtZs5XhqSekTIvIzFGVxUlj4iu7FAiHIHHNXri089SNvWqMujSRnlawc+b4g5XH4Tbs/GDuqrIWjPr1Fdt4b8amJ0WRwVbv615HJbywHJHFT2OqPZNg5MZP3c9PpWc6aa0Lp15J2Z9I2ni6IJlZeT71i+J/iEbIBPNYsekaDLN+FeU6drkkjjYszium0vQrjVbgTlCXfq5FYezSOpVG9iSbxt4p1JxBYQC3ic9XbLH8uld/4X0S8ltBJfyPLIRyWPA+lM0LwmYpFMi5C+1d5a2ohQ7FCgADp1qJW6GkZM43WdBieIoYwQa821TSp9Au/tEKkwE5I/u17XqVsJHIBxmuF8UadKIXCDejDkGkmU2M8Na2ksS5YDPY12dnfhwDkYI714pptzNpd75LE7Cfl9q9B0zVHMaknqKUgTO4juPMk2jFXGvgIPLUjceK5q0uyEeUnoODU2nXZuHBwcDsacDKrqXdTR3thbjK+eQv4df6VPYWtxHbJAJCiAdqz/EN9Ppq2N0bWZ7ZHYTTBSViyPl3Htnmrtjr1pPGrCVMY9anEXuisOlbQ24LINGmGOfuivS9IsU07T4bZBwi/ma4PwvbNrdyjxAm2ibLSDoSOwr0cDAArrwsHGN31OXEz5pWXQWiiiuk5gooooAKKKKACiiigApGzjilooA57XbJrmNvMZmx2PSuJv2WzJTAXHrXpt3D5iEYrzrxfZGNXIXgVz1YX1OuhUS0OJ1vUo1PnhwVbCMPfPBqpL4oURZEgyB0rl/EupGAyRbuD19q4a88Q7C0ayMW6ADqTWCptnW60Uj0u68XiMcFff5q53VfiAiYSNy8jHAVeetZmhfDLxd4ns5dYmt7nT9Kg+Z57hSruuefLQ8n69Kztf0W20pglspXbnJY5Le5Naqj3OeWL7EHiLxHrJSMNLsikJ4RifzNZdk17ekeZPKyn+HccVdulTUdEVgP3kTbj/I1a8MRLKShAJHtRNKKM4VZSerOekxHcSB1wQePekFyBiMdq6DVdClWeXam5SSQa4jUTcWNyyurLzwfWqh72xnNuOrOu06KOQAvjPqa1vsFrKvMqD1Ga80XWbjONz/g1a9nrE0SeYEZgDgnrTlBodOrFnV3GhWUykFxzxwKWw8A6fdNuE67h2as2z8WxYDSQNtPGe1aJ8RQyRhokGfas2pHSlB6s7TR/h3CANgiA9TXb6Vo2l6QmHkQuOyDJryax8XtbEBWdh/dLVux/EGS2jDpaSDHVivFQ4t7s2i4LY9Yj1fS7ZMYfP8Au0p8T6SFKm4Vc+oxmvINS8Xa21oLuPSpzASMSEdc+1Z96/ia5tEuGsVUSEKqk8jPc1HKO66HsN7q1jLCWimjZcY4IrjNf1dFiYxuuMdzXjWpaz4gtNTayUHzN5VUQH5sGuo8P+E/EWsq0+oyGKHGQpY5Jq3T5VdmPPzO0R9+ourR7yNR5sbq+R6dCK6fQxI9spZc8ZrN07w4+ntLayF2VlC4J7ZrrLazS1hCqeMVjOXYuKJnLR6W2Mh3YAf1rT0ZGRckcZ4FUSVk8qIfdVdxHvWtpvbZwo5q4auxnN6XPUPAlkkmnXDSorrI+3awyCMdD+dW5Phz4TkmMx0KyDk5JVNoJ+g4qfwbAYNDg3DBkBf8zW7Xo2PPT7ENpZ29jAkFtCkMSDCoi4A/CpqKKACiiigAooooAKKKKACiiigAooooARhkVzXiXTftEDbVySPSumpNq5zgZoauNOx4PcfAzUvFd40l1cjTbMnltu6Rh7Dt9T+VeieDvhB4R8Fxo1jpcUt2Ot3cjzJSfUE/d/DFdrRQklsJ3e5V1CyjvLCe1YDZKhQ/QjFfIHjXTWgvriCRWDwu0bZHcHFfZNfPfxy8MNYa/wD2lGg8i9TccDo44b+hoexL0Z4HYyCzu3gkI8uTIPtVrRpxZaoFz8pPFQ6xaeVMzjr1NUVlY7Wz8ynrXPJXVjWD5Xc9NnjSZA4AIYVzuvaHbzRkyRB0brx0qzouqi7tAjNyBV1pFngaBz24rmV4s6200eZ3Xg8iY/Z2xzwTyK1NC05rPz4L6Bgo+dX25VhjmteY/ZbgxSdOxrcsLiEuqnBBAz9a6XJ21HSoQk9NCTwhoWi6pp8JaGOVHBBVh7kYxXX+FvA+jiwg8qOJ1xw3Bzz61n23hbTdUiMhgQs3cHafzFaul+HL3TYI7fTdYuLaFR8sRiSQJ7AkZrFyRvLAy+yzft/h/o0eqRXa2sKyGLBGBg4PX61t6loWi2ui3L3UEXkRIZHyucAc5xXK/wBgeInvIrr/AISK5SQR+Wu2JQoGc/d6fjW3a6LqciPHe6ndXytwVfaq/oBQtehKwVT7TDV7vSptCuXsRBfMsP7uGB1JcjoBzx+NYWoQT3dvCkcPkhcSMGAJ6dDiuptfDVjo8ImSJI0OSy4ABPsBWLq+qpLujiBJHQAdqOWx0ww9OK7nO6b4PsGujKsSm4ZiZJjySM5x/wDqrqXsYokWONAqRjjHek0yAJGHYYcjp/d9qm1Sby4do+9jrWFWbehHu391HIahDm9aTA+tULi5k3hEPfBq/qEhVWZjyTWRanzZssCRmogrmc3Y2LIEBmY9a3tIia4uIoY/vSMFUe54rm1n2navQda7r4Y2D6pryTY/dWo8xuP4ui/59q66ELyucdeVlY9hs4FtrWKFBhUUKPwFTUUV2nKFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAVzHxD8Lf8ACV+HZ7SML9pQeZAx/vgdPx6V09IRuBB700Jq58Oa9ZPFcS28yFJI2MbqeqkHBB/GuYliMTbTX0j8dfh+Hv4tZ0y2Yy3Ib7SqdGYY+bHrjr9K+f8AULIq53Ahx2NZzQRfcr6ddNazAg8GuhjvNzKwP5dq5VQdwHvWnaTHeAT06Vzyj1OiEuhf1RfO/fockdRUFrdhB94itSSwa7tPMi545ArCuLSRGIB2tSTNFdO6Op0fxTJavsMhK+grqNP8bGE43jaezV5O0U38Q3Y7r1pRJeK3yyTcdDT5UdEMXJbnuP8AwnA/dgleP7tTj4gOikR9exxmvDotT1EuFErZ+laEFzqUjYd5M+nSixr9bv0PVrjxXfapIFlnO0ep/pUltcRwu0zfMx6HvXB6Y107AY2t3Peuu021ZAHYlnP6VjNh7ZyOmsrrcC7cDoBUF7LnLMfpTreJghYgqB7VVvtz52jiudu40YWoB5ycMeKqWdvLK4jijZnboAOtaUsXVicV6n8NNDspNHi1G7tY1eJjskx1HvXRRp8zsctapbU8r1PQ9R0uOKaWJhHKBhgO9e6fDvw5/wAI94ehWUD7VcASzH0J6L+A/rXLeOrmPVdTsraIA2qSAZUcFs16fEoSNVHQACu6EVHY4pScndjqKKKskKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAytd01b5YGbnyn3Y/Cvmb4h+FC+uXdxaxbFZiSmMDPtX1ZIu5cVxHiTwgl87yBQWJzQxWPkG+0qS3kyU6UttbkgOcg57jivc/Evw4k2ljARnvjrXnmpeDprOQ4jOM9qylEadipocu11U8g/eHatq78MR3WJI1+VuorCsreaxnIdSQDXc6LqCSxqpHOOa5akWtjtpSUtzl18HShyoXK9uKtp4JlchQorsty7w2OvWtK0eJnweMc8Vlzs6VBHBJ4AlVhmONj64wRWvZ+B90YWTardsLXbrsT5idy1Yiu4QM7aOZsLI5O28I+QRkDitS10TYwJPA61vCeJ1JAAx1qvc30cIwoBqJIpMqz2wVNo4FY2oFIlOOAByatXuqqSQpyR1xR4S01fEOrbbsSJbr8xDDhvQVdOm5Myq1eVEvhnwHe+IVF3cSC3tc5BYfer1SexGnaCLDTdi/JtXnv61Hb2ME8v2QLJCkaYVF+6B71rRaekcqNwVjXaor0YQUVoefKblucJqGi3NnFZRy5JjlQs3qSea9FXoK5jxZGkl1Yhd5bzkzjoOR1rpx0FUiWLRRRTEFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFNaNW6inUUAQ3NnDdRGOVAV+lcpqfgG3vJG2hQp9q7GigDxPW/hhIJMJFjnrisa9+G+s6VH9pSElPVTmvoN41kGGUEe9IIkCbNoK+hqXFMabWx8621rd/wCrkifcOxFW4keKTLRujete3X+iWEiNJ9nRXHO5Rg1y+lpFeak1rcQQyR7iMleaxdBM2jXkjztzOu9lVynrUdtc3UkuIo3kJ4wBXsb6TZwLFDHCqxs2CMDmtK10TTrMloLSJCe4Wp+rLuV9YZ435WtjgWE5HYBSKv2vhHXtTTzJlFuCP+Wh7fSvX4YI41IC9881U1Z/s8aSIq7twXkdjVrDxJeIkzjNO8B2WiILm9Au3Ubz6AfSt3RdOtMSaiY2RD8yBgAMetWrR2utTeGY70VOAau3SK00VtjERHKitVFLYybb3DSIwLcy8EyMWyO4q/TY41iQIgCqOABTqokydWsGmngdGwBICR+Na1MkUFlzT6ACiiigAooooAKKKKACiiigAooooAKKKKAP/9k=" x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid slice"/>';
var origSvg = C.svg;
C.svg = function(id, mood){
  if (id !== "roshdy") return origSvg(id, mood);
  var extra = (mood === "talk" || mood === "laugh")
    ? '<circle cx="86" cy="16" r="9" fill="#FF5D73" opacity=".92"/><path d="M82 16h8M86 12v8" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'
    : "";
  return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + ROSH + extra + '</svg>';
};
C.list.roshdy = {id:"roshdy", name:"رشدي", role:"أنت، بس بيشدّك", color:"#3B5BFF", tint:"#FFECEF",
  about:"هو إنت بالكاركتر. بيعرف تاسكاتك، بيحسب معاك، وبيشدّك من غير ما يزعّق."};
if (C.order.indexOf("roshdy") < 0) C.order.unshift("roshdy");
C.lines.roshdy = {
  greet:["أهلاً يا رشد. أنا إنت، النسخة اللي فاكرة إنك قلت هتبدأ. تعال نبدأ.",
    "أنا هنا. مش جاي أقولك شد حيلك، جاي أقعد معاك لحد ما تخلص أول حاجة.",
    "بص، أنا عارف إنك شاطر. المشكلة إنك بتفتكر ده وتقعد."],
  check:["كده! ده اللي أنا عايزه منك. كمّل.","علامة صح واحدة بتغيّر المود. جرّب كمان واحدة.",
    "شاطر. أنا فخور بيك، وأنا مش بقول ده لنفسي كتير."],
  uncheck:["رجّعت؟ طب أنا هسيبها كده، بس أنا مش مبسوط."],
  late:["في {n} تاسك متأخر. أولهم «{late}» — ابدأ بيه وأنا معاك.","التأخير مش كارثة، تراكمه هو. واحد بس النهاردة."],
  nearDue:["في تاسك ميعاده قرب. لو خلصته النهاردة، بكرة يبقى يوم خفيف."],
  forecast:["على سرعتك الحالية هتخلص في {d} يوم. غيّر الرقم بتاسك النهاردة.","{d} يوم. لو مش عاجبك، أنا وإنت نعرف نغيّره."],
  exam:["الامتحان دخل الجدول. عندك {left} تاسك و{d} يوم. اختار."],
  allDone:["صفر تاسكات. أنا مش هقول حاجة، أنا هسيبك تحس باللحظة دي."],
  groupDone:["«{n}» خلصت. أنا عارف إنك كنت خايف منها."],
  addTask:["زوّد، بس متخليش القايمة بديل عن الشغل."],
  idle:["أنا قاعد معاك. بس إحنا الاتنين عارفين إن فيه شغل."],
  back:["وحشتني. قول لي هنبدأ بإيه."]
};

/* تلميح تحت الشخصيات */
(function(){
  var g = document.getElementById("castGrid");
  if (g && !document.querySelector(".castHint")){
    var p = document.createElement("p");
    p.className = "castHint";
    p.textContent = "اضغط على أي شخصية وهتفتح معاك شات — بيرد عليك من تاسكاتك الحقيقية.";
    g.parentNode.insertBefore(p, g.nextSibling);
  }
})();


"use strict";
var A = window.APP, C = window.CAST, F = window.FX;
var S = A.S, ar = A.ar, esc = A.esc;
var $ = function(id){ return document.getElementById(id); };

if (!S.chats || typeof S.chats !== "object" || Array.isArray(S.chats)) S.chats = {};
if (!S.cast) S.cast = {inbox:[], seen:{}};
if (typeof S.cast.unread !== "number") S.cast.unread = 0;

var openId = null;

function norm(s){
  return String(s||"").replace(/[\u064B-\u0652\u0640]/g,"")
    .replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه")
    .replace(/[^\u0621-\u064A0-9a-zA-Z ]/g," ").replace(/\s+/g," ").trim().toLowerCase();
}
function has(t, words){ for (var i=0;i<words.length;i++) if (t.indexOf(words[i]) >= 0) return true; return false; }
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function clock(){ try { return new Date().toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit"}); } catch(e){ return ""; } }

/* حالة حقيقية تُغذّي الردود */
function state(){
  var t = A.totals(), f = A.forecast();
  var lateList = [];
  S.groups.forEach(function(g){ g.tasks.forEach(function(x){ if (!x.done && A.isLate(x)) lateList.push(x.text || "تاسك من غير اسم"); }); });
  var next = null;
  S.groups.forEach(function(g){ g.tasks.forEach(function(x){ if (!x.done && x.due && (!next || x.due < next.due)) next = x; }); });
  var hour = new Date().getHours();
  return {
    all:t.all, done:t.done, left:t.all-t.done, late:t.late, lateFirst:lateList[0]||"",
    eta:f.eta, daysLeft:f.daysLeft, perDay:Math.round(f.perDay*10)/10, rem:f.rem,
    exam:f.next, streak:A.streak(), today:A.todayCount(),
    nextTask: next ? next.text : "", nextDue: next ? next.due : "",
    night: hour >= 23 || hour < 5, morning: hour >= 5 && hour < 12
  };
}

var P = {
  roshdy:{
    role:"أنت، بس بيشدّك",
    greet:["أهلاً يا رشد. أنا إنت، بس النسخة اللي فاكرة إنك قلت هتبدأ. تعال نبدأ.",
      "أنا هنا. مش جاي أقولك «شد حيلك»، جاي أقعد معاك لحد ما تخلص أول حاجة.",
      "بص، أنا عارف إنك شاطر. المشكلة إنك بتفتكر ده وتقعد."],
    eta:["على سرعتك الحالية: {eta} ({d} يوم). لو مش عاجبك الرقم، غيّره بتاسك النهاردة.",
      "التوقع بيقول {d} يوم. أنا عارف إنك بتحب الأرقام دي، بس الرقم ده بيتحرك لما تتحرك.",
      "لو خلصت {need} تاسك في اليوم، تلحق الامتحان. أنا مش بطلب منك أكتر من كده."],
    late:["في {n} تاسك متأخر. أولهم «{late}». أنا مش هزعق، بس أنا إنت، وأنا مش مبسوط.",
      "التأخير مش كارثة، بس تراكمه هو. ابدأ بواحد بس، {late}."],
    tired:["متعب؟ طب مفيش ٢٥ دقيقة كاملة، اعمل ١٠ بس. المؤقت موجود.",
      "أنا فاهم. عايز تعمل حاجة صغيرة جدًا؟ افتح التاسك واقرأ اسمه وبس. البداية كده.",
      "مش لازم تكون في المود. ابدأ وحش، وحسّن بعدين."],
    joke:["مرة واحد قال «هبدأ من بكرة»… وبقى اسمه بوجي. أنا قلتلك أنا إنت؟ آسف.",
      "أنا حاولت أكتب نكتة عن التأجيل، بس أجلتها.",
      "في تاسك اسمه «تسليم البورتفوليو» بقاله ٣ أيام بيفكر يسلّم نفسه."],
    exam:["الامتحان {exam}. أنا مش هقولك اذاكر، هقولك: عندك {left} تاسك و{d} يوم. اختار.",
      "بص على الجدول: {exam}. الوقت اللي هتقعد تفكر فيه إن الوقت ضيق، ده وقت تاسك كامل."],
    done:["كده! ده اللي أنا عايزه. {left} فاضل بس.",
      "شاطر. أنا فخور بيك، وأنا مش بقول ده لنفسي كتير."],
    help:["الخطة: افتح «النهاردة»، خد أول تاسك، شغّل ٢٥ دقيقة. مفيش خطة أحسن من دي.",
      "ابدأ بأصغر تاسك عندك. النصر الصغير بيعمل مود، والمود بيعمل الباقي."],
    default:["أنا سامعك. قول لي أكتر: ده عن التاسكات ولا عن دماغك؟",
      "ماشي. تحب نبدأ بتاسك واحد وأنا أقعد معاك؟",
      "أنا معاك. بس متنساش إن فيه {left} تاسك مستنيينك."]
  },
  saber:{
    role:"بواب الكلية",
    greet:["أهلاً. البوابة مفتوحة، والتاسكات لسه مكانها.",
      "نورت. أنا واقف هنا من الصبح، إنت أول واحد بيسأل عن حاله."],
    eta:["أنا مش بتاع أرقام، بس {d} يوم. الواد ده قال ليها بنفسه.",
      "التوقع {d} يوم. البوابة هتستناك، متقلقش."],
    late:["{n} تاسك متأخر. ده مش تأجيل، ده سكن في المكان.",
      "«{late}» عدّى ميعاده. أنا شايفه من هنا."],
    tired:["تعبان؟ اقعد خمس دقايق. بس خمسة، أنا بعدّهم.",
      "أنا بقالي ٣٠ سنة واقف. إنت تقدر تقعد شوية وتقوم."],
    joke:["مرة واحد جالي يقول لي «هخلّص بكرة». بكرة ده بقاله ١٠ سنين عندي.",
      "أنا شفت دفعة كاملة دخلت ومخرجتش. عشان التأجيل، مش عشان المادة."],
    exam:["الامتحان {exam}. أنا هفتح البوابة بدري، إنت بس خد وقتك في الطريق."],
    done:["أهو ده الكلام. أنا كنت فاكرك هتسيح.",
      "علامة صح. أخيراً حاجة بتتحرك."],
    help:["ابدأ بالأسهل. البوابين بيعرفوا حاجة: اللي بيدخل، بيكمّل."],
    default:["أنا سامعك. بس أنا شغلي البوابة، شغلك إنت التاسكات.",
      "قول لي إيه أول حاجة هتعملها، وأنا أسيبك تعملها."]
  },
  hoda:{
    role:"معيدة القسم",
    greet:["إشعار إداري: تم رصدك. القسم بيتمنى لك ترمًا مثمرًا، بجد المرة دي.",
      "أهلاً. أنا بلف على الطلبة، إنت آخر واحد لسه عنده تاسكات."],
    eta:["بحسب معدلك: {d} يوم. الرقم مسجّل في السجل، ومش هعدّله.",
      "التوقع {eta}. قولتلك قبل ما تسأل."],
    late:["{n} متأخر. أنا مش هزعق، أنا بس بكتب في السجل.",
      "«{late}» عدّى. السجل بيفتح في الميعاد."],
    tired:["مش عايزة أزعجك، بس لو تعبان خد بريك حقيقي، مش بريك على الموبايل.",
      "الإرهاق مش عذر، بس هو سبب. اتعامل مع السبب."],
    joke:["أنا سمعت جملة «أنا هبدأ» ٤٠ مرة النهاردة. أنا بعدّهم في السجل.",
      "في طالب قال لي «التاسك في دماغي». قلتله: الورقة مش بتقرأ الأفكار."],
    exam:["الامتحان {exam}. أنا بحسب الأيام، إنت بتحسب التاسكات. خلينا نتقابل في النص."],
    done:["تم تسجيل إنجاز. مش هديك درجات، بس هسجله.",
      "كمّل كده وهضطر أقول عنك كلام حلو في اجتماع القسم."],
    help:["الخطة بسيطة: قايمة، أول بند، ٢٥ دقيقة، علامة صح. الأكاديميا مش أعقد من كده."],
    default:["أنا سامعاك. ومسجلة إنك قلت كده.",
      "ماشي. تحب نحدد ميعاد للتاسك ده؟ المواعيد بتخلي الحاجات تحصل."]
  },
  boogy:{
    role:"صاحبك المؤجل",
    greet:["ياااه جيت! أنا كنت لسه هقوم. اقعد نص ساعة نتفق على الخطة.",
      "أنا فاضي النهاردة، بس مش هعمل حاجة. تحب نتكلم عن اللي هتعمله إنت؟"],
    eta:["{d} يوم؟ أنا كنت هقعد أسبوعين على أول تاسك. إنت أسرع مني.",
      "لو خلصت في {d} يوم، أنا مش هلاقي حد أقعد معاه."],
    late:["المتأخر ده مش متأخر، ده «قيد المراجعة». أنا اخترعت التصنيف ده.",
      "{n} متأخر؟ أنا شايف إنهم مرتاحين في مكانهم."],
    tired:["تعالى نقعد. التعب ده إشارة إننا محتاجين نخطط تاني، مش نشتغل.",
      "أنا معاك في التعب. أنا دايماً معاك في التعب."],
    joke:["أنا عملت قايمة بالحاجات اللي هعملها. القايمة نفسها بقت تاسك.",
      "عندي خطة عظيمة للتاسكات. محتاجة بس حد ينفذها. أنا مش هو."],
    exam:["الامتحان {exam}؟ أنا هبدأ من بكرة. بكرة دي بقالها شهر."],
    done:["خلصت؟! ليه؟ كنت مستني نعملها مع بعض بكرة.",
      "أنا مبسوط ليك، بس مش عارف أقول ده بصوت عالي."],
    help:["الخطة: نبدأ. ده الجزء الصعب. الباقي تفاصيل."],
    default:["أنا سامعك. عايز نتكلم عن الخطة بدل ما ننفذها؟",
      "خلينا نأجل الكلام ده لبكرة… بهزر. قول لي."]
  },
  magdy:{
    role:"مدير المكتب",
    greet:["بصفتي مدير المكتب: أهلاً. التقرير بيقول إنك لسه عندك {left} بند.",
      "دخلت. أنا سجّلت وقت الدخول، ومش هقول ليه."],
    eta:["التوقع: {d} يوم. محسوب من سرعتك، مش من حماسك.",
      "{eta}. الرقم ده في التقرير، ومش بجمّله."],
    late:["{n} متأخر. ده بند في التقرير، والبند مش بيتبسط لوحده.",
      "«{late}» متأخر. أنا هفتح «مراجعة»، والمراجعة دي اسمها الحقيقي تحقيق."],
    tired:["التعب مش بند في التقرير. خد بريك، بس سجّله.",
      "الراحة جزء من الخطة. بس الراحة اللي بتبقى نوم مش راحة."],
    joke:["أنا كتبت تقرير عن النكتة اللي هتقولها. النتيجة: مش مضحكة، بس الأرقام حلوة.",
      "عندي بادج اسمه «الالتزام». محدش خده لسه. أنا مش زعلان، أنا بس بسجّل."],
    exam:["الامتحان {exam}. الفرق بين توقعك والامتحان هو الرقم اللي المفروض تشتغل عليه."],
    done:["تم تسجيل حركة في مؤشر الإنتاجية. كمّل، الأرقام لسه مش مفرحة.",
      "بند إيجابي. هكتبه بالقلم الأزرق عشان يبان."],
    help:["الخطة: {left} بند ÷ أيام فاضلة = تاسكات في اليوم. ابدأ بالرقم."],
    default:["أنا سجّلت إنك قلت كده. مش هعلّق.",
      "ماشي. الأرقام هتقول الباقي."]
  },
  meshmesh:{
    role:"قطة الورشة",
    greet:["مياو. (ترجمة: أنا نمت على تاسكاتك، ومش ناوية أتحرك.)",
      "مياوو. (ترجمة: جيت؟ يعني هتحرك الأوراق اللي أنا نايمة عليها؟)"],
    eta:["مياو. (ترجمة: {d} يوم؟ يعني أوراق أقل، يعني نوم أقل. مش متأكدة إني مبسوطة.)"],
    late:["مياووو. (ترجمة: ده متأخر من زمان، وأنا نمت عليه.)",
      "مياو. (ترجمة: {n} متأخر. أنا مش مسؤولة، أنا قطة.)"],
    tired:["مياو. (ترجمة: القطط بتنام ١٦ ساعة. خدلك ساعة، مش هموت.)"],
    joke:["مياو مياو. (ترجمة: جبتلك فأر. ده تقديري الوحيد المتاح.)"],
    exam:["مياو. (ترجمة: الامتحان ده اللي بيخلّي الناس تقوم من على السرير.)"],
    done:["مياو مياو. (ترجمة: شكراً إنك شلت الورقة من تحتي.)"],
    help:["مياو. (ترجمة: ابدأ بالورقة اللي أنا نايمة عليها، وأنا هقوم.)"],
    default:["مياو. (ترجمة: أنا سامعاك، بس أنا قطة.)",
      "مياوو. (ترجمة: قول لي تاني وأنا هبصلك البصة دي.)"]
  }
};

function fill(tpl, st){
  var need = (st.exam && st.exam.d > 0) ? Math.ceil(st.rem / Math.max(1, st.exam.d)) : (st.rem || 0);
  return tpl
    .replace(/\{eta\}/g, st.eta ? A.fmtDateLong(st.eta) : "لسه مش واضح")
    .replace(/\{d\}/g, st.daysLeft === null ? "؟" : ar(st.daysLeft))
    .replace(/\{n\}/g, ar(st.late))
    .replace(/\{left\}/g, ar(st.left))
    .replace(/\{need\}/g, ar(need))
    .replace(/\{late\}/g, st.lateFirst || "تاسك متأخر")
    .replace(/\{exam\}/g, st.exam ? A.fmtDateLong(st.exam.iso) : "على الجدول");
}

function intent(text, st){
  var t = norm(text);
  if (!t) return "default";
  if (has(t,["سلام","باي","تصبح","يلا بينا","ماشي باي"])) return "bye";
  if (has(t,["شكرا","تسلم","برافو","جامد","حبيبي","عظيم","فخور"])) return "done";
  if (has(t,["نكته","نكتة","ضحك","هزار","فرفش","ملل","زهقت من"])) return "joke";
  if (has(t,["هخلص","امتي","امتى","باقي","فاضل","توقع","متي"])) return "eta";
  if (has(t,["امتحان","مذاكره","مذاكرة","لجنه","سيشن"])) return "exam";
  if (has(t,["متاخر","اتاخرت","تاخير","عدي","فات"])) return "late";
  if (has(t,["تعبان","مش قادر","مليش نفس","مكسل","مش مركز","مش عارف ابدا","مش عارف ابدأ","مخنوق"])) return "tired";
  if (has(t,["خلصت","عملت","علامه","تم"])) return "done";
  if (has(t,["ساعدني","خطه","خطة","ازاي","ابدأ","ابدا","اعمل ايه","نصيحه"])) return "help";
  if (has(t,["مين انت","انت مين","اسمك","انت مين يا"])) return "who";
  if (has(t,["ازيك","اخبارك","صباح","مساء","اهلا","هاي","هلا"])) return "greet";
  return "default";
}

function replyFor(id, text){
  var st = state(), p = P[id] || P.saber;
  var k = intent(text, st);
  if (k === "bye") return pick(["سلام يا صاحبي. أنا هنا لو رجعت.", "ماشي. سيب الشات مفتوح، أنا مش بمشي."]);
  if (k === "who") return fill(p.greet[0], st);
  var bank = p[k] || p.default;
  var line = fill(pick(bank), st);
  /* لمسة ذاكرة: لو نفس السؤال اتكرر */
  var hist = S.chats[id] || [];
  var mine = hist.filter(function(m){ return m.r === "u"; });
  var prev = mine.length > 1 ? mine[mine.length-2] : null;
  if (prev && norm(prev.t) === norm(text) && Math.random() < .7) line = "سألتني نفس السؤال قبل كده، وأنا لسه عند نفس الرأي. " + line;
  if (st.left === 0 && k !== "joke") line = "مفيش تاسكات فاضلة، يعني إنت حر. " + line;
  return line;
}

function saveChats(){ A.save(); }

function renderChat(id){
  var c = C.list[id];
  $("chatName").textContent = c.name;
  $("chatRole").textContent = c.role;
  $("chatAva").innerHTML = C.svg(id, "happy");
  var log = $("chatLog"), list = S.chats[id] || [];
  if (!list.length){
    var hi = fill(pick((P[id]||P.saber).greet), state());
    list = [{r:"c", t:hi, ts:Date.now()}];
    S.chats[id] = list; saveChats();
  }
  log.innerHTML = '<div class="chatDay">النهاردة</div>' + list.map(function(m){
    return '<div class="cmsg '+(m.r==="u"?"me":"them")+'">'+esc(m.t)+'<span class="tm">'+esc(clockOf(m.ts))+'</span></div>';
  }).join("");
  log.scrollTop = log.scrollHeight;
  var chips = ["هخلص امتى؟","مش قادر أذاكر","نكتة","الامتحان قرب","شكراً"];
  $("chatChips").innerHTML = chips.map(function(x){ return '<button data-say="'+esc(x)+'">'+esc(x)+'</button>'; }).join("");
}
function clockOf(ts){
  try { return new Date(ts).toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit"}); } catch(e){ return ""; }
}

function pushMsg(id, r, t){
  S.chats[id] = S.chats[id] || [];
  S.chats[id].push({r:r, t:t, ts:Date.now()});
  if (S.chats[id].length > 60) S.chats[id] = S.chats[id].slice(-60);
  saveChats();
}

function sendTo(id, text){
  text = String(text||"").trim();
  if (!text) return;
  pushMsg(id, "u", text);
  var log = $("chatLog");
  var me = document.createElement("div");
  me.className = "cmsg me"; me.textContent = text;
  var t1 = document.createElement("span"); t1.className = "tm"; t1.textContent = clock();
  me.appendChild(t1); log.appendChild(me);
  log.scrollTop = log.scrollHeight;

  var typing = document.createElement("div");
  typing.className = "typingBubble";
  typing.innerHTML = "<i></i><i></i><i></i>";
  log.appendChild(typing); log.scrollTop = log.scrollHeight;

  var reply = replyFor(id, text);
  var delay = Math.min(1600, 500 + reply.length * 12);
  setTimeout(function(){
    typing.remove();
    var el = document.createElement("div");
    el.className = "cmsg them"; el.textContent = reply;
    var t2 = document.createElement("span"); t2.className = "tm"; t2.textContent = clock();
    el.appendChild(t2); log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    pushMsg(id, "c", reply);
    F.blip(520,.06);
  }, delay);
  F.blip(420,.05);
}

function openChat(id){
  if (!C.list[id]) return;
  openId = id;
  $("chatScreen").classList.add("on");
  document.body.style.overflow = "hidden";
  renderChat(id);
  setTimeout(function(){ var i = $("chatInput"); if (i) i.focus(); }, 260);
}
function closeChat(){
  $("chatScreen").classList.remove("on");
  document.body.style.overflow = "";
  openId = null;
}

document.addEventListener("click", function(e){
  var o = e.target.closest("[data-chat]");
  if (o){ openChat(o.dataset.chat); return; }
  var s = e.target.closest("[data-say]");
  if (s && openId){ sendTo(openId, s.dataset.say); return; }
});
$("chatClose").addEventListener("click", closeChat);
$("chatSend").addEventListener("click", function(){
  if (!openId) return;
  var i = $("chatInput"); sendTo(openId, i.value); i.value = ""; i.style.height = "";
});
$("chatInput").addEventListener("keydown", function(e){
  if (e.key === "Enter" && !e.shiftKey){ e.preventDefault(); $("chatSend").click(); }
});
$("chatInput").addEventListener("input", function(){
  this.style.height = "auto"; this.style.height = Math.min(110, this.scrollHeight) + "px";
});

window.CHAT = {open:openChat, close:closeChat, send:sendTo, replyFor:replyFor, state:state};


/* فتح الشات من أي شخصية (بيمسك الحدث قبل سلوك «خليه يتكلم» القديم) */
document.addEventListener("click", function(e){
  var el = e.target.closest ? e.target.closest(".chip[data-char], .castCard, .qbtn[data-char]") : null;
  if (!el) return;
  var id = el.getAttribute("data-char");
  if (!id){ var inner = el.querySelector("[data-char]"); id = inner ? inner.getAttribute("data-char") : null; }
  if (!id || !window.CHAT) return;
  e.preventDefault(); e.stopPropagation();
  window.CHAT.open(id);
}, true);

/* إعادة الرسم بالشخصية الجديدة */
try { A.renderCastRow(); A.renderCastGrid(); A.renderAll(); } catch(err){}
})();


/* ============ v4: شخصيات متحركة + حوارات جوه + موشن ============ */
(function(){
"use strict";
var A = window.APP, C = window.CAST, F = window.FX;
var S = A.S, ar = A.ar, esc = A.esc;
var $ = function(id){ return document.getElementById(id); };
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }

var PAL = {
  roshdy:{photo:true, cloth:"#12233F", ring:"#3B5BFF"},
  saber:{skin:"#E3A97C", cloth:"#2F6E8F", hat:"cap", cap:"#FAFDFF", hair:"#4A3A44", must:true, brow:"#4A3A44"},
  hoda:{skin:"#EFC4A4", cloth:"#8B5CF6", hat:"hijab", hijab:"#8B5CF6", glasses:true, brow:"#4A3A44"},
  boogy:{skin:"#D79E6E", cloth:"#FF5D73", hat:"cap", cap:"#FFB703", hair:"#3B2A22", brow:"#3B2A22"},
  magdy:{skin:"#E0A277", cloth:"#2E2350", bald:true, must:true, tie:true, brow:"#4A3A44"},
  meshmesh:{cat:true, fur:"#FFA657"}
};

function actorSVG(id, mood){
  var p = PAL[id] || PAL.saber;
  var m = mood || "idle";
  var ink = "#33203F";
  var s = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
  s += '<defs><clipPath id="cl_'+id+'"><circle cx="50" cy="46" r="27"/></clipPath></defs>';

  if (p.cat){
    s += '<g class="a-head">';
    s += '<path d="M27 40 l1.5 -17 l14 8 z" fill="'+p.fur+'"/><path d="M73 40 l-1.5 -17 l-14 8 z" fill="'+p.fur+'"/>';
    s += '<ellipse cx="50" cy="50" rx="24" ry="22" fill="'+p.fur+'"/>';
    s += '<ellipse cx="50" cy="58" rx="13" ry="9" fill="#FFE0C4"/>';
    s += '<g class="a-eye"><ellipse cx="40" cy="47" rx="3.6" ry="4.6" fill="'+ink+'"/><circle cx="41" cy="45.6" r="1.1" fill="#fff"/></g>';
    s += '<g class="a-eye"><ellipse cx="60" cy="47" rx="3.6" ry="4.6" fill="'+ink+'"/><circle cx="61" cy="45.6" r="1.1" fill="#fff"/></g>';
    s += '<ellipse class="a-lid" cx="40" cy="47" rx="3.8" ry="4.8" fill="'+p.fur+'"/>';
    s += '<ellipse class="a-lid" cx="60" cy="47" rx="3.8" ry="4.8" fill="'+p.fur+'"/>';
    s += '<path d="M50 54 l-2.2 2.6 h4.4 z" fill="#F0758A"/>';
    s += '<g class="a-mouth"><path class="mLine" d="M50 60 q-3.2 3.4 -6 1.4 M50 60 q3.2 3.4 6 1.4" stroke="'+ink+'" stroke-width="1.7" fill="none" stroke-linecap="round"/><ellipse class="mOpen" cx="50" cy="61" rx="4" ry="3" fill="'+ink+'"/></g>';
    s += '<path d="M25 52 h-9 M25 57 h-8 M75 52 h9 M75 57 h8" stroke="rgba(51,32,63,.3)" stroke-width="1.3" stroke-linecap="round"/>';
    s += '</g>';
    s += '</svg>';
    return s;
  }

  /* body */
  s += '<g class="a-body"><path d="M12 100 q6 -26 38 -26 q32 0 38 26 z" fill="'+p.cloth+'"/>';
  if (p.tie) s += '<path d="M50 78 l-3.2 4 l3.2 4 l3.2 -4 z" fill="#F7F3FF"/><path d="M50 86 l-2.8 3 l2.8 11 l2.8 -11 z" fill="#8B5CF6"/>';
  s += '</g>';
  /* arms */
  s += '<g class="a-armL"><rect x="20" y="74" width="9" height="24" rx="4.5" fill="'+p.cloth+'"/></g>';
  s += '<g class="a-armR"><rect x="71" y="74" width="9" height="24" rx="4.5" fill="'+p.cloth+'"/><circle cx="75.5" cy="98" r="4.6" fill="'+(p.skin||"#E0A277")+'"/></g>';

  if (p.photo){
    s += '<g class="a-head">';
    s += '<circle cx="50" cy="46" r="30" fill="'+p.ring+'" opacity=".16"/>';
    s += '<image href="'+window.__ROSH_IMG__+'" x="19" y="15" width="62" height="62" preserveAspectRatio="xMidYMid slice" clip-path="url(#cl_'+id+')"/>';
    s += '<circle cx="50" cy="46" r="27.5" fill="none" stroke="'+p.ring+'" stroke-width="2" opacity=".5"/>';
    s += '</g>';
    s += '</svg>';
    return s;
  }

  /* head */
  s += '<g class="a-head">';
  if (p.hat === "hijab"){
    s += '<path d="M50 14 q30 0 31 31 q1 22 -8 29 q-23 9 -46 0 q-9 -7 -8 -29 q1 -31 31 -31 z" fill="'+p.hijab+'"/>';
  }
  s += '<ellipse cx="50" cy="48" rx="21.5" ry="22.5" fill="'+p.skin+'"/>';
  if (p.bald){
    s += '<path d="M29 44 q1 -13 21 -13 q20 0 21 13 q-9 -5 -21 -5 q-12 0 -21 5 z" fill="'+p.skin+'"/>';
    s += '<path d="M28.5 42 q-2 6 .5 9 q-4.5 -2 -3.5 -8 z" fill="#6B6B75"/><path d="M71.5 42 q2 6 -.5 9 q4.5 -2 3.5 -8 z" fill="#6B6B75"/>';
  } else if (p.hat !== "hijab"){
    s += '<path d="M29 42 q3 -16 21 -16 q18 0 21 16 q-21 -6 -42 0 z" fill="'+p.hair+'"/>';
  }
  if (p.hat === "cap"){
    s += '<path d="M28 38 q3 -17 22 -17 q19 0 22 17 q-22 -6 -44 0 z" fill="'+p.cap+'"/>';
    s += '<path d="M72 35 q14 -1 16 5 q-10 3.6 -17 0.7 z" fill="'+p.cap+'" opacity=".85"/>';
  }
  if (p.hat === "hijab"){
    s += '<path d="M50 22 q-21 1 -21 22 q0 5 1.5 8 q-5 -3 -5 -11 q0 -22 24.5 -22 q24.5 0 24.5 22 q0 8 -5 11 q1.5 -3 1.5 -8 q0 -21 -21 -22 z" fill="'+p.hijab+'"/>';
  }
  /* eyes */
  s += '<g class="a-eye"><ellipse cx="42" cy="46" rx="4" ry="4.8" fill="#fff"/><circle cx="42.4" cy="46.6" r="2" fill="'+ink+'"/><circle cx="43.3" cy="45.4" r=".7" fill="#fff"/></g>';
  s += '<g class="a-eye"><ellipse cx="58" cy="46" rx="4" ry="4.8" fill="#fff"/><circle cx="57.6" cy="46.6" r="2" fill="'+ink+'"/><circle cx="56.7" cy="45.4" r=".7" fill="#fff"/></g>';
  s += '<ellipse class="a-lid" cx="42" cy="46" rx="4.1" ry="4.9" fill="'+p.skin+'"/>';
  s += '<ellipse class="a-lid" cx="58" cy="46" rx="4.1" ry="4.9" fill="'+p.skin+'"/>';
  /* brows */
  s += '<path class="a-brow" d="M37 39 q4.5 -2.4 9 -.6" stroke="'+(p.brow||"#3A2246")+'" stroke-width="1.9" stroke-linecap="round" fill="none"/>';
  s += '<path class="a-brow" d="M54 38.4 q4.5 -1.8 9 .6" stroke="'+(p.brow||"#3A2246")+'" stroke-width="1.9" stroke-linecap="round" fill="none"/>';
  /* nose + mouth */
  s += '<path d="M50 51 q1.8 2.4 -1.2 3" stroke="rgba(51,32,63,.3)" stroke-width="1.4" fill="none" stroke-linecap="round"/>';
  s += '<g class="a-mouth"><path class="mLine" d="M43 58 q7 6 14 0" stroke="'+ink+'" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse class="mOpen" cx="50" cy="60" rx="5.2" ry="3.6" fill="'+ink+'"/></g>';
  if (p.must) s += '<path d="M43 55.4 q7 -3 14 0 q-2.4 2.4 -7 1.7 q-4.6 .7 -7 -1.7 z" fill="#6E6A75"/>';
  if (p.glasses){
    s += '<g stroke="#2A1638" stroke-width="1.6" fill="rgba(255,255,255,.14)"><rect x="35" y="40.5" width="13.5" height="11.5" rx="4.6"/><rect x="51.5" y="40.5" width="13.5" height="11.5" rx="4.6"/><path d="M48.5 46 h3"/><path d="M35 44 l-4 2"/><path d="M65 44 l4 2"/></g>';
  }
  s += '</g>';
  s += '</svg>';
  return s;
}

function actorHTML(id, mood, cls){
  return '<span class="actorWrap '+(cls||"")+(mood==="talk"?" talk":"")+'">'+actorSVG(id, mood)+'</span>';
}

/* استبدال رسم الشخصيات بالنسخة المتحركة في كل الموقع */
var origSvg = C.svg;
C.svg = function(id, mood){
  if (!PAL[id]) return origSvg(id, mood);
  return actorHTML(id, mood);
};

/* ---------- المسرح: حوارات جوه ---------- */
function sceneScript(){
  var t = A.totals(), f = A.forecast();
  var lateName = "";
  S.groups.forEach(function(g){ g.tasks.forEach(function(x){ if (!lateName && !x.done && A.isLate(x)) lateName = x.text || "تاسك"; }); });
  var out = [];
  out.push(t.late
    ? {w:"meshmesh", t:"مياوو… ("+ar(t.late)+" تاسك عدّى ميعادهم وأنا نايمة عليهم. مش مسؤولية.)"}
    : {w:"meshmesh", t:"مياو. (مفيش حاجة متأخرة. الهدوء ده مش طبيعي.)"});
  out.push({w:"magdy", t:"الأرقام: "+ar(t.done)+" خلصوا، "+ar(t.all - t.done)+" فاضلين. التوقع: "+(f.eta ? A.fmtDateLong(f.eta) : "لسه مش واضح")+"."});
  if (f.next) out.push({w:"hoda", t:"الامتحان "+(f.next.d === 0 ? "النهاردة" : "فاضل عليه "+ar(f.next.d)+" يوم")+". أنا مسجلة ده في السجل، ومش هنساه."});
  if (t.late && lateName) out.push({w:"saber", t:"«"+lateName+"» ده بقاله أيام في مكانه. البوابة مش هتفتح لوحدها."});
  else out.push({w:"saber", t:"الورشة نضيفة النهاردة. أنا مش متعوّد على كده."});
  out.push({w:"boogy", t:"وأنا أقترح نأجل كله لبكرة ونتكلم عن الخطة… بهزر. تقريبًا."});
  out.push({w:"roshdy", t: pick([
    "أنا وإنت عارفين إن أول تاسك هو الصعب. ابدأ بيه وأنا قاعد معاك.",
    "الرقم ده مش حكم، ده مرآة. غيّره بتاسك واحد.",
    "مش محتاج تكون في المود. ابدأ وحش، وحسّن بعدين."
  ])});
  return out;
}

var sceneTimer = null, sceneIdx = 0, sceneLines = [];
function buildScene(){
  var row = "";
  C.order.forEach(function(id){
    row += '<div class="sceneSlot" data-who="'+id+'"><span class="actorWrap">'+actorSVG(id,"idle")+'</span><span class="nm">'+esc(C.list[id].name)+'</span></div>';
  });
  var el = document.createElement("div");
  el.className = "scene"; el.id = "scene";
  el.innerHTML = '<div class="sceneFloor"></div>'
    + '<div class="sceneBubble" id="sceneBubble"></div>'
    + '<div class="sceneRow" id="sceneRow">'+row+'</div>'
    + '<div class="sceneCtl"><button id="sceneSkip">تخطي</button><button id="sceneReplay" hidden>شغّلها تاني</button></div>';
  var stage = document.querySelector("#v-today .stage");
  if (stage) stage.parentNode.insertBefore(el, stage);
  else document.querySelector("#v-today").insertBefore(el, document.querySelector("#v-today").firstChild);
  var b = document.querySelector("#v-today .bubble"); if (b) b.style.display = "none";
}

function focusWho(id){
  var slots = document.querySelectorAll("#sceneRow .sceneSlot");
  var row = $("sceneRow"), target = null, idx = 0;
  Array.prototype.forEach.call(slots, function(s, i){
    var on = s.dataset.who === id;
    s.classList.toggle("on", on);
    s.classList.toggle("dim", !on);
    if (on){ target = s; idx = i; }
    var w = s.querySelector(".actorWrap");
    if (w) w.classList.toggle("talk", on);
  });
  if (row && target){
    var center = (idx - (slots.length - 1) / 2) * 66;
    row.style.transform = "translateX("+(-center*0.55)+"px) scale(1.04)";
  }
}

function stepScene(){
  var bubble = $("sceneBubble");
  if (!bubble) return;
  if (sceneIdx >= sceneLines.length){ finishScene(); return; }
  var line = sceneLines[sceneIdx++];
  focusWho(line.w);
  bubble.classList.remove("show");
  bubble.innerHTML = '<b>'+esc(C.list[line.w].name)+'</b><span class="tick3"><i></i><i></i><i></i></span>';
  void bubble.offsetWidth;
  bubble.classList.add("show");
  sceneTimer = setTimeout(function(){
    bubble.innerHTML = '<b>'+esc(C.list[line.w].name)+'</b>'+esc(line.t);
    F.blip(500 + Math.random()*120, .05);
    sceneTimer = setTimeout(stepScene, Math.min(2600, 1100 + line.t.length * 26));
  }, 520);
}

function finishScene(){
  var sk = $("sceneSkip"), rp = $("sceneReplay");
  if (sk) sk.hidden = true;
  if (rp) rp.hidden = false;
  var slots = document.querySelectorAll("#sceneRow .sceneSlot");
  Array.prototype.forEach.call(slots, function(s){
    s.classList.remove("dim");
    var w = s.querySelector(".actorWrap");
    if (w){ w.classList.remove("talk"); w.classList.add("wave"); setTimeout(function(){ w.classList.remove("wave"); }, 2400); }
  });
  var row = $("sceneRow"); if (row) row.style.transform = "";
}

function playScene(){
  clearTimeout(sceneTimer);
  sceneLines = sceneScript();
  sceneIdx = 0;
  var sk = $("sceneSkip"), rp = $("sceneReplay");
  if (sk) sk.hidden = false;
  if (rp) rp.hidden = true;
  stepScene();
}

document.addEventListener("click", function(e){
  if (e.target.closest("#sceneSkip")){ clearTimeout(sceneTimer); sceneIdx = sceneLines.length; finishScene(); return; }
  if (e.target.closest("#sceneReplay")){ playScene(); return; }
  var slot = e.target.closest(".sceneSlot");
  if (slot){
    var id = slot.dataset.who, w = slot.querySelector(".actorWrap");
    if (w){ w.classList.remove("hit"); void w.offsetWidth; w.classList.add("hit"); }
    F.say(id, pick((C.lines.check && C.lines.check[id]) || (C.lines.greet && C.lines.greet[id]) || ["أيوه؟"]));
    setTimeout(function(){ if (window.CHAT) window.CHAT.open(id); }, 700);
  }
});

/* ---------- موشن: ريبل + بارالاكس + انتقالات ---------- */
document.addEventListener("pointerdown", function(e){
  var el = e.target.closest(".btn, .tick, .chip, .tab, .qbtn, .iconbtn, .qaAdd, .chatBar .send, .castCard");
  if (!el) return;
  var r = el.getBoundingClientRect();
  var d = Math.max(r.width, r.height);
  var sp = document.createElement("span");
  sp.className = "rippleFx";
  sp.style.width = sp.style.height = d + "px";
  sp.style.left = (e.clientX - d/2) + "px";
  sp.style.top = (e.clientY - d/2) + "px";
  document.body.appendChild(sp);
  setTimeout(function(){ sp.remove(); }, 620);
}, {passive:true});

var heroEl = null, rafOn = false;
window.addEventListener("scroll", function(){
  if (rafOn) return;
  rafOn = true;
  requestAnimationFrame(function(){
    rafOn = false;
    var h = document.querySelector(".hero");
    if (h && window.scrollY < 420){
      h.style.transform = "translateY("+(window.scrollY * -0.045)+"px)";
    }
  });
}, {passive:true});

/* shared-element تقريبي: الشيت بيطلع من مكان الضغط */
document.addEventListener("pointerdown", function(e){
  var t = e.target.closest("[data-act='menu'], .group, .titem");
  if (!t) return;
  var r = t.getBoundingClientRect();
  document.documentElement.style.setProperty("--sheet-origin", (r.left + r.width/2) + "px " + (r.top + r.height/2) + "px");
}, {passive:true});

/* تشغيل المسرح */
function boot(){
  if (!document.getElementById("scene")) buildScene();
  var first = !S.settings.sceneSeen;
  S.settings.sceneSeen = true; A.save();
  if (first) playScene();
  else setTimeout(playScene, 400);
  /* لما يرجع لشاشة النهاردة يشتغل تاني */
  document.addEventListener("click", function(e){
    var t = e.target.closest(".tab");
    if (t && t.dataset.view === "today") setTimeout(playScene, 320);
  });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
window.SCENE = {play:playScene, focus:focusWho};
})();


/* ============ v5: تقدّم جزئي + ملاحظات + خطوات + تأجيل ============ */
(function(){
"use strict";
var A = window.APP, C = window.CAST, F = window.FX;
var S = A.S, ar = A.ar, esc = A.esc;
var $ = function(id){ return document.getElementById(id); };
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
function prog(t){ return typeof t.prog === "number" ? Math.max(0, Math.min(100, t.prog)) : (t.done ? 100 : 0); }
function nowISO(){ return new Date().toISOString(); }
function fmtWhen(ts){
  if (!ts) return "";
  try {
    var d = new Date(ts), diff = (Date.now() - d.getTime()) / 60000;
    if (diff < 1) return "دلوقتي";
    if (diff < 60) return "قبل " + ar(Math.round(diff)) + " دقيقة";
    if (diff < 1440) return "قبل " + ar(Math.round(diff/60)) + " ساعة";
    return d.toLocaleDateString("ar-EG", {day:"numeric", month:"short"}) + " · " + d.toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit"});
  } catch(e){ return ""; }
}
function isoAdd(iso, n){ return A.isoAdd ? A.isoAdd(iso, n) : iso; }

/* ---------- migration آمن ---------- */
S.groups.forEach(function(g){
  g.tasks.forEach(function(t){
    if (typeof t.prog !== "number") t.prog = t.done ? 100 : 0;
    if (!Array.isArray(t.notesList)) t.notesList = (t.notes && t.notes.trim()) ? [{id:"n"+Math.random().toString(36).slice(2,7), ts:nowISO(), text:t.notes}] : [];
    if (typeof t.notesAt !== "string") t.notesAt = "";
    if (typeof t.est !== "number") t.est = 0;
    if (!Array.isArray(t.subs)) t.subs = [];
  });
});
A.save();

/* ---------- أوزان التوقع ---------- */
function weighted(){
  var w = 0, done = 0, all = 0, partial = 0;
  S.groups.forEach(function(g){ g.tasks.forEach(function(t){
    all++;
    var p = prog(t) / 100;
    w += (1 - p);
    if (t.done) done++;
    else if (p > 0) partial++;
  }); });
  return {left:w, all:all, done:done, partial:partial};
}
function forecastV5(){
  var f = A.forecast();
  var w = weighted();
  var perDay = f.perDay;
  var days = (w.left <= 0.001) ? 0 : (perDay > 0 ? Math.ceil(w.left / perDay) : null);
  return {base:f, left:w.left, days:days, eta:(days === null ? null : isoAdd(A.todayISO(), days)), partial:w.partial, done:w.done, all:w.all};
}

function renderHeroV5(){
  var w = weighted();
  var f = forecastV5();
  var pct = w.all ? Math.round((w.all - w.left) * 100 / w.all) : 0;
  var circ = 2 * Math.PI * 50;
  var fg = $("ringFg");
  if (fg){
    fg.setAttribute("stroke-dasharray", circ.toFixed(2));
    fg.setAttribute("stroke-dashoffset", (circ * (1 - pct/100)).toFixed(2));
  }
  if ($("ringPct")) $("ringPct").textContent = ar(pct) + "٪";
  if ($("nDone")) $("nDone").textContent = ar(w.done) + (w.partial ? " +"+ar(w.partial)+" جاري" : "");
  if ($("nTodo")) $("nTodo").textContent = ar(Math.round(w.left * 10) / 10);
  var bar = $("heroBarFill"); if (bar) bar.style.width = pct + "%";
}

function renderFcV5(){
  var f = forecastV5(), b = f.base;
  var strip = $("fcStrip");
  if (strip){
    var when, sub;
    if (f.left <= 0.001){ when = "خلصت كله 🎉"; sub = "مفيش أي جزء فاضل. الشغل خلص."; }
    else if (f.days === null){ when = "لسه مش واضح"; sub = "علّم على تاسك وأنا أحسب سرعتك."; }
    else if (f.days === 0){ when = "النهاردة"; sub = "على سرعتك الحالية، اللي فاضل بيتخلص النهاردة."; }
    else {
      when = A.fmtDateLong(f.eta) + " <small>(" + (f.days === 1 ? "بكرة" : "بعد " + ar(f.days) + " يوم") + ")</small>";
      sub = "على سرعتك الحالية (" + ar(Math.round(b.perDay*10)/10) + " تاسك/يوم) فاضل <b>" + ar(Math.round(f.left*10)/10) + "</b> تاسك بالوزن.";
    }
    var ex = b.exams || [];
    var chips = ex.map(function(e){
      var d = A.daysTo(e.iso), cls = "examChip";
      if (d < 0) cls += " past"; else if (d <= 1) cls += " hot"; else if (d <= 7) cls += " soon";
      return '<span class="'+cls+'">📌 <b>'+esc(A.fmtDateLong(e.iso))+'</b><span>'+(d<0?"عدّى":(d===0?"النهاردة":"فاضل "+ar(d)+" يوم"))+'</span></span>';
    }).join("");
    var risk = "";
    if (b.next && f.days !== null && f.left > 0.001){
      if (f.days > b.next.d) risk = '<div class="fcWarn">⚠️ <span>بالسرعة دي هتخلص بعد الامتحان بـ'+ar(f.days - b.next.d)+' يوم. محتاج '+ar(Math.ceil(f.left/Math.max(1,b.next.d)))+' تاسك في اليوم.</span></div>';
      else risk = '<div class="fcOk">✅ <span>هتخلص قبل الامتحان بـ'+ar(b.next.d - f.days)+' يوم.</span></div>';
    }
    var pct = f.all ? Math.round((f.all - f.left) * 100 / f.all) : 0;
    var circ = 2*Math.PI*30, off = circ * (1 - (f.all ? (f.all - f.left)/f.all : 0));
    strip.innerHTML = '<div class="fcTop"><div style="flex:1;min-width:0">'
      + '<div class="fcLbl">🔮 توقع الخلاص</div><div class="fcWhen">'+when+'</div><div class="fcSub">'+sub+'</div></div>'
      + '<div class="fcRight"><div class="fcGauge"><svg viewBox="0 0 74 74"><defs><linearGradient id="fcGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#8B5CF6"/><stop offset="100%" stop-color="#FF5D73"/></linearGradient></defs>'
      + '<circle class="bg" cx="37" cy="37" r="30"/><circle class="fg" cx="37" cy="37" r="30" stroke-dasharray="'+circ.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'"/></svg>'
      + '<div class="lbl"><b>'+ar(pct)+'٪</b><span>خلصت</span></div></div>'
      + '<div style="font-size:10.5px;color:var(--mut);text-align:center">'+ar(Math.round(f.left*10)/10)+' فاضل</div></div></div>'
      + (chips ? '<div class="fcExams">'+chips+'</div>' : '') + risk;
  }
  var card = $("fcCard");
  if (card){
    var perGroup = S.groups.map(function(g, gi){
      var l = 0; g.tasks.forEach(function(t){ l += 1 - prog(t)/100; });
      return {name:g.name || ("مجموعة "+ar(gi+1)), left:l, gi:gi};
    }).filter(function(p){ return p.left > 0.001; })
      .sort(function(a,b){ return a.left - b.left; }).slice(0,4);
    var maxBar = 1;
    b.bars.forEach(function(x){ if (x.c > maxBar) maxBar = x.c; });
    var paceHTML = '<div class="pace">' + b.bars.map(function(x, i){
      var h = Math.max(4, Math.round(x.c*100/maxBar));
      return '<i class="'+(x.c ? (i === b.bars.length-1 ? "t" : "") : "z")+'" style="height:'+h+'%;animation-delay:'+(i*22)+'ms"></i>';
    }).join("") + '</div><div class="paceLbl"><span>قبل ١٤ يوم</span><span>النهاردة</span></div>';
    var rows = '<div class="row"><span class="k">فاضل (بالوزن)</span><span class="v">'+ar(Math.round(f.left*10)/10)+'</span></div>'
      + '<div class="row"><span class="k">خلصت بالكامل / شغال عليه</span><span class="v">'+ar(f.done)+' · '+ar(f.partial)+'</span></div>'
      + '<div class="row"><span class="k">سرعتك (متوسط ١٤ يوم)</span><span class="v">'+ar(Math.round(b.perDay*10)/10)+' تاسك/يوم</span></div>'
      + '<div class="row"><span class="k">هتخلص كله</span><span class="v">'+(f.eta ? esc(A.fmtDateLong(f.eta)) : "محتاج بيانات")+'</span></div>';
    var perG = perGroup.length ? '<div style="margin-top:6px;font-size:12px;color:var(--mut)">أقرب مجموعات للخلاص</div>'
      + perGroup.map(function(p){
        return '<div class="row"><span class="k"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:'+A.COLORS[p.gi%A.COLORS.length]+';margin-inline-end:6px"></span>'+esc(p.name)+'</span><span class="v">'+ar(Math.round(p.left*10)/10)+' فاضل</span></div>';
      }).join("") : '';
    var examsHTML = (b.exams||[]).map(function(e){
      var d = A.daysTo(e.iso);
      return '<span class="examTag">📌 '+esc(A.fmtDateLong(e.iso))+' <small style="color:var(--mut)">'+(d<0?"عدّى":(d===0?"النهاردة":"فاضل "+ar(d)+" يوم"))+'</small><button data-exam-del="'+e.iso+'" aria-label="شيل">✕</button></span>';
    }).join("") || '<span style="font-size:12px;color:var(--mut)">مفيش تواريخ امتحانات.</span>';
    card.innerHTML = '<h3>🔮 هخلص امتى</h3>' + rows + paceHTML + perG
      + '<div style="margin-top:12px;font-size:12px;color:var(--mut)">تواريخ الامتحانات</div>'
      + '<div class="examTags">'+examsHTML+'</div>'
      + '<div class="examEdit"><input type="date" id="examInput" aria-label="تاريخ امتحان"><button data-exam-add>ضيف</button></div>'
      + '<p style="font-size:11px;color:var(--mut);margin:9px 0 0;line-height:1.6">التوقع بيحسب التقدّم الجزئي بالوزن (٥٠٪ = نص تاسك). بيتحدّث مع كل تغيير.</p>';
  }
}

/* ---------- شكل التاسك: شريط تقدّم + ملاحظات + وقت ---------- */
function decorateTasks(){
  Array.prototype.forEach.call(document.querySelectorAll(".task[data-tid]"), function(li){
    var w = A.whereTask(li.dataset.tid); if (!w) return;
    var t = w.t, p = prog(t);
    /* أزرار سريعة على كل صف: نسبة التقدّم + الملاحظات */
    if (!li.querySelector("[data-v5='prog']")){
      var box = document.createElement("div");
      box.className = "v5row";
      box.innerHTML = '<button class="v5prog'+(p>0&&p<100?" mid":"")+(p>=100?" full":"")+'" data-v5="prog" data-tid="'+t.id+'" aria-label="التقدّم">'+(p>0?ar(p)+"٪":"٠٪")+'</button>';
      var menuBtn = li.querySelector(".ico");
      if (menuBtn) li.insertBefore(box, menuBtn); else li.appendChild(box);
    }
    var meta = li.querySelector(".tmeta");
    if (!meta) return;
    if (meta.querySelector(".mini.prog")) return;
    if (p > 0 && p < 100){
      var chip = document.createElement("span");
      chip.className = "mini prog";
      chip.innerHTML = '<span class="pbar"><i style="width:'+p+'%"></i></span>'+ar(p)+'٪';
      meta.appendChild(chip);
      li.classList.add("hasProg");
    }
    if (t.est > 0){
      var e = document.createElement("span");
      e.className = "mini est";
      e.textContent = "⏱ " + ar(t.est) + " د";
      meta.appendChild(e);
    }
    var nb2 = document.createElement("button");
    nb2.className = "mini noteb";
    nb2.setAttribute("data-v5","note");
    nb2.setAttribute("data-tid", t.id);
    nb2.innerHTML = "📝 " + ((t.notesList||[]).length ? ar((t.notesList||[]).length) : "ملاحظة");
    meta.appendChild(nb2);
  });
  Array.prototype.forEach.call(document.querySelectorAll(".titem[data-tid]"), function(it){
    var w = A.whereTask(it.dataset.tid); if (!w) return;
    var p = prog(w.t);
    var sub = it.querySelector(".tsub");
    if (!sub || sub.querySelector(".pmini") || p <= 0 || p >= 100) return;
    var s = document.createElement("span");
    s.className = "pmini";
    s.innerHTML = '<span class="pbar"><i style="width:'+p+'%"></i></span>'+ar(p)+'٪';
    sub.appendChild(s);
  });
}

/* ---------- شيتات v5 ---------- */
function sheet(id, html){
  var el = document.createElement("div");
  el.className = "sheet"; el.id = id;
  el.innerHTML = '<div class="sheetIn">'+html+'</div>';
  document.body.appendChild(el);
  el.addEventListener("click", function(e){ if (e.target === el) el.remove(); });
  el.querySelectorAll("[data-close5]").forEach(function(b){ b.addEventListener("click", function(){ el.remove(); }); });
  return el;
}

function openProgress(tid){
  var w = A.whereTask(tid); if (!w) return;
  var t = w.t;
  var html = '<div class="grab"></div><div class="shHead"><h3>'+esc(t.text || "تاسك")+'</h3><button class="shX" data-close5>✕</button></div>'
    + '<div class="pRow" id="pRow"></div>'
    + '<div class="pSlide"><input type="range" min="0" max="100" step="25" id="pRange" value="'+prog(t)+'"></div>'
    + '<div class="pNote">كل ما تزوّد النسبة، التوقع بيتحدّث. ١٠٠٪ = التاسك خلص.</div>'
    + '<div class="pQuick"><button data-snooze="1">أجّله بكرة</button><button data-snooze="7">أجّله أسبوع</button></div>';
  var el = sheet("progSheet", html);
  function paint(){
    var p = prog(t);
    el.querySelector("#pRange").value = p;
    el.querySelector("#pRow").innerHTML = [0,25,50,75,100].map(function(v){
      return '<button class="pBtn'+(p===v?" on":"")+'" data-p="'+v+'">'+(v===0?"٠٪":ar(v)+"٪")+'</button>';
    }).join("");
  }
  el.addEventListener("click", function(e){
    var b = e.target.closest("[data-p]");
    if (b){ setProg(t, +b.dataset.p); paint(); return; }
    var sn = e.target.closest("[data-snooze]");
    if (sn){
      t.due = isoAdd(A.todayISO(), +sn.dataset.snooze);
      t.rem = ""; A.save(); A.renderAll();
      F.toast("اتأجل لـ"+A.fmtDue(t.due)); F.blip(520,.08);
      el.remove(); return;
    }
  });
  el.querySelector("#pRange").addEventListener("input", function(){ setProg(t, +this.value, true); paint(); });
  paint();
}

function setProg(t, v, quiet){
  var was = t.done;
  t.prog = v;
  if (v >= 100){
    t.done = true;
    if (!t.doneAt) t.doneAt = nowISO();
    if (!was) A.bumpHist(1);
  } else {
    t.done = false;
    if (was) A.bumpHist(-1);
    t.doneAt = "";
  }
  A.save(); A.renderAll();
  if (!quiet){
    if (v >= 100) F.react("check");
    else if (v > 0) F.toast("سجّلنا "+ar(v)+"٪. كمّل.");
  }
  F.blip(600,.07);
}

function openNotes(tid){
  var w = A.whereTask(tid); if (!w) return;
  var t = w.t;
  var html = '<div class="grab"></div><div class="shHead"><h3>ملاحظات · '+esc(t.text || "تاسك")+'</h3><button class="shX" data-close5>✕</button></div>'
    + '<div class="nList" id="nList"></div>'
    + '<div class="nAdd"><textarea id="nNew" placeholder="اكتب ملاحظة جديدة… (بتتحفظ لوحدها)" rows="3"></textarea></div>'
    + '<div class="nFoot"><span id="nSaved">'+((t.notesList||[]).length ? "آخر تعديل "+fmtWhen(t.notesAt) : "مفيش ملاحظات لسه")+'</span></div>';
  var el = sheet("notesSheet5", html);
  function paint(){
    el.querySelector("#nList").innerHTML = (t.notesList||[]).slice().reverse().map(function(n){
      return '<div class="nItem"><div class="nTxt">'+esc(n.text).replace(/\n/g,"<br>")+'</div>'
        + '<div class="nMeta"><span>'+esc(fmtWhen(n.ts))+'</span><button data-del="'+n.id+'">امسح</button></div></div>';
    }).join("") || '<div class="emptyNote" style="padding:12px 4px">مفيش ملاحظات. أول سطر بيفضل أحسن من الذاكرة.</div>';
    el.querySelector("#nSaved").textContent = (t.notesList||[]).length ? "آخر تعديل "+fmtWhen(t.notesAt) : "مفيش ملاحظات لسه";
  }
  var timer = null;
  el.querySelector("#nNew").addEventListener("input", function(){
    clearTimeout(timer);
    var ta = this;
    timer = setTimeout(function(){
      var v = ta.value.trim();
      if (!v) return;
      t.notesList = t.notesList || [];
      t.notesList.push({id:"n"+Math.random().toString(36).slice(2,7), ts:nowISO(), text:v});
      t.notes = (t.notes ? t.notes + "\n" : "") + v;
      t.notesAt = nowISO();
      ta.value = ""; A.save(); paint(); A.renderAll();
      F.blip(700,.05);
    }, 900);
  });
  el.addEventListener("click", function(e){
    var d = e.target.closest("[data-del]");
    if (d){
      t.notesList = (t.notesList||[]).filter(function(n){ return n.id !== d.dataset.del; });
      t.notes = (t.notesList||[]).map(function(n){ return n.text; }).join("\n");
      t.notesAt = nowISO(); A.save(); paint(); A.renderAll(); return;
    }
  });
  paint();
}

function openEst(tid){
  var w = A.whereTask(tid); if (!w) return;
  var t = w.t;
  var html = '<div class="grab"></div><div class="shHead"><h3>وقت متوقع للتاسك</h3><button class="shX" data-close5>✕</button></div>'
    + '<div class="pRow">'+[15,30,45,60,90,120].map(function(v){ return '<button class="pBtn'+(t.est===v?" on":"")+'" data-est="'+v+'">'+ar(v)+' د</button>'; }).join("")+'</div>'
    + '<div class="nFoot">بيظهر على الكارت كـ⏱ ويساعدك تختار تاسك على قد وقتك.</div>';
  var el = sheet("estSheet", html);
  el.addEventListener("click", function(e){
    var b = e.target.closest("[data-est]");
    if (b){ t.est = +b.dataset.est; A.save(); A.renderAll(); el.remove(); F.toast("الوقت المتوقع: "+ar(t.est)+" دقيقة"); }
  });
}

/* ---------- إضافة عناصر للقائمة الأصلية ---------- */
function extendMenu(){
  var list = $("menuList"); if (!list || list.querySelector("[data-m5]")) return;
  var tid = window.__menuTid;
  if (!tid) return;
  var w = A.whereTask(tid); if (!w) return;
  var t = w.t;
  var items = [
    {k:"prog", ico:"📊", t:"التقدّم", s:ar(prog(t))+"٪ — حدّد نسبة الإنجاز"},
    {k:"notes", ico:"📝", t:"ملاحظات", s:((t.notesList||[]).length ? ar((t.notesList||[]).length)+" ملاحظة" : "مفيش")},
    {k:"est", ico:"⏱️", t:"وقت متوقع", s:(t.est ? ar(t.est)+" دقيقة" : "حدّده")}
  ];
  var wrap = document.createElement("div");
  wrap.style.cssText = "display:grid;gap:6px;margin-top:6px";
  wrap.innerHTML = items.map(function(it){
    return '<button class="mi" data-m5="'+it.k+'"><span class="mico">'+it.ico+'</span><span class="mtext">'+esc(it.t)+'<small>'+esc(it.s)+'</small></span></button>';
  }).join("");
  list.appendChild(wrap);
}

document.addEventListener("click", function(e){
  var pb = e.target.closest("[data-v5='prog']");
  if (pb){
    e.preventDefault(); e.stopPropagation();
    var w0 = A.whereTask(pb.dataset.tid); if (!w0) return;
    var cur = prog(w0.t);
    var nextV = cur >= 100 ? 0 : cur + 25;
    setProg(w0.t, nextV, true);
    F.toast(nextV === 0 ? "رجّعتها لصفر" : "التقدّم: " + ar(nextV) + "٪");
    return;
  }
  var nb = e.target.closest("[data-v5='note']");
  if (nb){ e.preventDefault(); e.stopPropagation(); openNotes(nb.dataset.tid); return; }
  var menuBtn = e.target.closest("[data-act='menu']");
  if (menuBtn){
    var li = menuBtn.closest(".task");
    if (li) window.__menuTid = li.dataset.tid;
    setTimeout(extendMenu, 0);
    return;
  }
  var b = e.target.closest("[data-m5]");
  if (b){
    var tid = window.__menuTid;
    var sh = b.closest(".sheet"); if (sh) sh.hidden = true;
    document.body.style.overflow = "";
    setTimeout(function(){
      if (b.dataset.m5 === "prog") openProgress(tid);
      else if (b.dataset.m5 === "notes") openNotes(tid);
      else openEst(tid);
    }, 60);
  }
});

/* ---------- بحث في الملاحظات ---------- */
function openNotesSearch(){
  var html = '<div class="grab"></div><div class="shHead"><h3>بحث في الملاحظات</h3><button class="shX" data-close5>✕</button></div>'
    + '<div class="field"><input type="text" id="nq" placeholder="دوّر بكلمة…"></div><div id="nres" class="nList"></div>';
  var el = sheet("nSearchSheet", html);
  function paint(q){
    var out = [];
    S.groups.forEach(function(g){ g.tasks.forEach(function(t){
      (t.notesList||[]).forEach(function(n){
        if (!q || n.text.indexOf(q) >= 0 || (t.text||"").indexOf(q) >= 0){
          out.push({t:t, n:n, g:g});
        }
      });
    }); });
    el.querySelector("#nres").innerHTML = out.slice(0,40).map(function(o){
      return '<div class="nItem" data-open="'+o.t.id+'"><div class="nTxt">'+esc(o.n.text).replace(/\n/g,"<br>")+'</div>'
        + '<div class="nMeta"><span>'+esc(o.t.text||"تاسك")+' · '+esc(o.g.name||"")+'</span><span>'+esc(fmtWhen(o.n.ts))+'</span></div></div>';
    }).join("") || '<div class="emptyNote" style="padding:14px">مفيش نتايج.</div>';
  }
  el.querySelector("#nq").addEventListener("input", function(){ paint(this.value.trim()); });
  el.addEventListener("click", function(e){
    var o = e.target.closest("[data-open]");
    if (o){ el.remove(); openNotes(o.dataset.open); }
  });
  paint("");
}

/* زرار البحث في شاشة المجموعات */
function addNotesButton(){
  var tools = document.querySelector("#v-groups .tools");
  if (!tools || document.getElementById("nSearchBtn")) return;
  var b = document.createElement("button");
  b.className = "iconbtn"; b.id = "nSearchBtn"; b.setAttribute("aria-label","بحث في الملاحظات");
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 4h7l4 4v12H7z"/><path d="M10 12h5M10 16h5"/></svg>';
  b.addEventListener("click", openNotesSearch);
  tools.appendChild(b);
}

/* ---------- ربط كل حاجة بالرندر ---------- */
var _renderAll = A.renderAll;
A.renderAll = function(){
  _renderAll();
  try { renderHeroV5(); renderFcV5(); decorateTasks(); addNotesButton(); } catch(e){}
};
A.renderAll();

window.V5 = {prog:prog, setProg:setProg, notes:openNotes, progress:openProgress, search:openNotesSearch, weighted:weighted};
})();
