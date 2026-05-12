// ═══════════════════════════════════════════
// 末世召唤师 — 第一章地图数据（修复版）
// 出口系统：door=[当前位置X,Y], target=目标地图ID, sp=[出生X,Y]
// 从门出去后一定出现在对面目标地图的门旁边
// ═══════════════════════════════════════════

const TILE_TYPES = {
    '草': { walkable: true, name: '草地', css: 'tile-grass' },
    '废': { walkable: true, name: '废墟', css: 'tile-ruins', searchable: true },
    '墙': { walkable: false, name: '墙壁', css: 'tile-wall' },
    '路': { walkable: true, name: '走廊', css: 'tile-floor' },
    '门': { walkable: true, name: '通道', css: 'tile-door', isExit: true },
    '木': { walkable: false, name: '树木', css: 'tile-tree' },
    '水': { walkable: false, name: '水域', css: 'tile-water' },
    '箱': { walkable: true, name: '宝箱', css: 'tile-chest', interactive: true },
    '跑': { walkable: true, name: '跑道', css: 'tile-floor' },
    '桌': { walkable: false, name: '课桌', css: 'tile-desk' },
    '椅': { walkable: true, name: '椅子', css: 'tile-floor' },
    '书': { walkable: false, name: '书架', css: 'tile-ruins' },
    '器': { walkable: false, name: '器材', css: 'tile-ruins' },
    '台': { walkable: false, name: '讲台', css: 'tile-desk' },
    '梯': { walkable: true, name: '楼梯', css: 'tile-stairs', isExit: true },
    '花': { walkable: true, name: '花坛', css: 'tile-grass', searchable: true },
    '安': { walkable: true, name: '安全区', css: 'tile-safe', isHeal: true },
    '空': { walkable: true, name: '空地', css: 'tile-floor' },
    '焰': { walkable: true, name: '光柱', css: 'tile-pylon', isPylon: true }
};

const CHAPTER1_MAPS = {
    // ── 新手教程空间 ── 选完初始宠物后通过门进入教室
    ch1_tutorial: {
        id: 'ch1_tutorial',
        name: '奇异空间',
        width: 10, height: 8,
        tiles: [
            ['墙','墙','墙','墙','墙','墙','墙','墙','墙','墙'],
            ['墙','空','空','空','空','空','空','空','空','墙'],
            ['墙','空','空','空','空','空','空','空','空','墙'],
            ['墙','空','空','空','焰','空','空','空','空','墙'],
            ['墙','空','空','空','空','空','空','空','空','墙'],
            ['墙','空','空','空','空','空','空','空','空','墙'],
            ['墙','空','空','空','门','空','空','空','空','墙'],
            ['墙','墙','墙','墙','墙','墙','墙','墙','墙','墙']
        ],
        exits: [{ door: [4,6], target: 'ch1_classroom', sp: [5,1] }],
        npcs: [],
        encounters: { rate: 0, pool: [] },
        events: [{ trigger: 'enter', condition: '!flag.tutorial_done', action: 'tutorial_start' }],
        items: [],
        playerStart: { x: 4, y: 4 }
    },

    // ── 教室 ── 北门(5,0)→走廊  南门回来是教程
    ch1_classroom: {
        id: 'ch1_classroom',
        name: '教室',
        width: 12, height: 8,
        tiles: [
            ['墙','墙','墙','墙','墙','门','墙','墙','墙','墙','墙','墙'],
            ['桌','椅','桌','椅','桌','路','桌','椅','桌','椅','桌','废'],
            ['桌','椅','桌','椅','桌','路','桌','椅','桌','椅','桌','废'],
            ['废','废','桌','椅','桌','路','废','废','桌','椅','废','废'],
            ['废','废','废','废','路','路','路','废','废','废','废','废'],
            ['废','路','路','路','路','路','路','路','废','废','废','废'],
            ['墙','墙','路','台','路','路','路','路','墙','墙','废','废'],
            ['墙','墙','墙','墙','墙','墙','墙','墙','墙','墙','墙','墙']
        ],
        exits: [
            { door: [5,0], target: 'ch1_corridor_2f', sp: [1,1] },
        ],
        npcs: [],
        encounters: { rate: 0, pool: [] },
        events: [
            { trigger: 'search', x: 11, y: 1, action: 'ch1_find_herb', once: true }
        ],
        items: [{ x: 11, y: 1, id: 'herb', count: 2 }],
        playerStart: { x: 5, y: 4 }
    },

    // ── 二楼走廊 ──
    // 西门(1,0)←教室  中门(6,0)→食堂  东门(11,0)→体育馆
    // 南门(6,4)→大厅
    ch1_corridor_2f: {
        id: 'ch1_corridor_2f',
        name: '二楼走廊',
        width: 16, height: 5,
        tiles: [
            ['墙','门','墙','墙','墙','墙','门','墙','墙','墙','墙','门','墙','墙','墙','墙'],
            ['路','路','路','路','路','路','路','路','路','路','路','路','路','路','路','路'],
            ['废','废','废','废','废','废','路','废','废','废','废','废','废','废','废','废'],
            ['废','废','废','废','废','废','路','废','废','废','废','废','废','废','废','废'],
            ['墙','墙','墙','墙','墙','墙','门','墙','墙','墙','墙','墙','墙','墙','墙','墙']
        ],
        exits: [
            { door: [1,0],  target: 'ch1_classroom',   sp: [5,1] },   // 西→教室(教室北门旁)
            { door: [6,0],  target: 'ch1_cafeteria',   sp: [5,1] },   // 中→食堂(食堂北门旁)
            { door: [11,0], target: 'ch1_gym',          sp: [5,1] },   // 东→体育馆(体育馆北门旁)
            { door: [6,4],  target: 'ch1_hall',         sp: [4,1] },   // 南→大厅(大厅北门旁)
        ],
        npcs: [],
        encounters: {
            rate: 0.08,
            pool: [
                { id: 'gray_claw_rat', levelMin: 3, levelMax: 6, weight: 50 },
                { id: 'poison_sting_bee', levelMin: 3, levelMax: 5, weight: 30 },
                { id: 'shadow_cat', levelMin: 4, levelMax: 6, weight: 20 }
            ]
        },
        events: [],
        items: []
    },

    // ── 食堂 ── 北门(5,0)→走廊
    ch1_cafeteria: {
        id: 'ch1_cafeteria',
        name: '食堂',
        width: 12, height: 8,
        tiles: [
            ['墙','墙','墙','墙','墙','门','墙','墙','墙','墙','墙','墙'],
            ['桌','椅','桌','椅','废','路','废','桌','椅','桌','椅','废'],
            ['桌','椅','桌','椅','废','路','废','桌','椅','桌','椅','废'],
            ['废','废','废','废','废','路','路','路','路','废','废','废'],
            ['废','路','路','路','路','路','路','路','废','废','箱','废'],
            ['废','路','废','废','废','路','废','废','废','废','废','废'],
            ['废','路','废','安','废','路','废','废','废','废','废','废'],
            ['墙','墙','墙','墙','墙','墙','墙','墙','墙','墙','墙','墙']
        ],
        exits: [
            { door: [5,0], target: 'ch1_corridor_2f', sp: [6,1] }
        ],
        npcs: [
            { id: 'chen_teacher', name: '陈老师', x: 3, y: 6, dialogue: 'ch1_chen_cafeteria', sprite: '师' }
        ],
        encounters: {
            rate: 0.1,
            pool: [
                { id: 'iron_shell_roach', levelMin: 4, levelMax: 7, weight: 50 },
                { id: 'gray_claw_rat', levelMin: 3, levelMax: 5, weight: 50 }
            ]
        },
        events: [
            { trigger: 'search', x: 10, y: 4, action: 'ch1_find_supplies', once: true },
            { trigger: 'step', x: 3, y: 6, action: 'ch1_heal_zone' }
        ],
        items: [
            { x: 10, y: 4, id: 'potion', count: 1 },
            { x: 10, y: 4, id: 'berry', count: 3 }
        ]
    },

    // ── 体育馆 ── 北门(5,0)→走廊
    ch1_gym: {
        id: 'ch1_gym',
        name: '体育馆',
        width: 14, height: 10,
        tiles: [
            ['墙','墙','墙','墙','墙','门','墙','墙','墙','墙','墙','墙','墙','墙'],
            ['废','废','废','废','废','路','废','废','废','废','废','废','废','废'],
            ['废','跑','跑','跑','跑','路','跑','跑','跑','跑','废','废','废','废'],
            ['废','跑','跑','跑','跑','路','跑','跑','跑','跑','废','废','废','废'],
            ['废','跑','跑','跑','跑','路','跑','跑','跑','跑','废','废','废','废'],
            ['废','跑','跑','跑','跑','路','跑','跑','跑','跑','废','废','废','废'],
            ['废','跑','跑','跑','跑','路','跑','跑','跑','跑','废','废','废','废'],
            ['废','废','废','废','废','路','废','废','废','废','废','废','废','废'],
            ['废','废','废','废','废','路','废','废','箱','废','废','废','废','废'],
            ['墙','墙','墙','墙','墙','墙','墙','墙','墙','墙','墙','墙','墙','墙']
        ],
        exits: [
            { door: [5,0], target: 'ch1_corridor_2f', sp: [11,1] }
        ],
        npcs: [],
        encounters: {
            rate: 0.15,
            pool: [
                { id: 'stone_skin_dog', levelMin: 5, levelMax: 8, weight: 40 },
                { id: 'gray_claw_rat', levelMin: 4, levelMax: 7, weight: 30 },
                { id: 'poison_sting_bee', levelMin: 4, levelMax: 6, weight: 30 }
            ]
        },
        events: [
            { trigger: 'search', x: 8, y: 8, action: 'ch1_find_scroll', once: true }
        ],
        items: [{ x: 8, y: 8, id: 'contract_scroll', count: 2 }]
    },

    // ── 一楼大厅 ── 北门(4,0)→走廊  南门(4,5)→操场
    ch1_hall: {
        id: 'ch1_hall',
        name: '一楼大厅',
        width: 10, height: 6,
        tiles: [
            ['墙','墙','墙','墙','门','门','墙','墙','墙','墙'],
            ['废','废','废','路','路','路','路','废','废','废'],
            ['废','废','废','路','路','路','路','废','废','废'],
            ['废','废','废','路','路','路','路','废','废','废'],
            ['废','废','废','路','路','路','路','废','废','废'],
            ['墙','墙','墙','墙','门','门','墙','墙','墙','墙']
        ],
        exits: [
            { door: [4,0], target: 'ch1_corridor_2f', sp: [6,3] },
            { door: [4,5], target: 'ch1_playground', sp: [4,1] }
        ],
        npcs: [],
        encounters: {
            rate: 0.1,
            pool: [
                { id: 'gray_claw_rat', levelMin: 4, levelMax: 6, weight: 60 },
                { id: 'shadow_cat', levelMin: 5, levelMax: 7, weight: 40 }
            ]
        },
        events: [],
        items: []
    },

    // ── 操场 ── 北门(4,0)→大厅  南门(5,9)→校门
    ch1_playground: {
        id: 'ch1_playground',
        name: '操场',
        width: 14, height: 10,
        tiles: [
            ['墙','墙','墙','墙','门','门','墙','墙','墙','墙','墙','墙','墙','墙'],
            ['草','草','废','废','草','草','草','草','草','草','草','草','草','草'],
            ['草','废','墙','墙','废','草','跑','跑','跑','草','草','草','草','草'],
            ['草','废','墙','墙','废','草','跑','跑','跑','草','草','草','草','草'],
            ['草','废','废','路','废','草','跑','跑','跑','草','草','草','草','草'],
            ['草','草','废','废','草','草','草','草','草','草','草','草','草','草'],
            ['草','草','草','草','草','草','草','草','草','草','草','草','草','草'],
            ['草','草','草','草','草','草','草','草','花','花','草','草','草','草'],
            ['草','草','草','草','草','草','草','草','花','花','草','草','草','草'],
            ['墙','墙','墙','墙','墙','门','墙','墙','墙','墙','墙','墙','墙','墙']
        ],
        exits: [
            { door: [4,0], target: 'ch1_hall',  sp: [4,4] },
            { door: [5,9], target: 'ch1_gate',  sp: [4,1] }
        ],
        npcs: [
            { id: 'lin_xiaoyu', name: '林小雨', x: 5, y: 5, dialogue: 'ch1_lin_playground', sprite: '林' }
        ],
        encounters: {
            rate: 0.12,
            pool: [
                { id: 'stone_skin_dog', levelMin: 5, levelMax: 8, weight: 50 },
                { id: 'gray_claw_rat', levelMin: 4, levelMax: 6, weight: 30 },
                { id: 'poison_sting_bee', levelMin: 4, levelMax: 6, weight: 20 }
            ]
        },
        events: [],
        items: [{ x: 8, y: 7, id: 'berry', count: 2 }]
    },

    // ── 学校大门 ── 北门(4,0)→操场
    ch1_gate: {
        id: 'ch1_gate',
        name: '学校大门',
        width: 10, height: 6,
        tiles: [
            ['墙','墙','墙','墙','门','门','墙','墙','墙','墙'],
            ['草','草','草','路','路','路','路','草','草','草'],
            ['草','草','草','路','路','路','路','草','草','草'],
            ['废','废','废','路','路','路','路','废','废','废'],
            ['废','废','废','路','路','路','路','废','废','废'],
            ['墙','墙','墙','墙','墙','墙','墙','墙','墙','墙']
        ],
        exits: [
            { door: [4,0], target: 'ch1_playground', sp: [5,8] }
        ],
        npcs: [],
        encounters: { rate: 0, pool: [] },
        events: [
            { trigger: 'enter', condition: '!flag.ch1_boss', action: 'ch1_boss_encounter' }
        ],
        items: [],
        isBossArea: true,
        boss: { id: 'giant_fang_dog', level: 15 }
    }
};