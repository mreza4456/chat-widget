
// =============================================
// CONSTANTS & PREVIEW DATA
// =============================================
const PREVIEW_CHAT_MESSAGES = [
  {
    name: "steviebiscuits",
    message: "I always find the best stream Gift PogChamp",
    role: "SUBSCRIBER",
    pronouns: "sheher",
    platform: "twitch"
  },
  {
    name: "gamer_girl",
    message: "I love playing games with you all! 💜 LUL",
    role: "VIP",
    pronouns: "theythem",
    platform: "twitch"
  },
  {
    name: "johndoe123",
    message: "Hey everyone LUL, what's up? Kappa",
    role: "MODERATOR",
    pronouns: "hehim",
    platform: "twitch"
  },
  {
    name: "mrezarizky",
    message: "gif2 gif2 gif2",
    role: "VIEWER",
    pronouns: null,
    platform: "twitch"
  }
];

const PREVIEW_CHAT_EMOTES = [
  { type: "twitch", name: "PogChamp", urls: { "1": "https://static-cdn.jtvnw.net/emoticons/v2/305954156/default/dark/1.0" } },
  { type: "twitch", name: "LUL", urls: { "1": "https://static-cdn.jtvnw.net/emoticons/v2/425618/default/dark/1.0" } },
  { type: "twitch", name: "Kappa", urls: { "1": "https://static-cdn.jtvnw.net/emoticons/v2/25/default/dark/1.0" } },
  { type: "twitch", name: "gif2", urls: { "1": "https://cdn.7tv.app/emote/01F6MQ33FG000FFJ97ZB8MWV52/4x.gif" } },
  { type: "twitch", name: "Gift", urls: { "1": "https://cdn.7tv.app/emote/01FFWH9WV80000JT8GHDKHJNZC/4x.gif" } },
  { type: "youtube", name: ":clap:", url: "https://yt3.ggpht.com/4QQjNqWa6_-w7pMPJL5LhqEJJvUXqpfLlqUbYwF_EGX7HLZdlMxMOWPPCKqBbjfPZcNaAaX3=w24-h24-c-k-nd" },
  { type: "youtube", name: ":fire:", url: "https://yt3.ggpht.com/OKSx8TdxfqX8K_eWUW_9wGlEJGxqOmQXP1RqNhLjWJJ_7Q0qpCNWx6TrZm8vgCWXx0wWb3vw=w24-h24-c-k-nd" }
];

const ROLE_BADGES = {
  // Twitch badges
  BROADCASTER: "https://cdn.jsdelivr.net/gh/mreza4456/streamwidget/romany/broadcasterbadge.svg",
  MODERATOR: "https://cdn.jsdelivr.net/gh/mreza4456/streamwidget/romany/moderatorbadge.svg",
  VIP: "https://cdn.jsdelivr.net/gh/mreza4456/streamwidget/romany/vipbadge.svg",
  SUBSCRIBER: "https://cdn.jsdelivr.net/gh/mreza4456/streamwidget/romany/subscriberbadge.svg",
  VIEWER: null,
  
  // YouTube badges
  OWNER: "https://cdn.jsdelivr.net/gh/mreza4456/streamwidget/romany/broadcasterbadge.svg",
  MEMBER: "https://cdn.jsdelivr.net/gh/mreza4456/streamwidget/romany/vipbadge.svg",
  VERIFIED: "https://cdn.jsdelivr.net/gh/mreza4456/streamwidget/romany/subscriberbadge.svg"
};

const DEFAULT_FIELD_DATA = {
  nameColor: "#fefefe",
  messageColor: "#B07335",
  maxMessages: 5,
  showBadges: true,
  fontSize: 17,
  enableTypewriter: true,
  typewriterSpeedMs: 35,
  autoRemoveAfterSeconds: 10,
  messageAlign: "right"
};

// Runtime vars
let fieldData = { ...DEFAULT_FIELD_DATA };
let container = null;
let testIndex = 0;
let STV_EMOTES = [];
let TWITCH_GLOBAL = [];
let YOUTUBE_EMOTES = [];
let currentPlatform = 'unknown';

// =============================================
// UTILITY FUNCTIONS
// =============================================
function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function parseEmotes(text, emotes = [], platform = 'twitch') {
  if (!text || !emotes?.length) return text;

  if (platform === 'youtube') {
    // YouTube format: :emoji:
    let result = text;
    emotes.forEach(emote => {
      if (emote.url && emote.name) {
        const pattern = new RegExp(escapeRegExp(emote.name), 'g');
        result = result.replace(pattern, `<img alt="${emote.name}" src="${emote.url}" class="emote-inline" />`);
      }
    });
    return result;
  }

  // Twitch format: space-separated
  const words = text.split(" ");
  const result = [];
  let emoteCount = 0;
  let textCount = 0;

  words.forEach(word => {
    const clean = word.trim();
    if (clean === "") return;

    const match = emotes.find(e => e.name === clean);

    if (match) {
      const src = match.urls?.[1] || match.urls?.["1"] || match.urls?.[2] || match.url || match.urls?.["2"];
      if (src) {
        emoteCount++;
        result.push(`<img alt="${clean}" src="${src}" class="emote-inline" />`);
      } else {
        textCount++;
        result.push(clean);
      }
    } else {
      textCount++;
      result.push(clean);
    }
  });

  let final = result.join(" ");
  if (emoteCount > 0 && textCount === 0) {
    final = final.replaceAll('emote-inline', 'emote-big');
  }

  return final;
}

function typewriterEffect(el) {
  const nodes = Array.from(el.childNodes);
  const newElements = [];
  let charIndex = 0;

  nodes.forEach(node => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent;
      [...text].forEach(char => {
        const span = document.createElement("span");
        span.textContent = char;
        span.style.opacity = "0";
        span.style.transition = "opacity 0.05s linear";
        span.dataset.delay = charIndex++;
        newElements.push(span);
      });
    } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName === "IMG") {
      const clone = node.cloneNode(true);
      clone.style.opacity = "0";
      clone.style.transition = "opacity 0.05s linear";
      clone.dataset.delay = charIndex++;
      newElements.push(clone);
    }
  });

  el.innerHTML = "";
  newElements.forEach(elem => el.appendChild(elem));

  newElements.forEach(elem => {
    const delay = parseInt(elem.dataset.delay);
    setTimeout(() => (elem.style.opacity = "1"), delay * fieldData.typewriterSpeedMs);
  });
}

// =============================================
// BUILD CHAT MESSAGE UI
// =============================================
function buildChatMessage(chat) {
  const wrapper = document.createElement("div");
  const isRight = fieldData.messageAlign === "right";
  const alignClass = isRight ? "justify-end" : "justify-start";
  const animationClass = isRight ? "slideInFromBottomRight" : "slideInFromBottomLeft";

  wrapper.className = `chat-wrapper ${animationClass} flex ${alignClass} mb-5`;

  const card = document.createElement("div");
  card.className = "card-bubble relative mt-8 mb-3 mx-15";

  // Decorative images
  const decorations = [
    { src: "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/2b6a0fb2-5fb2-4589-0eda-9d6126b50000/public", alt: "tail", className: "absolute bottom-[-8px] right-[12px] w-35 z-10" },
    { src: "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/374de650-7699-4006-2203-fc77f03f9900/public", alt: "bubble2", className: "absolute top-[5px] left-[17px] w-7 z-5" },
    { src: "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/06167cda-5c9e-41da-2e36-d3781bda3700/public", alt: "payung", className: "absolute top-[-10px] right-[-12px] w-16 z-15" },
    { src: "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/f2afda35-7c60-43e0-4ed4-734b99201800/public", alt: "crabs", className: "absolute bottom-[-18px] left-[-10px] w-18 z-15" },
    { src: "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/b76ec26f-20be-4c02-80c8-b3bfeadc3f00/public", alt: "pelampung", className: "absolute top-[-7px] left-[-7px] w-4 z-15" },
    { src: "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/b76ec26f-20be-4c02-80c8-b3bfeadc3f00/public", alt: "bird2", className: "absolute bottom-[-7px] right-[-7px] w-4 z-15 scale-[-1]" },
    { src: "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/2b6a0fb2-5fb2-4589-0eda-9d6126b50000/public", alt: "line", className: "absolute top-[-8px] left-[40%] w-35 -z-20" }
  ];

  decorations.forEach(deco => {
    const img = document.createElement("img");
    img.src = deco.src;
    img.alt = deco.alt;
    img.className = deco.className;
    card.appendChild(img);
  });

  const bubble = document.createElement("div");
  bubble.className = "chat-bubble relative";

  const shadowBubble = document.createElement("div");
  shadowBubble.className = "shadow-bubble";
  bubble.appendChild(shadowBubble);

  const borderWhite = document.createElement("div");
  borderWhite.className = "bubble-border";
  shadowBubble.appendChild(borderWhite);

  const bubbleBg = document.createElement("div");
  bubbleBg.className = "bubble-bg";
  borderWhite.appendChild(bubbleBg);

  const borderChat = document.createElement("div");
  borderChat.className = "border-chat";

  const messageDiv = document.createElement("div");
  messageDiv.className = "chat-message px-7 py-5";
  messageDiv.style.color = chat.messageColor || fieldData.messageColor;
  messageDiv.style.fontSize = `${fieldData.fontSize}px`;
  messageDiv.innerHTML = parseEmotes(chat.message, chat.emotes || [], chat.platform || 'twitch');

  borderChat.appendChild(messageDiv);
  bubbleBg.appendChild(borderChat);

  // Header
  const header = document.createElement("div");
  header.className = "chat-header relative flex items-center";

  const headerDecos = [
    { src: "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/0215ca73-efd6-40e9-ccda-38b207f58200/public", alt: "sand", className: "absolute top-[-5px] right-[-10px] w-7 z-15 scale-x-[-1]" },
    { src: "https://imagedelivery.net/8T0nNNTEZGErCcqH8ClsqQ/0215ca73-efd6-40e9-ccda-38b207f58200/public", alt: "flower", className: "absolute top-[-5px] left-[-10px] w-7 z-15" }
  ];

  headerDecos.forEach(deco => {
    const img = document.createElement("img");
    img.src = deco.src;
    img.alt = deco.alt;
    img.className = deco.className;
    header.appendChild(img);
  });

  const headerOuter = document.createElement("div");
  headerOuter.className = "header-outer z-12";
  header.appendChild(headerOuter);

  const headerWrap = document.createElement("div");
  headerWrap.className = "header-wrap flex items-center z-12";
  headerOuter.appendChild(headerWrap);

  const badgeContainer = document.createElement("div");
  badgeContainer.className = "badge-container px-3 flex items-center gap-2";

  if (fieldData.showBadges) {
    if (chat.badges && chat.badges.length > 0) {
      chat.badges.forEach(badge => {
        const badgeImg = document.createElement("img");
        badgeImg.src = badge.url;
        badgeImg.alt = badge.type || "badge";
        badgeImg.className = "w-4";
        badgeContainer.appendChild(badgeImg);
      });
    } else if (ROLE_BADGES[chat.role]) {
      const badge = document.createElement("img");
      badge.src = ROLE_BADGES[chat.role];
      badge.alt = chat.role;
      badge.className = "w-4";
      badgeContainer.appendChild(badge);
    }
  }

  const maxChars = 25;
  const nameSpan = document.createElement("span");
  nameSpan.style.color = chat.nameColor || fieldData.nameColor;
  nameSpan.style.fontSize = `${fieldData.fontSize}px`;
  const trimmedName = chat.username.length > maxChars
    ? chat.username.substring(0, maxChars) + "..."
    : chat.username;
  nameSpan.textContent = trimmedName;
  nameSpan.className = "gradient-text";

  badgeContainer.appendChild(nameSpan);
  headerWrap.appendChild(badgeContainer);
  card.appendChild(header);
  card.appendChild(bubble);
  wrapper.appendChild(card);
  container.appendChild(wrapper);
  container.scrollTop = container.scrollHeight;

  if (fieldData.enableTypewriter) typewriterEffect(messageDiv);

  if (fieldData.autoRemoveAfterSeconds > 0) {
    wrapper.removeTimeout = setTimeout(() => removeMessage(wrapper), fieldData.autoRemoveAfterSeconds * 1000);
  }
}

function removeMessage(wrapper) {
  wrapper.classList.add("fade-out");
  setTimeout(() => wrapper.remove(), 400);
}

function addMessage(chat) {
  if (!container) return;

  const existing = container.querySelectorAll(".chat-wrapper");
  if (existing.length >= fieldData.maxMessages) {
    const oldest = existing[0];
    if (oldest.removeTimeout) clearTimeout(oldest.removeTimeout);
    removeMessage(oldest);
  }

  buildChatMessage(chat);
}

// =============================================
// SIGNATURE CHECK
// =============================================
const ORIGINAL_SIGNATURE = "Made by @UsbiafCreativeStudios";

function checkSignature(fieldData) {
  const sig = (fieldData?.signature || "").trim();
  const main = document.getElementById("main-content");
  const watermark = document.getElementById("watermark");
  const notauth = document.getElementById("notauth");

  if (!main || !watermark || !notauth) return;

  if (sig !== ORIGINAL_SIGNATURE) {
    main.style.display = "none";
    notauth.style.display = "block";
  } else {
    watermark.textContent = sig;
    main.style.display = "block";
    notauth.style.display = "none";
  }
}

// =============================================
// EVENT HANDLERS
// =============================================
window.addEventListener("onWidgetLoad", async obj => {
  container = document.getElementById("chat-container");
  if (!container) return;

  fieldData = { ...DEFAULT_FIELD_DATA, ...(obj.detail.fieldData || {}) };
  fieldData.showBadges = String(fieldData.showBadges) === "true";
  fieldData.enableTypewriter = String(fieldData.enableTypewriter) === "true";
  fieldData.messageAlign = (obj.detail.fieldData.messageAlign || "right").toLowerCase();

  checkSignature(obj.detail.fieldData || {});

  const channelId = obj.detail.channel?.id;
  const provider = obj.detail.channel?.provider || 'twitch';
  currentPlatform = provider;

  console.log(`🎬 Platform detected: ${currentPlatform}`);

  if (currentPlatform === 'twitch') {
    await loadTwitchGlobal();
    if (channelId) await load7TV(channelId);
  } else if (currentPlatform === 'youtube') {
    await loadYouTubeEmotes(channelId);
  }

  const first = PREVIEW_CHAT_MESSAGES[0];
  addMessage({
    id: "preview",
    username: first.name,
    message: first.message,
    role: first.role,
    platform: first.platform,
    emotes: [...PREVIEW_CHAT_EMOTES, ...TWITCH_GLOBAL, ...STV_EMOTES, ...YOUTUBE_EMOTES]
  });
});

window.addEventListener("onWidgetUpdate", obj => checkSignature(obj.detail.fieldData || {}));

window.addEventListener("onEventReceived", async obj => {
  const { listener, event } = obj.detail || {};
  if (!event || !container) return;

  if (listener === "message" && event.data?.text) {
    const platform = detectPlatform(event);
    let allEmotes = [];
    let userBadges = [];
    let role = "VIEWER";
    let messageColor = fieldData.messageColor;

    if (platform === 'youtube') {
      // YouTube handling
      const ytEmotes = parseYouTubeEmotes(event);
      allEmotes = [...ytEmotes, ...YOUTUBE_EMOTES];
      userBadges = parseYouTubeBadges(event);
      role = getYouTubeRole(event);
      messageColor = getMessageColor(event, fieldData);
    } else {
      // Twitch handling
      userBadges = event.data.badges || [];
      if (Array.isArray(event.data.emotes)) {
        allEmotes = [...event.data.emotes];
      }
      allEmotes = [...allEmotes, ...STV_EMOTES, ...TWITCH_GLOBAL];
      role = Object.keys(event.data.tags?.badges || {})[0]?.toUpperCase() || "VIEWER";
    }

    addMessage({
      id: event.data.userId || event.data.author?.channelId,
      username: event.data.displayName || event.data.author?.name,
      message: event.data.text,
      role: role,
      nameColor: event.data.displayColor || fieldData.nameColor,
      messageColor: messageColor,
      platform: platform,
      emotes: allEmotes,
      badges: userBadges
    });
  }

  if (event.field === "testMessage") {
    const next = PREVIEW_CHAT_MESSAGES[testIndex++ % PREVIEW_CHAT_MESSAGES.length];
    addMessage({
      id: Math.random().toString(36).slice(2),
      username: next.name,
      message: next.message,
      role: next.role,
      platform: next.platform || 'twitch',
      emotes: [...PREVIEW_CHAT_EMOTES, ...STV_EMOTES, ...TWITCH_GLOBAL, ...YOUTUBE_EMOTES]
    });
  }
});

// =============================================
// LOAD EMOTES FUNCTIONS (Include from previous artifact)
// =============================================
async function loadTwitchGlobal() {
  try {
    const response = await fetch('https://api.twitch.tv/helix/chat/emotes/global', {
      headers: {
        'Client-ID': 'kimne78kx3ncx6brgo4mv6wki5h1ko',
        'Authorization': 'Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx'
      }
    });
    
    if (!response.ok) return;
    const data = await response.json();
    
    TWITCH_GLOBAL = data.data.map(emote => ({
      type: 'twitch',
      name: emote.name,
      urls: { '1': emote.images.url_1x, '2': emote.images.url_2x, '4': emote.images.url_4x }
    }));
    
    console.log(`✅ Loaded ${TWITCH_GLOBAL.length} Twitch global emotes`);
  } catch (error) {
    console.error('Error loading Twitch emotes:', error);
  }
}

async function load7TV(channelId) {
  try {
    const stvResponse = await fetch(`https://7tv.io/v3/users/twitch/${channelId}`);
    if (!stvResponse.ok) return;
    
    const stvData = await stvResponse.json();
    const emoteSet = stvData.emote_set?.emotes || [];
    
    STV_EMOTES = emoteSet.map(emote => ({
      type: '7tv',
      name: emote.name,
      urls: {
        '1': `https://cdn.7tv.app/emote/${emote.id}/1x.webp`,
        '2': `https://cdn.7tv.app/emote/${emote.id}/2x.webp`,
        '4': `https://cdn.7tv.app/emote/${emote.id}/4x.webp`
      }
    }));
    
    console.log(`✅ Loaded ${STV_EMOTES.length} 7TV emotes`);
  } catch (error) {
    console.error('Error loading 7TV:', error);
  }
}

async function loadYouTubeEmotes(channelId) {
  YOUTUBE_EMOTES = [
    { type: "youtube", name: ":clap:", url: "https://yt3.ggpht.com/4QQjNqWa6_-w7pMPJL5LhqEJJvUXqpfLlqUbYwF_EGX7HLZdlMxMOWPPCKqBbjfPZcNaAaX3=w24-h24-c-k-nd" },
    { type: "youtube", name: ":fire:", url: "https://yt3.ggpht.com/OKSx8TdxfqX8K_eWUW_9wGlEJGxqOmQXP1RqNhLjWJJ_7Q0qpCNWx6TrZm8vgCWXx0wWb3vw=w24-h24-c-k-nd" },
    { type: "youtube", name: ":heart:", url: "https://yt3.ggpht.com/qFYdW-0dK5M0c0qwEXW9xRl8LFZOYqhqRKxJ9wZ0WkR9xbqMvxlOxPzPJqMqFqxqZqYq=w24-h24-c-k-nd" }
  ];
  console.log(`✅ Loaded ${YOUTUBE_EMOTES.length} YouTube emotes`);
}

function parseYouTubeEmotes(event) {
  const emotes = [];
  if (event.data?.emojis) {
    event.data.emojis.forEach(emoji => {
      emotes.push({
        type: 'youtube',
        name: emoji.emojiText || emoji.shortcuts?.[0] || '',
        url: emoji.image?.thumbnails?.[0]?.url || ''
      });
    });
  }
  return emotes;
}

function parseYouTubeBadges(event) {
  const badges = [];
  if (event.data?.author?.isChatOwner) badges.push({ type: 'owner', url: ROLE_BADGES.OWNER });
  if (event.data?.author?.isChatModerator) badges.push({ type: 'moderator', url: ROLE_BADGES.MODERATOR });
  if (event.data?.author?.isChatSponsor) {
    const badgeUrl = event.data?.author?.badge?.thumbnail?.url;
    if (badgeUrl) badges.push({ type: 'member', url: badgeUrl });
  }
  if (event.data?.author?.isVerified) badges.push({ type: 'verified', url: ROLE_BADGES.VERIFIED });
  return badges;
}

function detectPlatform(event) {
  if (event.service === 'youtube' || event.data?.author?.channelId) return 'youtube';
  if (event.service === 'twitch' || event.data?.userId) return 'twitch';
  return currentPlatform || 'twitch';
}

function getYouTubeRole(event) {
  if (event.data?.author?.isChatOwner) return 'OWNER';
  if (event.data?.author?.isChatModerator) return 'MODERATOR';
  if (event.data?.author?.isChatSponsor) return 'MEMBER';
  if (event.data?.author?.isVerified) return 'VERIFIED';
  return 'VIEWER';
}

function getMessageColor(event, fieldData) {
  if (event.data?.superChat) {
    const amount = event.data.superChat.amount;
    if (amount >= 100) return '#FF0000';
    if (amount >= 50) return '#FF7F00';
    if (amount >= 20) return '#FFD700';
    if (amount >= 10) return '#00FF00';
    if (amount >= 5) return '#00BFFF';
    return '#1E90FF';
  }
  if (event.data?.author?.isChatSponsor) return '#0F9D58';
  return event.data?.displayColor || fieldData.messageColor;
}