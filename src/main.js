import './style.css'
/* ===========================
   Chat Widget Simple Preview
   =========================== */

const PREVIEW_CHAT_MESSAGES = [
  {
    name: "steviebiscuits",
    message: "I always find the best  stream Gift  PogChamp",
    role: "SUBSCRIBER",
    pronouns: "sheher"
  },
  {
    name: "gamer_girl",
    message: "I love playing games with you all! 💜 LUL",
    role: "BROADCASTER",
    pronouns: "theythem"
  },
  {
    name: "johndoe123",
    message: "Hey everyone LUL , what's up? Kappa",
    role: "MODERATOR",
    pronouns: null
  },
  {
    name: "kittykat",
    message: " Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eum quo dignissimos eaque commodi omnis sit. LUL Kappa",
    role: "BROADCASTER",
    pronouns: "sheher"
  },
  {
    name: "mrezarizky",
    message: "LUL LUL LUL shgdihgshidgshg",
    role: "VIEWER",
    pronouns: "hehim"
  },
  {
    name: "mrezarizky",
    message: "Gift Gift Gift",
    role: "VIEWER",
    pronouns: "hehim"
  },
];
const PREVIEW_CHAT_EMOTES = [
  { type: "twitch", name: "PogChamp", id: "305954156", urls: { "1": "https://static-cdn.jtvnw.net/emoticons/v2/305954156/default/dark/1.0" } },
  { type: "twitch", name: "LUL", id: "425618", urls: { "1": "https://static-cdn.jtvnw.net/emoticons/v2/425618/default/dark/1.0" } },
  { type: "twitch", name: "Kappa", id: "25", urls: { "1": "https://static-cdn.jtvnw.net/emoticons/v2/25/default/dark/1.0" } },
];

const ROLE_BADGES = {
  BROADCASTER: "https://cdn.jsdelivr.net/gh/mreza4456/streamwidget/camera (1).svg",
  MODERATOR: "https://cdn.jsdelivr.net/gh/mreza4456/streamwidget/sword (1).svg",
  VIP: "https://cdn.jsdelivr.net/gh/mreza4456/streamwidget/diamond (1).svg",
  SUBSCRIBER: "https://cdn.jsdelivr.net/gh/mreza4456/streamwidget/play (1).svg",
  VIEWER: "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/bfb16dbc-7d98-40a2-9cbc-ca32e410fb00/public",
};

const DEFAULT_FIELD_DATA = {
  nameColor: "#C20907",
  messageColor: "#000",
  maxMessages: 6,
  showBadges: false,
  showPronouns: true, // ← TAMBAHKAN INI
  pronounColor: "#999999", // ← TAMBAHKAN INI
  fontSize: 18,
  enableTypewriter: true,
  typewriterSpeedMs: 35,
};

let fieldData = { ...DEFAULT_FIELD_DATA };
let messages = [];
let testIndex = 0;
const container = document.getElementById("chat-container");

/* --------------------------
   Parse Emotes (Twitch)
-------------------------- */
function parseEmotes(text, emotes) {
  if (!emotes) return text;
  return text
    .split(" ")
    .map((word) => {
      const match = emotes.find((e) => e.name === word);
      return match
        ? `<img src="${match.urls["1"]}" alt="${match.name}" class="inline w-6 h-6 mx-0.5 align-text-bottom" />`
        : word;
    })
    .join(" ");
}

/* --------------------------
   Typewriter per message
-------------------------- */
function typewriterEffect(el) {
  const text = el.textContent;
  el.textContent = "";
  [...text].forEach((ch, idx) => {
    const span = document.createElement("span");
    span.textContent = ch;
    span.style.opacity = "0";
    span.style.transition = "opacity 0.05s linear";
    el.appendChild(span);
    setTimeout(() => (span.style.opacity = "1"), idx * fieldData.typewriterSpeedMs);
  });
}

/* --------------------------
   Build & render single chat message
-------------------------- */
function buildChatMessage(chat) {
  const wrapper = document.createElement("div");


  const card = document.createElement("div");
  card.className = "card-bubble relative mt-15 mb-5 mx-8 slideInFromBottomLeft ";





  const wingsR = document.createElement("img");
  wingsR.src = "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/05aa7ed6-7072-44bf-e042-2656aec33800/public";
  wingsR.alt = "wingsR";
  wingsR.className = "absolute top-[-7px] right-[15px] w-10  z-15";

  card.appendChild(wingsR);

  const mail = document.createElement("img");
  mail.src = "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/de32b7c0-35c7-429e-a8c3-c4cf7cf1cc00/public";
  mail.alt = "mail";
  mail.className = "absolute top-[-5px] left-[-8px] w-8  z-15";

  card.appendChild(mail);



  const stair = document.createElement("img");
  stair.src = "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/bc9bb2b1-15fd-49e2-f036-1e3a30bd9d00/public";
  stair.alt = "stair";
  stair.className = "absolute bottom-[-40px]  left-[-40px] w-25 z-1";

  card.appendChild(stair);

  const chain = document.createElement("img");
  chain.src = "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/626246f2-2947-44db-8e71-d1a97fea2e00/public";
  chain.alt = "chain";
  chain.className = "absolute bottom-[-18px]  left-[15px] w-15 -z-15";

  card.appendChild(chain);



  const branch2 = document.createElement("img");
  branch2.src = "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/320e7c92-fe74-46d5-07fd-42328fc29500/public";
  branch2.alt = "stairb";
  branch2.className = "absolute bottom-[-10px] right-[-15px] w-10 z-15";

  card.appendChild(branch2);



  const bubble = document.createElement("div");
  bubble.className = "chat-bubble relative   ";

  const shadowBubble2 = document.createElement("div");
  shadowBubble2.className = "shadow-bubble2 "
  card.appendChild(shadowBubble2);

  const shadowBubble = document.createElement("div");
  shadowBubble.className = "shadow-bubble "
  bubble.appendChild(shadowBubble);

  const borderWhite = document.createElement("div");
  borderWhite.className = "bubble-border ";
  shadowBubble.appendChild(borderWhite);

  const bubbleBg = document.createElement("div");

  bubbleBg.className = "bubble-bg ";



  borderWhite.appendChild(bubbleBg)

  // Border & message text
  const borderChat = document.createElement("div");
  borderChat.className = "border-chat ";

  const messageDiv = document.createElement("div");
  messageDiv.className = "chat-message px-8 py-2  ";

  messageDiv.style.fontSize = `${fieldData.fontSize}px`;
  messageDiv.innerHTML = parseEmotes(chat.message, chat.emotes || PREVIEW_CHAT_EMOTES);

  borderChat.appendChild(messageDiv);
  bubbleBg.appendChild(borderChat);

  // =========================
  // HEADER (username + badge)
  // =========================


  const header = document.createElement("div");
  header.className = "chat-header relative     flex items-center";

  const circleTop = document.createElement("img");
  circleTop.src = "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/47a969d6-f4ff-49e6-9855-5f71f7073d00/public";
  circleTop.alt = "stairb";
  circleTop.className = "absolute top-[-3px] right-[-5px] w-4 z-15";

  header.appendChild(circleTop);
  const circle = document.createElement("img");
  circle.src = "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/47a969d6-f4ff-49e6-9855-5f71f7073d00/public";
  circle.alt = "stairb";
  circle.className = "absolute top-[-3px] scale-x-[-1] left-[-5px] w-4 z-15";

  header.appendChild(circle);




  const headerOuter = document.createElement("div");
  headerOuter.className = "header-outer    z-12";
  header.appendChild(headerOuter);

  const headerWrap = document.createElement("div");
  headerWrap.className = "header-wrap flex items-center    z-12";


  const badgeContainer = document.createElement("div");
  badgeContainer.className = "badge-container px-5    flex items-center   gap-2";





  const maxChars = 15; // batas karakter

  const nameSpan = document.createElement("span");

  nameSpan.style.fontSize = `${fieldData.fontSize - 2}px`;

  // potong username jika melebihi maxChars
  const trimmedName = chat.username.length > maxChars
    ? chat.username.substring(0, maxChars) + "..."
    : chat.username;


  nameSpan.textContent = trimmedName;
  nameSpan.className = " ";

  badgeContainer.appendChild(nameSpan);
  headerOuter.appendChild(headerWrap);

  if (fieldData.showBadges) {
    if (ROLE_BADGES[chat.role]) {
      const badge = document.createElement("img");
      badge.src = ROLE_BADGES[chat.role];
      badge.alt = chat.role;
      badge.className = "w-4  ";
      badgeContainer.appendChild(badge);
    } else if (chat.badges && chat.badges.length > 0) {
      chat.badges.forEach(badge => {
        const badgeImg = document.createElement("img");
        badgeImg.src = badge.url;
        badgeImg.alt = badge.type || "badge";
        badgeImg.className = "w-4 ";
        badgeContainer.appendChild(badgeImg);
      });
    }
  }
  headerWrap.appendChild(badgeContainer)


  card.appendChild(header)


  card.appendChild(bubble);

  wrapper.appendChild(card);

  container.appendChild(wrapper);
  // =========================
  // TYPEWRITER EFFECT
  // =========================
  if (fieldData.enableTypewriter) {
    typewriterEffect(messageDiv);
  }

}

/* --------------------------
   Add message to list
-------------------------- */
function addMessage(chat) {
  messages.push(chat);
  if (messages.length > fieldData.maxMessages) {
    messages.shift();
    if (container.firstChild) container.removeChild(container.firstChild);
  }
  buildChatMessage(chat);
}

/* --------------------------
   StreamElements Events
-------------------------- */
window.addEventListener("onWidgetLoad", (obj) => {
  fieldData = { ...DEFAULT_FIELD_DATA, ...(obj.detail.fieldData || {}) };

  // Convert string → boolean
  fieldData.showBadges = fieldData.showBadges === "true" || fieldData.showBadges === true;
  fieldData.enableTypewriter = fieldData.enableTypewriter === "true" || fieldData.enableTypewriter === true;

  // Preview mode: tampilkan satu pesan dummy pertama
  const msg = PREVIEW_CHAT_MESSAGES[0];
  addMessage({
    id: "preview",
    username: msg.name,
    message: msg.message,
    role: msg.role,
    color: fieldData.nameColor,
  });
});

window.addEventListener("onEventReceived", (obj) => {
  const { listener, event } = obj.detail || {};
  if (!event) return;

  // Chat normal
  if (listener === "message" && event.data?.text) {
    const chat = {
      id: event.data.userId || Math.random().toString(),
      username: event.data.displayName || "viewer",
      message: event.data.text,
      role:
        (event.data.tags?.badges &&
          Object.keys(event.data.tags.badges)[0]?.toUpperCase()) ||
        "VIEWER",
      color: event.data.displayColor || fieldData.nameColor,
      emotes: event.data.emotes || PREVIEW_CHAT_EMOTES,
    };
    addMessage(chat);
  }

  // Test Message: ambil dari dummy
  if (event.field === "testMessage") {
    const next = PREVIEW_CHAT_MESSAGES[testIndex % PREVIEW_CHAT_MESSAGES.length];
    testIndex++;
    addMessage({
      id: Math.random().toString(36).slice(2),
      username: next.name,
      message: next.message,
      role: next.role,
      color: fieldData.nameColor,
      emotes: PREVIEW_CHAT_EMOTES,
    });
  }
});

window.addEventListener("DOMContentLoaded", () => {
  PREVIEW_CHAT_MESSAGES.forEach((msg) => {
    addMessage({
      id: Math.random().toString(36).slice(2),
      username: msg.name,
      message: msg.message,
      role: msg.role,

      color: fieldData.nameColor,
      emotes: PREVIEW_CHAT_EMOTES,
    });
  });
});

