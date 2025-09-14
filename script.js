// Gallery items
const gallery = [
  {title: "Spirit Face 01", desc: "エアブラシ＋マット仕上げ", img: "images/placeholder1.jpg"},
  {title: "Creature 02", desc: "光沢レジン×布テクスチャ", img: "images/placeholder2.jpg"},
  {title: "Hybrid 03", desc: "布の張力を活かした造形", img: "images/placeholder3.jpg"},
  {title: "Entity 04", desc: "淡いグラデーション", img: "images/placeholder4.jpg"},
  {title: "Mask 05", desc: "立体と布の融合", img: "images/placeholder5.jpg"},
  {title: "Totem 06", desc: "一点物（Sold）", img: "images/placeholder6.jpg"},
];

const grid = document.getElementById('gallery-grid');
if (grid){
  gallery.forEach((item)=>{
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <div class="pad">
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>`;
    grid.appendChild(card);
  });
}

// Contact mailto
const form = document.getElementById('contact-form');
if (form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = new FormData(form);
    const name = encodeURIComponent(data.get('name'));
    const email = encodeURIComponent(data.get('email'));
    const message = encodeURIComponent(data.get('message'));
    const subject = encodeURIComponent('【CAPSお問い合わせ】' + ' ' + decodeURIComponent(name));
    const body = encodeURIComponent(`お名前: ${decodeURIComponent(name)}\nメール: ${decodeURIComponent(email)}\n\n${decodeURIComponent(message)}`);
    const to = 'torajyuu10@gmail.com'; // 編集OK
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav){
  toggle.addEventListener('click', ()=>{
    const opened = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', opened ? 'true' : 'false');
  });
}

// ===== Stripe Checkout =====
const orderForm = document.getElementById('order-form');
const msg = document.getElementById('order-msg');

async function createCheckoutSession(payload){
  const res = await fetch('/api/create-checkout-session', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('サーバーとの通信に失敗しました。');
  return await res.json();
}

if (orderForm){
  orderForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    msg.textContent = '決済ページを準備しています…';
    const data = new FormData(orderForm);
    const payload = {
      name: data.get('name'),
      email: data.get('email'),
      tel: data.get('tel'),
      address: data.get('address'),
      theme: data.get('theme'),
      photoUrl: data.get('photoUrl'),
      notes: data.get('notes')
    };
    try{
      const { url } = await createCheckoutSession(payload);
      window.location.href = url;
    }catch(err){
      console.error(err);
      msg.textContent = 'エラーが発生しました。時間を置いてお試しください。';
    }
  });
}
