// ─────────────────────────────────────────────
// ch.js — Tourisia frontend ↔ backend bridge
// Handles: chatbot, auth check, weather widget
// ─────────────────────────────────────────────

const API = "http://localhost:5000/api";

// ── Chatbot toggle ──────────────────────────
const toggleBtn = document.getElementById("travelbot-toggle");
const panel     = document.getElementById("travelbot-panel");

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    const visible = panel.style.display === "flex";
    panel.style.display = visible ? "none" : "flex";
  });
}

// ── Send message to Travel Assistant ────────
async function sendTravelBot() {
  const input = document.getElementById("travelbot-text");
  const body  = document.getElementById("travelbot-body");
  const text  = input.value.trim();
  if (!text) return;

  // Show user message
  body.innerHTML += `<div class="user-msg">${escapeHtml(text)}</div>`;
  input.value = "";
  body.scrollTop = body.scrollHeight;

  // Simple keyword router
  const lower = text.toLowerCase();
  let reply = "";

  try {
    if (lower.includes("weather") || lower.match(/weather in (.+)/)) {
      const city = lower.replace(/.*weather in\s*/i, "").trim() || "Paris";
      const res  = await fetch(`${API}/weather?city=${encodeURIComponent(city)}`);
      const data = await res.json();
      if (data.error) {
        reply = `❌ ${data.error}`;
      } else {
        reply = `🌤️ <b>${data.city}, ${data.country}</b><br>
                 🌡️ ${data.temperature}°C (feels like ${data.feels_like}°C)<br>
                 💧 Humidity: ${data.humidity}%<br>
                 🌬️ Wind: ${data.wind_speed} m/s<br>
                 ${data.description}`;
      }
    } else if (lower.includes("hotel") || lower.includes("stay")) {
      const res  = await fetch(`${API}/hotels`);
      const data = await res.json();
      const top  = data.slice(0, 3);
      reply = "🏨 <b>Top Hotels:</b><br>" +
        top.map(h => `• <b>${h.name}</b> — ₹${h.price_per_night}/night ⭐${h.rating}`).join("<br>");
    } else if (lower.includes("destination") || lower.includes("visit") || lower.includes("where")) {
      const res  = await fetch(`${API}/destinations`);
      const data = await res.json();
      const top  = data.slice(0, 3);
      reply = "🌍 <b>Top Destinations:</b><br>" +
        top.map(d => `• <b>${d.name}, ${d.country}</b> ⭐${d.rating}`).join("<br>");
    } else if (lower.includes("emergency")) {
      reply = `🚨 Emergency numbers:<br>
               🇮🇳 India: Police 100 | Ambulance 108 | Fire 101<br>
               🌍 Tourist Helpline: 1800-111-363<br>
               Visit our <a href="emergency.html">Emergency page</a> for more.`;
    } else if (lower.includes("book") || lower.includes("reservation")) {
      reply = `📅 To book a hotel:<br>
               1. Browse <a href="Hotels.html">Hotels</a><br>
               2. <a href="sign.html">Log in</a> to your account<br>
               3. Select dates & confirm!`;
    } else {
      // Generic helpful fallback
      reply = `I can help you with:<br>
               🌦️ Weather — "weather in Paris"<br>
               🏨 Hotels — "show me hotels"<br>
               🌍 Destinations — "where should I visit?"<br>
               🚨 Emergency — "emergency numbers"<br>
               📅 Booking — "how to book?"`;
    }
  } catch (err) {
    reply = "⚠️ Could not reach the server. Is the backend running?";
  }

  body.innerHTML += `<div class="bot-msg">${reply}</div>`;
  body.scrollTop = body.scrollHeight;
}

// ── Auth status check ────────────────────────
async function checkLoginStatus() {
  try {
    const res  = await fetch(`${API}/auth/me`, { credentials: "include" });
    if (res.ok) {
      const data = await res.json();
      // Update nav login link to show username
      const loginLink = document.querySelector('a[href="sign.html"]');
      if (loginLink) {
        loginLink.textContent = `👤 ${data.name}`;
        loginLink.href = "#";
        loginLink.onclick = async (e) => {
          e.preventDefault();
          await fetch(`${API}/auth/logout`, { method: "POST", credentials: "include" });
          location.reload();
        };
      }
    }
  } catch (_) {}
}

// ── Utility ──────────────────────────────────
function escapeHtml(str) {
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

// ── Init ─────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  checkLoginStatus();
});
