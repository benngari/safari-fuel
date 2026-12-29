const $ = id => document.getElementById(id);
const money = n => "KSh " + Math.round(n).toLocaleString("en-KE");
Object.keys(PRICES).sort().forEach(t => $("town").add(new Option(t)));
CARS.forEach((c, i) => $("car").add(new Option(c[0], i)));
$("car").add(new Option("My car (type km per litre)", "x"));
$("town").value = "Nairobi";
const expired = new Date() > new Date(PERIOD.ends + "T23:59:59+03:00");
$("period").textContent = `EPRA prices for ${PERIOD.from} to ${PERIOD.to}.` + (expired ? " These have expired: update data.js or type the new price." : "");

function setPrice() { $("price").value = PRICES[$("town").value][$("fuel").value].toFixed(2); calc(); }
function setCar() {
  const c = CARS[$("car").value];
  if (c) { $("kml").value = c[1]; $("fuel").value = c[2]; }
  setPrice();
}
function calc() {
  const km = (+$("km").value || 0) * ($("ret").checked ? 2 : 1);
  const kml = +$("kml").value, price = +$("price").value;
  const litres = kml > 0 ? km / kml : 0, cost = litres * price;
  const people = Math.max(1, Math.floor(+$("people").value || 1));
  $("cost").textContent = money(cost);
  $("detail").textContent = `${litres.toFixed(1)} litres for ${km.toFixed(0)} km` + (people > 1 ? `, ${money(cost / people)} each` : "");
  $("rows").innerHTML = [...CARS].sort((a, b) => b[1] - a[1]).map(c => {
    const l = km / c[1];
    return `<tr><td>${c[0]}</td><td>${l.toFixed(1)}</td><td>${money(l * PRICES[$("town").value][c[2]])}</td></tr>`;
  }).join("");
  $("gmap").href = "https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=" +
    encodeURIComponent($("from").value + ", Kenya") + "&destination=" + encodeURIComponent($("to").value + ", Kenya");
}

let googleReady;
function loadGoogle() {
  return googleReady ||= new Promise((ok, fail) => {
    window.gReady = ok;
    const s = document.createElement("script");
    s.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_KEY}&loading=async&callback=gReady`;
    s.onerror = fail; document.head.append(s);
  });
}
async function googleKm(a, b) {
  await loadGoogle();
  const { Route } = await google.maps.importLibrary("routes");
  const { routes } = await Route.computeRoutes({ origin: a + ", Kenya", destination: b + ", Kenya", travelMode: "DRIVING", fields: ["distanceMeters"] });
  return routes[0].distanceMeters / 1000;
}
async function osmKm(a, b) {
  const find = async q => {
    const r = await (await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=ke&q=" + encodeURIComponent(q))).json();
    if (!r[0]) throw new Error(`Could not find "${q}". Try a nearby town.`);
    return r[0].lon + "," + r[0].lat;
  };
  const p = await find(a), q = await find(b);
  const d = await (await fetch(`https://router.project-osrm.org/route/v1/driving/${p};${q}?overview=false`)).json();
  return d.routes[0].distance / 1000;
}
$("route").onclick = async () => {
  const a = $("from").value.trim(), b = $("to").value.trim();
  if (!a || !b) return $("status").textContent = "Enter both places.";
  $("route").disabled = true; $("status").textContent = "Finding the road distance…";
  try {
    let km, source = "Google Maps";
    try { if (!GOOGLE_MAPS_KEY) throw 0; km = await googleKm(a, b); }
    catch { km = await osmKm(a, b); source = "OpenStreetMap"; }
    $("km").value = km.toFixed(1);
    $("status").textContent = `${km.toFixed(1)} km by road (${source}).`;
    const t = Object.keys(PRICES).find(t => t.toLowerCase() === a.toLowerCase());
    if (t) $("town").value = t;
    setPrice();
  } catch (e) { $("status").textContent = (e.message || "Route lookup failed.") + " You can type the distance instead."; }
  $("route").disabled = false;
};
["km","kml","price","people","ret","from","to"].forEach(i => $(i).addEventListener("input", calc));
$("car").onchange = setCar;
$("town").onchange = $("fuel").onchange = setPrice;
$("car").value = 6; setCar();
