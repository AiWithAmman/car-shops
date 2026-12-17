/* Builds the whole page from the `shop` details in each folder's index.html */
const el = document.body, days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const safe = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const icon = n => `<svg class="ic" aria-hidden="true"><use href="#${n}"/></svg>`;
const tel = 'tel:+1' + shop.phone.replace(/\D/g, ''), street = shop.address.split(',')[0], town = shop.address.split(',')[1].trim();
const map = 'https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(shop.name + ' ' + shop.address);
const clock = h => (h % 12 || 12) % 1 ? `${Math.floor(h) % 12 || 12}:${String(Math.round(h % 1 * 60)).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}` : `${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`;
const score = `${shop.rating} from ${shop.reviews} Google reviews`, quotes = shop.quotes.map(q => `<blockquote><p>“${safe(q[0])}”</p><footer>${safe(q[1])}</footer></blockquote>`);

el.dataset.color = shop.color || 'navy';
document.title = shop.name + ' website concept';
el.insertAdjacentHTML('afterbegin', `
<!-- icons: Tabler Icons, MIT license, https://tabler.io/icons -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="phone" viewBox="0 0 24 24"><path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2"/></symbol>
  <symbol id="pin" viewBox="0 0 24 24"><path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0"/></symbol>
</svg>
${shop.live ? '' : `<p class="concept">Design concept by Syed Kazmi. This is not ${safe(shop.name)}'s official website.</p>`}
<div class="bar"><div class="wrap">
  <p class="status"><i class="dot"></i><span id="open"></span></p>
  <a href="${map}" target="_blank" rel="noopener">${icon('pin')}${safe(street)}, ${safe(town)}</a>
</div></div>
<header><div class="wrap">
  <a class="logo" href="#top">${safe(shop.name).replace(/^\S+/, '<b>$&</b>')}</a>
  <nav aria-label="Main"><a href="#services">Services</a><a href="#reviews">Reviews</a><a href="#visit">Visit us</a></nav>
  <a class="tel" href="${tel}">${icon('phone')}${safe(shop.phone)}</a>
</div></header>
<main id="top">
  <section class="hero"><div class="wrap">
    <div>
      <h1>${safe(shop.headline)}</h1>
      <p>${safe(shop.intro)}</p>
      <div class="acts"><a class="btn" href="${tel}">${icon('phone')}Call the shop</a><a class="btn line" href="${map}" target="_blank" rel="noopener">Get directions</a></div>
      <a class="rate" href="#reviews"><span class="stars" style="--fill:${shop.rating / 5 * 100}%" role="img" aria-label="${shop.rating} out of 5 stars"></span>${score}</a>
    </div>
    <div class="hours"><h2>Shop hours</h2><table><tbody id="week">${days.map((d, i) => `<tr><th scope="row">${d}</th><td>${shop.hours[i] ? clock(shop.hours[i][0]) + ' to ' + clock(shop.hours[i][1]) : 'Closed'}</td></tr>`).join('')}</tbody></table></div>
  </div></section>
  <section class="services" id="services"><div class="wrap">
    <div class="side"><h2>What we fix</h2><p>Not sure what's wrong? Call and tell us what the car is doing.</p><a href="${tel}">${safe(shop.phone)}</a></div>
    <dl>${shop.services.map(s => `<div><dt>${safe(s[0])}</dt><dd>${safe(s[1])}</dd></div>`).join('')}</dl>
  </div></section>
  <section class="reviews" id="reviews"><div class="wrap">
    <div class="top"><h2>What customers say</h2><a href="https://search.google.com/local/reviews?placeid=${shop.place}" target="_blank" rel="noopener">${score}</a></div>
    ${quotes[0].replace('<blockquote', '<blockquote class="lead"')}
    <div class="more">${quotes.slice(1).join('')}</div>
  </div></section>
  <section class="visit" id="visit"><div class="wrap">
    <div><h2>Car trouble? Bring it by.</h2><p>${safe(shop.address)}</p></div>
    <div class="acts"><a class="btn big" href="${tel}">${icon('phone')}${safe(shop.phone)}</a><a class="btn line" href="${map}" target="_blank" rel="noopener">Get directions</a></div>
  </div></section>
</main>
<footer class="foot"><div class="wrap"><p><b>${safe(shop.name)}</b><br>${safe(shop.address)}</p></div></footer>
<a class="callbar" href="${tel}">${icon('phone')}Call the shop</a>`);

/* open or closed right now, in Texas time */
const now = {};
new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).forEach(p => now[p.type] = p.value);
const day = days.indexOf(now.weekday), time = +now.hour + now.minute / 60, today = shop.hours[day], isOpen = today && time >= today[0] && time < today[1];
let ahead = today && time < today[0] ? 0 : 1; while (ahead < 7 && !shop.hours[(day + ahead) % 7]) ahead++;
const next = (day + ahead) % 7;
document.querySelectorAll('#week tr')[day].className = 'now';
if (isOpen) document.querySelector('.status').classList.add('isopen');
document.getElementById('open').textContent = isOpen ? `Open until ${clock(today[1])}` : `Closed. Opens ${ahead ? ahead === 1 ? 'tomorrow' : days[next] : 'today'} at ${clock(shop.hours[next][0])}`;
