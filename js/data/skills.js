// ═══════════════════════════════════════════
// 末世召唤师 — 技能数据库
// ═══════════════════════════════════════════

const SKILLS = {
    // ── 普通系 ──
    tackle: { id: 'tackle', name: '撞击', type: 'normal', category: 'physical', power: 40, accuracy: 100, pp: 35, effect: null, desc: '用身体撞击对手。' },
    scratch: { id: 'scratch', name: '抓击', type: 'normal', category: 'physical', power: 35, accuracy: 100, pp: 35, effect: null, desc: '用爪子抓击对手。' },
    bite: { id: 'bite', name: '咬住', type: 'normal', category: 'physical', power: 60, accuracy: 100, pp: 25, effect: { type: 'flinch', chance: 30 }, desc: '用利齿咬住对手，30%概率畏缩。' },
    quick_attack: { id: 'quick_attack', name: '电光一闪', type: 'normal', category: 'physical', power: 40, accuracy: 100, pp: 30, effect: { type: 'priority', value: 1 }, desc: '先制攻击。' },
    headbutt: { id: 'headbutt', name: '头锤', type: 'normal', category: 'physical', power: 70, accuracy: 100, pp: 15, effect: { type: 'flinch', chance: 30 }, desc: '用头锤击对手，30%概率畏缩。' },
    take_down: { id: 'take_down', name: '猛撞', type: 'normal', category: 'physical', power: 90, accuracy: 85, pp: 10, effect: { type: 'recoil', value: 0.25 }, desc: '猛力冲撞，自身受到1/4反伤。' },
    hyper_fang: { id: 'hyper_fang', name: '必杀门牙', type: 'normal', category: 'physical', power: 80, accuracy: 90, pp: 15, effect: { type: 'flinch', chance: 30 }, desc: '用巨大的门牙攻击，30%概率畏缩。' },
    crunch: { id: 'crunch', name: '咬碎', type: 'normal', category: 'physical', power: 80, accuracy: 100, pp: 15, effect: { type: 'stat_down', target: 'enemy', stat: 'def', chance: 20 }, desc: '用利齿咬碎对手，20%概率降低防御。' },
    leer: { id: 'leer', name: '瞪眼', type: 'normal', category: 'status', power: 0, accuracy: 100, pp: 30, effect: { type: 'stat_down', target: 'enemy', stat: 'def', stages: 1 }, desc: '瞪视对手降低其防御1级。' },
    tail_whip: { id: 'tail_whip', name: '摇尾巴', type: 'normal', category: 'status', power: 0, accuracy: 100, pp: 30, effect: { type: 'stat_down', target: 'enemy', stat: 'def', stages: 1 }, desc: '摇晃尾巴降低对手防御1级。' },
    howl: { id: 'howl', name: '长嚎', type: 'normal', category: 'status', power: 0, accuracy: 100, pp: 20, effect: { type: 'stat_up', target: 'self', stat: 'atk', stages: 1 }, desc: '发出雄壮的嚎叫提升攻击1级。' },
    harden: { id: 'harden', name: '变硬', type: 'normal', category: 'status', power: 0, accuracy: 100, pp: 25, effect: { type: 'stat_up', target: 'self', stat: 'def', stages: 1 }, desc: '使身体变硬提升防御1级。' },
    smokescreen: { id: 'smokescreen', name: '烟幕', type: 'normal', category: 'status', power: 0, accuracy: 100, pp: 20, effect: { type: 'stat_down', target: 'enemy', stat: 'accuracy', stages: 1 }, desc: '释放烟雾降低对手命中率。' },

    // ── 火系 ──
    ember: { id: 'ember', name: '火花', type: 'fire', category: 'special', power: 40, accuracy: 100, pp: 25, effect: { type: 'burn', chance: 10 }, desc: '喷射小火球，10%概率灼伤。' },
    fire_fang: { id: 'fire_fang', name: '火焰牙', type: 'fire', category: 'physical', power: 65, accuracy: 95, pp: 15, effect: { type: 'burn', chance: 10 }, desc: '用燃烧的利齿攻击，10%概率灼伤。' },
    flame_charge: { id: 'flame_charge', name: '蓄能焰袭', type: 'fire', category: 'physical', power: 50, accuracy: 100, pp: 20, effect: { type: 'stat_up', target: 'self', stat: 'spe', stages: 1 }, desc: '火焰冲击并提升速度1级。' },
    flamethrower: { id: 'flamethrower', name: '喷射火焰', type: 'fire', category: 'special', power: 90, accuracy: 100, pp: 15, effect: { type: 'burn', chance: 10 }, desc: '强力火焰攻击，10%概率灼伤。' },
    overheat: { id: 'overheat', name: '过热', type: 'fire', category: 'special', power: 130, accuracy: 90, pp: 5, effect: { type: 'stat_down', target: 'self', stat: 'spa', stages: 2 }, desc: '全力火焰攻击，使用后特攻大幅降低。' },
    inferno: { id: 'inferno', name: '炼狱', type: 'fire', category: 'special', power: 100, accuracy: 50, pp: 5, effect: { type: 'burn', chance: 100 }, desc: '灼热的地狱之火，必定灼伤。' },

    // ── 水系 ──
    water_gun: { id: 'water_gun', name: '水枪', type: 'water', category: 'special', power: 40, accuracy: 100, pp: 25, effect: null, desc: '喷射水流攻击。' },
    bubble: { id: 'bubble', name: '泡沫', type: 'water', category: 'special', power: 40, accuracy: 100, pp: 30, effect: { type: 'stat_down', target: 'enemy', stat: 'spe', chance: 10 }, desc: '喷射泡沫，10%概率降低速度。' },
    aqua_jet: { id: 'aqua_jet', name: '水之波动', type: 'water', category: 'physical', power: 40, accuracy: 100, pp: 20, effect: { type: 'priority', value: 1 }, desc: '先制水系攻击。' },
    surf: { id: 'surf', name: '冲浪', type: 'water', category: 'special', power: 90, accuracy: 100, pp: 15, effect: null, desc: '用巨浪冲击对手。' },
    hydro_pump: { id: 'hydro_pump', name: '水炮', type: 'water', category: 'special', power: 110, accuracy: 80, pp: 5, effect: null, desc: '高压水炮攻击。' },

    // ── 草系 ──
    vine_whip: { id: 'vine_whip', name: '藤鞭', type: 'grass', category: 'physical', power: 45, accuracy: 100, pp: 25, effect: null, desc: '用藤蔓鞭打对手。' },
    razor_leaf: { id: 'razor_leaf', name: '飞叶快刀', type: 'grass', category: 'physical', power: 55, accuracy: 95, pp: 25, effect: { type: 'crit_boost', value: 1 }, desc: '发射锐利叶片，容易暴击。' },
    energy_ball: { id: 'energy_ball', name: '能量球', type: 'grass', category: 'special', power: 90, accuracy: 100, pp: 10, effect: { type: 'stat_down', target: 'enemy', stat: 'spd', chance: 10 }, desc: '发射能量球，10%概率降低特防。' },
    solar_beam: { id: 'solar_beam', name: '日光束', type: 'grass', category: 'special', power: 120, accuracy: 100, pp: 10, effect: null, desc: '收集阳光释放强力光束。' },

    // ── 电系 ──
    thundershock: { id: 'thundershock', name: '电击', type: 'electric', category: 'special', power: 40, accuracy: 100, pp: 30, effect: { type: 'paralyze', chance: 10 }, desc: '电击对手，10%概率麻痹。' },
    spark: { id: 'spark', name: '电光', type: 'electric', category: 'physical', power: 65, accuracy: 100, pp: 20, effect: { type: 'paralyze', chance: 20 }, desc: '电流冲击，20%概率麻痹。' },
    thunder_wave: { id: 'thunder_wave', name: '电磁波', type: 'electric', category: 'status', power: 0, accuracy: 90, pp: 20, effect: { type: 'paralyze', chance: 100 }, desc: '释放电磁波使对手麻痹。' },
    thunderbolt: { id: 'thunderbolt', name: '十万伏特', type: 'electric', category: 'special', power: 90, accuracy: 100, pp: 15, effect: { type: 'paralyze', chance: 10 }, desc: '强力电击，10%概率麻痹。' },
    thunder: { id: 'thunder', name: '打雷', type: 'electric', category: 'special', power: 110, accuracy: 70, pp: 10, effect: { type: 'paralyze', chance: 30 }, desc: '召唤雷电，30%概率麻痹。' },
    flash_cannon: { id: 'flash_cannon', name: '加农光炮', type: 'steel', category: 'special', power: 80, accuracy: 100, pp: 10, effect: { type: 'stat_down', target: 'enemy', stat: 'spd', chance: 10 }, desc: '发射光束，10%概率降低特防。' },

    // ── 冰系 ──
    powder_snow: { id: 'powder_snow', name: '细雪', type: 'ice', category: 'special', power: 40, accuracy: 100, pp: 25, effect: { type: 'freeze', chance: 10 }, desc: '吹起细雪，10%概率冰冻。' },
    icy_wind: { id: 'icy_wind', name: '冰冻之风', type: 'ice', category: 'special', power: 55, accuracy: 95, pp: 15, effect: { type: 'stat_down', target: 'enemy', stat: 'spe', stages: 1 }, desc: '冰冻之风降低对手速度。' },
    ice_beam: { id: 'ice_beam', name: '冰冻光束', type: 'ice', category: 'special', power: 90, accuracy: 100, pp: 10, effect: { type: 'freeze', chance: 10 }, desc: '发射冰冻光束，10%概率冰冻。' },
    blizzard: { id: 'blizzard', name: '暴风雪', type: 'ice', category: 'special', power: 110, accuracy: 70, pp: 5, effect: { type: 'freeze', chance: 10 }, desc: '暴风雪攻击，10%概率冰冻。' },

    // ── 岩石系 ──
    rock_throw: { id: 'rock_throw', name: '落石', type: 'rock', category: 'physical', power: 50, accuracy: 90, pp: 15, effect: null, desc: '投掷岩石攻击。' },
    rock_slide: { id: 'rock_slide', name: '岩崩', type: 'rock', category: 'physical', power: 75, accuracy: 90, pp: 10, effect: { type: 'flinch', chance: 30 }, desc: '岩石崩塌，30%概率畏缩。' },
    stone_edge: { id: 'stone_edge', name: '尖石攻击', type: 'rock', category: 'physical', power: 100, accuracy: 80, pp: 5, effect: { type: 'crit_boost', value: 2 }, desc: '锐利岩石攻击，高暴击率。' },

    // ── 虫系 ──
    bug_bite: { id: 'bug_bite', name: '虫咬', type: 'bug', category: 'physical', power: 60, accuracy: 100, pp: 20, effect: null, desc: '用虫牙啃咬对手。' },
    pin_missile: { id: 'pin_missile', name: '飞弹针', type: 'bug', category: 'physical', power: 25, accuracy: 95, pp: 20, effect: { type: 'multi_hit', min: 2, max: 5 }, desc: '发射多枚毒针，连续攻击2~5次。' },
    silver_wind: { id: 'silver_wind', name: '银色旋风', type: 'bug', category: 'special', power: 60, accuracy: 100, pp: 5, effect: { type: 'stat_up_all', target: 'self', chance: 10 }, desc: '银色旋风，10%概率全属性+1。' },
    x_scissor: { id: 'x_scissor', name: '十字剪', type: 'bug', category: 'physical', power: 80, accuracy: 100, pp: 15, effect: null, desc: '用双刀进行十字形切割。' },

    // ── 暗系 ──
    shadow_sneak: { id: 'shadow_sneak', name: '影子偷袭', type: 'dark', category: 'physical', power: 40, accuracy: 100, pp: 30, effect: { type: 'priority', value: 1 }, desc: '从影子中偷袭，先制攻击。' },
    night_slash: { id: 'night_slash', name: '暗夜裂斩', type: 'dark', category: 'physical', power: 70, accuracy: 100, pp: 20, effect: { type: 'crit_boost', value: 1 }, desc: '暗夜中挥出裂斩，容易暴击。' },
    dark_pulse: { id: 'dark_pulse', name: '恶之波动', type: 'dark', category: 'special', power: 80, accuracy: 100, pp: 15, effect: { type: 'flinch', chance: 20 }, desc: '释放邪恶波动，20%概率畏缩。' },
    shadow_ball: { id: 'shadow_ball', name: '暗影球', type: 'dark', category: 'special', power: 80, accuracy: 100, pp: 15, effect: { type: 'stat_down', target: 'enemy', stat: 'spd', chance: 20 }, desc: '发射暗影球，20%概率降低特防。' },
    foul_play: { id: 'foul_play', name: '欺诈', type: 'dark', category: 'physical', power: 95, accuracy: 100, pp: 15, effect: null, desc: '利用对手的力量进行攻击。' },

    // ── 光系 ──
    dazzling_gleam: { id: 'dazzling_gleam', name: '魔法闪耀', type: 'light', category: 'special', power: 80, accuracy: 100, pp: 10, effect: null, desc: '释放耀眼的光芒攻击。' },
    wish: { id: 'wish', name: '祈愿', type: 'light', category: 'status', power: 0, accuracy: 100, pp: 10, effect: { type: 'heal_next_turn', value: 0.5 }, desc: '祈愿，下回合恢复最大HP的1/2。' },
    moonblast: { id: 'moonblast', name: '月亮之力', type: 'light', category: 'special', power: 95, accuracy: 100, pp: 15, effect: { type: 'stat_down', target: 'enemy', stat: 'spa', chance: 30 }, desc: '释放月光之力，30%概率降低对手特攻。' },

    // ── 毒系 ──
    poison_sting: { id: 'poison_sting', name: '毒针', type: 'poison', category: 'physical', power: 15, accuracy: 100, pp: 35, effect: { type: 'poison', chance: 30 }, desc: '毒针攻击，30%概率中毒。' },
    toxic: { id: 'toxic', name: '剧毒', type: 'poison', category: 'status', power: 0, accuracy: 90, pp: 10, effect: { type: 'toxic', chance: 100 }, desc: '使对手陷入剧毒状态。' },
    poison_jab: { id: 'poison_jab', name: '毒击', type: 'poison', category: 'physical', power: 80, accuracy: 100, pp: 20, effect: { type: 'poison', chance: 30 }, desc: '毒拳攻击，30%概率中毒。' },

    // ── 龙系 ──
    dragon_breath: { id: 'dragon_breath', name: '龙息', type: 'dragon', category: 'special', power: 60, accuracy: 100, pp: 20, effect: { type: 'paralyze', chance: 20 }, desc: '喷射龙之气息，20%概率麻痹。' },
    dragon_claw: { id: 'dragon_claw', name: '龙爪', type: 'dragon', category: 'physical', power: 80, accuracy: 100, pp: 15, effect: null, desc: '用龙爪撕裂对手。' },
    outrage: { id: 'outrage', name: '逆鳞', type: 'dragon', category: 'physical', power: 120, accuracy: 100, pp: 10, effect: { type: 'multi_turn', turns: 2, then: 'confuse' }, desc: '暴走2回合后陷入混乱。' },

    // ── 钢系 ──
    metal_claw: { id: 'metal_claw', name: '金属爪', type: 'steel', category: 'physical', power: 50, accuracy: 95, pp: 35, effect: { type: 'stat_up', target: 'self', stat: 'atk', chance: 10 }, desc: '金属爪攻击，10%概率提升攻击。' },
    iron_defense: { id: 'iron_defense', name: '铁壁', type: 'steel', category: 'status', power: 0, accuracy: 100, pp: 15, effect: { type: 'stat_up', target: 'self', stat: 'def', stages: 2 }, desc: '大幅提升防御2级。' },

    // ── 虫/毒通用 ──
    string_shot: { id: 'string_shot', name: '吐丝', type: 'bug', category: 'status', power: 0, accuracy: 95, pp: 40, effect: { type: 'stat_down', target: 'enemy', stat: 'spe', stages: 1 }, desc: '吐出丝线降低对手速度。' }
};

// 属性克制表
const TYPE_CHART = {
    normal:   { rock: 0.5, steel: 0.5 },
    fire:     { fire: 0.5, water: 0.5, rock: 0.5, dragon: 0.5, grass: 1.5, ice: 1.5, bug: 1.5, steel: 1.5 },
    water:    { fire: 1.5, water: 0.5, grass: 0.5, rock: 1.5, dragon: 0.5 },
    grass:    { fire: 0.5, water: 1.5, grass: 0.5, rock: 1.5, bug: 0.5, dragon: 0.5, steel: 0.5 },
    electric: { water: 1.5, electric: 0.5, grass: 0.5, dragon: 0.5 },
    ice:      { fire: 0.5, water: 0.5, grass: 1.5, ice: 0.5, dragon: 1.5, steel: 0.5, bug: 1.5 },
    rock:     { fire: 1.5, ice: 1.5, bug: 1.5, rock: 0.5, steel: 0.5 },
    bug:      { fire: 0.5, grass: 1.5, dark: 1.5, rock: 0.5, steel: 0.5 },
    dark:     { dark: 0.5, light: 1.5 },
    light:    { dark: 1.5, light: 0.5 },
    steel:    { fire: 0.5, water: 0.5, electric: 0.5, ice: 1.5, rock: 1.5 },
    dragon:   { dragon: 1.5, steel: 0.5 },
    poison:   { grass: 1.5, poison: 0.5, rock: 0.5, steel: 0.5 }
};

function getTypeEffectiveness(attackType, defenderTypes) {
    let multiplier = 1.0;
    const chart = TYPE_CHART[attackType];
    if (!chart) return multiplier;
    
    for (const defType of defenderTypes) {
        if (chart[defType] !== undefined) {
            multiplier *= chart[defType];
        }
    }
    return multiplier;
}

function getStabBonus(skillType, creatureTypes) {
    return creatureTypes.includes(skillType) ? 1.5 : 1.0;
}

function getTypeColor(type) {
    const colors = {
        normal: '#aaaaaa', fire: '#ff4444', water: '#4488ff', grass: '#44cc44',
        electric: '#ffcc00', ice: '#88ddff', rock: '#bb8844', bug: '#99aa22',
        dark: '#8844cc', light: '#ffffaa', steel: '#aabbcc', dragon: '#ff8844',
        poison: '#aa44cc'
    };
    return colors[type] || '#aaaaaa';
}