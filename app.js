/* POSE-MATIC 35 — retro pose camera.
 * Everything lives in this one file: styles, markup and logic.
 * index.html only loads it. Deploy both files (e.g. GitHub Pages: camera needs https). */

/* ================================================================== */
/* Styles + markup                                                    */
/* ================================================================== */
(() => {
const CSS = String.raw`
/* POSE-MATIC 35 — retro camera skin */
:root {
  --leather: #1c1a1a;
  --leather-hi: #2a2727;
  --chrome-a: #f4f4f1;
  --chrome-b: #c5c8ca;
  --chrome-c: #8e9194;
  --red: #d2342b;
  --cream: #efe6d0;
  --ink: #ddd5c2;
  --amber: #ffb41f;
  --lcd-bg: #1d1407;
  --mono: "Courier New", ui-monospace, Consolas, monospace;
  --sans: "Trebuchet MS", "Gill Sans", "Segoe UI", system-ui, sans-serif;
}

* { box-sizing: border-box; }
html, body { margin: 0; }
body {
  min-height: 100vh;
  font-family: var(--sans);
  color: var(--ink);
  background:
    repeating-linear-gradient(93deg, rgba(255,255,255,.018) 0 2px, transparent 2px 9px),
    repeating-linear-gradient(88deg, rgba(0,0,0,.08) 0 1px, transparent 1px 23px),
    radial-gradient(1200px 700px at 50% -10%, #5a412c 0%, #2c1f15 45%, #120c08 100%);
  background-attachment: fixed;
  -webkit-font-smoothing: antialiased;
}
button { font: inherit; color: inherit; }
button, .tgl, .drop, .dial, input[type=range] { touch-action: manipulation; }
body { -webkit-tap-highlight-color: transparent; -webkit-text-size-adjust: 100%; }
.stage, .fs-bar, .camera .plate { -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
.desk { padding: 18px 14px 40px; }

/* ---------- camera shell ---------- */
.camera {
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
  padding: 10px 10px 16px;
  border-radius: 34px;
  background:
    radial-gradient(rgba(255,255,255,.045) 1px, transparent 1.4px) 0 0 / 5px 5px,
    radial-gradient(rgba(0,0,0,.35) 1px, transparent 1.4px) 2px 2px / 5px 5px,
    linear-gradient(180deg, var(--leather-hi), var(--leather) 40%, #121111);
  box-shadow:
    0 40px 70px rgba(0,0,0,.65),
    0 10px 18px rgba(0,0,0,.5),
    inset 0 0 0 2px #050505,
    inset 0 0 0 4px #3b3836,
    inset 0 -8px 20px rgba(0,0,0,.6);
}
.screw {
  position: absolute; width: 12px; height: 12px; border-radius: 50%; z-index: 2;
  background: radial-gradient(circle at 35% 30%, #fff, #a7aaad 45%, #55585b);
  box-shadow: 0 1px 2px rgba(0,0,0,.8);
}
.screw::after { content: ""; position: absolute; left: 2px; right: 2px; top: 5px; height: 2px; background: #4b4d50; transform: rotate(35deg); }
.screw.tl { top: 22px; left: 22px; } .screw.tr { top: 22px; right: 22px; }
.screw.bl { bottom: 18px; left: 18px; } .screw.br { bottom: 18px; right: 18px; }

/* ---------- chrome top plate ---------- */
.plate {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  padding: 14px 46px 16px;
  border-radius: 28px 28px 14px 14px;
  background:
    repeating-linear-gradient(90deg, rgba(255,255,255,.12) 0 1px, rgba(0,0,0,.04) 1px 3px),
    linear-gradient(180deg, var(--chrome-a) 0%, #dfe1e2 30%, var(--chrome-b) 52%, #e8e9ea 78%, #a9acaf 100%);
  box-shadow: inset 0 2px 0 #fff, inset 0 -3px 6px rgba(0,0,0,.3), 0 5px 10px rgba(0,0,0,.55);
  color: #2a2a2c;
}

/* film dial */
.dial-wrap { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; }
.dial-label, .shutter-label {
  font: 700 10px/1 var(--sans); letter-spacing: .3em; color: #3a3b3d;
  text-shadow: 0 1px 0 rgba(255,255,255,.8);
  padding-left: 46px;
}
.dial-row { display: flex; align-items: center; gap: 8px; }
.dial-scale {
  position: relative; width: 104px; height: 104px; border-radius: 50%;
  display: grid; place-items: center;
  background: repeating-conic-gradient(from -1deg, #2b2c2e 0 2deg, transparent 2deg 36deg);
  -webkit-mask: radial-gradient(circle, #000 0 44px, transparent 44px 46px, #000 46px 51px, transparent 51.5px);
          mask: radial-gradient(circle, #000 0 44px, transparent 44px 46px, #000 46px 51px, transparent 51.5px);
}
.dial-mark {
  position: absolute; top: -1px; left: 50%; width: 0; height: 0; transform: translateX(-50%);
  border-left: 6px solid transparent; border-right: 6px solid transparent; border-top: 8px solid var(--red);
  z-index: 2;
}
.dial {
  width: 84px; height: 84px; border-radius: 50%;
  display: grid; place-items: center;
  background: repeating-conic-gradient(#232325 0 4deg, #77797d 4deg 6deg, #232325 6deg 10deg);
  box-shadow: 0 4px 8px rgba(0,0,0,.6), inset 0 0 0 3px #111, inset 0 0 10px rgba(0,0,0,.8);
  transition: transform .32s cubic-bezier(.3,1.5,.5,1);
  cursor: grab; touch-action: none; user-select: none;
}
.dial:active { cursor: grabbing; }
.dial:focus-visible { outline: 3px solid var(--amber); outline-offset: 3px; }
.dial-cap {
  width: 58px; height: 58px; border-radius: 50%; position: relative;
  background: radial-gradient(circle at 40% 30%, #fff, #cfd1d3 40%, #8c8f92 100%);
  box-shadow: inset 0 -2px 4px rgba(0,0,0,.35), 0 1px 2px rgba(0,0,0,.6);
}
.dial-cap i { position: absolute; left: 50%; top: 5px; width: 4px; height: 18px; margin-left: -2px; border-radius: 2px; background: var(--red); }
.step {
  width: 28px; height: 28px; border-radius: 50%; border: 0; cursor: pointer; font-size: 10px; color: #333;
  background: radial-gradient(circle at 40% 30%, #fff, #c9cbcd 60%, #8d9093);
  box-shadow: 0 2px 3px rgba(0,0,0,.5), inset 0 -1px 2px rgba(0,0,0,.3);
}
.step:active { transform: translateY(1px); box-shadow: 0 1px 1px rgba(0,0,0,.5); }

/* brand + LCD */
.brand-block { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.brand {
  font: italic 900 30px/1 Georgia, "Times New Roman", serif; letter-spacing: .06em; color: #1f1f21;
  text-shadow: 0 1px 0 rgba(255,255,255,.9), 0 -1px 0 rgba(0,0,0,.25);
}
.brand b { color: var(--red); font-style: normal; }
.brand em { font: 800 16px/1 var(--sans); letter-spacing: .1em; vertical-align: super; color: var(--red); }
.brand-sub { font: 700 9px/1 var(--sans); letter-spacing: .32em; color: #55575a; text-shadow: 0 1px 0 rgba(255,255,255,.8); }
.lcd {
  width: 300px; padding: 7px 12px 6px; border-radius: 6px;
  background:
    repeating-linear-gradient(0deg, rgba(0,0,0,.25) 0 1px, transparent 1px 3px),
    radial-gradient(120% 140% at 30% 0%, #3a2a0e, var(--lcd-bg));
  box-shadow: inset 0 2px 6px #000, 0 0 0 3px #555, 0 0 0 4px #ddd;
  color: var(--amber);
  font: 700 15px/1.25 var(--mono);
  text-shadow: 0 0 6px rgba(255,170,30,.75);
  letter-spacing: .06em;
}
.lcd-row { display: flex; justify-content: space-between; gap: 10px; white-space: nowrap; }
.lcd-row.small { font-size: 11px; opacity: .85; }
.lcd.blink { animation: lcdblink .5s steps(2) 2; }
@keyframes lcdblink { 50% { opacity: .2; } }

/* shutter */
.shutter-wrap { justify-self: end; display: flex; flex-direction: column; align-items: center; gap: 6px; }
.shutter-row { display: flex; align-items: center; gap: 16px; }
.flash-lamp {
  width: 74px; height: 46px; padding: 5px; border-radius: 8px;
  background: linear-gradient(#9a9da0, #5d6063);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.55), 0 2px 4px rgba(0,0,0,.5);
}
.flash-lamp i {
  display: block; width: 100%; height: 100%; border-radius: 4px;
  background: repeating-linear-gradient(90deg, rgba(255,255,255,.4) 0 2px, transparent 2px 6px), linear-gradient(#efeadc, #c9c0aa);
  box-shadow: inset 0 0 6px rgba(0,0,0,.35);
  transition: background .25s, box-shadow .25s;
}
.flash-lamp.ready i {
  background: repeating-linear-gradient(90deg, rgba(255,255,255,.5) 0 2px, transparent 2px 6px), linear-gradient(#fff8df, #ffd978);
  animation: charged 1.6s ease-in-out infinite;
}
@keyframes charged { 50% { box-shadow: inset 0 0 4px rgba(0,0,0,.2), 0 0 12px rgba(255,196,60,.8); } }
.flash-lamp.fire i { animation: none; background: #fff; box-shadow: 0 0 28px 12px rgba(255,255,255,.95), 0 0 70px 34px rgba(255,236,190,.6); transition: none; }
.screen-flash { position: fixed; inset: 0; z-index: 80; background: #fffdf5; opacity: 0; pointer-events: none; transition: opacity .3s; }
.screen-flash.on { opacity: 1; transition: opacity .05s; }
.shutter-label { padding-left: 0; }
.shutter {
  width: 84px; height: 84px; border-radius: 50%; cursor: pointer; position: relative;
  border: 0;
  background: radial-gradient(circle at 50% 50%, #e6e7e8 0 60%, #8f9295 61% 66%, #dadcdd 67% 100%);
  box-shadow: 0 6px 0 #6b6e71, 0 12px 16px rgba(0,0,0,.55);
  transition: transform .06s, box-shadow .06s;
}
.shutter span {
  position: absolute; inset: 14px; border-radius: 50%;
  background: radial-gradient(circle at 36% 30%, #ff8a7d, var(--red) 52%, #7a120d);
  box-shadow: inset 0 -3px 5px rgba(0,0,0,.4), 0 2px 3px rgba(0,0,0,.5);
}
.shutter:active, .shutter.down { transform: translateY(5px); box-shadow: 0 1px 0 #6b6e71, 0 4px 6px rgba(0,0,0,.5); }
.shutter.armed span { animation: armed 1s ease-in-out infinite; }
@keyframes armed { 50% { filter: brightness(1.45); } }
.shutter:focus-visible { outline: 3px solid var(--amber); outline-offset: 4px; }

/* ---------- body ---------- */
.body {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr) 250px;
  gap: 16px;
  padding: 18px 14px 4px;
}
.panel {
  padding: 12px 14px 14px;
  border-radius: 16px;
  background:
    radial-gradient(rgba(255,255,255,.04) 1px, transparent 1.4px) 0 0 / 4px 4px,
    linear-gradient(180deg, #262323, #1a1818);
  border: 2px dashed rgba(239,230,208,.14);
  box-shadow: inset 0 0 22px rgba(0,0,0,.6), 0 0 0 3px #121010;
  display: flex; flex-direction: column; gap: 8px;
  align-self: start;
}
.eng {
  display: flex; align-items: center; gap: 8px;
  margin: 6px 0 0;
  font: 700 10.5px/1 var(--sans); letter-spacing: .26em; text-transform: uppercase;
  color: #cfc6b0; text-shadow: 0 1px 0 #000;
}
.eng::after { content: ""; flex: 1; height: 1px; background: linear-gradient(90deg, rgba(239,230,208,.35), transparent); }
.panel .eng:first-child { margin-top: 0; }

.key {
  border: 1px solid #0b0b0b; border-radius: 8px; cursor: pointer;
  padding: 7px 8px;
  background: linear-gradient(#4b4a4d, #2a2a2d);
  color: #ece4cf;
  font: 700 11px/1 var(--mono); letter-spacing: .06em; text-transform: uppercase;
  box-shadow: 0 2px 0 #000, inset 0 1px 0 rgba(255,255,255,.16);
  transition: transform .05s;
  white-space: nowrap;
}
.key:hover { background: linear-gradient(#58575a, #303033); }
.key:active { transform: translateY(1px); box-shadow: 0 1px 0 #000; }
.key[aria-pressed="true"] {
  background: linear-gradient(#ffc95a, #d98d17); color: #2b1800; border-color: #5a3500;
  box-shadow: 0 1px 0 #000, 0 0 10px rgba(255,180,31,.35), inset 0 1px 0 rgba(255,255,255,.45);
}
.key:focus-visible, .link:focus-visible, .drop:focus-visible { outline: 2px solid var(--amber); outline-offset: 2px; }
.key.wide { width: 100%; }
.key.dim:not([aria-pressed="true"]) { opacity: .5; }

.ratio-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; }
.o-ico { display: inline-block; flex: none; border: 1.5px solid currentColor; border-radius: 2px; vertical-align: -2px; transition: width .25s, height .25s; }
.o-ico.land { width: 15px; height: 10px; } .o-ico.port { width: 10px; height: 15px; } .o-ico.sq { width: 12px; height: 12px; }
#orientSeg .key { display: flex; align-items: center; justify-content: center; gap: 6px; }
.stage.spin { animation: stageSpin .42s cubic-bezier(.3,1.25,.5,1); }
@keyframes stageSpin { from { transform: rotate(-90deg) scale(.72); opacity: .35; } }
.ratio-grid .key { display: flex; flex-direction: column; align-items: center; gap: 5px; padding: 7px 2px 6px; font-size: 10px; }
.ratio-grid .key i { display: block; border: 1.5px solid currentColor; border-radius: 2px; opacity: .85; }

.seg { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 5px; }
.seg .key { padding: 8px 2px; }

.tgl { display: flex; align-items: center; gap: 10px; font-size: 12.5px; cursor: pointer; padding: 3px 0; position: relative; user-select: none; }
.tgl input { position: absolute; opacity: 0; pointer-events: none; }
.tgl i {
  flex: none; width: 34px; height: 18px; border-radius: 10px; position: relative;
  background: #0b0b0b; box-shadow: inset 0 1px 3px #000, 0 1px 0 rgba(255,255,255,.1);
}
.tgl i::after {
  content: ""; position: absolute; left: 2px; top: 2px; width: 14px; height: 14px; border-radius: 50%;
  background: linear-gradient(#e2e2e2, #8b8b8b); transition: left .15s, background .15s;
}
.tgl input:checked + i { background: #3a2905; }
.tgl input:checked + i::after { left: 18px; background: linear-gradient(#ffd774, #e3960f); box-shadow: 0 0 8px var(--amber); }
.tgl input:focus-visible + i { outline: 2px solid var(--amber); outline-offset: 2px; }

/* sliders */
.rng { display: grid; grid-template-columns: 74px 1fr; align-items: center; gap: 8px; font-size: 12px; }
.rng[hidden] { display: none; }
input[type=range] { -webkit-appearance: none; appearance: none; width: 100%; height: 6px; border-radius: 6px; background: #0a0a0a; box-shadow: inset 0 1px 3px #000, 0 1px 0 rgba(255,255,255,.1); }
input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; border-radius: 50%; background: radial-gradient(circle at 40% 30%, #fff, #c6c8ca 55%, #85888b); box-shadow: 0 2px 3px rgba(0,0,0,.7); cursor: pointer; }
input[type=range]::-moz-range-thumb { width: 18px; height: 18px; border: 0; border-radius: 50%; background: radial-gradient(circle at 40% 30%, #fff, #c6c8ca 55%, #85888b); box-shadow: 0 2px 3px rgba(0,0,0,.7); cursor: pointer; }
input[type=range]:focus-visible { outline: 2px solid var(--amber); outline-offset: 4px; }

/* ---------- viewfinder ---------- */
.finder { min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.bezel {
  padding: 12px; border-radius: 24px;
  background: linear-gradient(145deg, #fafafa, #b9bcbf 35%, #e5e6e7 55%, #8a8d90);
  box-shadow: 0 6px 14px rgba(0,0,0,.6), inset 0 1px 0 #fff, inset 0 -2px 4px rgba(0,0,0,.35);
}
.finder-inner {
  position: relative;
  height: clamp(320px, calc(100vh - 290px), 680px);
  display: flex; align-items: center; justify-content: center;
  border-radius: 14px;
  background: radial-gradient(circle at 50% 40%, #151515, #030303);
  box-shadow: inset 0 0 0 2px #000, inset 0 0 30px #000;
  overflow: hidden;
  padding: 10px;
}
.stage {
  position: relative; overflow: hidden; background: #000;
  width: 400px; height: 300px;
  border-radius: 4px;
  box-shadow: 0 0 0 1px rgba(255,255,255,.08);
  touch-action: none;
}
.stage.can-drag { cursor: grab; }
.stage.dragging { cursor: grabbing; }
#view { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
#ghost { position: absolute; display: none; pointer-events: none; transform-origin: 50% 50%; }
#ghost.lines { filter: drop-shadow(0 0 1.5px rgba(0,0,0,.9)); }
.gbox { position: absolute; display: none; pointer-events: none; transform-origin: 50% 50%;
  outline: 1.5px dashed rgba(255,200,80,.9); box-shadow: 0 0 0 1px rgba(0,0,0,.3); }
.gbox.on { display: block; }
.gh { position: absolute; pointer-events: auto; touch-action: none; width: 20px; height: 20px; border-radius: 50%;
  background: radial-gradient(circle at 40% 35%, #fff, #ffd36b 50%, #d98d17); box-shadow: 0 1px 4px rgba(0,0,0,.75), 0 0 0 2px rgba(0,0,0,.35); }
.gh::before { content: ""; position: absolute; inset: -12px; border-radius: 50%; }
.gh.tl { left: -10px; top: -10px; cursor: nwse-resize; } .gh.tr { right: -10px; top: -10px; cursor: nesw-resize; }
.gh.bl { left: -10px; bottom: -10px; cursor: nesw-resize; } .gh.br { right: -10px; bottom: -10px; cursor: nwse-resize; }
.gh.rot { left: 50%; top: 12px; width: 28px; height: 28px; margin-left: -14px; cursor: grab;
  display: grid; place-items: center; font: 700 17px/1 Arial, sans-serif; color: #2b1800; }
.gh.rot::after { content: "\27F3"; }
.gh.rot:active { cursor: grabbing; }
@media (pointer: coarse) { .gh { width: 26px; height: 26px; } .gh.tl, .gh.bl { left: -13px; } .gh.tr, .gh.br { right: -13px; }
  .gh.tl, .gh.tr { top: -13px; } .gh.bl, .gh.br { bottom: -13px; } .gh.rot { width: 34px; height: 34px; margin-left: -17px; } }
.stage::after {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(135deg, rgba(255,255,255,.07), transparent 32%);
}
.thirds {
  position: absolute; inset: 0; pointer-events: none; display: none;
  background:
    linear-gradient(90deg, transparent calc(33.333% - .5px), rgba(255,255,255,.35) calc(33.333% - .5px) calc(33.333% + .5px), transparent calc(33.333% + .5px) calc(66.666% - .5px), rgba(255,255,255,.35) calc(66.666% - .5px) calc(66.666% + .5px), transparent calc(66.666% + .5px)),
    linear-gradient(0deg, transparent calc(33.333% - .5px), rgba(255,255,255,.35) calc(33.333% - .5px) calc(33.333% + .5px), transparent calc(33.333% + .5px) calc(66.666% - .5px), rgba(255,255,255,.35) calc(66.666% - .5px) calc(66.666% + .5px), transparent calc(66.666% + .5px));
}
.thirds.on { display: block; }
.brackets i { position: absolute; width: 22px; height: 22px; border: 2px solid rgba(255,255,255,.7); pointer-events: none; }
.brackets i:nth-child(1) { top: 10px; left: 10px; border-right: 0; border-bottom: 0; }
.brackets i:nth-child(2) { top: 10px; right: 10px; border-left: 0; border-bottom: 0; }
.brackets i:nth-child(3) { bottom: 10px; left: 10px; border-right: 0; border-top: 0; }
.brackets i:nth-child(4) { bottom: 10px; right: 10px; border-left: 0; border-top: 0; }
.led {
  position: absolute; top: 12px; left: 50%; transform: translateX(-50%);
  font: 700 11px/1 var(--mono); letter-spacing: .15em; color: #ff5146;
  text-shadow: 0 0 6px rgba(255,60,40,.9); pointer-events: none;
  background: rgba(0,0,0,.35); padding: 4px 8px; border-radius: 4px;
}
.led.off { color: #9a9a9a; text-shadow: none; }
.countdown {
  position: absolute; inset: 0; display: none; place-items: center; pointer-events: none;
  font: 900 min(36vh, 220px)/1 Georgia, serif; color: rgba(255,240,210,.92);
  text-shadow: 0 0 30px rgba(0,0,0,.8), 0 6px 0 rgba(0,0,0,.4);
}
.countdown.on { display: grid; animation: tick 1s ease-out; }
@keyframes tick { from { transform: scale(1.35); opacity: 0; } 25% { opacity: 1; } to { transform: scale(.9); opacity: .85; } }
.flash { position: absolute; inset: 0; background: #fff; opacity: 0; pointer-events: none; }
.flash.go { animation: flash .45s ease-out; }
@keyframes flash { 0% { opacity: .95; } 100% { opacity: 0; } }
.msg {
  position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px;
  padding: 20px; text-align: center; background: rgba(5,5,5,.82);
  font: 700 14px/1.5 var(--mono); color: var(--amber); text-shadow: 0 0 6px rgba(255,170,30,.6);
}
.msg[hidden] { display: none; }
.msg p { margin: 0; max-width: 460px; }
.msg-btns { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
.msg-btns[hidden] { display: none; }
.hint { margin: 0; text-align: center; font: 700 10px/1.4 var(--sans); letter-spacing: .14em; color: #8f887a; text-transform: uppercase; }

/* ---------- pose ghost panel ---------- */
.drop {
  position: relative; min-height: 120px; border-radius: 10px; cursor: pointer; overflow: hidden;
  border: 2px dashed rgba(255,180,31,.55);
  background: repeating-linear-gradient(45deg, rgba(255,180,31,.05) 0 8px, transparent 8px 16px), #121010;
  display: grid; place-items: center; text-align: center;
}
.drop.over { border-color: var(--amber); background-color: #2a1c05; }
.drop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; background: #0b0b0b; }
.drop-text { display: flex; flex-direction: column; gap: 6px; padding: 10px; color: var(--amber); }
.drop-text b { font: 700 13px/1 var(--mono); letter-spacing: .08em; }
.drop-text small { font-size: 11px; color: #b6ad99; }
.drop.has img + .drop-text { position: absolute; bottom: 0; left: 0; right: 0; padding: 5px; background: rgba(0,0,0,.65); }
.drop.has .drop-text small { display: none; }
.drop.has .drop-text b { font-size: 10px; }
.link { background: none; border: 0; color: #c9b893; font-size: 11.5px; text-decoration: underline; cursor: pointer; padding: 0; align-self: center; }
.gc { display: flex; flex-direction: column; gap: 8px; transition: opacity .2s; }
.panel.right:not(.has-ghost) .gc { opacity: .35; pointer-events: none; }
.btn-row { display: grid; grid-template-columns: 1fr 1fr auto; gap: 6px; }

/* ---------- print tray ---------- */
.prints { max-width: 1200px; margin: 0 auto; padding: 0 30px; }
.slot {
  height: 14px; margin: 0 auto 14px; width: min(560px, 70%);
  border-radius: 0 0 12px 12px;
  background: linear-gradient(#000, #2b2725);
  box-shadow: 0 6px 10px rgba(0,0,0,.6);
}
.prints .eng { margin-bottom: 12px; font-size: 12px; }
.tray {
  display: flex; gap: 22px; overflow-x: auto; padding: 8px 6px 18px; min-height: 170px; align-items: flex-start;
}
.tray .empty { margin: 30px auto; color: #8f887a; font: 700 13px/1.4 var(--mono); letter-spacing: .05em; text-align: center; }
.print {
  flex: none; border: 0; padding: 0; background: none; cursor: pointer; position: relative;
  transform: rotate(var(--tilt, 0deg));
  transition: transform .2s;
}
.print:hover, .print:focus-visible { transform: rotate(0deg) translateY(-4px) scale(1.04); outline: none; }
.print img { display: block; height: 150px; width: auto; max-width: 260px; box-shadow: 0 8px 16px rgba(0,0,0,.6), 0 0 0 1px rgba(0,0,0,.4); background: #111; }
.print span { position: absolute; left: 6px; top: -9px; padding: 2px 6px; font: 700 10px/1 var(--mono); color: #2b1d0a; background: rgba(240,222,170,.9); transform: rotate(-4deg); box-shadow: 0 1px 2px rgba(0,0,0,.4); }
.print.fresh { animation: eject .7s cubic-bezier(.2,.9,.3,1.2); }
.print.fresh img { animation: develop 4s ease-out; }
@keyframes eject { from { transform: translateY(-60px) rotate(0); opacity: 0; } }
@keyframes develop { 0% { filter: brightness(.12) sepia(1) contrast(.5); } 40% { filter: brightness(.6) sepia(.7) contrast(.7); } 100% { filter: none; } }

/* ---------- lightbox / toast / hidden video ---------- */
#video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; background: #000; }
dialog#lightbox { border: 0; padding: 0; background: transparent; max-width: 94vw; max-height: 94vh; }
dialog#lightbox::backdrop { background: rgba(8,5,3,.86); }
.lb { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.lb img { max-width: 92vw; max-height: 78vh; display: block; box-shadow: 0 20px 50px rgba(0,0,0,.8); }
.lb-bar { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
.toast {
  position: fixed; left: 50%; bottom: 22px; transform: translateX(-50%); z-index: 60;
  display: flex; align-items: center; gap: 12px;
  padding: 10px 14px; border-radius: 10px;
  background: var(--lcd-bg); color: var(--amber); box-shadow: 0 0 0 2px #555, 0 10px 30px rgba(0,0,0,.7);
  font: 700 13px/1.3 var(--mono); text-shadow: 0 0 6px rgba(255,170,30,.6);
}
.toast[hidden] { display: none; }
.toast .key { font-size: 10px; }

/* ---------- full screen shooting mode ---------- */
.fs-open {
  position: absolute; top: 16px; right: 16px; z-index: 3;
  width: 40px; height: 40px; border-radius: 10px; cursor: pointer;
  border: 1px solid rgba(255,255,255,.3); background: rgba(0,0,0,.5); color: #fff; font-size: 20px; line-height: 1;
}
.fs-open:hover { background: rgba(0,0,0,.75); }
/* ghost quick buttons inside the viewfinder (phones / tablets, where the ghost panel is below) */
.quick-ghost { position: absolute; top: 16px; left: 16px; z-index: 3; display: none; gap: 6px; max-width: calc(100% - 90px); flex-wrap: nowrap; }
.qg-btn {
  flex: none; height: 40px; padding: 0 11px; border-radius: 10px; cursor: pointer;
  border: 1px solid rgba(255,180,31,.65); background: rgba(0,0,0,.62); color: var(--amber);
  font: 700 11px/1 var(--mono); letter-spacing: .06em; text-shadow: 0 0 6px rgba(255,170,30,.6);
}
.qg-btn.on { background: linear-gradient(#ffc95a, #d98d17); color: #2b1800; border-color: #5a3500; text-shadow: none; }
.qg-btn[hidden] { display: none; }
#qgAdd.small, .qg-btn.small-icon { padding: 0; width: 40px; font-size: 18px; }
@media (max-width: 1020px) { .quick-ghost { display: flex; } }
body.fs .quick-ghost { display: none; }
/* format chips in the viewfinder, like a phone camera's ratio button */
.format-chips { position: absolute; left: 16px; bottom: 16px; z-index: 3; display: flex; gap: 6px; }
.fmt-rot { display: flex; align-items: center; gap: 7px; font-size: 16px; }
.cam-switch { position: absolute; right: 16px; bottom: 16px; z-index: 3; display: none; align-items: center; gap: 6px; }
.cam-switch span { font-size: 16px; display: inline-block; transition: transform .35s; }
.cam-switch.turn span { transform: rotateY(180deg); }
@media (max-width: 1020px) { .cam-switch { display: flex; } }
body.fs .cam-switch { display: none; }
body.fs .format-chips { left: calc(12px + env(safe-area-inset-left, 0px)); bottom: calc(12px + env(safe-area-inset-bottom, 0px)); }
@media (orientation: portrait) { body.fs .format-chips { bottom: calc(162px + env(safe-area-inset-bottom, 0px)); } }
.fs-bar { display: none; }
html.fs-lock, body.fs { overflow: hidden; }
body.fs .finder-inner {
  position: fixed; inset: 0; z-index: 50; height: auto; border-radius: 0; background: #000;
  padding: env(safe-area-inset-top, 0px) calc(112px + env(safe-area-inset-right, 0px)) env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px);
}
body.fs .fs-open { display: none; }
body.fs .fs-bar {
  display: flex; flex-direction: column; align-items: center; justify-content: space-between;
  position: fixed; z-index: 51; top: 0; right: 0; bottom: 0;
  width: calc(112px + env(safe-area-inset-right, 0px));
  padding: max(10px, env(safe-area-inset-top, 0px)) env(safe-area-inset-right, 0px) max(10px, env(safe-area-inset-bottom, 0px)) 0;
  background:
    radial-gradient(rgba(255,255,255,.045) 1px, transparent 1.4px) 0 0 / 5px 5px,
    linear-gradient(90deg, #121111, #262323);
  box-shadow: -4px 0 12px rgba(0,0,0,.7);
}
.fs-group { display: flex; flex-flow: row wrap; justify-content: center; align-items: center; gap: 6px; width: 100%; }
.fs-btn {
  flex: none; min-width: 44px; height: 38px; padding: 0 8px; border-radius: 10px; cursor: pointer;
  border: 1px solid #0b0b0b; background: linear-gradient(#4b4a4d, #2a2a2d); color: #ece4cf;
  font: 700 11px/1 var(--mono); letter-spacing: .04em;
  box-shadow: 0 2px 0 #000, inset 0 1px 0 rgba(255,255,255,.16);
}
.fs-btn:active { transform: translateY(1px); }
.fs-btn.on { background: linear-gradient(#ffc95a, #d98d17); color: #2b1800; }
.fs-lcd {
  order: -1; width: 96px; padding: 5px 4px; border-radius: 5px; text-align: center; white-space: nowrap; overflow: hidden;
  background: var(--lcd-bg); box-shadow: inset 0 1px 4px #000, 0 0 0 2px #555;
  color: var(--amber); font: 700 10px/1.2 var(--mono); text-shadow: 0 0 5px rgba(255,170,30,.7);
}
.fs-film { gap: 6px; }
.shutter.fs-shutter { flex: none; width: 74px; height: 74px; box-shadow: 0 4px 0 #6b6e71, 0 8px 12px rgba(0,0,0,.6); }
.shutter.fs-shutter span { inset: 12px; }
@media (orientation: landscape) and (max-height: 340px) {
  .fs-btn { height: 32px; min-width: 40px; }
  .shutter.fs-shutter { width: 60px; height: 60px; }
  .shutter.fs-shutter span { inset: 10px; }
}
@media (orientation: portrait) {
  body.fs .finder-inner {
    padding: env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px) calc(150px + env(safe-area-inset-bottom, 0px)) env(safe-area-inset-left, 0px);
  }
  body.fs .fs-bar {
    top: auto; left: 0; width: auto; height: calc(150px + env(safe-area-inset-bottom, 0px));
    flex-direction: row; flex-wrap: wrap; align-content: center; justify-content: space-around; row-gap: 8px;
    padding: 8px max(8px, env(safe-area-inset-right, 0px)) max(8px, env(safe-area-inset-bottom, 0px)) max(8px, env(safe-area-inset-left, 0px));
    background:
      radial-gradient(rgba(255,255,255,.045) 1px, transparent 1.4px) 0 0 / 5px 5px,
      linear-gradient(180deg, #262323, #121111);
  }
  body.fs .fs-group { width: auto; flex-wrap: nowrap; }
  body.fs .fs-film { order: -1; width: 100%; justify-content: center; }
  body.fs .fs-lcd { order: 0; width: 150px; }
}

/* ---------- settings sheet (phones / tablets) ---------- */
.plate-key { display: none; padding: 7px 14px; font-size: 11px; }
.sheet-backdrop { position: fixed; inset: 0; z-index: 74; background: rgba(0,0,0,.55); opacity: 0; pointer-events: none; transition: opacity .22s; }
.sheet {
  position: fixed; left: 0; right: 0; bottom: 0; z-index: 75; max-width: 640px; margin: 0 auto; max-height: 80vh;
  display: flex; flex-direction: column; border-radius: 20px 20px 0 0;
  background:
    radial-gradient(rgba(255,255,255,.04) 1px, transparent 1.4px) 0 0 / 4px 4px,
    linear-gradient(180deg, #2a2727, #1a1818);
  box-shadow: 0 -12px 30px rgba(0,0,0,.7), inset 0 1px 0 rgba(255,255,255,.08);
  padding-bottom: env(safe-area-inset-bottom, 0px);
  transform: translateY(105%); visibility: hidden;
  transition: transform .28s cubic-bezier(.2,.9,.3,1), visibility 0s .28s;
}
body.sheet-open .sheet { transform: none; visibility: visible; transition: transform .28s cubic-bezier(.2,.9,.3,1); }
body.sheet-open .sheet-backdrop { opacity: 1; pointer-events: auto; }
.sheet-grip { width: 42px; height: 4px; border-radius: 2px; background: #5a5652; margin: 8px auto 2px; flex: none; }
.sheet-head { display: flex; align-items: center; gap: 8px; padding: 6px 12px 10px; border-bottom: 1px dashed rgba(239,230,208,.14); flex: none; }
.sheet-tabs { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 6px; flex: 1; }
.sheet-tabs .key, .sheet-close { padding: 10px 8px; }
.sheet-body { overflow-y: auto; padding: 12px 14px 18px; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; }
.sheet .panel { border: 0; box-shadow: none; background: none; padding: 0; margin: 0; }
.sheet[data-tab="camera"] .panel.right, .sheet[data-tab="ghost"] .panel.left { display: none; }

/* ---------- responsive ---------- */
@media (max-width: 1020px) {
  .plate-key { display: inline-block; }
  .camera { display: flex; flex-direction: column; gap: 10px; }
  .body { display: contents; }
  .finder { order: 1; }
  .plate { order: 2; border-radius: 14px 14px 22px 22px; margin: 0 10px; }
  .plate { padding: 12px 18px 14px; gap: 12px; }
  .lcd { width: 240px; }
  .body { grid-template-columns: 1fr 1fr; }
  .finder { grid-column: 1 / -1; }
  .finder-inner { height: clamp(300px, 62vh, 620px); }
  .panel { align-self: stretch; }
}
@media (max-width: 640px) {
  .desk { padding: 8px 6px 30px; }
  .camera { border-radius: 24px; padding: 8px 6px 12px; }
  .screw { display: none; }
  /* phones: viewfinder on top, dial + LCD + shutter right under it (thumb reach), then the panels */
  .plate { grid-template-columns: auto 1fr auto; padding: 10px 12px; gap: 8px; border-radius: 14px 14px 22px 22px; margin: 0; }
  .brand { font-size: 20px; } .brand em { font-size: 11px; }
  .brand-sub, .dial-label, .shutter-label, .step { display: none; }
  .lcd { width: 100%; max-width: 220px; font-size: 12px; padding: 5px 8px; }
  .lcd-row.small { font-size: 10px; }
  .dial-scale { width: 78px; height: 78px; -webkit-mask: none; mask: none; background: none; }
  .dial { width: 64px; height: 64px; }
  .dial-cap { width: 44px; height: 44px; }
  .dial-mark { top: -4px; }
  .shutter { width: 70px; height: 70px; }
  .flash-lamp { display: none; }
  .shutter span { inset: 12px; }
  .body { grid-template-columns: 1fr; padding: 12px 4px 0; gap: 12px; }
  .finder-inner { height: clamp(260px, 60vh, 560px); padding: 6px; }
  .bezel { padding: 7px; border-radius: 16px; }
  .hint { display: none; }
  .prints { padding: 0 8px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
`;

const HTML = String.raw`
<div class="desk">

  <div class="camera" id="camera">
    <span class="screw tl"></span><span class="screw tr"></span><span class="screw bl"></span><span class="screw br"></span>

    <!-- ===== chrome top plate ===== -->
    <header class="plate">
      <div class="dial-wrap">
        <div class="dial-label">FILM</div>
        <div class="dial-row">
          <button class="step" id="filterPrev" aria-label="Previous film">&#9664;</button>
          <div class="dial-scale">
            <i class="dial-mark"></i>
            <div class="dial" id="dial" role="slider" tabindex="0" aria-label="Film filter dial. Drag, click or use arrow keys">
              <div class="dial-cap"><i></i></div>
            </div>
          </div>
          <button class="step" id="filterNext" aria-label="Next film">&#9654;</button>
        </div>
      </div>

      <div class="brand-block">
        <div class="brand">POSE<b>&bull;</b>MATIC <em>35</em></div>
        <div class="lcd" id="lcd" aria-live="polite">
          <div class="lcd-row"><span id="lcdFilter">NORMAL</span><span id="lcdRatio">4:3</span></div>
          <div class="lcd-row small"><span id="lcdTimer">TIMER OFF</span><span id="lcdFlash">&#9889;OFF</span><span>EXP <b id="lcdCount">00</b></span></div>
        </div>
        <div class="brand-sub">MATCH THE POSE &middot; SNAP THE SHOT</div>
        <button class="key plate-key" id="openSettings" aria-label="Open settings">&#9881; Settings</button>
      </div>

      <div class="shutter-wrap">
        <div class="shutter-label">FLASH &middot; SHUTTER</div>
        <div class="shutter-row">
          <div class="flash-lamp" id="flashLamp" title="Flash"><i></i></div>
          <button class="shutter" id="shutter" aria-label="Take photo"><span></span></button>
        </div>
      </div>
    </header>

    <!-- ===== leather body ===== -->
    <main class="body">

      <aside class="panel left">
        <h3 class="eng">Format</h3>
        <div class="ratio-grid" id="ratios"></div>
        <div class="seg" id="orientSeg">
          <button class="key" data-v="land"><i class="o-ico land"></i>Landscape</button>
          <button class="key" data-v="port"><i class="o-ico port"></i>Portrait</button>
        </div>

        <h3 class="eng">Self timer</h3>
        <div class="seg" id="timerSeg">
          <button class="key" data-v="0">Off</button>
          <button class="key" data-v="3">3s</button>
          <button class="key" data-v="10">10s</button>
        </div>

        <h3 class="eng">Flash</h3>
        <div class="seg" id="flashSeg">
          <button class="key" data-v="off">Off</button>
          <button class="key" data-v="on" title="Fires when you take a photo">&#9889; On</button>
          <button class="key" data-v="light" title="Keeps the phone light on (back cameras that have one)">Light</button>
        </div>

        <h3 class="eng">Lens</h3>
        <button class="key wide" id="flipCam">&#10226; Switch camera</button>
        <label class="tgl"><input type="checkbox" id="optMirror"><i></i><span>Mirror view</span></label>

        <h3 class="eng">Extras</h3>
        <label class="tgl"><input type="checkbox" id="optGrid"><i></i><span>Thirds grid</span></label>
        <label class="tgl"><input type="checkbox" id="optStamp"><i></i><span>Date stamp</span></label>
        <label class="tgl"><input type="checkbox" id="optSound"><i></i><span>Shutter sound</span></label>

        <h3 class="eng">Print frame</h3>
        <div class="seg" id="frameSeg">
          <button class="key" data-v="none">None</button>
          <button class="key" data-v="polaroid">Instant</button>
          <button class="key" data-v="film">35mm</button>
        </div>
      </aside>

      <section class="finder">
        <div class="bezel">
          <div class="finder-inner" id="finderInner">
            <div class="stage" id="stage">
              <video id="video" playsinline webkit-playsinline muted autoplay></video>
              <canvas id="view"></canvas>
              <canvas id="ghost"></canvas>
              <div class="gbox" id="gbox">
                <i class="gh c tl" data-h="tl" title="Drag to resize"></i><i class="gh c tr" data-h="tr" title="Drag to resize"></i>
                <i class="gh c bl" data-h="bl" title="Drag to resize"></i><i class="gh c br" data-h="br" title="Drag to resize"></i>
                <i class="gh rot" data-h="rot" title="Drag to rotate (double-click to straighten)"></i>
              </div>
              <div class="thirds" id="thirds"></div>
              <div class="brackets"><i></i><i></i><i></i><i></i></div>
              <div class="led" id="liveLed">&#9679; LIVE</div>
              <div class="countdown" id="countdown"></div>
              <div class="flash" id="flash"></div>
              <div class="msg" id="msg">
                <p id="msgText">Starting camera&hellip;</p>
                <div class="msg-btns" id="msgBtns" hidden>
                  <button class="key" id="retry">Retry camera</button>
                  <button class="key" id="useDemo">Use demo camera</button>
                </div>
              </div>
            </div>
            <button class="fs-open" id="fsOpen" aria-label="Full screen" title="Full screen (F)">&#x26F6;</button>
            <div class="format-chips" id="formatChips">
              <button class="qg-btn" id="fmtRatio" aria-label="Change aspect ratio">4:3</button>
              <button class="qg-btn fmt-rot" id="fmtRotate" aria-label="Rotate the frame between landscape and portrait"><i class="o-ico land" id="fmtIco"></i>&#10227;</button>
            </div>
            <button class="qg-btn cam-switch" id="qgCam" aria-label="Switch between front and back camera"><span>&#8644;</span> CAMERA</button>
            <div class="quick-ghost" id="quickGhost">
              <button class="qg-btn" id="qgAdd" aria-label="Add a pose reference photo">+ POSE</button>
              <button class="qg-btn" id="qgShow" aria-label="Show or hide the pose ghost" hidden>GHOST ON</button>
              <button class="qg-btn" id="qgMode" aria-label="Change the ghost style" hidden>GHOST</button>
              <button class="qg-btn small-icon" id="qgMore" aria-label="Pose ghost settings">&#9881;</button>
            </div>
            <div class="fs-bar" id="fsBar">
              <div class="fs-group">
                <button class="fs-btn" id="fsExit" aria-label="Exit full screen">&#10005;</button>
                <button class="fs-btn" id="fsCam" aria-label="Switch camera">&#10226;</button>
              </div>
              <div class="fs-group fs-film">
                <button class="fs-btn" id="fsPrev" aria-label="Previous film">&#9664;</button>
                <span class="fs-lcd" id="fsFilm">NORMAL</span>
                <button class="fs-btn" id="fsNext" aria-label="Next film">&#9654;</button>
              </div>
              <button class="shutter fs-shutter" id="fsShutter" aria-label="Take photo"><span></span></button>
              <div class="fs-group fs-tools">
                <button class="fs-btn" id="fsRatio" aria-label="Change aspect ratio">4:3</button>
                <button class="fs-btn" id="fsTimer" aria-label="Change self timer">T OFF</button>
                <button class="fs-btn" id="fsFlash" aria-label="Change flash">&#9889;OFF</button>
                <button class="fs-btn" id="fsGhost" aria-label="Show or hide the pose ghost">GHOST</button>
              </div>
            </div>
          </div>
        </div>
        <p class="hint">DRAG ghost to move &middot; CORNERS resize &middot; &#10227; rotates &middot; PINCH / TWIST on phones &middot; SPACE = shutter</p>
      </section>

      <aside class="panel right" id="rightPanel">
        <h3 class="eng">Pose ghost</h3>
        <div class="drop" id="drop" tabindex="0" role="button" aria-label="Add a reference photo">
          <img id="thumb" alt="" hidden>
          <div class="drop-text" id="dropText"><b>+ ADD REFERENCE</b><small>click, drop or paste a photo</small></div>
        </div>
        <button class="link" id="sampleBtn">or try a sample pose</button>

        <div class="gc">
          <div class="seg" id="ghostMode">
            <button class="key" data-v="ghost">Ghost</button>
            <button class="key" data-v="lines">Lines</button>
            <button class="key" data-v="both">Both</button>
          </div>

          <label class="rng"><span>Opacity</span><input type="range" id="opacity" min="5" max="100" value="50"></label>
          <label class="rng"><span>Size</span><input type="range" id="gsize" min="10" max="200" value="60"></label>
          <label class="rng"><span>Rotate</span><input type="range" id="grot" min="-180" max="180" value="0"></label>
          <label class="rng" id="detailRow"><span>Line detail</span><input type="range" id="detail" min="0" max="100" value="55"></label>

          <div class="btn-row">
            <button class="key" id="gFlip" title="Flip the reference left/right">&#8646; Flip</button>
            <button class="key" id="gFit" title="Re-center and fit">&#8982; Fit</button>
            <button class="key" id="gRemove" title="Remove the reference">&#10005;</button>
          </div>

          <label class="tgl"><input type="checkbox" id="optHide"><i></i><span>Hide ghost</span></label>
          <label class="tgl"><input type="checkbox" id="optLock"><i></i><span>Lock position</span></label>
          <label class="tgl"><input type="checkbox" id="optBurn"><i></i><span>Burn into photo</span></label>
        </div>
      </aside>
    </main>
  </div>

  <!-- ===== print tray ===== -->
  <section class="prints" aria-label="Photos">
    <div class="slot"></div>
    <h2 class="eng">Print tray</h2>
    <div class="tray" id="tray"></div>
  </section>
</div>

<input type="file" id="file" accept="image/*" hidden>
<div class="toast" id="toast" hidden></div>
<div class="screen-flash" id="screenFlash"></div>
<div class="sheet-backdrop" id="sheetBackdrop"></div>
<section class="sheet" id="sheet" data-tab="camera" aria-label="Settings" aria-hidden="true">
  <div class="sheet-grip"></div>
  <div class="sheet-head">
    <div class="sheet-tabs" id="sheetTabs">
      <button class="key" data-v="camera">Camera</button>
      <button class="key" data-v="ghost">Pose ghost</button>
    </div>
    <button class="key sheet-close" id="sheetClose" aria-label="Close settings">&#10005;</button>
  </div>
  <div class="sheet-body" id="sheetBody"></div>
</section>

<dialog id="lightbox">
  <div class="lb">
    <img id="lbImg" alt="Your photo">
    <div class="lb-bar">
      <button class="key" id="lbShare" hidden>&#8679; Share / Save to Photos</button>
      <button class="key" id="lbSave">&#8681; Save</button>
      <button class="key" id="lbGhost">Use as ghost</button>
      <button class="key" id="lbDel">Delete</button>
      <button class="key" id="lbClose">Close</button>
    </div>
  </div>
</dialog>
`;

const style = document.createElement('style');
style.textContent = CSS;
document.head.append(style);
document.body.insertAdjacentHTML('afterbegin', HTML);
})();

/* ================================================================== */
/* App                                                                */
/* ================================================================== */
/* POSE-MATIC 35 — a retro camera with a pose "ghost" overlay. No libraries, runs locally. */
(() => {
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mod = (n, m) => ((n % m) + m) % m;
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ------------------------------------------------------------------ */
/* Film stocks (filters). css = canvas filter, the rest are overlays.  */
/* ------------------------------------------------------------------ */
const FILTERS = [
  { name: 'Normal',      css: 'none' },
  { name: 'Sepia 1940',  css: 'sepia(.9) contrast(1.06) brightness(.96)', vignette: .55, grain: .32 },
  { name: 'Golden 200',  css: 'sepia(.22) saturate(1.4) contrast(1.1) hue-rotate(-8deg) brightness(1.05)',
                         tint: ['rgba(255,150,40,.22)', 'soft-light'], vignette: .35, grain: .22 },
  { name: 'Teal 400',    css: 'saturate(1.15) contrast(1.12) hue-rotate(10deg) brightness(1.02)',
                         tint: ['rgba(0,150,140,.25)', 'soft-light'], lift: 'rgba(20,60,70,.10)', vignette: .3, grain: .22 },
  { name: 'Noir',        css: 'grayscale(1) contrast(1.45) brightness(.95)', vignette: .62, grain: .4 },
  { name: 'Faded 70s',   css: 'contrast(.82) saturate(.75) sepia(.28) brightness(1.08)',
                         lift: 'rgba(255,220,180,.16)', vignette: .25, grain: .26 },
  { name: 'Lomo',        css: 'saturate(1.75) contrast(1.32) brightness(1.03)',
                         tint: ['rgba(40,0,90,.18)', 'soft-light'], vignette: .9, grain: .2 },
  { name: 'Cross Proc',  css: 'contrast(1.22) saturate(1.5) hue-rotate(-16deg)',
                         grad: ['rgba(255,20,150,.28)', 'rgba(0,230,200,.28)', 'soft-light'], vignette: .35, grain: .2 },
  { name: 'Instant',     css: 'contrast(.93) saturate(1.12) sepia(.18) brightness(1.1)',
                         lift: 'rgba(255,240,220,.08)', leak: [1.05, .15, 'rgba(255,120,40,.55)'], vignette: .4, grain: .2 },
  { name: 'Disposable',  css: 'saturate(1.3) contrast(1.18) brightness(1.08)',
                         hot: .16, leak: [-.05, -.05, 'rgba(255,60,30,.45)'], vignette: .55, grain: .32 },
];
const STEP = 360 / FILTERS.length;
const BASES = ['1:1', '4:3', '3:2', '16:9', '5:4'];             // formats; each one can be landscape or portrait
const baseOf = r => { const [a, b] = r.split(':').map(Number); return a >= b ? `${a}:${b}` : `${b}:${a}`; };
const withOrient = (base, portrait) => { const [a, b] = base.split(':'); return portrait && a !== b ? `${b}:${a}` : base; };
const isPhone = matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const ratioValue = r => { const [a, b] = r.split(':').map(Number); return a / b; };

/* ------------------------------------------------------------------ */
/* Settings (kept in localStorage)                                     */
/* ------------------------------------------------------------------ */
const DEFAULTS = { ratio: '4:3', portrait: false, filter: 0, timer: 0, mirror: true, grid: false, stamp: false, frame: 'none', sound: true, burn: false, flash: 'off' };
const S = { ...DEFAULTS };
try { Object.assign(S, JSON.parse(localStorage.getItem('posematic35') || '{}')); } catch { /* ignore */ }
{
  const r = /^\d+:\d+$/.test(String(S.ratio)) ? String(S.ratio) : DEFAULTS.ratio;
  let base = baseOf(r); if (!BASES.includes(base)) base = DEFAULTS.ratio;
  if (typeof S.portrait !== 'boolean') { const [a, b] = r.split(':').map(Number); S.portrait = a < b; }
  S.ratio = withOrient(base, S.portrait);
}
S.filter = mod(Number(S.filter) || 0, FILTERS.length);
if (!['off', 'on', 'light'].includes(S.flash)) S.flash = 'off';
const persist = () => { try { localStorage.setItem('posematic35', JSON.stringify(S)); } catch { /* ignore */ } };

/* ------------------------------------------------------------------ */
/* Elements                                                            */
/* ------------------------------------------------------------------ */
const stage = $('#stage'), view = $('#view');
const vctx = view.getContext('2d', { willReadFrequently: /[?&]nofilter\b/.test(location.search) || /iPhone|iPad|iPod|Macintosh.*Safari(?!.*Chrome)/.test(navigator.userAgent) });
const gview = $('#ghost'), gbox = $('#gbox'), finderInner = $('#finderInner'), video = $('#video');
const rightPanel = $('#rightPanel'), drop = $('#drop'), thumb = $('#thumb'), fileInput = $('#file');
const msg = $('#msg'), msgText = $('#msgText'), msgBtns = $('#msgBtns');
const tray = $('#tray'), toastEl = $('#toast'), lightbox = $('#lightbox');

/* ------------------------------------------------------------------ */
/* Film grain tile                                                     */
/* ------------------------------------------------------------------ */
const noise = document.createElement('canvas');
noise.width = noise.height = 256;
{
  const n = noise.getContext('2d'), id = n.createImageData(256, 256);
  for (let i = 0; i < id.data.length; i += 4) {
    const v = (Math.random() * 255) | 0;
    id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255;
  }
  n.putImageData(id, 0, 0);
}
const patterns = new WeakMap();
const grainPattern = x => { if (!patterns.has(x)) patterns.set(x, x.createPattern(noise, 'repeat')); return patterns.get(x); };

/* ------------------------------------------------------------------ */
/* Rendering pipeline (shared by live view and the saved photo)        */
/* ------------------------------------------------------------------ */
function coverCrop(sw, sh, ratio) {
  let cw = sw, ch = sw / ratio;
  if (ch > sh) { ch = sh; cw = sh * ratio; }
  return { sx: (sw - cw) / 2, sy: (sh - ch) / 2, sw: cw, sh: ch };
}

function drawBase(x, src, crop, W, H, f) {
  x.save();
  if (S.mirror) { x.translate(W, 0); x.scale(-1, 1); }
  if (CANVAS_FILTER_OK) x.filter = f.css || 'none';
  x.drawImage(src.el, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, W, H);
  x.restore();
  if (!CANVAS_FILTER_OK && f.css && f.css !== 'none') applyMatrix(x, W, H, filterMatrix(f));
}

/* Safari on iPhone/iPad ignores ctx.filter, so there we apply the same CSS filters as a colour matrix. */
const CANVAS_FILTER_OK = !/[?&]nofilter\b/.test(location.search) && (() => {
  try {
    const c = document.createElement('canvas'); c.width = c.height = 1;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.filter = 'grayscale(1)'; x.fillStyle = '#f00'; x.fillRect(0, 0, 1, 1);
    const d = x.getImageData(0, 0, 1, 1).data;
    return Math.abs(d[0] - d[1]) < 12;
  } catch { return false; }
})();

function filterMatrix(f) {
  if (f.matrix) return f.matrix;
  let M = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];                      // 3x4 affine, 0..255 space
  const then = F => {                                                   // apply F after M
    const R = new Array(12);
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 4; j++) {
        R[i * 4 + j] = F[i * 4] * M[j] + F[i * 4 + 1] * M[4 + j] + F[i * 4 + 2] * M[8 + j] + (j === 3 ? F[i * 4 + 3] : 0);
      }
    }
    M = R;
  };
  for (const [, fn, raw, unit] of f.css.matchAll(/([a-z-]+)\(\s*(-?[\d.]+)(deg|%)?\s*\)/g)) {
    let v = parseFloat(raw); if (unit === '%') v /= 100;
    const a = Math.min(1, Math.max(0, v)), k = 1 - a;
    if (fn === 'grayscale') then([.2126 + .7874 * k, .7152 - .7152 * k, .0722 - .0722 * k, 0, .2126 - .2126 * k, .7152 + .2848 * k, .0722 - .0722 * k, 0, .2126 - .2126 * k, .7152 - .7152 * k, .0722 + .9278 * k, 0]);
    else if (fn === 'sepia') then([.393 + .607 * k, .769 - .769 * k, .189 - .189 * k, 0, .349 - .349 * k, .686 + .314 * k, .168 - .168 * k, 0, .272 - .272 * k, .534 - .534 * k, .131 + .869 * k, 0]);
    else if (fn === 'saturate') then([.213 + .787 * v, .715 - .715 * v, .072 - .072 * v, 0, .213 - .213 * v, .715 + .285 * v, .072 - .072 * v, 0, .213 - .213 * v, .715 - .715 * v, .072 + .928 * v, 0]);
    else if (fn === 'brightness') then([v, 0, 0, 0, 0, v, 0, 0, 0, 0, v, 0]);
    else if (fn === 'contrast') { const o = (.5 - .5 * v) * 255; then([v, 0, 0, o, 0, v, 0, o, 0, 0, v, o]); }
    else if (fn === 'hue-rotate') {
      const r = v * Math.PI / 180, c = Math.cos(r), n = Math.sin(r);
      then([.213 + c * .787 - n * .213, .715 - c * .715 - n * .715, .072 - c * .072 + n * .928, 0,
            .213 - c * .213 + n * .143, .715 + c * .285 + n * .140, .072 - c * .072 - n * .283, 0,
            .213 - c * .213 - n * .787, .715 - c * .715 + n * .715, .072 + c * .928 + n * .072, 0]);
    }
  }
  return (f.matrix = M);
}

function applyMatrix(x, W, H, m) {
  const img = x.getImageData(0, 0, W, H), d = img.data;
  const [a, b, c, o1, e, g, h, o2, i2, j, k, o3] = m;
  for (let p = 0; p < d.length; p += 4) {
    const r = d[p], gr = d[p + 1], bl = d[p + 2];
    d[p] = a * r + b * gr + c * bl + o1;
    d[p + 1] = e * r + g * gr + h * bl + o2;
    d[p + 2] = i2 * r + j * gr + k * bl + o3;
  }
  x.putImageData(img, 0, 0);
}

function paintFx(x, W, H, f) {
  x.save();
  if (f.lift) { x.globalCompositeOperation = 'screen'; x.fillStyle = f.lift; x.fillRect(0, 0, W, H); }
  if (f.tint) { x.globalCompositeOperation = f.tint[1]; x.fillStyle = f.tint[0]; x.fillRect(0, 0, W, H); }
  if (f.grad) {
    const g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, f.grad[0]); g.addColorStop(1, f.grad[1]);
    x.globalCompositeOperation = f.grad[2]; x.fillStyle = g; x.fillRect(0, 0, W, H);
  }
  if (f.hot) {
    const g = x.createRadialGradient(W / 2, H * .45, 0, W / 2, H * .45, Math.max(W, H) * .55);
    g.addColorStop(0, `rgba(255,255,255,${f.hot})`); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.globalCompositeOperation = 'screen'; x.fillStyle = g; x.fillRect(0, 0, W, H);
  }
  if (f.leak) {
    const [lx, ly, col] = f.leak, r = Math.max(W, H) * .8;
    const g = x.createRadialGradient(lx * W, ly * H, 0, lx * W, ly * H, r);
    g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,80,0,0)');
    x.globalCompositeOperation = 'screen'; x.fillStyle = g; x.fillRect(0, 0, W, H);
  }
  if (f.vignette) {
    const g = x.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .38, W / 2, H / 2, Math.hypot(W, H) / 2);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${f.vignette})`);
    x.globalCompositeOperation = 'source-over'; x.fillStyle = g; x.fillRect(0, 0, W, H);
  }
  if (f.grain) {
    const s = Math.max(1, Math.max(W, H) / 1000);
    const ox = Math.random() * 256, oy = Math.random() * 256;
    x.globalCompositeOperation = 'overlay';
    x.globalAlpha = Math.min(1, f.grain);
    x.translate(-ox * s, -oy * s); x.scale(s, s);
    x.fillStyle = grainPattern(x);
    x.fillRect(ox, oy, W / s + 1, H / s + 1);
  }
  x.restore();
}

function drawStamp(x, W, H) {
  const d = new Date();
  const txt = `'${String(d.getFullYear()).slice(2)}  ${d.getMonth() + 1}  ${d.getDate()}`;
  const fs = Math.max(10, Math.round(Math.min(W, H) * .05));
  x.save();
  x.font = `700 ${fs}px "Courier New", monospace`;
  x.textAlign = 'right'; x.textBaseline = 'bottom';
  x.shadowColor = 'rgba(255,110,0,.95)'; x.shadowBlur = fs * .45;
  x.fillStyle = '#ffa035';
  x.fillText(txt, W - fs * .9, H - fs * .7);
  x.restore();
}

function renderScene(x, src, W, H) {
  const f = FILTERS[S.filter];
  const crop = coverCrop(src.w, src.h, ratioValue(S.ratio));
  drawBase(x, src, crop, W, H, f);
  paintFx(x, W, H, f);
  if (S.stamp) drawStamp(x, W, H);
}

/* ------------------------------------------------------------------ */
/* Sources: real camera or the built-in demo scene                      */
/* ------------------------------------------------------------------ */
const demo = { on: false, c: document.createElement('canvas') };
demo.c.width = 1280; demo.c.height = 720;
demo.x = demo.c.getContext('2d');

function drawDemo(t) {
  const x = demo.x, W = 1280, H = 720;
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#6fa6c6'); g.addColorStop(.6, '#d4e6ea'); g.addColorStop(.6, '#8b6a48'); g.addColorStop(1, '#4e3822');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = '#ffe7a3'; x.beginPath(); x.arc(1060, 130, 58, 0, 7); x.fill();
  x.fillStyle = '#5b7f4a'; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(80 + i * 230, 432, 70, Math.PI, 0); x.fill(); }
  const sway = Math.sin(t / 600) * 26, cx = 640 + Math.sin(t / 1700) * 60;
  x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = '#2f3e5b'; x.lineWidth = 46;
  const line = (a, b, c, d) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); };
  line(cx, 300, cx, 490);
  line(cx, 490, cx - 70, 670); line(cx, 490, cx + 70, 670);
  x.strokeStyle = '#a7443a'; x.lineWidth = 34;
  line(cx, 330, cx - 120, 250 + sway); line(cx - 120, 250 + sway, cx - 150, 150 + sway);
  line(cx, 330, cx + 130, 380 - sway); line(cx + 130, 380 - sway, cx + 190, 300 - sway);
  x.fillStyle = '#e2b088'; x.beginPath(); x.arc(cx, 236, 52, 0, 7); x.fill();
  x.fillStyle = 'rgba(0,0,0,.45)'; x.font = '700 22px "Courier New", monospace';
  x.fillText('DEMO CAMERA - no webcam in use', 24, H - 24);
}

function getSource() {
  if (demo.on) return { el: demo.c, w: demo.c.width, h: demo.c.height };
  if (video.readyState >= 2 && video.videoWidth) return { el: video, w: video.videoWidth, h: video.videoHeight };
  return null;
}

let stream = null, devices = [], devIdx = -1, wantBack = false, camFacing = '';

let camTrack = null, isBackCam = false, torchCap = false, torchOn = false, torchFailed = false;

function stopStream() {
  if (stream) stream.getTracks().forEach(t => t.stop());
  stream = null; video.srcObject = null;
  camTrack = null; isBackCam = false; torchCap = false; torchOn = false; torchFailed = false;
}

/* Phone flash (torch). Android Chrome reports it; iPhones can accept it without reporting it,
   so on a back camera we always try it. */
const torchUsable = () => !!camTrack && (torchCap || isBackCam) && !torchFailed;
function readTorchCap() {
  try { torchCap = !!(camTrack && camTrack.getCapabilities && camTrack.getCapabilities().torch); } catch { torchCap = false; }
}
async function setTorch(on) {
  if (!torchUsable()) return false;
  for (let i = 0; i < 2; i++) {
    try { await camTrack.applyConstraints({ advanced: [{ torch: on }] }); torchOn = on; return true; }
    catch { if (i === 0) await sleep(300); }
  }
  if (on) { torchFailed = true; syncFlashUI(); }
  return false;
}

function showMsg(text, buttons = false) {
  msg.hidden = false; msgText.textContent = text; msgBtns.hidden = !buttons;
}
const hideMsg = () => { msg.hidden = true; };

async function startCamera(deviceId) {
  demo.on = false;
  showMsg('Starting camera…');
  stopStream();
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showMsg(window.isSecureContext
      ? 'This browser cannot use a camera. Try Chrome or Edge.'
      : 'The camera only works on a secure page. Open the app from an https:// address (like GitHub Pages) or from http://localhost.', true);
    return;
  }
  const size = { width: { ideal: 1920 }, height: { ideal: 1080 } };
  const tries = deviceId
    ? [{ deviceId: { exact: deviceId }, ...size }]
    : [{ facingMode: wantBack ? 'environment' : 'user', ...size }, true];
  let err = null;
  for (const v of tries) {
    try { stream = await navigator.mediaDevices.getUserMedia({ video: v, audio: false }); err = null; break; }
    catch (e) { err = e; if (e.name === 'NotAllowedError' || e.name === 'SecurityError') break; }
  }
  if (!stream) { cameraError(err); return; }
  video.srcObject = stream;
  try { await video.play(); } catch { /* autoplay is muted, fine */ }
  const track = stream.getVideoTracks()[0];
  const st = track.getSettings ? track.getSettings() : {};
  try { devices = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'videoinput'); } catch { devices = []; }
  devIdx = devices.findIndex(d => d.deviceId === st.deviceId);
  const isBack = st.facingMode === 'environment' || /back|rear|environment/i.test(track.label || '');
  camFacing = st.facingMode || ''; wantBack = isBack;
  S.mirror = !isBack; $('#optMirror').checked = S.mirror; persist();
  track.addEventListener('ended', () => showMsg('The camera was disconnected.', true));
  camTrack = track; isBackCam = isBack;
  readTorchCap();
  setTimeout(() => { if (camTrack === track) { readTorchCap(); syncFlashUI(); } }, 1200); // some phones report it late
  if (S.flash === 'light') {
    if (torchUsable()) setTorch(true);
    else { S.flash = 'on'; persist(); }
  }
  syncFlashUI();
  hideMsg();
  keepAwake();
}

/* keep the phone screen on while the camera is open */
let wakeLock = null;
async function keepAwake() {
  try {
    if (!wakeLock && 'wakeLock' in navigator && document.visibilityState === 'visible') {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    }
  } catch { /* not allowed, fine */ }
}
/* phones pause or end the camera when you switch apps; bring it back when you return */
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  keepAwake();
  if (demo.on) return;
  if (!camTrack || camTrack.readyState === 'ended') startCamera();
  else if (video.paused) video.play().catch(() => {});
});

function cameraError(e) {
  const n = e && e.name;
  const text =
    n === 'NotAllowedError' ? 'Camera access is blocked. Click the camera / lock icon in the address bar, allow the camera, then press Retry.' :
    n === 'NotFoundError' || n === 'OverconstrainedError' ? 'No camera was found on this device.' :
    n === 'NotReadableError' ? 'The camera is busy. Close other apps using it (Zoom, Teams, Camera) and press Retry.' :
    'Could not start the camera' + (e && e.message ? ': ' + e.message : '.');
  showMsg(text, true);
}

function useDemo() {
  stopStream(); demo.on = true; hideMsg();
  if (S.flash === 'light') { S.flash = 'on'; persist(); }
  syncFlashUI(); toast('Demo camera on. Press Retry camera any time.'); }

/* ------------------------------------------------------------------ */
/* Stage layout                                                        */
/* ------------------------------------------------------------------ */
function layoutStage() {
  const cs = getComputedStyle(finderInner);
  const availW = finderInner.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const availH = finderInner.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
  const r = ratioValue(S.ratio);
  let w = availW, h = w / r;
  if (h > availH) { h = availH; w = h * r; }
  w = Math.max(40, Math.floor(w)); h = Math.max(40, Math.floor(h));
  stage.style.width = w + 'px'; stage.style.height = h + 'px';
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let cw = w * dpr, ch = h * dpr;
  const cap = CANVAS_FILTER_OK ? 1280 : 720;
  const m = Math.max(cw, ch); if (m > cap) { cw *= cap / m; ch *= cap / m; }
  view.width = Math.round(cw); view.height = Math.round(ch);
  positionGhost();
}
new ResizeObserver(layoutStage).observe(finderInner);

/* ------------------------------------------------------------------ */
/* Live loop                                                           */
/* ------------------------------------------------------------------ */
let last = 0;
const liveLed = $('#liveLed');
function loop(t) {
  requestAnimationFrame(loop);
  if (t - last < 1000 / 30) return;
  last = t;
  if (demo.on) drawDemo(t);
  const src = getSource(), W = view.width, H = view.height;
  if (src) {
    renderScene(vctx, src, W, H);
  } else {
    vctx.save(); vctx.fillStyle = '#080808'; vctx.fillRect(0, 0, W, H);
    const ox = Math.random() * 256, oy = Math.random() * 256;
    vctx.globalAlpha = .22; vctx.translate(-ox, -oy); vctx.fillStyle = grainPattern(vctx);
    vctx.fillRect(ox, oy, W, H); vctx.restore();
  }
  liveLed.classList.toggle('off', !src);
  liveLed.textContent = src ? (demo.on ? '● DEMO' : '● LIVE') : 'NO SIGNAL';
}
requestAnimationFrame(loop);

/* ------------------------------------------------------------------ */
/* Pose ghost                                                          */
/* ------------------------------------------------------------------ */
const ghost = {
  src: null, iw: 0, ih: 0, ownUrl: null, canvas: null,
  x: .5, y: .5, w: .6, flip: false, opacity: .5, mode: 'ghost', detail: 55,
  hidden: false, locked: false, rot: 0,
};

function edgeCanvas(src, w, h, detail) {
  const t = document.createElement('canvas'); t.width = w; t.height = h;
  const tx = t.getContext('2d', { willReadFrequently: true });
  tx.fillStyle = '#fff'; tx.fillRect(0, 0, w, h);
  tx.drawImage(src, 0, 0, w, h);
  const px = tx.getImageData(0, 0, w, h).data, n = w * h;
  const g = new Float32Array(n);
  for (let i = 0, j = 0; i < n; i++, j += 4) g[i] = .299 * px[j] + .587 * px[j + 1] + .114 * px[j + 2];
  const b = new Float32Array(n);
  for (let y = 0; y < h; y++) {
    const y0 = (y > 0 ? y - 1 : 0) * w, y1 = y * w, y2 = (y < h - 1 ? y + 1 : y) * w;
    for (let x = 0; x < w; x++) {
      const x0 = x > 0 ? x - 1 : 0, x2 = x < w - 1 ? x + 1 : x;
      b[y1 + x] = (g[y0 + x0] + g[y0 + x] + g[y0 + x2] + g[y1 + x0] + g[y1 + x] + g[y1 + x2] + g[y2 + x0] + g[y2 + x] + g[y2 + x2]) / 9;
    }
  }
  const thr = 230 - detail * 2.1, a = new Uint8ClampedArray(n);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const gx = -b[i - w - 1] - 2 * b[i - 1] - b[i + w - 1] + b[i - w + 1] + 2 * b[i + 1] + b[i + w + 1];
      const gy = -b[i - w - 1] - 2 * b[i - w] - b[i - w + 1] + b[i + w - 1] + 2 * b[i + w] + b[i + w + 1];
      a[i] = (Math.sqrt(gx * gx + gy * gy) - thr) * 3;
    }
  }
  // thicken the lines (max filter, radius grows with image size)
  const r = Math.max(1, Math.round(Math.max(w, h) / 450));
  const hz = new Uint8ClampedArray(n);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let m = 0;
      for (let k = Math.max(0, x - r), e = Math.min(w - 1, x + r); k <= e; k++) if (a[y * w + k] > m) m = a[y * w + k];
      hz[y * w + x] = m;
    }
  }
  const out = tx.createImageData(w, h), o = out.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let m = 0;
      for (let k = Math.max(0, y - r), e = Math.min(h - 1, y + r); k <= e; k++) if (hz[k * w + x] > m) m = hz[k * w + x];
      const j = (y * w + x) * 4;
      o[j] = 255; o[j + 1] = 226; o[j + 2] = 77; o[j + 3] = m;
    }
  }
  tx.putImageData(out, 0, 0);
  return t;
}

function buildGhost() {
  if (!ghost.src) { ghost.canvas = null; positionGhost(); return; }
  const k = Math.min(1, 1000 / Math.max(ghost.iw, ghost.ih));
  const w = Math.max(1, Math.round(ghost.iw * k)), h = Math.max(1, Math.round(ghost.ih * k));
  gview.width = w; gview.height = h;
  const x = gview.getContext('2d');
  x.clearRect(0, 0, w, h);
  if (ghost.mode !== 'lines') { x.globalAlpha = ghost.mode === 'both' ? .5 : 1; x.drawImage(ghost.src, 0, 0, w, h); x.globalAlpha = 1; }
  if (ghost.mode !== 'ghost') x.drawImage(edgeCanvas(ghost.src, w, h, ghost.detail), 0, 0);
  ghost.canvas = gview;
  positionGhost();
}

function positionGhost() {
  if (!ghost.canvas) { gview.style.display = 'none'; gbox.classList.remove('on'); stage.classList.remove('can-drag'); return; }
  const W = stage.clientWidth, H = stage.clientHeight;
  const w = ghost.w * W, h = w * gview.height / gview.width;
  const box = { width: w + 'px', height: h + 'px', left: (ghost.x * W - w / 2) + 'px', top: (ghost.y * H - h / 2) + 'px' };
  Object.assign(gview.style, box, {
    display: ghost.hidden ? 'none' : 'block',
    transform: `rotate(${ghost.rot}rad)` + (ghost.flip ? ' scaleX(-1)' : ''),
    opacity: ghost.opacity,
  });
  Object.assign(gbox.style, box, { transform: `rotate(${ghost.rot}rad)` });
  gbox.classList.toggle('on', !ghost.hidden && !ghost.locked);
  gview.classList.toggle('lines', ghost.mode !== 'ghost');
  stage.classList.toggle('can-drag', !ghost.hidden && !ghost.locked);
}

function fitGhost() {
  const W = stage.clientWidth || 4, H = stage.clientHeight || 3;
  ghost.w = Math.min(.82, .82 * (H / W) * (ghost.iw / ghost.ih));
  ghost.x = .5; ghost.y = .5; ghost.rot = 0;
}

function setGhost(src, iw, ih, thumbUrl, ownUrl = null) {
  if (typeof closeSheet === 'function') closeSheet();
  if (ghost.ownUrl) URL.revokeObjectURL(ghost.ownUrl);
  Object.assign(ghost, { src, iw, ih, ownUrl, hidden: false });
  thumb.src = thumbUrl; thumb.hidden = false; drop.classList.add('has');
  $('#dropText b').textContent = 'CHANGE REFERENCE';
  fitGhost(); buildGhost(); syncGhostUI();
}

function clearGhost() {
  if (ghost.ownUrl) URL.revokeObjectURL(ghost.ownUrl);
  Object.assign(ghost, { src: null, canvas: null, ownUrl: null });
  thumb.hidden = true; thumb.removeAttribute('src'); drop.classList.remove('has');
  $('#dropText b').textContent = '+ ADD REFERENCE';
  positionGhost(); syncGhostUI();
}

function loadGhostFile(file) {
  if (!file || !/^image\//.test(file.type)) { toast('That file is not an image.'); return; }
  const url = URL.createObjectURL(file), img = new Image();
  img.onload = () => setGhost(img, img.naturalWidth, img.naturalHeight, url, url);
  img.onerror = () => { URL.revokeObjectURL(url); toast('Could not read that image. Try a JPG or PNG.'); };
  img.src = url;
}

function loadGhostUrl(url) {
  const img = new Image();
  img.onload = () => setGhost(img, img.naturalWidth, img.naturalHeight, url);
  img.src = url;
}

function samplePose() {
  const c = document.createElement('canvas'); c.width = 600; c.height = 900;
  const x = c.getContext('2d');
  x.fillStyle = '#f3ecdc'; x.fillRect(0, 0, 600, 900);
  x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = '#2c2a33'; x.fillStyle = '#2c2a33';
  const path = (w, ...p) => { x.lineWidth = w; x.beginPath(); x.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); x.stroke(); };
  x.beginPath(); x.arc(300, 165, 62, 0, 7); x.fill();               // head
  path(110, 300, 280, 290, 500);                                     // torso
  path(42, 255, 285, 170, 200, 120, 95);                            // left arm up
  path(42, 345, 285, 430, 345, 380, 430);                           // right hand on hip
  path(56, 270, 520, 220, 680, 190, 850);                           // left leg
  path(56, 315, 520, 400, 640, 360, 800);                           // right leg bent
  path(34, 360, 800, 430, 840);                                      // foot
  path(34, 190, 850, 120, 860);
  setGhost(c, 600, 900, c.toDataURL('image/png'));
}

/* drag / pinch / wheel on the stage */
const pointers = new Map();
stage.addEventListener('pointerdown', e => {
  if (!ghost.canvas || ghost.hidden || ghost.locked) return;
  stage.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  stage.classList.add('dragging');
});
stage.addEventListener('pointermove', e => {
  const p = pointers.get(e.pointerId);
  if (!p) return;
  const W = stage.clientWidth, H = stage.clientHeight;
  if (pointers.size === 1) {
    ghost.x = clamp(ghost.x + (e.clientX - p.x) / W, -.5, 1.5);
    ghost.y = clamp(ghost.y + (e.clientY - p.y) / H, -.5, 1.5);
  } else if (pointers.size === 2) {
    const other = [...pointers.entries()].find(([id]) => id !== e.pointerId)[1];
    const before = Math.hypot(p.x - other.x, p.y - other.y);
    const after = Math.hypot(e.clientX - other.x, e.clientY - other.y);
    if (before > 10) ghost.w = clamp(ghost.w * after / before, .05, 3);
    const a0 = Math.atan2(p.y - other.y, p.x - other.x), a1 = Math.atan2(e.clientY - other.y, e.clientX - other.x);
    ghost.rot = wrapAngle(ghost.rot + wrapAngle(a1 - a0));
  }
  p.x = e.clientX; p.y = e.clientY;
  positionGhost(); syncGhostSliders();
});
const endPointer = e => { pointers.delete(e.pointerId); if (!pointers.size) stage.classList.remove('dragging'); };
stage.addEventListener('pointerup', endPointer);
stage.addEventListener('pointercancel', endPointer);
stage.addEventListener('wheel', e => {
  if (!ghost.canvas || ghost.hidden || ghost.locked) return;
  e.preventDefault();
  if (e.shiftKey) ghost.rot = wrapAngle(ghost.rot + Math.sign(e.deltaY || e.deltaX) * Math.PI / 90);   // Shift + scroll rotates
  else ghost.w = clamp(ghost.w * Math.exp(-e.deltaY * .0015), .05, 3);
  positionGhost(); syncGhostSliders();
}, { passive: false });

/* handles on the ghost: corners resize, the round knob rotates */
const wrapAngle = a => Math.atan2(Math.sin(a), Math.cos(a));
const syncGhostSliders = () => {
  $('#gsize').value = Math.round(ghost.w * 100);
  $('#grot').value = Math.round(ghost.rot * 180 / Math.PI);
};
let handle = null;
gbox.addEventListener('pointerdown', e => {
  const h = e.target.closest('.gh');
  if (!h || !ghost.canvas || ghost.locked) return;
  e.stopPropagation(); e.preventDefault();
  h.setPointerCapture(e.pointerId);
  const r = stage.getBoundingClientRect();
  const cx = r.left + ghost.x * r.width, cy = r.top + ghost.y * r.height;
  handle = {
    kind: h.dataset.h, id: e.pointerId, cx, cy,
    a0: Math.atan2(e.clientY - cy, e.clientX - cx), d0: Math.hypot(e.clientX - cx, e.clientY - cy),
    rot0: ghost.rot, w0: ghost.w,
  };
  stage.classList.add('dragging');
});
gbox.addEventListener('pointermove', e => {
  if (!handle || e.pointerId !== handle.id) return;
  const { cx, cy } = handle;
  if (handle.kind === 'rot') {
    let deg = wrapAngle(handle.rot0 + Math.atan2(e.clientY - cy, e.clientX - cx) - handle.a0) * 180 / Math.PI;
    const snap = Math.round(deg / 45) * 45;
    if (Math.abs(deg - snap) < 4) deg = snap;                     // gently snaps to straight / 45°
    ghost.rot = wrapAngle(deg * Math.PI / 180);
  } else if (handle.d0 > 4) {
    ghost.w = clamp(handle.w0 * Math.hypot(e.clientX - cx, e.clientY - cy) / handle.d0, .05, 3);
  }
  positionGhost(); syncGhostSliders();
});
const endHandle = e => { if (handle && e.pointerId === handle.id) { handle = null; stage.classList.remove('dragging'); } };
gbox.addEventListener('pointerup', endHandle);
gbox.addEventListener('pointercancel', endHandle);
gbox.addEventListener('dblclick', e => {
  if (e.target.closest('.gh.rot')) { ghost.rot = 0; positionGhost(); syncGhostSliders(); }
});

/* ------------------------------------------------------------------ */
/* Capture                                                             */
/* ------------------------------------------------------------------ */
let audio = null;
function getAudio() {
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  if (audio.state === 'suspended') audio.resume().catch(() => {});
  return audio;
}
const unlockAudio = () => { try { getAudio(); } catch { /* no audio */ } window.removeEventListener('pointerdown', unlockAudio); };
window.addEventListener('pointerdown', unlockAudio);
function shutterSound() {
  if (!S.sound) return;
  try {
    getAudio();
    const t = audio.currentTime;
    const burst = (at, dur, vol, freq) => {
      const len = Math.max(1, Math.floor(audio.sampleRate * dur));
      const buf = audio.createBuffer(1, len, audio.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      const src = audio.createBufferSource(); src.buffer = buf;
      const bp = audio.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = .8;
      const gn = audio.createGain(); gn.gain.value = vol;
      src.connect(bp).connect(gn).connect(audio.destination); src.start(at);
    };
    burst(t, .035, .9, 2400);
    burst(t + .09, .06, .6, 1300);
  } catch { /* no audio, no problem */ }
}

function drawGhostOnto(x, W, H) {
  const w = ghost.w * W, h = w * gview.height / gview.width;
  x.save();
  x.globalAlpha = ghost.opacity;
  x.translate(ghost.x * W, ghost.y * H);
  x.rotate(ghost.rot);
  if (ghost.flip) x.scale(-1, 1);
  x.drawImage(gview, -w / 2, -h / 2, w, h);
  x.restore();
}

function addFrame(c) {
  if (S.frame === 'none') return c;
  const W = c.width, H = c.height, u = Math.min(W, H);
  const out = document.createElement('canvas'), x = out.getContext('2d');
  if (S.frame === 'polaroid') {
    const m = Math.round(u * .06), bottom = Math.round(u * .24);
    out.width = W + m * 2; out.height = H + m + bottom;
    const g = x.createLinearGradient(0, 0, out.width, out.height);
    g.addColorStop(0, '#f7f3ea'); g.addColorStop(1, '#e9e2d1');
    x.fillStyle = g; x.fillRect(0, 0, out.width, out.height);
    x.drawImage(c, m, m);
    x.strokeStyle = 'rgba(0,0,0,.18)'; x.lineWidth = Math.max(1, u * .003); x.strokeRect(m, m, W, H);
    const d = new Date();
    x.font = `italic ${Math.round(bottom * .26)}px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive`;
    x.fillStyle = 'rgba(45,40,60,.75)'; x.textBaseline = 'middle';
    x.fillText(d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }), m * 1.2, H + m + bottom / 2);
  } else {
    const band = Math.round(u * .13), side = Math.round(u * .04);
    out.width = W + side * 2; out.height = H + band * 2;
    x.fillStyle = '#0f0c0a'; x.fillRect(0, 0, out.width, out.height);
    x.drawImage(c, side, band);
    const hw = band * .42, hh = band * .3, gap = band * .95;
    x.fillStyle = '#efe7d3';
    for (let px = gap * .4; px < out.width - hw; px += gap) {
      roundRect(x, px, band * .12, hw, hh, hh * .25);
      roundRect(x, px, out.height - band * .12 - hh, hw, hh, hh * .25);
    }
    x.fillStyle = '#ff9a2e'; x.font = `700 ${Math.round(band * .2)}px "Courier New", monospace`;
    x.textBaseline = 'middle';
    const n = String(shotNo + 1).padStart(2, '0');
    x.fillText(`POSE-MATIC 400  ▸ ${n}  ▸ ${n}A`, side * 2, band * .76);
    x.fillText(`${FILTERS[S.filter].name.toUpperCase()}   ${S.ratio}`, side * 2, out.height - band * .76);
  }
  return out;
}
function roundRect(x, a, b, w, h, r) {
  x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r);
  x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); x.fill();
}

function chargeSound() {
  if (!S.sound) return;
  try {
    getAudio();
    const t = audio.currentTime, o = audio.createOscillator(), g = audio.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(900, t); o.frequency.exponentialRampToValueAtTime(5200, t + .75);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.045, t + .08); g.gain.linearRampToValueAtTime(0, t + .8);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .82);
  } catch { /* no audio */ }
}

/* Flash: back camera = the phone's real flash (torch); selfie camera / webcam = a white screen flash
   (like a phone's front "screen flash"). Turn screen brightness up for the best screen flash. */
async function flashAndShoot() {
  if (S.flash === 'off' || !getSource()) { takePhoto(); return; }
  const lamp = $('#flashLamp'), sf = $('#screenFlash');
  lamp.classList.add('fire');
  if (S.flash === 'light' && torchOn) { takePhoto(true); setTimeout(() => lamp.classList.remove('fire'), 180); return; }
  let used = 'screen';
  if (torchUsable() && await setTorch(true)) { used = 'torch'; await sleep(650); }
  else { sf.classList.add('on'); await sleep(420); }
  takePhoto(true);
  if (used === 'torch') setTorch(S.flash === 'light');
  else { await sleep(90); sf.classList.remove('on'); }
  setTimeout(() => lamp.classList.remove('fire'), 120);
}

function takePhoto(flashed = false) {
  const src = getSource();
  if (!src) { toast('No picture yet. Start the camera or use the demo camera.'); return; }
  const crop = coverCrop(src.w, src.h, ratioValue(S.ratio));
  let W = Math.round(crop.sw), H = Math.round(crop.sh);
  const big = Math.max(W, H); if (big > 2400) { W = Math.round(W * 2400 / big); H = Math.round(H * 2400 / big); }
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  renderScene(x, src, W, H);
  if (S.burn && ghost.canvas && !ghost.hidden) drawGhostOnto(x, W, H);
  const out = addFrame(c);
  shutterSound();
  try { navigator.vibrate && navigator.vibrate(25); } catch { /* not supported */ }
  if (!flashed) { const fl = $('#flash'); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go'); }
  out.toBlob(blob => { if (blob) addPrint(blob); else toast('Could not save the photo.'); }, 'image/jpeg', .92);
}

let countRun = 0;
async function pressShutter() {
  const shutters = $$('.shutter'), cd = $('#countdown');
  const btn = { classList: { add: c => shutters.forEach(s => s.classList.add(c)), remove: c => shutters.forEach(s => s.classList.remove(c)) } };
  btn.classList.add('down'); setTimeout(() => btn.classList.remove('down'), 120);
  if (countRun) {                                        // a second press cancels the timer
    countRun = 0; cd.classList.remove('on'); btn.classList.remove('armed');
    toast('Timer cancelled.'); return;
  }
  if (S.timer > 0) {
    const id = countRun = performance.now() + 1;
    btn.classList.add('armed');
    for (let n = S.timer; n > 0; n--) {
      if (countRun !== id) return;
      cd.textContent = n; cd.classList.remove('on'); void cd.offsetWidth; cd.classList.add('on');
      await sleep(1000);
    }
    if (countRun !== id) return;
    countRun = 0; cd.classList.remove('on'); btn.classList.remove('armed');
  }
  await flashAndShoot();
}

/* ------------------------------------------------------------------ */
/* Print tray + lightbox                                               */
/* ------------------------------------------------------------------ */
const prints = [];
let shotNo = 0, current = null;

function addPrint(blob) {
  shotNo++;
  const p = { id: shotNo, blob, url: URL.createObjectURL(blob), time: new Date() };
  prints.unshift(p);
  renderTray(p.id);
  toast(`Print № ${String(p.id).padStart(2, '0')} is ready.`, 'View', () => openLightbox(p));
}

function renderTray(freshId) {
  tray.textContent = '';
  if (!prints.length) {
    const e = document.createElement('p'); e.className = 'empty';
    e.textContent = 'No prints yet. Line up with the ghost and press the red shutter.';
    tray.append(e);
  }
  for (const p of prints) {
    const b = document.createElement('button');
    b.className = 'print' + (p.id === freshId ? ' fresh' : '');
    b.style.setProperty('--tilt', ((p.id * 37) % 5 - 2) + 'deg');
    const img = new Image(); img.src = p.url; img.alt = 'Photo ' + p.id;
    const no = document.createElement('span'); no.textContent = '№ ' + String(p.id).padStart(2, '0');
    b.append(img, no);
    b.addEventListener('click', () => openLightbox(p));
    tray.append(b);
  }
  $('#lcdCount').textContent = String(shotNo).padStart(2, '0');
}

function photoFile(p) { return new File([p.blob], `posematic-${stamp(p.time)}-${p.id}.jpg`, { type: 'image/jpeg' }); }
function openLightbox(p) {
  current = p; $('#lbImg').src = p.url;
  let canShare = false;
  try { canShare = !!(navigator.canShare && navigator.canShare({ files: [photoFile(p)] })); } catch { canShare = false; }
  $('#lbShare').hidden = !canShare;
  if (!lightbox.open) lightbox.showModal();
}
function stamp(d) {
  const z = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}${z(d.getMonth() + 1)}${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}${z(d.getSeconds())}`;
}
$('#lbShare').addEventListener('click', () => {
  if (!current) return;
  navigator.share({ files: [photoFile(current)], title: 'POSE-MATIC 35' }).catch(() => { /* cancelled */ });
});
$('#lbSave').addEventListener('click', () => {
  if (!current) return;
  const a = document.createElement('a');
  a.href = current.url; a.download = `posematic-${stamp(current.time)}-${current.id}.jpg`;
  document.body.append(a); a.click(); a.remove();
});
$('#lbGhost').addEventListener('click', () => { if (current) { loadGhostUrl(current.url); lightbox.close(); toast('Photo loaded as the pose ghost.'); } });
$('#lbDel').addEventListener('click', () => {
  if (!current) return;
  const i = prints.indexOf(current);
  if (i >= 0) prints.splice(i, 1);
  if (ghost.src && ghost.src.src === current.url) clearGhost();
  URL.revokeObjectURL(current.url); current = null;
  lightbox.close(); renderTray();
});
$('#lbClose').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.close(); });

/* ------------------------------------------------------------------ */
/* Toast                                                               */
/* ------------------------------------------------------------------ */
let toastTimer = 0;
function toast(text, action, fn) {
  toastEl.textContent = '';
  const s = document.createElement('span'); s.textContent = text; toastEl.append(s);
  if (action) {
    const b = document.createElement('button'); b.className = 'key'; b.textContent = action;
    b.addEventListener('click', () => { toastEl.hidden = true; fn(); });
    toastEl.append(b);
  }
  toastEl.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { toastEl.hidden = true; }, action ? 4500 : 2800);
}

/* ------------------------------------------------------------------ */
/* Controls                                                            */
/* ------------------------------------------------------------------ */
function updateLcd() {
  $('#lcdFilter').textContent = FILTERS[S.filter].name.toUpperCase();
  $('#lcdRatio').textContent = S.ratio;
  $('#lcdTimer').textContent = S.timer ? `TIMER ${S.timer}S` : 'TIMER OFF';
  const l = $('#lcd'); l.classList.remove('blink'); void l.offsetWidth; l.classList.add('blink');
  syncFsBar();
}

function syncFsBar() {
  $('#fsFilm').textContent = FILTERS[S.filter].name.toUpperCase();
  $('#fsRatio').textContent = S.ratio;
  $('#fsTimer').textContent = S.timer ? `T ${S.timer}S` : 'T OFF';
  $('#fsTimer').classList.toggle('on', S.timer > 0);
  $('#fsGhost').classList.toggle('on', !!ghost.canvas && !ghost.hidden);
  $('#fsGhost').textContent = ghost.canvas ? 'GHOST' : '+ POSE';
  // quick buttons in the viewfinder
  const has = !!ghost.canvas, add = $('#qgAdd');
  add.textContent = has ? '+' : '+ POSE';
  add.classList.toggle('small', has);
  add.setAttribute('aria-label', has ? 'Change the pose reference photo' : 'Add a pose reference photo');
  $('#qgShow').hidden = !has; $('#qgMode').hidden = !has;
  $('#qgShow').textContent = ghost.hidden ? 'GHOST OFF' : 'GHOST';
  $('#qgShow').classList.toggle('on', has && !ghost.hidden);
  $('#qgMode').textContent = { ghost: 'PHOTO', lines: 'LINES', both: 'BOTH' }[ghost.mode];
}
$('#qgAdd').addEventListener('click', () => fileInput.click());
$('#qgShow').addEventListener('click', () => { ghost.hidden = !ghost.hidden; positionGhost(); syncGhostUI(); });
/* settings sheet: on compact screens the option panels move into it */
const sheet = $('#sheet'), sheetBody = $('#sheetBody');
const panelL = $('.panel.left'), panelR = $('#rightPanel'), bodyEl = $('.body'), finderEl = $('.finder');
const compact = matchMedia('(max-width: 1020px)');
const paintSheetTab = bindSeg($('#sheetTabs'), () => sheet.dataset.tab, v => { sheet.dataset.tab = v; sheetBody.scrollTop = 0; });
function openSheet(tab = 'camera') {
  sheet.dataset.tab = tab; paintSheetTab(); sheetBody.scrollTop = 0;
  document.body.classList.add('sheet-open'); sheet.setAttribute('aria-hidden', 'false');
}
function closeSheet() { document.body.classList.remove('sheet-open'); sheet.setAttribute('aria-hidden', 'true'); }
function placePanels() {
  if (compact.matches) { if (panelL.parentNode !== sheetBody) sheetBody.append(panelL, panelR); }
  else { closeSheet(); if (panelL.parentNode !== bodyEl) { bodyEl.insertBefore(panelL, finderEl); bodyEl.append(panelR); } }
}
if (compact.addEventListener) compact.addEventListener('change', placePanels); else if (compact.addListener) compact.addListener(placePanels);
placePanels();
$('#openSettings').addEventListener('click', () => openSheet('camera'));
$('#qgMore').addEventListener('click', () => openSheet('ghost'));
$('#sheetClose').addEventListener('click', closeSheet);
$('#sheetBackdrop').addEventListener('click', closeSheet);

$('#qgMode').addEventListener('click', () => {
  const order = ['ghost', 'lines', 'both'];
  $(`#ghostMode [data-v="${order[(order.indexOf(ghost.mode) + 1) % 3]}"]`).click();
});

const dial = $('#dial');
let dialAngle = S.filter * STEP;
function setDial() { dial.style.transform = `rotate(${dialAngle}deg)`; dial.setAttribute('aria-valuetext', FILTERS[S.filter].name); }
function stepFilter(d) { S.filter = mod(S.filter + d, FILTERS.length); dialAngle += d * STEP; setDial(); updateLcd(); persist(); }
$('#filterPrev').addEventListener('click', () => stepFilter(-1));
$('#filterNext').addEventListener('click', () => stepFilter(1));
{
  let drag = null;
  const angle = e => { const r = dial.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
  dial.addEventListener('pointerdown', e => { dial.setPointerCapture(e.pointerId); drag = { a: angle(e), acc: 0, moved: 0, x: e.clientX, y: e.clientY }; dial.style.transition = 'none'; });
  dial.addEventListener('pointermove', e => {
    if (!drag) return;
    const a = angle(e); let d = a - drag.a; if (d > 180) d -= 360; if (d < -180) d += 360;
    drag.a = a; drag.acc += d; drag.moved = Math.max(drag.moved, Math.hypot(e.clientX - drag.x, e.clientY - drag.y));
    dial.style.transform = `rotate(${dialAngle + drag.acc}deg)`;
    while (drag.acc >= STEP / 2) { stepFilterQuiet(1); drag.acc -= STEP; }
    while (drag.acc <= -STEP / 2) { stepFilterQuiet(-1); drag.acc += STEP; }
  });
  const stepFilterQuiet = d => { S.filter = mod(S.filter + d, FILTERS.length); dialAngle += d * STEP; updateLcd(); persist(); };
  const end = () => {
    if (!drag) return;
    dial.style.transition = '';
    if (drag.moved < 5) stepFilter(1); else setDial();
    drag = null;
  };
  dial.addEventListener('pointerup', end);
  dial.addEventListener('pointercancel', end);
  dial.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); stepFilter(1); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); stepFilter(-1); }
  });
}

/* format buttons: the shape, shown in the current orientation */
const ratioBox = $('#ratios');
for (const r of BASES) {
  const b = document.createElement('button'); b.className = 'key'; b.dataset.v = r;
  b.append(document.createElement('i'), document.createElement('span'));
  ratioBox.append(b);
}
function paintRatioButtons() {
  for (const b of $$('button', ratioBox)) {
    const r = withOrient(b.dataset.v, S.portrait), [a, c] = r.split(':').map(Number), k = 16 / Math.max(a, c);
    const i = b.querySelector('i'); i.style.width = a * k + 'px'; i.style.height = c * k + 'px';
    b.querySelector('span').textContent = r; b.setAttribute('aria-label', 'Aspect ratio ' + r);
  }
  const [a, c] = S.ratio.split(':').map(Number);
  $('#fmtRatio').textContent = S.ratio;
  $('#fmtIco').className = 'o-ico ' + (a === c ? 'sq' : a > c ? 'land' : 'port');
}

function bindSeg(el, get, set) {
  const paint = () => $$('button', el).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === String(get()))));
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !el.contains(b)) return; set(b.dataset.v); paint(); });
  paint();
  return paint;
}
function setRatio(v) {
  S.ratio = v; persist(); layoutStage(); updateLcd();
  if (ghost.canvas) { fitGhost(); positionGhost(); syncGhostUI(); }
}
function setFormat(base, portrait, spin = false) {
  S.portrait = portrait;
  const next = withOrient(base, portrait), changed = next !== S.ratio;
  setRatio(next);
  paintRatio(); paintOrient(); paintRatioButtons();
  if (spin && changed) { stage.classList.remove('spin'); void stage.offsetWidth; stage.classList.add('spin'); }
}
function rotateFormat() {
  const base = baseOf(S.ratio);
  if (base === '1:1') {
    S.portrait = !S.portrait; persist(); paintOrient(); paintRatioButtons();
    toast('1:1 is square, so it looks the same both ways.'); return;
  }
  setFormat(base, !S.portrait, true);
}
const paintRatio = bindSeg(ratioBox, () => baseOf(S.ratio), v => setFormat(v, S.portrait));
const paintOrient = bindSeg($('#orientSeg'), () => (S.portrait ? 'port' : 'land'), v => setFormat(baseOf(S.ratio), v === 'port', true));
const nextFormat = () => setFormat(BASES[mod(BASES.indexOf(baseOf(S.ratio)) + 1, BASES.length)], S.portrait);
$('#fmtRatio').addEventListener('click', nextFormat);
$('#fmtRotate').addEventListener('click', rotateFormat);
paintRatioButtons();
const paintTimer = bindSeg($('#timerSeg'), () => S.timer, v => { S.timer = Number(v); persist(); updateLcd(); });

function setFlash(v) {
  if (v === 'light' && !torchUsable()) {
    toast(demo.on || !camTrack ? 'The demo camera has no flash. Flash On uses a white screen flash.'
      : isBackCam ? 'This phone or browser does not let web pages turn on the flash.'
      : 'Switch to the back camera to use the phone flash. The selfie camera uses a screen flash.');
    v = 'on';
  }
  const was = S.flash;
  S.flash = v; persist();
  if (torchUsable()) setTorch(v === 'light');
  if (v !== 'off' && was === 'off') chargeSound();
  syncFlashUI();
}
const paintFlash = bindSeg($('#flashSeg'), () => S.flash, setFlash);
function syncFlashUI() {
  paintFlash();
  const label = { off: 'OFF', on: 'ON', light: 'LIGHT' }[S.flash];
  $('#lcdFlash').textContent = '⚡' + label;
  $('#fsFlash').textContent = '⚡' + label;
  $('#fsFlash').classList.toggle('on', S.flash !== 'off');
  $('#flashLamp').classList.toggle('ready', S.flash !== 'off');
  $('#flashSeg [data-v="light"]').classList.toggle('dim', !torchUsable());
}
$('#fsFlash').addEventListener('click', () => {
  const order = torchUsable() ? ['off', 'on', 'light'] : ['off', 'on'];
  setFlash(order[mod(order.indexOf(S.flash) + 1, order.length)]);
});
bindSeg($('#frameSeg'), () => S.frame, v => { S.frame = v; persist(); });
const MODE_OPACITY = { ghost: .5, lines: .95, both: .75 };
const paintMode = bindSeg($('#ghostMode'), () => ghost.mode, v => {
  ghost.mode = v; ghost.opacity = MODE_OPACITY[v];
  buildGhost(); syncGhostUI();
});

function bindToggle(id, key, after) {
  const el = $(id); el.checked = !!S[key];
  el.addEventListener('change', () => { S[key] = el.checked; persist(); if (after) after(); });
}
bindToggle('#optMirror', 'mirror');
bindToggle('#optGrid', 'grid', () => $('#thirds').classList.toggle('on', S.grid));
bindToggle('#optStamp', 'stamp');
bindToggle('#optSound', 'sound');
bindToggle('#optBurn', 'burn');
$('#thirds').classList.toggle('on', S.grid);

$('#optHide').addEventListener('change', e => { ghost.hidden = e.target.checked; positionGhost(); syncFsBar(); });
$('#optLock').addEventListener('change', e => { ghost.locked = e.target.checked; positionGhost(); });
$('#opacity').addEventListener('input', e => { ghost.opacity = e.target.value / 100; positionGhost(); });
$('#gsize').addEventListener('input', e => { ghost.w = e.target.value / 100; positionGhost(); });
$('#grot').addEventListener('input', e => { ghost.rot = e.target.value * Math.PI / 180; positionGhost(); });
let detailRaf = 0;
$('#detail').addEventListener('input', e => {
  ghost.detail = Number(e.target.value);
  cancelAnimationFrame(detailRaf); detailRaf = requestAnimationFrame(buildGhost);
});
$('#gFlip').addEventListener('click', () => { ghost.flip = !ghost.flip; positionGhost(); });
$('#gFit').addEventListener('click', () => { fitGhost(); positionGhost(); syncGhostUI(); });
$('#gRemove').addEventListener('click', clearGhost);
$('#sampleBtn').addEventListener('click', samplePose);

function syncGhostUI() {
  $('#opacity').value = Math.round(ghost.opacity * 100);
  syncGhostSliders();
  $('#detail').value = ghost.detail;
  $('#detailRow').hidden = ghost.mode === 'ghost';
  $('#optHide').checked = ghost.hidden;
  $('#optLock').checked = ghost.locked;
  paintMode();
  rightPanel.classList.toggle('has-ghost', !!ghost.canvas);
  syncFsBar();
}

/* full screen shooting mode (falls back to a full-window view where the Fullscreen API is missing, e.g. iPhone) */
const root = document.documentElement;
const fsElement = () => document.fullscreenElement || document.webkitFullscreenElement;
async function enterFs() {
  document.body.classList.add('fs'); root.classList.add('fs-lock');
  try {
    if (root.requestFullscreen) await root.requestFullscreen({ navigationUI: 'hide' });
    else if (root.webkitRequestFullscreen) root.webkitRequestFullscreen();
  } catch { /* the full-window view still works */ }
  syncFsBar(); layoutStage();
}
function exitFs() {
  autoFs = false;
  document.body.classList.remove('fs'); root.classList.remove('fs-lock');
  if (fsElement()) (document.exitFullscreen || document.webkitExitFullscreen).call(document)?.catch?.(() => {});
  layoutStage();
}
const onFsChange = () => { if (!fsElement()) { document.body.classList.remove('fs'); root.classList.remove('fs-lock'); layoutStage(); } };
document.addEventListener('fullscreenchange', onFsChange);
document.addEventListener('webkitfullscreenchange', onFsChange);
$('#fsOpen').addEventListener('click', enterFs);
$('#fsExit').addEventListener('click', exitFs);
$('#fsShutter').addEventListener('click', pressShutter);
$('#fsPrev').addEventListener('click', () => stepFilter(-1));
$('#fsNext').addEventListener('click', () => stepFilter(1));
$('#fsCam').addEventListener('click', () => $('#flipCam').click());
$('#qgCam').addEventListener('click', e => { e.currentTarget.classList.toggle('turn'); $('#flipCam').click(); });
$('#fsRatio').addEventListener('click', nextFormat);
$('#fsTimer').addEventListener('click', () => { const t = [0, 3, 10]; S.timer = t[mod(t.indexOf(S.timer) + 1, t.length)]; persist(); updateLcd(); paintTimer(); });
$('#fsGhost').addEventListener('click', () => {
  if (!ghost.canvas) { fileInput.click(); return; }
  ghost.hidden = !ghost.hidden; positionGhost(); syncGhostUI();
});

for (const t of ['gesturestart', 'gesturechange']) {
  stage.addEventListener(t, e => e.preventDefault());
  $('#fsBar').addEventListener(t, e => e.preventDefault());
}

/* turning a phone sideways switches to the full screen view automatically */
const phoneLandscape = matchMedia('(orientation: landscape) and (max-height: 520px) and (pointer: coarse)');
let autoFs = false;
function onOrientation() {
  const fsOn = document.body.classList.contains('fs');
  if (phoneLandscape.matches && !fsOn) {
    autoFs = true; document.body.classList.add('fs'); root.classList.add('fs-lock');
    syncFsBar(); layoutStage();
  } else if (!phoneLandscape.matches && autoFs) {
    autoFs = false; exitFs();
  }
}
if (phoneLandscape.addEventListener) phoneLandscape.addEventListener('change', onOrientation);
else if (phoneLandscape.addListener) phoneLandscape.addListener(onOrientation);
window.addEventListener('orientationchange', () => setTimeout(() => { onOrientation(); layoutStage(); }, 250));

/* adding a reference: click, drop, paste */
drop.addEventListener('click', () => fileInput.click());
drop.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); } });
fileInput.addEventListener('change', () => { loadGhostFile(fileInput.files[0]); fileInput.value = ''; });
window.addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('over'); });
window.addEventListener('dragleave', e => { if (!e.relatedTarget) drop.classList.remove('over'); });
window.addEventListener('drop', e => {
  e.preventDefault(); drop.classList.remove('over');
  const f = [...(e.dataTransfer?.files || [])].find(f => f.type.startsWith('image/'));
  if (f) loadGhostFile(f);
});
window.addEventListener('paste', e => {
  const item = [...(e.clipboardData?.items || [])].find(i => i.type.startsWith('image/'));
  if (item) { loadGhostFile(item.getAsFile()); toast('Pasted reference loaded.'); }
});

/* camera buttons */
$('#shutter').addEventListener('click', pressShutter);
$('#retry').addEventListener('click', () => startCamera());
$('#useDemo').addEventListener('click', useDemo);
$('#flipCam').addEventListener('click', () => {
  if (demo.on) { toast('The demo camera has one lens. Press Retry camera to use a real one.'); return; }
  if (camFacing || isPhone) { wantBack = camFacing !== 'environment'; startCamera(); }   // phones: front <-> main back camera
  else if (devices.length > 1) startCamera(devices[mod(devIdx + 1, devices.length)].deviceId);
  else { wantBack = !wantBack; startCamera(); }
});

/* keyboard */
window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.body.classList.contains('sheet-open')) { closeSheet(); return; }
  if (lightbox.open || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(e.target.tagName)) return;
  if (e.code === 'Space' || e.key === 'Enter') { e.preventDefault(); pressShutter(); }
  else if (e.key === 'ArrowRight') stepFilter(1);
  else if (e.key === 'ArrowLeft') stepFilter(-1);
  else if (e.key.toLowerCase() === 'h' && ghost.canvas) { ghost.hidden = !ghost.hidden; positionGhost(); syncGhostUI(); }
  else if (e.key.toLowerCase() === 'g') { $('#optGrid').click(); }
  else if (e.key.toLowerCase() === 'r') rotateFormat();
  else if ((e.key === '[' || e.key === ']') && ghost.canvas) {
    ghost.rot = wrapAngle(ghost.rot + (e.key === ']' ? 1 : -1) * Math.PI / 36); positionGhost(); syncGhostSliders();
  }
  else if (e.key.toLowerCase() === 'f') { document.body.classList.contains('fs') ? exitFs() : enterFs(); }
  else if (e.key === 'Escape' && document.body.classList.contains('fs')) exitFs();
});

/* ------------------------------------------------------------------ */
/* Start                                                               */
/* ------------------------------------------------------------------ */
setDial(); updateLcd(); renderTray(); syncGhostUI(); syncFlashUI(); layoutStage(); onOrientation();
if (/[?&]demo\b/.test(location.search)) useDemo(); else startCamera();
window.addEventListener('pagehide', stopStream);

// small hook for testing in the console
window.poseCam = { S, ghost, samplePose, takePhoto, prints, useDemo, setFlash, CANVAS_FILTER_OK };
})();
