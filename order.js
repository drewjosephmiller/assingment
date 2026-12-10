// Menu data is the single source of truth for dynamically generated menu cards and receipts.
const menuItems = [
  {id:"soup",name:"Roasted tomato soup",category:"STARTERS",price:8.50,description:"Slow-roasted tomatoes, basil oil and toasted sourdough.",image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80"},
  {id:"salad",name:"Harvest garden salad",category:"STARTERS",price:12.00,description:"Seasonal greens, crisp apple, toasted seeds and maple vinaigrette.",image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80"},
  {id:"chicken",name:"Herb-roasted chicken",category:"MAINS",price:22.50,description:"Tender chicken, whipped potatoes and lemon pan jus.",image:"https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=80"},
  {id:"pasta",name:"Creamy mushroom pasta",category:"MAINS",price:19.75,description:"Silky cream sauce, wild mushrooms and fresh parmesan.",image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=80"},
  {id:"burger",name:"Juniper house burger",category:"MAINS",price:20.00,description:"Smash patty, aged cheddar, house pickles and golden fries.",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80"},
  {id:"salmon",name:"Maple-glazed salmon",category:"MAINS",price:24.50,description:"Pan-seared salmon, seasonal vegetables and maple glaze.",image:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=700&q=80"},
  {id:"cake",name:"Olive oil citrus cake",category:"DESSERTS",price:9.00,description:"Soft citrus cake, vanilla cream and seasonal fruit.",image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80"},
  {id:"brownie",name:"Warm chocolate brownie",category:"DESSERTS",price:8.00,description:"Fudgy chocolate brownie with a scoop of vanilla ice cream.",image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80"},
  {id:"lemonade",name:"House-made lemonade",category:"DRINKS",price:5.00,description:"Fresh lemon, a little sweetness and sparkling water.",image:"https://images.unsplash.com/photo-1513558161293-c\n# no-op"}
];
menuItems.push({id:"coffee",name:"Calgary-roast coffee",category:"DRINKS",price:4.25,description:"Locally roasted coffee, brewed fresh to order.",image:"https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=700&q=80"});

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  loadWeather();
  renderMenu();
  document.getElementById("orderForm").addEventListener("submit", generateReceipt);
  document.getElementById("printReceipt").addEventListener("click", () => window.print());
});

function money(cents) {
  return (cents / 100).toLocaleString("en-CA", {style:"currency",currency:"CAD"});
}
function toCents(price) { return Math.round(price * 100); }

function renderMenu() {
  const grid = document.getElementById("menuGrid");
  grid.innerHTML = menuItems.map(item => `
    <article class="menu-card">
      <div class="menu-card-image"><img src="${item.image}" alt="${item.name}" loading="lazy"></div>
      <div class="menu-card-body">
        <div class="menu-card-top"><div><p class="eyebrow">${item.category}</p><h3>${item.name}</h3></div><span class="menu-price">${money(toCents(item.price))}</span></div>
        <p class="menu-card-desc">${item.description}</p>
        <div class="quantity-row">
          <label for="qty-${item.id}">Quantity (0–20)</label>
          <input id="qty-${item.id}" name="${item.id}" type="number" min="0" max="20" step="1" value="0" inputmode="numeric" data-item-id="${item.id}">
        </div>
      </div>
    </article>`).join("");
  grid.querySelectorAll("input").forEach(input => input.addEventListener("input", updateLiveOrder));
}

function readOrder() {
  const selected = [];
  for (const item of menuItems) {
    const input = document.getElementById(`qty-${item.id}`);
    const raw = input.value.trim();
    const quantity = Number(raw);
    if (raw === "" || !Number.isInteger(quantity) || quantity < 0 || quantity > 20) {
      return {valid:false,message:`Enter a whole-number quantity from 0 to 20 for ${item.name}.`};
    }
    if (quantity > 0) selected.push({...item,quantity,lineTotal:toCents(item.price) * quantity});
  }
  return {valid:true,items:selected};
}

function updateLiveOrder() {
  const result = readOrder();
  const error = document.getElementById("formError");
  error.textContent = result.valid ? "" : result.message;
  if (!result.valid) return;
  const subtotal = result.items.reduce((sum,item) => sum + item.lineTotal,0);
  const tax = Math.round(subtotal * 0.05);
  document.getElementById("liveOrder").innerHTML = result.items.length
    ? result.items.map(item => `<div class="live-order-row"><span>${item.name} × ${item.quantity}</span><span>${money(item.lineTotal)}</span></div>`).join("")
    : '<p class="empty-order">Your order is waiting to happen.</p>';
  document.getElementById("liveSubtotal").textContent = money(subtotal);
  document.getElementById("liveTax").textContent = money(tax);
  document.getElementById("liveTotal").textContent = money(subtotal + tax);
}

function generateReceipt(event) {
  event.preventDefault();
  const result = readOrder();
  const error = document.getElementById("formError");
  if (!result.valid) { error.textContent = result.message; return; }
  if (result.items.length === 0) { error.textContent = "Please select at least one menu item before generating your receipt."; return; }
  error.textContent = "";
  const subtotal = result.items.reduce((sum,item) => sum + item.lineTotal,0);
  const tax = Math.round(subtotal * 0.05);
  document.getElementById("receiptItems").innerHTML = result.items.map(item => `
    <div class="receipt-line">
      <div class="receipt-line-main"><span>${item.name}</span><strong>${money(item.lineTotal)}</strong></div>
      <div class="receipt-line-detail">${item.quantity} @ ${money(toCents(item.price))}</div>
    </div>`).join("");
  document.getElementById("receiptSubtotal").textContent = money(subtotal);
  document.getElementById("receiptTax").textContent = money(tax);
  document.getElementById("receiptTotal").textContent = money(subtotal + tax);
  document.getElementById("receiptDate").textContent = new Intl.DateTimeFormat("en-CA",{dateStyle:"medium",timeStyle:"short",timeZone:"America/Edmonton"}).format(new Date());
  const receipt = document.getElementById("receiptSection");
  receipt.hidden = false;
  receipt.scrollIntoView({behavior:"smooth",block:"start"});
}

async function loadWeather() {
  const node = document.getElementById("weatherInfo");
  const getTime = () => new Intl.DateTimeFormat("en-CA",{timeZone:"America/Edmonton",hour:"numeric",minute:"2-digit"}).format(new Date());
  node.textContent = `Calgary, AB · ${getTime()} · Weather loading…`;
  try {
    const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=51.0447&longitude=-114.0719&current=temperature_2m,weather_code&timezone=America%2FEdmonton");
    if (!response.ok) throw new Error("Weather unavailable");
    const data = await response.json();
    const c = data.current.weather_code;
    const condition = c===0?"Clear":([1,2,3].includes(c)?"Partly cloudy":([45,48].includes(c)?"Fog":([51,53,55,56,57].includes(c)?"Drizzle":([61,63,65,66,67,80,81,82].includes(c)?"Rain":([71,73,75,77,85,86].includes(c)?"Snow":"Cloudy")))));
    node.textContent = `Calgary, AB · ${getTime()} · ${Math.round(data.current.temperature_2m)}°C, ${condition}`;
  } catch { node.textContent = `Calgary, AB · ${getTime()} · Weather unavailable`; }
}
