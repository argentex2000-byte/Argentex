// Genera los PNG de subtítulos (h1..h3), la tarjeta de cierre (end.png) y la portada.
// Uso: cd contenido/scripts && node build_overlays.js <frame.jpg>
// Requiere: playwright (chromium con --no-sandbox), logo en ../../favicon.png, internet para Google Fonts.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const FRAME=process.argv[2]||'frame.jpg';           // cuadro 1080x1920 del video para la portada
const LOGO=fs.readFileSync(path.join(__dirname,'../../favicon.png')).toString('base64');
const CYAN='#3FB5F7', ORANGE='#FF9929';
const FONT='<link href="https://fonts.googleapis.com/css2?family=Michroma&family=Montserrat:wght@700;800;900&display=swap" rel="stylesheet">';
const subs={ // [línea 1, línea 2] — <b> = palabra resaltada en celeste
  h1:['Un porta lapicera','con forma de <b>columna</b>'],
  h2:['Impreso en <b>3D</b>','pieza por pieza'],
  h3:['Para tu <b>escritorio</b>','o el de quien quieras'],
};
(async()=>{
 const b=await chromium.launch({args:['--no-sandbox']});
 const p=await b.newPage({viewport:{width:1080,height:1920}});
 for(const k in subs){const [a,c]=subs[k];
  await p.setContent(`${FONT}<style>b{color:${CYAN}}</style><body style="margin:0;background:transparent;width:1080px;height:1920px;position:relative;font-family:Montserrat;font-weight:800">
  <div style="position:absolute;top:1360px;left:0;right:0;text-align:center;color:#fff;font-size:76px;line-height:1.15;text-shadow:0 4px 0 #000,0 0 18px #000a,4px 0 0 #000,-4px 0 0 #000">${a}<br>${c}</div></body>`);
  await p.waitForTimeout(1200);await p.screenshot({path:k+'.png',omitBackground:true});}
 // Cierre: fondo blanco + logo + @handle
 await p.setContent(`${FONT}<body style="margin:0;width:1080px;height:1920px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Montserrat;color:#111;text-align:center">
  <img src="data:image/png;base64,${LOGO}" style="width:1000px">
  <div style="width:180px;height:8px;background:${ORANGE};margin:30px 0 40px"></div>
  <div style="font-size:50px;font-weight:800">Impresión 3D a pedido</div>
  <div style="font-size:44px;margin-top:24px;font-weight:700;color:${CYAN}">@argentex3d</div></body>`);
 await p.waitForTimeout(1500);await p.screenshot({path:'end.png'});
 // Portada 1080x1920 (texto en el tercio central)
 if(fs.existsSync(FRAME)){const img=fs.readFileSync(FRAME).toString('base64');
  await p.setContent(`${FONT}<body style="margin:0;width:1080px;height:1920px;position:relative;overflow:hidden;font-family:Montserrat;font-weight:900;color:#fff">
  <img src="data:image/jpeg;base64,${img}" style="position:absolute;inset:0;width:1080px;height:1920px">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.75) 0%,rgba(0,0,0,.35) 30%,rgba(0,0,0,0) 45%,rgba(0,0,0,0) 100%)"></div>
  <div style="position:absolute;top:330px;left:0;right:0;text-align:center;font-size:44px;font-weight:800;letter-spacing:4px;color:${CYAN};text-shadow:0 3px 8px #000">@ARGENTEX3D</div>
  <div style="position:absolute;top:410px;left:0;right:0;text-align:center;font-size:132px;line-height:1.02;text-shadow:0 6px 0 #000,0 0 30px #000a">PORTA<br>LAPICERA</div>
  <div style="position:absolute;top:700px;left:0;right:0;text-align:center;font-size:84px;color:${CYAN};text-shadow:0 5px 0 #000">en forma de columna</div>
  <div style="position:absolute;top:1290px;left:0;right:0;text-align:center;font-size:52px;font-weight:800;text-shadow:0 4px 0 #000,0 0 18px #000">Impreso en 3D · A pedido</div></body>`);
  await p.waitForTimeout(1500);await p.screenshot({path:'portada.png'});}
 await b.close();})();
