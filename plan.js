// Seasonal plan 2026/27: one row per symbol. Read by index.html and scripts/update_seasonality.py.
// Everything after "window.PLAN =" must stay valid JSON (no comments, no trailing commas).
// rows[].seg:  [from, to, "full"|"half"]
// rows[].earn: [date, "ok"|"cal"|"est", note]
// rows[].check: optional [MM-DD, MM-DD] window used for the seasonality check (default: first seg start to last seg end)
// rejected[]: symbols whose seasonality could not be confirmed; checked window kept for transparency
window.PLAN = {
"rows": [
  {"n":"AMZN","name":"Amazon","seg":[["2026-10-30","2026-12-12","full"]],"earn":[["2026-10-29","ok","nach Börsenschluss"]]},
  {"n":"AAPL","name":"Apple","seg":[["2026-11-03","2027-01-08","full"]],"earn":[["2026-11-02","ok","nach Börsenschluss"]]},
  {"n":"NVDA","name":"Nvidia","seg":[["2026-10-26","2026-11-16","full"],["2026-11-17","2026-12-04","half"]],"earn":[["2026-11-18","cal","nach Börsenschluss · vorher halbieren"]]},
  {"n":"AMD","name":"AMD","seg":[["2026-11-05","2026-12-04","full"]],"earn":[["2026-11-04","est","erst danach kaufen"]]},
  {"n":"ASML","name":"ASML","seg":[["2026-10-26","2026-12-23","full"]],"earn":[]},
  {"n":"WMT","name":"Walmart","seg":[["2026-10-26","2026-11-17","full"],["2026-11-18","2026-11-20","half"],["2026-11-21","2026-12-29","full"]],"earn":[["2026-11-19","cal","vor Börseneröffnung · vorher halbieren"]]},
  {"n":"COST","name":"Costco","seg":[["2026-10-28","2026-12-09","full"]],"earn":[["2026-12-10","cal","vorher ganz aussteigen"]]},
  {"n":"DE","name":"Deere","seg":[["2026-11-30","2027-02-16","full"],["2027-02-17","2027-02-22","half"],["2027-02-23","2027-04-30","full"]],"earn":[["2026-11-25","est","vorher nicht kaufen, reagiert heftig"],["2027-02-19","est","vorher halbieren"],["2027-05-14","est","vorher verkaufen"]]},
  {"n":"IWM","name":"Russell 2000 ETF","seg":[["2026-12-15","2027-02-12","full"]],"earn":[]},
  {"n":"NEM","name":"Newmont","seg":[["2026-12-14","2027-01-29","full"]],"earn":[]},
  {"n":"NTR","name":"Nutrien","seg":[["2026-12-21","2027-02-15","full"],["2027-02-16","2027-02-22","half"],["2027-02-23","2027-03-31","full"]],"earn":[["2027-02-18","est","vorher halbieren, bei gutem Ausblick aufstocken"]]},
  {"n":"CF","name":"CF Industries","seg":[["2026-12-21","2027-02-15","full"],["2027-02-16","2027-02-22","half"],["2027-02-23","2027-03-31","full"]],"earn":[["2027-02-17","est","vorher halbieren"]]},
  {"n":"BKNG","name":"Booking","seg":[["2027-01-15","2027-02-21","full"],["2027-02-22","2027-02-26","half"],["2027-02-27","2027-04-15","full"]],"earn":[["2027-02-24","est","vorher halbieren"]]},
  {"n":"CVX","name":"Chevron","seg":[["2027-02-02","2027-04-26","full"],["2027-04-27","2027-05-05","half"]],"earn":[["2027-01-29","est","erst danach kaufen"],["2027-04-30","est","vorher halbieren"]]},
  {"n":"VLO","name":"Valero","seg":[["2027-02-02","2027-03-31","full"]],"earn":[["2027-01-28","est","erst danach kaufen"]]},
  {"n":"EUNL.DE","name":"iShares Core MSCI World","seg":[["2026-11-23","2027-04-30","full"]],"earn":[]},
  {"n":"XLV","name":"Health Care ETF","seg":[["2027-05-05","2027-06-01","full"]],"earn":[],"open":true,"check":["05-05","10-31"]},
  {"n":"XLP","name":"Basiskonsum ETF","seg":[["2027-05-05","2027-06-01","full"]],"earn":[],"open":true,"check":["05-05","10-31"]},
  {"n":"NESN.SW","name":"Nestlé","seg":[["2027-05-05","2027-06-01","full"]],"earn":[],"open":true,"check":["05-05","10-31"]}
],
"rejected": [
  {"n":"B","name":"Barrick","check":["12-21","02-17"]},
  {"n":"DAL","name":"Delta Air Lines","check":["01-15","04-15"]},
  {"n":"HD","name":"Home Depot","check":["01-25","05-05"]},
  {"n":"LOW","name":"Lowe's","check":["01-25","05-05"]},
  {"n":"XOM","name":"ExxonMobil","check":["02-02","05-05"]},
  {"n":"NOVN.SW","name":"Novartis","check":["05-05","10-31"]},
  {"n":"RO.SW","name":"Roche","check":["05-05","10-31"]}
]
};
