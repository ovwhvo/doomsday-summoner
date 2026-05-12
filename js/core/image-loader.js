// ═══════════════════════════════════════════
// 末世召唤师 — 图片资源加载器
// 按需加载 + 缓存管理
// ═══════════════════════════════════════════

const ImageLoader = {
    cache: new Map(),
    loading: new Map(),
    basePath: 'resources/',

    // 按需加载图片，返回Promise
    async load(category, name) {
        const key = `${category}/${name}`;
        if (this.cache.has(key)) return this.cache.get(key);
        if (this.loading.has(key)) return this.loading.get(key);

        const promise = new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                this.cache.set(key, img);
                this.loading.delete(key);
                resolve(img);
            };
            img.onerror = () => {
                this.loading.delete(key);
                resolve(null); // 图片不存在不报错
            };
            // ComfyUI 输出格式: name_00001_.png
            img.src = `${this.basePath}${category}/${name}_00001_.png`;
            img.onerror2 = () => { img.src = `${this.basePath}${category}/${name}.png`; };
            img.onerror = () => { 
                // 尝试不带后缀的格式
                const img2 = new Image();
                img2.onload = () => { this.cache.set(key, img2); this.loading.delete(key); resolve(img2); };
                img2.onerror = () => { this.loading.delete(key); resolve(null); };
                img2.src = `${this.basePath}${category}/${name}.png`;
            };
        });

        this.loading.set(key, promise);
        return promise;
    },

    // 批量预加载某区域的资源
    async preloadArea(areaId) {
        const manifest = AssetManifest.areas[areaId];
        if (!manifest) return;
        const promises = manifest.map(item => this.load(item[0], item[1]));
        await Promise.allSettled(promises);
    },

    // 获取图片（带占位符处理）
    getImage(category, name) {
        const key = `${category}/${name}`;
        return this.cache.get(key) || null;
    },

    // 清除缓存
    clear() {
        this.cache.clear();
    },

    // 获取缓存大小
    getCacheSize() {
        return this.cache.size;
    }
};

// 资源清单
const AssetManifest = {
    // 变异兽立绘
    creatures: {
        'mutant_rooster':     { sprite: 'creatures/mutant_rooster', portrait: 'portraits/mutant_rooster' },
        'mutant_gecko':       { sprite: 'creatures/mutant_gecko', portrait: 'portraits/mutant_gecko' },
        'mutant_puppy':       { sprite: 'creatures/mutant_puppy', portrait: 'portraits/mutant_puppy' },
        'flame_rooster':      { sprite: 'creatures/flame_rooster', portrait: 'portraits/flame_rooster' },
        'phoenix_rooster':    { sprite: 'creatures/phoenix_rooster', portrait: 'portraits/phoenix_rooster' },
        'storm_rooster':      { sprite: 'creatures/storm_rooster', portrait: 'portraits/storm_rooster' },
        'divine_storm_rooster': { sprite: 'creatures/divine_storm_rooster', portrait: 'portraits/divine_storm_rooster' },
        'shadow_lizard':      { sprite: 'creatures/shadow_lizard', portrait: 'portraits/shadow_lizard' },
        'void_lord':          { sprite: 'creatures/void_lord', portrait: 'portraits/void_lord' },
        'crystal_gecko':      { sprite: 'creatures/crystal_gecko', portrait: 'portraits/crystal_gecko' },
        'diamond_dragon':     { sprite: 'creatures/diamond_dragon', portrait: 'portraits/diamond_dragon' },
        'silver_wolf':        { sprite: 'creatures/silver_wolf', portrait: 'portraits/silver_wolf' },
        'gray_wolf_king':     { sprite: 'creatures/gray_wolf_king', portrait: 'portraits/gray_wolf_king' },
        'holy_hound':         { sprite: 'creatures/holy_hound', portrait: 'portraits/holy_hound' },
        'celestial_hound':    { sprite: 'creatures/celestial_hound', portrait: 'portraits/celestial_hound' },
        'gray_claw_rat':      { sprite: 'creatures/gray_claw_rat', portrait: 'portraits/gray_claw_rat' },
        'poison_sting_bee':   { sprite: 'creatures/poison_sting_bee', portrait: 'portraits/poison_sting_bee' },
        'iron_shell_roach':   { sprite: 'creatures/iron_shell_roach', portrait: 'portraits/iron_shell_roach' },
        'shadow_cat':         { sprite: 'creatures/shadow_cat', portrait: 'portraits/shadow_cat' },
        'stone_skin_dog':     { sprite: 'creatures/stone_skin_dog', portrait: 'portraits/stone_skin_dog' },
        'giant_fang_dog':     { sprite: 'creatures/giant_fang_dog', portrait: 'portraits/giant_fang_dog' },
    },

    // 地图区域资源
    areas: {
        'ch1_tutorial':   ['tiles/mystic_floor', 'tiles/pylon_glow'],
        'ch1_classroom':  ['tiles/classroom_floor', 'tiles/desk', 'tiles/blackboard'],
        'ch1_corridor_2f':['tiles/corridor', 'tiles/locker'],
        'ch1_cafeteria':  ['tiles/cafeteria', 'tiles/table_food'],
        'ch1_gym':        ['tiles/gym_floor', 'tiles/basketball_court'],
        'ch1_hall':       ['tiles/lobby', 'tiles/notice_board'],
        'ch1_playground': ['tiles/grass', 'tiles/track', 'tiles/flower_bed'],
        'ch1_gate':       ['tiles/gate', 'tiles/road'],
    },

    // UI资源
    ui: ['ui/title_bg', 'ui/battle_bg', 'ui/dialog_bg', 'ui/button_normal', 'ui/button_hover'],

    // NPC立绘
    npcs: ['npcs/lin_xiaoyu', 'npcs/chen_teacher', 'npcs/mysterious_voice']
};

// 首屏资源（进入游戏时立即加载）
const CRITICAL_ASSETS = [
    ['ui', 'title_bg'],
    ['ui', 'battle_bg'],
];