#!/usr/bin/env python3
"""Раз в сутки тянет курсы Белорусбанка и пишет js/fx.json для сайта.
bynUsd  = $ за 1 BYN   (через курс продажи USD: 1 / USD_out)
usdRub  = ₽ за $1      (1 USD = USD_out BYN; 100 RUB = RUB_out BYN)
"""
import json, urllib.request, datetime, sys

URL = "https://belarusbank.by/api/kursExchange?city=%D0%9C%D0%B8%D0%BD%D1%81%D0%BA"
OUT = "js/fx.json"

req = urllib.request.Request(URL, headers={"User-Agent": "Mozilla/5.0"})
data = json.loads(urllib.request.urlopen(req, timeout=30).read())
item = data[0] if isinstance(data, list) else data

usd_out = float(item["USD_out"])            # BYN за 1 USD (продажа)
rub_out = float(item["RUB_out"])            # BYN за 100 RUB (продажа)
if not usd_out or not rub_out:
    sys.exit("bad rates")

fx = {
    "bynUsd": round(1 / usd_out, 4),
    "usdRub": round(100 * usd_out / rub_out, 1),
    "src": "belarusbank.by",
    "date": datetime.date.today().isoformat(),
}
open(OUT, "w", encoding="utf-8").write(json.dumps(fx, ensure_ascii=False, indent=2) + "\n")
print("OK", fx)
