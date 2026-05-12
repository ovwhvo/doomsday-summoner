// ═══════════════════════════════════════════
// 末世召唤师 — 物品与装备数据（重构版）
// 取消契约卷轴，改为装备系统
// ═══════════════════════════════════════════

const ITEMS = {
    // ── 恢复道具 ──
    potion: {
        id: 'potion', name: '草药汁', icon: '🧴',
        type: 'heal_hp', healAmount: 30,
        desc: '简单的草药调制品，恢复30HP。',
        buyPrice: 50, sellPrice: 25
    },
    potion_plus: {
        id: 'potion_plus', name: '浓缩草药', icon: '🧴',
        type: 'heal_hp', healAmount: 80,
        desc: '浓缩的草药精华，恢复80HP。',
        buyPrice: 150, sellPrice: 75
    },
    potion_max: {
        id: 'potion_max', name: '万能药剂', icon: '💊',
        type: 'heal_full',
        desc: '军方遗留的高级药剂，完全恢复HP并清除异常状态。',
        buyPrice: 500, sellPrice: 250
    },
    revive: {
        id: 'revive', name: '复苏针剂', icon: '💉',
        type: 'revive', revivePercent: 0.5,
        desc: '唤醒倒下的契约兽，恢复50%HP。',
        buyPrice: 300, sellPrice: 150
    },
    full_revive: {
        id: 'full_revive', name: '高级复苏针', icon: '💉',
        type: 'revive', revivePercent: 1.0,
        desc: '唤醒倒下的契约兽，完全恢复HP。',
        buyPrice: 800, sellPrice: 400
    },

    // ── 食物（提升亲密度） ──
    berry: {
        id: 'berry', name: '变异浆果', icon: '🫐',
        type: 'friendship', friendship: 10,
        desc: '野生浆果，给契约兽食用可提升亲密度。',
        buyPrice: 20, sellPrice: 10
    },
    jerky: {
        id: 'jerky', name: '肉干', icon: '🥩',
        type: 'friendship', friendship: 25,
        desc: '风干的肉制品，契约兽很喜欢。',
        buyPrice: 80, sellPrice: 40
    },
    gourmet: {
        id: 'gourmet', name: '特制饲料', icon: '🍱',
        type: 'friendship', friendship: 50,
        desc: '精心制作的高级饲料，大幅提升亲密度。',
        buyPrice: 200, sellPrice: 100
    },

    // ── 消耗品 ──
    antidote: {
        id: 'antidote', name: '解毒草', icon: '🌿',
        type: 'status_heal', statusTargets: ['poison', 'toxic'],
        desc: '解除中毒状态。',
        buyPrice: 30, sellPrice: 15
    },
    paralyze_heal: {
        id: 'paralyze_heal', name: '麻痹药膏', icon: '🧴',
        type: 'status_heal', statusTargets: ['paralyze'],
        desc: '解除麻痹状态。',
        buyPrice: 40, sellPrice: 20
    },

    // ── 药草（搜索废墟找到的） ──
    herb: {
        id: 'herb', name: '止血草', icon: '🌿',
        type: 'heal_hp', healAmount: 15,
        desc: '野生止血草，恢复少量HP。',
        buyPrice: 0, sellPrice: 5
    },

    // ─═ 装备系统：头盔 ──
    helm_iron: {
        id: 'helm_iron', name: '铁制头盔', icon: '⛑',
        type: 'equip', slot: 'helm',
        stats: { def: 5, spd: -1 },
        desc: '废墟中找到的铁制头盔，提升防御但略降低速度。',
        rarity: 'common'
    },
    helm_crystal: {
        id: 'helm_crystal', name: '晶石护额', icon: '💎',
        type: 'equip', slot: 'helm',
        stats: { def: 8, spd: 3 },
        desc: '变异结晶打造的护额，兼顾防御和速度。',
        rarity: 'rare'
    },

    // ── 装备系统：铠甲 ──
    armor_leather: {
        id: 'armor_leather', name: '皮革背心', icon: '🦺',
        type: 'equip', slot: 'armor',
        stats: { def: 4, hp: 15 },
        desc: '粗糙的皮革护具，增加少量HP和防御。',
        rarity: 'common'
    },
    armor_plate: {
        id: 'armor_plate', name: '钢板胸甲', icon: '🛡',
        type: 'equip', slot: 'armor',
        stats: { def: 12, spd: -3 },
        desc: '厚重的钢板护甲，大幅提升防御但降低速度。',
        rarity: 'common'
    },
    armor_shadow: {
        id: 'armor_shadow', name: '暗影紧身衣', icon: '🧥',
        type: 'equip', slot: 'armor',
        stats: { def: 6, spd: 8, spa: 5 },
        desc: '暗系变异兽材料制成，提升速度和特攻。',
        rarity: 'rare'
    },

    // ── 装备系统：爪套 ──
    claw_iron: {
        id: 'claw_iron', name: '铁爪套', icon: '🦾',
        type: 'equip', slot: 'weapon',
        stats: { atk: 8 },
        desc: '废铁改造的爪套，提升物理攻击。',
        rarity: 'common'
    },
    claw_flame: {
        id: 'claw_flame', name: '烈焰爪套', icon: '🔥',
        type: 'equip', slot: 'weapon',
        stats: { atk: 12, spa: 5 },
        desc: '附着火元素的爪套，物理和特攻双加成。',
        rarity: 'rare'
    },
    claw_frost: {
        id: 'claw_frost', name: '寒冰利爪', icon: '❄',
        type: 'equip', slot: 'weapon',
        stats: { atk: 10, spa: 10 },
        desc: '冰晶利爪，攻守兼备的精良装备。',
        rarity: 'rare'
    },

    // ── 装备系统：饰品 ──
    ring_speed: {
        id: 'ring_speed', name: '疾风脚环', icon: '💍',
        type: 'equip', slot: 'accessory',
        stats: { spd: 10 },
        desc: '轻盈的脚环，大幅提升速度。',
        rarity: 'common'
    },
    ring_power: {
        id: 'ring_power', name: '力量项圈', icon: '📿',
        type: 'equip', slot: 'accessory',
        stats: { atk: 6, spa: 6 },
        desc: '蕴含能量的项圈，均衡提升攻击力。',
        rarity: 'common'
    },
    ring_tank: {
        id: 'ring_tank', name: '生命护符', icon: '🔮',
        type: 'equip', slot: 'accessory',
        stats: { hp: 30, def: 5 },
        desc: '散发生命气息的护符，大幅增加HP上限。',
        rarity: 'rare'
    },

    // ── 装备系统：核心（稀有/BOSS掉落） ──
    core_fire: {
        id: 'core_fire', name: '火元素核心', icon: '🔴',
        type: 'equip', slot: 'core',
        stats: { atk: 10, spa: 15 },
        passive: 'fire_boost',
        desc: '火属性技能伤害提升20%。',
        rarity: 'epic'
    },
    core_ice: {
        id: 'core_ice', name: '冰元素核心', icon: '🔵',
        type: 'equip', slot: 'core',
        stats: { def: 10, spd: 10 },
        passive: 'ice_boost',
        desc: '冰属性技能伤害提升20%。',
        rarity: 'epic'
    },
    core_shadow: {
        id: 'core_shadow', name: '暗元素核心', icon: '🟣',
        type: 'equip', slot: 'core',
        stats: { spa: 20, spd: 8 },
        passive: 'dark_boost',
        desc: '暗属性技能伤害提升20%。',
        rarity: 'epic'
    },
    core_ancient: {
        id: 'core_ancient', name: '远古核心', icon: '⭐',
        type: 'equip', slot: 'core',
        stats: { atk: 10, def: 10, spa: 10, spd: 10, hp: 20 },
        passive: 'all_boost',
        desc: '远古文明遗物，全属性大幅提升。',
        rarity: 'legendary'
    }
};

// ── 初始道具 ──
const STARTER_ITEMS = {
    potion: 3,
    berry: 2,
    herb: 1
};

// ── 装备槽位名称 ──
const EQUIP_SLOTS = {
    helm: '头部',
    armor: '身体',
    weapon: '武器',
    accessory: '饰品',
    core: '核心'
};

// ── 稀有度颜色 ──
const RARITY_COLORS = {
    common: 'var(--text-secondary)',
    rare: 'var(--color-water)',
    epic: 'var(--color-event)',
    legendary: 'var(--color-danger)'
};

// ── 宝箱掉落表（按地图难度） ──
const CHEST_DROPS = {
    // 教室区域：普通装备
    ch1_classroom: [
        { id: 'potion', count: 2, weight: 30 },
        { id: 'herb', count: 3, weight: 25 },
        { id: 'berry', count: 2, weight: 20 },
        { id: 'helm_iron', count: 1, weight: 10 },
        { id: 'armor_leather', count: 1, weight: 10 },
        { id: 'ring_speed', count: 1, weight: 5 },
    ],
    // 走廊：更多装备
    ch1_corridor_2f: [
        { id: 'potion', count: 3, weight: 25 },
        { id: 'potion_plus', count: 1, weight: 15 },
        { id: 'claw_iron', count: 1, weight: 15 },
        { id: 'armor_plate', count: 1, weight: 10 },
        { id: 'ring_power', count: 1, weight: 10 },
        { id: 'antidote', count: 2, weight: 15 },
        { id: 'revive', count: 1, weight: 10 },
    ],
    // 食堂：恢复品为主
    ch1_cafeteria: [
        { id: 'potion_plus', count: 2, weight: 25 },
        { id: 'gourmet', count: 1, weight: 20 },
        { id: 'jerky', count: 3, weight: 20 },
        { id: 'revive', count: 1, weight: 15 },
        { id: 'helm_crystal', count: 1, weight: 10 },
        { id: 'ring_tank', count: 1, weight: 10 },
    ],
    // 体育馆：战斗装备
    ch1_gym: [
        { id: 'claw_flame', count: 1, weight: 15 },
        { id: 'claw_frost', count: 1, weight: 15 },
        { id: 'armor_shadow', count: 1, weight: 10 },
        { id: 'potion_max', count: 1, weight: 15 },
        { id: 'full_revive', count: 1, weight: 10 },
        { id: 'potion_plus', count: 2, weight: 20 },
        { id: 'ring_power', count: 1, weight: 15 },
    ],
    // 校门：BOSS前奖励
    ch1_gate: [
        { id: 'potion_max', count: 2, weight: 20 },
        { id: 'full_revive', count: 1, weight: 15 },
        { id: 'core_fire', count: 1, weight: 15 },
        { id: 'core_ice', count: 1, weight: 15 },
        { id: 'core_shadow', count: 1, weight: 15 },
        { id: 'ring_tank', count: 1, weight: 20 },
    ],
};

// 从掉落表中随机抽取
function rollChestDrop(areaId) {
    const table = CHEST_DROPS[areaId];
    if (!table) return { id: 'potion', count: 1 };
    const totalWeight = table.reduce((s, e) => s + e.weight, 0);
    let roll = Math.random() * totalWeight;
    for (const entry of table) {
        roll -= entry.weight;
        if (roll <= 0) return entry;
    }
    return table[0];
}