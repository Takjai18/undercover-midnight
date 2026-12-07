/**
 * Undercover Midnight (誰是卧底・殺人版)
 * Mode C: Single Cloudflare Worker + Static Assets + SQLite Durable Object
 */

export const GAME_CONFIG = {
  minPlayers: 3,
  maxPlayers: 20,
  defaultDescribeSec: 180,
  defaultNightSec: 45,
  defaultVoteSec: 90,
  defaultWinRule: 'strict_majority', // 'strict_majority' (> 50%) | 'parity' (>= 50%)
  defaultTieRule: 'no_elimination',  // 'no_elimination'
  maxNicknameLen: 16,
  maxWordLen: 24,
  pinLength: 4,
};

export function getRecommendedSpyCount(playerCount) {
  if (playerCount <= 5) return 1;
  if (playerCount <= 8) return 2;
  if (playerCount <= 11) return 3;
  if (playerCount <= 15) return 4;
  return Math.max(4, Math.floor(playerCount / 3.5));
}

export const DEFAULT_WORD_PAIRS = [
  // 運動與休閒
  { a: '欖球', b: '美式足球', cat: '運動' },
  { a: '羽毛球', b: '網球', cat: '運動' },
  { a: '乒乓球', b: '壁球', cat: '運動' },
  { a: '滑雪', b: '溜冰', cat: '運動' },
  { a: '行山', b: '露營', cat: '運動' },
  { a: '瑜伽', b: '拉筋', cat: '運動' },
  { a: '馬拉松', b: '接力賽', cat: '運動' },
  { a: '保齡球', b: '桌球', cat: '運動' },
  // 動物與自然
  { a: '熊貓', b: '棕熊', cat: '動物' },
  { a: '企鵝', b: '北極熊', cat: '動物' },
  { a: '海豚', b: '鯨魚', cat: '動物' },
  { a: '老虎', b: '獅子', cat: '動物' },
  { a: '蜜蜂', b: '黃蜂', cat: '動物' },
  { a: '蝴蝶', b: '飛蛾', cat: '動物' },
  { a: '烏龜', b: '青蛙', cat: '動物' },
  { a: '長頸鹿', b: '斑馬', cat: '動物' },
  { a: '柴犬', b: '哥基', cat: '動物' },
  { a: '松鼠', b: '倉鼠', cat: '動物' },
  // 節日與文化
  { a: '聖誕節', b: '復活節', cat: '節日' },
  { a: '中秋節', b: '元宵節', cat: '節日' },
  { a: '農曆新年', b: '冬至', cat: '節日' },
  { a: '萬聖節', b: '愚人節', cat: '節日' },
  { a: '情人節', b: '七夕', cat: '節日' },
  { a: '端午節', b: '重陽節', cat: '節日' },
  { a: '畢業禮', b: '婚禮', cat: '節日' },
  // 飲食與茶餐廳
  { a: '絲襪奶茶', b: '鴛鴦', cat: '飲食' },
  { a: '菠蘿包', b: '雞尾包', cat: '飲食' },
  { a: '蛋撻', b: '葡撻', cat: '飲食' },
  { a: '雲吞麵', b: '水餃麵', cat: '飲食' },
  { a: '叉燒飯', b: '燒肉飯', cat: '飲食' },
  { a: '打邊爐', b: '韓燒', cat: '飲食' },
  { a: '壽司', b: '刺身', cat: '飲食' },
  { a: '拉麵', b: '烏冬', cat: '飲食' },
  { a: '薯條', b: '薯餅', cat: '飲食' },
  { a: '漢堡包', b: '三文治', cat: '飲食' },
  { a: '雪糕', b: '刨冰', cat: '飲食' },
  { a: '珍珠奶茶', b: '檸檬茶', cat: '飲食' },
  { a: '可樂', b: '雪碧', cat: '飲食' },
  { a: '朱古力', b: '焦糖', cat: '飲食' },
  { a: '榴槤', b: '菠蘿蜜', cat: '飲食' },
  { a: '西瓜', b: '哈密瓜', cat: '飲食' },
  // 香港日常與地點
  { a: '地鐵', b: '輕鐵', cat: '香港生活' },
  { a: '雙層巴士', b: '電車', cat: '香港生活' },
  { a: '的士', b: 'Uber', cat: '香港生活' },
  { a: '天星小輪', b: '郵輪', cat: '香港生活' },
  { a: '茶餐廳', b: '大排檔', cat: '香港生活' },
  { a: '超級市場', b: '街市', cat: '香港生活' },
  { a: '便利店', b: '藥房', cat: '香港生活' },
  { a: '圖書館', b: '書店', cat: '香港生活' },
  { a: '戲院', b: '劇院', cat: '香港生活' },
  { a: '海洋公園', b: '迪士尼樂園', cat: '香港生活' },
  // 科技與物件
  { a: '手機', b: '平板電腦', cat: '日常物件' },
  { a: '耳機', b: '喇叭', cat: '日常物件' },
  { a: '手錶', b: '鬧鐘', cat: '日常物件' },
  { a: '雨傘', b: '雨衣', cat: '日常物件' },
  { a: '眼鏡', b: '太陽眼鏡', cat: '日常物件' },
  { a: '枕頭', b: '攬枕', cat: '日常物件' },
  { a: '牙刷', b: '牙線', cat: '日常物件' },
  { a: '背囊', b: '行李箱', cat: '日常物件' },
  { a: '吉他', b: '小提琴', cat: '日常物件' },
  { a: '鋼琴', b: '電子琴', cat: '日常物件' },
  // 聖經與團契（可選分類）
  { a: '挪亞方舟', b: '巴別塔', cat: '聖經故事' },
  { a: '大衛', b: '所羅門', cat: '聖經故事' },
  { a: '彼得', b: '保羅', cat: '聖經故事' },
  { a: '摩西', b: '以利亞', cat: '聖經故事' },
  { a: '五餅二魚', b: '水變酒', cat: '聖經故事' },
  { a: '馬槽', b: '十字架', cat: '聖經故事' },
];

function sanitizeText(str, maxLen = 32) {
  if (typeof str !== 'string') return '';
  return str.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function generateId(prefix = 'id') {
  const rand = Math.random().toString(36).slice(2, 10);
  const ts = Date.now().toString(36).slice(-4);
  return `${prefix}_${ts}${rand}`;
}

function shuffleArray(arr, rng = Math.random) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export class UndercoverRoom {
  constructor(state, env) {
    this.ctx = state;
    this.env = env;
    this.sockets = new Map(); // ws -> { clientId, role: 'host'|'player', playerId, token }
    this.room = null;
    this.loaded = false;
  }

  async ensureLoaded() {
    if (this.loaded) return;
    if (this.ctx && this.ctx.storage && typeof this.ctx.storage.get === 'function') {
      const saved = await this.ctx.storage.get('room');
      if (saved) {
        this.room = saved;
      }
    }
    this.loaded = true;
  }

  async persist() {
    if (this.ctx && this.ctx.storage && typeof this.ctx.storage.put === 'function' && this.room) {
      try {
        await this.ctx.storage.put('room', this.room);
      } catch (_err) {
        // Non-fatal in memory-only test harnesses
      }
    }
  }

  createInitialRoom(pin, mode, creatorName, creatorToken) {
    const validMode = mode === 'host' ? 'host' : 'hostless';
    const room = {
      pin,
      mode: validMode, // 'host' | 'hostless'
      phase: 'LOBBY',  // LOBBY | DESCRIBE | NIGHT | NIGHT_RESULT | VOTE | VOTE_RESULT | GAME_OVER
      round: 0,
      createdAt: Date.now(),
      hostToken: validMode === 'host' ? creatorToken : null,
      hostName: validMode === 'host' ? sanitizeText(creatorName || '主持人', GAME_CONFIG.maxNicknameLen) : null,
      hostConnected: validMode === 'host',
      creatorPlayerId: null,
      players: [], // { id, name, token, connected, alive, role, word, diedRound, diedPhase }
      settings: {
        spyCount: null, // null = auto Spyfall ratio
        describeSec: GAME_CONFIG.defaultDescribeSec,
        nightSec: GAME_CONFIG.defaultNightSec,
        voteSec: GAME_CONFIG.defaultVoteSec,
        winRule: GAME_CONFIG.defaultWinRule,
        selectedCategories: [], // empty = all categories
        customWordPairs: [],
      },
      usedPairKeys: [],
      currentPair: null, // { majorityWord, minorityWord, cat }
      speakingOrder: [], // array of playerIds
      phaseStartedAt: null,
      phaseEndsAt: null,
      // Night state
      nightActions: {}, // hostless: { [actorId]: { action: 'silent'|'kill', targetId: string|null } }
      hostNightMarks: [], // host mode: [{ actorId, targetId }]
      lastNightPublic: null, // { round, deaths: [{ id, name }], count }
      lastNightSecret: null, // { round, actions: [{ actorId, actorName, actorRole, targetId, targetName, outcome }] }
      // Vote state
      votes: {}, // { [voterId]: targetId | null } (null = abstain)
      lastVotePublic: null, // { round, eliminated: { id, name } | null, isTie: boolean, tally: [{ id, name, count }], abstainCount }
      // History & End state
      secretTimeline: [],
      pendingWinner: null, // { winner: 'civilian'|'undercover', reason: string }
      winnerInfo: null,
    };

    if (validMode === 'hostless') {
      const pId = generateId('p');
      room.creatorPlayerId = pId;
      room.players.push({
        id: pId,
        name: sanitizeText(creatorName || '房主', GAME_CONFIG.maxNicknameLen) || '房主',
        token: creatorToken,
        connected: true,
        alive: true,
        role: null,
        word: null,
        diedRound: null,
        diedPhase: null,
      });
    }

    this.room = room;
    return room;
  }

  async fetch(request) {
    await this.ensureLoaded();
    const url = new URL(request.url);

    // Health / Room existence check
    if (url.pathname.endsWith('/info')) {
      if (!this.room) {
        return Response.json({ exists: false }, { status: 404 });
      }
      return Response.json({
        exists: true,
        pin: this.room.pin,
        mode: this.room.mode,
        phase: this.room.phase,
        playerCount: this.room.players.length,
      });
    }

    // WebSocket upgrade
    const upgradeHeader = request.headers.get('Upgrade');
    if (upgradeHeader !== 'websocket') {
      return new Response('Expected WebSocket upgrade', { status: 426 });
    }

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    server.accept();

    const pin = sanitizeText(url.searchParams.get('pin') || '', 8).toUpperCase();
    const clientInfo = {
      ws: server,
      pin,
      role: null,
      playerId: null,
      token: null,
    };
    this.sockets.set(server, clientInfo);

    server.addEventListener('message', async (event) => {
      try {
        const msg = JSON.parse(typeof event.data === 'string' ? event.data : '');
        await this.handleMessage(server, msg);
      } catch (err) {
        this.sendTo(server, { type: 'error', message: '指令格式錯誤：' + (err?.message || '未知錯誤') });
      }
    });

    server.addEventListener('close', async () => {
      await this.handleDisconnect(server);
    });

    server.addEventListener('error', async () => {
      await this.handleDisconnect(server);
    });

    return new Response(null, { status: 101, webSocket: client });
  }

  sendTo(ws, payload) {
    try {
      if (ws && ws.readyState === 1) {
        ws.send(JSON.stringify(payload));
      }
    } catch (_err) {
      // Ignore closed socket
    }
  }

  broadcastState(eventNotice = null) {
    if (!this.room) return;
    for (const [ws, meta] of this.sockets.entries()) {
      if (!meta.role) continue;
      const statePayload = this.serializeStateFor(meta);
      this.sendTo(ws, {
        type: 'state',
        state: statePayload,
        notice: eventNotice,
      });
    }
  }

  isController(meta) {
    if (!this.room || !meta) return false;
    if (this.room.mode === 'host') {
      return meta.role === 'host' && meta.token === this.room.hostToken;
    }
    return meta.role === 'player' && meta.playerId === this.room.creatorPlayerId;
  }

  async handleDisconnect(ws) {
    const meta = this.sockets.get(ws);
    this.sockets.delete(ws);
    if (!meta || !this.room) return;

    if (meta.role === 'host') {
      // Only mark disconnected if no other active socket holds hostToken
      const stillConnected = [...this.sockets.values()].some(
        (m) => m.role === 'host' && m.token === this.room.hostToken
      );
      this.room.hostConnected = stillConnected;
      this.broadcastState();
      await this.persist();
      return;
    }

    if (meta.role === 'player' && meta.playerId) {
      const player = this.room.players.find((p) => p.id === meta.playerId);
      if (player) {
        const stillConnected = [...this.sockets.values()].some(
          (m) => m.role === 'player' && m.playerId === player.id
        );
        player.connected = stillConnected;
        this.broadcastState();
        await this.persist();
      }
    }
  }

  async handleMessage(ws, msg) {
    if (!msg || typeof msg.type !== 'string') return;
    const meta = this.sockets.get(ws);
    if (!meta) return;

    if (msg.type === 'ping') {
      this.sendTo(ws, { type: 'pong', ts: Date.now() });
      return;
    }

    switch (msg.type) {
      case 'create_room':
        return this.onCreateRoom(ws, meta, msg);
      case 'join_room':
        return this.onJoinRoom(ws, meta, msg);
      case 'update_settings':
        return this.onUpdateSettings(ws, meta, msg);
      case 'kick_player':
        return this.onKickPlayer(ws, meta, msg);
      case 'start_game':
        return this.onStartGame(ws, meta);
      case 'advance_to_night':
        return this.onAdvanceToNight(ws, meta);
      case 'host_add_night_action':
        return this.onHostAddNightAction(ws, meta, msg);
      case 'host_remove_night_action':
        return this.onHostRemoveNightAction(ws, meta, msg);
      case 'submit_night_action':
        return this.onSubmitNightAction(ws, meta, msg);
      case 'resolve_night':
        return this.onResolveNight(ws, meta);
      case 'advance_to_vote':
        return this.onAdvanceToVote(ws, meta);
      case 'submit_vote':
        return this.onSubmitVote(ws, meta, msg);
      case 'resolve_vote':
        return this.onResolveVote(ws, meta);
      case 'host_direct_eliminate':
        return this.onHostDirectEliminate(ws, meta, msg);
      case 'next_round':
        return this.onNextRound(ws, meta);
      case 'reveal_game_over':
        return this.onRevealGameOver(ws, meta);
      case 'host_override_alive':
        return this.onHostOverrideAlive(ws, meta, msg);
      case 'force_end_game':
        return this.onForceEndGame(ws, meta);
      case 'reset_lobby':
        return this.onResetLobby(ws, meta);
      default:
        this.sendTo(ws, { type: 'error', message: `未知指令：${msg.type}` });
    }
  }

  async onCreateRoom(ws, meta, msg) {
    const pin = meta.pin || sanitizeText(msg.pin || '', 8).toUpperCase();
    if (!pin) {
      return this.sendTo(ws, { type: 'error', message: '缺少房間 PIN 碼' });
    }
    const token = sanitizeText(msg.token || generateId('tok'), 48);
    const mode = msg.mode === 'host' ? 'host' : 'hostless';
    const name = sanitizeText(msg.name || (mode === 'host' ? '主持人' : '房主'), GAME_CONFIG.maxNicknameLen);

    // If room already exists and token matches host/creator, reconnect cleanly
    if (this.room) {
      if (this.room.mode === 'host' && this.room.hostToken === token) {
        meta.role = 'host';
        meta.token = token;
        this.room.hostConnected = true;
        await this.persist();
        this.sendTo(ws, { type: 'joined', role: 'host', token, pin: this.room.pin });
        this.broadcastState();
        return;
      }
      const existingPlayer = this.room.players.find((p) => p.token === token);
      if (existingPlayer) {
        meta.role = 'player';
        meta.playerId = existingPlayer.id;
        meta.token = token;
        existingPlayer.connected = true;
        await this.persist();
        this.sendTo(ws, { type: 'joined', role: 'player', playerId: existingPlayer.id, token, pin: this.room.pin });
        this.broadcastState();
        return;
      }
      return this.sendTo(ws, { type: 'error', message: '此房號已被使用，請重新產生房號或直接加入房間。' });
    }

    this.createInitialRoom(pin, mode, name, token);
    if (mode === 'host') {
      meta.role = 'host';
      meta.token = token;
      this.sendTo(ws, { type: 'joined', role: 'host', token, pin });
    } else {
      const p = this.room.players[0];
      meta.role = 'player';
      meta.playerId = p.id;
      meta.token = token;
      this.sendTo(ws, { type: 'joined', role: 'player', playerId: p.id, token, pin });
    }
    await this.persist();
    this.broadcastState('房間已建立');
  }

  async onJoinRoom(ws, meta, msg) {
    if (!this.room) {
      return this.sendTo(ws, { type: 'error', message: '搵唔到呢個房間，請檢查房號 PIN 是否正確。' });
    }
    const token = sanitizeText(msg.token || generateId('tok'), 48);

    // Reconnect as host?
    if (this.room.mode === 'host' && this.room.hostToken === token) {
      meta.role = 'host';
      meta.token = token;
      this.room.hostConnected = true;
      this.sendTo(ws, { type: 'joined', role: 'host', token, pin: this.room.pin });
      this.broadcastState();
      await this.persist();
      return;
    }

    // Reconnect as existing player?
    const existing = this.room.players.find((p) => p.token === token);
    if (existing) {
      meta.role = 'player';
      meta.playerId = existing.id;
      meta.token = token;
      existing.connected = true;
      this.sendTo(ws, { type: 'joined', role: 'player', playerId: existing.id, token, pin: this.room.pin });
      this.broadcastState();
      await this.persist();
      return;
    }

    // New player joining
    if (this.room.phase !== 'LOBBY') {
      return this.sendTo(ws, { type: 'error', message: '遊戲已經開始咗，請等下一局再加入！' });
    }
    if (this.room.players.length >= GAME_CONFIG.maxPlayers) {
      return this.sendTo(ws, { type: 'error', message: `房間已滿（上限 ${GAME_CONFIG.maxPlayers} 人）。` });
    }

    const rawName = sanitizeText(msg.name || '', GAME_CONFIG.maxNicknameLen);
    if (!rawName) {
      return this.sendTo(ws, { type: 'error', message: '請輸入暱稱。' });
    }

    // Deduplicate nickname if collision
    let finalName = rawName;
    let suffix = 2;
    while (this.room.players.some((p) => p.name.toLowerCase() === finalName.toLowerCase())) {
      finalName = `${rawName.slice(0, GAME_CONFIG.maxNicknameLen - 2)}${suffix++}`;
    }

    const pId = generateId('p');
    const newPlayer = {
      id: pId,
      name: finalName,
      token,
      connected: true,
      alive: true,
      role: null,
      word: null,
      diedRound: null,
      diedPhase: null,
    };
    this.room.players.push(newPlayer);
    meta.role = 'player';
    meta.playerId = pId;
    meta.token = token;

    this.sendTo(ws, { type: 'joined', role: 'player', playerId: pId, token, pin: this.room.pin });
    await this.persist();
    this.broadcastState(`${finalName} 加入咗房間`);
  }

  async onUpdateSettings(ws, meta, msg) {
    if (!this.isController(meta)) {
      return this.sendTo(ws, { type: 'error', message: '只有主持人或房主可以更改設定。' });
    }
    const s = msg.settings || {};
    if (s.spyCount === null || s.spyCount === 'auto') {
      this.room.settings.spyCount = null;
    } else if (Number.isInteger(s.spyCount) && s.spyCount >= 1 && s.spyCount <= 8) {
      this.room.settings.spyCount = s.spyCount;
    }
    if (Number.isInteger(s.describeSec) && s.describeSec >= 30 && s.describeSec <= 600) {
      this.room.settings.describeSec = s.describeSec;
    }
    if (Number.isInteger(s.nightSec) && s.nightSec >= 15 && s.nightSec <= 180) {
      this.room.settings.nightSec = s.nightSec;
    }
    if (Number.isInteger(s.voteSec) && s.voteSec >= 20 && s.voteSec <= 300) {
      this.room.settings.voteSec = s.voteSec;
    }
    if (s.winRule === 'strict_majority' || s.winRule === 'parity') {
      this.room.settings.winRule = s.winRule;
    }
    if (Array.isArray(s.selectedCategories)) {
      this.room.settings.selectedCategories = s.selectedCategories
        .map((c) => sanitizeText(String(c), 20))
        .filter(Boolean);
    }
    if (Array.isArray(s.customWordPairs)) {
      const cleaned = [];
      for (const item of s.customWordPairs.slice(0, 200)) {
        const a = sanitizeText(item?.a || '', GAME_CONFIG.maxWordLen);
        const b = sanitizeText(item?.b || '', GAME_CONFIG.maxWordLen);
        const cat = sanitizeText(item?.cat || '自訂題庫', 16) || '自訂題庫';
        if (a && b && a !== b) {
          cleaned.push({ a, b, cat });
        }
      }
      this.room.settings.customWordPairs = cleaned;
    }
    await this.persist();
    this.broadcastState('房間設定已更新');
  }

  async onKickPlayer(ws, meta, msg) {
    if (!this.isController(meta)) {
      return this.sendTo(ws, { type: 'error', message: '只有主持人或房主可以移除玩家。' });
    }
    if (this.room.phase !== 'LOBBY') {
      return this.sendTo(ws, { type: 'error', message: '遊戲進行中不能移除玩家，請使用主持後台標記淘汰。' });
    }
    const targetId = msg.playerId;
    if (targetId === this.room.creatorPlayerId) {
      return this.sendTo(ws, { type: 'error', message: '不能移除房主自己。' });
    }
    const idx = this.room.players.findIndex((p) => p.id === targetId);
    if (idx === -1) return;
    const removed = this.room.players.splice(idx, 1)[0];

    // Notify and close kicked sockets
    for (const [sock, m] of this.sockets.entries()) {
      if (m.playerId === targetId) {
        this.sendTo(sock, { type: 'kicked', message: '你已被移出房間。' });
        m.role = null;
        m.playerId = null;
      }
    }
    await this.persist();
    this.broadcastState(`${removed.name} 已被移出房間`);
  }

  pickWordPair(rng = Math.random) {
    const custom = this.room.settings.customWordPairs || [];
    const poolBase = custom.length > 0 ? [...custom, ...DEFAULT_WORD_PAIRS] : [...DEFAULT_WORD_PAIRS];
    const cats = this.room.settings.selectedCategories || [];
    let filtered = cats.length > 0 ? poolBase.filter((p) => cats.includes(p.cat)) : poolBase;
    if (filtered.length === 0) filtered = poolBase;

    const usedSet = new Set(this.room.usedPairKeys || []);
    let available = filtered.filter((p) => !usedSet.has(`${p.a}|${p.b}`));
    if (available.length === 0) {
      // Exhausted: reset used keys cleanly
      this.room.usedPairKeys = [];
      available = filtered;
    }
    const chosen = available[Math.floor(rng() * available.length)];
    this.room.usedPairKeys.push(`${chosen.a}|${chosen.b}`);

    // Randomly swap which word is Majority vs Minority
    const swap = rng() < 0.5;
    return {
      majorityWord: swap ? chosen.b : chosen.a,
      minorityWord: swap ? chosen.a : chosen.b,
      cat: chosen.cat,
    };
  }

  async onStartGame(ws, meta, rng = Math.random) {
    if (!this.isController(meta)) {
      return this.sendTo(ws, { type: 'error', message: '只有主持人或房主可以開始遊戲。' });
    }
    if (this.room.phase !== 'LOBBY') {
      return this.sendTo(ws, { type: 'error', message: '遊戲已經開始咗。' });
    }
    const n = this.room.players.length;
    if (n < GAME_CONFIG.minPlayers) {
      return this.sendTo(ws, { type: 'error', message: `最少需要 ${GAME_CONFIG.minPlayers} 位玩家先可以開局（目前 ${n} 位）。` });
    }

    const recommended = getRecommendedSpyCount(n);
    const maxAllowedSpies = Math.max(1, Math.floor((n - 1) / 2));
    let spyCount = this.room.settings.spyCount ?? recommended;
    spyCount = Math.max(1, Math.min(spyCount, maxAllowedSpies));

    const pair = this.pickWordPair(rng);
    this.room.currentPair = pair;

    // Assign roles randomly
    const shuffledIndices = shuffleArray(this.room.players.map((_, i) => i), rng);
    const spyIndices = new Set(shuffledIndices.slice(0, spyCount));

    this.room.players.forEach((p, idx) => {
      const isSpy = spyIndices.has(idx);
      p.alive = true;
      p.role = isSpy ? 'undercover' : 'civilian';
      p.word = isSpy ? pair.minorityWord : pair.majorityWord;
      p.diedRound = null;
      p.diedPhase = null;
    });

    this.room.round = 1;
    this.room.phase = 'DESCRIBE';
    this.room.speakingOrder = shuffleArray(this.room.players.map((p) => p.id), rng);
    this.room.phaseStartedAt = Date.now();
    this.room.phaseEndsAt = Date.now() + this.room.settings.describeSec * 1000;
    this.room.nightActions = {};
    this.room.hostNightMarks = [];
    this.room.lastNightPublic = null;
    this.room.lastNightSecret = null;
    this.room.votes = {};
    this.room.lastVotePublic = null;
    this.room.secretTimeline = [];
    this.room.pendingWinner = null;
    this.room.winnerInfo = null;

    await this.persist();
    this.broadcastState('第 1 回合開始・請秘密查閱你嘅詞語！');
  }

  async onAdvanceToNight(ws, meta) {
    if (!this.isController(meta)) {
      return this.sendTo(ws, { type: 'error', message: '只有主持人或房主可以進入夜晚。' });
    }
    if (this.room.phase !== 'DESCRIBE') {
      return this.sendTo(ws, { type: 'error', message: '目前唔係發言階段。' });
    }
    this.room.phase = 'NIGHT';
    this.room.nightActions = {};
    this.room.hostNightMarks = [];
    this.room.phaseStartedAt = Date.now();
    this.room.phaseEndsAt = this.room.mode === 'hostless'
      ? Date.now() + this.room.settings.nightSec * 1000
      : null;

    await this.persist();
    this.broadcastState(this.room.mode === 'host'
      ? '午夜降臨・全體請合埋雙眼！'
      : '午夜降臨・請喺手機秘密決定係咪出手！');
  }

  async onHostAddNightAction(ws, meta, msg) {
    if (this.room.mode !== 'host' || !this.isController(meta)) {
      return this.sendTo(ws, { type: 'error', message: '只有主持人模式下嘅主持人可以記錄夜間行動。' });
    }
    if (this.room.phase !== 'NIGHT') {
      return this.sendTo(ws, { type: 'error', message: '目前唔係夜晚階段。' });
    }
    const actor = this.room.players.find((p) => p.id === msg.actorId && p.alive);
    const target = this.room.players.find((p) => p.id === msg.targetId && p.alive);
    if (!actor || !target) {
      return this.sendTo(ws, { type: 'error', message: '出手者同目標都必須係存活玩家。' });
    }
    if (actor.id === target.id) {
      return this.sendTo(ws, { type: 'error', message: '玩家唔可以揀自己做目標。' });
    }

    // Replace if same actor already marked
    const existingIdx = this.room.hostNightMarks.findIndex((m) => m.actorId === actor.id);
    if (existingIdx >= 0) {
      this.room.hostNightMarks[existingIdx].targetId = target.id;
    } else {
      this.room.hostNightMarks.push({ actorId: actor.id, targetId: target.id });
    }
    await this.persist();
    this.broadcastState();
  }

  async onHostRemoveNightAction(ws, meta, msg) {
    if (this.room.mode !== 'host' || !this.isController(meta)) {
      return this.sendTo(ws, { type: 'error', message: '只有主持人可以刪除記錄。' });
    }
    if (this.room.phase !== 'NIGHT') return;
    this.room.hostNightMarks = this.room.hostNightMarks.filter((m) => m.actorId !== msg.actorId);
    await this.persist();
    this.broadcastState();
  }

  async onSubmitNightAction(ws, meta, msg) {
    if (this.room.mode !== 'hostless') {
      return this.sendTo(ws, { type: 'error', message: '主持人模式下請由主持人記錄夜間行動。' });
    }
    if (this.room.phase !== 'NIGHT') {
      return this.sendTo(ws, { type: 'error', message: '目前唔係夜晚階段。' });
    }
    const actor = this.room.players.find((p) => p.id === meta.playerId && p.alive);
    if (!actor) {
      return this.sendTo(ws, { type: 'error', message: '只有存活玩家可以進行夜間行動。' });
    }
    if (this.room.nightActions[actor.id]) {
      return this.sendTo(ws, { type: 'error', message: '你已經提交咗今晚嘅決定。' });
    }

    const action = msg.action === 'kill' ? 'kill' : 'silent';
    let targetId = null;
    if (action === 'kill') {
      const target = this.room.players.find((p) => p.id === msg.targetId && p.alive);
      if (!target || target.id === actor.id) {
        return this.sendTo(ws, { type: 'error', message: '請選擇一位其他存活玩家作為目標。' });
      }
      targetId = target.id;
    }

    this.room.nightActions[actor.id] = { action, targetId };

    // Auto-resolve once all alive players have submitted
    const aliveIds = this.room.players.filter((p) => p.alive).map((p) => p.id);
    const allSubmitted = aliveIds.every((id) => Boolean(this.room.nightActions[id]));
    if (allSubmitted) {
      await this.resolveNightInternal();
    } else {
      await this.persist();
      this.broadcastState();
    }
  }

  async onResolveNight(ws, meta) {
    if (!this.isController(meta)) {
      return this.sendTo(ws, { type: 'error', message: '只有主持人或房主可以結算夜晚。' });
    }
    if (this.room.phase !== 'NIGHT') {
      return this.sendTo(ws, { type: 'error', message: '目前唔係夜晚階段。' });
    }
    await this.resolveNightInternal();
  }

  async resolveNightInternal() {
    const actionsList = [];
    if (this.room.mode === 'host') {
      for (const m of this.room.hostNightMarks) {
        actionsList.push({ actorId: m.actorId, targetId: m.targetId });
      }
    } else {
      for (const [actorId, act] of Object.entries(this.room.nightActions)) {
        if (act.action === 'kill' && act.targetId) {
          actionsList.push({ actorId, targetId: act.targetId });
        }
      }
    }

    const deadSet = new Set();
    const breakdown = [];

    for (const { actorId, targetId } of actionsList) {
      const actor = this.room.players.find((p) => p.id === actorId && p.alive);
      const target = this.room.players.find((p) => p.id === targetId && p.alive);
      if (!actor || !target || actor.id === target.id) continue;

      if (actor.role === 'undercover') {
        deadSet.add(target.id);
        breakdown.push({
          actorId: actor.id,
          actorName: actor.name,
          actorRole: actor.role,
          targetId: target.id,
          targetName: target.name,
          outcome: 'kill_success',
        });
      } else {
        // Non-undercover attempted to kill -> self-destructs!
        deadSet.add(actor.id);
        breakdown.push({
          actorId: actor.id,
          actorName: actor.name,
          actorRole: actor.role,
          targetId: target.id,
          targetName: target.name,
          outcome: 'self_destruct',
        });
      }
    }

    const deathsPublic = [];
    for (const deadId of deadSet) {
      const p = this.room.players.find((pl) => pl.id === deadId);
      if (p && p.alive) {
        p.alive = false;
        p.diedRound = this.room.round;
        p.diedPhase = 'NIGHT';
        deathsPublic.push({ id: p.id, name: p.name });
      }
    }
    // Sort deaths by name so order never leaks murder vs self-destruct
    deathsPublic.sort((a, b) => a.name.localeCompare(b.name, 'zh-Hant'));

    this.room.lastNightPublic = {
      round: this.room.round,
      deaths: deathsPublic,
      count: deathsPublic.length,
    };
    this.room.lastNightSecret = {
      round: this.room.round,
      actions: breakdown,
    };
    this.room.secretTimeline.push({
      round: this.room.round,
      phase: 'NIGHT',
      actions: breakdown,
      deaths: deathsPublic,
    });

    this.room.pendingWinner = this.checkWinCondition();
    this.room.phase = 'NIGHT_RESULT';
    this.room.phaseStartedAt = Date.now();
    this.room.phaseEndsAt = null;

    await this.persist();
    this.broadcastState(deathsPublic.length > 0
      ? `天光喇！昨晚共有 ${deathsPublic.length} 位玩家陣亡。`
      : '天光喇！昨晚係平安夜，無人陣亡。');
  }

  async onAdvanceToVote(ws, meta) {
    if (!this.isController(meta)) {
      return this.sendTo(ws, { type: 'error', message: '只有主持人或房主可以進入投票。' });
    }
    if (this.room.phase !== 'NIGHT_RESULT') {
      return this.sendTo(ws, { type: 'error', message: '目前唔係天光結算階段。' });
    }
    if (this.room.pendingWinner) {
      return this.onRevealGameOver(ws, meta);
    }

    this.room.phase = 'VOTE';
    this.room.votes = {};
    this.room.phaseStartedAt = Date.now();
    this.room.phaseEndsAt = Date.now() + this.room.settings.voteSec * 1000;

    await this.persist();
    this.broadcastState('討論及投票開始・最多票者出局（唔洗過半）！');
  }

  async onSubmitVote(ws, meta, msg) {
    if (this.room.phase !== 'VOTE') {
      return this.sendTo(ws, { type: 'error', message: '目前唔係投票階段。' });
    }
    const voter = this.room.players.find((p) => p.id === meta.playerId && p.alive);
    if (!voter) {
      return this.sendTo(ws, { type: 'error', message: '只有存活玩家可以投票。' });
    }
    if (Object.prototype.hasOwnProperty.call(this.room.votes, voter.id)) {
      return this.sendTo(ws, { type: 'error', message: '你已經投咗票。' });
    }

    let targetId = null;
    if (msg.targetId !== null && msg.targetId !== undefined && msg.targetId !== '') {
      const target = this.room.players.find((p) => p.id === msg.targetId && p.alive);
      if (!target) {
        return this.sendTo(ws, { type: 'error', message: '請選擇一位存活玩家（或選擇棄權）。' });
      }
      targetId = target.id;
    }

    this.room.votes[voter.id] = targetId;

    // In hostless mode, auto-resolve when all alive players have voted
    if (this.room.mode === 'hostless') {
      const aliveIds = this.room.players.filter((p) => p.alive).map((p) => p.id);
      const allVoted = aliveIds.every((id) => Object.prototype.hasOwnProperty.call(this.room.votes, id));
      if (allVoted) {
        await this.resolveVoteInternal();
        return;
      }
    }

    await this.persist();
    this.broadcastState();
  }

  async onResolveVote(ws, meta) {
    if (!this.isController(meta)) {
      return this.sendTo(ws, { type: 'error', message: '只有主持人或房主可以結算投票。' });
    }
    if (this.room.phase !== 'VOTE') {
      return this.sendTo(ws, { type: 'error', message: '目前唔係投票階段。' });
    }
    await this.resolveVoteInternal();
  }

  async onHostDirectEliminate(ws, meta, msg) {
    if (this.room.mode !== 'host' || !this.isController(meta)) {
      return this.sendTo(ws, { type: 'error', message: '只有主持人可以直接指定淘汰。' });
    }
    if (this.room.phase !== 'VOTE') {
      return this.sendTo(ws, { type: 'error', message: '目前唔係投票階段。' });
    }

    let eliminated = null;
    if (msg.targetId) {
      const target = this.room.players.find((p) => p.id === msg.targetId && p.alive);
      if (!target) {
        return this.sendTo(ws, { type: 'error', message: '目標必須係存活玩家。' });
      }
      target.alive = false;
      target.diedRound = this.room.round;
      target.diedPhase = 'VOTE';
      eliminated = { id: target.id, name: target.name };
    }

    this.room.lastVotePublic = {
      round: this.room.round,
      eliminated,
      isTie: false,
      directHostDecision: true,
      tally: [],
      abstainCount: 0,
    };
    this.room.secretTimeline.push({
      round: this.room.round,
      phase: 'VOTE',
      eliminated,
      isTie: false,
      directHostDecision: true,
    });

    this.room.pendingWinner = this.checkWinCondition();
    this.room.phase = 'VOTE_RESULT';
    this.room.phaseStartedAt = Date.now();
    this.room.phaseEndsAt = null;

    await this.persist();
    this.broadcastState(eliminated
      ? `投票結果：${eliminated.name} 被公投淘汰！`
      : '本輪無人被淘汰（平安日）。');
  }

  async resolveVoteInternal() {
    const counts = new Map();
    let abstainCount = 0;

    for (const targetId of Object.values(this.room.votes)) {
      if (!targetId) {
        abstainCount++;
      } else {
        counts.set(targetId, (counts.get(targetId) || 0) + 1);
      }
    }

    const tally = [];
    let maxVotes = 0;
    for (const [id, count] of counts.entries()) {
      const p = this.room.players.find((pl) => pl.id === id);
      if (p) {
        tally.push({ id: p.id, name: p.name, count });
        if (count > maxVotes) maxVotes = count;
      }
    }
    tally.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-Hant'));

    const topCandidates = tally.filter((t) => t.count === maxVotes && maxVotes > 0);
    let eliminated = null;
    let isTie = false;

    if (topCandidates.length === 1) {
      const victim = this.room.players.find((p) => p.id === topCandidates[0].id);
      if (victim && victim.alive) {
        victim.alive = false;
        victim.diedRound = this.room.round;
        victim.diedPhase = 'VOTE';
        eliminated = { id: victim.id, name: victim.name };
      }
    } else if (topCandidates.length > 1) {
      isTie = true;
    }

    this.room.lastVotePublic = {
      round: this.room.round,
      eliminated,
      isTie,
      directHostDecision: false,
      tally,
      abstainCount,
    };
    this.room.secretTimeline.push({
      round: this.room.round,
      phase: 'VOTE',
      eliminated,
      isTie,
      tally,
    });

    this.room.pendingWinner = this.checkWinCondition();
    this.room.phase = 'VOTE_RESULT';
    this.room.phaseStartedAt = Date.now();
    this.room.phaseEndsAt = null;

    await this.persist();
    this.broadcastState(eliminated
      ? `投票結果：${eliminated.name} 獲得最多票，被公投淘汰！`
      : (isTie ? '最高票平手，本輪無人被淘汰！' : '本輪無人得票，平安度過！'));
  }

  checkWinCondition() {
    const alive = this.room.players.filter((p) => p.alive);
    const aliveSpies = alive.filter((p) => p.role === 'undercover');
    const aliveTotal = alive.length;

    if (aliveSpies.length === 0) {
      return {
        winner: 'civilian',
        reason: '所有卧底已經全部出局，多數派（平民）成功守衛真相！',
      };
    }

    const rule = this.room.settings.winRule || GAME_CONFIG.defaultWinRule;
    const spyWon = rule === 'parity'
      ? aliveSpies.length * 2 >= aliveTotal
      : aliveSpies.length * 2 > aliveTotal;

    if (spyWon) {
      return {
        winner: 'undercover',
        reason: rule === 'parity'
          ? `存活卧底人數（${aliveSpies.length}/${aliveTotal}）已達半數或以上，卧底陣營掌控全場！`
          : `存活卧底人數（${aliveSpies.length}/${aliveTotal}）已過半數，卧底陣營獲勝！`,
      };
    }
    return null;
  }

  async onNextRound(ws, meta, rng = Math.random) {
    if (!this.isController(meta)) {
      return this.sendTo(ws, { type: 'error', message: '只有主持人或房主可以開始下一回合。' });
    }
    if (this.room.phase !== 'VOTE_RESULT') {
      return this.sendTo(ws, { type: 'error', message: '目前唔係投票結算階段。' });
    }
    if (this.room.pendingWinner) {
      return this.onRevealGameOver(ws, meta);
    }

    this.room.round += 1;
    this.room.phase = 'DESCRIBE';
    const aliveIds = this.room.players.filter((p) => p.alive).map((p) => p.id);
    this.room.speakingOrder = shuffleArray(aliveIds, rng);
    this.room.nightActions = {};
    this.room.hostNightMarks = [];
    this.room.votes = {};
    this.room.phaseStartedAt = Date.now();
    this.room.phaseEndsAt = Date.now() + this.room.settings.describeSec * 1000;

    await this.persist();
    this.broadcastState(`第 ${this.room.round} 回合開始・請輪流描述詞語！`);
  }

  async onRevealGameOver(ws, meta) {
    if (!this.isController(meta)) {
      return this.sendTo(ws, { type: 'error', message: '只有主持人或房主可以揭曉結局。' });
    }
    const info = this.room.pendingWinner || this.checkWinCondition() || {
      winner: 'draw',
      reason: '遊戲由主持人／房主提前結束。',
    };
    this.room.winnerInfo = info;
    this.room.phase = 'GAME_OVER';
    this.room.phaseEndsAt = null;
    await this.persist();
    this.broadcastState('終局揭曉・真相大白！');
  }

  async onHostOverrideAlive(ws, meta, msg) {
    if (!this.isController(meta)) {
      return this.sendTo(ws, { type: 'error', message: '只有主持人或房主可以使用此功能。' });
    }
    if (this.room.phase === 'LOBBY' || this.room.phase === 'GAME_OVER') return;
    const p = this.room.players.find((pl) => pl.id === msg.playerId);
    if (!p) return;
    p.alive = Boolean(msg.alive);
    if (!p.alive) {
      p.diedRound = this.room.round;
      p.diedPhase = 'OVERRIDE';
    } else {
      p.diedRound = null;
      p.diedPhase = null;
    }
    this.room.pendingWinner = this.checkWinCondition();
    // In hostless mode, auto-resolve if marking an AFK player dead completes NIGHT or VOTE
    if (this.room.mode === 'hostless' && !p.alive) {
      const aliveIds = this.room.players.filter((pl) => pl.alive).map((pl) => pl.id);
      if (this.room.phase === 'NIGHT' && aliveIds.length > 0 && aliveIds.every((id) => Boolean(this.room.nightActions[id]))) {
        await this.resolveNightInternal();
        return;
      }
      if (this.room.phase === 'VOTE' && aliveIds.length > 0 && aliveIds.every((id) => Object.prototype.hasOwnProperty.call(this.room.votes, id))) {
        await this.resolveVoteInternal();
        return;
      }
    }
    await this.persist();
    this.broadcastState(`主持後台：已將 ${p.name} 狀態改為${p.alive ? '存活' : '陣亡'}`);
  }

  async onForceEndGame(ws, meta) {
    if (!this.isController(meta)) {
      return this.sendTo(ws, { type: 'error', message: '只有主持人或房主可以提前結算。' });
    }
    if (this.room.phase === 'LOBBY') return;
    this.room.winnerInfo = this.checkWinCondition() || {
      winner: 'draw',
      reason: '由主持人／房主提前結束並揭曉全場身份。',
    };
    this.room.phase = 'GAME_OVER';
    this.room.phaseEndsAt = null;
    await this.persist();
    this.broadcastState('已跳轉至終局揭曉');
  }

  async onResetLobby(ws, meta) {
    if (!this.isController(meta)) {
      return this.sendTo(ws, { type: 'error', message: '只有主持人或房主可以重開房間。' });
    }
    this.room.phase = 'LOBBY';
    this.room.round = 0;
    this.room.currentPair = null;
    this.room.speakingOrder = [];
    this.room.nightActions = {};
    this.room.hostNightMarks = [];
    this.room.lastNightPublic = null;
    this.room.lastNightSecret = null;
    this.room.votes = {};
    this.room.lastVotePublic = null;
    this.room.secretTimeline = [];
    this.room.pendingWinner = null;
    this.room.winnerInfo = null;
    this.room.phaseEndsAt = null;
    for (const p of this.room.players) {
      p.alive = true;
      p.role = null;
      p.word = null;
      p.diedRound = null;
      p.diedPhase = null;
    }
    await this.persist();
    this.broadcastState('已返回大廳，可以開始新一局（詞庫自動去重）！');
  }

  serializeStateFor(meta) {
    const r = this.room;
    const isHost = r.mode === 'host' && meta.role === 'host';
    const me = meta.role === 'player' ? r.players.find((p) => p.id === meta.playerId) : null;
    const alivePlayers = r.players.filter((p) => p.alive);
    const aliveIds = alivePlayers.map((p) => p.id);

    // Public player roster — NEVER includes role or word!
    const playersPublic = r.players.map((p) => ({
      id: p.id,
      name: p.name,
      connected: p.connected,
      alive: p.alive,
      isCreator: p.id === r.creatorPlayerId,
      diedRound: p.diedRound,
    }));

    const base = {
      pin: r.pin,
      mode: r.mode,
      phase: r.phase,
      round: r.round,
      hostName: r.hostName,
      hostConnected: r.hostConnected,
      creatorPlayerId: r.creatorPlayerId,
      isController: this.isController(meta),
      myRoleType: isHost ? 'host' : 'player',
      myPlayerId: me ? me.id : null,
      myAlive: me ? me.alive : false,
      myWord: me && r.phase !== 'LOBBY' ? me.word : null,
      myHasSubmittedNight: me ? Boolean(r.nightActions[me.id]) : false,
      myNightChoice: me && r.nightActions[me.id] ? r.nightActions[me.id] : null,
      myHasVoted: me ? Object.prototype.hasOwnProperty.call(r.votes, me.id) : false,
      myVoteTarget: me && Object.prototype.hasOwnProperty.call(r.votes, me.id) ? r.votes[me.id] : undefined,
      players: playersPublic,
      aliveCount: alivePlayers.length,
      recommendedSpyCount: getRecommendedSpyCount(r.players.length),
      settings: r.settings,
      speakingOrder: r.speakingOrder,
      phaseStartedAt: r.phaseStartedAt,
      phaseEndsAt: r.phaseEndsAt,
      nightProgress: {
        submittedCount: aliveIds.filter((id) => Boolean(r.nightActions[id])).length,
        totalAlive: aliveIds.length,
      },
      voteProgress: {
        votedCount: aliveIds.filter((id) => Object.prototype.hasOwnProperty.call(r.votes, id)).length,
        totalAlive: aliveIds.length,
      },
      lastNightPublic: r.lastNightPublic,
      lastVotePublic: r.lastVotePublic,
      gameWillEnd: Boolean(r.pendingWinner),
      usedPairsCount: r.usedPairKeys.length,
    };

    // Host-only fields (only in Host Mode, NEVER sent to players or Hostless Creator)
    if (isHost) {
      base.hostNightMarks = r.hostNightMarks;
      if (r.phase !== 'LOBBY' && r.currentPair) {
        base.hostSecrets = {
          majorityWord: r.currentPair.majorityWord,
          minorityWord: r.currentPair.minorityWord,
          category: r.currentPair.cat,
          rolesById: Object.fromEntries(r.players.map((p) => [p.id, { role: p.role, word: p.word }])),
          lastNightSecret: r.lastNightSecret,
          liveVoteTally: this.computeLiveVoteTally(),
        };
      }
    }

    // Full Game Over reveal for everyone
    if (r.phase === 'GAME_OVER') {
      base.reveal = {
        winnerInfo: r.winnerInfo,
        majorityWord: r.currentPair ? r.currentPair.majorityWord : '',
        minorityWord: r.currentPair ? r.currentPair.minorityWord : '',
        category: r.currentPair ? r.currentPair.cat : '',
        players: r.players.map((p) => ({
          id: p.id,
          name: p.name,
          role: p.role,
          word: p.word,
          alive: p.alive,
          diedRound: p.diedRound,
          diedPhase: p.diedPhase,
        })),
        timeline: r.secretTimeline,
      };
    }

    return base;
  }

  computeLiveVoteTally() {
    const counts = {};
    let abstain = 0;
    for (const targetId of Object.values(this.room.votes)) {
      if (!targetId) abstain++;
      else counts[targetId] = (counts[targetId] || 0) + 1;
    }
    return { counts, abstain };
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Route /ws/:pin and /api/room/:pin/info to Durable Object
    const wsMatch = url.pathname.match(/^\/ws\/([A-Za-z0-9]{4,8})$/);
    if (wsMatch) {
      const pin = wsMatch[1].toUpperCase();
      const id = env.GAME_ROOM.idFromName(pin);
      const stub = env.GAME_ROOM.get(id);
      const forwardUrl = new URL(request.url);
      forwardUrl.searchParams.set('pin', pin);
      return stub.fetch(new Request(forwardUrl.toString(), request));
    }

    const infoMatch = url.pathname.match(/^\/api\/room\/([A-Za-z0-9]{4,8})\/info$/);
    if (infoMatch) {
      const pin = infoMatch[1].toUpperCase();
      const id = env.GAME_ROOM.idFromName(pin);
      const stub = env.GAME_ROOM.get(id);
      return stub.fetch(new Request(url.toString(), request));
    }

    // Serve Static Assets (index.html etc.) on the same origin
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response('Not Found', { status: 404 });
  },
};
