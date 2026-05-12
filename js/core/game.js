// ═══════════════════════════════════════════
// 末世召唤师 — 核心游戏引擎
// ═══════════════════════════════════════════

const Game = {
    // ── 游戏状态 ──
    state: 'title', // title, story, playing, battle, dialog, menu
    player: {
        name: '？？？',
        title: '觉醒者',
        level: 1,
        exp: 0,
        x: 5, y: 4,
        team: [],
        inventory: {},
        flags: {},
        quests: {},
        discoveredCreatures: new Set(),
        currentArea: 'ch1_classroom',
        day: 1,
        timePhase: 'day' // day, night, dawn, dusk
    },
    currentMap: null,
    battleState: null,
    dialogQueue: [],
    dialogCallback: null,
    choiceCallback: null,
    inputLocked: false,
    titleSelection: 0,
    messageLog: [],
    exploreMode: false, // false=遇怪模式, true=探索模式

    // ═══ 初始化 ═══
    init() {
        this.bindInput();
        this.bindMobileControls();
        this.renderTitle();
    },

    // ═══ 输入系统 ═══
    bindInput() {
        document.addEventListener('keydown', (e) => this.handleKey(e));
    },

    bindMobileControls() {
        // 虚拟按键
        document.querySelectorAll('[data-key]').forEach(btn => {
            const key = btn.dataset.key;
            btn.addEventListener('touchstart', (e) => { e.preventDefault(); this.handleKey({ key, preventDefault(){} }); });
            btn.addEventListener('mousedown', (e) => { e.preventDefault(); this.handleKey({ key, preventDefault(){} }); });
        });
        // 对话框/选择框/剧情 点击继续
        document.getElementById('dialog-overlay').addEventListener('click', () => { if(this.state==='dialog') this.showNextDialog(); });
        document.getElementById('choice-overlay').addEventListener('click', (e) => { /* handled by option click */ });
        document.getElementById('story-screen').addEventListener('click', () => { if(this.state==='story') { this.storyIndex++; this.showStoryLine(); } });
        document.getElementById('title-screen').addEventListener('click', () => { if(this.state==='title') { if(this.titleSelection===0) this.startNewGame(); else this.loadGame(); } });
        // 战斗菜单点击支持 - 修复鼠标点击
        document.getElementById('battle-menu').addEventListener('click', (e) => {
            if(this.state !== 'battle' || !this.battleState) return;
            // 主菜单
            const actionEl = e.target.closest('.battle-action');
            if(actionEl) {
                const idx = [...document.querySelectorAll('#battle-actions .battle-action')].indexOf(actionEl);
                if(idx>=0) { this.battleActionIdx=idx; this.handleBattleAction('enter'); return; }
            }
            // 技能菜单
            const skillEl = e.target.closest('.skill-slot');
            if(skillEl) {
                const slots = [...document.querySelectorAll('#skill-menu .skill-slot')];
                const idx = slots.indexOf(skillEl);
                if(idx>=0) { this.skillIdx=idx; this.handleBattleSkill('enter'); return; }
            }
            // 换兽菜单
            const swapEl = e.target.closest('.swap-creature');
            if(swapEl) {
                const idx = parseInt(swapEl.dataset.index);
                if(!isNaN(idx)) { this.swapIdx=idx; this.handleBattleSwap('enter'); return; }
            }
            const swapBack = e.target.closest('.swap-back');
            if(swapBack) { this.handleBattleSwap('escape'); return; }
            // 物品菜单
            const itemEl = e.target.closest('.item-slot');
            if(itemEl) {
                const slots = [...document.querySelectorAll('#item-menu .item-slot')];
                const idx = slots.indexOf(itemEl);
                if(idx>=0) { this.itemIdx=idx; this.handleBattleItem('enter'); return; }
            }
        });
    },

    handleKey(e) {
        if (this.inputLocked) return;
        const key = e.key.toLowerCase();

        switch (this.state) {
            case 'title': this.handleTitleInput(key, e); break;
            case 'story': this.handleStoryInput(key, e); break;
            case 'playing': this.handlePlayInput(key, e); break;
            case 'battle': this.handleBattleInput(key, e); break;
            case 'dialog': this.handleDialogInput(key, e); break;
            case 'choice': this.handleChoiceInput(key, e); break;
        }
    },

    // ═══ 标题画面 ═══
    handleTitleInput(key, e) {
        const items = document.querySelectorAll('.title-menu .menu-item');
        if (key === 'arrowup' || key === 'w') {
            this.titleSelection = Math.max(0, this.titleSelection - 1);
        } else if (key === 'arrowdown' || key === 's') {
            this.titleSelection = Math.min(items.length - 1, this.titleSelection + 1);
        } else if (key === 'enter' || key === 'e') {
            if (this.titleSelection === 0) {
                this.startNewGame();
            } else {
                this.loadGame();
            }
            return;
        }
        items.forEach((item, i) => {
            item.classList.toggle('selected', i === this.titleSelection);
            item.textContent = (i === this.titleSelection ? '▶ ' : '  ') + item.dataset.action.replace('new-game', '开始新游戏').replace('load-game', '继续游戏');
        });
    },

    renderTitle() {
        this.switchScreen('title-screen');
    },

    // ═══ 新游戏 ═══
    startNewGame() {
        this.player = {
            name: '？？？', title: '觉醒者', level: 1, exp: 0,
            x: 4, y: 4, team: [],
            inventory: { ...STARTER_ITEMS },
            flags: {}, quests: {},
            discoveredCreatures: new Set(),
            currentArea: 'ch1_tutorial',
            day: 1, timePhase: 'day'
        };
        // 直接进入剧情→教程空间
        this.playStory(STORY.prologue, () => {
            this.playStory(STORY.ch1_awakening, () => {
                this.player.name = '你';
                // 给初始任务
                this.player.quests.ch1_main = {
                    id: 'ch1_main', name: '第一章：觉醒', type: 'main',
                    desc: '完成新手教程，探索学校，找到出路。',
                    objectives: [
                        { id: 'tutorial', text: '完成新手教程并获得初始契约兽', done: false },
                        { id: 'explore', text: '探索学校各区域', done: false },
                        { id: 'boss', text: '击败校门BOSS：巨牙犬', done: false }
                    ]
                };
                this.enterGame('ch1_tutorial');
            });
        });
    },

    // ═══ 存档系统 ═══
    saveGame() {
        const data = {
            player: { ...this.player, team: this.player.team.map(c => ({...c})), discoveredCreatures: [...this.player.discoveredCreatures] },
            version: 1
        };
        localStorage.setItem('apocalypse_summoner_save', JSON.stringify(data));
        this.addMessage('游戏已保存。', 'system');
    },

    loadGame() {
        const raw = localStorage.getItem('apocalypse_summoner_save');
        if (!raw) { this.addMessage('没有找到存档。', 'system'); return; }
        try {
            const data = JSON.parse(raw);
            this.player = data.player;
            this.player.discoveredCreatures = new Set(data.player.discoveredCreatures || []);
            this.player.team.forEach(c => refreshCreatureStats(c));
            this.enterGame(this.player.currentArea);
        } catch (e) {
            this.addMessage('存档损坏。', 'system');
        }
    },

    // ═══ 屏幕切换 ═══
    switchScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const screen = document.getElementById(screenId);
        if (screen) screen.classList.add('active');
    },

    // ═══ 剧情系统 ═══
    storyIndex: 0,
    storyLines: [],
    storyCallback: null,

    playStory(lines, callback) {
        this.storyLines = lines;
        this.storyIndex = 0;
        this.storyCallback = callback;
        this.state = 'story';
        this.switchScreen('story-screen');
        this.showStoryLine();
    },

    showStoryLine() {
        if (this.storyIndex >= this.storyLines.length) {
            if (this.storyCallback) this.storyCallback();
            return;
        }
        const line = this.storyLines[this.storyIndex];
        const el = document.getElementById('story-text');
        el.innerHTML = '';
        el.className = 'story-text';
        if (line.type === 'emphasis') el.classList.add('emphasis');
        else if (line.type === 'dialogue') el.classList.add('dialogue');
        else if (line.type === 'system') el.classList.add('emphasis');
        else el.classList.add('narrator');

        if (line.speaker) {
            el.innerHTML = `<span style="color:var(--color-npc);font-weight:bold">【${line.speaker}】</span>\n`;
        }
        el.innerHTML += line.text.replace(/\n/g, '<br>');
    },

    handleStoryInput(key, e) {
        e.preventDefault();
        this.storyIndex++;
        this.showStoryLine();
    },

    // ═══ 进入游戏 ═══
    enterGame(areaId) {
        this.state = 'playing';
        this.switchScreen('game-screen');
        this.loadMap(areaId);
        this.updateHUD();
        this.renderMap();
        this.renderTeamPanel();
        this.renderQuestPanel();
    },

    // ═══ 地图系统 ═══
    loadMap(areaId) {
        const mapData = CHAPTER1_MAPS[areaId];
        if (!mapData) return;
        this.currentMap = mapData;
        this.player.currentArea = areaId;
        this.exploredAreas.add(areaId);

        // 触发进入事件
        if (mapData.events) {
            mapData.events.forEach(ev => {
                if (ev.trigger === 'enter' && !this.player.flags['event_done_' + ev.action]) {
                    if (this.checkCondition(ev.condition)) {
                        this.player.flags['event_done_' + ev.action] = true;
                        this.triggerEvent(ev.action);
                    }
                }
            });
        }

        // 设置退出方向提示
        this.updateExitHints();
    },

    updateExitHints() {
        if (!this.currentMap) return;
        const hints = [];
        const exits = Array.isArray(this.currentMap.exits) ? this.currentMap.exits : Object.values(this.currentMap.exits || {});
        for (const exit of exits) {
            if (!exit.door || !exit.target) continue;
            const targetMap = CHAPTER1_MAPS[exit.target];
            const door = exit.door;
            const map = this.currentMap;
            let dir = '';
            if (door[1] <= 0) dir = '↑北';
            else if (door[1] >= map.height - 1) dir = '↓南';
            else if (door[0] <= 0) dir = '←西';
            else if (door[0] >= map.width - 1) dir = '→东';
            else dir = '⊙';
            hints.push(`${dir}:${targetMap ? targetMap.name : exit.target}`);
        }
        const el = document.getElementById('map-exits');
        if (el) el.querySelector('.exit-hint').textContent = hints.length > 0 ? hints.join('  ') : '无出口';
    },

    // ═══ 渲染地图 ═══
    renderMap() {
        if (!this.currentMap) return;
        const grid = document.getElementById('map-grid');
        const map = this.currentMap;
        grid.innerHTML = '';
        grid.style.gridTemplateColumns = `repeat(${map.width}, var(--tile-size))`;
        grid.style.gridTemplateRows = `repeat(${map.height}, var(--tile-size))`;

        // 更新标题
        document.getElementById('map-title').textContent = `【${map.name}】`;
        document.getElementById('current-area').textContent = `【${map.name}】`;
        document.getElementById('map-coords').textContent = `坐标: (${this.player.x}, ${this.player.y})`;

        for (let y = 0; y < map.height; y++) {
            for (let x = 0; x < map.width; x++) {
                const tile = document.createElement('div');
                tile.className = 'tile';
                const tileChar = map.tiles[y] ? map.tiles[y][x] : '墙';
                const tileType = TILE_TYPES[tileChar] || TILE_TYPES['墙'];
                tile.classList.add(tileType.css);
                tile.dataset.x = x;
                tile.dataset.y = y;

                // 玩家
                if (x === this.player.x && y === this.player.y) {
                    tile.textContent = '你';
                    tile.classList.add('tile-player');
                }
                // NPC
                else if (map.npcs) {
                    const npc = map.npcs.find(n => n.x === x && n.y === y);
                    if (npc) {
                        tile.textContent = npc.sprite || npc.name.charAt(0);
                        tile.classList.add('tile-npc');
                    }
                }

                // 用辨识度高的符号替换纯文字
                if (!tile.textContent) {
                    const symbolMap = {
                        '草': '·', '废': '▓', '墙': '█', '路': '·',
                        '门': '口', '木': '♣', '水': '~', '箱': '宝',
                        '跑': '═', '桌': '桌', '椅': '·', '书': '册',
                        '器': '器', '台': '台', '梯': '梯', '花': '❀',
                        '安': '♥', '空': '·', '焰': '柱'
                    };
                    tile.textContent = symbolMap[tileChar] || tileChar;
                }

                // 宝箱/搜索点特殊标记
                if (tileChar === '箱') {
                    tile.classList.add('tile-item');
                }

                grid.appendChild(tile);
            }
        }

        this.renderMinimap();
    },

    // ═══ 小地图 ═══
    renderMinimap() {
        if (!this.currentMap) return;
        const el = document.getElementById('minimap');
        const map = this.currentMap;
        let lines = [];
        for (let y = 0; y < map.height; y++) {
            let line = '';
            for (let x = 0; x < map.width; x++) {
                const tileChar = map.tiles[y] ? map.tiles[y][x] : '墙';
                if (x === this.player.x && y === this.player.y) line += '◆';
                else if (tileChar === '墙') line += '█';
                else if (tileChar === '门') line += '口';
                else if (tileChar === '水') line += '≈';
                else line += '·';
            }
            lines.push(line);
        }
        el.textContent = lines.join('\n');
    },

    // ═══ 移动系统 ═══
    handlePlayInput(key, e) {
        let dx = 0, dy = 0;
        if (key === 'w' || key === 'arrowup') dy = -1;
        else if (key === 's' || key === 'arrowdown') dy = 1;
        else if (key === 'a' || key === 'arrowleft') dx = -1;
        else if (key === 'd' || key === 'arrowright') dx = 1;
        else if (key === 'e') { this.interact(); return; }
        else if (key === 'i') { this.showInventoryUI(); return; }
        else if (key === 'c') { this.showCreatureUI(); return; }
        else if (key === 'm') { this.toggleWorldMap(); return; }
        else if (key === 'f') { this.toggleExploreMode(); return; }
        else if (key === 'escape') { this.saveGame(); return; }

        if (dx !== 0 || dy !== 0) {
            this.movePlayer(dx, dy);
        }
    },

    movePlayer(dx, dy) {
        const newX = this.player.x + dx;
        const newY = this.player.y + dy;
        const map = this.currentMap;

        // 边界检查
        if (newX < 0 || newX >= map.width || newY < 0 || newY >= map.height) {
            this.checkExit(dx, dy);
            return;
        }

        // 可通行检查
        const tileChar = map.tiles[newY] ? map.tiles[newY][newX] : '墙';
        const tileType = TILE_TYPES[tileChar];
        if (!tileType || !tileType.walkable) {
            return;
        }

        this.player.x = newX;
        this.player.y = newY;
        document.getElementById('map-coords').textContent = `坐标: (${newX}, ${newY})`;
        this.renderMap();

        // 踩到门上时检查是否需要切换地图
        if (tileChar === '门') {
            const exits = Array.isArray(map.exits) ? map.exits : Object.values(map.exits || {});
            for (const exit of exits) {
                if (exit.door && exit.door[0] === newX && exit.door[1] === newY) {
                    const targetMap = CHAPTER1_MAPS[exit.target];
                    if (targetMap) {
                        this.loadMap(exit.target);
                        this.player.x = exit.sp ? exit.sp[0] : (targetMap.playerStart ? targetMap.playerStart.x : 1);
                        this.player.y = exit.sp ? exit.sp[1] : (targetMap.playerStart ? targetMap.playerStart.y : 1);
                        this.renderMap();
                        return;
                    }
                }
            }
        }

        // 踩到传送光柱时打开传送菜单
        if (tileChar === '焰') {
            this.addMessage('你触碰了传送光柱...', 'system');
            setTimeout(() => this.showTeleportMenu(), 300);
            return;
        }

        // 遇敌检查（探索模式下不遇怪）
        if (!this.exploreMode && map.encounters && map.encounters.rate > 0 && Math.random() < map.encounters.rate) {
            this.triggerWildEncounter();
        }

        // 事件检查（踩踏）
        if (map.events) {
            map.events.forEach(ev => {
                if (ev.trigger === 'step' && ev.x === newX && ev.y === newY) {
                    this.triggerEvent(ev.action);
                }
            });
        }

        // 安全区恢复
        if (tileType.isHeal) {
            this.healTeam();
        }
    },

    checkExit(dx, dy) {
        const map = this.currentMap;
        if (!map.exits) return;
        const exitX = this.player.x + dx;
        const exitY = this.player.y + dy;
        // 新出口格式：exits是数组，每项有door:[x,y], target, sp:[x,y]
        let matchedExit = null;
        const exits = Array.isArray(map.exits) ? map.exits : Object.values(map.exits);
        for (const exit of exits) {
            if (exit.door && exit.door[0] === exitX && exit.door[1] === exitY) {
                matchedExit = exit;
                break;
            }
        }
        if (!matchedExit) return;
        const targetMap = CHAPTER1_MAPS[matchedExit.target];
        if (!targetMap) return;
        this.loadMap(matchedExit.target);
        if (matchedExit.sp) {
            this.player.x = matchedExit.sp[0];
            this.player.y = matchedExit.sp[1];
        } else {
            this.player.x = targetMap.playerStart ? targetMap.playerStart.x : Math.floor(targetMap.width / 2);
            this.player.y = targetMap.playerStart ? targetMap.playerStart.y : Math.floor(targetMap.height / 2);
        }
        this.renderMap();
    },

    // ═══ 互动系统 ═══
    interact() {
        const map = this.currentMap;
        if (!map) return;

        // 检查相邻NPC
        const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0], [0, 0]];
        for (const [dx, dy] of dirs) {
            const cx = this.player.x + dx;
            const cy = this.player.y + dy;

            // NPC
            if (map.npcs) {
                const npc = map.npcs.find(n => n.x === cx && n.y === cy);
                if (npc) {
                    this.talkToNPC(npc);
                    return;
                }
            }

            // 宝箱
            const tileChar = map.tiles[cy] ? map.tiles[cy][cx] : null;
            if (tileChar === '箱') {
                this.searchTile(cx, cy);
                return;
            }

            // 可搜索废墟
            if (tileChar === '废' || tileChar === '花') {
                if (Math.random() < 0.3) {
                    this.searchTile(cx, cy);
                    return;
                }
            }
        }

        this.addMessage('这里没有什么可以互动的。', '');
    },

    talkToNPC(npc) {
        const dialogue = STORY.dialogues[npc.dialogue];
        if (dialogue) {
            this.playDialogSequence(dialogue);
        } else {
            this.playDialogSequence([{ speaker: npc.name, text: '...', type: 'dialogue' }]);
        }
    },

    searchTile(x, y) {
        const map = this.currentMap;
        // 检查预设物品
        if (map.items) {
            const item = map.items.find(i => i.x === x && i.y === y);
            if (item) {
                const itemData = ITEMS[item.id];
                if (itemData) {
                    this.addItem(item.id, item.count);
                    this.addMessage(`发现了 ${itemData.name} ×${item.count}！`, 'item');
                    map.items = map.items.filter(i => !(i.x === x && i.y === y));
                    map.tiles[y][x] = '路';
                    this.renderMap();
                    return;
                }
            }
        }
        // 宝箱随机掉落（装备系统）
        const tileChar = map.tiles[y] ? map.tiles[y][x] : null;
        if (tileChar === '箱') {
            const drop = rollChestDrop(this.player.currentArea);
            const itemData = ITEMS[drop.id];
            if (itemData) {
                this.addItem(drop.id, drop.count);
                const tag = itemData.type === 'equip' ? '【装备】' : '';
                this.addMessage(`打开了宝箱！${tag}获得了 ${itemData.name} ×${drop.count}！`, 'item');
                if (itemData.type === 'equip') this.addMessage(`  [${EQUIP_SLOTS[itemData.slot]}] ${itemData.desc}`, 'system');
            }
            map.tiles[y][x] = '路';
            this.renderMap();
            return;
        }
        // 废墟/花丛搜索
        if (Math.random() < 0.3) {
            const drops = [{id:'herb',count:1,w:40},{id:'berry',count:1,w:30},{id:'potion',count:1,w:20},{id:'antidote',count:1,w:10}];
            const tw = drops.reduce((s,d)=>s+d.w,0);
            let r = Math.random()*tw, found=drops[0];
            for(const d of drops){r-=d.w;if(r<=0){found=d;break;}}
            const itemData = ITEMS[found.id];
            this.addItem(found.id, found.count);
            this.addMessage(`搜索废墟发现了 ${itemData.name} ×${found.count}！`, 'item');
        } else {
            this.addMessage('搜索了一番，但什么也没找到。', '');
        }
    },

    // ═══ 道具系统 ═══
    addItem(itemId, count = 1) {
        this.player.inventory[itemId] = (this.player.inventory[itemId] || 0) + count;
    },

    removeItem(itemId, count = 1) {
        if (!this.player.inventory[itemId]) return false;
        this.player.inventory[itemId] -= count;
        if (this.player.inventory[itemId] <= 0) delete this.player.inventory[itemId];
        return true;
    },

    hasItem(itemId, count = 1) {
        return (this.player.inventory[itemId] || 0) >= count;
    },

    // ═══ 恢复 ═══
    healTeam() {
        let healed = false;
        this.player.team.forEach(c => {
            if (c.currentHP < c.maxHP) { c.currentHP = c.maxHP; healed = true; }
            c.status = null;
        });
        if (healed) {
            this.addMessage('你的契约兽在安全区完全恢复了！', 'heal');
            this.renderTeamPanel();
        }
    },

    // ═══ 对话系统 ═══
    playDialogSequence(lines, callback) {
        this.dialogQueue = [...lines];
        this.dialogCallback = callback;
        this.state = 'dialog';
        this.showNextDialog();
    },

    showNextDialog() {
        if (this.dialogQueue.length === 0) {
            document.getElementById('dialog-overlay').classList.add('hidden');
            this.state = 'playing';
            if (this.dialogCallback) this.dialogCallback();
            return;
        }

        const line = this.dialogQueue.shift();
        const overlay = document.getElementById('dialog-overlay');
        overlay.classList.remove('hidden');

        document.getElementById('dialog-speaker').textContent = line.speaker || '';
        document.getElementById('dialog-text').innerHTML = line.text.replace(/\n/g, '<br>');
    },

    handleDialogInput(key, e) {
        e.preventDefault();
        if (key === 'enter' || key === 'e' || key === ' ') {
            this.showNextDialog();
        }
    },

    // ═══ 选择系统 ═══
    showChoice(title, options, callback) {
        this.choiceCallback = callback;
        this.state = 'choice';
        this.choiceSelection = 0;

        const overlay = document.getElementById('choice-overlay');
        overlay.classList.remove('hidden');

        document.getElementById('choice-title').textContent = title;
        const container = document.getElementById('choice-options');
        container.innerHTML = '';

        options.forEach((opt, i) => {
            const div = document.createElement('div');
            div.className = 'choice-option' + (i === 0 ? ' selected' : '');
            div.innerHTML = `<strong>${opt.name}</strong><br><span style="font-size:12px;color:var(--text-secondary)">${opt.desc}</span>`;
            div.dataset.index = i;
            div.onclick = () => { this.choiceSelection = i; this.confirmChoice(); };
            container.appendChild(div);
        });
    },

    handleChoiceInput(key, e) {
        const opts = document.querySelectorAll('.choice-option');
        if (key === 'arrowup' || key === 'w') {
            this.choiceSelection = Math.max(0, this.choiceSelection - 1);
        } else if (key === 'arrowdown' || key === 's') {
            this.choiceSelection = Math.min(opts.length - 1, this.choiceSelection + 1);
        } else if (key === 'enter' || key === 'e') {
            this.confirmChoice();
            return;
        }
        opts.forEach((o, i) => o.classList.toggle('selected', i === this.choiceSelection));
    },

    confirmChoice() {
        document.getElementById('choice-overlay').classList.add('hidden');
        this.state = 'playing';
        if (this.choiceCallback) this.choiceCallback(this.choiceSelection);
    },

    // ═══ 事件系统 ═══
    triggerEvent(action) {
        switch (action) {
            case 'tutorial_start':
                this.playDialogSequence([
                    { speaker: '系统', text: '欢迎来到奇异空间。\n这是职业者系统的试炼之地。', type: 'system' },
                    { speaker: '系统', text: '作为召唤师，你需要选择第一位伙伴。', type: 'system' },
                ], () => {
                    const starterData = STORY.starter_choice;
                    this.showChoice(starterData.title, starterData.options, (choiceIdx) => {
                        const chosen = starterData.options[choiceIdx];
                        this.addStarterCreature(chosen.id);
                        this.player.flags.tutorial_done = true;
                        this.player.flags.ch1_awakening = true;
                        if (this.player.quests.ch1_main) {
                            this.player.quests.ch1_main.objectives.forEach(o => { if(o.id==='tutorial') o.done=true; });
                        }
                        this.playDialogSequence([
                            { speaker: '系统', text: `契约建立成功！${CREATURES[chosen.id].name}加入了你的队伍。`, type: 'system' },
                            { speaker: '系统', text: '【新手教学】\n▸ WASD移动  ▸ E键互动  ▸ M键地图\n▸ 战斗中点击技能攻击\n▸ 用契约卷轴捕捉野生变异兽\n▸ 走到「口」标记的门切换区域\n▸ ESC键保存游戏', type: 'system' },
                            { speaker: '系统', text: '前方的门通往「晨光中学」废墟。\n去探索吧！', type: 'system' },
                        ], () => { this.renderQuestPanel(); this.renderTeamPanel(); });
                    });
                });
                break;

            case 'ch1_classroom_awakening':
                this.playDialogSequence(STORY.ch1_awakening, () => {
                    this.player.flags.ch1_awakening = true;
                    this.updateHUD();
                });
                break;

            case 'ch1_playground_discovery':
                this.playDialogSequence(STORY.ch1_playground_discovery, () => {
                    const starterData = STORY.starter_choice;
                    this.showChoice(starterData.title, starterData.options, (choiceIdx) => {
                        const chosen = starterData.options[choiceIdx];
                        this.addStarterCreature(chosen.id);
                        this.playDialogSequence(STORY.ch1_after_starter, () => {
                            this.player.flags.ch1_playground_event = true;
                            // 添加任务
                            this.player.quests.ch1_explore = JSON.parse(JSON.stringify(STORY.quests.ch1_explore));
                            this.player.quests.ch1_catch = JSON.parse(JSON.stringify(STORY.quests.ch1_catch));
                            this.renderQuestPanel();
                            this.renderTeamPanel();
                        });
                    });
                });
                break;

            case 'ch1_boss_encounter':
                this.playDialogSequence(STORY.ch1_boss_encounter, () => {
                    const boss = createCreatureInstance('giant_fang_dog', 15);
                    refreshCreatureStats(boss);
                    boss.currentHP = boss.maxHP;
                    this.startBattle(boss, true);
                });
                break;

            case 'ch1_heal_zone':
                this.healTeam();
                break;

            case 'ch1_find_herb':
            case 'ch1_find_supplies':
            case 'ch1_find_scroll':
                // 物品已通过 searchTile 处理
                break;
        }
    },

    checkCondition(condition) {
        if (!condition) return true;
        if (condition.startsWith('!')) {
            return !this.player.flags[condition.substring(1)];
        }
        if (condition.includes('&&')) {
            return condition.split('&&').every(c => this.checkCondition(c.trim()));
        }
        return !!this.player.flags[condition];
    },

    // ═══ 召唤兽管理 ═══
    addStarterCreature(creatureId) {
        const creature = createCreatureInstance(creatureId, 5, { friendship: 100 });
        refreshCreatureStats(creature);
        creature.currentHP = creature.maxHP;
        this.player.team.push(creature);
        this.player.discoveredCreatures.add(creatureId);
        this.addMessage(`${creature.name} 加入了队伍！`, 'item');
    },

    // ═══ 野生遭遇 ═══
    triggerWildEncounter() {
        const map = this.currentMap;
        if (!map.encounters || !map.encounters.pool.length) return;
        if (this.player.team.length === 0) return;

        // 根据权重选择
        const totalWeight = map.encounters.pool.reduce((s, e) => s + e.weight, 0);
        let roll = Math.random() * totalWeight;
        let chosen = map.encounters.pool[0];
        for (const entry of map.encounters.pool) {
            roll -= entry.weight;
            if (roll <= 0) { chosen = entry; break; }
        }

        const level = chosen.levelMin + Math.floor(Math.random() * (chosen.levelMax - chosen.levelMin + 1));
        const wildCreature = createCreatureInstance(chosen.id, level, { isWild: true });
        refreshCreatureStats(wildCreature);
        wildCreature.currentHP = wildCreature.maxHP;

        this.player.discoveredCreatures.add(chosen.id);
        this.addMessage(`野生的 ${wildCreature.name} Lv.${wildCreature.level} 出现了！`, 'battle');
        this.startBattle(wildCreature, false);
    },

    // ═══ 双模式战斗系统 ═══
    // 速战：普通遭遇，无共鸣/突变，可收服
    // 共鸣战：Boss战，共鸣值+突变能量+阶段变化
    startBattle(enemyCreature, isBoss) {
        this.battleState = {
            enemy: enemyCreature,
            isBoss: isBoss,
            playerCreatureIdx: 0,
            turn: 0,
            phase: 'action',
            log: [],
            canCatch: !isBoss, // 普通战可收服，Boss战不可
            // ── 共鸣战专属 ──
            resonance: 50,      // 共鸣值 0-100
            mutationEnergy: 0,  // 突变能量 0-100
            mutationType: null, // 当前突变类型
            mutationTurns: 0,   // 突变剩余回合
            bossPhase: 0,       // Boss阶段 0/1/2
            phaseTriggered: [false, false, false],
        };

        // 确保出场的是活着的
        for (let i = 0; i < this.player.team.length; i++) {
            if (this.player.team[i].currentHP > 0) {
                this.battleState.playerCreatureIdx = i;
                break;
            }
        }

        this.state = 'battle';
        const overlay = document.getElementById('battle-overlay');
        overlay.classList.remove('hidden');
        this.renderBattle();
    },

    renderBattle() {
        const bs = this.battleState;
        if (!bs) return;
        const ally = this.player.team[bs.playerCreatureIdx];
        const enemy = bs.enemy;

        // 加载立绘图片
        const enemyImg = document.getElementById('enemy-sprite-img');
        const allyImg = document.getElementById('ally-sprite-img');
        ImageLoader.load('creatures', enemy.id).then(img => {
            enemyImg.src = img ? img.src : '';
        });
        ImageLoader.load('creatures', ally.id).then(img => {
            allyImg.src = img ? img.src : '';
        });

        // 敌方
        document.getElementById('enemy-name').textContent = enemy.name;
        document.getElementById('enemy-level').textContent = `Lv.${enemy.level}`;
        const enemyTypeEl = document.getElementById('enemy-type');
        enemyTypeEl.textContent = enemy.types.map(t => TYPE_NAMES[t] || t).join('/');
        enemyTypeEl.className = 'creature-type type-' + enemy.types[0];
        this.updateHPBar('enemy-hp-bar', 'enemy-hp-text', enemy.currentHP, enemy.maxHP);
        this.updateStatusDisplay('enemy-status', enemy);

        // 己方
        document.getElementById('ally-name').textContent = ally.name;
        document.getElementById('ally-level').textContent = `Lv.${ally.level}`;
        const allyTypeEl = document.getElementById('ally-type');
        allyTypeEl.textContent = ally.types.map(t => TYPE_NAMES[t] || t).join('/');
        allyTypeEl.className = 'creature-type type-' + ally.types[0];
        this.updateHPBar('ally-hp-bar', 'ally-hp-text', ally.currentHP, ally.maxHP);
        this.updateStatusDisplay('ally-status', ally);

        // EXP条
        const expNeeded = getExpForLevel(ally.level + 1) - getExpForLevel(ally.level);
        const expCurrent = ally.exp;
        const expPercent = Math.min(100, (expCurrent / expNeeded) * 100);
        document.getElementById('ally-exp-bar').style.width = expPercent + '%';

        // 战斗日志
        const logEl = document.getElementById('battle-log');
        logEl.innerHTML = bs.log.slice(-8).map(l => `<div class="battle-log-line ${l.cls || ''}">${l.text}</div>`).join('');
        logEl.scrollTop = logEl.scrollHeight;

        // 显示主菜单
        this.showBattleMainMenu();
    },

    updateHPBar(barId, textId, current, max) {
        const percent = Math.max(0, (current / max) * 100);
        const bar = document.getElementById(barId);
        bar.style.width = percent + '%';
        bar.className = 'hp-bar' + (percent < 20 ? ' hp-low' : percent < 50 ? ' hp-medium' : '');
        document.getElementById(textId).textContent = `${Math.max(0, current)} / ${max}`;
    },

    updateStatusDisplay(elId, creature) {
        const el = document.getElementById(elId);
        if (creature.status) {
            const statusNames = { burn: '灼伤', poison: '中毒', paralyze: '麻痹', freeze: '冰冻', sleep: '睡眠', toxic: '剧毒', confuse: '混乱' };
            el.innerHTML = `<span class="status-effect status-${creature.status}">${statusNames[creature.status] || creature.status}</span>`;
        } else {
            el.innerHTML = '';
        }
    },

    showBattleMainMenu() {
        document.getElementById('battle-actions').classList.remove('hidden');
        document.getElementById('skill-menu').classList.add('hidden');
        document.getElementById('swap-menu').classList.add('hidden');
        document.getElementById('item-menu').classList.add('hidden');
        this.battleState.phase = 'action';
    },

    handleBattleInput(key, e) {
        const bs = this.battleState;
        if (!bs) return;
        e.preventDefault();

        switch (bs.phase) {
            case 'action': this.handleBattleAction(key); break;
            case 'skill': this.handleBattleSkill(key); break;
            case 'swap': this.handleBattleSwap(key); break;
            case 'item': this.handleBattleItem(key); break;
        }
    },

    // ── 战斗主菜单 ──
    battleActionIdx: 0,
    handleBattleAction(key) {
        const actions = ['fight', 'bag', 'swap', 'flee'];
        if (key === 'arrowup' || key === 'w') this.battleActionIdx = Math.max(0, this.battleActionIdx - 2);
        else if (key === 'arrowdown' || key === 's') this.battleActionIdx = Math.min(2, this.battleActionIdx + 2);
        else if (key === 'arrowleft' || key === 'a') this.battleActionIdx = this.battleActionIdx % 2 === 0 ? this.battleActionIdx : this.battleActionIdx - 1;
        else if (key === 'arrowright' || key === 'd') this.battleActionIdx = this.battleActionIdx % 2 === 1 ? this.battleActionIdx : this.battleActionIdx + 1;
        else if (key === 'enter' || key === 'e') {
            const action = actions[this.battleActionIdx];
            if (action === 'fight') this.showSkillMenu();
            else if (action === 'bag') this.showItemMenu();
            else if (action === 'swap') this.showSwapMenu();
            else if (action === 'flee') this.tryFlee();
            return;
        }

        const els = document.querySelectorAll('#battle-actions .battle-action');
        els.forEach((el, i) => el.classList.toggle('selected', i === this.battleActionIdx));
    },

    // ── 技能菜单 ──
    skillIdx: 0,
    showSkillMenu() {
        const ally = this.player.team[this.battleState.playerCreatureIdx];
        const menu = document.getElementById('skill-menu');
        menu.classList.remove('hidden');
        document.getElementById('battle-actions').classList.add('hidden');
        menu.innerHTML = '';
        this.skillIdx = 0;

        ally.skills.forEach((sid, i) => {
            const skill = SKILLS[sid];
            if (!skill) return;
            const div = document.createElement('div');
            div.className = 'skill-slot' + (i === 0 ? ' selected' : '');
            const typeColor = getTypeColor(skill.type);
            div.innerHTML = `
                <div class="skill-name" style="color:${typeColor}">${skill.name}</div>
                <div class="skill-info">
                    <span class="skill-type-badge type-${skill.type}">${TYPE_NAMES[skill.type] || skill.type}</span>
                    <span>${skill.power > 0 ? '威力' + skill.power : '变化'}</span>
                    <span>${skill.category === 'physical' ? '物攻' : skill.category === 'special' ? '特攻' : '变化'}</span>
                </div>`;
            menu.appendChild(div);
        });

        // 返回
        const back = document.createElement('div');
        back.className = 'skill-slot';
        back.innerHTML = '<div class="skill-name" style="color:var(--text-secondary)">← 返回</div>';
        back.dataset.back = 'true';
        menu.appendChild(back);

        this.battleState.phase = 'skill';
    },

    handleBattleSkill(key) {
        const ally = this.player.team[this.battleState.playerCreatureIdx];
        const totalSkills = ally.skills.length + (this.battleState.canCatch ? 1 : 0) + 1; // +1 for back
        if (key === 'arrowup' || key === 'w') this.skillIdx = Math.max(0, this.skillIdx - 2);
        else if (key === 'arrowdown' || key === 's') this.skillIdx = Math.min(totalSkills - 1, this.skillIdx + 2);
        else if (key === 'arrowleft' || key === 'a') this.skillIdx = this.skillIdx % 2 === 0 ? this.skillIdx : this.skillIdx - 1;
        else if (key === 'arrowright' || key === 'd') this.skillIdx = this.skillIdx % 2 === 1 ? this.skillIdx : this.skillIdx + 1;
        else if (key === 'escape' || key === 'q') { this.showBattleMainMenu(); return; }
        else if (key === 'enter' || key === 'e') {
            const slots = document.querySelectorAll('#skill-menu .skill-slot');
            const selected = slots[this.skillIdx];
            if (selected && selected.dataset.back) { this.showBattleMainMenu(); return; }
            if (selected && selected.dataset.catch) { this.attemptCapture(); return; }
            if (this.skillIdx < ally.skills.length) {
                this.executeBattleTurn(ally.skills[this.skillIdx]);
            }
            return;
        }

        const els = document.querySelectorAll('#skill-menu .skill-slot');
        els.forEach((el, i) => el.classList.toggle('selected', i === this.skillIdx));
    },

    // ── 换兽菜单 ──
    swapIdx: 0,
    showSwapMenu() {
        const menu = document.getElementById('swap-menu');
        menu.classList.remove('hidden');
        document.getElementById('battle-actions').classList.add('hidden');
        menu.innerHTML = '';
        this.swapIdx = -1;

        this.player.team.forEach((c, i) => {
            if (i === this.battleState.playerCreatureIdx) return;
            if (this.swapIdx === -1) this.swapIdx = i;
            const div = document.createElement('div');
            div.className = 'swap-creature' + (c.currentHP <= 0 ? ' fainted' : '');
            const hpPercent = Math.max(0, (c.currentHP / c.maxHP) * 100);
            div.innerHTML = `
                <span class="swap-creature-name">${c.name}</span>
                <span class="swap-creature-level">Lv.${c.level}</span>
                <div class="swap-creature-hp">
                    <div style="height:6px;background:var(--bg-primary);border-radius:3px;overflow:hidden">
                        <div style="height:100%;width:${hpPercent}%;background:${hpPercent < 20 ? 'var(--hp-red)' : 'var(--hp-green)'};border-radius:3px"></div>
                    </div>
                </div>`;
            div.dataset.index = i;
            menu.appendChild(div);
        });

        const back = document.createElement('div');
        back.className = 'swap-back';
        back.textContent = '← 返回';
        back.dataset.back = 'true';
        menu.appendChild(back);

        this.battleState.phase = 'swap';
    },

    handleBattleSwap(key) {
        const aliveIndices = [];
        this.player.team.forEach((c, i) => {
            if (i !== this.battleState.playerCreatureIdx) aliveIndices.push(i);
        });

        if (key === 'escape' || key === 'q') { this.showBattleMainMenu(); return; }
        if (key === 'enter' || key === 'e') {
            if (this.swapIdx >= 0 && this.player.team[this.swapIdx] && this.player.team[this.swapIdx].currentHP > 0) {
                this.executeBattleTurn(null, this.swapIdx);
            }
            return;
        }
        if (key === 'arrowup' || key === 'w') {
            const currentIdxPos = aliveIndices.indexOf(this.swapIdx);
            this.swapIdx = aliveIndices[Math.max(0, currentIdxPos - 1)];
        }
        if (key === 'arrowdown' || key === 's') {
            const currentIdxPos = aliveIndices.indexOf(this.swapIdx);
            this.swapIdx = aliveIndices[Math.min(aliveIndices.length - 1, currentIdxPos + 1)];
        }
    },

    // ── 物品菜单 ──
    itemIdx: 0,
    showItemMenu() {
        const menu = document.getElementById('item-menu');
        menu.classList.remove('hidden');
        document.getElementById('battle-actions').classList.add('hidden');
        menu.innerHTML = '';
        this.itemIdx = 0;

        const usableItems = Object.entries(this.player.inventory).filter(([id, count]) => {
            const item = ITEMS[id];
            return item && (item.type === 'heal_hp' || item.type === 'heal_full' || item.type === 'revive' || item.type === 'status_heal' || item.type === 'capture');
        });

        usableItems.forEach(([id, count], i) => {
            const item = ITEMS[id];
            const div = document.createElement('div');
            div.className = 'item-slot' + (i === 0 ? ' selected' : '');
            div.innerHTML = `<span class="inventory-item-icon">${item.icon}</span>
                <span class="item-name">${item.name}</span>
                <span class="item-count">×${count}</span>`;
            div.dataset.itemId = id;
            menu.appendChild(div);
        });

        const back = document.createElement('div');
        back.className = 'swap-back';
        back.textContent = '← 返回';
        back.dataset.back = 'true';
        menu.appendChild(back);

        this.battleState.phase = 'item';
    },

    handleBattleItem(key) {
        const usableItems = Object.entries(this.player.inventory).filter(([id, count]) => {
            const item = ITEMS[id];
            return item && (item.type === 'heal_hp' || item.type === 'heal_full' || item.type === 'revive' || item.type === 'status_heal' || item.type === 'capture');
        });

        if (key === 'escape' || key === 'q') { this.showBattleMainMenu(); return; }
        if (key === 'arrowup' || key === 'w') this.itemIdx = Math.max(0, this.itemIdx - 1);
        if (key === 'arrowdown' || key === 's') this.itemIdx = Math.min(usableItems.length - 1, this.itemIdx + 1);
        if (key === 'enter' || key === 'e') {
            if (this.itemIdx < usableItems.length) {
                const [itemId] = usableItems[this.itemIdx];
                this.useBattleItem(itemId);
            }
            return;
        }

        const els = document.querySelectorAll('#item-menu .item-slot');
        els.forEach((el, i) => el.classList.toggle('selected', i === this.itemIdx));
    },

    useBattleItem(itemId) {
        const item = ITEMS[itemId];
        if (!item) return;
        const ally = this.player.team[this.battleState.playerCreatureIdx];

        if (item.type === 'heal_hp') {
            const healed = Math.min(item.healAmount, ally.maxHP - ally.currentHP);
            ally.currentHP += healed;
            this.battleState.log.push({ text: `使用了${item.name}！${ally.name}恢复了${healed}HP！`, cls: 'battle-log-heal' });
            this.removeItem(itemId);
            this.endBattleTurn();
        } else if (item.type === 'heal_full') {
            ally.currentHP = ally.maxHP;
            ally.status = null;
            this.battleState.log.push({ text: `使用了${item.name}！${ally.name}完全恢复了！`, cls: 'battle-log-heal' });
            this.removeItem(itemId);
            this.endBattleTurn();
        } else if (item.type === 'capture') {
            this.attemptCapture(itemId);
        }
    },

    // ── 尝试逃跑 ──
    tryFlee() {
        const ally = this.player.team[this.battleState.playerCreatureIdx];
        const enemy = this.battleState.enemy;
        if (this.battleState.isBoss) {
            this.battleState.log.push({ text: '无法从BOSS战中逃跑！', cls: 'battle-log-miss' });
            this.endBattleTurn();
            return;
        }
        const fleeChance = (ally.stats.spe / enemy.stats.spe) * 0.5 + 0.25;
        if (Math.random() < fleeChance) {
            this.battleState.log.push({ text: '成功逃跑了！', cls: '' });
            this.renderBattle();
            setTimeout(() => this.endBattle(false), 800);
        } else {
            this.battleState.log.push({ text: '逃跑失败！', cls: 'battle-log-miss' });
            this.endBattleTurn();
        }
    },

    // ── 尝试捕捉 ──
    attemptCapture(scrollId) {
        scrollId = scrollId || 'contract_scroll';
        if (!this.hasItem(scrollId)) {
            this.battleState.log.push({ text: '没有契约卷轴了！', cls: 'battle-log-miss' });
            this.renderBattle();
            return;
        }

        const enemy = this.battleState.enemy;
        const template = CREATURES[enemy.id];
        const scrollItem = ITEMS[scrollId];
        const bonus = scrollItem ? scrollItem.catchBonus : 1.0;

        // 捕捉率公式
        const statusMod = enemy.status === 'sleep' || enemy.status === 'freeze' ? 2.5 :
                          enemy.status ? 1.5 : 1.0;
        const hpFactor = (enemy.maxHP - enemy.currentHP) / enemy.maxHP;
        const baseCatch = (template.catchRate || 45);
        const catchScore = (baseCatch / 100) * (0.3 + hpFactor * 0.7) * statusMod * bonus;
        const shakeChance = Math.min(0.95, Math.max(0.2, catchScore));

        this.removeItem(scrollId);
        this.battleState.log.push({ text: `使用了${ITEMS[scrollId]?.name || '契约卷轴'}！`, cls: 'battle-log-capture' });

        // 3次摇动判定
        let shakes = 0;
        for (let i = 0; i < 3; i++) {
            if (Math.random() < shakeChance) shakes++;
            else break;
        }

        const captured = shakes >= 3;
        setTimeout(() => {
            if (captured) {
                if (this.player.team.length < 6) {
                    enemy.isWild = false;
                    this.player.team.push(enemy);
                    this.battleState.log.push({ text: `契约成功！${enemy.name}成为了你的伙伴！`, cls: 'battle-log-capture' });
                    this.player.discoveredCreatures.add(enemy.id);
                    // 完成捕捉任务
                    if (this.player.quests.ch1_catch) {
                        this.player.quests.ch1_catch.objectives.forEach(o => { if (o.id === 'catch_first') o.done = true; });
                        this.renderQuestPanel();
                    }
                    this.renderBattle();
                    setTimeout(() => this.endBattle(true), 1000);
                } else {
                    this.battleState.log.push({ text: '队伍已满（最多6只）！无法再契约更多变异兽。', cls: 'battle-log-miss' });
                    enemy.isWild = false;
                    this.renderBattle();
                    setTimeout(() => this.endBattle(true), 1000);
                }
            } else {
                this.battleState.log.push({ text: `${shakes}次摇动后...契约失败了！`, cls: 'battle-log-miss' });
                this.renderBattle();
                this.endBattleTurn();
            }
        }, 500);
    },

    // ── 执行战斗回合 ──
    executeBattleTurn(skillId, swapIdx) {
        const ally = this.player.team[this.battleState.playerCreatureIdx];
        const enemy = this.battleState.enemy;
        this.battleState.turn++;

        // 换兽
        if (swapIdx !== undefined && swapIdx !== null) {
            this.battleState.log.push({ text: `回来吧，${ally.name}！`, cls: '' });
            this.battleState.playerCreatureIdx = swapIdx;
            const newAlly = this.player.team[swapIdx];
            this.battleState.log.push({ text: `去吧，${newAlly.name}！`, cls: '' });
            this.renderBattle();
            // 敌方行动
            setTimeout(() => this.enemyTurn(), 500);
            return;
        }

        const skill = SKILLS[skillId];
        if (!skill) return;

        // 速度决定顺序（技能无消耗限制，设计文档速战模式）
        const allyGoesFirst = ally.stats.spe >= enemy.stats.spe;

        if (allyGoesFirst) {
            this.executeSkillAttack(ally, enemy, skill, true);
            if (enemy.currentHP > 0) {
                setTimeout(() => this.enemyTurn(), 600);
            } else {
                setTimeout(() => this.onEnemyFaint(), 600);
            }
        } else {
            this.enemyTurn();
            if (ally.currentHP > 0) {
                setTimeout(() => {
                    this.executeSkillAttack(ally, enemy, skill, true);
                    if (enemy.currentHP <= 0) setTimeout(() => this.onEnemyFaint(), 600);
                    else this.renderBattle();
                }, 600);
            }
        }
    },

    executeSkillAttack(attacker, defender, skill, isPlayer) {
        const name = isPlayer ? attacker.name : `野生${attacker.name}`;
        this.battleState.log.push({ text: `${name}使用了${skill.name}！`, cls: '' });

        // 命中判定
        if (Math.random() * 100 > skill.accuracy) {
            this.battleState.log.push({ text: '但是没有命中！', cls: 'battle-log-miss' });
            this.renderBattle();
            return 0;
        }

        if (skill.power === 0) {
            // 变化技能
            this.applySkillEffect(skill, attacker, defender, isPlayer);
            this.renderBattle();
            return 0;
        }

        // 伤害计算
        const isPhysical = skill.category === 'physical';
        const atkStat = isPhysical ? attacker.stats.atk : attacker.stats.spa;
        const defStat = isPhysical ? defender.stats.def : defender.stats.spd;

        let damage = Math.floor(((2 * attacker.level / 5 + 2) * skill.power * (atkStat / Math.max(1, defStat))) / 50 + 2);

        // 属性克制
        const effectiveness = getTypeEffectiveness(skill.type, defender.types);
        damage = Math.floor(damage * effectiveness);

        // STAB
        const stab = getStabBonus(skill.type, attacker.types);
        damage = Math.floor(damage * stab);

        // 暴击
        const critChance = 6.25; // 1/16
        const isCrit = Math.random() * 100 < critChance;
        if (isCrit) damage = Math.floor(damage * 1.5);

        // 随机
        damage = Math.floor(damage * (0.85 + Math.random() * 0.15));
        damage = Math.max(1, damage);

        defender.currentHP = Math.max(0, defender.currentHP - damage);

        // 效果提示
        if (isCrit) this.battleState.log.push({ text: '暴击！', cls: 'battle-log-critical' });
        if (effectiveness > 1) this.battleState.log.push({ text: '效果拔群！', cls: 'battle-log-damage' });
        else if (effectiveness < 1 && effectiveness > 0) this.battleState.log.push({ text: '效果不太好...', cls: 'battle-log-miss' });
        else if (effectiveness === 0) this.battleState.log.push({ text: '完全无效！', cls: 'battle-log-miss' });

        this.battleState.log.push({ text: `造成了${damage}点伤害！`, cls: 'battle-log-damage' });

        // 特效
        this.applySkillEffect(skill, attacker, defender, isPlayer);

        this.renderBattle();
        return damage;
    },

    applySkillEffect(skill, attacker, defender, isPlayer) {
        if (!skill.effect) return;
        const eff = skill.effect;
        const target = eff.target === 'self' ? attacker : defender;

        switch (eff.type) {
            case 'burn':
                if (Math.random() * 100 < (eff.chance || 0)) {
                    if (!defender.status) { defender.status = 'burn'; this.battleState.log.push({ text: `${defender.name}被灼伤了！`, cls: 'battle-log-effect' }); }
                }
                break;
            case 'poison':
                if (Math.random() * 100 < (eff.chance || 0)) {
                    if (!defender.status) { defender.status = 'poison'; this.battleState.log.push({ text: `${defender.name}中毒了！`, cls: 'battle-log-effect' }); }
                }
                break;
            case 'paralyze':
                if (Math.random() * 100 < (eff.chance || 0)) {
                    if (!defender.status) { defender.status = 'paralyze'; this.battleState.log.push({ text: `${defender.name}麻痹了！`, cls: 'battle-log-effect' }); }
                }
                break;
            case 'freeze':
                if (Math.random() * 100 < (eff.chance || 0)) {
                    if (!defender.status) { defender.status = 'freeze'; this.battleState.log.push({ text: `${defender.name}被冰冻了！`, cls: 'battle-log-effect' }); }
                }
                break;
        }
    },

    enemyTurn() {
        const enemy = this.battleState.enemy;
        const bs = this.battleState;
        const ally = this.player.team[bs.playerCreatureIdx];

        if (enemy.currentHP <= 0) { this.onEnemyFaint(); return; }
        if (ally.currentHP <= 0) { this.onAllyFaint(); return; }

        // ═══ Boss共鸣战：阶段变化+突变能量+共鸣值 ═══
        if (bs.isBoss) {
            const hpPercent = (enemy.currentHP / enemy.maxHP) * 100;
            // 阶段变化：70%/40%/10%
            if (hpPercent <= 10 && !bs.phaseTriggered[2]) {
                bs.phaseTriggered[2] = true; bs.bossPhase = 2;
                bs.log.push({ text: `${enemy.name}进入了最终阶段！毁灭之力觉醒！`, cls: 'battle-log-critical' });
                enemy.stats.atk = Math.floor(enemy.stats.atk * 1.5);
                enemy.stats.spa = Math.floor(enemy.stats.spa * 1.5);
            } else if (hpPercent <= 40 && !bs.phaseTriggered[1]) {
                bs.phaseTriggered[1] = true; bs.bossPhase = 1;
                bs.log.push({ text: `${enemy.name}暴走了！属性全面提升！`, cls: 'battle-log-effect' });
                enemy.stats.atk = Math.floor(enemy.stats.atk * 1.3);
                enemy.stats.def = Math.floor(enemy.stats.def * 1.2);
            } else if (hpPercent <= 70 && !bs.phaseTriggered[0]) {
                bs.phaseTriggered[0] = true;
                bs.log.push({ text: `${enemy.name}感受到了威胁...`, cls: '' });
            }

            // 突变能量：Boss受到伤害+5/回合
            bs.mutationEnergy = Math.min(100, bs.mutationEnergy + 5);
            // 共鸣值波动
            bs.resonance = Math.max(0, Math.min(100, bs.resonance + (Math.random() > 0.5 ? 3 : -2)));

            // 突变触发
            if (bs.mutationEnergy >= 100 && !bs.mutationType) {
                const mutations = [
                    { type: '狂暴', msg: `${enemy.name}发生了狂暴突变！攻击力翻倍！`, stat: 'atk', mult: 2 },
                    { type: '适应', msg: `${enemy.name}发生了适应突变！防御翻倍，持续回血！`, stat: 'def', mult: 2 },
                    { type: '异化', msg: `${enemy.name}发生了异化突变！速度翻倍，必定暴击！`, stat: 'spe', mult: 2 },
                ];
                const m = mutations[Math.floor(Math.random() * mutations.length)];
                bs.mutationType = m.type;
                bs.mutationTurns = 5;
                bs.mutationEnergy = 0;
                enemy.stats[m.stat] = Math.floor(enemy.stats[m.stat] * m.mult);
                bs.log.push({ text: m.msg, cls: 'battle-log-critical' });
            }

            // 突变持续效果
            if (bs.mutationType) {
                bs.mutationTurns--;
                if (bs.mutationType === '适应') {
                    const regen = Math.floor(enemy.maxHP * 0.08);
                    enemy.currentHP = Math.min(enemy.maxHP, enemy.currentHP + regen);
                    bs.log.push({ text: `[适应] ${enemy.name}恢复了${regen}HP`, cls: 'battle-log-heal' });
                }
                if (bs.mutationTurns <= 0) {
                    bs.log.push({ text: `${enemy.name}的${bs.mutationType}突变消退了。`, cls: '' });
                    bs.mutationType = null;
                }
            }
        }

        // AI选技能
        const availableSkills = enemy.skills.filter(sid => {
            const s = SKILLS[sid];
            return s && s.power > 0;
        });
        const hpRatio = enemy.currentHP / enemy.maxHP;
        let skillId;
        if (hpRatio < 0.3 && availableSkills.length > 0) {
            skillId = availableSkills.reduce((best, sid) => (SKILLS[sid].power > SKILLS[best].power) ? sid : best, availableSkills[0]);
        } else {
            skillId = availableSkills.length > 0 ? availableSkills[Math.floor(Math.random() * availableSkills.length)] : enemy.skills[0];
        }

        const skill = SKILLS[skillId];
        if (skill) {
            // 狂暴突变：必定暴击
            if (bs.mutationType === '异化') {
                this.executeSkillAttack(enemy, ally, skill, false, true); // forceCrit
            } else {
                this.executeSkillAttack(enemy, ally, skill, false);
            }
        }

        if (ally.currentHP <= 0) {
            setTimeout(() => this.onAllyFaint(), 500);
        } else {
            this.endBattleTurn();
        }
    },

    endBattleTurn() {
        // 状态效果伤害
        this.applyStatusDamage(this.player.team[this.battleState.playerCreatureIdx]);
        this.applyStatusDamage(this.battleState.enemy);

        this.renderBattle();
    },

    applyStatusDamage(creature) {
        if (!creature.status) return;
        if (creature.status === 'burn') {
            const dmg = Math.max(1, Math.floor(creature.maxHP / 16));
            creature.currentHP = Math.max(1, creature.currentHP - dmg);
        } else if (creature.status === 'poison') {
            const dmg = Math.max(1, Math.floor(creature.maxHP / 8));
            creature.currentHP = Math.max(1, creature.currentHP - dmg);
        }
    },

    onEnemyFaint() {
        const enemy = this.battleState.enemy;
        const ally = this.player.team[this.battleState.playerCreatureIdx];
        this.battleState.log.push({ text: `野生${enemy.name}倒下了！`, cls: 'battle-log-damage' });

        // 经验
        const template = CREATURES[enemy.id];
        const expGain = Math.floor((template.baseExp * enemy.level) / 5);
        ally.exp += expGain;
        this.battleState.log.push({ text: `${ally.name}获得了${expGain}点经验值！`, cls: 'battle-log-levelup' });

        // 检查升级
        this.checkLevelUp(ally);

        // 亲密度
        ally.friendship = Math.min(255, (ally.friendship || 50) + 1);

        this.renderBattle();

        if (this.battleState.isBoss) {
            setTimeout(() => {
                this.player.flags.ch1_boss = true;
                this.playDialogSequence(STORY.ch1_boss_victory, () => {
                    this.endBattle(true);
                });
            }, 1500);
        } else {
            setTimeout(() => this.endBattle(true), 1500);
        }
    },

    onAllyFaint() {
        const ally = this.player.team[this.battleState.playerCreatureIdx];
        this.battleState.log.push({ text: `${ally.name}倒下了！`, cls: 'battle-log-damage' });
        ally.friendship = Math.max(0, (ally.friendship || 50) - 5);

        // 找下一只活着的
        const nextIdx = this.player.team.findIndex((c, i) => i !== this.battleState.playerCreatureIdx && c.currentHP > 0);
        if (nextIdx >= 0) {
            this.battleState.log.push({ text: `需要换一只契约兽！`, cls: 'battle-log-effect' });
            this.renderBattle();
            setTimeout(() => this.showSwapMenu(), 500);
        } else {
            // 全灭
            this.battleState.log.push({ text: '所有契约兽都倒下了...', cls: 'battle-log-damage' });
            this.renderBattle();
            setTimeout(() => {
                this.addMessage('你失去了意识...醒来后发现自己在安全区。', 'battle');
                this.healTeam();
                this.endBattle(false);
            }, 1500);
        }
    },

    checkLevelUp(creature) {
        const expNeeded = getExpForLevel(creature.level + 1) - getExpForLevel(creature.level);
        while (creature.exp >= expNeeded && creature.level < 100) {
            creature.exp -= expNeeded;
            creature.level++;
            const oldMaxHP = creature.maxHP;
            refreshCreatureStats(creature);
            const hpGain = creature.maxHP - oldMaxHP;
            creature.currentHP += hpGain;

            this.battleState.log.push({ text: `${creature.name}升级到了Lv.${creature.level}！`, cls: 'battle-log-levelup' });

            // 学习新技能
            const template = CREATURES[creature.id];
            if (template.learnset[creature.level]) {
                template.learnset[creature.level].forEach(sid => {
                    if (!creature.skills.includes(sid)) {
                        if (creature.skills.length < 4) {
                            creature.skills.push(sid);
                            creature.skillPP[sid] = SKILLS[sid].pp;
                            this.battleState.log.push({ text: `${creature.name}学会了${SKILLS[sid].name}！`, cls: 'battle-log-levelup' });
                        }
                    }
                });
            }

            // 检查进化
            this.checkEvolution(creature);
        }
    },

    checkEvolution(creature) {
        const template = CREATURES[creature.id];
        if (!template || !template.evolves) return;

        for (const evo of template.evolves) {
            if (evo.method === 'level' && creature.level >= evo.value) {
                this.evolveCreature(creature, evo.to);
                break;
            } else if (evo.method === 'friendship' && (creature.friendship || 0) >= evo.value) {
                this.evolveCreature(creature, evo.to);
                break;
            }
        }
    },

    evolveCreature(creature, newId) {
        const newTemplate = CREATURES[newId];
        if (!newTemplate) return;

        const oldName = creature.name;
        creature.id = newId;
        creature.name = newTemplate.name;
        creature.types = [...newTemplate.types];
        creature.ability = newTemplate.abilities[0];

        // 学习进化后的新技能
        for (const [lvl, skillIds] of Object.entries(newTemplate.learnset)) {
            if (parseInt(lvl) <= creature.level) {
                skillIds.forEach(sid => {
                    if (!creature.skills.includes(sid) && creature.skills.length < 4) {
                        creature.skills.push(sid);
                        creature.skillPP[sid] = SKILLS[sid] ? SKILLS[sid].pp : 10;
                    }
                });
            }
        }
        creature.skills = creature.skills.slice(-4);

        refreshCreatureStats(creature);
        creature.currentHP = creature.maxHP;
        this.player.discoveredCreatures.add(newId);

        this.battleState.log.push({ text: `✨ ${oldName} 进化成了 ${newTemplate.name}！`, cls: 'battle-log-levelup' });
    },

    endBattle(won) {
        document.getElementById('battle-overlay').classList.add('hidden');
        this.battleState = null;
        this.state = 'playing';
        this.renderTeamPanel();
        this.renderMap();
    },

    // ═══ HUD更新 ═══
    updateHUD() {
        document.getElementById('player-name').textContent = this.player.name;
        document.getElementById('player-title').textContent = this.player.title;
        document.getElementById('player-level').textContent = `Lv.${this.player.level}`;
        document.getElementById('game-time').textContent = `第${this.player.day}天 ${this.player.timePhase === 'day' ? '白天' : '夜晚'}`;
        document.getElementById('game-weather').textContent = '晴';
    },

    renderTeamPanel() {
        const container = document.getElementById('team-list');
        container.innerHTML = '';

        if (this.player.team.length === 0) {
            container.innerHTML = '<div class="team-empty">还没有契约兽</div>';
            return;
        }

        this.player.team.forEach(c => {
            const div = document.createElement('div');
            div.className = 'team-member';
            const hpPercent = Math.max(0, (c.currentHP / c.maxHP) * 100);
            const hpColor = hpPercent < 20 ? 'var(--hp-red)' : hpPercent < 50 ? 'var(--hp-yellow)' : 'var(--hp-green)';
            div.innerHTML = `
                <span class="team-member-name">${c.name}</span>
                <span class="team-member-level">Lv.${c.level}</span>
                <div class="team-member-hp-bar"><div class="team-member-hp-fill" style="width:${hpPercent}%;background:${hpColor}"></div></div>
                <span class="team-member-hp-text">${c.currentHP}/${c.maxHP}</span>`;
            container.appendChild(div);
        });
    },

    renderQuestPanel() {
        const container = document.getElementById('quest-list');
        container.innerHTML = '';

        for (const [qid, quest] of Object.entries(this.player.quests)) {
            const div = document.createElement('div');
            div.className = 'quest-item ' + (quest.type === 'main' ? 'quest-main' : 'quest-side');
            div.innerHTML = `<span class="quest-marker">◆</span> ${quest.name}`;
            quest.objectives.forEach(obj => {
                div.innerHTML += `<br><span style="font-size:10px;padding-left:12px;${obj.done ? 'color:var(--text-dim);text-decoration:line-through' : ''}">${obj.done ? '☑' : '☐'} ${obj.text}</span>`;
            });
            container.appendChild(div);
        }

        if (Object.keys(this.player.quests).length === 0) {
            container.innerHTML = '<div class="team-empty">暂无任务</div>';
        }
    },

    // ═══ 世界地图 ═══
    exploredAreas: new Set(['ch1_classroom']),
    toggleWorldMap() {
        const overlay = document.getElementById('worldmap-overlay');
        if (overlay.classList.contains('hidden')) {
            this.renderWorldMap();
            overlay.classList.remove('hidden');
        } else {
            overlay.classList.add('hidden');
        }
    },

    renderWorldMap() {
        const grid = document.getElementById('worldmap-grid');
        // 章节1区域布局 (3列网格)
        const layout = [
            { id: null, name: '', icon: '　　　' },
            { id: 'ch1_corridor_2f', name: '走廊', icon: '━━━' },
            { id: null, name: '', icon: '　　　' },
            { id: 'ch1_classroom', name: '教室', icon: '📖' },
            { id: 'ch1_hall', name: '大厅', icon: '🏢' },
            { id: 'ch1_cafeteria', name: '食堂', icon: '🍚' },
            { id: null, name: '', icon: '　　　' },
            { id: 'ch1_playground', name: '操场', icon: '🏟' },
            { id: 'ch1_gym', name: '体育馆', icon: '🏀' },
            { id: null, name: '', icon: '　　　' },
            { id: 'ch1_gate', name: '校门', icon: '🚪' },
            { id: null, name: '', icon: '　　　' },
        ];

        let html = '<table style="margin:auto;border-collapse:collapse;font-size:14px">';
        for (let row = 0; row < 4; row++) {
            html += '<tr>';
            for (let col = 0; col < 3; col++) {
                const idx = row * 3 + col;
                const cell = layout[idx];
                const isCurrent = cell.id === this.player.currentArea;
                const isExplored = cell.id && this.exploredAreas.has(cell.id);

                if (!cell.id) {
                    html += '<td style="padding:8px 16px;text-align:center;min-width:100px">　</td>';
                } else {
                    const color = isCurrent ? 'var(--color-player)' : isExplored ? 'var(--color-npc)' : 'var(--text-dim)';
                    const border = isCurrent ? '2px solid var(--color-player)' : '1px solid var(--border-color)';
                    const bg = isCurrent ? 'rgba(255,255,255,0.08)' : 'transparent';
                    html += `<td style="padding:8px 16px;text-align:center;min-width:100px;border:${border};background:${bg};border-radius:4px">`;
                    html += `<div style="font-size:20px">${cell.icon}</div>`;
                    html += `<div style="color:${color};font-size:12px;margin-top:4px">${isCurrent ? '◆ ' : isExplored ? '■ ' : '□ '}${cell.name}</div>`;
                    html += '</td>';
                }
            }
            html += '</tr>';
        }
        html += '</table>';
        grid.innerHTML = html;
    },

    // ═══ 探索/遇怪模式切换 ═══
    toggleExploreMode() {
        this.exploreMode = !this.exploreMode;
        if (this.exploreMode) {
            this.addMessage('[探索模式] 已关闭遇怪，可以安全探索。', 'system');
        } else {
            this.addMessage('[遇怪模式] 已开启遇怪，小心野生变异兽！', 'battle');
        }
        // 更新状态栏显示
        const weatherEl = document.getElementById('game-weather');
        if (weatherEl) {
            weatherEl.textContent = this.exploreMode ? '探索' : '遇怪';
            weatherEl.style.color = this.exploreMode ? 'var(--color-heal)' : 'var(--color-danger)';
        }
    },

    // ═══ 传送系统 ═══
    showTeleportMenu() {
        const areas = [...this.exploredAreas];
        if (areas.length <= 1) {
            this.addMessage('你还没有探索过其他区域，无法传送。', 'system');
            return;
        }
        const options = areas.map(id => {
            const map = CHAPTER1_MAPS[id];
            return { name: map ? map.name : id, desc: `传送到${map ? map.name : id}`, areaId: id };
        });
        this.showChoice('传送光柱 — 选择目的地', options, (idx) => {
            const target = options[idx].areaId;
            const targetMap = CHAPTER1_MAPS[target];
            if (targetMap) {
                this.addMessage(`正在传送至 ${targetMap.name}...`, 'system');
                this.loadMap(target);
                this.player.x = targetMap.playerStart ? targetMap.playerStart.x : Math.floor(targetMap.width / 2);
                this.player.y = targetMap.playerStart ? targetMap.playerStart.y : Math.floor(targetMap.height / 2);
                this.renderMap();
            }
        });
    },

    // ═══ 背包UI ═══
    showInventoryUI() {
        const entries = Object.entries(this.player.inventory);
        if (entries.length === 0) {
            this.addMessage('背包是空的。', 'system');
            return;
        }
        const options = entries.map(([id, count]) => {
            const item = ITEMS[id];
            if (!item) return { name: id, desc: `×${count}`, itemId: id };
            return { name: `${item.icon} ${item.name}`, desc: `${item.desc} ×${count}`, itemId: id };
        });
        // 添加返回选项
        options.push({ name: '← 关闭背包', desc: '', itemId: null });
        this.showChoice(`背包 (${entries.length}种物品)`, options, (idx) => {
            if (options[idx].itemId) {
                const item = ITEMS[options[idx].itemId];
                if (item && (item.type === 'heal_hp' || item.type === 'heal_full' || item.type === 'friendship' || item.type === 'ev_buff')) {
                    // 使用道具
                    if (this.player.team.length > 0) {
                        this.useItemOnTeam(options[idx].itemId);
                    }
                }
            }
        });
    },

    useItemOnTeam(itemId) {
        const item = ITEMS[itemId];
        if (!item) return;
        const first = this.player.team[0]; // 简化：对第一只使用
        if (item.type === 'heal_hp') {
            const healed = Math.min(item.healAmount, first.maxHP - first.currentHP);
            first.currentHP += healed;
            this.removeItem(itemId);
            this.addMessage(`对${first.name}使用了${item.name}，恢复了${healed}HP！`, 'heal');
            this.renderTeamPanel();
        } else if (item.type === 'heal_full') {
            first.currentHP = first.maxHP;
            first.status = null;
            this.removeItem(itemId);
            this.addMessage(`对${first.name}使用了${item.name}，完全恢复了！`, 'heal');
            this.renderTeamPanel();
        } else if (item.type === 'friendship') {
            first.friendship = Math.min(255, (first.friendship || 50) + item.friendship);
            this.removeItem(itemId);
            this.addMessage(`给${first.name}喂食了${item.name}，亲密度+${item.friendship}！`, 'item');
        }
    },

    // ═══ 召唤兽管理UI ═══
    showCreatureUI() {
        if (this.player.team.length === 0) {
            this.addMessage('你还没有契约兽。', 'system');
            return;
        }
        const options = this.player.team.map((c, i) => {
            const types = c.types.map(t => TYPE_NAMES[t] || t).join('/');
            const hpBar = `${c.currentHP}/${c.maxHP}`;
            return {
                name: `${c.name} Lv.${c.level}`,
                desc: `[${types}] HP:${hpBar} 亲密度:${c.friendship||50}\n技能: ${c.skills.map(s => SKILLS[s]?SKILLS[s].name:s).join(', ')}`,
                idx: i
            };
        });
        options.push({ name: '← 关闭', desc: '', idx: -1 });
        this.showChoice(`契约兽管理 (${this.player.team.length}/6)`, options, (idx) => {
            if (options[idx].idx >= 0) {
                this.showCreatureDetail(options[idx].idx);
            }
        });
    },

    showCreatureDetail(idx) {
        const c = this.player.team[idx];
        if (!c) return;
        const template = CREATURES[c.id];
        const types = c.types.map(t => TYPE_NAMES[t] || t).join('/');
        const natureName = NATURES[c.nature] ? NATURES[c.nature].name : c.nature;
        const abilityName = ABILITIES[c.ability] ? ABILITIES[c.ability].name : c.ability;
        const skillList = c.skills.map(s => {
            const sk = SKILLS[s];
            return sk ? `${sk.name}(${TYPE_NAMES[sk.type]||sk.type}/${sk.power>0?'威力'+sk.power:'变化'})` : s;
        }).join('\n  ');

        let evoText = '无';
        if (template && template.evolves && template.evolves.length > 0) {
            evoText = template.evolves.map(e => {
                const target = CREATURES[e.to];
                const method = e.method === 'level' ? `Lv.${e.value}` : `亲密度${e.value}`;
                return `${target ? target.name : e.to} (${method})`;
            }).join(' / ');
        }

        const lines = [
            `${c.name}  Lv.${c.level}`,
            `属性: ${types}`,
            `性格: ${natureName}  特性: ${abilityName}`,
            `亲密度: ${c.friendship || 50}`,
            ``,
            `HP:  ${c.currentHP}/${c.maxHP}`,
            `ATK: ${c.stats.atk}  DEF: ${c.stats.def}`,
            `SPA: ${c.stats.spa}  SPD: ${c.stats.spd}`,
            `SPE: ${c.stats.spe}`,
            ``,
            `技能:`,
            `  ${skillList}`,
            ``,
            `进化: ${evoText}`,
        ];

        this.playDialogSequence([{ speaker: c.name, text: lines.join('\n'), type: 'dialogue' }]);
    },

    // ═══ 消息系统 ═══
    addMessage(text, type = '') {
        this.messageLog.push({ text, type });
        if (this.messageLog.length > 50) this.messageLog.shift();

        const container = document.getElementById('messages');
        const div = document.createElement('div');
        div.className = 'message' + (type ? ` msg-${type}` : '');
        div.textContent = '> ' + text;
        container.appendChild(div);
        container.parentElement.scrollTop = container.parentElement.scrollHeight;
    }
};

// TYPE_NAMES 映射
const TYPE_NAMES = {
    normal: '普通', fire: '火', water: '水', grass: '草',
    electric: '电', ice: '冰', rock: '岩', bug: '虫',
    dark: '暗', light: '光', steel: '钢', dragon: '龙', poison: '毒'
};

// 启动游戏
window.addEventListener('DOMContentLoaded', () => { Game.init(); });