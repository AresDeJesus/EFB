window.CONTENIDO = {
 "aviones": {
  "C152": {
   "titulo": "Cessna 152",
   "portada": {
    "titulo": "Cessna 152  ·  EFB",
    "sub": "OB-2032 · OB-2066  ·  ordenado según el uso en el vuelo",
    "aviso_html": "<p><b>Ayuda de referencia personal.</b> No reemplaza al POH aprobado ni a la checklist oficial de la aeronave o de la escuela. Ante cualquier diferencia, manda el POH.</p><p>Fuentes: Quick Reference y Emergency Checklist C152 de ESPAC (aprobadas DGAC 05-11-2013), formulario de Peso y Balance ESPAC, POH Cessna 152 y notas propias del piloto. Revisar con el instructor antes de usarlo en vuelo.</p><p><b>Rev. 1 - 05 DIC 2026 (revisar con el instructor antes de usar en vuelo)</b></p>",
    "revision": "Rev. 1 - 05 DIC 2026 (revisar con el instructor antes de usar en vuelo)",
    "fuentes_datos": "Datos del C152 para el EFB del iPad.\n\nFUENTES (no inventar nada; cada dato viene de aquí):\n  QRC  = Quick Reference Checklist C152, ESPAC, aprobada DGAC 05-11-2013\n  EMER = Emergency Checklist C152, ESPAC, aprobada DGAC 05-11-2013\n  PYB  = Formulario Peso y Balance ESPAC (F1 21) + tabla de pesos vacíos\n  POH  = POH Cessna 152 (PDF escaneado del usuario)\n  ING  = notas del piloto \"Cessna Ingenieria.txt\"\n  NOT  = otras notas del piloto (Briefings, Callouts, Distancias, Maniobras, Minimos, Que tiene el avion)"
   },
   "matriculas": [
    {
     "mat": "OB-2032",
     "peso_vacio_lb": 1205.55,
     "brazo": 30.52,
     "momento": "36.79",
     "fuente": "Tabla ESPAC"
    },
    {
     "mat": "OB-2066",
     "peso_vacio_lb": 1182.85,
     "brazo": 30.95,
     "momento": "36.61",
     "fuente": "Tabla ESPAC"
    }
   ],
   "pyb": {
    "brazos": {
     "combustible": 42.0,
     "piloto": 39.0,
     "equipaje1": 64.0,
     "equipaje2": 84.0
    },
    "limites": {
     "max_despegue": 1670,
     "max_rampa": 1675,
     "max_aterrizaje": 1670,
     "eq1": 120,
     "eq2": 40,
     "eq_total": 120,
     "comb_usable_gal": 24.5,
     "lb_gal": 6.0
    },
    "envolvente": {
     "fwd_bajo": 31.0,
     "peso_quiebre": 1350,
     "fwd_max": 32.65,
     "peso_max": 1670,
     "aft": 36.5
    },
    "formula_js": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}var e=[];if(!m)e.push('Elige la matricula');if(TW>1670)e.push('PESO > 1670 lb');if(g>24.5)e.push('COMBUSTIBLE > 24.5 gal');if(b1>120)e.push('EQUIPAJE 1 > 120 lb');if(b2>40)e.push('EQUIPAJE 2 > 40 lb');if(b1+b2>120)e.push('EQUIPAJE TOTAL > 120 lb');if(m&&TW>0&&(CG<FWD||CG>36.5))e.push('CG FUERA ('+FWD.toFixed(2)+' - 36.5)');if(e.length==0){event.value='DENTRO DE LIMITES  (CG '+f2(CG)+' in)';event.target.textColor=color.black;event.target.fillColor=['RGB',0.75,0.93,0.78];}else{event.value=e.join(' - ');event.target.textColor=color.white;event.target.fillColor=['RGB',0.78,0.15,0.12];}",
    "campos_js": {
     "ew_w": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f1(ew):'';",
     "ew_a": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=m?f2(ea):'';",
     "ew_m": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f2(em):'';",
     "comb_w": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f1(fw):'';",
     "comb_m": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f2(fm):'';",
     "pil_w": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f1(pw):'';",
     "pil_m": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f2(pm):'';",
     "pas_w": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f1(xw):'';",
     "pas_m": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f2(xm):'';",
     "eq1_w": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f1(b1):'';",
     "eq1_m": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f2(b1m):'';",
     "eq2_w": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f1(b2):'';",
     "eq2_m": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f2(b2m):'';",
     "tot_w": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=TW>0?f1(TW):'';",
     "cg": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=TW>0?f2(CG):'';",
     "tot_m": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=TW>0?f2(TM):'';",
     "estado": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}var e=[];if(!m)e.push('Elige la matricula');if(TW>1670)e.push('PESO > 1670 lb');if(g>24.5)e.push('COMBUSTIBLE > 24.5 gal');if(b1>120)e.push('EQUIPAJE 1 > 120 lb');if(b2>40)e.push('EQUIPAJE 2 > 40 lb');if(b1+b2>120)e.push('EQUIPAJE TOTAL > 120 lb');if(m&&TW>0&&(CG<FWD||CG>36.5))e.push('CG FUERA ('+FWD.toFixed(2)+' - 36.5)');if(e.length==0){event.value='DENTRO DE LIMITES  (CG '+f2(CG)+' in)';event.target.textColor=color.black;event.target.fillColor=['RGB',0.75,0.93,0.78];}else{event.value=e.join(' - ');event.target.textColor=color.white;event.target.fillColor=['RGB',0.78,0.15,0.12];}",
     "fwd_txt": "var d=this;var MT={\"OB-2032\": [1205.55, 30.52], \"OB-2066\": [1182.85, 30.95]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046;var em=ew*ea/1000,fm=fw*42.0/1000,pm=pw*39.0/1000,xm=xw*39.0/1000,b1m=b1*64.0/1000,b2m=b2*84.0/1000;var TW=ew+fw+pw+xw+b1+b2,TM=em+fm+pm+xm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1350?31.0:31.0+(32.65-31.0)*(TW-1350)/(1670-1350);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=TW>0?('Limites de CG a este peso: '+FWD.toFixed(2)+' a 36.5 in   |   Max. despegue 1670 lb'):'';"
    },
    "limpiar_js": "this.resetForm([\"mat\",\"comb_gal\",\"pil_kg\",\"pas_kg\",\"eq1\",\"eq2\"]);",
    "notas": "<p>Pesos en kg se convierten × 2.2046. Combustible × 6 lb/gal (usable máx. 24.5 gal). Brazos: combustible 42 · asientos 39 · equipaje 1 64 · equipaje 2 84 in. Los cálculos funcionan en <b>Adobe Acrobat Reader</b> o PDF Expert (en la app Archivos no se calculan).</p>"
   },
   "xw_demo": 12,
   "orden": {
    "PRE": [
     "pyb",
     "pyb2",
     "wx",
     "nav",
     "vlim",
     "flujos",
     "perf",
     "perf2",
     "perf3",
     "perf4"
    ],
    "VUELO": [
     "b1",
     "b2",
     "b3",
     "n1",
     "atc",
     "n2",
     "n3",
     "n4",
     "atis",
     "n5",
     "n6"
    ],
    "EMERG": [
     "e0",
     "e1",
     "e2",
     "e2b",
     "e3",
     "e3b",
     "e4",
     "e5",
     "e6"
    ],
    "HERR": [
     "mas",
     "calc",
     "borrador",
     "maniobras",
     "minimos"
    ]
   },
   "qrc_velocidades": {
    "DEPARTURE": [
     [
      "Rotation",
      "50",
      "0"
     ],
     [
      "Best Angle Climb",
      "55",
      "0"
     ],
     [
      "Best Rate Climb",
      "67",
      "0"
     ]
    ],
    "CRUISE": [
     [
      "Economy",
      "85",
      "0",
      "2150 RPM",
      "4.7 GPH",
      "55%"
     ],
     [
      "Normal",
      "92",
      "0",
      "2300 RPM",
      "5.4 GPH",
      "65%"
     ],
     [
      "Maximum",
      "99",
      "0",
      "2450 RPM",
      "6.2 GPH",
      "75%"
     ]
    ],
    "ARRIVAL": [
     [
      "Approach",
      "70",
      "10 / 20",
      "1700 RPM (initially)"
     ],
     [
      "Short Final",
      "55",
      "30",
      "Idle - 1200 RPM"
     ]
    ],
    "NOTAS": [
     "Short field w/ obstacle: 10 flaps, climb 54 until clear",
     "Soft or short field w/o obstacle: 10 flaps",
     "The initiation and completion of all checklists shall be announced"
    ]
   },
   "emerg_velocidades": [
    [
     "Engine failure after takeoff",
     "60 KIAS"
    ],
    [
     "Maneuvering 1670 / 1500 / 1350 lb",
     "104 / 98 / 93 KIAS"
    ],
    [
     "Maximum Glide",
     "60 KIAS"
    ],
    [
     "Precautionary landing with power",
     "55 KIAS"
    ],
    [
     "Landing w/o power",
     "65 KIAS flaps UP  ·  60 KIAS flaps DOWN"
    ]
   ],
   "no_olvidar": [
    "SERENITY",
    "FLY THE PLANE",
    "ENSURE FIELD",
    "COMMUNICATE"
   ],
   "paginas": [
    {
     "id": "inicio",
     "grupo": "HERR",
     "titulo": "Cessna 152  ·  EFB",
     "corto": "Inicio",
     "sub": "OB-2032 · OB-2066  ·  ordenado según el uso en el vuelo",
     "fuente": null,
     "bloques": [
      {
       "tipo": "enlaces",
       "titulo": "1 · ANTES DEL VUELO",
       "items": [
        {
         "label": "PESO Y BALANCE",
         "pagina": "pyb"
        },
        {
         "label": "METAR DE LA RUTA",
         "pagina": "wx"
        },
        {
         "label": "NAVEGACIÓN",
         "pagina": "nav"
        },
        {
         "label": "VELOCIDADES",
         "pagina": "vlim"
        },
        {
         "label": "CALLOUTS / FLUJOS",
         "pagina": "flujos"
        },
        {
         "label": "PERFORMANCE",
         "pagina": "perf"
        }
       ],
       "nota": "se prepara en tierra"
      },
      {
       "tipo": "enlaces",
       "titulo": "2 · EN VUELO",
       "items": [
        {
         "label": "BRIEFINGS",
         "pagina": "b1"
        },
        {
         "label": "CHECKLIST NORMAL",
         "pagina": "n1"
        },
        {
         "label": "AUTORIZACIÓN ATC",
         "pagina": "atc"
        },
        {
         "label": "EMERGENCIAS",
         "pagina": "e0"
        },
        {
         "label": "CARTAS",
         "pagina": "cartas"
        },
        {
         "label": "ATIS / LLEGADA",
         "pagina": "atis"
        }
       ],
       "nota": "en orden de uso"
      },
      {
       "tipo": "enlaces",
       "titulo": "3 · HERRAMIENTAS Y RECORDATORIOS",
       "items": [
        {
         "label": "CALCULADORA",
         "pagina": "calc"
        },
        {
         "label": "BORRADOR",
         "pagina": "borrador"
        },
        {
         "label": "MANIOBRAS",
         "pagina": "maniobras"
        },
        {
         "label": "MÍNIMOS / DOCS",
         "pagina": "minimos"
        },
        {
         "label": "P&B REFERENCIA",
         "pagina": "pyb2"
        },
        {
         "label": "ÍNDICE COMPLETO",
         "pagina": "mas"
        }
       ]
      },
      {
       "tipo": "aviso",
       "titulo": "AVISO",
       "nivel": "rojo",
       "html": "<p><b>Ayuda de referencia personal.</b> No reemplaza al POH aprobado ni a la checklist oficial de la aeronave o de la escuela. Ante cualquier diferencia, manda el POH.</p><p>Fuentes: Quick Reference y Emergency Checklist C152 de ESPAC (aprobadas DGAC 05-11-2013), formulario de Peso y Balance ESPAC, POH Cessna 152 y notas propias del piloto. Revisar con el instructor antes de usarlo en vuelo.</p><p><b>Rev. 1 - 05 DIC 2026 (revisar con el instructor antes de usar en vuelo)</b></p>"
      }
     ]
    },
    {
     "id": "pyb",
     "grupo": "PRE",
     "titulo": "Peso y balance",
     "corto": "P&B cálculo",
     "sub": "Elige la matrícula y llena los campos amarillos",
     "fuente": null,
     "bloques": [
      {
       "tipo": "especial",
       "id": "pyb"
      },
      {
       "tipo": "campos",
       "campos": [
        {
         "k": "mat",
         "label": "Matrícula",
         "opciones": [
          "Elegir",
          "OB-2032",
          "OB-2066"
         ],
         "valor_inicial": "Elegir"
        }
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "Formulario",
       "cols": [
        "Concepto",
        "Dato",
        "Peso lb",
        "Brazo in",
        "Mom./1000"
       ],
       "filas": [
        [
         "Peso vacío",
         "",
         "campo_calculado:ew_w",
         "campo_calculado:ew_a",
         "campo_calculado:ew_m"
        ],
        [
         "Combustible (gal)",
         "entrada:comb_gal",
         "campo_calculado:comb_w",
         "42.0",
         "campo_calculado:comb_m"
        ],
        [
         "Piloto (kg)",
         "entrada:pil_kg",
         "campo_calculado:pil_w",
         "39.0",
         "campo_calculado:pil_m"
        ],
        [
         "Acompañante (kg)",
         "entrada:pas_kg",
         "campo_calculado:pas_w",
         "39.0",
         "campo_calculado:pas_m"
        ],
        [
         "Equipaje área 1 (lb)",
         "entrada:eq1",
         "campo_calculado:eq1_w",
         "64.0",
         "campo_calculado:eq1_m"
        ],
        [
         "Equipaje área 2 (lb)",
         "entrada:eq2",
         "campo_calculado:eq2_w",
         "84.0",
         "campo_calculado:eq2_m"
        ],
        [
         "TOTAL",
         "",
         "campo_calculado:tot_w",
         "campo_calculado:cg",
         "campo_calculado:tot_m"
        ]
       ],
       "nota": "Celdas «entrada:X» = campo editable X; «campo_calculado:X» = resultado del script X (ver pyb.campos_js). Bajo la columna Brazo de TOTAL va el CG: «↑ CG (in)»."
      },
      {
       "tipo": "campos",
       "titulo": "Resultado",
       "campos": [
        {
         "k": "estado",
         "label": "Estado (dentro / fuera de límites)",
         "calculado": true
        },
        {
         "k": "fwd_txt",
         "label": "Límites de CG a este peso",
         "calculado": true
        }
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>Pesos en kg se convierten × 2.2046. Combustible × 6 lb/gal (usable máx. 24.5 gal). Brazos: combustible 42 · asientos 39 · equipaje 1 64 · equipaje 2 84 in. Los cálculos funcionan en <b>Adobe Acrobat Reader</b> o PDF Expert (en la app Archivos no se calculan).</p>"
      },
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "Referencia y límites  »",
         "pagina": "pyb2"
        }
       ]
      }
     ]
    },
    {
     "id": "pyb2",
     "grupo": "PRE",
     "titulo": "Peso y balance · referencia",
     "corto": "P&B referencia",
     "sub": "Límites · pesos vacíos ESPAC",
     "fuente": "Fuente: formulario P&B ESPAC y tabla «Aeronaves» de la escuela.",
     "bloques": [
      {
       "tipo": "tabla",
       "titulo": "LÍMITES",
       "cols": [],
       "filas": [
        [
         "Max takeoff / landing",
         "1670 lb"
        ],
        [
         "Max ramp",
         "1675 lb"
        ],
        [
         "Equipaje área 1 (est. 50–76)",
         "120 lb máx"
        ],
        [
         "Equipaje área 2 (est. 76–94)",
         "40 lb máx"
        ],
        [
         "CG delantero (POH)",
         "31.0 in ≤1350 lb → 32.65 in a 1670 lb"
        ],
        [
         "CG trasero (POH)",
         "36.5 in"
        ],
        [
         "Brazos POH",
         "comb. 42 · asientos 39 · eq. 64 / 84"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "PESOS VACÍOS (tabla ESPAC)",
       "cols": [
        "Matrícula",
        "Peso (lb)",
        "Brazo (in)",
        "Momento/1000"
       ],
       "filas": [
        [
         "OB-1889",
         "1168.9",
         "30.16",
         "35.25"
        ],
        [
         "OB-2031",
         "1179.01",
         "29.98",
         "35.35"
        ],
        [
         "OB-2032",
         "1205.55",
         "30.52",
         "36.79"
        ],
        [
         "OB-2033",
         "1175.1",
         "29.74",
         "34.95"
        ],
        [
         "OB-2034",
         "1150.41",
         "30.11",
         "34.64"
        ],
        [
         "OB-2066",
         "1182.85",
         "30.95",
         "36.61"
        ],
        [
         "OB-2171",
         "1185.84",
         "30.19",
         "35.78"
        ]
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>Fuente: formulario P&amp;B ESPAC y tabla «Aeronaves» de la escuela.</p>"
      }
     ]
    },
    {
     "id": "wx",
     "grupo": "PRE",
     "titulo": "METAR de la ruta",
     "corto": "METAR ruta",
     "sub": "Ruta de hoy · AeroWeather · aviationweather.gov",
     "fuente": null,
     "bloques": [
      {
       "tipo": "especial",
       "id": "wx",
       "boton": "VER METAR Y TAF DE LA RUTA",
       "js_boton": "var s=String(this.getField('ruta_wx').value).toUpperCase().replace(/[^A-Z0-9]+/g,' ');var a=s.split(' '),ids=[];for(var i=0;i<a.length;i++){if(a[i].length==4)ids.push(a[i]);}if(ids.length==0){app.alert('Escribe al menos un codigo OACI, por ejemplo SPHI SPRU');}else{app.launchURL('https://aviationweather.gov/api/data/metar?ids='+ids.join(',')+'&taf=true&format=raw&hours=2',true);}"
      },
      {
       "tipo": "campos",
       "titulo": "RUTA DE HOY",
       "campos": [
        {
         "k": "ruta_wx",
         "label": "Escribe los OACI separados por espacio (ej.: SPHI SPRU) y toca el botón."
        }
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "Abre el texto crudo (METAR + TAF, últimas 2 h) en el navegador. Necesita internet y Acrobat Reader o PDF Expert."
      },
      {
       "tipo": "enlaces",
       "titulo": "POR AERÓDROMO",
       "nota": "enlace directo",
       "items": [
        {
         "icao": "SPHI",
         "label": "Abrir en AeroWeather",
         "url": "aeroweather://showLocation/icao=SPHI"
        },
        {
         "icao": "SPHI",
         "label": "METAR / TAF web",
         "url": "https://aviationweather.gov/api/data/metar?ids=SPHI&taf=true&format=raw&hours=2"
        },
        {
         "icao": "SPRU",
         "label": "Abrir en AeroWeather",
         "url": "aeroweather://showLocation/icao=SPRU"
        },
        {
         "icao": "SPRU",
         "label": "METAR / TAF web",
         "url": "https://aviationweather.gov/api/data/metar?ids=SPRU&taf=true&format=raw&hours=2"
        },
        {
         "icao": "SPJC",
         "label": "Abrir en AeroWeather",
         "url": "aeroweather://showLocation/icao=SPJC"
        },
        {
         "icao": "SPJC",
         "label": "METAR / TAF web",
         "url": "https://aviationweather.gov/api/data/metar?ids=SPJC&taf=true&format=raw&hours=2"
        },
        {
         "icao": "SPUR",
         "label": "Abrir en AeroWeather",
         "url": "aeroweather://showLocation/icao=SPUR"
        },
        {
         "icao": "SPUR",
         "label": "METAR / TAF web",
         "url": "https://aviationweather.gov/api/data/metar?ids=SPUR&taf=true&format=raw&hours=2"
        },
        {
         "icao": "SPQU",
         "label": "Abrir en AeroWeather",
         "url": "aeroweather://showLocation/icao=SPQU"
        },
        {
         "icao": "SPQU",
         "label": "METAR / TAF web",
         "url": "https://aviationweather.gov/api/data/metar?ids=SPQU&taf=true&format=raw&hours=2"
        },
        {
         "icao": "SPZO",
         "label": "Abrir en AeroWeather",
         "url": "aeroweather://showLocation/icao=SPZO"
        },
        {
         "icao": "SPZO",
         "label": "METAR / TAF web",
         "url": "https://aviationweather.gov/api/data/metar?ids=SPZO&taf=true&format=raw&hours=2"
        }
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>«Abrir en AeroWeather» usa el enlace propio de la app (aeroweather://), así que necesita AeroWeather instalada (la versión Lite usa otro enlace). La información es de ayuda: el briefing oficial sigue siendo el de CORPAC / ATS.</p>"
      }
     ]
    },
    {
     "id": "nav",
     "grupo": "PRE",
     "titulo": "Navegación",
     "corto": "Navegación",
     "sub": "Distancias y tiempos C152 (80 kt ≈ 1.3 NM/min)",
     "fuente": null,
     "bloques": [
      {
       "tipo": "tabla",
       "cols": [
        "Tramo",
        "NM",
        "C152"
       ],
       "filas": [
        [
         "Trujillo – Pacasmayo",
         "49",
         "38 min"
        ],
        [
         "Pacasmayo – Chiclayo",
         "40",
         "31 min"
        ],
        [
         "Pacasmayo – Puémape",
         "6",
         "4.5 min"
        ],
        [
         "Pacasmayo – Chicama",
         "18",
         "14 min"
        ],
        [
         "Pacasmayo – Cherrepe",
         "16",
         "13 min"
        ],
        [
         "Pacasmayo – San Pedro de Lloc",
         "5",
         "4 min"
        ],
        [
         "Trujillo – Puerto Chicama",
         "30",
         "23 min"
        ],
        [
         "Trujillo – Puémape",
         "42",
         "32 min"
        ],
        [
         "Chiclayo – Cherrepe",
         "24",
         "18 min"
        ],
        [
         "Chiclayo – Eten",
         "8",
         "6 min"
        ],
        [
         "SPRU – Salaverry",
         "12",
         "10 min"
        ],
        [
         "SPRU – IF",
         "12",
         "10 min"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "RUMBOS Y COMBUSTIBLE (C152, 80 kt)",
       "cols": [
        "Ruta",
        "TC",
        "Tiempo",
        "5.5 GPH",
        "6.0 GPH"
       ],
       "filas": [
        [
         "SPYO → SPRU",
         "145°",
         "38 min",
         "3.5 gal",
         "3.8 gal"
        ],
        [
         "SPRU → SPYO",
         "325°",
         "38 min",
         "",
         ""
        ],
        [
         "SPHI → SPYO",
         "157°",
         "31 min",
         "2.9 gal",
         "3.1 gal"
        ]
       ]
      },
      {
       "tipo": "texto",
       "html": "<p>Ida y vuelta Trujillo: 7.0 gal (5.5 GPH) · 7.6 gal (6.0 GPH). Ida y vuelta Chiclayo: 5.8 / 6.2 gal. W = por el mar · E = por tierra.</p>"
      }
     ]
    },
    {
     "id": "vlim",
     "grupo": "PRE",
     "titulo": "Velocidades y límites",
     "corto": "Velocidades",
     "sub": "Cessna 152 · O-235 · 108 BHP",
     "fuente": null,
     "bloques": [
      {
       "tipo": "tabla",
       "titulo": "VELOCIDADES (KIAS)",
       "cols": [],
       "filas": [
        [
         "Vr (lift nose wheel)",
         "50"
        ],
        [
         "Vx",
         "55"
        ],
        [
         "Vy",
         "67"
        ],
        [
         "V glide",
         "60"
        ],
        [
         "Vs (clean)",
         "40"
        ],
        [
         "Vso",
         "35"
        ],
        [
         "Vfe (10° – 30°)",
         "85"
        ],
        [
         "Vno",
         "111"
        ],
        [
         "Vne",
         "149"
        ],
        [
         "V approach",
         "70"
        ],
        [
         "V short final",
         "55"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "VELOCIDAD DE MANIOBRA (Va)",
       "cols": [
        "Peso",
        "Va"
       ],
       "filas": [
        [
         "1670 lb",
         "104 KIAS"
        ],
        [
         "1500 lb",
         "98 KIAS"
        ],
        [
         "1350 lb",
         "93 KIAS"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "PESOS Y COMBUSTIBLE",
       "cols": [],
       "filas": [
        [
         "Max ramp weight",
         "1675 lb"
        ],
        [
         "Max takeoff / landing",
         "1670 lb"
        ],
        [
         "Combustible total / usable",
         "26 / 24.5 gal"
        ],
        [
         "Consumo de referencia",
         "6 GPH"
        ],
        [
         "Viento cruzado demostrado",
         "12 kt (no es limitación)"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "MOTOR Y SISTEMAS",
       "cols": [],
       "filas": [
        [
         "Motor",
         "O-235-N2C · 108 BHP · 2550 RPM"
        ],
        [
         "Aceite",
         "cárter 6 qt (7 con filtro) · mín. 4"
        ],
        [
         "Temp. aceite",
         "verde 100–245 °F · máx 245"
        ],
        [
         "Presión aceite",
         "verde 60–90 · 25 mín · 115 máx"
        ],
        [
         "Magnetos (1700 RPM)",
         "125 RPM máx · 50 dif."
        ],
        [
         "Estática full throttle",
         "2280 – 2380 RPM"
        ],
        [
         "Succión",
         "4.5 – 5.4 inHg"
        ],
        [
         "Eléctrico",
         "28 V DC · alternador 60 A · bat. 24 V"
        ],
        [
         "Techo de servicio",
         "14,700 ft"
        ],
        [
         "Llantas",
         "nariz 30 psi · princ. 29 psi (15x6.00-6)"
        ]
       ]
      }
     ]
    },
    {
     "id": "flujos",
     "grupo": "PRE",
     "titulo": "Callouts y flujos",
     "corto": "Callouts",
     "sub": "Notas del piloto",
     "fuente": null,
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "1 · DESPEGUE",
       "items": [
        [
         "Take Off Power Set",
         ""
        ],
        [
         "Engine Readings Green",
         ""
        ],
        [
         "Airspeed Alive",
         ""
        ],
        [
         "VR (50 KIAS)",
         ""
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "2 · 500 ft o altura de seguridad",
       "items": [
        [
         "Throttle",
         "SET"
        ],
        [
         "Mixture",
         "RICH"
        ],
        [
         "Flaps",
         "UP"
        ],
        [
         "Airspeed",
         "VY 67"
        ],
        [
         "Engine Readings",
         "GREEN"
        ],
        [
         "Landing Lights",
         "OFF"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "3 · 1000 ft antes de la altitud de crucero / de nivelación",
       "items": [
        [
         "Callout",
         "\"1000 TO GO\""
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "4 · DESCENSO",
       "items": [
        [
         "Mixture",
         "RICH"
        ],
        [
         "Throttle",
         "REDUCE"
        ],
        [
         "Carb Heat",
         "ON"
        ],
        [
         "Power",
         "SET"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "5 · BEFORE LANDING",
       "items": [
        [
         "Mixture",
         "RICH"
        ],
        [
         "Throttle",
         "REDUCED"
        ],
        [
         "Carb Heat",
         "ON"
        ],
        [
         "Landing Light",
         "ON"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "PERFIL DE FLAPS",
       "cols": [
        "Aproximación",
        "Punto",
        "Flaps"
       ],
       "filas": [
        [
         "VFR directa",
         "1500 ft",
         "10°"
        ],
        [
         "VFR directa",
         "1000 ft",
         "20°"
        ],
        [
         "VFR directa",
         "500 ft",
         "30°"
        ],
        [
         "VOR / ILS",
         "FAF",
         "10°"
        ],
        [
         "VOR / ILS",
         "2 NM antes",
         "20°"
        ]
       ]
      }
     ]
    },
    {
     "id": "perf",
     "grupo": "PRE",
     "titulo": "Despegue pista corta",
     "corto": "Perf. despegue",
     "sub": "POH fig. 5-5 · flaps 10 · 1670 lb · asfalto seco · viento 0",
     "fuente": null,
     "bloques": [
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>Carrera en tierra / total sobre 50 ft (pies). Despegue a 50 KIAS, 54 KIAS a 50 ft.</p>"
      },
      {
       "tipo": "tabla",
       "cols": [
        "Alt. presión",
        "0 °C",
        "10 °C",
        "20 °C",
        "30 °C",
        "40 °C"
       ],
       "filas": [
        [
         "SL",
         "640/1190",
         "695/1290",
         "755/1390",
         "810/1495",
         "875/1605"
        ],
        [
         "1000",
         "705/1310",
         "765/1420",
         "825/1530",
         "890/1645",
         "960/1770"
        ],
        [
         "2000",
         "775/1445",
         "840/1565",
         "910/1690",
         "980/1820",
         "1055/1960"
        ],
        [
         "3000",
         "855/1600",
         "925/1730",
         "1000/1870",
         "1080/2020",
         "1165/2185"
        ],
        [
         "4000",
         "940/1775",
         "1020/1920",
         "1100/2080",
         "1190/2250",
         "1285/2440"
        ],
        [
         "5000",
         "1040/1970",
         "1125/2140",
         "1215/2320",
         "1315/2525",
         "1420/2750"
        ],
        [
         "6000",
         "1145/2200",
         "1245/2395",
         "1345/2610",
         "1455/2855",
         "1570/3125"
        ],
        [
         "7000",
         "1270/2470",
         "1375/2705",
         "1490/2960",
         "1615/3255",
         "1745/3590"
        ],
        [
         "8000",
         "1405/2800",
         "1525/3080",
         "1655/3395",
         "1795/3765",
         "1940/4195"
        ]
       ]
      },
      {
       "tipo": "texto",
       "html": "<ul><li>Restar 10 % por cada 9 kt de viento de frente.</li><li>Viento de cola hasta 10 kt: sumar 10 % por cada 2 kt.</li><li>Pasto seco: sumar 15 % de la carrera en tierra.</li><li>Sobre 3000 ft de elevación: empobrecer para máx. RPM en estática a full throttle.</li></ul>"
      },
      {
       "tipo": "texto",
       "html": "<p><b>Nivel del mar, 15 °C:</b> 725 ft carrera · 1340 ft sobre 50 ft.</p>"
      }
     ]
    },
    {
     "id": "perf2",
     "grupo": "PRE",
     "titulo": "Aterrizaje pista corta",
     "corto": "Perf. aterrizaje",
     "sub": "POH fig. 5-11 · flaps 30 · sin potencia · frenado máx.",
     "fuente": null,
     "bloques": [
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>Carrera en tierra / total sobre 50 ft (pies). 54 KIAS a 50 ft.</p>"
      },
      {
       "tipo": "tabla",
       "cols": [
        "Alt. presión",
        "0 °C",
        "10 °C",
        "20 °C",
        "30 °C",
        "40 °C"
       ],
       "filas": [
        [
         "SL",
         "450/1160",
         "465/1185",
         "485/1215",
         "500/1240",
         "515/1265"
        ],
        [
         "1000",
         "465/1185",
         "485/1215",
         "500/1240",
         "520/1270",
         "535/1295"
        ],
        [
         "2000",
         "485/1215",
         "500/1240",
         "520/1270",
         "535/1300",
         "555/1330"
        ],
        [
         "3000",
         "500/1240",
         "520/1275",
         "540/1305",
         "560/1335",
         "575/1360"
        ],
        [
         "4000",
         "520/1275",
         "540/1305",
         "560/1335",
         "580/1370",
         "600/1400"
        ],
        [
         "5000",
         "540/1305",
         "560/1335",
         "580/1370",
         "600/1400",
         "620/1435"
        ],
        [
         "6000",
         "560/1340",
         "580/1370",
         "605/1410",
         "625/1440",
         "645/1475"
        ],
        [
         "7000",
         "585/1375",
         "605/1410",
         "625/1440",
         "650/1480",
         "670/1515"
        ],
        [
         "8000",
         "605/1410",
         "630/1450",
         "650/1480",
         "675/1520",
         "695/1555"
        ]
       ]
      },
      {
       "tipo": "texto",
       "html": "<ul><li>Restar 10 % por cada 9 kt de viento de frente.</li><li>Viento de cola hasta 10 kt: sumar 10 % por cada 2 kt.</li><li>Pasto seco: sumar 45 % de la carrera en tierra.</li><li>Sin flaps: aproximación +7 KIAS y 35 % más de distancia.</li></ul>"
      },
      {
       "tipo": "texto",
       "html": "<p><b>Nivel del mar, 15 °C:</b> 475 ft carrera · 1200 ft sobre 50 ft.</p>"
      }
     ]
    },
    {
     "id": "perf3",
     "grupo": "PRE",
     "titulo": "Ascenso y crucero",
     "corto": "Ascenso/crucero",
     "sub": "POH fig. 5-6, 5-7, 5-8 · 1670 lb",
     "fuente": null,
     "bloques": [
      {
       "tipo": "tabla",
       "titulo": "ASCENSO: TIEMPO, COMBUSTIBLE Y DISTANCIA (desde nivel del mar)",
       "cols": [
        "Alt.",
        "°C",
        "KIAS",
        "fpm",
        "min",
        "gal",
        "NM"
       ],
       "filas": [
        [
         "1000",
         "13",
         "66",
         "675",
         "1",
         "0.2",
         "2"
        ],
        [
         "2000",
         "11",
         "66",
         "630",
         "3",
         "0.4",
         "3"
        ],
        [
         "3000",
         "9",
         "65",
         "590",
         "5",
         "0.7",
         "5"
        ],
        [
         "4000",
         "7",
         "65",
         "550",
         "6",
         "0.9",
         "7"
        ],
        [
         "5000",
         "5",
         "64",
         "505",
         "8",
         "1.2",
         "9"
        ],
        [
         "6000",
         "3",
         "63",
         "465",
         "10",
         "1.4",
         "12"
        ],
        [
         "7000",
         "1",
         "63",
         "425",
         "13",
         "1.7",
         "14"
        ],
        [
         "8000",
         "-1",
         "62",
         "380",
         "15",
         "2.0",
         "17"
        ]
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>+0.8 gal por arranque, rodaje y despegue · +10 % por cada 10 °C sobre estándar · empobrecer sobre 3000 ft.</p>"
      },
      {
       "tipo": "tabla",
       "titulo": "CRUCERO · temp. estándar · %BHP / KTAS / GPH",
       "cols": [
        "RPM",
        "2000 ft",
        "4000 ft",
        "6000 ft"
       ],
       "filas": [
        [
         "2500",
         "—",
         "—",
         "78 / 106 / 6.4"
        ],
        [
         "2450",
         "—",
         "78 / 104 / 6.4",
         "—"
        ],
        [
         "2400",
         "77 / 102 / 6.3",
         "74 / 101 / 6.0",
         "70 / 101 / 5.8"
        ],
        [
         "2300",
         "69 / 97 / 5.7",
         "66 / 97 / 5.5",
         "63 / 96 / 5.2"
        ],
        [
         "2200",
         "62 / 92 / 5.1",
         "59 / 91 / 4.9",
         "56 / 90 / 4.7"
        ],
        [
         "2100",
         "55 / 87 / 4.7",
         "52 / 86 / 4.5",
         "49 / 84 / 4.4"
        ],
        [
         "2000",
         "48 / 81 / 4.3",
         "—",
         "—"
        ]
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>Velocidades con carenados (≈ +2 kt). Mezcla empobrecida recomendada.</p>"
      }
     ]
    },
    {
     "id": "perf4",
     "grupo": "PRE",
     "titulo": "Régimen de ascenso · QRC",
     "corto": "Régimen · QRC",
     "sub": "POH fig. 5-6 · tabla del QRC ESPAC",
     "fuente": null,
     "bloques": [
      {
       "tipo": "tabla",
       "titulo": "RÉGIMEN MÁXIMO DE ASCENSO (fpm) · flaps up · full throttle",
       "cols": [
        "Alt.",
        "KIAS",
        "−20 °C",
        "0 °C",
        "20 °C",
        "40 °C"
       ],
       "filas": [
        [
         "SL",
         "67",
         "835",
         "765",
         "700",
         "630"
        ],
        [
         "2000",
         "66",
         "735",
         "670",
         "600",
         "535"
        ],
        [
         "4000",
         "65",
         "635",
         "570",
         "505",
         "445"
        ],
        [
         "6000",
         "63",
         "535",
         "475",
         "415",
         "355"
        ],
        [
         "8000",
         "62",
         "440",
         "380",
         "320",
         "265"
        ],
        [
         "10000",
         "61",
         "340",
         "285",
         "230",
         "175"
        ],
        [
         "12000",
         "60",
         "245",
         "190",
         "135",
         "85"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "CRUCERO (QRC)",
       "cols": [
        "",
        "KIAS",
        "RPM",
        "GPH",
        "Potencia"
       ],
       "filas": [
        [
         "Economy",
         "85",
         "2150",
         "4.7",
         "55%"
        ],
        [
         "Normal",
         "92",
         "2300",
         "5.4",
         "65%"
        ],
        [
         "Maximum",
         "99",
         "2450",
         "6.2",
         "75%"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "SALIDA Y LLEGADA (QRC)",
       "cols": [
        "",
        "KIAS",
        "Flaps"
       ],
       "filas": [
        [
         "Rotation",
         "50",
         "0"
        ],
        [
         "Best Angle Climb",
         "55",
         "0"
        ],
        [
         "Best Rate Climb",
         "67",
         "0"
        ],
        [
         "Approach",
         "70",
         "10 / 20"
        ],
        [
         "Short Final",
         "55",
         "30"
        ]
       ]
      },
      {
       "tipo": "texto",
       "html": "<ul><li>Short field w/ obstacle: 10 flaps, climb 54 until clear</li><li>Soft or short field w/o obstacle: 10 flaps</li><li>Approach: 1700 RPM (initially) · Short final: idle – 1200 RPM</li></ul>"
      }
     ]
    },
    {
     "id": "b1",
     "grupo": "VUELO",
     "titulo": "Cockpit briefing",
     "corto": "Cockpit brief.",
     "sub": "Antes del arranque",
     "fuente": null,
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "COCKPIT BRIEFING",
       "items": [
        [
         "Prevuelo y documentación",
         "Walk around · mantenimiento · documentos · licencias y apto médico"
        ],
        [
         "Combustible",
         "Tiempo de vuelo estimado (PV) · autonomía"
        ],
        [
         "Meteorología",
         "VFR/IFR · viento cruzado y componente máx. · pista en uso · mínimos"
        ],
        [
         "Plan de vuelo",
         "Zona de trabajo · altitud"
        ],
        [
         "NOTAM",
         "Salida, llegada y alternos"
        ],
        [
         "Altitud de presión y densidad",
         "Cálculos previos al vuelo"
        ],
        [
         "Peso de despegue, aterrizaje y CG",
         "Límites operacionales"
        ],
        [
         "PF / PM",
         "PF: alumno piloto · PM: instructor"
        ],
        [
         "Trabajo en equipo",
         "Comunicar dudas, ambos alerta"
        ],
        [
         "Comunicación efectiva",
         "\"You have controls\" · \"I have communications\""
        ],
        [
         "Altitud mínima",
         "Determinar altitud de crucero"
        ],
        [
         "Terreno y obstáculos",
         "Zona de trabajo y obstáculos"
        ]
       ]
      }
     ]
    },
    {
     "id": "b2",
     "grupo": "VUELO",
     "titulo": "Before takeoff briefing",
     "corto": "Takeoff brief.",
     "sub": "Viento · pista · procedimientos · emergencias",
     "fuente": null,
     "bloques": [
      {
       "tipo": "campos",
       "campos": [
        {
         "k": "b2_pista",
         "label": "Pista / viento"
        },
        {
         "k": "b2_qnh",
         "label": "QNH / transponder"
        },
        {
         "k": "b2_rumbo",
         "label": "Rumbo y altura segura"
        }
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "PISTAS",
       "cols": [
        "Aeródromo",
        "Pista (dimensiones)"
       ],
       "filas": [
        [
         "SPYO Pacasmayo",
         "1000 m × 18 m"
        ],
        [
         "SPRU Trujillo",
         "3024 m × 45 m"
        ],
        [
         "SPHI Chiclayo",
         "2519 m × 45 m"
        ]
       ]
      },
      {
       "tipo": "texto",
       "titulo": "NORMAL",
       "html": "<p>Vr 50 · Vy 67 · flujo y checklist a 300 ft AGL · altura de seguridad y rumbo · checklist de 1000 ft AGL.</p>"
      },
      {
       "tipo": "aviso",
       "titulo": "EMERGENCIAS DE DESPEGUE",
       "nivel": "rojo",
       "html": "<p><b>1. En la carrera de despegue:</b> Throttle IDLE · Mixture IDLE CUT-OFF · Frenos.</p><p><b>2. En el aire, debajo de la altura de seguridad (pista remanente):</b> Throttle IDLE · Mixture IDLE CUT-OFF · Full flaps · V glide.</p><p><b>3. Encima de la altura de seguridad (sin pista):</b> V glide · Mixture y Throttle IDLE · IGN OFF · viraje a la zona libre elegida.</p><p>Quién tiene los mandos y quién el extintor · salidas de emergencia · se evacúa al oír <b>EVACUAR</b>, hacia atrás.</p>"
      },
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "Ver Engine Failure (checklist)",
         "pagina": "e1"
        }
       ]
      }
     ]
    },
    {
     "id": "b3",
     "grupo": "VUELO",
     "titulo": "Approach briefing",
     "corto": "Approach brief.",
     "sub": "Antes del descenso",
     "fuente": null,
     "bloques": [
      {
       "tipo": "campos",
       "campos": [
        {
         "k": "b3_atis",
         "label": "ATIS / QNH"
        },
        {
         "k": "b3_pista",
         "label": "Pista / NOTAM"
        },
        {
         "k": "b3_tod",
         "label": "TOD"
        },
        {
         "k": "b3_frec",
         "label": "Frecuencias"
        },
        {
         "k": "b3_frust",
         "label": "Frustrada",
         "multi": true
        },
        {
         "k": "b3_alt",
         "label": "Alterno / comb."
        }
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "PUNTOS DEL BRIEFING",
       "items": [
        [
         "Carta de aproximación: se lee de arriba abajo, de izquierda a derecha",
         ""
        ],
        [
         "Carta de aeródromo",
         ""
        ],
        [
         "Aproximación frustrada",
         ""
        ],
        [
         "Estabilizado: VFR 500 ft · IFR 1000 ft",
         ""
        ],
        [
         "Uso de la automatización",
         ""
        ],
        [
         "Comunicaciones",
         ""
        ],
        [
         "Aeródromo alterno",
         ""
        ],
        [
         "Estado del combustible",
         ""
        ],
        [
         "¿Preguntas?",
         ""
        ]
       ]
      }
     ]
    },
    {
     "id": "n1",
     "grupo": "VUELO",
     "titulo": "Antes del arranque",
     "corto": "Arranque",
     "sub": "1 / 6  ·  Before starting · Starting engine",
     "fuente": "Quick Reference Checklist C152, ESPAC, aprobada DGAC 05-11-2013",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "BEFORE STARTING ENGINE",
       "items": [
        [
         "Preflight Inspection",
         "COMPLETED"
        ],
        [
         "Passenger Briefing",
         "COMPLETED"
        ],
        [
         "Crew Briefing",
         "COMPLETED"
        ],
        [
         "Seatbelts / Harness",
         "ADJUST & LOCK"
        ],
        [
         "Airport Diagram",
         "REVIEWED"
        ],
        [
         "Brakes",
         "TEST & SET"
        ],
        [
         "Electrical Equipment",
         "OFF"
        ],
        [
         "Radios",
         "OFF"
        ],
        [
         "Avionics Switches",
         "OFF"
        ],
        [
         "Circuit Breakers",
         "CHECK IN"
        ],
        [
         "Fuel Shutoff",
         "ON"
        ],
        [
         "Beacon",
         "ON"
        ],
        [
         "Parking Brake",
         "SET"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "STARTING ENGINE",
       "items": [
        [
         "Prime",
         "AS REQUIRED"
        ],
        [
         "Carburetor Heat",
         "COLD"
        ],
        [
         "Throttle",
         "OPEN 1/2 INCH"
        ],
        [
         "Mixture",
         "RICH"
        ],
        [
         "Propeller Area",
         "CLEAR"
        ],
        [
         "Master Switch",
         "ON"
        ],
        [
         "Ignition Switch",
         "START"
        ],
        [
         "Throttle",
         "ADJUST 1000 RPM"
        ],
        [
         "Oil Pressure",
         "CHECK"
        ],
        [
         "Starter",
         "BOTH"
        ],
        [
         "Nav Lights",
         "AS REQUIRED"
        ],
        [
         "Radios",
         "ON"
        ],
        [
         "Flaps",
         "RETRACT"
        ]
       ]
      }
     ]
    },
    {
     "id": "atc",
     "grupo": "VUELO",
     "titulo": "Autorización ATC",
     "corto": "Autorización ATC",
     "sub": "Lápiz, o tocar la caja y escribir con el teclado",
     "fuente": null,
     "bloques": [
      {
       "tipo": "especial",
       "id": "atc"
      },
      {
       "tipo": "texto",
       "html": "<p><b>Ejemplo:</b> «Autorizado nav SPHI, salida posterior, a la altura de seguridad viraje por derecha, 2500 ft, pista 20, transponder 2323».</p>"
      },
      {
       "tipo": "campos",
       "campos": [
        {
         "k": "atc_limite",
         "label": "AUTORIZADO A  (límite / destino)",
         "nota": "NAV · LOCAL · RUTA"
        },
        {
         "k": "atc_salida",
         "label": "SALIDA",
         "opciones": [
          "POST.",
          "DIRECTA",
          "OTRA"
         ]
        },
        {
         "k": "atc_viraje",
         "label": "A ALTURA SEGURIDAD VIRAJE",
         "opciones": [
          "IZQ",
          "DER"
         ]
        },
        {
         "k": "atc_alt",
         "label": "ALTITUD",
         "nota": "ft"
        },
        {
         "k": "atc_pista",
         "label": "PISTA"
        },
        {
         "label": "TRANSPONDER",
         "k": "atc_xpdr",
         "maxlen": 4
        },
        {
         "k": "atc_freq",
         "label": "FRECUENCIA SALIDA / CONTACTO"
        },
        {
         "k": "atc_qnh",
         "label": "QNH"
        },
        {
         "k": "atc_hora",
         "label": "HORA / OTRAS"
        },
        {
         "k": "atc_notas",
         "label": "NOTAS / ENMIENDAS",
         "multi": true
        }
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "Colación: límite · salida · altitud · pista · transponder · (frecuencia · QNH)"
      }
     ]
    },
    {
     "id": "n2",
     "grupo": "VUELO",
     "titulo": "Rodaje",
     "corto": "Rodaje",
     "sub": "2 / 6  ·  Before taxi · Taxi",
     "fuente": "Quick Reference Checklist C152, ESPAC, aprobada DGAC 05-11-2013",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "BEFORE TAXI",
       "items": [
        [
         "Avionics Switch",
         "ON"
        ],
        [
         "Intercom & Radios",
         "ON"
        ],
        [
         "Transponder",
         "STAND BY"
        ],
        [
         "Clearance",
         "OBTAIN"
        ],
        [
         "Chocks",
         "REMOVE"
        ],
        [
         "Taxi Light",
         "ON"
        ],
        [
         "Area",
         "CLEAR"
        ],
        [
         "Parking Brake",
         "RELEASED"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "TAXI",
       "items": [
        [
         "Brakes",
         "RELEASE & TEST"
        ],
        [
         "Taxi Light",
         "AS REQUIRED"
        ],
        [
         "Flight Controls",
         "SET FOR WIND"
        ],
        [
         "Turn Coordinator",
         "CHECK"
        ],
        [
         "Att & Hdg Ind.",
         "CHECK"
        ]
       ]
      },
      {
       "tipo": "texto",
       "titulo": "RECORDATORIO",
       "html": "<p>Iniciar y terminar cada checklist en voz alta (<i>\"Before taxi checklist… completed\"</i>).</p>"
      },
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "Anotar autorización ATC",
         "pagina": "atc"
        },
        {
         "label": "METAR de la ruta",
         "pagina": "wx"
        }
       ]
      }
     ]
    },
    {
     "id": "n3",
     "grupo": "VUELO",
     "titulo": "Antes del despegue",
     "corto": "Run-up",
     "sub": "3 / 6  ·  Before takeoff (run-up)",
     "fuente": "Quick Reference Checklist C152, ESPAC, aprobada DGAC 05-11-2013",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "BEFORE TAKEOFF",
       "items": [
        [
         "Parking Brake",
         "SET"
        ],
        [
         "Seatbelts / Harness",
         "CHECK SECURE"
        ],
        [
         "Cabin Doors",
         "CLOSE"
        ],
        [
         "Flight Controls",
         "FREE & CORRECT"
        ],
        [
         "Flight Instruments",
         "CHECK & SET"
        ],
        [
         "Fuel Quantity",
         "CHECK"
        ],
        [
         "Fuel Shutoff Valve",
         "CHECK ON"
        ],
        [
         "Mixture",
         "RICH"
        ],
        [
         "Elevator Trim",
         "SET FOR T/O"
        ],
        [
         "Throttle",
         "1700 RPM"
        ],
        [
         "Magnetos (125/50)",
         "CHECK"
        ],
        [
         "Carburetor Heat",
         "CHECK DROP"
        ],
        [
         "Suction Gauge",
         "CHECK"
        ],
        [
         "Engine Instruments",
         "CHECK"
        ],
        [
         "Throttle",
         "1000 RPM OR LESS"
        ],
        [
         "Throttle Friction",
         "ADJUST"
        ],
        [
         "Clearance",
         "OBTAIN"
        ],
        [
         "Ldg / Strobe Lights",
         "AS DESIRED"
        ],
        [
         "Radios & Avionics",
         "SET"
        ],
        [
         "Wing Flaps",
         "SET"
        ],
        [
         "Before T/O Briefing",
         "COMPLETED"
        ],
        [
         "Brakes",
         "RELEASE"
        ]
       ]
      },
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "Abrir Before Takeoff Briefing",
         "pagina": "b2"
        }
       ]
      }
     ]
    },
    {
     "id": "n4",
     "grupo": "VUELO",
     "titulo": "Despegue y ascenso",
     "corto": "Despegue",
     "sub": "4 / 6  ·  Normal T/O · Short field T/O · Enroute climb",
     "fuente": "Quick Reference Checklist C152, ESPAC, aprobada DGAC 05-11-2013",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "NORMAL TAKEOFF",
       "items": [
        [
         "Flaps",
         "0 - 10"
        ],
        [
         "Carburetor Heat",
         "COLD"
        ],
        [
         "Transponder",
         "ALT AS REQUIRED"
        ],
        [
         "Throttle",
         "FULL OPEN"
        ],
        [
         "Elevator Control",
         "LIFT NOSEWHEEL"
        ],
        [
         "Climb Speed",
         "65 - 75"
        ],
        [
         "Landing Light",
         "ON"
        ]
       ],
       "nota": "Vr 50  ·  Vx 55  ·  Vy 67"
      },
      {
       "tipo": "checklist",
       "titulo": "SHORT FIELD TAKEOFF",
       "items": [
        [
         "Wing Flaps",
         "10"
        ],
        [
         "Carburetor Heat",
         "COLD"
        ],
        [
         "Brakes",
         "APPLY"
        ],
        [
         "Throttle",
         "FULL OPEN"
        ],
        [
         "Mixture",
         "RICH"
        ],
        [
         "Brakes",
         "RELEASE"
        ],
        [
         "Elevator Control",
         "TAIL LOW"
        ],
        [
         "Climb Speed",
         "54 KIAS"
        ],
        [
         "Wing Flaps",
         "RETRACT AT 60 KIAS"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "ENROUTE CLIMB",
       "items": [
        [
         "Airspeed",
         "70 - 80 KIAS"
        ],
        [
         "Throttle",
         "FULL OPEN"
        ],
        [
         "Mixture",
         "RICH BELOW 3,000 FT"
        ]
       ]
      }
     ]
    },
    {
     "id": "atis",
     "grupo": "VUELO",
     "titulo": "ATIS / llegada",
     "corto": "ATIS / llegada",
     "sub": "Lápiz, o tocar la caja y escribir con el teclado",
     "fuente": null,
     "bloques": [
      {
       "tipo": "especial",
       "id": "atis"
      },
      {
       "tipo": "campos",
       "titulo": "ATIS / METAR DE DESTINO",
       "campos": [
        {
         "k": "atis_info",
         "label": "INFORMACIÓN"
        },
        {
         "k": "atis_hora",
         "label": "HORA"
        },
        {
         "k": "atis_viento",
         "label": "VIENTO"
        },
        {
         "k": "atis_vis",
         "label": "VISIBILIDAD"
        },
        {
         "k": "atis_nubes",
         "label": "NUBES"
        },
        {
         "k": "atis_temp",
         "label": "TEMP / ROCÍO"
        },
        {
         "k": "atis_qnh",
         "label": "QNH"
        },
        {
         "k": "atis_pista",
         "label": "PISTA EN USO"
        }
       ]
      },
      {
       "tipo": "campos",
       "titulo": "INSTRUCCIONES DE LLEGADA",
       "campos": [
        {
         "k": "atis_reportar",
         "label": "REPORTAR / INGRESAR POR"
        },
        {
         "k": "atis_circ",
         "label": "CIRCUITO",
         "opciones": [
          "IZQ",
          "DER"
         ]
        },
        {
         "k": "atis_tramo",
         "label": "TRAMO",
         "opciones": [
          "VIENTO",
          "BASE",
          "FINAL"
         ]
        },
        {
         "k": "atis_notas",
         "label": "NOTAS",
         "multi": true
        }
       ]
      }
     ]
    },
    {
     "id": "n5",
     "grupo": "VUELO",
     "titulo": "Crucero y llegada",
     "corto": "Crucero/llegada",
     "sub": "5 / 6  ·  Cruise · Descent · Before landing · Normal landing",
     "fuente": "Quick Reference Checklist C152, ESPAC, aprobada DGAC 05-11-2013",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "CRUISE",
       "items": [
        [
         "Power",
         "1900 - 2550 RPM"
        ],
        [
         "Elevator Trim",
         "ADJUST"
        ],
        [
         "Mixture",
         "LEAN"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "DESCENT",
       "items": [
        [
         "Carburetor Heat",
         "AS REQUIRED"
        ],
        [
         "Power",
         "AS DESIRED"
        ],
        [
         "Mixture",
         "ADJUST"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "BEFORE LANDING",
       "items": [
        [
         "Seatbelts / Harness",
         "ADJUST & LOCK"
        ],
        [
         "Mixture",
         "RICH"
        ],
        [
         "Carburetor Heat",
         "ON"
        ],
        [
         "Landing Light",
         "ON"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "NORMAL LANDING",
       "items": [
        [
         "Airspeed",
         "60 - 70 KIAS FLAPS UP"
        ],
        [
         "Wing Flaps",
         "AS DESIRED"
        ],
        [
         "Airspeed",
         "55 - 65 FLAPS DOWN"
        ],
        [
         "Touchdown",
         "MAIN WHEELS FIRST"
        ],
        [
         "Landing Roll",
         "LOWER NOSE WHEEL"
        ],
        [
         "Braking",
         "MINIMUM REQUIRED"
        ]
       ],
       "nota": "Approach 70  ·  Short final 55"
      }
     ]
    },
    {
     "id": "n6",
     "grupo": "VUELO",
     "titulo": "Aterrizaje y apagado",
     "corto": "Aterrizaje",
     "sub": "6 / 6  ·  Short field · Balked · After landing · Securing",
     "fuente": "Quick Reference Checklist C152, ESPAC, aprobada DGAC 05-11-2013",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "SHORT FIELD LANDING",
       "items": [
        [
         "Airspeed",
         "60 - 70 FLAPS UP"
        ],
        [
         "Wing Flaps",
         "30 BELOW 85 KIAS"
        ],
        [
         "Airspeed",
         "MAINTAIN 54 KIAS"
        ],
        [
         "Power",
         "IDLE"
        ],
        [
         "Touchdown",
         "MAIN WHEELS FIRST"
        ],
        [
         "Brakes",
         "APPLY HEAVILY"
        ],
        [
         "Wing Flaps",
         "RETRACT (SLOWLY)"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "BALKED LANDING",
       "items": [
        [
         "Throttle",
         "FULL OPEN"
        ],
        [
         "Carburetor Heat",
         "COLD"
        ],
        [
         "Wing Flaps",
         "RETRACT TO 20"
        ],
        [
         "Airspeed",
         "55 KIAS"
        ],
        [
         "Wing Flaps",
         "RETRACT (SLOWLY)"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "AFTER LANDING",
       "items": [
        [
         "Carburetor Heat",
         "COLD"
        ],
        [
         "Wing Flaps",
         "UP"
        ],
        [
         "Landing Light",
         "OFF"
        ],
        [
         "Strobe Lights",
         "OFF"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "SECURING AIRCRAFT",
       "items": [
        [
         "Parking Brake",
         "SET"
        ],
        [
         "Electrical Equipment",
         "OFF"
        ],
        [
         "Radios & Avionics",
         "OFF"
        ],
        [
         "Mixture",
         "IDLE CUT OFF"
        ],
        [
         "Ignition Switch",
         "OFF"
        ],
        [
         "Master Switch",
         "OFF"
        ],
        [
         "Control Lock",
         "INSTALL"
        ]
       ]
      }
     ]
    },
    {
     "id": "e0",
     "grupo": "EMERG",
     "titulo": "EMERGENCIAS",
     "corto": "Emergencias",
     "sub": "Emergency Checklist C152 · ESPAC",
     "fuente": "Emergency Checklist C152, ESPAC, aprobada DGAC 05-11-2013",
     "bloques": [
      {
       "tipo": "tabla",
       "titulo": "AIRSPEEDS FOR EMERGENCY",
       "cols": [],
       "filas": [
        [
         "Engine failure after takeoff",
         "60 KIAS"
        ],
        [
         "Maneuvering 1670 / 1500 / 1350 lb",
         "104 / 98 / 93 KIAS"
        ],
        [
         "Maximum Glide",
         "60 KIAS"
        ],
        [
         "Precautionary landing with power",
         "55 KIAS"
        ],
        [
         "Landing w/o power",
         "65 KIAS flaps UP  ·  60 KIAS flaps DOWN"
        ]
       ]
      },
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "FALLA DE MOTOR",
         "pagina": "e1"
        },
        {
         "label": "ATERRIZAJES FORZOSOS",
         "pagina": "e2"
        },
        {
         "label": "FUEGOS",
         "pagina": "e3"
        },
        {
         "label": "HIELO Y LLANTAS",
         "pagina": "e4"
        },
        {
         "label": "FALLA ELÉCTRICA",
         "pagina": "e5"
        },
        {
         "label": "MOTOR IRREGULAR · ACEITE",
         "pagina": "e6"
        }
       ]
      },
      {
       "tipo": "texto",
       "titulo": "DO NOT FORGET",
       "html": "<p style='font-size:17px; text-align:center'><b>SERENITY  ·  FLY THE PLANE  ·  ENSURE FIELD  ·  COMMUNICATE</b></p>"
      }
     ]
    },
    {
     "id": "e1",
     "grupo": "EMERG",
     "titulo": "Falla de motor",
     "corto": "Falla de motor",
     "sub": "Takeoff roll · After takeoff · During flight",
     "fuente": "Emergency Checklist C152, ESPAC, aprobada DGAC 05-11-2013",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "ENGINE FAILURE DURING TAKEOFF ROLL",
       "items": [
        [
         "Throttle",
         "IDLE"
        ],
        [
         "Brakes",
         "APPLY"
        ],
        [
         "Wing Flaps",
         "RETRACT"
        ],
        [
         "Mixture",
         "IDLE CUT-OFF"
        ],
        [
         "Ignition Switch",
         "OFF"
        ],
        [
         "Master Switch",
         "OFF"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "ENGINE FAILURE AFTER TAKEOFF",
       "items": [
        [
         "Airspeed",
         "60 KIAS"
        ],
        [
         "Mixture",
         "IDLE CUT-OFF"
        ],
        [
         "Fuel Shutoff Valve",
         "OFF"
        ],
        [
         "Ignition Switch",
         "OFF"
        ],
        [
         "Wing Flaps",
         "AS REQUIRED"
        ],
        [
         "Master Switch",
         "OFF"
        ]
       ],
       "nota": "60 KIAS",
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "ENGINE FAILURE DURING FLIGHT (restart)",
       "items": [
        [
         "Airspeed",
         "60 KIAS"
        ],
        [
         "Carburetor Heat",
         "ON"
        ],
        [
         "Primer",
         "IN & LOCKED"
        ],
        [
         "Fuel Shutoff Valve",
         "ON"
        ],
        [
         "Mixture",
         "RICH"
        ],
        [
         "Ignition Switch",
         "BOTH (START if prop stopped)"
        ]
       ],
       "nota": "60 KIAS",
       "rojo": true
      }
     ]
    },
    {
     "id": "e2",
     "grupo": "EMERG",
     "titulo": "Aterrizajes forzosos",
     "corto": "Forzosos",
     "sub": "Sin motor · Precautorio · Amaraje",
     "fuente": "Emergency Checklist C152, ESPAC, aprobada DGAC 05-11-2013",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "EMERGENCY LANDING WITHOUT ENGINE POWER",
       "items": [
        [
         "Airspeed",
         "60 KIAS flaps DOWN | 65 KIAS flaps UP"
        ],
        [
         "Mixture",
         "IDLE CUT OFF"
        ],
        [
         "Fuel Shutoff Valve",
         "OFF"
        ],
        [
         "Ignition Switch",
         "OFF"
        ],
        [
         "Wing Flaps",
         "AS REQ. (30 recommended)"
        ],
        [
         "Master Switch",
         "OFF"
        ],
        [
         "Doors",
         "UNLATCH PRIOR TO T/DOWN"
        ],
        [
         "Touchdown",
         "SLIGHTLY TAIL LOW"
        ],
        [
         "Brakes",
         "APPLY HEAVILY"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "PRECAUTIONARY LANDING WITH ENGINE POWER",
       "items": [
        [
         "Airspeed",
         "60 KIAS"
        ],
        [
         "Wing Flaps",
         "20"
        ],
        [
         "Selected Field",
         "FLY OVER"
        ],
        [
         "Radio & Electrical",
         "OFF"
        ],
        [
         "Wing Flaps",
         "30 (on final)"
        ],
        [
         "Airspeed",
         "55 KIAS"
        ],
        [
         "Master Switch",
         "OFF"
        ],
        [
         "Doors",
         "UNLATCH PRIOR TO T/DOWN"
        ],
        [
         "Touchdown",
         "SLIGHTLY TAIL LOW"
        ],
        [
         "Ignition Switch",
         "OFF"
        ],
        [
         "Brakes",
         "APPLY HEAVILY"
        ]
       ],
       "rojo": true
      }
     ]
    },
    {
     "id": "e2b",
     "grupo": "EMERG",
     "titulo": "Amaraje (ditching)",
     "corto": "Amaraje",
     "sub": "Ditching",
     "fuente": "Emergency Checklist C152, ESPAC, aprobada DGAC 05-11-2013",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "DITCHING",
       "items": [
        [
         "Radio",
         "MAYDAY 121.5 · SQUAWK 7700"
        ],
        [
         "Heavy Objects",
         "SECURE / JETTISON"
        ],
        [
         "Approach: high wind, heavy seas",
         "INTO THE WIND"
        ],
        [
         "Approach: light wind, swells",
         "PARALLEL TO SWELLS"
        ],
        [
         "Wing Flaps",
         "30"
        ],
        [
         "Power",
         "300 FT/MIN DESCENT AT 55 KIAS"
        ],
        [
         "Cabin Doors",
         "UNLATCH"
        ],
        [
         "Touchdown",
         "LEVEL ATTITUDE AT 300 FT/MIN"
        ],
        [
         "Face",
         "CUSHION AT T/DOWN"
        ],
        [
         "Airplane",
         "EVACUATE"
        ],
        [
         "Life Vest & Raft",
         "INFLATE"
        ]
       ],
       "rojo": true
      }
     ]
    },
    {
     "id": "e3",
     "grupo": "EMERG",
     "titulo": "Fuegos",
     "corto": "Fuegos",
     "sub": "Start · Engine · Electrical",
     "fuente": "Emergency Checklist C152, ESPAC, aprobada DGAC 05-11-2013",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "FIRE DURING START ON GROUND",
       "items": [
        [
         "Cranking",
         "CONTINUE"
        ],
        [
         "-- If engine starts --",
         ""
        ],
        [
         "Power",
         "1700 RPM"
        ],
        [
         "Engine",
         "SHUTDOWN"
        ],
        [
         "-- If engine fails to start --",
         ""
        ],
        [
         "Throttle",
         "FULL OPEN"
        ],
        [
         "Mixture",
         "IDLE CUT OFF"
        ],
        [
         "Cranking",
         "CONTINUE"
        ],
        [
         "Fire Extinguisher",
         "OBTAIN"
        ],
        [
         "Master Switch",
         "OFF"
        ],
        [
         "Ignition",
         "OFF"
        ],
        [
         "Fuel Shutoff Valve",
         "OFF"
        ],
        [
         "Fire",
         "EXTINGUISH"
        ],
        [
         "Fire Damage",
         "INSPECT"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "ENGINE FIRE IN FLIGHT",
       "items": [
        [
         "Mixture",
         "IDLE CUT OFF"
        ],
        [
         "Fuel Shutoff Valve",
         "OFF"
        ],
        [
         "Master Switch",
         "OFF"
        ],
        [
         "Cabin Heat & Air",
         "OFF"
        ],
        [
         "Airspeed",
         "85 KIAS"
        ],
        [
         "Forced Landing",
         "EXECUTE"
        ]
       ],
       "nota": "85 KIAS",
       "rojo": true
      }
     ]
    },
    {
     "id": "e3b",
     "grupo": "EMERG",
     "titulo": "Fuegos (cont.)",
     "corto": "Fuegos (cont.)",
     "sub": "Electrical · Cabin · Wing",
     "fuente": "Emergency Checklist C152, ESPAC, aprobada DGAC 05-11-2013",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "ELECTRICAL FIRE IN FLIGHT",
       "items": [
        [
         "Master Switch",
         "OFF"
        ],
        [
         "Vents / Cabin Air / Heat",
         "CLOSED"
        ],
        [
         "Fire Extinguisher",
         "ACTIVATE"
        ],
        [
         "All Other Switches",
         "OFF (except ignition)"
        ],
        [
         "-- If fire appears out --",
         ""
        ],
        [
         "Master Switch",
         "ON"
        ],
        [
         "Circuit Breakers",
         "CHECK, DO NOT RESET"
        ],
        [
         "Radios & Electrical Sw.",
         "ON ONE AT A TIME"
        ],
        [
         "Vents / Cabin Air / Heat",
         "OPEN"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "CABIN FIRE",
       "items": [
        [
         "Master Switch",
         "OFF"
        ],
        [
         "Vents / Cabin Air / Heat",
         "CLOSED"
        ],
        [
         "Fire Extinguisher",
         "ACTIVATE"
        ],
        [
         "Land",
         "AS SOON AS POSSIBLE"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "WING FIRE",
       "items": [
        [
         "Navigation Light",
         "OFF"
        ],
        [
         "Strobe Light",
         "OFF"
        ],
        [
         "Pitot Heat Switch",
         "OFF"
        ],
        [
         "Sideslip",
         "FLAMES AWAY FROM TANK & CABIN"
        ],
        [
         "Land",
         "ASAP, FLAPS RETRACTED"
        ]
       ],
       "rojo": true
      }
     ]
    },
    {
     "id": "e4",
     "grupo": "EMERG",
     "titulo": "Hielo y llantas",
     "corto": "Hielo/llantas",
     "sub": "Icing · Flat tires",
     "fuente": "Emergency Checklist C152, ESPAC, aprobada DGAC 05-11-2013",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "INADVERTENT ICING ENCOUNTER",
       "items": [
        [
         "Pitot Heat Switch",
         "ON"
        ],
        [
         "Turn Back or Change",
         "ALTITUDE"
        ],
        [
         "Cabin Heat Control",
         "FULL OUT"
        ],
        [
         "Throttle",
         "INCREASE RPM"
        ],
        [
         "Carburetor Heat",
         "AS REQUIRED"
        ],
        [
         "Landing",
         "NEAREST AIRPORT"
        ],
        [
         "Wing Flaps",
         "LEAVE RETRACTED"
        ],
        [
         "Approach",
         "65 - 75 KIAS · LEVEL LANDING"
        ]
       ],
       "nota": "POH 3-6",
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "LANDING WITH A FLAT MAIN TIRE",
       "items": [
        [
         "Wing Flaps",
         "AS DESIRED"
        ],
        [
         "Approach",
         "NORMAL"
        ],
        [
         "Touchdown",
         "GOOD TIRE FIRST"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "LANDING WITH A FLAT NOSE TIRE",
       "items": [
        [
         "Approach",
         "NORMAL"
        ],
        [
         "Flaps",
         "AS REQUIRED"
        ],
        [
         "Touchdown",
         "ON MAINS"
        ],
        [
         "Nosewheel",
         "FULL UP ELEVATOR TO STOP"
        ]
       ],
       "nota": "solo ESPAC",
       "rojo": true
      }
     ]
    },
    {
     "id": "e5",
     "grupo": "EMERG",
     "titulo": "Falla eléctrica",
     "corto": "Eléctrico",
     "sub": "Electrical power supply malfunctions · POH",
     "fuente": "Emergency Checklist C152, ESPAC, aprobada DGAC 05-11-2013",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "AMMETER SHOWS EXCESSIVE RATE OF CHARGE",
       "items": [
        [
         "Alternator",
         "OFF"
        ],
        [
         "Alternator C/B",
         "PULL"
        ],
        [
         "Nonessential Elec. Equip.",
         "OFF"
        ],
        [
         "Flight",
         "TERMINATE ASAP"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "LOW-VOLTAGE LIGHT ILLUMINATES IN FLIGHT",
       "items": [
        [
         "Radios",
         "OFF"
        ],
        [
         "Alternator C/B",
         "CHECK IN"
        ],
        [
         "Master Switch",
         "OFF (BOTH SIDES)"
        ],
        [
         "Master Switch",
         "ON"
        ],
        [
         "Low-Voltage Light",
         "CHECK OFF"
        ],
        [
         "Radios",
         "ON"
        ],
        [
         "-- If light illuminates again --",
         ""
        ],
        [
         "Alternator",
         "OFF"
        ],
        [
         "Nonessential Radio & Elec.",
         "OFF"
        ],
        [
         "Flight",
         "TERMINATE ASAP"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>La luz puede encenderse a bajas RPM con carga eléctrica (rodaje) y se apaga al subir RPM. El sensor de sobrevoltaje desconecta el alternador a ≈ 31.5 V. Conservar batería para flaps y luz de aterrizaje.</p>"
      }
     ]
    },
    {
     "id": "e6",
     "grupo": "EMERG",
     "titulo": "Motor irregular y otras",
     "corto": "Motor irregular",
     "sub": "POH secc. 3 (resumen) · notas del piloto",
     "fuente": "Fuente: POH secc. 3 (Rough engine operation or loss of power) y notas del piloto.",
     "bloques": [
      {
       "tipo": "texto",
       "titulo": "HIELO EN EL CARBURADOR",
       "html": "<p>Pérdida gradual de RPM y luego vibración: <b>full throttle y carb heat full out</b> hasta que el motor marche suave; luego quitar carb heat y reajustar throttle. Si se usa carb heat continuo, el mínimo necesario y mezcla empobrecida.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "BUJÍAS SUCIAS",
       "html": "<p>Vibración leve: probar BOTH → L / R momentáneamente. Empobrecer a crucero; si no mejora, probar mezcla más rica. Si sigue, al aeropuerto más cercano en BOTH.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "FALLA DE MAGNETO",
       "html": "<p>Vibración súbita: BOTH → L → R para identificar. Probar potencia y mezcla; si BOTH no es práctico, seguir con el magneto bueno al aeropuerto más cercano.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "BAJA PRESIÓN DE ACEITE",
       "html": "<p><b>Temperatura normal:</b> posible falla del indicador o de la válvula: aterrizar en el aeropuerto más cercano para inspeccionar.<br><b>Pérdida total y temperatura subiendo:</b> falla de motor inminente: reducir potencia ya, elegir campo y usar la mínima potencia para llegar.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "FALLA DE VACÍO (nota)",
       "html": "<p>Fallan horizonte y giro direccional: usar brújula y coordinador de giro.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "TOMA ESTÁTICA (nota)",
       "html": "<p>El POH no trae checklist. En el prevuelo revisar la toma estática (lado izquierdo del fuselaje). Confirmar si el avión tiene fuente estática alterna.</p>"
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>Fuente: POH secc. 3 (Rough engine operation or loss of power) y notas del piloto.</p>"
      }
     ]
    },
    {
     "id": "mas",
     "grupo": "HERR",
     "titulo": "Herramientas y recordatorios",
     "corto": "Herramientas",
     "sub": "Herramientas · índice completo del EFB",
     "fuente": null,
     "bloques": [
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "CALCULADORA",
         "pagina": "calc"
        },
        {
         "label": "BORRADOR (lápiz)",
         "pagina": "borrador"
        },
        {
         "label": "MANIOBRAS Y FÓRMULAS",
         "pagina": "maniobras"
        },
        {
         "label": "MÍNIMOS Y DOCUMENTOS",
         "pagina": "minimos"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "1 · ANTES DEL VUELO",
       "items": [
        {
         "label": "P&B cálculo",
         "pagina": "pyb"
        },
        {
         "label": "P&B referencia",
         "pagina": "pyb2"
        },
        {
         "label": "METAR ruta",
         "pagina": "wx"
        },
        {
         "label": "Navegación",
         "pagina": "nav"
        },
        {
         "label": "Velocidades",
         "pagina": "vlim"
        },
        {
         "label": "Callouts",
         "pagina": "flujos"
        },
        {
         "label": "Perf. despegue",
         "pagina": "perf"
        },
        {
         "label": "Perf. aterrizaje",
         "pagina": "perf2"
        },
        {
         "label": "Ascenso/crucero",
         "pagina": "perf3"
        },
        {
         "label": "Régimen · QRC",
         "pagina": "perf4"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "2 · EN VUELO",
       "items": [
        {
         "label": "Cockpit brief.",
         "pagina": "b1"
        },
        {
         "label": "Takeoff brief.",
         "pagina": "b2"
        },
        {
         "label": "Approach brief.",
         "pagina": "b3"
        },
        {
         "label": "Arranque",
         "pagina": "n1"
        },
        {
         "label": "Autorización ATC",
         "pagina": "atc"
        },
        {
         "label": "Rodaje",
         "pagina": "n2"
        },
        {
         "label": "Run-up",
         "pagina": "n3"
        },
        {
         "label": "Despegue",
         "pagina": "n4"
        },
        {
         "label": "ATIS / llegada",
         "pagina": "atis"
        },
        {
         "label": "Crucero/llegada",
         "pagina": "n5"
        },
        {
         "label": "Aterrizaje",
         "pagina": "n6"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "EMERGENCIAS",
       "items": [
        {
         "label": "Emergencias",
         "pagina": "e0"
        },
        {
         "label": "Falla de motor",
         "pagina": "e1"
        },
        {
         "label": "Forzosos",
         "pagina": "e2"
        },
        {
         "label": "Amaraje",
         "pagina": "e2b"
        },
        {
         "label": "Fuegos",
         "pagina": "e3"
        },
        {
         "label": "Fuegos (cont.)",
         "pagina": "e3b"
        },
        {
         "label": "Hielo/llantas",
         "pagina": "e4"
        },
        {
         "label": "Eléctrico",
         "pagina": "e5"
        },
        {
         "label": "Motor irregular",
         "pagina": "e6"
        },
        {
         "label": "CARTAS",
         "pagina": "cartas"
        }
       ]
      }
     ]
    },
    {
     "id": "calc",
     "grupo": "HERR",
     "titulo": "Calculadora",
     "corto": "Calculadora",
     "sub": "Conversiones · viento cruzado · altitud de presión y densidad",
     "fuente": null,
     "bloques": [
      {
       "tipo": "especial",
       "id": "calc",
       "js": {
        "cv0a_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv0a');event.value=(v===null)?'':r(v*9/5+32,1)+' \\u00B0F';",
        "cv0b_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv0b');event.value=(v===null)?'':r((v-32)*5/9,1)+' \\u00B0C';",
        "cv1a_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv1a');event.value=(v===null)?'':r(v*0.3048,0)+' m';",
        "cv1b_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv1b');event.value=(v===null)?'':r(v/0.3048,0)+' ft';",
        "cv2a_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv2a');event.value=(v===null)?'':r(v*2.20462,1)+' lb';",
        "cv2b_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv2b');event.value=(v===null)?'':r(v/2.20462,1)+' kg';",
        "cv3a_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv3a');event.value=(v===null)?'':r(v*1.852,1)+' km';",
        "cv3b_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv3b');event.value=(v===null)?'':r(v/1.852,1)+' NM';",
        "cv4a_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv4a');event.value=(v===null)?'':r(v*1.852,0)+' km/h';",
        "cv4b_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv4b');event.value=(v===null)?'':r(v/1.852,0)+' kt';",
        "cv5a_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv5a');event.value=(v===null)?'':r(v*3.78541,1)+' L';",
        "cv5b_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv5b');event.value=(v===null)?'':r(v/3.78541,1)+' gal';",
        "cv6a_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv6a');event.value=(v===null)?'':r(v*33.8639,0)+' hPa';",
        "cv6b_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv6b');event.value=(v===null)?'':r(v/33.8639,2)+' inHg';",
        "xw_res": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var dd=n('xw_dir'),vv=n('xw_vel'),gg=n('xw_raf'),rw=n('xw_rwy');var ok=!(dd===null||vv===null||rw===null);if(ok){if(rw<=36)rw=rw*10;var v=(gg!==null&&gg>vv)?gg:vv;var a=(dd-rw)*Math.PI/180;var xw=v*Math.sin(a),hw=v*Math.cos(a);}if(!ok){event.value='';event.target.fillColor=color.transparent;}else{var c=Math.round(Math.abs(xw));event.value='Cruzado '+c+' kt '+(c==0?'':(xw>0?'desde la DER':'desde la IZQ'));event.target.fillColor=(c>12)?['RGB',1,0.8,0.8]:color.transparent;event.target.textColor=(c>12)?color.red:['RGB',0.086,0.125,0.173];}",
        "xw_hw": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var dd=n('xw_dir'),vv=n('xw_vel'),gg=n('xw_raf'),rw=n('xw_rwy');var ok=!(dd===null||vv===null||rw===null);if(ok){if(rw<=36)rw=rw*10;var v=(gg!==null&&gg>vv)?gg:vv;var a=(dd-rw)*Math.PI/180;var xw=v*Math.sin(a),hw=v*Math.cos(a);}if(!ok){event.value='';}else{var h=Math.round(hw);event.value=(h>=0?'Frente ':'COLA ')+Math.abs(h)+' kt';event.target.textColor=(h<0)?color.red:['RGB',0.086,0.125,0.173];}",
        "pa_res": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}var e=n('pa_elev'),q=n('pa_qnh'),t=n('pa_oat');var PA=(e===null||q===null)?null:(29.92-q)*1000+e;event.value=(PA===null)?'':Math.round(PA)+' ft';",
        "da_res": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}var e=n('pa_elev'),q=n('pa_qnh'),t=n('pa_oat');var PA=(e===null||q===null)?null:(29.92-q)*1000+e;if(PA===null||t===null){event.value='';}else{var isa=15-2*PA/1000;event.value=Math.round(PA+(t-isa)*120)+' ft';}"
       },
       "xw_demo": 12
      },
      {
       "tipo": "campos",
       "titulo": "CONVERSIONES",
       "campos": [
        {
         "k": "cv0a",
         "label": "°C",
         "resultado": "cv0a_r"
        },
        {
         "k": "cv0b",
         "label": "°F",
         "resultado": "cv0b_r"
        },
        {
         "k": "cv1a",
         "label": "ft",
         "resultado": "cv1a_r"
        },
        {
         "k": "cv1b",
         "label": "m",
         "resultado": "cv1b_r"
        },
        {
         "k": "cv2a",
         "label": "kg",
         "resultado": "cv2a_r"
        },
        {
         "k": "cv2b",
         "label": "lb",
         "resultado": "cv2b_r"
        },
        {
         "k": "cv3a",
         "label": "NM",
         "resultado": "cv3a_r"
        },
        {
         "k": "cv3b",
         "label": "km",
         "resultado": "cv3b_r"
        },
        {
         "k": "cv4a",
         "label": "kt",
         "resultado": "cv4a_r"
        },
        {
         "k": "cv4b",
         "label": "km/h",
         "resultado": "cv4b_r"
        },
        {
         "k": "cv5a",
         "label": "gal",
         "resultado": "cv5a_r"
        },
        {
         "k": "cv5b",
         "label": "L",
         "resultado": "cv5b_r"
        },
        {
         "k": "cv6a",
         "label": "inHg",
         "resultado": "cv6a_r"
        },
        {
         "k": "cv6b",
         "label": "hPa",
         "resultado": "cv6b_r"
        }
       ],
       "conversiones": [
        {
         "a": "°C",
         "b": "°F",
         "factor": null,
         "decimales": 1
        },
        {
         "a": "ft",
         "b": "m",
         "factor": 0.3048,
         "decimales": 0
        },
        {
         "a": "kg",
         "b": "lb",
         "factor": 2.20462,
         "decimales": 1
        },
        {
         "a": "NM",
         "b": "km",
         "factor": 1.852,
         "decimales": 1
        },
        {
         "a": "kt",
         "b": "km/h",
         "factor": 1.852,
         "decimales": 0
        },
        {
         "a": "gal",
         "b": "L",
         "factor": 3.78541,
         "decimales": 1
        },
        {
         "a": "inHg",
         "b": "hPa",
         "factor": 33.8639,
         "decimales": [
          0,
          2
         ]
        }
       ],
       "nota": "escribe en el recuadro amarillo"
      },
      {
       "tipo": "campos",
       "titulo": "VIENTO CRUZADO",
       "campos": [
        {
         "k": "xw_dir",
         "label": "Viento de (°)"
        },
        {
         "k": "xw_vel",
         "label": "Viento kt"
        },
        {
         "k": "xw_raf",
         "label": "Ráfaga kt"
        },
        {
         "k": "xw_rwy",
         "label": "Pista (20 o 200°)"
        },
        {
         "k": "xw_res",
         "label": "",
         "calculado": true
        },
        {
         "k": "xw_hw",
         "label": "",
         "calculado": true
        }
       ],
       "nota": "demostrado C152: 12 kt (no es limitación)"
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "Si hay ráfaga se calcula con la ráfaga. Rojo: cruzado mayor que el demostrado o viento de cola."
      },
      {
       "tipo": "campos",
       "titulo": "ALTITUD DE PRESIÓN Y DENSIDAD",
       "campos": [
        {
         "k": "pa_elev",
         "label": "Elevación ft"
        },
        {
         "k": "pa_qnh",
         "label": "QNH inHg"
        },
        {
         "k": "pa_oat",
         "label": "OAT °C"
        },
        {
         "k": "pa_res",
         "label": "Alt. presión",
         "calculado": true
        },
        {
         "k": "da_res",
         "label": "Alt. densidad",
         "calculado": true
        }
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "ISA = 15 − 2 °C por cada 1000 ft de altitud de presión"
      }
     ]
    },
    {
     "id": "borrador",
     "grupo": "HERR",
     "titulo": "Borrador",
     "corto": "Borrador",
     "sub": "Hoja libre para el lápiz",
     "fuente": null,
     "bloques": [
      {
       "tipo": "especial",
       "id": "borrador"
      }
     ]
    },
    {
     "id": "maniobras",
     "grupo": "HERR",
     "titulo": "Maniobras y fórmulas",
     "corto": "Maniobras",
     "sub": "Notas del piloto",
     "fuente": null,
     "bloques": [
      {
       "tipo": "texto",
       "titulo": "ANTES DE CADA MANIOBRA · C.R.A.A.C.",
       "html": "<p><b>C</b>learing (90° izq. y der., o 180° por la izquierda) · <b>R</b>eference point (heading bug) · <b>A</b>ltitude · <b>A</b>irspeed · <b>C</b>onfiguración</p>"
      },
      {
       "tipo": "texto",
       "titulo": "VUELO LENTO",
       "html": "<p>Área libre · nivelado a 1500 RPM · mantener rumbo · arco blanco y flaps 20 · 5 kt antes (55–60 kt) subir a 1800 RPM · salida: full potencia y a 60 kt retraer flaps · crucero 2000–2200 RPM.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "PÉRDIDAS",
       "html": "<p>Potencia mínima y llevar a la pérdida (≈ 44 KIAS) · salida: nivelar y full potencia · 80 kt · crucero.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "UMBRAL 360",
       "html": "<p>Punto alto sin potencia 1500 ft, 65 kt (70) · virar 20° · punto bajo (flaps 10) · punto llave.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "IDA AL AIRE (GO AROUND)",
       "html": "<p>Full potencia · a 60 kt retirar flaps progresivamente.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "FÓRMULAS",
       "html": "<ul><li>Altitud de presión = (29.92 − QNH inHg) × 1000 + elevación</li><li>Altitud densidad = AP + (OAT − ISA) × 120</li><li>Base de nubes = (T − Td) / 2 × 1000 <b>(VERIFICAR)</b></li><li>Régimen de descenso ≈ GS / 2 × 10 (C172 a 70 kt: 350 fpm)</li></ul>"
      },
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "Abrir calculadora",
         "pagina": "calc"
        }
       ]
      }
     ]
    },
    {
     "id": "minimos",
     "grupo": "HERR",
     "titulo": "Mínimos y documentos",
     "corto": "Mínimos",
     "sub": "Notas del piloto",
     "fuente": null,
     "bloques": [
      {
       "tipo": "tabla",
       "titulo": "VMC (general)",
       "cols": [],
       "filas": [
        [
         "Visibilidad",
         "≥ 5 km (8 km sobre FL100)"
        ],
        [
         "Separación de nubes",
         "1500 m horiz. · 1000 ft vert."
        ]
       ]
      },
      {
       "tipo": "texto",
       "titulo": "VFR ESPECIAL (SVFR)",
       "html": "<p>Autorización de ATC para operar en una CTR por debajo de mínimos VMC. Habitual: visibilidad ≥ 1500 m, libre de nubes y con referencia visual a la superficie.</p>"
      },
      {
       "tipo": "tabla",
       "titulo": "MÍNIMOS DE AERÓDROMO (notas)",
       "cols": [],
       "filas": [
        [
         "VFR",
         "Techo 1500 ft · Vis. 5 km"
        ],
        [
         "SPRU VOR (A)",
         "Techo 900 ft · Vis. 3.5 km *"
        ],
        [
         "Nubes permisibles",
         "FEW y SCT"
        ],
        [
         "Error máx. del altímetro",
         "75 ft"
        ]
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>* Confirmar siempre con la carta vigente.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "DOCUMENTOS A BORDO",
       "html": "<p>Certificado de aeronavegabilidad · RTV · bitácora · registros de mantenimiento · POH · licencias.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "FRASEOLOGÍA",
       "html": "<p><b>Listo a la salida:</b> preparado para entrar a la pista y salir cuando ATC autorice.<br><b>Listo al despegue:</b> alineado en la pista, esperando o con autorización para iniciar la carrera.</p>"
      }
     ]
    },
    {
     "id": "cartas",
     "grupo": "HERR",
     "titulo": "Cartas",
     "corto": "Cartas",
     "sub": "Entregadas por la escuela · confirmar vigencia antes del vuelo",
     "fuente": null,
     "bloques": [
      {
       "tipo": "especial",
       "id": "cartas"
      },
      {
       "tipo": "aviso",
       "nivel": "ambar",
       "html": "<p>Cada carta lleva su fecha impresa. <b>Antes de usarla, confirmar que sigue vigente</b> (AIP Perú / NOTAM). Toca una carta para abrirla; en la carta, «Índice» vuelve aquí.</p>"
      },
      {
       "tipo": "enlaces",
       "titulo": "SPRU · Trujillo",
       "nota": "6 carta(s)",
       "items": [
        {
         "label": "Plano de aeródromo",
         "pagina": "ct_SPRU_0",
         "archivo": "Aeropuerto Trujillo.JPEG",
         "sub": "SPRU · Trujillo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS RWY 02",
         "pagina": "ct_SPRU_1",
         "archivo": "ILS RWY 02 SPRU.JPEG",
         "sub": "SPRU · Trujillo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNAV (RNP) RWY 20",
         "pagina": "ct_SPRU_2",
         "archivo": "RNAV (RNP) RWY 20 SPRU.JPEG",
         "sub": "SPRU · Trujillo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR A",
         "pagina": "ct_SPRU_3",
         "archivo": "VOR A SPRU.JPEG",
         "sub": "SPRU · Trujillo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR B",
         "pagina": "ct_SPRU_4",
         "archivo": "VOR B SPRU.JPEG",
         "sub": "SPRU · Trujillo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR RWY 02",
         "pagina": "ct_SPRU_5",
         "archivo": "VOR RWY 02 SPRU.JPEG",
         "sub": "SPRU · Trujillo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "SPHI · Chiclayo",
       "nota": "8 carta(s)",
       "items": [
        {
         "label": "Plano de aeródromo",
         "pagina": "ct_SPHI_0",
         "archivo": "Aeropuerto Chiclayo.JPEG",
         "sub": "SPHI · Chiclayo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS V RWY 19",
         "pagina": "ct_SPHI_1",
         "archivo": "ILS V RWY 19 SPHI.JPEG",
         "sub": "SPHI · Chiclayo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS W RWY 19",
         "pagina": "ct_SPHI_2",
         "archivo": "ILS W RWY 19 SPHI.JPEG",
         "sub": "SPHI · Chiclayo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS X RWY 19",
         "pagina": "ct_SPHI_3",
         "archivo": "ILS X RWY 19 SPHI.JPEG",
         "sub": "SPHI · Chiclayo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP RWY 01",
         "pagina": "ct_SPHI_4",
         "archivo": "RNP RWY 01 SPHI.JPEG",
         "sub": "SPHI · Chiclayo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP X RWY 19 AR",
         "pagina": "ct_SPHI_5",
         "archivo": "RNP X RWY 19 AR SPHI.JPEG",
         "sub": "SPHI · Chiclayo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP Y RWY 01",
         "pagina": "ct_SPHI_6",
         "archivo": "RNP Y RWY 01 SPHI.JPEG",
         "sub": "SPHI · Chiclayo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR RWY 19",
         "pagina": "ct_SPHI_7",
         "archivo": "VOR RWY 19 SPHI.JPEG",
         "sub": "SPHI · Chiclayo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "SPJC · Lima",
       "nota": "12 carta(s)",
       "items": [
        {
         "label": "Plano de aeródromo",
         "pagina": "ct_SPJC_0",
         "archivo": "Aeropuerto Lima.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS T RWY 16L CAT II y III",
         "pagina": "ct_SPJC_1",
         "archivo": "ILS T RWY 16L CAT II y III SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS T RWY 16R CAT II",
         "pagina": "ct_SPJC_2",
         "archivo": "ILS T RWY 16R CAT II SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS U RWY 16L",
         "pagina": "ct_SPJC_3",
         "archivo": "ILS U RWY 16L SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS U RWY 16R",
         "pagina": "ct_SPJC_4",
         "archivo": "ILS U RWY 16R SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS V RWY 16L",
         "pagina": "ct_SPJC_5",
         "archivo": "ILS V RWY 16L SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS V RWY 16R",
         "pagina": "ct_SPJC_6",
         "archivo": "ILS V RWY 16R SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP RWY 16L",
         "pagina": "ct_SPJC_7",
         "archivo": "RNP RWY 16L SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP RWY 16R",
         "pagina": "ct_SPJC_8",
         "archivo": "RNP RWY 16R SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR RWY 34R",
         "pagina": "ct_SPJC_9",
         "archivo": "VOR RWY 34R SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR W RWY 16L",
         "pagina": "ct_SPJC_10",
         "archivo": "VOR W RWY 16L SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR Z RWY 16L",
         "pagina": "ct_SPJC_11",
         "archivo": "VOR Z RWY 16L SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "SPUR · Piura",
       "nota": "6 carta(s)",
       "items": [
        {
         "label": "Plano de aeródromo",
         "pagina": "ct_SPUR_0",
         "archivo": "Aeropuerto Piura.JPEG",
         "sub": "SPUR · Piura  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP RWY 01",
         "pagina": "ct_SPUR_1",
         "archivo": "RNP RWY 01 SPUR.JPEG",
         "sub": "SPUR · Piura  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP X RWY 19",
         "pagina": "ct_SPUR_2",
         "archivo": "RNP X RWY 19 SPUR.JPEG",
         "sub": "SPUR · Piura  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP Z RWY 19",
         "pagina": "ct_SPUR_3",
         "archivo": "RNP Z RWY 19 SPUR.JPEG",
         "sub": "SPUR · Piura  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR RWY 01",
         "pagina": "ct_SPUR_4",
         "archivo": "VOR RWY 01 SPUR.JPEG",
         "sub": "SPUR · Piura  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR Z RWY 19",
         "pagina": "ct_SPUR_5",
         "archivo": "VOR Z RWY 19 SPUR.JPEG",
         "sub": "SPUR · Piura  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "SPQU · Arequipa",
       "nota": "3 carta(s)",
       "items": [
        {
         "label": "Plano de aeródromo",
         "pagina": "ct_SPQU_0",
         "archivo": "Aeropuerto Arequipa.JPEG",
         "sub": "SPQU · Arequipa  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS RWY 10",
         "pagina": "ct_SPQU_1",
         "archivo": "ILS RWY 10 SPQU.JPEG",
         "sub": "SPQU · Arequipa  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR RWY 10",
         "pagina": "ct_SPQU_2",
         "archivo": "VOR RWY 10 SPQU.JPEG",
         "sub": "SPQU · Arequipa  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "SPZO · Cuzco",
       "nota": "5 carta(s)",
       "items": [
        {
         "label": "Plano de aeródromo",
         "pagina": "ct_SPZO_0",
         "archivo": "Aeropuerto Cuzco.JPEG",
         "sub": "SPZO · Cuzco  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP 28 AR 2",
         "pagina": "ct_SPZO_1",
         "archivo": "RNP 28 AR SPPZO 2.PNG",
         "sub": "SPZO · Cuzco  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP 28 AR",
         "pagina": "ct_SPZO_2",
         "archivo": "RNP 28 AR SPZO.PNG",
         "sub": "SPZO · Cuzco  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR C 28",
         "pagina": "ct_SPZO_3",
         "archivo": "VOR C 28 SPZO.JPEG",
         "sub": "SPZO · Cuzco  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR D 28",
         "pagina": "ct_SPZO_4",
         "archivo": "VOR D 28 SPZO.JPEG",
         "sub": "SPZO · Cuzco  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "SPQT · Iquitos",
       "nota": "4 carta(s)",
       "items": [
        {
         "label": "Plano de aeródromo",
         "pagina": "ct_SPQT_0",
         "archivo": "Aeropuerto Iquitos.JPEG",
         "sub": "SPQT · Iquitos  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS RWY 06",
         "pagina": "ct_SPQT_1",
         "archivo": "ILS RWY 06 SPQT.JPEG",
         "sub": "SPQT · Iquitos  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP RWY 06",
         "pagina": "ct_SPQT_2",
         "archivo": "RNP RWY 06 SPQT.JPEG",
         "sub": "SPQT · Iquitos  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR X RWY 06",
         "pagina": "ct_SPQT_3",
         "archivo": "VOR X RWY 06 SPQT.JPEG",
         "sub": "SPQT · Iquitos  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "SPST · Tarapoto",
       "nota": "4 carta(s)",
       "items": [
        {
         "label": "Plano de aeródromo",
         "pagina": "ct_SPST_0",
         "archivo": "Aeropuerto Tarapoto.JPEG",
         "sub": "SPST · Tarapoto  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "LOC RWY 35",
         "pagina": "ct_SPST_1",
         "archivo": "LOC RWY 35 SPST.JPEG",
         "sub": "SPST · Tarapoto  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR Z RWY 35",
         "pagina": "ct_SPST_2",
         "archivo": "VOR Z RWY 35 SPST.JPEG",
         "sub": "SPST · Tarapoto  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR Y RWY 35",
         "pagina": "ct_SPST_3",
         "archivo": "VOY Y RWY 35 SPST.JPEG",
         "sub": "SPST · Tarapoto  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "Otras",
       "nota": "1 carta(s)",
       "items": [
        {
         "label": "VOR RWY 24",
         "pagina": "ct_OTRAS_0",
         "archivo": "VOR RWY 24.JPEG",
         "sub": "Otras  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "Salidas (SID)",
       "nota": "35 carta(s)",
       "items": [
        {
         "label": "SID AND 1",
         "pagina": "ct_SID_0",
         "archivo": "SID AND 1.PNG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID ASOXI 2",
         "pagina": "ct_SID_1",
         "archivo": "SID ASOXI 2.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID BODOR 1",
         "pagina": "ct_SID_2",
         "archivo": "SID BODOR 1.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID CEMIL 3F",
         "pagina": "ct_SID_3",
         "archivo": "SID CEMIL 3F.PNG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID EGASI 1F",
         "pagina": "ct_SID_4",
         "archivo": "SID EGASI 1F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID ENPAP 1F",
         "pagina": "ct_SID_5",
         "archivo": "SID ENPAP 1F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID ESMIL 1A",
         "pagina": "ct_SID_6",
         "archivo": "SID ESMIL 1A.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID EVSUR 1",
         "pagina": "ct_SID_7",
         "archivo": "SID EVSUR 1.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID GAVAR 2F",
         "pagina": "ct_SID_8",
         "archivo": "SID GAVAR 2F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID GAVOX 2F",
         "pagina": "ct_SID_9",
         "archivo": "SID GAVOX 2F.png",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID GAXUN 1B",
         "pagina": "ct_SID_10",
         "archivo": "SID GAXUN 1B.PNG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID IKARO 2F",
         "pagina": "ct_SID_11",
         "archivo": "SID IKARO 2F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID ISRES 1F",
         "pagina": "ct_SID_12",
         "archivo": "SID ISRES 1F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID ITAVU 2F",
         "pagina": "ct_SID_13",
         "archivo": "SID ITAVU 2F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID KOLKA 3F",
         "pagina": "ct_SID_14",
         "archivo": "SID KOLKA 3F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID KOLKA 3G",
         "pagina": "ct_SID_15",
         "archivo": "SID KOLKA 3G.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID KOMLA 1F",
         "pagina": "ct_SID_16",
         "archivo": "SID KOMLA 1F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID LIMA 4F",
         "pagina": "ct_SID_17",
         "archivo": "SID LIMA 4F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID LIMA 4G",
         "pagina": "ct_SID_18",
         "archivo": "SID LIMA 4G.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID PAKOL 4",
         "pagina": "ct_SID_19",
         "archivo": "SID PAKOL 4.png",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID PALMAS 1",
         "pagina": "ct_SID_20",
         "archivo": "SID PALMAS 1.png",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID RELUN 1F",
         "pagina": "ct_SID_21",
         "archivo": "SID RELUN 1F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID SIDOM 1",
         "pagina": "ct_SID_22",
         "archivo": "SID SIDOM 1.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID SIMEL 1G",
         "pagina": "ct_SID_23",
         "archivo": "SID SIMEL 1G.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TAUJA 3 CEMIL",
         "pagina": "ct_SID_24",
         "archivo": "SID TAUJA 3 CEMIL.PNG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TAUJA 3 GAXUN",
         "pagina": "ct_SID_25",
         "archivo": "SID TAUJA 3 GAXUN.PNG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TAUJA 3 ILMOX",
         "pagina": "ct_SID_26",
         "archivo": "SID TAUJA 3 ILMOX.PNG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TAUJA 3 LITOT",
         "pagina": "ct_SID_27",
         "archivo": "SID TAUJA 3 LITOT.PNG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TAUJA 3 TILPA",
         "pagina": "ct_SID_28",
         "archivo": "SID TAUJA 3 TILPA.PNG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TELEB 1F",
         "pagina": "ct_SID_29",
         "archivo": "SID TELEB 1F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TELEB 1G",
         "pagina": "ct_SID_30",
         "archivo": "SID TELEB 1G.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TISLI 1",
         "pagina": "ct_SID_31",
         "archivo": "SID TISLI 1.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TONOS 3F",
         "pagina": "ct_SID_32",
         "archivo": "SID TONOS 3F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID XOGOS 1",
         "pagina": "ct_SID_33",
         "archivo": "SID XOGOS 1.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID ESMIL 1B",
         "pagina": "ct_SID_34",
         "archivo": "SOD ESMIL 1B.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "Llegadas (STAR)",
       "nota": "28 carta(s)",
       "items": [
        {
         "label": "STAR AKTUK 1A",
         "pagina": "ct_STAR_0",
         "archivo": "STAR AKTUK 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ALDAL 3",
         "pagina": "ct_STAR_1",
         "archivo": "STAR ALDAL 3.png",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ASUPA 1A",
         "pagina": "ct_STAR_2",
         "archivo": "STAR ASUPA 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ASUPA 1B",
         "pagina": "ct_STAR_3",
         "archivo": "STAR ASUPA 1B.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ATATU 3",
         "pagina": "ct_STAR_4",
         "archivo": "STAR ATATU 3.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR CEMIL 3A",
         "pagina": "ct_STAR_5",
         "archivo": "STAR CEMIL 3A.PNG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR CEMIL 3B",
         "pagina": "ct_STAR_6",
         "archivo": "STAR CEMIL 3B.PNG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR DARKI 1A",
         "pagina": "ct_STAR_7",
         "archivo": "STAR DARKI 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR DARKI 1C",
         "pagina": "ct_STAR_8",
         "archivo": "STAR DARKI 1C.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR EGASI 1A",
         "pagina": "ct_STAR_9",
         "archivo": "STAR EGASI 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ENPAP 1A",
         "pagina": "ct_STAR_10",
         "archivo": "STAR ENPAP 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ESEDI 2",
         "pagina": "ct_STAR_11",
         "archivo": "STAR ESEDI 2.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR GAVAR 2A",
         "pagina": "ct_STAR_12",
         "archivo": "STAR GAVAR 2A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR IKARO 2A",
         "pagina": "ct_STAR_13",
         "archivo": "STAR IKARO 2A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ILMAR 6A",
         "pagina": "ct_STAR_14",
         "archivo": "STAR ILMAR 6A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ISRES 1A",
         "pagina": "ct_STAR_15",
         "archivo": "STAR ISRES 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR KOMGO 3",
         "pagina": "ct_STAR_16",
         "archivo": "STAR KOMGO 3.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR KOMLA 1A",
         "pagina": "ct_STAR_17",
         "archivo": "STAR KOMLA 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR MAJAZ 1",
         "pagina": "ct_STAR_18",
         "archivo": "STAR MAJAZ 1.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR MELIX 1A",
         "pagina": "ct_STAR_19",
         "archivo": "STAR MELIX 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR MIPAS 1A",
         "pagina": "ct_STAR_20",
         "archivo": "STAR MIPAS 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR MIPAS 1B",
         "pagina": "ct_STAR_21",
         "archivo": "STAR MIPAS 1B.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR PADIS 1",
         "pagina": "ct_STAR_22",
         "archivo": "STAR PADIS 1.png",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR PALOP 1A",
         "pagina": "ct_STAR_23",
         "archivo": "STAR PALOP 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR PEROV 5",
         "pagina": "ct_STAR_24",
         "archivo": "STAR PEROV 5.png",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR RELUN 1A",
         "pagina": "ct_STAR_25",
         "archivo": "STAR RELUN 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ROKOL 1B",
         "pagina": "ct_STAR_26",
         "archivo": "STAR ROKOL 1B.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR VUGAL 1",
         "pagina": "ct_STAR_27",
         "archivo": "STAR VUGAL 1.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      }
     ]
    }
   ]
  },
  "C172R": {
   "titulo": "Cessna 172R",
   "portada": {
    "titulo": "Cessna 172R  ·  EFB",
    "sub": "OB-2012 (+ datos del 172N OB-2182)  ·  según el uso en el vuelo",
    "aviso_html": "<p><b>Ayuda de referencia personal.</b> No reemplaza al POH aprobado ni a la checklist oficial de la aeronave o de la escuela. Ante cualquier diferencia, manda el POH.</p><p>Fuentes: Quick Reference y Emergency Checklist <b>Cessna 172R</b> de ESPAC (aprobadas DGAC 05-11-2013), tabla «Aeronaves» de la escuela, POH Cessna 172R y notas propias del piloto. <b>Las checklists son del 172R:</b> no usarlas en el 172N (motor de carburador). Revisar con el instructor antes de usarlo en vuelo.</p><p><b>Rev. 1 - 05 DIC 2026 (revisar con el instructor antes de usar en vuelo)</b></p>",
    "revision": "Rev. 1 - 05 DIC 2026 (revisar con el instructor antes de usar en vuelo)",
    "fuentes_datos": "Datos del C172R para el EFB del iPad.\n\nFUENTES (no inventar nada; cada dato viene de aquí):\n  QRC  = Quick Reference Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (\"CESSNA 172R QRCh.pdf\", pág. 1)\n  EMER = Emergency Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (mismo PDF, pág. 2)\n  TAB  = tabla \"AERONAVES\" de la escuela (foto del usuario, 05-12-2026)\n  POH  = POH Cessna 172R (PDF escaneado del usuario): secc. 2 (límites), 5 (performance), 6 (P&B)\n  ING  = notas del piloto \"172.txt\" (Ingeniería C172 R y N)\n  NOT  = otras notas del piloto (Briefings, Callouts, Distancias, Maniobras, Que tiene el avion)"
   },
   "matriculas": [
    {
     "mat": "OB-2012",
     "peso_vacio_lb": 1690.7,
     "brazo": 40.34,
     "momento": "68.20",
     "fuente": "Tabla ESPAC"
    }
   ],
   "pyb": {
    "brazos": {
     "combustible": 48.0,
     "piloto": 37.0,
     "trasero": 73.0,
     "equipaje1": 95.0,
     "equipaje2": 123.0
    },
    "limites": {
     "max_despegue": 2450,
     "max_rampa": 2457,
     "max_aterrizaje": 2450,
     "eq1": 120,
     "eq2": 50,
     "eq_total": 120,
     "comb_usable_gal": 53,
     "lb_gal": 6.0
    },
    "envolvente": {
     "fwd_bajo": 35.0,
     "peso_quiebre": 1950,
     "fwd_max": 40.0,
     "peso_max": 2450,
     "aft": 47.3
    },
    "formula_js": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}var e=[];if(!m)e.push('Elige la matricula');if(TW>2450)e.push('PESO > 2450 lb');if(g>53)e.push('COMBUSTIBLE > 53 gal');if(b1>120)e.push('EQUIPAJE 1 > 120 lb');if(b2>50)e.push('EQUIPAJE 2 > 50 lb');if(b1+b2>120)e.push('EQUIPAJE TOTAL > 120 lb');if(m&&TW>0&&(CG<FWD||CG>47.3))e.push('CG FUERA ('+FWD.toFixed(2)+' - 47.3)');if(e.length==0){event.value='DENTRO DE LIMITES  (CG '+f2(CG)+' in)';event.target.textColor=color.black;event.target.fillColor=['RGB',0.75,0.93,0.78];}else{event.value=e.join(' - ');event.target.textColor=color.white;event.target.fillColor=['RGB',0.78,0.15,0.12];}",
    "campos_js": {
     "ew_w": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f1(ew):'';",
     "ew_a": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=m?f2(ea):'';",
     "ew_m": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f2(em):'';",
     "comb_w": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f1(fw):'';",
     "comb_m": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f2(fm):'';",
     "pil_w": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f1(pw):'';",
     "pil_m": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f2(pm):'';",
     "pas_w": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f1(xw):'';",
     "pas_m": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f2(xm):'';",
     "tras_w": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f1(tw):'';",
     "tras_m": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f2(tm):'';",
     "eq1_w": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f1(b1):'';",
     "eq1_m": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f2(b1m):'';",
     "eq2_w": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f1(b2):'';",
     "eq2_m": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=(TW>0||m)?f2(b2m):'';",
     "tot_w": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=TW>0?f1(TW):'';",
     "cg": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=TW>0?f2(CG):'';",
     "tot_m": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=TW>0?f2(TM):'';",
     "estado": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}var e=[];if(!m)e.push('Elige la matricula');if(TW>2450)e.push('PESO > 2450 lb');if(g>53)e.push('COMBUSTIBLE > 53 gal');if(b1>120)e.push('EQUIPAJE 1 > 120 lb');if(b2>50)e.push('EQUIPAJE 2 > 50 lb');if(b1+b2>120)e.push('EQUIPAJE TOTAL > 120 lb');if(m&&TW>0&&(CG<FWD||CG>47.3))e.push('CG FUERA ('+FWD.toFixed(2)+' - 47.3)');if(e.length==0){event.value='DENTRO DE LIMITES  (CG '+f2(CG)+' in)';event.target.textColor=color.black;event.target.fillColor=['RGB',0.75,0.93,0.78];}else{event.value=e.join(' - ');event.target.textColor=color.white;event.target.fillColor=['RGB',0.78,0.15,0.12];}",
     "fwd_txt": "var d=this;var MT={\"OB-2012\": [1690.7, 40.34]};function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?0:v;}var m=MT[d.getField('mat').value];var ew=m?m[0]:0,ea=m?m[1]:0;var g=n('comb_gal'),pk=n('pil_kg'),xk=n('pas_kg'),tk=n('tras_kg'),b1=n('eq1'),b2=n('eq2');var fw=g*6.0,pw=pk*2.2046,xw=xk*2.2046,tw=tk*2.2046;var em=ew*ea/1000,fm=fw*48.0/1000,pm=pw*37.0/1000,xm=xw*37.0/1000,tm=tw*73.0/1000,b1m=b1*95.0/1000,b2m=b2*123.0/1000;var TW=ew+fw+pw+xw+tw+b1+b2,TM=em+fm+pm+xm+tm+b1m+b2m,CG=TW>0?TM*1000/TW:0;var FWD=TW<=1950?35.0:35.0+(40.0-35.0)*(TW-1950)/(2450-1950);function f1(x){return x.toFixed(1);}function f2(x){return x.toFixed(2);}event.value=TW>0?('Limites de CG a este peso: '+FWD.toFixed(2)+' a 47.3 in   |   Max. despegue 2450 lb'):'';"
    },
    "limpiar_js": "this.resetForm([\"mat\",\"comb_gal\",\"pil_kg\",\"pas_kg\",\"tras_kg\",\"eq1\",\"eq2\"]);",
    "notas": "<p>Kg × 2.2046. Combustible × 6 lb/gal (usable máx. 53 gal). Brazos POH 172R: combustible 48 · asientos delanteros 37 · trasero 73 · equipaje 95 / 123 in. Rampa máx. 2457 lb (POH: 7 lb para arranque, rodaje y run-up). Los cálculos funcionan en <b>Adobe Acrobat Reader</b>.</p>"
   },
   "xw_demo": 15,
   "orden": {
    "PRE": [
     "pyb",
     "pyb2",
     "wx",
     "nav",
     "vlim",
     "vlim2",
     "flujos",
     "perf",
     "perf2",
     "perf3",
     "perf4",
     "nlim",
     "nperf",
     "nperf2"
    ],
    "VUELO": [
     "b1",
     "b2",
     "b3",
     "n1",
     "n1b",
     "atc",
     "n2",
     "n3",
     "n4",
     "atis",
     "n5",
     "n6"
    ],
    "EMERG": [
     "e0",
     "e1",
     "e2",
     "e2b",
     "e3",
     "e3b",
     "e4",
     "e5",
     "e6"
    ],
    "HERR": [
     "mas",
     "calc",
     "borrador",
     "maniobras",
     "minimos"
    ]
   },
   "qrc_velocidades": {
    "DEPARTURE": [
     [
      "Rotation *",
      "55",
      "0"
     ],
     [
      "Best Angle Climb",
      "60",
      "0"
     ],
     [
      "Best Rate Climb",
      "79",
      "0"
     ]
    ],
    "CRUISE": [
     [
      "Economy",
      "102",
      "0",
      "2100 RPM",
      "6.6 GPH",
      "57%"
     ],
     [
      "Normal",
      "116",
      "0",
      "2300 RPM",
      "8.2 GPH",
      "71%"
     ],
     [
      "Maximum",
      "122",
      "0",
      "2400 RPM",
      "9.2 GPH",
      "80%"
     ]
    ],
    "ARRIVAL": [
     [
      "Approach",
      "75",
      "10 / 20",
      "1800 RPM (initially)"
     ],
     [
      "Short Final *",
      "65",
      "30",
      "Idle - 1200 RPM"
     ]
    ],
    "NOTAS": [
     "Short field w/ obstacle: 10 flaps, climb 57 until clear",
     "Soft or short field w/ obstacle: 10 flaps",
     "* Adjust speeds as needed for conditions",
     "The initiation and completion of all checklists shall be announced"
    ]
   },
   "emerg_velocidades": [
    [
     "Engine failure",
     "60 KIAS flaps DOWN  ·  65 KIAS flaps UP"
    ],
    [
     "Maneuvering 2450 lb",
     "99 KIAS"
    ],
    [
     "Maximum glide",
     "65 KIAS"
    ]
   ],
   "no_olvidar": [
    "SERENITY",
    "FLY THE PLANE",
    "ENSURE FIELD",
    "COMMUNICATE"
   ],
   "paginas": [
    {
     "id": "inicio",
     "grupo": "HERR",
     "titulo": "Cessna 172R  ·  EFB",
     "corto": "Inicio",
     "sub": "OB-2012 (+ datos del 172N OB-2182)  ·  según el uso en el vuelo",
     "fuente": null,
     "bloques": [
      {
       "tipo": "enlaces",
       "titulo": "1 · ANTES DEL VUELO",
       "items": [
        {
         "label": "PESO Y BALANCE",
         "pagina": "pyb"
        },
        {
         "label": "METAR DE LA RUTA",
         "pagina": "wx"
        },
        {
         "label": "NAVEGACIÓN",
         "pagina": "nav"
        },
        {
         "label": "VELOCIDADES",
         "pagina": "vlim"
        },
        {
         "label": "CALLOUTS / FLUJOS",
         "pagina": "flujos"
        },
        {
         "label": "PERFORMANCE",
         "pagina": "perf"
        }
       ],
       "nota": "se prepara en tierra"
      },
      {
       "tipo": "enlaces",
       "titulo": "2 · EN VUELO",
       "items": [
        {
         "label": "BRIEFINGS",
         "pagina": "b1"
        },
        {
         "label": "CHECKLIST NORMAL",
         "pagina": "n1"
        },
        {
         "label": "AUTORIZACIÓN ATC",
         "pagina": "atc"
        },
        {
         "label": "EMERGENCIAS",
         "pagina": "e0"
        },
        {
         "label": "CARTAS",
         "pagina": "cartas"
        },
        {
         "label": "ATIS / LLEGADA",
         "pagina": "atis"
        }
       ],
       "nota": "en orden de uso"
      },
      {
       "tipo": "enlaces",
       "titulo": "3 · HERRAMIENTAS Y RECORDATORIOS",
       "items": [
        {
         "label": "CALCULADORA",
         "pagina": "calc"
        },
        {
         "label": "BORRADOR",
         "pagina": "borrador"
        },
        {
         "label": "MANIOBRAS",
         "pagina": "maniobras"
        },
        {
         "label": "QUÉ TIENE EL AVIÓN",
         "pagina": "minimos"
        },
        {
         "label": "DATOS 172N",
         "pagina": "nlim"
        },
        {
         "label": "ÍNDICE COMPLETO",
         "pagina": "mas"
        }
       ]
      },
      {
       "tipo": "aviso",
       "titulo": "AVISO",
       "nivel": "rojo",
       "html": "<p><b>Ayuda de referencia personal.</b> No reemplaza al POH aprobado ni a la checklist oficial de la aeronave o de la escuela. Ante cualquier diferencia, manda el POH.</p><p>Fuentes: Quick Reference y Emergency Checklist <b>Cessna 172R</b> de ESPAC (aprobadas DGAC 05-11-2013), tabla «Aeronaves» de la escuela, POH Cessna 172R y notas propias del piloto. <b>Las checklists son del 172R:</b> no usarlas en el 172N (motor de carburador). Revisar con el instructor antes de usarlo en vuelo.</p><p><b>Rev. 1 - 05 DIC 2026 (revisar con el instructor antes de usar en vuelo)</b></p>"
      }
     ]
    },
    {
     "id": "pyb",
     "grupo": "PRE",
     "titulo": "Peso y balance",
     "corto": "P&B cálculo",
     "sub": "Elige la matrícula y llena los campos amarillos",
     "fuente": null,
     "bloques": [
      {
       "tipo": "especial",
       "id": "pyb"
      },
      {
       "tipo": "campos",
       "campos": [
        {
         "k": "mat",
         "label": "Matrícula",
         "opciones": [
          "Elegir",
          "OB-2012"
         ],
         "valor_inicial": "Elegir"
        }
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "Formulario",
       "cols": [
        "Concepto",
        "Dato",
        "Peso lb",
        "Brazo in",
        "Mom./1000"
       ],
       "filas": [
        [
         "Peso vacío",
         "",
         "campo_calculado:ew_w",
         "campo_calculado:ew_a",
         "campo_calculado:ew_m"
        ],
        [
         "Combustible (gal)",
         "entrada:comb_gal",
         "campo_calculado:comb_w",
         "48",
         "campo_calculado:comb_m"
        ],
        [
         "Piloto (kg)",
         "entrada:pil_kg",
         "campo_calculado:pil_w",
         "37",
         "campo_calculado:pil_m"
        ],
        [
         "Acompañante (kg)",
         "entrada:pas_kg",
         "campo_calculado:pas_w",
         "37",
         "campo_calculado:pas_m"
        ],
        [
         "Asiento trasero (kg)",
         "entrada:tras_kg",
         "campo_calculado:tras_w",
         "73",
         "campo_calculado:tras_m"
        ],
        [
         "Equipaje área 1 (lb)",
         "entrada:eq1",
         "campo_calculado:eq1_w",
         "95",
         "campo_calculado:eq1_m"
        ],
        [
         "Equipaje área 2 (lb)",
         "entrada:eq2",
         "campo_calculado:eq2_w",
         "123",
         "campo_calculado:eq2_m"
        ],
        [
         "TOTAL",
         "",
         "campo_calculado:tot_w",
         "campo_calculado:cg",
         "campo_calculado:tot_m"
        ]
       ],
       "nota": "Celdas «entrada:X» = campo editable X; «campo_calculado:X» = resultado del script X (ver pyb.campos_js). Bajo la columna Brazo de TOTAL va el CG: «↑ CG (in)»."
      },
      {
       "tipo": "campos",
       "titulo": "Resultado",
       "campos": [
        {
         "k": "estado",
         "label": "Estado (dentro / fuera de límites)",
         "calculado": true
        },
        {
         "k": "fwd_txt",
         "label": "Límites de CG a este peso",
         "calculado": true
        }
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>Kg × 2.2046. Combustible × 6 lb/gal (usable máx. 53 gal). Brazos POH 172R: combustible 48 · asientos delanteros 37 · trasero 73 · equipaje 95 / 123 in. Rampa máx. 2457 lb (POH: 7 lb para arranque, rodaje y run-up). Los cálculos funcionan en <b>Adobe Acrobat Reader</b>.</p>"
      },
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "Referencia y límites  »",
         "pagina": "pyb2"
        }
       ]
      }
     ]
    },
    {
     "id": "pyb2",
     "grupo": "PRE",
     "titulo": "Peso y balance · referencia",
     "corto": "P&B referencia",
     "sub": "Límites POH 172R · pesos vacíos ESPAC",
     "fuente": null,
     "bloques": [
      {
       "tipo": "tabla",
       "titulo": "LÍMITES (normal category)",
       "cols": [],
       "filas": [
        [
         "Max takeoff / landing",
         "2450 lb"
        ],
        [
         "Max ramp",
         "2457 lb"
        ],
        [
         "Equipaje área 1 (est. 82–108)",
         "120 lb máx"
        ],
        [
         "Equipaje área 2 (est. 108–142)",
         "50 lb máx"
        ],
        [
         "Equipaje áreas 1 + 2",
         "120 lb máx"
        ],
        [
         "CG delantero",
         "35.0 in ≤1950 lb → 40.0 in a 2450 lb"
        ],
        [
         "CG trasero",
         "47.3 in"
        ],
        [
         "Brazos",
         "comb. 48 · del. 37 · tras. 73 · eq. 95 / 123"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "PESOS VACÍOS (tabla «Aeronaves»)",
       "cols": [
        "Matrícula",
        "Peso (lb)",
        "Brazo (in)",
        "Momento/1000"
       ],
       "filas": [
        [
         "OB-2012",
         "1690.7",
         "40.34",
         "68.20"
        ]
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>172N (OB-2182): su POH no trae el peso vacío del avión (el formulario de pesaje está en blanco). Pedir el último pesaje para agregarlo.</p><p>Utility category (POH): máx. 2100 lb, sin asiento trasero ni equipaje.</p>"
      }
     ]
    },
    {
     "id": "wx",
     "grupo": "PRE",
     "titulo": "METAR de la ruta",
     "corto": "METAR ruta",
     "sub": "Ruta de hoy · AeroWeather · aviationweather.gov",
     "fuente": null,
     "bloques": [
      {
       "tipo": "especial",
       "id": "wx",
       "boton": "VER METAR Y TAF DE LA RUTA",
       "js_boton": "var s=String(this.getField('ruta_wx').value).toUpperCase().replace(/[^A-Z0-9]+/g,' ');var a=s.split(' '),ids=[];for(var i=0;i<a.length;i++){if(a[i].length==4)ids.push(a[i]);}if(ids.length==0){app.alert('Escribe al menos un codigo OACI, por ejemplo SPHI SPRU');}else{app.launchURL('https://aviationweather.gov/api/data/metar?ids='+ids.join(',')+'&taf=true&format=raw&hours=2',true);}"
      },
      {
       "tipo": "campos",
       "titulo": "RUTA DE HOY",
       "campos": [
        {
         "k": "ruta_wx",
         "label": "Escribe los OACI separados por espacio (ej.: SPHI SPRU) y toca el botón."
        }
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "Abre el texto crudo (METAR + TAF, últimas 2 h) en el navegador. Necesita internet y Acrobat Reader o PDF Expert."
      },
      {
       "tipo": "enlaces",
       "titulo": "POR AERÓDROMO",
       "nota": "enlace directo",
       "items": [
        {
         "icao": "SPHI",
         "label": "Abrir en AeroWeather",
         "url": "aeroweather://showLocation/icao=SPHI"
        },
        {
         "icao": "SPHI",
         "label": "METAR / TAF web",
         "url": "https://aviationweather.gov/api/data/metar?ids=SPHI&taf=true&format=raw&hours=2"
        },
        {
         "icao": "SPRU",
         "label": "Abrir en AeroWeather",
         "url": "aeroweather://showLocation/icao=SPRU"
        },
        {
         "icao": "SPRU",
         "label": "METAR / TAF web",
         "url": "https://aviationweather.gov/api/data/metar?ids=SPRU&taf=true&format=raw&hours=2"
        },
        {
         "icao": "SPJC",
         "label": "Abrir en AeroWeather",
         "url": "aeroweather://showLocation/icao=SPJC"
        },
        {
         "icao": "SPJC",
         "label": "METAR / TAF web",
         "url": "https://aviationweather.gov/api/data/metar?ids=SPJC&taf=true&format=raw&hours=2"
        },
        {
         "icao": "SPUR",
         "label": "Abrir en AeroWeather",
         "url": "aeroweather://showLocation/icao=SPUR"
        },
        {
         "icao": "SPUR",
         "label": "METAR / TAF web",
         "url": "https://aviationweather.gov/api/data/metar?ids=SPUR&taf=true&format=raw&hours=2"
        },
        {
         "icao": "SPQU",
         "label": "Abrir en AeroWeather",
         "url": "aeroweather://showLocation/icao=SPQU"
        },
        {
         "icao": "SPQU",
         "label": "METAR / TAF web",
         "url": "https://aviationweather.gov/api/data/metar?ids=SPQU&taf=true&format=raw&hours=2"
        },
        {
         "icao": "SPZO",
         "label": "Abrir en AeroWeather",
         "url": "aeroweather://showLocation/icao=SPZO"
        },
        {
         "icao": "SPZO",
         "label": "METAR / TAF web",
         "url": "https://aviationweather.gov/api/data/metar?ids=SPZO&taf=true&format=raw&hours=2"
        }
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>«Abrir en AeroWeather» usa el enlace propio de la app (aeroweather://), así que necesita AeroWeather instalada (la versión Lite usa otro enlace). La información es de ayuda: el briefing oficial sigue siendo el de CORPAC / ATS.</p>"
      }
     ]
    },
    {
     "id": "nav",
     "grupo": "PRE",
     "titulo": "Navegación",
     "corto": "Navegación",
     "sub": "Distancias y tiempos C172 (90 kt ≈ 1.5 NM/min) · tus notas",
     "fuente": null,
     "bloques": [
      {
       "tipo": "tabla",
       "cols": [
        "Tramo",
        "NM",
        "C172"
       ],
       "filas": [
        [
         "Trujillo – Pacasmayo",
         "49",
         "32 min"
        ],
        [
         "Pacasmayo – Chiclayo",
         "40",
         "27 min"
        ],
        [
         "Pacasmayo – Puémape",
         "6",
         "4 min"
        ],
        [
         "Pacasmayo – Chicama",
         "18",
         "12 min"
        ],
        [
         "Pacasmayo – Cherrepe",
         "16",
         "11 min"
        ],
        [
         "Pacasmayo – San Pedro de Lloc",
         "5",
         "3 min"
        ],
        [
         "Trujillo – Puerto Chicama",
         "30",
         "20 min"
        ],
        [
         "Trujillo – Puémape",
         "42",
         "28 min"
        ],
        [
         "Chiclayo – Cherrepe",
         "24",
         "16 min"
        ],
        [
         "Chiclayo – Eten",
         "8",
         "5 min"
        ],
        [
         "SPRU – Salaverry",
         "12",
         "8 min"
        ],
        [
         "SPRU – IF",
         "12",
         "8 min"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "RUMBOS Y COMBUSTIBLE (C172, 90 kt)",
       "cols": [
        "Ruta",
        "TC",
        "Tiempo",
        "5.5 GPH",
        "6.0 GPH"
       ],
       "filas": [
        [
         "SPYO → SPRU",
         "145°",
         "32 min",
         "2.9 gal",
         "3.2 gal"
        ],
        [
         "SPRU → SPYO",
         "325°",
         "32 min",
         "",
         ""
        ],
        [
         "SPHI → SPYO",
         "157°",
         "27 min",
         "2.5 gal",
         "2.7 gal"
        ]
       ]
      },
      {
       "tipo": "texto",
       "html": "<p>Ida y vuelta Trujillo: 5.8 gal (5.5 GPH) · 6.4 gal (6.0 GPH). Ida y vuelta Chiclayo: 5.0 / 5.4 gal. W = por el mar · E = por tierra.</p><p><b>Ojo:</b> el QRC del 172R da 6.6 GPH en crucero económico y 8.2 GPH en normal. Con 8.2 GPH, 32 min son ≈ 4.4 gal.</p>"
      }
     ]
    },
    {
     "id": "vlim",
     "grupo": "PRE",
     "titulo": "Velocidades y límites",
     "corto": "Velocidades",
     "sub": "172R (este EFB) y 172N · notas «172.txt» y POH 172R secc. 2",
     "fuente": null,
     "bloques": [
      {
       "tipo": "tabla",
       "titulo": "VELOCIDADES (KIAS)",
       "cols": [
        "",
        "172R",
        "172N"
       ],
       "filas": [
        [
         "Vr · Vx · Vy",
         "55 · 60 · 79",
         "55 · 60 · 79"
        ],
        [
         "V glide",
         "65",
         "65"
        ],
        [
         "Vs · Vso",
         "44 · 33",
         "47 · 41"
        ],
        [
         "Vfe 10°",
         "110",
         "85 *"
        ],
        [
         "Vfe resto de flaps",
         "85",
         "85"
        ],
        [
         "Vno",
         "129",
         "128"
        ],
        [
         "Vne",
         "163",
         "160"
        ],
        [
         "Approach · short final",
         "75 · 65",
         "75 · 65"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "VELOCIDAD DE MANIOBRA (Va)",
       "cols": [
        "",
        "172R",
        "172N"
       ],
       "filas": [
        [
         "Peso máx.",
         "99 (2450 lb)",
         "97 (2300 lb)"
        ],
        [
         "Intermedio",
         "92 (2000 lb)",
         "89 (1950 lb)"
        ],
        [
         "1600 lb",
         "82",
         "80"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "PESOS Y COMBUSTIBLE",
       "cols": [
        "",
        "172R",
        "172N"
       ],
       "filas": [
        [
         "Max ramp",
         "2457 lb",
         "2357 lb **"
        ],
        [
         "Max takeoff",
         "2450 lb",
         "2300 lb"
        ],
        [
         "Max landing",
         "2450 lb",
         "2300 lb"
        ],
        [
         "Combustible total / usable",
         "56 / 53 gal",
         "43 / 40 gal"
        ],
        [
         "Equipaje área 1 / área 2",
         "120 / 50 lb",
         "120 / 50 lb"
        ]
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>* POH 172N: Vfe 85 KIAS con cualquier flap (tus notas decían 110 a 10°, que es del R). ** Dato de tus notas; el POH del N no trae peso de rampa. Viento cruzado demostrado 15 kt (no es limitación). Despegue y aterrizaje con el selector en BOTH.</p>"
      },
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "Límites y performance del 172N (POH)",
         "pagina": "nlim"
        }
       ]
      }
     ]
    },
    {
     "id": "vlim2",
     "grupo": "PRE",
     "titulo": "Motor y sistemas",
     "corto": "Motor/sistemas",
     "sub": "Notas «172.txt» · POH 172R secc. 2",
     "fuente": null,
     "bloques": [
      {
       "tipo": "tabla",
       "titulo": "MOTOR",
       "cols": [
        "",
        "172R",
        "172N"
       ],
       "filas": [
        [
         "Motor",
         "IO-360-L2A",
         "O-320-H2AD"
        ],
        [
         "Potencia",
         "160 BHP 2400 RPM",
         "160 BHP 2700 RPM"
        ],
        [
         "Aceite máx. / mín.",
         "9 / 5 qt",
         "7 / 5 qt"
        ],
        [
         "Presión de aceite",
         "20 – 115 psi",
         "25 – 100 psi"
        ],
        [
         "Temp. aceite máx.",
         "245 °F",
         "245 °F"
        ],
        [
         "Magnetos",
         "150 / 50 RPM",
         "150 / 50 RPM"
        ],
        [
         "Estática full throttle",
         "2065 – 2165 RPM",
         "—"
        ],
        [
         "Techo de servicio",
         "13,500 ft",
         "14,200 ft"
        ],
        [
         "Ascenso nivel del mar",
         "720 fpm",
         "770 fpm"
        ],
        [
         "Llantas nariz / princ.",
         "34 / 28 psi",
         "31 / 29 psi"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "SISTEMAS (notas)",
       "cols": [],
       "filas": [
        [
         "Vacuum",
         "4.5 – 5.5 inHg · low vacuum < 3.0"
        ],
        [
         "Eléctrico",
         "28 V DC · alternador 60 A"
        ],
        [
         "Batería",
         "24 V · 17 A(h)"
        ],
        [
         "Low voltage",
         "se enciende a 24.5 V"
        ],
        [
         "Anunciador",
         "low oil press. · vacuum · alternador · low fuel"
        ],
        [
         "Electrical bus 1",
         "turn coord. · strobes · taxi · pitot"
        ],
        [
         "Electrical bus 2",
         "fuel pump · landing · beacon · flaps"
        ],
        [
         "Avionics bus 1",
         "transponder · ADF · NAV/COM 2"
        ],
        [
         "Avionics bus 2",
         "avionics fan · NAV/COM 1"
        ]
       ]
      }
     ]
    },
    {
     "id": "flujos",
     "grupo": "PRE",
     "titulo": "Callouts y flujos",
     "corto": "Callouts",
     "sub": "Notas del piloto",
     "fuente": null,
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "1 · DESPEGUE",
       "items": [
        [
         "Take Off Power Set",
         ""
        ],
        [
         "Engine Readings Green",
         ""
        ],
        [
         "Airspeed Alive",
         ""
        ],
        [
         "VR (55 KIAS)",
         ""
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "2 · 500 ft o altura de seguridad",
       "items": [
        [
         "Throttle",
         "SET"
        ],
        [
         "Mixture",
         "RICH"
        ],
        [
         "Flaps",
         "UP"
        ],
        [
         "Airspeed",
         "VY 79"
        ],
        [
         "Engine Readings",
         "GREEN"
        ],
        [
         "Landing Lights",
         "OFF"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "3 · 1000 ft antes de la altitud de crucero / de nivelación",
       "items": [
        [
         "Callout",
         "\"1000 TO GO\""
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "4 · DESCENSO",
       "items": [
        [
         "Mixture",
         "RICH"
        ],
        [
         "Throttle",
         "REDUCE"
        ],
        [
         "Power",
         "SET"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "5 · BEFORE LANDING",
       "items": [
        [
         "Mixture",
         "RICH"
        ],
        [
         "Throttle",
         "REDUCED"
        ],
        [
         "Landing Light",
         "ON"
        ]
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>El C172R es de inyección: no tiene carb heat (en tus notas venía del C152).</p>"
      },
      {
       "tipo": "tabla",
       "titulo": "PERFIL DE FLAPS",
       "cols": [
        "Aproximación",
        "Punto",
        "Flaps"
       ],
       "filas": [
        [
         "VFR directa",
         "1500 ft",
         "10°"
        ],
        [
         "VFR directa",
         "1000 ft",
         "20°"
        ],
        [
         "VFR directa",
         "500 ft",
         "30°"
        ],
        [
         "VOR / ILS",
         "FAF",
         "10°"
        ],
        [
         "VOR / ILS",
         "2 NM antes",
         "20°"
        ]
       ]
      }
     ]
    },
    {
     "id": "perf",
     "grupo": "PRE",
     "titulo": "Despegue pista corta",
     "corto": "Perf. despegue",
     "sub": "POH 172R fig. 5-5 · flaps 10 · 2450 lb · asfalto seco · viento 0",
     "fuente": null,
     "bloques": [
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>Carrera en tierra / total sobre 50 ft (pies). Lift off 51 KIAS, 57 KIAS a 50 ft.</p>"
      },
      {
       "tipo": "tabla",
       "cols": [
        "Alt. presión",
        "0 °C",
        "10 °C",
        "20 °C",
        "30 °C",
        "40 °C"
       ],
       "filas": [
        [
         "SL",
         "845/1510",
         "910/1625",
         "980/1745",
         "1055/1875",
         "1135/2015"
        ],
        [
         "1000",
         "925/1660",
         "1000/1790",
         "1075/1925",
         "1160/2070",
         "1245/2220"
        ],
        [
         "2000",
         "1015/1830",
         "1095/1970",
         "1185/2125",
         "1275/2290",
         "1365/2455"
        ],
        [
         "3000",
         "1115/2020",
         "1205/2185",
         "1305/2360",
         "1400/2540",
         "1505/2730"
        ],
        [
         "4000",
         "1230/2245",
         "1330/2430",
         "1435/2630",
         "1545/2830",
         "1655/3045"
        ],
        [
         "5000",
         "1355/2500",
         "1470/2715",
         "1585/2945",
         "1705/3175",
         "1830/3430"
        ],
        [
         "6000",
         "1500/2805",
         "1625/3060",
         "1750/3315",
         "1880/3590",
         "2020/3895"
        ],
        [
         "7000",
         "1660/3170",
         "1795/3470",
         "1935/3770",
         "2085/4105",
         "2240/4485"
        ],
        [
         "8000",
         "1840/3620",
         "1995/3975",
         "2150/4345",
         "2315/4775",
         "—"
        ]
       ]
      },
      {
       "tipo": "texto",
       "html": "<ul><li>Restar 10 % por cada 9 kt de viento de frente.</li><li>Viento de cola hasta 10 kt: sumar 10 % por cada 2 kt.</li><li>Pista de pasto seco: sumar 15 % de la carrera en tierra.</li><li>Sobre 3000 ft de elevación: empobrecer para máx. RPM en estática a full throttle.</li><li>«—»: performance de ascenso mínima.</li></ul>"
      },
      {
       "tipo": "texto",
       "html": "<p><b>Nivel del mar, 15 °C (tus notas):</b> 945 ft carrera · 1685 ft sobre 50 ft.</p>"
      }
     ]
    },
    {
     "id": "perf2",
     "grupo": "PRE",
     "titulo": "Aterrizaje pista corta",
     "corto": "Perf. aterrizaje",
     "sub": "POH 172R fig. 5-11 · flaps 30 · sin potencia · frenado máx.",
     "fuente": null,
     "bloques": [
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>Carrera en tierra / total sobre 50 ft (pies). 62 KIAS a 50 ft.</p>"
      },
      {
       "tipo": "tabla",
       "cols": [
        "Alt. presión",
        "0 °C",
        "10 °C",
        "20 °C",
        "30 °C",
        "40 °C"
       ],
       "filas": [
        [
         "SL",
         "525/1250",
         "540/1280",
         "560/1310",
         "580/1340",
         "600/1370"
        ],
        [
         "1000",
         "545/1280",
         "560/1310",
         "580/1345",
         "600/1375",
         "620/1405"
        ],
        [
         "2000",
         "565/1310",
         "585/1345",
         "605/1375",
         "625/1410",
         "645/1440"
        ],
        [
         "3000",
         "585/1345",
         "605/1380",
         "625/1415",
         "650/1445",
         "670/1480"
        ],
        [
         "4000",
         "605/1380",
         "630/1415",
         "650/1450",
         "670/1485",
         "695/1520"
        ],
        [
         "5000",
         "630/1415",
         "650/1455",
         "675/1490",
         "700/1525",
         "720/1560"
        ],
        [
         "6000",
         "655/1455",
         "675/1490",
         "700/1530",
         "725/1565",
         "750/1605"
        ],
        [
         "7000",
         "680/1495",
         "705/1535",
         "730/1570",
         "755/1610",
         "775/1650"
        ],
        [
         "8000",
         "705/1535",
         "730/1575",
         "755/1615",
         "780/1655",
         "810/1695"
        ]
       ]
      },
      {
       "tipo": "texto",
       "html": "<ul><li>Restar 10 % por cada 9 kt de viento de frente.</li><li>Viento de cola hasta 10 kt: sumar 10 % por cada 2 kt.</li><li>Pista de pasto seco: sumar 45 % de la carrera en tierra.</li><li>Sin flaps: aproximación +7 KIAS y 35 % más de distancia.</li></ul>"
      },
      {
       "tipo": "texto",
       "html": "<p><b>Nivel del mar, 15 °C (tus notas):</b> 550 ft carrera · 1295 ft sobre 50 ft.</p>"
      }
     ]
    },
    {
     "id": "perf3",
     "grupo": "PRE",
     "titulo": "Ascenso y crucero",
     "corto": "Ascenso/crucero",
     "sub": "POH 172R fig. 5-7 y 5-8 · 2450 lb",
     "fuente": null,
     "bloques": [
      {
       "tipo": "tabla",
       "titulo": "ASCENSO: TIEMPO, COMBUSTIBLE Y DISTANCIA (desde nivel del mar)",
       "cols": [
        "Alt.",
        "°C",
        "KIAS",
        "fpm",
        "min",
        "gal",
        "NM"
       ],
       "filas": [
        [
         "1000",
         "13",
         "78",
         "670",
         "1",
         "0.4",
         "2"
        ],
        [
         "2000",
         "11",
         "77",
         "625",
         "3",
         "0.7",
         "4"
        ],
        [
         "3000",
         "9",
         "76",
         "575",
         "5",
         "1.2",
         "6"
        ],
        [
         "4000",
         "7",
         "76",
         "560",
         "6",
         "1.5",
         "8"
        ],
        [
         "5000",
         "5",
         "75",
         "515",
         "8",
         "1.8",
         "11"
        ],
        [
         "6000",
         "3",
         "74",
         "465",
         "10",
         "2.1",
         "14"
        ],
        [
         "7000",
         "1",
         "73",
         "415",
         "13",
         "2.5",
         "17"
        ],
        [
         "8000",
         "-1",
         "72",
         "365",
         "15",
         "3.0",
         "21"
        ]
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>+1.1 gal por arranque, rodaje y despegue · +10 % por cada 10 °C sobre estándar · empobrecer sobre 3000 ft.</p>"
      },
      {
       "tipo": "tabla",
       "titulo": "CRUCERO · temp. estándar · %BHP / KTAS / GPH",
       "cols": [
        "RPM",
        "2000 ft",
        "4000 ft",
        "6000 ft",
        "8000 ft"
       ],
       "filas": [
        [
         "2400",
         "—",
         "—",
         "—",
         "80 / 122 / 9.2"
        ],
        [
         "2350",
         "—",
         "—",
         "80 / 120 / 9.2",
         "76 / 119 / 8.7"
        ],
        [
         "2300",
         "—",
         "79 / 117 / 9.1",
         "75 / 117 / 8.6",
         "71 / 116 / 8.2"
        ],
        [
         "2250",
         "79 / 115 / 9.0",
         "75 / 114 / 8.6",
         "71 / 114 / 8.1",
         "—"
        ],
        [
         "2200",
         "74 / 112 / 8.5",
         "70 / 111 / 8.1",
         "67 / 111 / 7.7",
         "64 / 110 / 7.3"
        ],
        [
         "2100",
         "65 / 106 / 7.5",
         "62 / 105 / 7.1",
         "60 / 104 / 6.9",
         "57 / 102 / 6.6"
        ],
        [
         "2000",
         "58 / 99 / 6.6",
         "55 / 98 / 6.4",
         "53 / 96 / 6.2",
         "52 / 94 / 6.0"
        ],
        [
         "1900",
         "51 / 91 / 5.9",
         "50 / 90 / 5.8",
         "—",
         "—"
        ]
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>Mezcla empobrecida recomendada. Velocidades con carenados: sin carenados, −2 kt.</p>"
      }
     ]
    },
    {
     "id": "perf4",
     "grupo": "PRE",
     "titulo": "Régimen de ascenso · QRC",
     "corto": "Régimen · QRC",
     "sub": "POH 172R fig. 5-6 · tabla del QRC ESPAC",
     "fuente": null,
     "bloques": [
      {
       "tipo": "tabla",
       "titulo": "RÉGIMEN MÁXIMO DE ASCENSO (fpm) · flaps up · full throttle",
       "cols": [
        "Alt.",
        "KIAS",
        "−20 °C",
        "0 °C",
        "20 °C",
        "40 °C"
       ],
       "filas": [
        [
         "SL",
         "79",
         "830",
         "770",
         "705",
         "640"
        ],
        [
         "2000",
         "77",
         "720",
         "655",
         "595",
         "535"
        ],
        [
         "4000",
         "76",
         "645",
         "585",
         "525",
         "465"
        ],
        [
         "6000",
         "74",
         "530",
         "475",
         "415",
         "360"
        ],
        [
         "8000",
         "72",
         "420",
         "365",
         "310",
         "250"
        ],
        [
         "10000",
         "71",
         "310",
         "255",
         "200",
         "145"
        ],
        [
         "12000",
         "69",
         "200",
         "145",
         "—",
         "—"
        ]
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>Mezcla empobrecida sobre 3000 ft para máx. RPM.</p>"
      },
      {
       "tipo": "tabla",
       "titulo": "CRUCERO (QRC)",
       "cols": [
        "",
        "KIAS",
        "RPM",
        "GPH",
        "Potencia"
       ],
       "filas": [
        [
         "Economy",
         "102",
         "2100",
         "6.6",
         "57%"
        ],
        [
         "Normal",
         "116",
         "2300",
         "8.2",
         "71%"
        ],
        [
         "Maximum",
         "122",
         "2400",
         "9.2",
         "80%"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "SALIDA Y LLEGADA (QRC)",
       "cols": [
        "",
        "KIAS",
        "Flaps"
       ],
       "filas": [
        [
         "Rotation *",
         "55",
         "0"
        ],
        [
         "Best Angle Climb",
         "60",
         "0"
        ],
        [
         "Best Rate Climb",
         "79",
         "0"
        ],
        [
         "Approach",
         "75",
         "10 / 20"
        ],
        [
         "Short Final *",
         "65",
         "30"
        ]
       ]
      },
      {
       "tipo": "texto",
       "html": "<ul><li>Short field w/ obstacle: 10 flaps, climb 57 until clear</li><li>Soft or short field w/ obstacle: 10 flaps</li><li>* Adjust speeds as needed for conditions</li><li>Approach: 1800 RPM (initially) · Short final: idle – 1200 RPM</li></ul>"
      }
     ]
    },
    {
     "id": "nlim",
     "grupo": "PRE",
     "titulo": "172N · límites y P&B",
     "corto": "172N límites",
     "sub": "OB-2182 · POH Cessna 172N 1978 secc. 2 y 6",
     "fuente": null,
     "bloques": [
      {
       "tipo": "texto",
       "html": "<p><b>Avión que vuelas pocas veces.</b> No hay checklist ESPAC del 172N: usar la del avión. Las checklists de este EFB son del 172R (inyección) y <b>no aplican al N</b> (carburador).</p>"
      },
      {
       "tipo": "tabla",
       "titulo": "VELOCIDADES (KIAS) · POH",
       "cols": [],
       "filas": [
        [
         "Vne",
         "160"
        ],
        [
         "Vno",
         "128"
        ],
        [
         "Va 2300 / 1950 / 1600 lb",
         "97 / 89 / 80"
        ],
        [
         "Vfe (todos los flaps)",
         "85"
        ],
        [
         "Arco blanco · arco verde",
         "41–85 · 47–128"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "MOTOR · POH",
       "cols": [],
       "filas": [
        [
         "Motor",
         "O-320-H2AD · 160 BHP · 2700 RPM máx"
        ],
        [
         "Estática full throttle",
         "2280 – 2400 RPM"
        ],
        [
         "Tacómetro verde",
         "2200 – 2700 RPM"
        ],
        [
         "Presión aceite",
         "25 mín · verde 60–90 · 100 máx psi"
        ],
        [
         "Temp. aceite",
         "verde 100–245 °F · máx 245"
        ],
        [
         "Carb air temp. (amarillo)",
         "−15 a 5 °C"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "PESO Y BALANCE · POH (normal category)",
       "cols": [],
       "filas": [
        [
         "Max takeoff / landing",
         "2300 lb"
        ],
        [
         "Equipaje área 1 / 2 · total",
         "120 / 50 · 120 lb"
        ],
        [
         "CG delantero",
         "35.0 in ≤1950 lb → 38.5 in a 2300 lb"
        ],
        [
         "CG trasero",
         "47.3 in"
        ],
        [
         "Brazos",
         "del. 37 (34–46) · tras. 73 · eq. 95 / 123"
        ],
        [
         "Combustible (tanques estándar)",
         "43 total · 40 usable gal"
        ]
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p><b>Sin peso vacío de OB-2182:</b> el formulario de pesaje del POH está en blanco. Sin ese dato no se puede calcular el P&amp;B; pedir el último pesaje. Utility category: máx. 2000 lb, CG 35.0–40.5 in (35.5 a 2000 lb), sin asiento trasero ni equipaje.</p>"
      }
     ],
     "modelo": "C172N"
    },
    {
     "id": "nperf",
     "grupo": "PRE",
     "titulo": "172N · despegue pista corta",
     "corto": "172N desp./aterr.",
     "sub": "POH 172N fig. 5-4 · 2300 lb · flaps UP · asfalto seco",
     "fuente": null,
     "bloques": [
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>Carrera / total sobre 50 ft (pies). Lift off 52 KIAS, 59 KIAS a 50 ft.</p>"
      },
      {
       "tipo": "tabla",
       "cols": [
        "Alt. presión",
        "0 °C",
        "10 °C",
        "20 °C",
        "30 °C",
        "40 °C"
       ],
       "filas": [
        [
         "SL",
         "720/1300",
         "775/1390",
         "835/1490",
         "895/1590",
         "960/1700"
        ],
        [
         "1000",
         "790/1420",
         "850/1525",
         "915/1630",
         "980/1745",
         "1050/1865"
        ],
        [
         "2000",
         "865/1555",
         "930/1670",
         "1000/1790",
         "1075/1915",
         "1155/2055"
        ],
        [
         "3000",
         "950/1710",
         "1025/1835",
         "1100/1970",
         "1185/2115",
         "1270/2265"
        ],
        [
         "4000",
         "1045/1880",
         "1125/2025",
         "1210/2175",
         "1300/2335",
         "1400/2510"
        ],
        [
         "5000",
         "1150/2075",
         "1240/2240",
         "1335/2410",
         "1435/2595",
         "1540/2795"
        ],
        [
         "6000",
         "1265/2305",
         "1365/2485",
         "1475/2680",
         "1585/2895",
         "1705/3125"
        ],
        [
         "7000",
         "1400/2565",
         "1510/2770",
         "1630/3000",
         "1755/3245",
         "1890/3515"
        ],
        [
         "8000",
         "1550/2870",
         "1675/3110",
         "1805/3375",
         "1945/3670",
         "2095/3990"
        ]
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>−10 % por cada 9 kt de frente · cola hasta 10 kt: +10 % por cada 2 kt · pasto seco: +15 % de la carrera · sobre 3000 ft empobrecer para máx. RPM.</p>"
      },
      {
       "tipo": "tabla",
       "titulo": "ATERRIZAJE PISTA CORTA · fig. 5-10 · flaps 40 · 60 KIAS a 50 ft",
       "cols": [
        "Alt. presión",
        "0 °C",
        "10 °C",
        "20 °C",
        "30 °C",
        "40 °C"
       ],
       "filas": [
        [
         "SL",
         "495/1205",
         "510/1235",
         "530/1265",
         "545/1295",
         "565/1330"
        ],
        [
         "1000",
         "510/1235",
         "530/1265",
         "550/1300",
         "565/1330",
         "585/1365"
        ],
        [
         "2000",
         "530/1265",
         "550/1300",
         "570/1335",
         "590/1370",
         "610/1405"
        ],
        [
         "3000",
         "550/1300",
         "570/1335",
         "590/1370",
         "610/1405",
         "630/1440"
        ],
        [
         "4000",
         "570/1335",
         "590/1370",
         "615/1410",
         "635/1445",
         "655/1480"
        ],
        [
         "5000",
         "590/1370",
         "615/1415",
         "635/1450",
         "655/1485",
         "680/1525"
        ],
        [
         "6000",
         "615/1415",
         "640/1455",
         "660/1490",
         "685/1535",
         "705/1570"
        ],
        [
         "7000",
         "640/1455",
         "660/1495",
         "685/1535",
         "710/1575",
         "730/1615"
        ],
        [
         "8000",
         "665/1500",
         "690/1540",
         "710/1580",
         "735/1620",
         "760/1665"
        ]
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>Mismas correcciones de viento · pasto seco: +45 % de la carrera.</p>"
      }
     ],
     "modelo": "C172N"
    },
    {
     "id": "nperf2",
     "grupo": "PRE",
     "titulo": "172N · ascenso y crucero",
     "corto": "172N asc./crucero",
     "sub": "POH 172N fig. 5-5, 5-6 y 5-7 · 2300 lb",
     "fuente": null,
     "bloques": [
      {
       "tipo": "tabla",
       "titulo": "RÉGIMEN MÁXIMO DE ASCENSO (fpm)",
       "cols": [
        "Alt.",
        "KIAS",
        "−20 °C",
        "0 °C",
        "20 °C",
        "40 °C"
       ],
       "filas": [
        [
         "SL",
         "73",
         "875",
         "815",
         "755",
         "695"
        ],
        [
         "2000",
         "72",
         "765",
         "705",
         "650",
         "590"
        ],
        [
         "4000",
         "71",
         "655",
         "600",
         "545",
         "485"
        ],
        [
         "6000",
         "70",
         "545",
         "495",
         "440",
         "385"
        ],
        [
         "8000",
         "69",
         "440",
         "390",
         "335",
         "280"
        ],
        [
         "10000",
         "68",
         "335",
         "285",
         "230",
         "—"
        ],
        [
         "12000",
         "67",
         "230",
         "180",
         "—",
         "—"
        ]
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "TIEMPO, COMBUSTIBLE Y DISTANCIA (desde nivel del mar)",
       "cols": [
        "Alt.",
        "°C",
        "KIAS",
        "fpm",
        "min",
        "gal",
        "NM"
       ],
       "filas": [
        [
         "1000",
         "13",
         "73",
         "725",
         "1",
         "0.3",
         "2"
        ],
        [
         "2000",
         "11",
         "72",
         "675",
         "3",
         "0.6",
         "3"
        ],
        [
         "3000",
         "9",
         "72",
         "630",
         "4",
         "0.9",
         "5"
        ],
        [
         "4000",
         "7",
         "71",
         "580",
         "6",
         "1.2",
         "8"
        ],
        [
         "5000",
         "5",
         "71",
         "535",
         "8",
         "1.6",
         "10"
        ],
        [
         "6000",
         "3",
         "70",
         "485",
         "10",
         "1.9",
         "12"
        ],
        [
         "7000",
         "1",
         "69",
         "440",
         "12",
         "2.3",
         "15"
        ],
        [
         "8000",
         "-1",
         "69",
         "390",
         "15",
         "2.7",
         "19"
        ]
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>+1.1 gal arranque, rodaje y despegue · +10 % por cada 10 °C sobre estándar.</p>"
      },
      {
       "tipo": "tabla",
       "titulo": "CRUCERO · temp. estándar · %BHP / KTAS / GPH",
       "cols": [
        "RPM",
        "2000 ft",
        "4000 ft",
        "6000 ft",
        "8000 ft"
       ],
       "filas": [
        [
         "2650",
         "—",
         "—",
         "—",
         "75 / 122 / 8.4"
        ],
        [
         "2600",
         "—",
         "—",
         "75 / 120 / 8.4",
         "71 / 120 / 8.0"
        ],
        [
         "2550",
         "—",
         "75 / 118 / 8.4",
         "—",
         "—"
        ],
        [
         "2500",
         "75 / 116 / 8.4",
         "71 / 115 / 8.0",
         "67 / 115 / 7.6",
         "64 / 114 / 7.2"
        ],
        [
         "2400",
         "67 / 111 / 7.5",
         "64 / 110 / 7.1",
         "60 / 109 / 6.8",
         "58 / 109 / 6.5"
        ],
        [
         "2300",
         "60 / 105 / 6.7",
         "57 / 105 / 6.4",
         "54 / 104 / 6.2",
         "52 / 103 / 6.0"
        ],
        [
         "2200",
         "53 / 100 / 6.1",
         "51 / 99 / 5.9",
         "49 / 98 / 5.7",
         "47 / 97 / 5.5"
        ],
        [
         "2100",
         "47 / 94 / 5.6",
         "46 / 93 / 5.5",
         "44 / 92 / 5.4",
         "—"
        ]
       ]
      }
     ],
     "modelo": "C172N"
    },
    {
     "id": "b1",
     "grupo": "VUELO",
     "titulo": "Passenger y cockpit briefing",
     "corto": "Cockpit brief.",
     "sub": "Antes del arranque",
     "fuente": null,
     "bloques": [
      {
       "tipo": "texto",
       "titulo": "PASSENGER BRIEFING",
       "html": "<p>«Buen día capitán e inspector, soy {NOMBRE}, piloto de esta aeronave C172 matrícula OB-____. Contamos con <b>3 chalecos salvavidas</b> en la parte posterior de los asientos y un <b>extintor</b> en el medio. En caso de una emergencia real asistiré con la checklist al capitán y usted <b>evacuará por el lado derecho y hacia atrás</b>.»</p>",
       "nota": "tus notas"
      },
      {
       "tipo": "checklist",
       "titulo": "COCKPIT BRIEFING",
       "items": [
        [
         "Prevuelo y documentación",
         "Walk around · mantenimiento · documentos · licencias y apto médico"
        ],
        [
         "Combustible",
         "Tiempo de vuelo estimado (PV) · autonomía"
        ],
        [
         "Meteorología",
         "VFR/IFR · viento cruzado y componente máx. · pista en uso · mínimos"
        ],
        [
         "Plan de vuelo",
         "Zona de trabajo · altitud"
        ],
        [
         "NOTAM",
         "Salida, llegada y alternos"
        ],
        [
         "Altitud de presión y densidad",
         "Cálculos previos al vuelo"
        ],
        [
         "Peso de despegue, aterrizaje y CG",
         "Límites operacionales"
        ],
        [
         "PF / PM",
         "PF: alumno piloto · PM: instructor"
        ],
        [
         "Trabajo en equipo",
         "Comunicar dudas, ambos alerta"
        ],
        [
         "Comunicación efectiva",
         "\"You have controls\" · \"I have communications\""
        ],
        [
         "Altitud mínima",
         "Determinar altitud de crucero"
        ],
        [
         "Terreno y obstáculos",
         "Zona de trabajo y obstáculos"
        ]
       ]
      }
     ]
    },
    {
     "id": "b2",
     "grupo": "VUELO",
     "titulo": "Before takeoff briefing",
     "corto": "Takeoff brief.",
     "sub": "Viento · pista · procedimientos · emergencias",
     "fuente": null,
     "bloques": [
      {
       "tipo": "campos",
       "campos": [
        {
         "k": "b2_pista",
         "label": "Pista / viento"
        },
        {
         "k": "b2_qnh",
         "label": "QNH / transponder"
        },
        {
         "k": "b2_rumbo",
         "label": "Rumbo y altura segura"
        }
       ]
      },
      {
       "tipo": "tabla",
       "titulo": "PISTAS",
       "cols": [
        "Aeródromo",
        "Pista (dimensiones)"
       ],
       "filas": [
        [
         "SPYO Pacasmayo",
         "1000 m × 18 m"
        ],
        [
         "SPRU Trujillo",
         "3024 m × 45 m"
        ],
        [
         "SPHI Chiclayo",
         "2519 m × 45 m"
        ]
       ]
      },
      {
       "tipo": "texto",
       "titulo": "NORMAL",
       "html": "<p>Vr 55 · Vy 79 · flujo y checklist a 300 ft AGL · altura de seguridad y rumbo · checklist de 1000 ft AGL.</p>"
      },
      {
       "tipo": "aviso",
       "titulo": "EMERGENCIAS DE DESPEGUE",
       "nivel": "rojo",
       "html": "<p><b>1. En la carrera de despegue:</b> Throttle IDLE · Mixture IDLE · Frenos.</p><p><b>2. Debajo de la altura de seguridad (pista remanente):</b> Throttle IDLE · Mixture IDLE · Full flaps · V glide.</p><p><b>3. Encima de la altura de seguridad (sin pista):</b> V glide · Mixture y Throttle IDLE · IGN OFF · viraje a la zona libre elegida.</p><p>Quién tiene los mandos y quién el extintor · salidas de emergencia · se evacúa al oír <b>EVACUAR</b>, hacia atrás.</p>"
      },
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "Ver Engine Failure (checklist)",
         "pagina": "e1"
        }
       ]
      }
     ]
    },
    {
     "id": "b3",
     "grupo": "VUELO",
     "titulo": "Approach briefing",
     "corto": "Approach brief.",
     "sub": "Antes del descenso",
     "fuente": null,
     "bloques": [
      {
       "tipo": "campos",
       "campos": [
        {
         "k": "b3_atis",
         "label": "ATIS / QNH"
        },
        {
         "k": "b3_pista",
         "label": "Pista / NOTAM"
        },
        {
         "k": "b3_tod",
         "label": "TOD"
        },
        {
         "k": "b3_frec",
         "label": "Frecuencias"
        },
        {
         "k": "b3_frust",
         "label": "Frustrada",
         "multi": true
        },
        {
         "k": "b3_alt",
         "label": "Alterno / comb."
        }
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "PUNTOS DEL BRIEFING",
       "items": [
        [
         "Carta de aproximación: se lee de arriba abajo, de izquierda a derecha",
         ""
        ],
        [
         "Carta de aeródromo",
         ""
        ],
        [
         "Aproximación frustrada",
         ""
        ],
        [
         "Estabilizado: VFR 500 ft · IFR 1000 ft",
         ""
        ],
        [
         "Uso de la automatización",
         ""
        ],
        [
         "Comunicaciones",
         ""
        ],
        [
         "Aeródromo alterno",
         ""
        ],
        [
         "Estado del combustible",
         ""
        ],
        [
         "¿Preguntas?",
         ""
        ]
       ]
      }
     ]
    },
    {
     "id": "n1",
     "grupo": "VUELO",
     "titulo": "Antes del arranque",
     "corto": "Antes arranque",
     "sub": "1 / 7  ·  Before starting engine",
     "fuente": "Quick Reference Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (\"CESSNA 172R QRCh.pdf\", pág. 1)",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "BEFORE STARTING ENGINE",
       "items": [
        [
         "Preflight Inspection",
         "COMPLETED"
        ],
        [
         "Passenger Briefing",
         "COMPLETED"
        ],
        [
         "Crew Briefing",
         "COMPLETED"
        ],
        [
         "Seatbelts / Harness",
         "ADJUST & LOCK"
        ],
        [
         "Airport Diagram",
         "REVIEWED"
        ],
        [
         "Brakes",
         "TEST AND SET"
        ],
        [
         "Circuit Breakers",
         "CHECK IN"
        ],
        [
         "Electrical Equipment",
         "OFF"
        ],
        [
         "Avionics Switches",
         "OFF"
        ],
        [
         "Fuel Selector Valve",
         "BOTH"
        ],
        [
         "Fuel Shutoff Valve",
         "ON"
        ],
        [
         "Beacon",
         "ON"
        ],
        [
         "Avionics C/B",
         "CHECK IN"
        ]
       ]
      },
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "Passenger briefing",
         "pagina": "b1"
        },
        {
         "label": "Cockpit briefing",
         "pagina": "b1"
        }
       ]
      }
     ]
    },
    {
     "id": "n1b",
     "grupo": "VUELO",
     "titulo": "Arranque",
     "corto": "Arranque",
     "sub": "2 / 7  ·  Starting engine",
     "fuente": "Quick Reference Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (\"CESSNA 172R QRCh.pdf\", pág. 1)",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "STARTING ENGINE",
       "items": [
        [
         "Throttle",
         "OPEN 1/4 INCH"
        ],
        [
         "Mixture",
         "IDLE CUTOFF"
        ],
        [
         "Propeller Area",
         "CLEAR"
        ],
        [
         "Master Switch",
         "ON"
        ],
        [
         "Flashing Beacon",
         "ON"
        ],
        [
         "Auxiliary Fuel Pump",
         "ON"
        ],
        [
         "Mixture",
         "FULL RICH"
        ],
        [
         "Mixture aft 3 to 5 sec",
         "IDLE CUTOFF"
        ],
        [
         "Auxiliary Fuel Pump",
         "OFF"
        ],
        [
         "Ignition Switch",
         "START"
        ],
        [
         "Mixture",
         "ADVANCE TO RICH"
        ],
        [
         "Oil Pressure",
         "CHECK"
        ],
        [
         "Altn / Nav Light",
         "ON"
        ],
        [
         "Avionics Master",
         "ON"
        ],
        [
         "Radios",
         "ON"
        ],
        [
         "Flaps",
         "RETRACT"
        ]
       ]
      }
     ]
    },
    {
     "id": "atc",
     "grupo": "VUELO",
     "titulo": "Autorización ATC",
     "corto": "Autorización ATC",
     "sub": "Lápiz, o tocar la caja y escribir con el teclado",
     "fuente": null,
     "bloques": [
      {
       "tipo": "especial",
       "id": "atc"
      },
      {
       "tipo": "texto",
       "html": "<p><b>Ejemplo:</b> «Autorizado nav SPHI, salida posterior, a la altura de seguridad viraje por derecha, 2500 ft, pista 20, transponder 2323».</p>"
      },
      {
       "tipo": "campos",
       "campos": [
        {
         "k": "atc_limite",
         "label": "AUTORIZADO A  (límite / destino)",
         "nota": "NAV · LOCAL · RUTA"
        },
        {
         "k": "atc_salida",
         "label": "SALIDA",
         "opciones": [
          "POST.",
          "DIRECTA",
          "OTRA"
         ]
        },
        {
         "k": "atc_viraje",
         "label": "A ALTURA SEGURIDAD VIRAJE",
         "opciones": [
          "IZQ",
          "DER"
         ]
        },
        {
         "k": "atc_alt",
         "label": "ALTITUD",
         "nota": "ft"
        },
        {
         "k": "atc_pista",
         "label": "PISTA"
        },
        {
         "label": "TRANSPONDER",
         "k": "atc_xpdr",
         "maxlen": 4
        },
        {
         "k": "atc_freq",
         "label": "FRECUENCIA SALIDA / CONTACTO"
        },
        {
         "k": "atc_qnh",
         "label": "QNH"
        },
        {
         "k": "atc_hora",
         "label": "HORA / OTRAS"
        },
        {
         "k": "atc_notas",
         "label": "NOTAS / ENMIENDAS",
         "multi": true
        }
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "Colación: límite · salida · altitud · pista · transponder · (frecuencia · QNH)"
      }
     ]
    },
    {
     "id": "n2",
     "grupo": "VUELO",
     "titulo": "Rodaje",
     "corto": "Rodaje",
     "sub": "3 / 7  ·  Before taxi · Taxi",
     "fuente": "Quick Reference Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (\"CESSNA 172R QRCh.pdf\", pág. 1)",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "BEFORE TAXI",
       "items": [
        [
         "Avionics Switch",
         "ON"
        ],
        [
         "Intercom & Radios",
         "ON"
        ],
        [
         "Transponder",
         "STAND BY"
        ],
        [
         "Clearance",
         "OBTAIN"
        ],
        [
         "Chocks",
         "REMOVE"
        ],
        [
         "Taxi Light",
         "ON"
        ],
        [
         "Area",
         "CLEAR"
        ],
        [
         "Parking Brake",
         "RELEASED"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "TAXI",
       "items": [
        [
         "Brakes",
         "RELEASE & TEST"
        ],
        [
         "Taxi Light",
         "AS REQUIRED"
        ],
        [
         "Flight Controls",
         "SET FOR WIND"
        ],
        [
         "Turn Coordinator",
         "CHECK"
        ]
       ]
      },
      {
       "tipo": "texto",
       "titulo": "RECORDATORIO",
       "html": "<p>Iniciar y terminar cada checklist en voz alta (<i>\"Before taxi checklist… completed\"</i>).</p>"
      },
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "Anotar autorización ATC",
         "pagina": "atc"
        },
        {
         "label": "METAR de la ruta",
         "pagina": "wx"
        }
       ]
      }
     ]
    },
    {
     "id": "n3",
     "grupo": "VUELO",
     "titulo": "Antes del despegue",
     "corto": "Run-up",
     "sub": "4 / 7  ·  Before take off (run-up)",
     "fuente": "Quick Reference Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (\"CESSNA 172R QRCh.pdf\", pág. 1)",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "BEFORE TAKE OFF",
       "items": [
        [
         "Parking Brake",
         "SET"
        ],
        [
         "Pass Seat Backs",
         "MOST UPRIGHT"
        ],
        [
         "Seats & Seatbelts",
         "CHECK SECURE"
        ],
        [
         "Cabin Doors",
         "CLOSE & LOCKED"
        ],
        [
         "Flight Controls",
         "FREE & CORRECT"
        ],
        [
         "Flight Instruments",
         "CHECK & SET"
        ],
        [
         "Fuel Quantity",
         "CHECK"
        ],
        [
         "Mixture",
         "RICH"
        ],
        [
         "Fuel Selector V.",
         "RECHECK BOTH"
        ],
        [
         "Throttle",
         "1800 RPM"
        ],
        [
         "Magnetos",
         "150-50 CHECK"
        ],
        [
         "Vacuum Gage",
         "CHECK"
        ],
        [
         "Eng. Inst. / Ammt.",
         "CHECK"
        ],
        [
         "Annunciator Panel",
         "NO ILUMINATED"
        ],
        [
         "Throttle",
         "CHECK IDLE"
        ],
        [
         "Throttle",
         "1000 RPM OR LESS"
        ],
        [
         "Throttle Friction",
         "ADJUST"
        ],
        [
         "Lndg / Strobe Light",
         "AS DESIRED"
        ],
        [
         "Radios & Avionics",
         "SET"
        ],
        [
         "NAV / GPS",
         "SET"
        ],
        [
         "Autopilot",
         "OFF"
        ],
        [
         "Manual Elect Trim",
         "CHECK"
        ],
        [
         "Elevator Trim",
         "SET FOR T/O"
        ],
        [
         "Wing Flaps",
         "SET FOR T/O"
        ],
        [
         "Before T/O Briefing",
         "COMPLETED"
        ],
        [
         "Brakes",
         "RELEASE"
        ]
       ]
      },
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "Abrir Before Takeoff Briefing",
         "pagina": "b2"
        }
       ]
      }
     ]
    },
    {
     "id": "n4",
     "grupo": "VUELO",
     "titulo": "Despegue y ascenso",
     "corto": "Despegue",
     "sub": "5 / 7  ·  Normal T/O · Short field T/O · Enroute climb",
     "fuente": "Quick Reference Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (\"CESSNA 172R QRCh.pdf\", pág. 1)",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "NORMAL TAKE OFF",
       "items": [
        [
         "Wing Flaps",
         "0° - 10°"
        ],
        [
         "Throttle Control",
         "FULL OPEN"
        ],
        [
         "Mixture Control",
         "RICH"
        ],
        [
         "Elevator Control",
         "LIFT NOSE WH / 55 KIAS"
        ],
        [
         "Climb Airspeed",
         "70 - 80 KIAS"
        ],
        [
         "Wing Flaps",
         "RETRACT"
        ]
       ],
       "nota": "Vr 55  ·  Vx 60  ·  Vy 79"
      },
      {
       "tipo": "checklist",
       "titulo": "SHORT FIELD TAKEOFF",
       "items": [
        [
         "Wing Flaps",
         "10°"
        ],
        [
         "Brakes",
         "APPLY"
        ],
        [
         "Throttle",
         "FULL OPEN"
        ],
        [
         "Mixture",
         "RICH"
        ],
        [
         "Brakes",
         "RELEASE"
        ],
        [
         "Elevator Control",
         "SLIGHTLY TAIL LOW"
        ],
        [
         "Climb Speeds",
         "57 KIAS"
        ],
        [
         "Wing Flaps",
         "RETRACT SLOWLY"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "ENROUTE CLIMB",
       "items": [
        [
         "Airspeed",
         "70 - 85 KIAS"
        ],
        [
         "Throttle",
         "FULL OPEN"
        ],
        [
         "Mixture",
         "RICH ABOVE 3000"
        ]
       ]
      }
     ]
    },
    {
     "id": "atis",
     "grupo": "VUELO",
     "titulo": "ATIS / llegada",
     "corto": "ATIS / llegada",
     "sub": "Lápiz, o tocar la caja y escribir con el teclado",
     "fuente": null,
     "bloques": [
      {
       "tipo": "especial",
       "id": "atis"
      },
      {
       "tipo": "campos",
       "titulo": "ATIS / METAR DE DESTINO",
       "campos": [
        {
         "k": "atis_info",
         "label": "INFORMACIÓN"
        },
        {
         "k": "atis_hora",
         "label": "HORA"
        },
        {
         "k": "atis_viento",
         "label": "VIENTO"
        },
        {
         "k": "atis_vis",
         "label": "VISIBILIDAD"
        },
        {
         "k": "atis_nubes",
         "label": "NUBES"
        },
        {
         "k": "atis_temp",
         "label": "TEMP / ROCÍO"
        },
        {
         "k": "atis_qnh",
         "label": "QNH"
        },
        {
         "k": "atis_pista",
         "label": "PISTA EN USO"
        }
       ]
      },
      {
       "tipo": "campos",
       "titulo": "INSTRUCCIONES DE LLEGADA",
       "campos": [
        {
         "k": "atis_reportar",
         "label": "REPORTAR / INGRESAR POR"
        },
        {
         "k": "atis_circ",
         "label": "CIRCUITO",
         "opciones": [
          "IZQ",
          "DER"
         ]
        },
        {
         "k": "atis_tramo",
         "label": "TRAMO",
         "opciones": [
          "VIENTO",
          "BASE",
          "FINAL"
         ]
        },
        {
         "k": "atis_notas",
         "label": "NOTAS",
         "multi": true
        }
       ]
      }
     ]
    },
    {
     "id": "n5",
     "grupo": "VUELO",
     "titulo": "Crucero y llegada",
     "corto": "Crucero/llegada",
     "sub": "6 / 7  ·  Cruise · Descent · Before landing · Normal landing",
     "fuente": "Quick Reference Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (\"CESSNA 172R QRCh.pdf\", pág. 1)",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "CRUISE",
       "items": [
        [
         "Power",
         "2000 - 2400 RPM"
        ],
        [
         "Elevator Trim",
         "ADJUST"
        ],
        [
         "Mixture",
         "LEAN"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "DESCENT",
       "items": [
        [
         "Power",
         "AS DESIRED"
        ],
        [
         "Mixture",
         "ADJUST"
        ],
        [
         "Altimeters",
         "SET"
        ],
        [
         "NAV / GPS Switch",
         "SET"
        ],
        [
         "Fuel Selector Valve",
         "BOTH"
        ],
        [
         "Wing Flaps",
         "AS DESIRED"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "BEFORE LANDING",
       "items": [
        [
         "Pilot & Pass Seat",
         "M. UPRIGHT POSITION"
        ],
        [
         "Seats & Seat Belts",
         "SECURED & LOCKED"
        ],
        [
         "Fuel Selector Valve",
         "BOTH"
        ],
        [
         "Mixture",
         "RICH"
        ],
        [
         "Land & Taxi Light",
         "ON"
        ],
        [
         "Autopilot",
         "OFF"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "NORMAL LANDING",
       "items": [
        [
         "Airspeed",
         "65 - 75 KIAS FLAPS UP"
        ],
        [
         "Wing Flaps",
         "AS DESIRED"
        ],
        [
         "Airspeed",
         "60 - 70 KIAS FULL FLAPS"
        ],
        [
         "Elevator Trim",
         "ADJUST"
        ],
        [
         "Touchdown",
         "MAIN WHEELS FIRST"
        ],
        [
         "Landing Roll",
         "LOWER NOSE W/ GENTLY"
        ],
        [
         "Braking",
         "MINIMUM REQ."
        ]
       ],
       "nota": "Approach 75  ·  Short final 65"
      }
     ]
    },
    {
     "id": "n6",
     "grupo": "VUELO",
     "titulo": "Aterrizaje y apagado",
     "corto": "Aterrizaje",
     "sub": "7 / 7  ·  Short field · Balked · After landing · Securing",
     "fuente": "Quick Reference Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (\"CESSNA 172R QRCh.pdf\", pág. 1)",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "SHORT FIELD LANDING",
       "items": [
        [
         "Airspeed",
         "65 - 75 KIAS (FLAPS UP)"
        ],
        [
         "Wing Flaps",
         "FULL DOWN"
        ],
        [
         "Airspeed",
         "62 KIAS (UNTIL FLARE)"
        ],
        [
         "Power",
         "REDUCE"
        ],
        [
         "Touchdown",
         "MAIN WHEELS FIRST"
        ],
        [
         "Brakes",
         "APPLY HEAVILY"
        ],
        [
         "Wing Flaps",
         "RETRACT"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "BALKED LANDING",
       "items": [
        [
         "Throttle",
         "FULL OPEN"
        ],
        [
         "Wing Flaps",
         "RETRACT TO 20"
        ],
        [
         "Climb Speed",
         "55 KIAS"
        ],
        [
         "Wing Flaps",
         "10° RETRACT UNTIL OBSTACLES CLEAR"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "AFTER LANDING",
       "items": [
        [
         "Wing Flaps",
         "UP"
        ],
        [
         "Landg / Strobe Light",
         "OFF"
        ]
       ]
      },
      {
       "tipo": "checklist",
       "titulo": "SECURING AIRCRAFT",
       "items": [
        [
         "Parking Brake",
         "SET"
        ],
        [
         "Electric Equipment",
         "OFF"
        ],
        [
         "Autopilot",
         "OFF"
        ],
        [
         "Radios & Avionics",
         "OFF"
        ],
        [
         "Mixture",
         "IDLE CUT OFF"
        ],
        [
         "Ignition Switch",
         "OFF"
        ],
        [
         "Master Switch",
         "OFF"
        ],
        [
         "Control Lock",
         "INSTALL"
        ],
        [
         "Fuel Selector Valve",
         "LEFT OR RIGHT"
        ]
       ]
      }
     ]
    },
    {
     "id": "e0",
     "grupo": "EMERG",
     "titulo": "EMERGENCIAS",
     "corto": "Emergencias",
     "sub": "Emergency Checklist C172R · ESPAC",
     "fuente": "Emergency Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (mismo PDF, pág. 2)",
     "bloques": [
      {
       "tipo": "tabla",
       "titulo": "AIRSPEED FOR EMERGENCY",
       "cols": [],
       "filas": [
        [
         "Engine failure",
         "60 KIAS flaps DOWN  ·  65 KIAS flaps UP"
        ],
        [
         "Maneuvering 2450 lb",
         "99 KIAS"
        ],
        [
         "Maximum glide",
         "65 KIAS"
        ]
       ]
      },
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "FALLA DE MOTOR",
         "pagina": "e1"
        },
        {
         "label": "ATERRIZAJES FORZOSOS",
         "pagina": "e2"
        },
        {
         "label": "FUEGOS",
         "pagina": "e3"
        },
        {
         "label": "HIELO · ESTÁTICA · LLANTAS",
         "pagina": "e4"
        },
        {
         "label": "FALLA ELÉCTRICA",
         "pagina": "e5"
        },
        {
         "label": "OTRAS FALLAS (NOTAS)",
         "pagina": "e6"
        }
       ]
      },
      {
       "tipo": "texto",
       "titulo": "DO NOT FORGET",
       "html": "<p style='font-size:17px; text-align:center'><b>SERENITY  ·  FLY THE PLANE  ·  ENSURE FIELD  ·  COMMUNICATE</b></p>"
      }
     ]
    },
    {
     "id": "e1",
     "grupo": "EMERG",
     "titulo": "Falla de motor",
     "corto": "Falla de motor",
     "sub": "Takeoff roll · Immediately after T/O · During flight",
     "fuente": "Emergency Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (mismo PDF, pág. 2)",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "ENGINE FAILURE DURING TAKEOFF ROLL",
       "items": [
        [
         "Throttle",
         "IDLE"
        ],
        [
         "Brakes",
         "APPLY"
        ],
        [
         "Wing Flaps",
         "RETRACT"
        ],
        [
         "Mixture",
         "IDLE CUT-OFF"
        ],
        [
         "Ignition Switch",
         "OFF"
        ],
        [
         "Master Switch",
         "OFF"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "ENGINE FAILURE IMMEDIATELY AFTER T/O",
       "items": [
        [
         "Airspeed",
         "65 KIAS FLAPS UP · 60 FLAPS DOWN"
        ],
        [
         "Mixture",
         "IDLE CUT-OFF"
        ],
        [
         "Fuel Shutoff V.",
         "OFF"
        ],
        [
         "Ignition Switch",
         "OFF"
        ],
        [
         "Wing Flaps",
         "AS REQUIRED"
        ],
        [
         "Master Switch",
         "OFF"
        ],
        [
         "Cabin Door",
         "UNLATCH"
        ],
        [
         "Land",
         "STRAIGHT AHEAD"
        ]
       ],
       "nota": "65 / 60 KIAS",
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "ENGINE FAILURE DURING FLIGHT (restart)",
       "items": [
        [
         "Airspeed",
         "65 KIAS"
        ],
        [
         "Fuel Shutoff V.",
         "ON"
        ],
        [
         "Fuel Selector V.",
         "BOTH"
        ],
        [
         "Auxil Fuel Pump",
         "ON"
        ],
        [
         "Mixture",
         "RICH"
        ],
        [
         "Ignition Switch",
         "BOTH OR START"
        ],
        [
         "Auxil Fuel Pump",
         "OFF"
        ]
       ],
       "nota": "65 KIAS",
       "rojo": true
      }
     ]
    },
    {
     "id": "e2",
     "grupo": "EMERG",
     "titulo": "Aterrizajes forzosos",
     "corto": "Forzosos",
     "sub": "Sin motor · Precautorio",
     "fuente": "Emergency Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (mismo PDF, pág. 2)",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "EMERGENCY LANDING WITHOUT ENGINE POWER",
       "items": [
        [
         "Pilot & Pass Seat",
         "M. UPRIGHT POSIT."
        ],
        [
         "Seats / Seat Belts",
         "SECURE"
        ],
        [
         "Airspeed",
         "60 KIAS FLAPS DOWN | 65 UP"
        ],
        [
         "Mixture",
         "IDLE CUT OFF"
        ],
        [
         "Fuel Shut off V.",
         "OFF"
        ],
        [
         "Ignition Switch",
         "OFF"
        ],
        [
         "Wing Flaps",
         "AS REQUIRED"
        ],
        [
         "Master Switch",
         "OFF"
        ],
        [
         "Doors",
         "UNLATCH PRIOR T/DOWN"
        ],
        [
         "Touchdown",
         "SLIGHTLY TAIL LOW"
        ],
        [
         "Brakes",
         "APPLY HEAVILY"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "PRECAUTIONARY LANDING WITH ENGINE POWER",
       "items": [
        [
         "Pilot & Pass Seat",
         "M. UPRIGHT POSITION"
        ],
        [
         "Seats & Seat Belts",
         "SECURE"
        ],
        [
         "Airspeed",
         "60 KIAS"
        ],
        [
         "Wing Flaps",
         "20°"
        ],
        [
         "Selected Field",
         "FLY OVER"
        ],
        [
         "Avionics & Elect SW",
         "OFF"
        ],
        [
         "Wing Flaps",
         "30°"
        ],
        [
         "Airspeed",
         "60 KIAS"
        ],
        [
         "Master Switch",
         "OFF"
        ],
        [
         "Doors",
         "UNLATCH PRIOR T/DOWN"
        ],
        [
         "Touchdown",
         "SLIGHTLY TAIL LOW"
        ],
        [
         "Ignition Switch",
         "OFF"
        ],
        [
         "Mixture",
         "IDLE CUTOFF"
        ],
        [
         "Brakes",
         "APPLY HEAVILY"
        ]
       ],
       "rojo": true
      }
     ]
    },
    {
     "id": "e2b",
     "grupo": "EMERG",
     "titulo": "Amaraje (ditching)",
     "corto": "Amaraje",
     "sub": "Ditching",
     "fuente": "Emergency Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (mismo PDF, pág. 2)",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "DITCHING",
       "items": [
        [
         "Radio Transmit",
         "MAYDAY FRQ 121.5"
        ],
        [
         "Heavy Objects",
         "SECURE OR JETTISON"
        ],
        [
         "Pilot & Pass Seat",
         "M. UPRIGHT POSITION"
        ],
        [
         "Seats & Seat Belts",
         "SECURE"
        ],
        [
         "Wing Flaps",
         "30°"
        ],
        [
         "Power",
         "ESTAB. -300 FT/MIN"
        ],
        [
         "Approach",
         "INTO THE WIND"
        ],
        [
         "Cabin Doors",
         "UNLATCH"
        ],
        [
         "Touchdown",
         "ATT. AT -330 FT/MIN"
        ],
        [
         "Face",
         "CUSHION"
        ],
        [
         "ELT",
         "ACTIVATE"
        ],
        [
         "Airplane",
         "EVACUATE"
        ],
        [
         "Life Vest & Raft",
         "INFLATE OUTSIDE"
        ]
       ],
       "rojo": true
      }
     ]
    },
    {
     "id": "e3",
     "grupo": "EMERG",
     "titulo": "Fuegos",
     "corto": "Fuegos",
     "sub": "During start on ground · Engine fire in flight",
     "fuente": "Emergency Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (mismo PDF, pág. 2)",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "FIRE DURING START ON GROUND",
       "items": [
        [
         "Ignition Switch",
         "START"
        ],
        [
         "-- If engine starts --",
         ""
        ],
        [
         "Power",
         "1700 RPM"
        ],
        [
         "Engine",
         "SHUTDOWN"
        ],
        [
         "-- If engine fails to start --",
         ""
        ],
        [
         "Throttle",
         "FULL OPEN"
        ],
        [
         "Mixture",
         "IDLE CUT OFF"
        ],
        [
         "Cranking",
         "CONTINUE"
        ],
        [
         "Fuel Shutoff V.",
         "OFF"
        ],
        [
         "Auxil Fuel Pump",
         "OFF"
        ],
        [
         "Fire Extinguisher",
         "OBTAIN"
        ],
        [
         "Engine",
         "SECURE"
        ],
        [
         "Master Switch",
         "OFF"
        ],
        [
         "Ignition Switch",
         "OFF"
        ],
        [
         "Parking Brake",
         "RELEASE"
        ],
        [
         "Airplane",
         "EVACUATE"
        ],
        [
         "Fire",
         "EXTINGUISH"
        ],
        [
         "Fire Damage",
         "INSPECT"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "ENGINE FIRE IN FLIGHT",
       "items": [
        [
         "Mixture",
         "IDLE CUTOFF"
        ],
        [
         "Fuel Shutoff V.",
         "OFF"
        ],
        [
         "Auxil Fuel Pump",
         "OFF"
        ],
        [
         "Master Switch",
         "OFF"
        ],
        [
         "Cabin HT & AIR",
         "OFF"
        ],
        [
         "Airspeed",
         "100 KIAS"
        ],
        [
         "Forced Landing",
         "EXECUTE"
        ]
       ],
       "nota": "100 KIAS",
       "rojo": true
      }
     ]
    },
    {
     "id": "e3b",
     "grupo": "EMERG",
     "titulo": "Fuegos (cont.)",
     "corto": "Fuegos (cont.)",
     "sub": "Electrical · Cabin · Wing",
     "fuente": "Emergency Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (mismo PDF, pág. 2)",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "ELECTRICAL FIRE IN FLIGHT",
       "items": [
        [
         "Master Switch",
         "OFF"
        ],
        [
         "Vents, AIR & HT",
         "CLOSE"
        ],
        [
         "Fire Extinguisher",
         "ACTIVATE"
        ],
        [
         "Avionics Switch",
         "OFF"
        ],
        [
         "All Other Switches",
         "OFF (EXCEPT MAGNETOS)"
        ],
        [
         "Vents, AIR & HT",
         "OPEN"
        ],
        [
         "Master Switch",
         "ON"
        ],
        [
         "Circuit Breakers",
         "CHECK"
        ],
        [
         "Radios",
         "OFF"
        ],
        [
         "Avionics Switch",
         "ON"
        ],
        [
         "Radios / Elect Switches",
         "ON ONE AT A TIME"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "CABIN FIRE",
       "items": [
        [
         "Master Switch",
         "OFF"
        ],
        [
         "Vents, AIR & HT",
         "CLOSE"
        ],
        [
         "Fire Extinguisher",
         "ACTIVATE"
        ],
        [
         "Vents, AIR & HT",
         "OPEN"
        ],
        [
         "Land",
         "AS SOON AS POSSIBLE"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "WING FIRE",
       "items": [
        [
         "Land & Taxi Light",
         "OFF"
        ],
        [
         "Nav Light",
         "OFF"
        ],
        [
         "Strobe Light",
         "OFF"
        ],
        [
         "Pitot Heat Switch",
         "OFF"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "texto",
       "html": "<p>Perform sideslip to keep flames away from the fuel tank and cabin and land as soon as possible.</p>"
      }
     ]
    },
    {
     "id": "e4",
     "grupo": "EMERG",
     "titulo": "Hielo, estática y llantas",
     "corto": "Hielo/llantas",
     "sub": "Icing · Static source · Flat tires · Vacuum",
     "fuente": "Emergency Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (mismo PDF, pág. 2)",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "ICING",
       "items": [
        [
         "Pitot Heat Switch",
         "ON"
        ],
        [
         "Return or Change",
         "ALTITUDE"
        ],
        [
         "Cabin Heat",
         "PULL FULL OUT"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "STATIC SOURCE BLOCKAGE",
       "items": [
        [
         "Altr. Static Air V.",
         "PULL ON"
        ],
        [
         "Airspeed",
         "AS DESIRED"
        ]
       ],
       "nota": "P.O.H. sect. 5",
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "LANDING WITH A FLAT MAIN TIRE",
       "items": [
        [
         "Approach",
         "NORMAL"
        ],
        [
         "Wing Flaps",
         "30°"
        ],
        [
         "Touchdown",
         "GOOD MAIN TIRE FIRST"
        ],
        [
         "Directional Control",
         "MAINTAIN"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "LANDING WITH A FLAT NOSE TIRE",
       "items": [
        [
         "Approach",
         "NORMAL"
        ],
        [
         "Flaps",
         "AS REQUIRED"
        ],
        [
         "Touchdown",
         "ON MAINS"
        ],
        [
         "Nosewheel touches",
         "FULL UP ELEVATOR TO STOP"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "VACUUM SYSTEM FAILURE",
       "items": [
        [
         "Vacuum Gage",
         "CHECK"
        ]
       ],
       "rojo": true
      }
     ]
    },
    {
     "id": "e5",
     "grupo": "EMERG",
     "titulo": "Falla eléctrica",
     "corto": "Eléctrico",
     "sub": "Electrical power supply malfunctions",
     "fuente": "Emergency Checklist Cessna 172R, ESPAC, aprobada DGAC 05-11-2013 (mismo PDF, pág. 2)",
     "bloques": [
      {
       "tipo": "checklist",
       "titulo": "AMMETER SHOWS EXCESSIVE RATE OF CHARGE",
       "items": [
        [
         "Alternator",
         "OFF"
        ],
        [
         "Noness. Elect. Equip.",
         "OFF"
        ],
        [
         "Flight",
         "TERMINATE"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "checklist",
       "titulo": "LOW VOLTAGE ANNUNCIATOR ILLUMINATES",
       "items": [
        [
         "Avionics Master",
         "OFF"
        ],
        [
         "Alternator C/B",
         "CHECK IN"
        ],
        [
         "Master Switch",
         "OFF"
        ],
        [
         "Master Switch",
         "ON"
        ],
        [
         "Low Voltage Annc.",
         "CHECK OFF"
        ],
        [
         "Avionics Master",
         "ON"
        ],
        [
         "-- If low voltage annc. illuminates again --",
         ""
        ],
        [
         "Alternator",
         "OFF"
        ],
        [
         "Noness. Radio & Elect",
         "OFF"
        ],
        [
         "Flight",
         "TERMINATE"
        ]
       ],
       "rojo": true
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>Notas del piloto: la luz Low Voltage se enciende a 24.5 V. Sistema de 28 V DC, alternador de 60 A, batería de 24 V. <b>Falla de alternador:</b> comunicar y apagar todo (radios, circuit breakers in, master OFF y luego ON).</p>"
      }
     ]
    },
    {
     "id": "e6",
     "grupo": "EMERG",
     "titulo": "Otras fallas",
     "corto": "Otras fallas",
     "sub": "Notas del piloto («Qué tiene el avión»)",
     "fuente": "Fuente: notas del piloto «Qué tiene el avión». La checklist oficial manda.",
     "bloques": [
      {
       "tipo": "texto",
       "titulo": "FALLA DE MOTOR EN VUELO (RESTART)",
       "html": "<p>60 / 65 KIAS · Fuel Shutoff V. ON · Fuel Selector V. BOTH · Auxiliary Fuel Pump ON · Mixture RICH · Ignition Switch BOTH o START · Auxiliary Fuel Pump OFF.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "FALLA DE VACUUM",
       "html": "<p>Fallan el horizonte artificial y el heading indicator: usar el compás magnético.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "FALLA DE ALTERNADOR (LOW VOLTS)",
       "html": "<p>Comunicar y apagar todo: radios, circuit breakers in, master switch OFF y luego ON.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "LOW OIL PRESSURE",
       "html": "<p><b>Temperatura normal:</b> el indicador de presión está fallando.<br><b>Temperatura subiendo:</b> sospecha de falla de motor: reducir RPM y forced landing.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "FALLA DE TOMA ESTÁTICA",
       "html": "<p>Alternate static control. Velocidad y altura: guiarse por el transponder (toma presión de la cabina). Ver checklist «Static source blockage».</p>"
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>Fuente: notas del piloto «Qué tiene el avión». La checklist oficial manda.</p>"
      }
     ]
    },
    {
     "id": "mas",
     "grupo": "HERR",
     "titulo": "Herramientas y recordatorios",
     "corto": "Herramientas",
     "sub": "Herramientas · índice completo del EFB",
     "fuente": null,
     "bloques": [
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "CALCULADORA",
         "pagina": "calc"
        },
        {
         "label": "BORRADOR (lápiz)",
         "pagina": "borrador"
        },
        {
         "label": "MANIOBRAS Y FÓRMULAS",
         "pagina": "maniobras"
        },
        {
         "label": "QUÉ TIENE EL AVIÓN",
         "pagina": "minimos"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "1 · ANTES DEL VUELO",
       "items": [
        {
         "label": "P&B cálculo",
         "pagina": "pyb"
        },
        {
         "label": "P&B referencia",
         "pagina": "pyb2"
        },
        {
         "label": "METAR ruta",
         "pagina": "wx"
        },
        {
         "label": "Navegación",
         "pagina": "nav"
        },
        {
         "label": "Velocidades",
         "pagina": "vlim"
        },
        {
         "label": "Motor/sistemas",
         "pagina": "vlim2"
        },
        {
         "label": "Callouts",
         "pagina": "flujos"
        },
        {
         "label": "Perf. despegue",
         "pagina": "perf"
        },
        {
         "label": "Perf. aterrizaje",
         "pagina": "perf2"
        },
        {
         "label": "Ascenso/crucero",
         "pagina": "perf3"
        },
        {
         "label": "Régimen · QRC",
         "pagina": "perf4"
        },
        {
         "label": "172N límites",
         "pagina": "nlim"
        },
        {
         "label": "172N desp./aterr.",
         "pagina": "nperf"
        },
        {
         "label": "172N asc./crucero",
         "pagina": "nperf2"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "2 · EN VUELO",
       "items": [
        {
         "label": "Cockpit brief.",
         "pagina": "b1"
        },
        {
         "label": "Takeoff brief.",
         "pagina": "b2"
        },
        {
         "label": "Approach brief.",
         "pagina": "b3"
        },
        {
         "label": "Antes arranque",
         "pagina": "n1"
        },
        {
         "label": "Arranque",
         "pagina": "n1b"
        },
        {
         "label": "Autorización ATC",
         "pagina": "atc"
        },
        {
         "label": "Rodaje",
         "pagina": "n2"
        },
        {
         "label": "Run-up",
         "pagina": "n3"
        },
        {
         "label": "Despegue",
         "pagina": "n4"
        },
        {
         "label": "ATIS / llegada",
         "pagina": "atis"
        },
        {
         "label": "Crucero/llegada",
         "pagina": "n5"
        },
        {
         "label": "Aterrizaje",
         "pagina": "n6"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "EMERGENCIAS",
       "items": [
        {
         "label": "Emergencias",
         "pagina": "e0"
        },
        {
         "label": "Falla de motor",
         "pagina": "e1"
        },
        {
         "label": "Forzosos",
         "pagina": "e2"
        },
        {
         "label": "Amaraje",
         "pagina": "e2b"
        },
        {
         "label": "Fuegos",
         "pagina": "e3"
        },
        {
         "label": "Fuegos (cont.)",
         "pagina": "e3b"
        },
        {
         "label": "Hielo/llantas",
         "pagina": "e4"
        },
        {
         "label": "Eléctrico",
         "pagina": "e5"
        },
        {
         "label": "Otras fallas",
         "pagina": "e6"
        },
        {
         "label": "CARTAS",
         "pagina": "cartas"
        }
       ]
      }
     ]
    },
    {
     "id": "calc",
     "grupo": "HERR",
     "titulo": "Calculadora",
     "corto": "Calculadora",
     "sub": "Conversiones · viento cruzado · altitud de presión y densidad",
     "fuente": null,
     "bloques": [
      {
       "tipo": "especial",
       "id": "calc",
       "js": {
        "cv0a_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv0a');event.value=(v===null)?'':r(v*9/5+32,1)+' \\u00B0F';",
        "cv0b_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv0b');event.value=(v===null)?'':r((v-32)*5/9,1)+' \\u00B0C';",
        "cv1a_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv1a');event.value=(v===null)?'':r(v*0.3048,0)+' m';",
        "cv1b_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv1b');event.value=(v===null)?'':r(v/0.3048,0)+' ft';",
        "cv2a_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv2a');event.value=(v===null)?'':r(v*2.20462,1)+' lb';",
        "cv2b_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv2b');event.value=(v===null)?'':r(v/2.20462,1)+' kg';",
        "cv3a_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv3a');event.value=(v===null)?'':r(v*1.852,1)+' km';",
        "cv3b_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv3b');event.value=(v===null)?'':r(v/1.852,1)+' NM';",
        "cv4a_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv4a');event.value=(v===null)?'':r(v*1.852,0)+' km/h';",
        "cv4b_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv4b');event.value=(v===null)?'':r(v/1.852,0)+' kt';",
        "cv5a_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv5a');event.value=(v===null)?'':r(v*3.78541,1)+' L';",
        "cv5b_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv5b');event.value=(v===null)?'':r(v/3.78541,1)+' gal';",
        "cv6a_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv6a');event.value=(v===null)?'':r(v*33.8639,0)+' hPa';",
        "cv6b_r": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var v=n('cv6b');event.value=(v===null)?'':r(v/33.8639,2)+' inHg';",
        "xw_res": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var dd=n('xw_dir'),vv=n('xw_vel'),gg=n('xw_raf'),rw=n('xw_rwy');var ok=!(dd===null||vv===null||rw===null);if(ok){if(rw<=36)rw=rw*10;var v=(gg!==null&&gg>vv)?gg:vv;var a=(dd-rw)*Math.PI/180;var xw=v*Math.sin(a),hw=v*Math.cos(a);}if(!ok){event.value='';event.target.fillColor=color.transparent;}else{var c=Math.round(Math.abs(xw));event.value='Cruzado '+c+' kt '+(c==0?'':(xw>0?'desde la DER':'desde la IZQ'));event.target.fillColor=(c>15)?['RGB',1,0.8,0.8]:color.transparent;event.target.textColor=(c>15)?color.red:['RGB',0.086,0.125,0.173];}",
        "xw_hw": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}function r(v,k){var f=Math.pow(10,k);return Math.round(v*f)/f;}var dd=n('xw_dir'),vv=n('xw_vel'),gg=n('xw_raf'),rw=n('xw_rwy');var ok=!(dd===null||vv===null||rw===null);if(ok){if(rw<=36)rw=rw*10;var v=(gg!==null&&gg>vv)?gg:vv;var a=(dd-rw)*Math.PI/180;var xw=v*Math.sin(a),hw=v*Math.cos(a);}if(!ok){event.value='';}else{var h=Math.round(hw);event.value=(h>=0?'Frente ':'COLA ')+Math.abs(h)+' kt';event.target.textColor=(h<0)?color.red:['RGB',0.086,0.125,0.173];}",
        "pa_res": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}var e=n('pa_elev'),q=n('pa_qnh'),t=n('pa_oat');var PA=(e===null||q===null)?null:(29.92-q)*1000+e;event.value=(PA===null)?'':Math.round(PA)+' ft';",
        "da_res": "var d=this;function n(x){var v=parseFloat(String(d.getField(x).value).replace(',','.'));return isNaN(v)?null:v;}var e=n('pa_elev'),q=n('pa_qnh'),t=n('pa_oat');var PA=(e===null||q===null)?null:(29.92-q)*1000+e;if(PA===null||t===null){event.value='';}else{var isa=15-2*PA/1000;event.value=Math.round(PA+(t-isa)*120)+' ft';}"
       },
       "xw_demo": 15
      },
      {
       "tipo": "campos",
       "titulo": "CONVERSIONES",
       "campos": [
        {
         "k": "cv0a",
         "label": "°C",
         "resultado": "cv0a_r"
        },
        {
         "k": "cv0b",
         "label": "°F",
         "resultado": "cv0b_r"
        },
        {
         "k": "cv1a",
         "label": "ft",
         "resultado": "cv1a_r"
        },
        {
         "k": "cv1b",
         "label": "m",
         "resultado": "cv1b_r"
        },
        {
         "k": "cv2a",
         "label": "kg",
         "resultado": "cv2a_r"
        },
        {
         "k": "cv2b",
         "label": "lb",
         "resultado": "cv2b_r"
        },
        {
         "k": "cv3a",
         "label": "NM",
         "resultado": "cv3a_r"
        },
        {
         "k": "cv3b",
         "label": "km",
         "resultado": "cv3b_r"
        },
        {
         "k": "cv4a",
         "label": "kt",
         "resultado": "cv4a_r"
        },
        {
         "k": "cv4b",
         "label": "km/h",
         "resultado": "cv4b_r"
        },
        {
         "k": "cv5a",
         "label": "gal",
         "resultado": "cv5a_r"
        },
        {
         "k": "cv5b",
         "label": "L",
         "resultado": "cv5b_r"
        },
        {
         "k": "cv6a",
         "label": "inHg",
         "resultado": "cv6a_r"
        },
        {
         "k": "cv6b",
         "label": "hPa",
         "resultado": "cv6b_r"
        }
       ],
       "conversiones": [
        {
         "a": "°C",
         "b": "°F",
         "factor": null,
         "decimales": 1
        },
        {
         "a": "ft",
         "b": "m",
         "factor": 0.3048,
         "decimales": 0
        },
        {
         "a": "kg",
         "b": "lb",
         "factor": 2.20462,
         "decimales": 1
        },
        {
         "a": "NM",
         "b": "km",
         "factor": 1.852,
         "decimales": 1
        },
        {
         "a": "kt",
         "b": "km/h",
         "factor": 1.852,
         "decimales": 0
        },
        {
         "a": "gal",
         "b": "L",
         "factor": 3.78541,
         "decimales": 1
        },
        {
         "a": "inHg",
         "b": "hPa",
         "factor": 33.8639,
         "decimales": [
          0,
          2
         ]
        }
       ],
       "nota": "escribe en el recuadro amarillo"
      },
      {
       "tipo": "campos",
       "titulo": "VIENTO CRUZADO",
       "campos": [
        {
         "k": "xw_dir",
         "label": "Viento de (°)"
        },
        {
         "k": "xw_vel",
         "label": "Viento kt"
        },
        {
         "k": "xw_raf",
         "label": "Ráfaga kt"
        },
        {
         "k": "xw_rwy",
         "label": "Pista (20 o 200°)"
        },
        {
         "k": "xw_res",
         "label": "",
         "calculado": true
        },
        {
         "k": "xw_hw",
         "label": "",
         "calculado": true
        }
       ],
       "nota": "demostrado C172R: 15 kt (no es limitación)"
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "Si hay ráfaga se calcula con la ráfaga. Rojo: cruzado mayor que el demostrado o viento de cola."
      },
      {
       "tipo": "campos",
       "titulo": "ALTITUD DE PRESIÓN Y DENSIDAD",
       "campos": [
        {
         "k": "pa_elev",
         "label": "Elevación ft"
        },
        {
         "k": "pa_qnh",
         "label": "QNH inHg"
        },
        {
         "k": "pa_oat",
         "label": "OAT °C"
        },
        {
         "k": "pa_res",
         "label": "Alt. presión",
         "calculado": true
        },
        {
         "k": "da_res",
         "label": "Alt. densidad",
         "calculado": true
        }
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "ISA = 15 − 2 °C por cada 1000 ft de altitud de presión"
      }
     ]
    },
    {
     "id": "borrador",
     "grupo": "HERR",
     "titulo": "Borrador",
     "corto": "Borrador",
     "sub": "Hoja libre para el lápiz",
     "fuente": null,
     "bloques": [
      {
       "tipo": "especial",
       "id": "borrador"
      }
     ]
    },
    {
     "id": "maniobras",
     "grupo": "HERR",
     "titulo": "Maniobras y fórmulas",
     "corto": "Maniobras",
     "sub": "Notas del piloto",
     "fuente": null,
     "bloques": [
      {
       "tipo": "texto",
       "titulo": "ANTES DE CADA MANIOBRA · C.R.A.A.C.",
       "html": "<p><b>C</b>learing (90° izq. y der., o 180° por la izquierda) · <b>R</b>eference point (heading bug) · <b>A</b>ltitude · <b>A</b>irspeed · <b>C</b>onfiguración</p>"
      },
      {
       "tipo": "texto",
       "titulo": "VUELO LENTO",
       "html": "<p>Área libre · nivelado a 1500 RPM · mantener rumbo · arco blanco y flaps 20 · 5 kt antes (55–60 kt) subir a 1800 RPM · salida: full potencia y a 60 kt retraer flaps · crucero 2000–2200 RPM.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "PÉRDIDAS",
       "html": "<p>Potencia mínima y llevar a la pérdida (≈ 44 KIAS) · salida: nivelar y full potencia · 80 kt · crucero.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "UMBRAL 360",
       "html": "<p>Punto alto sin potencia 1500 ft, 65 kt (70) · virar 20° · punto bajo (flaps 10) · punto llave.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "IDA AL AIRE (GO AROUND)",
       "html": "<p>Full potencia · a 60 kt retirar flaps progresivamente.</p>"
      },
      {
       "tipo": "texto",
       "titulo": "FÓRMULAS",
       "html": "<ul><li>Altitud de presión = (29.92 − QNH inHg) × 1000 + elevación</li><li>Altitud densidad = AP + (OAT − ISA) × 120</li><li>Base de nubes = (T − Td) / 2 × 1000</li><li>Régimen de descenso ≈ GS / 2 × 10 (C172 a 70 kt: 350 fpm)</li><li>Anticipación de radiales = (1 % GS × 60) / arco DME</li></ul>"
      },
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "Abrir calculadora",
         "pagina": "calc"
        }
       ]
      }
     ]
    },
    {
     "id": "minimos",
     "grupo": "HERR",
     "titulo": "¿Qué tiene el avión?",
     "corto": "Qué tiene el avión",
     "sub": "Documentos · mínimos · relato de emergencias (tus notas)",
     "fuente": null,
     "bloques": [
      {
       "tipo": "texto",
       "titulo": "DOCUMENTOS A BORDO",
       "html": "<p>Certificado de aeronavegabilidad · RTV · bitácora · registros de mantenimiento · POH · licencias.</p>"
      },
      {
       "tipo": "tabla",
       "titulo": "MÍNIMOS",
       "cols": [],
       "filas": [
        [
         "VFR",
         "Techo 1500 ft · Vis. 5 km"
        ],
        [
         "SPRU VOR (A) IFR",
         "Techo 900 ft · Vis. 3.5 km *"
        ],
        [
         "Nubes permisibles",
         "FEW y SCT"
        ],
        [
         "Error máx. del altímetro",
         "75 ft"
        ],
        [
         "VMC (general)",
         "Vis. ≥ 5 km · nubes 1500 m / 1000 ft"
        ]
       ]
      },
      {
       "tipo": "aviso",
       "nivel": "info",
       "html": "<p>* Confirmar siempre con la carta vigente. Completar la checklist paso a paso, en orden.</p>"
      },
      {
       "tipo": "aviso",
       "titulo": "RELATO DE EMERGENCIAS",
       "nivel": "rojo",
       "html": "<p><b>1. Falla de motor en pista:</b> Throttle IDLE · Mixture IDLE · Frenos.</p><p><b>2. En vuelo con pista remanente:</b> Throttle IDLE · Mixture IDLE · FULL FLAPS (V glide).</p><p><b>3. En vuelo sin pista remanente:</b> V glide · Mixture y Throttle IDLE · IGN OFF (viraje a la derecha, no hay casas).</p><p><b>4. Falla de motor en vuelo (restart):</b> 60/65 KIAS · Fuel Shutoff ON · Fuel Selector BOTH · Aux Fuel Pump ON · Mixture RICH · Ignition BOTH o START · Aux Fuel Pump OFF.</p>"
      },
      {
       "tipo": "enlaces",
       "items": [
        {
         "label": "Otras fallas: vacuum, alternador, aceite, estática",
         "pagina": "e6"
        }
       ]
      },
      {
       "tipo": "texto",
       "titulo": "FRASEOLOGÍA",
       "html": "<p><b>Listo a la salida:</b> preparado para entrar a la pista y salir cuando ATC autorice.<br><b>Listo al despegue:</b> alineado en la pista, esperando o con autorización para iniciar la carrera.</p>"
      }
     ]
    },
    {
     "id": "cartas",
     "grupo": "HERR",
     "titulo": "Cartas",
     "corto": "Cartas",
     "sub": "Entregadas por la escuela · confirmar vigencia antes del vuelo",
     "fuente": null,
     "bloques": [
      {
       "tipo": "especial",
       "id": "cartas"
      },
      {
       "tipo": "aviso",
       "nivel": "ambar",
       "html": "<p>Cada carta lleva su fecha impresa. <b>Antes de usarla, confirmar que sigue vigente</b> (AIP Perú / NOTAM). Toca una carta para abrirla; en la carta, «Índice» vuelve aquí.</p>"
      },
      {
       "tipo": "enlaces",
       "titulo": "SPRU · Trujillo",
       "nota": "6 carta(s)",
       "items": [
        {
         "label": "Plano de aeródromo",
         "pagina": "ct_SPRU_0",
         "archivo": "Aeropuerto Trujillo.JPEG",
         "sub": "SPRU · Trujillo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS RWY 02",
         "pagina": "ct_SPRU_1",
         "archivo": "ILS RWY 02 SPRU.JPEG",
         "sub": "SPRU · Trujillo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNAV (RNP) RWY 20",
         "pagina": "ct_SPRU_2",
         "archivo": "RNAV (RNP) RWY 20 SPRU.JPEG",
         "sub": "SPRU · Trujillo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR A",
         "pagina": "ct_SPRU_3",
         "archivo": "VOR A SPRU.JPEG",
         "sub": "SPRU · Trujillo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR B",
         "pagina": "ct_SPRU_4",
         "archivo": "VOR B SPRU.JPEG",
         "sub": "SPRU · Trujillo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR RWY 02",
         "pagina": "ct_SPRU_5",
         "archivo": "VOR RWY 02 SPRU.JPEG",
         "sub": "SPRU · Trujillo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "SPHI · Chiclayo",
       "nota": "8 carta(s)",
       "items": [
        {
         "label": "Plano de aeródromo",
         "pagina": "ct_SPHI_0",
         "archivo": "Aeropuerto Chiclayo.JPEG",
         "sub": "SPHI · Chiclayo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS V RWY 19",
         "pagina": "ct_SPHI_1",
         "archivo": "ILS V RWY 19 SPHI.JPEG",
         "sub": "SPHI · Chiclayo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS W RWY 19",
         "pagina": "ct_SPHI_2",
         "archivo": "ILS W RWY 19 SPHI.JPEG",
         "sub": "SPHI · Chiclayo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS X RWY 19",
         "pagina": "ct_SPHI_3",
         "archivo": "ILS X RWY 19 SPHI.JPEG",
         "sub": "SPHI · Chiclayo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP RWY 01",
         "pagina": "ct_SPHI_4",
         "archivo": "RNP RWY 01 SPHI.JPEG",
         "sub": "SPHI · Chiclayo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP X RWY 19 AR",
         "pagina": "ct_SPHI_5",
         "archivo": "RNP X RWY 19 AR SPHI.JPEG",
         "sub": "SPHI · Chiclayo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP Y RWY 01",
         "pagina": "ct_SPHI_6",
         "archivo": "RNP Y RWY 01 SPHI.JPEG",
         "sub": "SPHI · Chiclayo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR RWY 19",
         "pagina": "ct_SPHI_7",
         "archivo": "VOR RWY 19 SPHI.JPEG",
         "sub": "SPHI · Chiclayo  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "SPJC · Lima",
       "nota": "12 carta(s)",
       "items": [
        {
         "label": "Plano de aeródromo",
         "pagina": "ct_SPJC_0",
         "archivo": "Aeropuerto Lima.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS T RWY 16L CAT II y III",
         "pagina": "ct_SPJC_1",
         "archivo": "ILS T RWY 16L CAT II y III SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS T RWY 16R CAT II",
         "pagina": "ct_SPJC_2",
         "archivo": "ILS T RWY 16R CAT II SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS U RWY 16L",
         "pagina": "ct_SPJC_3",
         "archivo": "ILS U RWY 16L SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS U RWY 16R",
         "pagina": "ct_SPJC_4",
         "archivo": "ILS U RWY 16R SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS V RWY 16L",
         "pagina": "ct_SPJC_5",
         "archivo": "ILS V RWY 16L SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS V RWY 16R",
         "pagina": "ct_SPJC_6",
         "archivo": "ILS V RWY 16R SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP RWY 16L",
         "pagina": "ct_SPJC_7",
         "archivo": "RNP RWY 16L SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP RWY 16R",
         "pagina": "ct_SPJC_8",
         "archivo": "RNP RWY 16R SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR RWY 34R",
         "pagina": "ct_SPJC_9",
         "archivo": "VOR RWY 34R SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR W RWY 16L",
         "pagina": "ct_SPJC_10",
         "archivo": "VOR W RWY 16L SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR Z RWY 16L",
         "pagina": "ct_SPJC_11",
         "archivo": "VOR Z RWY 16L SPJC.JPEG",
         "sub": "SPJC · Lima  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "SPUR · Piura",
       "nota": "6 carta(s)",
       "items": [
        {
         "label": "Plano de aeródromo",
         "pagina": "ct_SPUR_0",
         "archivo": "Aeropuerto Piura.JPEG",
         "sub": "SPUR · Piura  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP RWY 01",
         "pagina": "ct_SPUR_1",
         "archivo": "RNP RWY 01 SPUR.JPEG",
         "sub": "SPUR · Piura  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP X RWY 19",
         "pagina": "ct_SPUR_2",
         "archivo": "RNP X RWY 19 SPUR.JPEG",
         "sub": "SPUR · Piura  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP Z RWY 19",
         "pagina": "ct_SPUR_3",
         "archivo": "RNP Z RWY 19 SPUR.JPEG",
         "sub": "SPUR · Piura  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR RWY 01",
         "pagina": "ct_SPUR_4",
         "archivo": "VOR RWY 01 SPUR.JPEG",
         "sub": "SPUR · Piura  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR Z RWY 19",
         "pagina": "ct_SPUR_5",
         "archivo": "VOR Z RWY 19 SPUR.JPEG",
         "sub": "SPUR · Piura  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "SPQU · Arequipa",
       "nota": "3 carta(s)",
       "items": [
        {
         "label": "Plano de aeródromo",
         "pagina": "ct_SPQU_0",
         "archivo": "Aeropuerto Arequipa.JPEG",
         "sub": "SPQU · Arequipa  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS RWY 10",
         "pagina": "ct_SPQU_1",
         "archivo": "ILS RWY 10 SPQU.JPEG",
         "sub": "SPQU · Arequipa  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR RWY 10",
         "pagina": "ct_SPQU_2",
         "archivo": "VOR RWY 10 SPQU.JPEG",
         "sub": "SPQU · Arequipa  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "SPZO · Cuzco",
       "nota": "5 carta(s)",
       "items": [
        {
         "label": "Plano de aeródromo",
         "pagina": "ct_SPZO_0",
         "archivo": "Aeropuerto Cuzco.JPEG",
         "sub": "SPZO · Cuzco  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP 28 AR 2",
         "pagina": "ct_SPZO_1",
         "archivo": "RNP 28 AR SPPZO 2.PNG",
         "sub": "SPZO · Cuzco  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP 28 AR",
         "pagina": "ct_SPZO_2",
         "archivo": "RNP 28 AR SPZO.PNG",
         "sub": "SPZO · Cuzco  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR C 28",
         "pagina": "ct_SPZO_3",
         "archivo": "VOR C 28 SPZO.JPEG",
         "sub": "SPZO · Cuzco  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR D 28",
         "pagina": "ct_SPZO_4",
         "archivo": "VOR D 28 SPZO.JPEG",
         "sub": "SPZO · Cuzco  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "SPQT · Iquitos",
       "nota": "4 carta(s)",
       "items": [
        {
         "label": "Plano de aeródromo",
         "pagina": "ct_SPQT_0",
         "archivo": "Aeropuerto Iquitos.JPEG",
         "sub": "SPQT · Iquitos  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "ILS RWY 06",
         "pagina": "ct_SPQT_1",
         "archivo": "ILS RWY 06 SPQT.JPEG",
         "sub": "SPQT · Iquitos  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "RNP RWY 06",
         "pagina": "ct_SPQT_2",
         "archivo": "RNP RWY 06 SPQT.JPEG",
         "sub": "SPQT · Iquitos  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR X RWY 06",
         "pagina": "ct_SPQT_3",
         "archivo": "VOR X RWY 06 SPQT.JPEG",
         "sub": "SPQT · Iquitos  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "SPST · Tarapoto",
       "nota": "4 carta(s)",
       "items": [
        {
         "label": "Plano de aeródromo",
         "pagina": "ct_SPST_0",
         "archivo": "Aeropuerto Tarapoto.JPEG",
         "sub": "SPST · Tarapoto  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "LOC RWY 35",
         "pagina": "ct_SPST_1",
         "archivo": "LOC RWY 35 SPST.JPEG",
         "sub": "SPST · Tarapoto  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR Z RWY 35",
         "pagina": "ct_SPST_2",
         "archivo": "VOR Z RWY 35 SPST.JPEG",
         "sub": "SPST · Tarapoto  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "VOR Y RWY 35",
         "pagina": "ct_SPST_3",
         "archivo": "VOY Y RWY 35 SPST.JPEG",
         "sub": "SPST · Tarapoto  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "Otras",
       "nota": "1 carta(s)",
       "items": [
        {
         "label": "VOR RWY 24",
         "pagina": "ct_OTRAS_0",
         "archivo": "VOR RWY 24.JPEG",
         "sub": "Otras  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "Salidas (SID)",
       "nota": "35 carta(s)",
       "items": [
        {
         "label": "SID AND 1",
         "pagina": "ct_SID_0",
         "archivo": "SID AND 1.PNG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID ASOXI 2",
         "pagina": "ct_SID_1",
         "archivo": "SID ASOXI 2.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID BODOR 1",
         "pagina": "ct_SID_2",
         "archivo": "SID BODOR 1.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID CEMIL 3F",
         "pagina": "ct_SID_3",
         "archivo": "SID CEMIL 3F.PNG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID EGASI 1F",
         "pagina": "ct_SID_4",
         "archivo": "SID EGASI 1F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID ENPAP 1F",
         "pagina": "ct_SID_5",
         "archivo": "SID ENPAP 1F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID ESMIL 1A",
         "pagina": "ct_SID_6",
         "archivo": "SID ESMIL 1A.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID EVSUR 1",
         "pagina": "ct_SID_7",
         "archivo": "SID EVSUR 1.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID GAVAR 2F",
         "pagina": "ct_SID_8",
         "archivo": "SID GAVAR 2F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID GAVOX 2F",
         "pagina": "ct_SID_9",
         "archivo": "SID GAVOX 2F.png",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID GAXUN 1B",
         "pagina": "ct_SID_10",
         "archivo": "SID GAXUN 1B.PNG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID IKARO 2F",
         "pagina": "ct_SID_11",
         "archivo": "SID IKARO 2F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID ISRES 1F",
         "pagina": "ct_SID_12",
         "archivo": "SID ISRES 1F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID ITAVU 2F",
         "pagina": "ct_SID_13",
         "archivo": "SID ITAVU 2F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID KOLKA 3F",
         "pagina": "ct_SID_14",
         "archivo": "SID KOLKA 3F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID KOLKA 3G",
         "pagina": "ct_SID_15",
         "archivo": "SID KOLKA 3G.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID KOMLA 1F",
         "pagina": "ct_SID_16",
         "archivo": "SID KOMLA 1F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID LIMA 4F",
         "pagina": "ct_SID_17",
         "archivo": "SID LIMA 4F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID LIMA 4G",
         "pagina": "ct_SID_18",
         "archivo": "SID LIMA 4G.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID PAKOL 4",
         "pagina": "ct_SID_19",
         "archivo": "SID PAKOL 4.png",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID PALMAS 1",
         "pagina": "ct_SID_20",
         "archivo": "SID PALMAS 1.png",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID RELUN 1F",
         "pagina": "ct_SID_21",
         "archivo": "SID RELUN 1F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID SIDOM 1",
         "pagina": "ct_SID_22",
         "archivo": "SID SIDOM 1.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID SIMEL 1G",
         "pagina": "ct_SID_23",
         "archivo": "SID SIMEL 1G.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TAUJA 3 CEMIL",
         "pagina": "ct_SID_24",
         "archivo": "SID TAUJA 3 CEMIL.PNG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TAUJA 3 GAXUN",
         "pagina": "ct_SID_25",
         "archivo": "SID TAUJA 3 GAXUN.PNG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TAUJA 3 ILMOX",
         "pagina": "ct_SID_26",
         "archivo": "SID TAUJA 3 ILMOX.PNG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TAUJA 3 LITOT",
         "pagina": "ct_SID_27",
         "archivo": "SID TAUJA 3 LITOT.PNG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TAUJA 3 TILPA",
         "pagina": "ct_SID_28",
         "archivo": "SID TAUJA 3 TILPA.PNG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TELEB 1F",
         "pagina": "ct_SID_29",
         "archivo": "SID TELEB 1F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TELEB 1G",
         "pagina": "ct_SID_30",
         "archivo": "SID TELEB 1G.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TISLI 1",
         "pagina": "ct_SID_31",
         "archivo": "SID TISLI 1.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID TONOS 3F",
         "pagina": "ct_SID_32",
         "archivo": "SID TONOS 3F.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID XOGOS 1",
         "pagina": "ct_SID_33",
         "archivo": "SID XOGOS 1.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "SID ESMIL 1B",
         "pagina": "ct_SID_34",
         "archivo": "SOD ESMIL 1B.JPEG",
         "sub": "Salidas (SID)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      },
      {
       "tipo": "enlaces",
       "titulo": "Llegadas (STAR)",
       "nota": "28 carta(s)",
       "items": [
        {
         "label": "STAR AKTUK 1A",
         "pagina": "ct_STAR_0",
         "archivo": "STAR AKTUK 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ALDAL 3",
         "pagina": "ct_STAR_1",
         "archivo": "STAR ALDAL 3.png",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ASUPA 1A",
         "pagina": "ct_STAR_2",
         "archivo": "STAR ASUPA 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ASUPA 1B",
         "pagina": "ct_STAR_3",
         "archivo": "STAR ASUPA 1B.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ATATU 3",
         "pagina": "ct_STAR_4",
         "archivo": "STAR ATATU 3.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR CEMIL 3A",
         "pagina": "ct_STAR_5",
         "archivo": "STAR CEMIL 3A.PNG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR CEMIL 3B",
         "pagina": "ct_STAR_6",
         "archivo": "STAR CEMIL 3B.PNG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR DARKI 1A",
         "pagina": "ct_STAR_7",
         "archivo": "STAR DARKI 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR DARKI 1C",
         "pagina": "ct_STAR_8",
         "archivo": "STAR DARKI 1C.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR EGASI 1A",
         "pagina": "ct_STAR_9",
         "archivo": "STAR EGASI 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ENPAP 1A",
         "pagina": "ct_STAR_10",
         "archivo": "STAR ENPAP 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ESEDI 2",
         "pagina": "ct_STAR_11",
         "archivo": "STAR ESEDI 2.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR GAVAR 2A",
         "pagina": "ct_STAR_12",
         "archivo": "STAR GAVAR 2A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR IKARO 2A",
         "pagina": "ct_STAR_13",
         "archivo": "STAR IKARO 2A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ILMAR 6A",
         "pagina": "ct_STAR_14",
         "archivo": "STAR ILMAR 6A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ISRES 1A",
         "pagina": "ct_STAR_15",
         "archivo": "STAR ISRES 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR KOMGO 3",
         "pagina": "ct_STAR_16",
         "archivo": "STAR KOMGO 3.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR KOMLA 1A",
         "pagina": "ct_STAR_17",
         "archivo": "STAR KOMLA 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR MAJAZ 1",
         "pagina": "ct_STAR_18",
         "archivo": "STAR MAJAZ 1.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR MELIX 1A",
         "pagina": "ct_STAR_19",
         "archivo": "STAR MELIX 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR MIPAS 1A",
         "pagina": "ct_STAR_20",
         "archivo": "STAR MIPAS 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR MIPAS 1B",
         "pagina": "ct_STAR_21",
         "archivo": "STAR MIPAS 1B.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR PADIS 1",
         "pagina": "ct_STAR_22",
         "archivo": "STAR PADIS 1.png",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR PALOP 1A",
         "pagina": "ct_STAR_23",
         "archivo": "STAR PALOP 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR PEROV 5",
         "pagina": "ct_STAR_24",
         "archivo": "STAR PEROV 5.png",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR RELUN 1A",
         "pagina": "ct_STAR_25",
         "archivo": "STAR RELUN 1A.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR ROKOL 1B",
         "pagina": "ct_STAR_26",
         "archivo": "STAR ROKOL 1B.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        },
        {
         "label": "STAR VUGAL 1",
         "pagina": "ct_STAR_27",
         "archivo": "STAR VUGAL 1.JPEG",
         "sub": "Llegadas (STAR)  ·  ver fecha en la carta · confirmar vigencia (AIP / NOTAM)"
        }
       ]
      }
     ]
    }
   ]
  }
 },
 "_notas": [
  "Generado ejecutando el código de efb_ipad (armar_efb.py / armar_c172.py + notas_*) con una clase Pag que solo registra texto y datos: los textos son los mismos strings del código, sin retocar.",
  "Ítems de checklist que empiezan con '--' (p. ej. ['-- If engine starts --','']) son SUBTÍTULOS dentro de la lista, no pasos: el PDF los muestra en mayúsculas sin '--' y sin casilla.",
  "Los bloques 'enlaces' internos usan {label, pagina:<id>} en vez de url; solo los de METAR/AeroWeather (página wx) llevan url.",
  "Bloques tabla con cols [] = pares clave/valor sin encabezado (en el PDF eran filas kv o texto en dos columnas).",
  "Las páginas de cartas (ct_*) no se incluyen como páginas: van como lista dentro de la página 'cartas' (grupo HERR, con label, id ct_*, nombre de archivo de imagen y sub). En el PDF van entre EMERG y HERR; no están en las listas PRE/VUELO/EMERG/HERR.",
  "La portada va como página 'inicio' (grupo HERR, primera del arreglo) y además en el campo 'portada'.",
  "pyb.formula_js es el script del campo 'estado' tal cual (incluye todo el preámbulo de cálculo: pesos, momentos, CG y límite delantero FWD). pyb.campos_js trae el script_calc de cada campo; el JS usa la API de Acrobat (this.getField, event.value), la app debe reimplementarlo.",
  "Calculadora: el bloque especial 'calc' trae en 'js' el script_calc de cada resultado, tal cual (API de Acrobat). Conversiones con factor null = temperatura (°C↔°F); decimales [0,2] = 0 para inHg→hPa y 2 para hPa→inHg.",
  "C152 P&B: la calculadora solo tiene OB-2032 y OB-2066 (datos_c152.MATRICULAS); la tabla de pyb2 lista 7 matrículas (OB-1889, OB-2031, OB-2032, OB-2033, OB-2034, OB-2066, OB-2171).",
  "C152 pyb2: OB-2171 dice Momento/1000 = 35.78, pero 1185.84 × 30.19 / 1000 = 35.80. Las otras 6 filas cuadran. Se dejó 35.78 como está en el código: confirmar con la tabla de la escuela.",
  "C152 brazos: datos_c152 usa los del POH p104 (combustible 42, asientos 39, equipaje 64 / 84 in); el comentario dice que el formulario ESPAC usa 40 / 63 / 85. El cálculo usa los del POH.",
  "C152 maniobras: la fórmula 'Base de nubes = (T − Td) / 2 × 1000' lleva '(VERIFICAR)' en el C152 y no en el C172R. Ambas páginas dicen 'Régimen de descenso ≈ GS / 2 × 10 (C172 a 70 kt: 350 fpm)', también la del C152.",
  "C172R maniobras: los textos de VUELO LENTO, PÉRDIDAS, UMBRAL 360 e IDA AL AIRE son idénticos a los del C152 (1500/1800 RPM, 55–60 kt, ≈ 44 KIAS, 60 kt para retraer flaps); posiblemente vienen de las notas del C152. Revisar.",
  "C172R QRC: 'Soft or short field w/ obstacle: 10 flaps' (en el C152 dice 'w/o obstacle'). Se dejó tal cual.",
  "C172R ENROUTE CLIMB: 'Mixture: RICH ABOVE 3000' (C152: 'RICH BELOW 3,000 FT'). Tal cual en datos_c172.",
  "C172R DITCHING: 'Power: ESTAB. -300 FT/MIN' y 'Touchdown: ATT. AT -330 FT/MIN' (300 vs 330). Tal cual.",
  "C172R BEFORE TAKE OFF: 'Annunciator Panel: NO ILUMINATED' (ortografía del original).",
  "Las notas del QRC 'The initiation and completion of all checklists shall be announced' no se muestran en perf4 (el código toma NOTAS[:2] en el C152 y [:3] en el C172R); está en qrc_velocidades.NOTAS y la idea aparece en el recordatorio de n2.",
  "C172R: las páginas nlim, nperf y nperf2 llevan modelo 'C172N' (su encabezado en el PDF dice C172N). Las checklists son del 172R y no aplican al N; el N no tiene peso vacío (sin P&B).",
  "C172R vlim: 172N 'Max ramp 2357 lb **' es dato de las notas del piloto; el POH del N no trae peso de rampa (lo dice la propia página). 'Vfe 10° 85 *' del N corrige las notas (110 es del R).",
  "C172R b1: el passenger briefing incluye el nombre del piloto y 'matrícula OB-____' (espacio para llenar), transcrito tal cual.",
  "Campos 'fuente' de página: para n*/e0–e5 se tomó de la docstring de datos_* (QRC / EMER); para e6, pyb2 y otras, del párrafo 'Fuente: ...' de la propia página; donde no hay, null (la figura del POH queda en 'sub').",
  "En atc el campo del transpondedor (atc_xpdr) es un campo de 4 dígitos (maxlen 4, celdas separadas)."
 ]
};
