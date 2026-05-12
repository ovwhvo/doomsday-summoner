// ═══════════════════════════════════════════
// 末世召唤师 — 变异兽数据库（更新版）
// ═══════════════════════════════════════════

const CREATURES = {
    // ══════════════════════════════════
    // 初始三选一
    // ══════════════════════════════════
    mutant_rooster: {
        id: 'mutant_rooster', name: '变异大公鸡', types: ['fire'], rarity: 3,
        baseStats: { hp: 42, atk: 40, def: 32, spa: 38, spd: 30, spe: 45 },
        abilities: ['blaze_power'],
        learnset: { 1: ['ember','scratch'], 8: ['fire_fang'], 14: ['howl'], 20: ['flame_charge'], 26: ['flamethrower'] },
        description: '变异后体型如羊，头顶燃烧着烈焰鸡冠的公鸡。',
        evolves: [
            { to: 'flame_rooster', method: 'level', value: 20 },
            { to: 'storm_rooster', method: 'friendship', value: 180 }
        ],
        catchRate: 0, baseExp: 65
    },
    mutant_gecko: {
        id: 'mutant_gecko', name: '变异守宫', types: ['dark'], rarity: 3,
        baseStats: { hp: 38, atk: 30, def: 38, spa: 42, spd: 36, spe: 43 },
        abilities: ['shadow_step'],
        learnset: { 1: ['shadow_sneak','scratch'], 8: ['bite'], 14: ['smokescreen'], 20: ['night_slash'], 26: ['dark_pulse'] },
        description: '变异后体表呈现深紫，能在阴影中完全隐身的守宫。',
        evolves: [
            { to: 'shadow_lizard', method: 'level', value: 20 },
            { to: 'crystal_gecko', method: 'friendship', value: 180 }
        ],
        catchRate: 0, baseExp: 65
    },
    mutant_puppy: {
        id: 'mutant_puppy', name: '变异小狗', types: ['normal'], rarity: 3,
        baseStats: { hp: 48, atk: 36, def: 40, spa: 25, spd: 38, spe: 35 },
        abilities: ['inner_light'],
        learnset: { 1: ['tackle','leer'], 8: ['bite'], 14: ['howl'], 20: ['headbutt'], 26: ['take_down'] },
        description: '变异后毛发雪白，眼睛闪烁星光的忠诚幼犬。',
        evolves: [
            { to: 'silver_wolf', method: 'level', value: 20 },
            { to: 'holy_hound', method: 'friendship', value: 180 }
        ],
        catchRate: 0, baseExp: 65
    },

    // ══════════════════════════════════
    // 大公鸡进化链A：火凤凰线
    // ══════════════════════════════════
    flame_rooster: {
        id: 'flame_rooster', name: '烈焰雄鸡', types: ['fire'], rarity: 4,
        baseStats: { hp: 58, atk: 56, def: 45, spa: 55, spd: 42, spe: 60 },
        abilities: ['blaze_power'],
        learnset: { 1: ['ember','fire_fang','flame_charge'], 30: ['flamethrower'], 38: ['overheat'] },
        description: '烈焰包裹全身，鸡冠化为火冠的战鸡。',
        evolves: [{ to: 'phoenix_rooster', method: 'level', value: 38 }],
        catchRate: 0, baseExp: 150
    },
    phoenix_rooster: {
        id: 'phoenix_rooster', name: '不死火凰', types: ['fire','dragon'], rarity: 5,
        baseStats: { hp: 78, atk: 72, def: 60, spa: 85, spd: 58, spe: 78 },
        abilities: ['blaze_power'],
        learnset: { 1: ['flamethrower','dragon_breath','overheat'], 48: ['inferno'] },
        description: '浴火重生的不死火凰，翼展十米，周身烈焰不灭。',
        evolves: [], catchRate: 0, baseExp: 260
    },

    // ══════════════════════════════════
    // 大公鸡进化链B：风暴战鸡线（亲密度）
    // ══════════════════════════════════
    storm_rooster: {
        id: 'storm_rooster', name: '雷鸣战鸡', types: ['fire','electric'], rarity: 4,
        baseStats: { hp: 55, atk: 52, def: 42, spa: 60, spd: 45, spe: 68 },
        abilities: ['electric_field'],
        learnset: { 1: ['ember','spark','flame_charge'], 30: ['thunderbolt'], 38: ['flamethrower'] },
        description: '羽毛间电弧闪烁，啼声如雷的战鸡。',
        evolves: [{ to: 'divine_storm_rooster', method: 'level', value: 38 }],
        catchRate: 0, baseExp: 155
    },
    divine_storm_rooster: {
        id: 'divine_storm_rooster', name: '天雷神鸡', types: ['fire','electric'], rarity: 5,
        baseStats: { hp: 72, atk: 68, def: 55, spa: 90, spd: 60, spe: 88 },
        abilities: ['electric_field'],
        learnset: { 1: ['flamethrower','thunderbolt','overheat'], 48: ['thunder'] },
        description: '天降雷火的神鸡，每根羽毛都是闪电的化身。',
        evolves: [], catchRate: 0, baseExp: 265
    },

    // ══════════════════════════════════
    // 守宫进化链A：暗影蜥蜴线
    // ══════════════════════════════════
    shadow_lizard: {
        id: 'shadow_lizard', name: '暗影蜥蜴', types: ['dark'], rarity: 4,
        baseStats: { hp: 52, atk: 45, def: 50, spa: 60, spd: 50, spe: 58 },
        abilities: ['shadow_step'],
        learnset: { 1: ['shadow_sneak','night_slash','dark_pulse'], 30: ['shadow_ball'], 38: ['foul_play'] },
        description: '暗影缠身，能在黑暗中撕裂空间的蜥蜴。',
        evolves: [{ to: 'void_lord', method: 'level', value: 38 }],
        catchRate: 0, baseExp: 150
    },
    void_lord: {
        id: 'void_lord', name: '虚空蜥王', types: ['dark','light'], rarity: 5,
        baseStats: { hp: 68, atk: 60, def: 62, spa: 88, spd: 68, spe: 80 },
        abilities: ['shadow_step'],
        learnset: { 1: ['dark_pulse','shadow_ball','foul_play'], 48: ['moonblast'] },
        description: '掌控虚空的蜥蜴之王，暗与光在其体内交融。',
        evolves: [], catchRate: 0, baseExp: 260
    },

    // ══════════════════════════════════
    // 守宫进化链B：晶石守宫线（亲密度）
    // ══════════════════════════════════
    crystal_gecko: {
        id: 'crystal_gecko', name: '晶石守宫', types: ['rock','dark'], rarity: 4,
        baseStats: { hp: 58, atk: 42, def: 68, spa: 50, spd: 60, spe: 42 },
        abilities: ['thick_shell'],
        learnset: { 1: ['shadow_sneak','rock_throw','harden'], 30: ['iron_defense'], 38: ['rock_slide'] },
        description: '体表长出宝石结晶的守宫，坚硬无比。',
        evolves: [{ to: 'diamond_dragon', method: 'level', value: 38 }],
        catchRate: 0, baseExp: 155
    },
    diamond_dragon: {
        id: 'diamond_dragon', name: '钻晶龙蜥', types: ['rock','dragon'], rarity: 5,
        baseStats: { hp: 82, atk: 58, def: 95, spa: 70, spd: 80, spe: 48 },
        abilities: ['thick_shell'],
        learnset: { 1: ['rock_slide','iron_defense','dragon_breath'], 48: ['stone_edge'] },
        description: '全身钻石结晶的龙蜥，防御力无人能及。',
        evolves: [], catchRate: 0, baseExp: 265
    },

    // ══════════════════════════════════
    // 小狗进化链A：银狼线
    // ══════════════════════════════════
    silver_wolf: {
        id: 'silver_wolf', name: '银牙狼', types: ['normal'], rarity: 4,
        baseStats: { hp: 68, atk: 62, def: 52, spa: 35, spd: 48, spe: 55 },
        abilities: ['intimidate'],
        learnset: { 1: ['bite','crunch','howl'], 30: ['take_down'], 38: ['outrage'] },
        description: '银色毛发，狼嚎能震慑百兽的变异狼。',
        evolves: [{ to: 'gray_wolf_king', method: 'level', value: 38 }],
        catchRate: 0, baseExp: 150
    },
    gray_wolf_king: {
        id: 'gray_wolf_king', name: '苍狼王', types: ['normal','dark'], rarity: 5,
        baseStats: { hp: 88, atk: 88, def: 68, spa: 50, spd: 65, spe: 72 },
        abilities: ['intimidate'],
        learnset: { 1: ['crunch','outrage','take_down'], 48: ['foul_play'] },
        description: '统率群狼的苍狼之王，一声嚎叫可令方圆十里兽群臣服。',
        evolves: [], catchRate: 0, baseExp: 260
    },

    // ══════════════════════════════════
    // 小狗进化链B：圣犬线（亲密度）
    // ══════════════════════════════════
    holy_hound: {
        id: 'holy_hound', name: '圣光犬', types: ['normal','light'], rarity: 4,
        baseStats: { hp: 65, atk: 48, def: 55, spa: 55, spd: 58, spe: 50 },
        abilities: ['inner_light'],
        learnset: { 1: ['bite','dazzling_gleam','wish'], 30: ['take_down'], 38: ['moonblast'] },
        description: '毛发金黄，散发治愈光芒的神圣之犬。',
        evolves: [{ to: 'celestial_hound', method: 'level', value: 38 }],
        catchRate: 0, baseExp: 155
    },
    celestial_hound: {
        id: 'celestial_hound', name: '天界神犬', types: ['light','dragon'], rarity: 5,
        baseStats: { hp: 82, atk: 62, def: 70, spa: 82, spd: 78, spe: 58 },
        abilities: ['inner_light'],
        learnset: { 1: ['moonblast','dazzling_gleam','wish'], 48: ['outrage'] },
        description: '从天界降临的神犬，光芒可治愈一切伤痛。',
        evolves: [], catchRate: 0, baseExp: 265
    },

    // ══════════════════════════════════
    // 第一章野生变异兽
    // ══════════════════════════════════
    gray_claw_rat: {
        id: 'gray_claw_rat', name: '灰爪鼠', types: ['normal'], rarity: 1,
        baseStats: { hp: 30, atk: 35, def: 25, spa: 20, spd: 25, spe: 45 },
        abilities: ['keen_eye'],
        learnset: { 1: ['scratch','tail_whip'], 6: ['bite'], 12: ['quick_attack'], 18: ['hyper_fang'] },
        description: '变异老鼠，体型如猫，爪子锋利。',
        evolves: [], catchRate: 45, baseExp: 50
    },
    poison_sting_bee: {
        id: 'poison_sting_bee', name: '毒刺蜂', types: ['bug','poison'], rarity: 1,
        baseStats: { hp: 28, atk: 30, def: 22, spa: 25, spd: 22, spe: 40 },
        abilities: ['swarm'],
        learnset: { 1: ['poison_sting','string_shot'], 8: ['bug_bite'], 14: ['toxic'], 20: ['pin_missile'] },
        description: '变异蜜蜂，针刺含剧毒。',
        evolves: [], catchRate: 45, baseExp: 48
    },
    iron_shell_roach: {
        id: 'iron_shell_roach', name: '铁壳蟑', types: ['bug','steel'], rarity: 2,
        baseStats: { hp: 40, atk: 28, def: 50, spa: 18, spd: 35, spe: 20 },
        abilities: ['thick_shell'],
        learnset: { 1: ['tackle','harden'], 10: ['bug_bite'], 16: ['iron_defense'], 22: ['metal_claw'] },
        description: '变异蟑螂，外壳坚硬如铁。',
        evolves: [], catchRate: 25, baseExp: 60
    },
    shadow_cat: {
        id: 'shadow_cat', name: '幽影猫', types: ['dark'], rarity: 2,
        baseStats: { hp: 32, atk: 30, def: 25, spa: 35, spd: 30, spe: 48 },
        abilities: ['shadow_step'],
        learnset: { 1: ['scratch','leer'], 8: ['bite'], 14: ['shadow_sneak'], 22: ['dark_pulse'] },
        description: '变异猫，能短暂隐身。',
        evolves: [], catchRate: 25, baseExp: 62
    },
    stone_skin_dog: {
        id: 'stone_skin_dog', name: '石皮犬', types: ['rock','normal'], rarity: 2,
        baseStats: { hp: 38, atk: 35, def: 40, spa: 18, spd: 30, spe: 25 },
        abilities: ['rock_head'],
        learnset: { 1: ['tackle','leer'], 8: ['bite'], 14: ['rock_throw'], 20: ['headbutt'] },
        description: '变异流浪犬，皮肤石化。',
        evolves: [], catchRate: 25, baseExp: 58
    },

    // ── BOSS ──
    giant_fang_dog: {
        id: 'giant_fang_dog', name: '巨牙犬', types: ['dark','normal'], rarity: 4,
        baseStats: { hp: 65, atk: 60, def: 50, spa: 40, spd: 45, spe: 40 },
        abilities: ['rabies'],
        learnset: { 1: ['bite','leer','howl','crunch'] },
        description: '曾经温顺的校犬，如今3米高，双眼血红。',
        evolves: [], catchRate: 8, baseExp: 150, isBoss: true
    }
};

// ═══ 性格/特性/辅助函数（不变） ═══
const NATURES = {
    hardy:{name:'认真',plus:null,minus:null}, lonely:{name:'孤独',plus:'atk',minus:'def'},
    brave:{name:'勇敢',plus:'atk',minus:'spe'}, adamant:{name:'固执',plus:'atk',minus:'spa'},
    bold:{name:'大胆',plus:'def',minus:'atk'}, relaxed:{name:'悠闲',plus:'def',minus:'spe'},
    timid:{name:'胆小',plus:'spe',minus:'atk'}, hasty:{name:'急躁',plus:'spe',minus:'def'},
    jolly:{name:'爽朗',plus:'spe',minus:'spa'}, naive:{name:'天真',plus:'spe',minus:'spd'},
    modest:{name:'内敛',plus:'spa',minus:'atk'}, mild:{name:'温和',plus:'spa',minus:'def'},
    quiet:{name:'冷静',plus:'spa',minus:'spe'}, calm:{name:'沉着',plus:'spd',minus:'atk'},
    gentle:{name:'温顺',plus:'spd',minus:'def'}, sassy:{name:'自大',plus:'spd',minus:'spe'},
    careful:{name:'慎重',plus:'spd',minus:'spa'}, quirky:{name:'奇特',plus:null,minus:null},
    serious:{name:'实干',plus:null,minus:null}, bashful:{name:'害羞',plus:null,minus:null},
    docile:{name:'坦率',plus:null,minus:null}, impish:{name:'淘气',plus:'def',minus:'spa'},
    lax:{name:'乐天',plus:'def',minus:'spd'}, rash:{name:'浮躁',plus:'spa',minus:'spd'},
    naughty:{name:'顽皮',plus:'atk',minus:'spd'}
};
const NATURE_KEYS = Object.keys(NATURES);

const ABILITIES = {
    keen_eye:{name:'锐利目光',desc:'命中率不会被降低'},
    swarm:{name:'虫群',desc:'HP低于1/3时虫系技能威力×1.5'},
    thick_shell:{name:'坚壳',desc:'受到物理伤害-15%'},
    shadow_step:{name:'暗影步',desc:'被攻击时30%概率闪避'},
    electric_field:{name:'电场',desc:'出场时降低对手速度1级'},
    rock_head:{name:'岩石头',desc:'不会受到反伤'},
    blaze_power:{name:'烈焰',desc:'火系技能伤害+20%'},
    ice_scales:{name:'冰鳞',desc:'受到特殊攻击伤害-15%'},
    rabies:{name:'狂犬病',desc:'HP低于30%时攻击+50%'},
    intimidate:{name:'威吓',desc:'出场时降低对手攻击1级'},
    inner_light:{name:'内在光芒',desc:'每回合恢复最大HP的1/16'}
};

function getNatureModifier(n, s) { const na=NATURES[n]; if(!na||!na.plus||!na.minus)return 1; return na.plus===s?1.1:na.minus===s?0.9:1; }
function calculateStat(b,l,iv,ev,n,s){return Math.floor(((2*b+iv+Math.floor(ev/4))*l/100+5)*getNatureModifier(n,s));}
function calculateHP(b,l,iv,ev){return Math.floor(((2*b+iv+Math.floor(ev/4))*l/100)+l+10);}

function createCreatureInstance(cid, lv, opts={}) {
    const t = CREATURES[cid]; if (!t) return null;
    const nk = opts.nature || NATURE_KEYS[Math.floor(Math.random()*NATURE_KEYS.length)];
    const ivs = opts.ivs || {hp:Math.floor(Math.random()*32),atk:Math.floor(Math.random()*32),def:Math.floor(Math.random()*32),spa:Math.floor(Math.random()*32),spd:Math.floor(Math.random()*32),spe:Math.floor(Math.random()*32)};
    const evs = {hp:0,atk:0,def:0,spa:0,spd:0,spe:0};
    const sk=[]; for(const[l,ss] of Object.entries(t.learnset)){if(parseInt(l)<=lv)ss.forEach(s=>{if(!sk.includes(s))sk.push(s);});}
    const as=sk.slice(-4); const pp={}; as.forEach(s=>{if(SKILLS[s])pp[s]=SKILLS[s].pp;});
    return {uid:Date.now()+Math.random().toString(36).substr(2,5),id:cid,name:t.name,types:[...t.types],
        level:lv,exp:0,nature:nk,ivs,evs,friendship:opts.friendship||50,
        ability:opts.ability||t.abilities[0],skills:as,skillPP:pp,status:null,
        currentHP:0,maxHP:0,stats:{},isWild:opts.isWild||false};
}
function refreshCreatureStats(c){const t=CREATURES[c.id];if(!t)return;
    c.maxHP=calculateHP(t.baseStats.hp,c.level,c.ivs.hp,c.evs.hp);
    c.stats.atk=calculateStat(t.baseStats.atk,c.level,c.ivs.atk,c.evs.atk,c.nature,'atk');
    c.stats.def=calculateStat(t.baseStats.def,c.level,c.ivs.def,c.evs.def,c.nature,'def');
    c.stats.spa=calculateStat(t.baseStats.spa,c.level,c.ivs.spa,c.evs.spa,c.nature,'spa');
    c.stats.spd=calculateStat(t.baseStats.spd,c.level,c.ivs.spd,c.evs.spd,c.nature,'spd');
    c.stats.spe=calculateStat(t.baseStats.spe,c.level,c.ivs.spe,c.evs.spe,c.nature,'spe');
    if(c.currentHP===undefined||c.currentHP<=0)c.currentHP=c.maxHP;
    c.currentHP=Math.min(c.currentHP,c.maxHP);}
function getExpForLevel(l){return Math.floor((l*l*l)/2.5);}
function getRandomNature(){return NATURE_KEYS[Math.floor(Math.random()*NATURE_KEYS.length)];}