"""Baja METAR, TAF y SIGMET de la FIR Lima (aviationweather.gov) y los guarda en meteo.json.

Lo corre GitHub Actions cada 30 min (.github/workflows/meteo.yml) porque aviationweather.gov no deja
que el navegador lea sus datos desde otra página (CORS). La app lee meteo.json de su mismo sitio.
Solo biblioteca estándar de Python. Sin datos personales.
"""
import datetime
import json
import os
import sys
import urllib.request

AEROS = ["SPHI", "SPRU", "SPYO", "SPJC", "SPEO", "SPJR", "SPUR", "SPYL", "SPME", "SPPY", "SPMS", "SPHZ"]
FIRS = {"SPIM"}                       # FIR Lima
BASE = "https://aviationweather.gov/api/data/"
SALIDA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "meteo.json")


def bajar(ruta):
    req = urllib.request.Request(BASE + ruta, headers={"User-Agent": "EFB-meteo (GitHub Actions)"})
    with urllib.request.urlopen(req, timeout=60) as r:
        txt = r.read().decode("utf-8").strip()
    return json.loads(txt) if txt else []


def main():
    out = {"bajado": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
           "fuente": "aviationweather.gov", "metar": {}, "taf": {}, "sigmet": [], "errores": []}
    ok = 0
    try:
        for m in bajar("metar?ids=" + ",".join(AEROS) + "&format=json&hours=3"):
            i = m.get("icaoId")
            if not i or (i in out["metar"] and out["metar"][i]["obs"] >= (m.get("obsTime") or 0)):
                continue
            out["metar"][i] = {"raw": m.get("rawOb"), "cat": m.get("fltCat"), "obs": m.get("obsTime") or 0,
                               "wdir": m.get("wdir"), "wspd": m.get("wspd"), "wgst": m.get("wgst"),
                               "visib": m.get("visib"), "clouds": m.get("clouds") or [], "temp": m.get("temp"),
                               "dewp": m.get("dewp"), "altim": m.get("altim"), "nombre": m.get("name")}
        ok += 1
    except Exception as e:  # noqa: BLE001 - se anota y se sigue con lo demás
        out["errores"].append("METAR: " + str(e)[:200])
    try:
        for t in bajar("taf?ids=" + ",".join(AEROS) + "&format=json"):
            i = t.get("icaoId")
            if i and (i not in out["taf"] or t.get("mostRecent")):
                out["taf"][i] = {"raw": t.get("rawTAF"), "emitido": t.get("issueTime"),
                                 "desde": t.get("validTimeFrom"), "hasta": t.get("validTimeTo")}
        ok += 1
    except Exception as e:  # noqa: BLE001
        out["errores"].append("TAF: " + str(e)[:200])
    try:
        for s in bajar("isigmet?format=json"):
            if s.get("firId") not in FIRS:
                continue
            out["sigmet"].append({"fir": s.get("firId"), "serie": s.get("seriesId"), "peligro": s.get("hazard"),
                                  "calif": s.get("qualifier"), "base": s.get("base"), "tope": s.get("top"),
                                  "desde": s.get("validTimeFrom"), "hasta": s.get("validTimeTo"),
                                  "geom": s.get("geom"), "coords": [[c["lat"], c["lon"]] for c in s.get("coords") or []],
                                  "raw": s.get("rawSigmet")})
        ok += 1
    except Exception as e:  # noqa: BLE001
        out["errores"].append("SIGMET: " + str(e)[:200])
    if not ok:
        print("No se pudo bajar nada:", out["errores"])
        sys.exit(1)
    with open(SALIDA, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    print(f"meteo.json: {len(out['metar'])} METAR, {len(out['taf'])} TAF, {len(out['sigmet'])} SIGMET", out["errores"] or "")


if __name__ == "__main__":
    main()
