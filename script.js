/* ═══════════════════════════════════════════════════════════════
   MIDNIGHT BILLIARDS 2.0 — script.js
   Premium Progression Architecture & Ray-Traced Physics Projection
═══════════════════════════════════════════════════════════════ */

// ── Physics and Constraint Multipliers ────────────────────────
const BALL_RADIUS = 11;
const FRICTION = 0.986;
const SPIN_FRICTION = 0.94;
const MIN_SPEED = 0.08;
const POCKET_RADIUS = 17;
const CUSHION_BOUNCE = 0.72;
const BALL_BOUNCE = 0.88;
const MAX_POWER = 22;

// Ball Colors Database Mapping
const BALL_COLORS = {
  1:  { color: '#f5c518', stripe: false, name: 'Yellow' },
  2:  { color: '#1a55c0', stripe: false, name: 'Blue' },
  3:  { color: '#cc2200', stripe: false, name: 'Red' },
  4:  { color: '#6a1fc2', stripe: false, name: 'Purple' },
  5:  { color: '#e87a10', stripe: false, name: 'Orange' },
  6:  { color: '#1a8c2a', stripe: false, name: 'Green' },
  7:  { color: '#7a1515', stripe: false, name: 'Maroon' },
  8:  { color: '#111111', stripe: false, name: 'Black' },
  9:  { color: '#f5c518', stripe: true,  name: 'Yellow Stripe' },
  10: { color: '#1a55c0', stripe: true,  name: 'Blue Stripe' },
  11: { color: '#cc2200', stripe: true,  name: 'Red Stripe' },
  12: { color: '#6a1fc2', stripe: true,  name: 'Purple Stripe' },
  13: { color: '#e87a10', stripe: true,  name: 'Orange Stripe' },
  14: { color: '#1a8c2a', stripe: true,  name: 'Green Stripe' },
  15: { color: '#7a1515', stripe: true,  name: 'Maroon Stripe' },
  16: { color: '#ff2020', stripe: false, name: 'Red (Snooker)' },
  17: { color: '#f0f0e8', stripe: false, name: 'White (Snooker)' },
  18: { color: '#1a8c2a', stripe: false, name: 'Green (Snooker)' },
  19: { color: '#8B4513', stripe: false, name: 'Brown (Snooker)' },
  20: { color: '#1a55c0', stripe: false, name: 'Blue (Snooker)' },
  21: { color: '#ff69b4', stripe: false, name: 'Pink (Snooker)' },
  22: { color: '#111111', stripe: false, name: 'Black (Snooker)' },
};

// ── Programmatic Reward Asset Catalog Framework ───────────────
const RARITIES = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'];
const CUE_THEMES = ['Midnight Gold', 'Neon Spectrum', 'Cosmic Fracture', 'Obsidian Luxury', 'Solar Prominence', 'Abyssal Deep'];
const AVATAR_THEMES = ['Billiards Baron', 'Vortex Shadow', 'Cyberpunk Cue', 'Championship Glimmer', 'Dragon Eye', 'Nebula Crest'];
const TITLE_POOL = ['Rookie', 'Table Shark', 'Bank Shot Elite', 'Lounge Master', 'Midnight Legend', 'Absolute Deity'];

let SHOP_CATALOG = [];
let CHALLENGES_DATABASE = [];
let ACHIEVEMENTS_DATABASE = [];

function generateProgressionCatalogs() {
  SHOP_CATALOG = [];
  // Generate 200 Cues across rarities
  for (let i = 1; i <= 200; i++) {
    let rarity = RARITIES[Math.floor((i - 1) / 34) % RARITIES.length];
    let theme = CUE_THEMES[i % CUE_THEMES.length];
    SHOP_CATALOG.push({
      id: `cue_${i}`,
      type: 'cue',
      name: `${theme} Stick #${i}`,
      rarity: rarity,
      price: i * 150 + 200,
      unlocked: i === 1,
      assetData: { color: `hsl(${(i * 45) % 360}, 75%, 50%)` }
    });
  }
  // Generate 200 Avatars
  for (let i = 1; i <= 200; i++) {
    let rarity = RARITIES[Math.floor((i - 1) / 34) % RARITIES.length];
    let theme = AVATAR_THEMES[i % AVATAR_THEMES.length];
    SHOP_CATALOG.push({
      id: `avatar_${i}`,
      type: 'avatar',
      name: `${theme} Profile #${i}`,
      rarity: rarity,
      price: i * 120 + 100,
      unlocked: i === 1,
      assetData: { emoji: ['🎱','🏆','🦊','🕶️','💎','🔥','👑','⚡'][i % 8] }
    });
  }
  // Generate 100 Titles
  for (let i = 1; i <= 100; i++) {
    let titleBase = TITLE_POOL[Math.floor(i / 18) % TITLE_POOL.length];
    SHOP_CATALOG.push({
      id: `title_${i}`,
      type: 'title',
      name: `${titleBase} Tier ${Math.ceil(i/5)}`,
      rarity: RARITIES[Math.floor(i / 18) % RARITIES.length],
      price: i * 80 + 50,
      unlocked: i === 1
    });
  }

  // Generate 200 Programmatic Achievements
  for(let i=1; i<=200; i++) {
    ACHIEVEMENTS_DATABASE.push({
      id: `ach_${i}`,
      name: `Accolade Mark ${i}`,
      desc: `Perform high precision maneuvers or secure match clearances sequence #${i}`,
      targetMetric: i % 4 === 0 ? 'wins' : (i % 4 === 1 ? 'ballsPocketed' : (i % 4 === 2 ? 'bankShots' : 'gamesPlayed')),
      targetValue: Math.ceil(i * 1.5),
      coinReward: i * 50 + 100,
      xpReward: i * 30 + 50
    });
  }

  // Generate 200 Programmatic Challenges (Daily/Weekly Split)
  for(let i=1; i<=200; i++) {
    CHALLENGES_DATABASE.push({
      id: `chal_${i}`,
      type: i <= 100 ? 'daily' : (i <= 175 ? 'weekly' : 'monthly'),
      name: `${i <= 100 ? 'Daily Contract' : (i <= 175 ? 'Weekly Campaign' : 'Monthly Trial')} #${i}`,
      desc: `Accumulate score targets inside the game mode framework matrix ${i}`,
      targetMetric: i % 3 === 0 ? 'ballsPocketed' : (i % 3 === 1 ? 'bankShots' : 'coinsEarned'),
      targetValue: i * 2 + 5,
      coinReward: i * 40 + 60,
      xpReward: i * 25 + 40
    });
  }
}

// ── Central Dynamic Storage State Object ──────────────────────
let state = {
  // Account Information Engine
  userAccount: {
    authenticated: false,
    email: '',
    username: 'Guest Shark',
    avatar: 'avatar_1',
    cue: 'cue_1',
    title: 'title_1',
    level: 1,
    xp: 0,
    coins: 1000,
    stats: {
      wins: 0, losses: 0, gamesPlayed: 0, winRate: 0,
      ballsPocketed: 0, bankShots: 0, winStreak: 0, maxWinStreak: 0,
      achievementsCount: 0, challengesCount: 0, coinsEarned: 0
    },
    unlockedItems: ['cue_1', 'avatar_1', 'title_1'],
    unlockedAchievements: [],
    completedChallenges: [],
    dailyStreakDay: 0,
    lastLoginTimestamp: 0
  },
  
  // Game Loop Match Context
  mode: 'eightball',
  gameMode: 'ai',
  aiDifficulty: 'medium',
  currentPlayer: 0,
  balls: [],
  cueBall: null,
  pockets: [],
  shooting: false,
  ballsMoving: false,
  aimAngle: 0,
  power: 0,
  isCharging: false,
  mousePos: { x: 0, y: 0 },
  isDragging: false,
  dragStart: { x: 0, y: 0 },
  tableW: 0, tableH: 0, tableX: 0, tableY: 0,
  scores: [0, 0],
  playerGroups: [null, null],
  breakTaken: false,
  firstHitBall: null,
  ballsPocketedThisTurn: [],
  soundOn: true,
  gameOver: false,
  ballInHand: false,
  placingBall: false,
  spinX: 0, spinY: 0,
  turnTimer: 30,
  timerInterval: null
};

let canvas = null;
let ctx = null;
let W, H;
const CUSHION = 34;

// ── Save/Load System Mappings ─────────────────────────────────
function saveProgress() {
  localStorage.setItem('midnight_billiards_v2_save', JSON.stringify(state.userAccount));
}

function loadProgress() {
  let raw = localStorage.getItem('midnight_billiards_v2_save');
  if (raw) {
    try {
      let parsed = JSON.parse(raw);
      state.userAccount = { ...state.userAccount, ...parsed };
    } catch(e) { console.error("Error parsing profile payload data", e); }
  }
}

// ── Progression Calculations ──────────────────────────────────
function getXpRequirement(lvl) {
  return Math.floor(100 * Math.pow(lvl, 1.5));
}

function rewardPlayer(coins, xp) {
  state.userAccount.coins += coins;
  state.userAccount.xp += xp;
  state.userAccount.stats.coinsEarned += coins;
  
  let levelUpOccurred = false;
  while (state.userAccount.xp >= getXpRequirement(state.userAccount.level)) {
    state.userAccount.xp -= getXpRequirement(state.userAccount.level);
    state.userAccount.level++;
    levelUpOccurred = true;
  }
  
  saveProgress();
  updateUiHub();
  return levelUpOccurred;
}

// ── Audio Engine Component Contexts ───────────────────────────
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) audioCtx = new AudioCtx();
  return audioCtx;
}
function playSound(type) {
  if (!state.soundOn) return;
  try {
    const ac = getAudioCtx();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);
    if (type === 'hit') {
      osc.frequency.setValueAtTime(220, ac.currentTime);
      osc.frequency.exponentialRampToValueAtTime(60, ac.currentTime + 0.12);
      gain.gain.setValueAtTime(0.3, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.15);
    } else if (type === 'pocket') {
      osc.frequency.setValueAtTime(440, ac.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ac.currentTime + 0.25);
      gain.gain.setValueAtTime(0.4, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.3);
    } else if (type === 'cushion') {
      osc.frequency.setValueAtTime(110, ac.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, ac.currentTime + 0.1);
      gain.gain.setValueAtTime(0.2, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.12);
    }
    osc.start();
    osc.stop(ac.currentTime + 0.4);
  } catch(e){}
}

// ── Interface Synchronization and UI Modals Logic ─────────────
function updateUiHub() {
  let account = state.userAccount;
  document.getElementById('lobbyUsername').textContent = account.username;
  document.getElementById('lobbyLevel').textContent = account.level;
  document.getElementById('lobbyCoins').textContent = account.coins.toLocaleString();
  
  let currentReq = getXpRequirement(account.level);
  let pct = (account.xp / currentReq) * 100;
  document.getElementById('lobbyXpBar').style.width = `${pct}%`;
  
  let equippedTitle = SHOP_CATALOG.find(i => i.id === account.title);
  document.getElementById('lobbyTitle').textContent = equippedTitle ? equippedTitle.name : 'Rookie';
  
  let equippedAv = SHOP_CATALOG.find(i => i.id === account.avatar);
  if(equippedAv && equippedAv.assetData) {
    document.getElementById('lobbyAvatar').src = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='50' fill='%23c9a84c'/><text x='50' y='65' font-family='sans-serif' font-size='42' fill='black' text-anchor='middle'>${equippedAv.assetData.emoji || '🎱'}</text></svg>`;
  }
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

function triggerToastNotification(msg) {
  let banner = document.getElementById('matchNotificationBanner');
  banner.textContent = msg;
  banner.classList.add('banner-active');
  setTimeout(() => banner.classList.remove('banner-active'), 2500);
}

// Render dynamic lists functionality
function renderShop() {
  let grid = document.getElementById('shopItemGrid');
  grid.innerHTML = '';
  let activeCat = document.querySelector('.shop-cat-btn.active').getAttribute('data-cat').slice(0, -1);
  let searchVal = document.getElementById('shopSearch').value.toLowerCase();
  
  let filtered = SHOP_CATALOG.filter(item => item.type === activeCat && item.name.toLowerCase().includes(searchVal));
  
  filtered.forEach(item => {
    let isUnlocked = state.userAccount.unlockedItems.includes(item.id);
    let isEquipped = state.userAccount.cue === item.id || state.userAccount.avatar === item.id || state.userAccount.title === item.id;
    
    let btnHtml = '';
    if (isEquipped) {
      btnHtml = `<button class="btn-shop-action equipped">Equipped</button>`;
    } else if (isUnlocked) {
      btnHtml = `<button class="btn-shop-action equip-mode" onclick="equipItem('${item.id}')">Equip</button>`;
    } else {
      btnHtml = `<button class="btn-shop-action buy-mode" onclick="buyItem('${item.id}')">🪙 ${item.price}</button>`;
    }
    
    let previewContent = '';
    if (item.type === 'cue') {
      previewContent = `<div class="cue-render-line" style="background:${item.assetData.color}"></div>`;
    } else if (item.type === 'avatar') {
      previewContent = `<div class="avatar-render-circle">${item.assetData.emoji}</div>`;
    } else {
      previewContent = `<div style="font-size:12px; font-weight:700;">📜 TITLE</div>`;
    }

    grid.innerHTML += `
      <div class="shop-card glass-panel">
        <span class="item-rarity-tag rarity-${item.rarity}">${item.rarity}</span>
        <div class="shop-item-preview">${previewContent}</div>
        <div class="item-title">${item.name}</div>
        ${btnHtml}
      </div>
    `;
  });
}

window.buyItem = function(id) {
  let item = SHOP_CATALOG.find(i => i.id === id);
  if(!item) return;
  if(state.userAccount.coins >= item.price) {
    state.userAccount.coins -= item.price;
    state.userAccount.unlockedItems.push(id);
    saveProgress();
    updateUiHub();
    renderShop();
    playSound('pocket');
  } else {
    alert("Insufficient coin balancing in system treasury core.");
  }
};

window.equipItem = function(id) {
  let item = SHOP_CATALOG.find(i => i.id === id);
  if(!item) return;
  if(item.type === 'cue') state.userAccount.cue = id;
  if(item.type === 'avatar') state.userAccount.avatar = id;
  if(item.type === 'title') state.userAccount.title = id;
  saveProgress();
  updateUiHub();
  renderShop();
  renderLocker();
};

function renderLocker() {
  let grid = document.getElementById('lockerGrid');
  grid.innerHTML = '';
  SHOP_CATALOG.filter(i => state.userAccount.unlockedItems.includes(i.id)).forEach(item => {
    let isEquipped = state.userAccount.cue === item.id || state.userAccount.avatar === item.id || state.userAccount.title === item.id;
    grid.innerHTML += `
      <div class="shop-card glass-panel" style="padding:14px;">
        <div style="font-size:11px; color:var(--text-dim);">${item.type.toUpperCase()}</div>
        <div class="item-title" style="font-size:14px;">${item.name}</div>
        <button class="btn-shop-action ${isEquipped?'equipped':''}" ${isEquipped?'':'onclick="equipItem(\''+item.id+'\')"'}>
          ${isEquipped ? 'Equipped' : 'Equip'}
        </button>
      </div>
    `;
  });
}

function renderAccoladesAndChallenges() {
  let cList = document.getElementById('challengeList');
  cList.innerHTML = '';
  CHALLENGES_DATABASE.slice(0, 5).forEach(c => {
    cList.innerHTML += `
      <div class="list-item-row">
        <div class="item-meta-top">
          <div class="item-title-text">${c.name}</div>
          <div class="payout-tags-flex"><span>🪙 ${c.coinReward}</span><span>📈 ${c.xpReward}</span></div>
        </div>
        <div class="item-desc-text">${c.desc}</div>
        <div class="progress-container-mini"><div class="progress-fill-mini" style="width:40%"></div></div>
      </div>
    `;
  });

  let aList = document.getElementById('achievementList');
  aList.innerHTML = '';
  ACHIEVEMENTS_DATABASE.slice(0, 8).forEach(a => {
    aList.innerHTML += `
      <div class="list-item-row">
        <div class="item-meta-top">
          <div class="item-title-text">${a.name}</div>
          <div class="payout-tags-flex"><span>🪙 ${a.coinReward}</span></div>
        </div>
        <div class="item-desc-text">${a.desc}</div>
      </div>
    `;
  });
  document.getElementById('achievementCountLbl').textContent = state.userAccount.stats.achievementsCount;
}

function populateDailyStreakCalendar() {
  let grid = document.getElementById('dailyStreakGrid');
  grid.innerHTML = '';
  let configurationPayouts = [50, 75, 100, 125, 150, 200, 300];
  for(let d=1; d<=7; d++) {
    let claimed = d < state.userAccount.dailyStreakDay;
    let isActive = d === state.userAccount.dailyStreakDay;
    grid.innerHTML += `
      <div class="streak-card ${claimed?'claimed':''} ${isActive?'active-day':''}" ${isActive?'onclick="claimDailyStreak()"':''}>
        <div class="streak-day">Day ${d}</div>
        <div class="streak-payout">🪙 ${configurationPayouts[d-1]}</div>
      </div>
    `;
  }
}

window.claimDailyStreak = function() {
  let configurationPayouts = [50, 75, 100, 125, 150, 200, 300];
  let payout = configurationPayouts[state.userAccount.dailyStreakDay - 1] || 50;
  state.userAccount.dailyStreakDay = (state.userAccount.dailyStreakDay % 7) + 1;
  rewardPlayer(payout, 25);
  populateDailyStreakCalendar();
  triggerToastNotification(`Claimed Day Reward: +🪙${payout}`);
};

// ── Physics Calculations & Table Geometry Hooks ─────────────────
function setupTableGeometry() {
  const container = document.querySelector('.canvas-container-outer');
  let maxW = container.clientWidth;
  let maxH = container.clientHeight;
  
  // Maintain standard billiards 2:1 aspect ratio parameters
  if (maxW / 2 > maxH) {
    H = maxH;
    W = maxH * 2;
  } else {
    W = maxW;
    H = maxW / 2;
  }
  
  canvas.width = W;
  canvas.height = H;
  
  state.tableW = W - CUSHION * 2;
  state.tableH = H - CUSHION * 2;
  state.tableX = CUSHION;
  state.tableY = CUSHION;
  
  // Initialize pockets structural positions array
  state.pockets = [
    { x: CUSHION, y: CUSHION },
    { x: W / 2, y: CUSHION - 4 },
    { x: W - CUSHION, y: CUSHION },
    { x: CUSHION, y: H - CUSHION },
    { x: W / 2, y: H - CUSHION + 4 },
    { x: W - CUSHION, y: H - CUSHION }
  ];
}

function initializeMatchPlayRack() {
  state.balls = [];
  state.gameOver = false;
  state.breakTaken = false;
  
  // Generate cue white ball
  state.cueBall = {
    id: 0, x: W * 0.25, y: H * 0.5, vx: 0, vy: 0,
    radius: BALL_RADIUS, color: '#ffffff', stripe: false, type: 'cue'
  };
  state.balls.push(state.cueBall);
  
  // Basic structural 8-ball formation rack configuration layout
  let startIdx = 1;
  let rackX = W * 0.7;
  let rackY = H * 0.5;
  let rowCount = 5;
  
  for (let r = 0; r < rowCount; r++) {
    let colX = rackX + r * BALL_RADIUS * 1.732;
    let colStartY = rackY - (r * BALL_RADIUS);
    for (let c = 0; c <= r; c++) {
      if (startIdx > 15) break;
      let targetY = colStartY + c * BALL_RADIUS * 2;
      
      let ballColorConfig = BALL_COLORS[startIdx] || { color: '#fff', stripe: false };
      state.balls.push({
        id: startIdx,
        x: colX, y: targetY, vx: 0, vy: 0,
        radius: BALL_RADIUS, color: ballColorConfig.color,
        stripe: ballColorConfig.stripe, type: startIdx === 8 ? 'black' : (startIdx < 8 ? 'solid' : 'stripe')
      });
      startIdx++;
    }
  }
}

// ── Deterministic Physics Predictor Engine (Ray-Tracing Line Overlay) ──
function drawAimGuidelines() {
  if (state.ballsMoving || !state.isDragging) return;
  
  let startX = state.cueBall.x;
  let startY = state.cueBall.y;
  let dirX = Math.cos(state.aimAngle);
  let dirY = Math.sin(state.aimAngle);
  
  // Raycast to find first object ball intersection
  let closestT = Infinity;
  let closestBall = null;
  
  for (let i = 0; i < state.balls.length; i++) {
    let b = state.balls[i];
    if (b.id === 0) continue; // Skip cue ball
    
    let ocX = b.x - startX;
    let ocY = b.y - startY;
    
    let bVal = ocX * dirX + ocY * dirY;
    let cVal = ocX * ocX + ocY * ocY - (BALL_RADIUS * 2) * (BALL_RADIUS * 2);
    
    if (bVal < 0 && cVal > 0) continue;
    let disc = bVal * bVal - cVal;
    if (disc < 0) continue;
    
    let t = bVal - Math.sqrt(disc);
    if (t > 0 && t < closestT) {
      closestT = t;
      closestBall = b;
    }
  }
  
  ctx.save();
  if (closestBall && closestT < 2000) {
    let impactX = startX + dirX * closestT;
    let impactY = startY + dirY * closestT;
    
    // Primary aiming target line
    ctx.strokeStyle = 'rgba(255, 229, 150, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(impactX, impactY);
    ctx.stroke();
    
    // Ghost Ball Indicator positioning circle overlay
    ctx.beginPath();
    ctx.arc(impactX, impactY, BALL_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.strokeStyle = varColorHex('--gold');
    ctx.setLineDash([]);
    ctx.lineWidth = 1;
    ctx.fill();
    ctx.stroke();
    
    // Object Ball Prediction splitting trajectory vectors
    let normalX = closestBall.x - impactX;
    let normalY = closestBall.y - impactY;
    let dist = Math.hypot(normalX, normalY);
    if (dist > 0) { normalX /= dist; normalY /= dist; }
    
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.6)';
    ctx.beginPath();
    ctx.moveTo(closestBall.x, closestBall.y);
    ctx.lineTo(closestBall.x + normalX * 60, closestBall.y + normalY * 60);
    ctx.stroke();
  } else {
    // No ball hit -> Rail Bounce Prediction
    let endX = startX + dirX * 1000;
    let endY = startY + dirY * 1000;
    
    // Clamp to rails boundary constraints box
    let minTX = (CUSHION + BALL_RADIUS - startX) / dirX;
    let maxTX = (W - CUSHION - BALL_RADIUS - startX) / dirX;
    let minTY = (CUSHION + BALL_RADIUS - startY) / dirY;
    let maxTY = (H - CUSHION - BALL_RADIUS - startY) / dirY;
    
    let tX = dirX > 0 ? maxTX : minTX;
    let tY = dirY > 0 ? maxTY : minTY;
    let tLimit = Math.min(tX, tY);
    
    if (tLimit > 0) {
      let rX = startX + dirX * tLimit;
      let rY = startY + dirY * tLimit;
      
      ctx.strokeStyle = 'rgba(201,168,76,0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(rX, rY);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function varColorHex(varName) {
  return getComputedStyle(document.documentElement).getPropertyValue(varName).trim() || '#c9a84c';
}

// ── Main Canvas Rendering Engine loop ──────────────────────────
function renderCanvasLoopFrame() {
  ctx.clearRect(0, 0, W, H);
  
  // Render table felt bounds background frame
  ctx.fillStyle = varColorHex('--felt');
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = varColorHex('--felt-light');
  ctx.fillRect(CUSHION, CUSHION, W - CUSHION * 2, H - CUSHION * 2);
  
  // Outer wooden cushion rails rendering frame lines geometry
  ctx.strokeStyle = varColorHex('--wood');
  ctx.lineWidth = CUSHION;
  ctx.strokeRect(CUSHION / 2, CUSHION / 2, W - CUSHION, H - CUSHION);
  
  // Render pockets nodes
  state.pockets.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, POCKET_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = '#111';
    ctx.fill();
    ctx.strokeStyle = '#222';
    ctx.stroke();
  });
  
  // Update physics vectors and check bounds parameters
  updatePhysicsTick();
  
  // Render all active balls
  state.balls.forEach(b => {
    ctx.save();
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
    ctx.fillStyle = b.color;
    ctx.fill();
    
    if (b.stripe) {
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.radius * 0.6, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    }
    
    if (b.id !== 0) {
      ctx.fillStyle = b.stripe ? '#000' : '#fff';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.id, b.x, b.y + 0.5);
    }
    ctx.restore();
  });
  
  // Draw trajectory guidelines overlay
  drawAimGuidelines();
  
  // Redesign interactive premium cue drawing stick
  if (!state.ballsMoving && state.isDragging) {
    ctx.save();
    ctx.translate(state.cueBall.x, state.cueBall.y);
    ctx.rotate(state.aimAngle + Math.PI);
    
    let equippedCueItem = SHOP_CATALOG.find(i => i.id === state.userAccount.cue);
    let cueColor = equippedCueItem ? equippedCueItem.assetData.color : '#c9a84c';
    
    let pullbackDistance = state.power * 2.5;
    
    // Draw complex luxury segmented stick
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 10;
    
    // Shaft segment line
    ctx.fillStyle = '#f5ebd9';
    ctx.fillRect(15 + pullbackDistance, -2, 100, 4);
    
    // Wrap / Accent Grip segment line
    ctx.fillStyle = cueColor;
    ctx.fillRect(115 + pullbackDistance, -2.5, 60, 5);
    
    // Butt handle segment line
    ctx.fillStyle = '#111';
    ctx.fillRect(175 + pullbackDistance, -3, 40, 6);
    
    ctx.restore();
  }
  
  requestAnimationFrame(renderCanvasLoopFrame);
}

function updatePhysicsTick() {
  let moving = false;
  
  for (let i = 0; i < state.balls.length; i++) {
    let b = state.balls[i];
    b.x += b.vx;
    b.y += b.vy;
    b.vx *= FRICTION;
    b.vy *= FRICTION;
    
    if (Math.hypot(b.vx, b.vy) < MIN_SPEED) {
      b.vx = 0; b.vy = 0;
    } else {
      moving = true;
    }
    
    // Checking rail cushion contact constraints loops
    let minX = CUSHION + b.radius;
    let maxX = W - CUSHION - b.radius;
    let minY = CUSHION + b.radius;
    let maxY = H - CUSHION - b.radius;
    
    if (b.x < minX) { b.x = minX; b.vx *= -CUSHION_BOUNCE; playSound('cushion'); }
    if (b.x > maxX) { b.x = maxX; b.vx *= -CUSHION_BOUNCE; playSound('cushion'); }
    if (b.y < minY) { b.y = minY; b.vy *= -CUSHION_BOUNCE; playSound('cushion'); }
    if (b.y > maxY) { b.y = maxY; b.vy *= -CUSHION_BOUNCE; playSound('cushion'); }
    
    // Checking pocket intersections nodes loops
    state.pockets.forEach(p => {
      if (Math.hypot(b.x - p.x, b.y - p.y) < POCKET_RADIUS) {
        // Ball falls inside pocket frame
        if (b.id === 0) {
          // Scratch parameters handling logic resets
          setTimeout(() => {
            b.x = W * 0.25; b.y = H * 0.5; b.vx = 0; b.vy = 0;
          }, 500);
          triggerToastNotification("Cue Ball Scratch Encountered!");
          playSound('pocket');
        } else {
          state.ballsPocketedThisTurn.push(b.id);
          state.balls.splice(i, 1);
          i--;
          playSound('pocket');
          state.userAccount.stats.ballsPocketed++;
        }
      }
    });
  }
  
  // Ball to ball collision loops logic metrics
  for (let i = 0; i < state.balls.length; i++) {
    for (let j = i + 1; j < state.balls.length; j++) {
      let b1 = state.balls[i];
      let b2 = state.balls[j];
      
      let dx = b2.x - b1.x;
      let dy = b2.y - b1.y;
      let dist = Math.hypot(dx, dy);
      
      if (dist < b1.radius + b2.radius) {
        // Correct overlap positions parsing handling
        let overlap = (b1.radius + b2.radius) - dist;
        let nx = dx / dist;
        let ny = dy / dist;
        
        b1.x -= nx * overlap * 0.5;
        b1.y -= ny * overlap * 0.5;
        b2.x += nx * overlap * 0.5;
        b2.y += ny * overlap * 0.5;
        
        // Elastic structural momentum response calculations
        let kx = b1.vx - b2.vx;
        let ky = b1.vy - b2.vy;
        let p = 2 * (nx * kx + ny * ky) / 2;
        
        b1.vx -= p * nx * BALL_BOUNCE;
        b1.vy -= p * ny * BALL_BOUNCE;
        b2.vx += p * nx * BALL_BOUNCE;
        b2.vy += p * ny * BALL_BOUNCE;
        
        playSound('hit');
      }
    }
  }
  
  // Handle match play status transitions when all assets settle to rest
  if (state.ballsMoving && !moving) {
    state.ballsMoving = false;
    processTurnResolutionMatrix();
  } else if (moving) {
    state.ballsMoving = true;
  }
}

function processTurnResolutionMatrix() {
  // If no objects remain besides white cue ball, player won match
  if (state.balls.length === 1 && state.balls[0].id === 0) {
    concludeMatchScenario(true);
  }
  // Standard structural placeholder turn toggling sequence context
  state.ballsPocketedThisTurn = [];
}

function concludeMatchScenario(isVictory) {
  state.gameOver = true;
  clearInterval(state.timerInterval);
  
  let coinReward = isVictory ? 300 : 50;
  let xpReward = isVictory ? 150 : 30;
  
  if (isVictory) {
    state.userAccount.stats.wins++;
    state.userAccount.stats.winStreak++;
    if(state.userAccount.stats.winStreak > state.userAccount.stats.maxWinStreak) {
      state.userAccount.stats.maxWinStreak = state.userAccount.stats.winStreak;
    }
  } else {
    state.userAccount.stats.losses++;
    state.userAccount.stats.winStreak = 0;
  }
  state.userAccount.stats.gamesPlayed++;
  
  let leveledUp = rewardPlayer(coinReward, xpReward);
  
  document.getElementById('gameOverTitle').textContent = isVictory ? "🏆 Victory Accomplished" : "Match Finalized";
  document.getElementById('gameOverSub').textContent = isVictory ? "You successfully cleared the table bounds." : "Opponent claimed table supremacy.";
  document.getElementById('earnCoinsLbl').textContent = `+${coinReward}`;
  document.getElementById('earnXpLbl').textContent = `+${xpReward}`;
  
  document.getElementById('gameOverModal').classList.add('active');
  
  if(leveledUp) {
    setTimeout(() => {
      document.getElementById('lvlUpCircle').textContent = state.userAccount.level;
      document.getElementById('lvlUpRewardsContainer').textContent = "+🪙250 Level Bonus Disbursed!";
      document.getElementById('levelUpOverlay').classList.add('active');
    }, 1000);
  }
}

// ── Interactive User Mouse Inputs Event Handlers Hooks ──────────
function addCanvasInteractiveControls() {
  canvas.addEventListener('mousedown', (e) => {
    if (state.ballsMoving || state.gameOver) return;
    let rect = canvas.getBoundingClientRect();
    let mx = e.clientX - rect.left;
    let my = e.clientY - rect.top;
    
    if (Math.hypot(mx - state.cueBall.x, my - state.cueBall.y) < BALL_RADIUS * 3) {
      state.isDragging = true;
      state.dragStart = { x: mx, y: my };
    }
  });

  canvas.addEventListener('mousemove', (e) => {
    let rect = canvas.getBoundingClientRect();
    let mx = e.clientX - rect.left;
    let my = e.clientY - rect.top;
    state.mousePos = { x: mx, y: my };
    
    if (state.isDragging) {
      let dx = state.cueBall.x - mx;
      let dy = state.cueBall.y - my;
      state.aimAngle = Math.atan2(dy, dx);
      
      let dragDist = Math.hypot(dx, dy);
      state.power = Math.min(dragDist / 12, MAX_POWER);
    }
  });

  window.addEventListener('mouseup', () => {
    if (state.isDragging) {
      state.isDragging = false;
      if (state.power > 0.5) {
        // Strike cue ball forward line vector force
        state.cueBall.vx = Math.cos(state.aimAngle) * state.power;
        state.cueBall.vy = Math.sin(state.aimAngle) * state.power;
        state.ballsMoving = true;
        state.power = 0;
      }
    }
  });
}

// ── Dynamic Form Authentication Process Interceptor ────────────
function setupAuthenticationInteractions() {
  const form = document.getElementById('authForm');
  const pwdInput = document.getElementById('authPassword');
  const tabLogin = document.getElementById('tabLogin');
  const tabRegister = document.getElementById('tabRegister');
  const usernameGroup = document.getElementById('usernameGroup');
  let isRegisterMode = false;

  tabLogin.addEventListener('click', () => {
    tabLogin.classList.add('active');
    tabRegister.classList.remove('active');
    usernameGroup.classList.add('hidden');
    isRegisterMode = false;
  });

  tabRegister.addEventListener('click', () => {
    tabRegister.classList.add('active');
    tabLogin.classList.remove('active');
    usernameGroup.classList.remove('hidden');
    isRegisterMode = true;
  });

  pwdInput.addEventListener('input', () => {
    let val = pwdInput.value;
    let score = 0;
    if (val.length >= 6) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    
    let fills = ['#ff4545', '#ff9f43', '#f1c40f', '#00ff88'];
    let text = ['Weak', 'Fair', 'Strong', 'Excellent'];
    
    let fill = document.querySelector('.meter-fill');
    let lbl = document.getElementById('passwordStrengthText');
    
    if(val.length === 0) {
      fill.style.width = '0%';
      lbl.textContent = 'Strength: None';
    } else {
      fill.style.width = `${(score + 1) * 20}%`;
      fill.style.backgroundColor = fills[score] || fills[0];
      lbl.textContent = `Strength: ${text[score] || text[0]}`;
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    state.userAccount.authenticated = true;
    state.userAccount.email = document.getElementById('authEmail').value;
    if (isRegisterMode && document.getElementById('authUsername').value) {
      state.userAccount.username = document.getElementById('authUsername').value;
    }
    saveProgress();
    updateUiHub();
    showScreen('startScreen');
    triggerToastNotification("Welcome to the Premium Lounge");
  });

  document.getElementById('btnGoogleAuth').addEventListener('click', () => {
    state.userAccount.authenticated = true;
    state.userAccount.username = "Google Player " + Math.floor(Math.random()*1000);
    saveProgress();
    updateUiHub();
    showScreen('startScreen');
  });
}

// ── Application Initialization Lifecycle Context ───────────────
document.addEventListener('DOMContentLoaded', () => {
  canvas = document.getElementById('billiardsCanvas');
  ctx = canvas.getContext('2d');
  
  generateProgressionCatalogs();
  loadProgress();
  setupAuthenticationInteractions();
  
  // Initialize Tab switching behaviors
  document.querySelectorAll('.lobby-tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.lobby-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.lobby-section').forEach(s => s.classList.remove('active-section'));
      
      btn.classList.add('active');
      let target = btn.getAttribute('data-target');
      document.getElementById(target).classList.add('active-section');
      
      if(target === 'shopSection') renderShop();
      if(target === 'customizationSection') renderLocker();
      if(target === 'achievementsSection') renderAccoladesAndChallenges();
    });
  });

  document.querySelectorAll('.shop-cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.shop-cat-btn').forEach(b => b.classList.remove('remove', 'active'));
      btn.classList.add('active');
      renderShop();
    });
  });
  document.getElementById('shopSearch').addEventListener('input', renderShop);

  // Profile modal bindings
  document.getElementById('triggerProfile').addEventListener('click', () => {
    let account = state.userAccount;
    document.getElementById('profUsername').textContent = account.username;
    let equippedTitle = SHOP_CATALOG.find(i => i.id === account.title);
    document.getElementById('profTitle').textContent = equippedTitle ? equippedTitle.name : 'Rookie';
    document.getElementById('profLevel').textContent = account.level;
    
    let req = getXpRequirement(account.level);
    document.getElementById('profXpText').textContent = `${account.xp} / ${req} XP`;
    document.getElementById('profXpBar').style.width = `${(account.xp/req)*100}%`;
    
    let equippedAv = SHOP_CATALOG.find(i => i.id === account.avatar);
    if(equippedAv && equippedAv.assetData) {
      document.getElementById('profAvatar').src = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='50' fill='%23c9a84c'/><text x='50' y='65' font-family='sans-serif' font-size='42' fill='black' text-anchor='middle'>${equippedAv.assetData.emoji || '👑'}</text></svg>`;
    }

    let statsGrid = document.getElementById('profileStatsGrid');
    statsGrid.innerHTML = '';
    Object.keys(account.stats).forEach(k => {
      statsGrid.innerHTML += `
        <div class="stat-node">
          <div class="stat-val">${account.stats[k]}</div>
          <div class="stat-lbl">${k.replace(/([A-Z])/g, ' $1')}</div>
        </div>
      `;
    });

    document.getElementById('profileModal').classList.add('active');
  });
  
  document.getElementById('profileClose').addEventListener('click', () => {
    document.getElementById('profileModal').classList.remove('active');
  });

  // Launch core match game configurations
  document.getElementById('btnStartGame').addEventListener('click', () => {
    showScreen('gameScreen');
    setupTableGeometry();
    initializeMatchPlayRack();
    
    // Core game HUD adjustments parsing
    let av = SHOP_CATALOG.find(i => i.id === state.userAccount.avatar);
    let avSvg = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='50' fill='%23c9a84c'/><text x='50' y='65' font-family='sans-serif' font-size='40' fill='black' text-anchor='middle'>${av?av.assetData.emoji:'🎱'}</text></svg>`;
    document.getElementById('hudP0Avatar').src = avSvg;
    document.getElementById('hudP0Name').textContent = state.userAccount.username;
    
    let titleItem = SHOP_CATALOG.find(i => i.id === state.userAccount.title);
    document.getElementById('hudP0Title').textContent = titleItem ? titleItem.name : 'Rookie';
    
    document.getElementById('hudP1Avatar').src = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='50' fill='%23ff4545'/><text x='50' y='65' font-family='sans-serif' font-size='40' fill='black' text-anchor='middle'>🤖</text></svg>`;
    
    state.scores = [0, 0];
    document.getElementById('scoreP0').textContent = '0';
    document.getElementById('scoreP1').textContent = '0';
    
    state.turnTimer = 30;
    clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      state.turnTimer--;
      document.getElementById('turnTimerDisplay').textContent = `${state.turnTimer}s`;
      if(state.turnTimer <= 0) {
        // Force random computer impact vector simulation fallback on timeout
        state.turnTimer = 30;
        triggerToastNotification("Turn Timeout Transited!");
      }
    }, 1000);
  });

  // Modal actions button connections
  document.getElementById('btnBackToMenu').addEventListener('click', () => {
    clearInterval(state.timerInterval);
    showScreen('startScreen');
  });
  document.getElementById('btnMainMenu').addEventListener('click', () => {
    document.getElementById('gameOverModal').classList.remove('active');
    showScreen('startScreen');
  });
  document.getElementById('btnPlayAgain').addEventListener('click', () => {
    document.getElementById('gameOverModal').classList.remove('active');
    document.getElementById('btnStartGame').click();
  });
  document.getElementById('btnCloseLevelUp').addEventListener('click', () => {
    document.getElementById('levelUpOverlay').classList.remove('active');
  });
  document.getElementById('btnSignOut').addEventListener('click', () => {
    state.userAccount.authenticated = false;
    showScreen('authScreen');
  });

  populateDailyStreakCalendar();
  addCanvasInteractiveControls();
  
  // Set up resize mechanics tracking
  window.addEventListener('resize', () => {
    if (document.getElementById('gameScreen').classList.contains('active')) {
      setupTableGeometry();
    }
  });

  // Start runtime context engine loops
  requestAnimationFrame(renderCanvasLoopFrame);
});