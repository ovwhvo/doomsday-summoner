// ═══════════════════════════════════════════
// 末世召唤师 — 剧情数据
// ═══════════════════════════════════════════

const STORY = {
    // ── 开场剧情 ──
    prologue: [
        { speaker: '', text: '2027年3月15日，下午2:17。', type: 'narrator' },
        { speaker: '', text: '你在晨光中学高三(3)班的教室里。\n窗外的天空突然变成了诡异的紫色。', type: 'narrator' },
        { speaker: '', text: '老师停下了讲课，所有人都涌向窗口。\n一道巨大的光柱从天际坠落，整个世界开始颤抖。', type: 'narrator' },
        { speaker: '', text: '然后——白光吞噬了一切。', type: 'emphasis' },
        { speaker: '', text: '...', type: 'narrator', delay: 1000 },
    ],

    // ── 第一章剧情 ──
    ch1_awakening: [
        { speaker: '', text: '三天后...', type: 'narrator', delay: 1500 },
        { speaker: '', text: '你睁开眼睛，发现自己被压在倒塌的课桌下。', type: 'narrator' },
        { speaker: '', text: '教室已经面目全非——天花板塌了一半，\n墙壁上爬满了从未见过的藤蔓植物。', type: 'narrator' },
        { speaker: '', text: '更令人震惊的是——窗外的景色完全变了。\n原本6层的教学楼，现在似乎有几十层高。\n远处的城市天际线变得无比遥远。', type: 'narrator' },
        { speaker: '', text: '地球变大了。', type: 'emphasis' },
        { speaker: '', text: '你挣扎着站起来，发现手上多了一个\n奇异的发光纹路——那是觉醒的印记。', type: 'narrator' },
        { speaker: '', text: '突然，脑海中涌入一道冰冷的声音——', type: 'narrator' },
        { speaker: '系统', text: '【叮——】\n检测到适格者意识恢复。\n正在绑定职业者系统...', type: 'system' },
        { speaker: '', text: '你眼前突然浮现半透明的光屏，\n上面闪烁着密密麻麻的文字。', type: 'narrator' },
        { speaker: '系统', text: '═══ 职业者系统 ═══\n\n宿主已觉醒。\n检测到觉醒属性：契约共鸣\n对应职业：【召唤师】\n\n召唤师——最稀有的职业之一（占比2%）\n核心能力：与变异兽建立灵魂契约，\n驱使契约兽进行战斗。', type: 'system' },
        { speaker: '系统', text: '【新手引导】\n\n召唤师规则：\n① 最多可持有 6 份契约\n② 战斗时由契约兽出战，召唤师负责指挥\n③ 通过击败变异兽获得经验值升级\n④ 契约兽达到条件可进化为更强形态\n⑤ 使用「契约卷轴」可捕捉野生变异兽', type: 'system' },
        { speaker: '系统', text: '【操作指南】\n\nWASD/方向键 — 移动\nE键 — 互动（对话/搜索/确认）\nESC键 — 保存游戏\n\n到达地图边缘的「门」时\n会自动进入相邻区域。', type: 'system' },
        { speaker: '系统', text: '正在加载第一章数据...\n\n━━━ 第一章：觉醒 ━━━\n\n「末日降临后的第一天，\n你在废墟中醒来。\n寻找伙伴，离开这里。」', type: 'system' },
        { speaker: '', text: '光屏消散了。你揉了揉眼睛，\n耳边传来了微弱的声音。', type: 'narrator' },
        { speaker: '???', text: '...你终于醒了...', type: 'dialogue' },
        { speaker: '林小雨', text: '太好了！你没事！\n我是林小雨，你的同班同学。', type: 'dialogue' },
        { speaker: '林小雨', text: '三天前天降白光之后，一切都变了。\n外面到处都是变异的动物...太可怕了。', type: 'dialogue' },
        { speaker: '林小雨', text: '我看到你手上的纹路...\n那是职业者的觉醒印记！\n你觉醒了！', type: 'dialogue' },
        { speaker: '', text: '你低头看着手上的纹路，\n它散发着微弱的光芒。', type: 'narrator' },
        { speaker: '系统', text: '【觉醒完成】\n\n你已觉醒为【召唤师】！\n\n▸ 接下来请前往「操场」寻找你的第一位契约兽\n▸ 使用 WASD 移动，朝北面的门走去\n▸ 按 E 可以与NPC对话或搜索物品', type: 'system' },
    ],

    ch1_playground_discovery: [
        { speaker: '', text: '你和林小雨来到操场。\n曾经平整的操场现在杂草丛生。', type: 'narrator' },
        { speaker: '林小雨', text: '快看！那里好像有什么东西...', type: 'dialogue' },
        { speaker: '', text: '操场角落的花坛中，\n一只幼小的变异兽正蜷缩着身体，\n发出微弱的呜咽声。', type: 'narrator' },
        { speaker: '???', text: '...脑海中的声音再次响起...', type: 'narrator' },
        { speaker: '神秘声音', text: '年轻的召唤师...\n选择你的第一位伙伴吧。', type: 'dialogue' },
        { speaker: '系统提示', text: '请选择你的初始契约兽！', type: 'system' },
    ],

    // ── 初始契约兽选择 ──
    starter_choice: {
        title: '选择你的第一位契约兽伙伴',
        options: [
            {
                id: 'mutant_rooster',
                name: '🐔 变异大公鸡',
                desc: '火属性 · 攻守平衡型\n变异后体型如羊，头顶燃烧着烈焰鸡冠。\n进化链A：烈焰雄鸡→不死火凰(火/龙)\n进化链B：雷鸣战鸡→天雷神鸡(火/电)',
                type: 'fire'
            },
            {
                id: 'mutant_gecko',
                name: '🦎 变异守宫',
                desc: '暗属性 · 特攻闪避型\n变异后体表深紫，能完全隐身于阴影中。\n进化链A：暗影蜥蜴→虚空蜥王(暗/光)\n进化链B：晶石守宫→钻晶龙蜥(岩/龙)',
                type: 'dark'
            },
            {
                id: 'mutant_puppy',
                name: '🐕 变异小狗',
                desc: '普通属性 · 肉盾辅助型\n变异后毛发雪白，眼睛闪烁星光的忠诚幼犬。\n进化链A：银牙狼→苍狼王(普/暗)\n进化链B：圣光犬→天界神犬(光/龙)',
                type: 'normal'
            }
        ]
    },

    ch1_after_starter: [
        { speaker: '', text: '你与选定的变异兽之间，\n一道光芒将你们连接在一起。', type: 'narrator' },
        { speaker: '系统提示', text: '契约建立成功！\n你的第一只契约兽加入了队伍。', type: 'system' },
        { speaker: '神秘声音', text: '很好...带着你的伙伴，\n去寻找离开这里的方法吧。', type: 'dialogue' },
        { speaker: '神秘声音', text: '这个世界已经不同了。\n你需要变得更强。', type: 'dialogue' },
        { speaker: '林小雨', text: '太神奇了！你居然能和变异兽签订契约！\n我们应该先探索一下这栋楼。', type: 'dialogue' },
        { speaker: '系统提示', text: '【新任务】\n探索晨光中学废墟，寻找出路。\n提示：使用 WASD 移动，E 键互动。', type: 'system' },
    ],

    ch1_boss_encounter: [
        { speaker: '', text: '你来到了学校大门前...\n但一个庞大的身影挡住了去路。', type: 'narrator' },
        { speaker: '', text: '那是一只体型巨大的变异犬。\n你认出了它——曾经温顺的校犬「阿黄」。', type: 'narrator' },
        { speaker: '', text: '但现在，它有3米高，双眼血红，\n牙齿如匕首般锋利。', type: 'narrator' },
        { speaker: '巨牙犬', text: '「吼！！！」', type: 'dialogue' },
        { speaker: '系统提示', text: 'BOSS战：巨牙犬 Lv.15\n击败它才能离开学校！', type: 'system' },
    ],

    ch1_boss_victory: [
        { speaker: '', text: '巨牙犬发出一声哀嚎，\n庞大的身躯轰然倒下。', type: 'narrator' },
        { speaker: '', text: '它血红的眼睛渐渐恢复了清明...\n似乎认出了你。', type: 'narrator' },
        { speaker: '巨牙犬', text: '（轻轻蹭了蹭你的手）', type: 'dialogue' },
        { speaker: '林小雨', text: '它...它好像恢复意识了...', type: 'dialogue' },
        { speaker: '', text: '巨牙犬缩小回了普通大小，\n安静地趴在你脚边。', type: 'narrator' },
        { speaker: '系统提示', text: '你击败了BOSS：巨牙犬！\n获得大量经验值！\n\n【第一章「觉醒」完成】', type: 'system' },
        { speaker: '', text: '你推开学校大门，\n外面是更加广阔的末世废墟...\n\n你的旅程，才刚刚开始。', type: 'narrator' },
    ],

    // ── 对话数据 ──
    dialogues: {
        ch1_chen_cafeteria: [
            { speaker: '陈老师', text: '还好你们没事...\n我是这里的体育老师。', type: 'dialogue' },
            { speaker: '陈老师', text: '食堂的储藏室还有一些食物，\n我可以分一些给你们。', type: 'dialogue' },
            { speaker: '陈老师', text: '你们受伤了吗？\n在这里休息一下吧，\n这里相对安全。', type: 'dialogue' },
            { speaker: '系统提示', text: '陈老师的食堂是安全区，\n可以在此恢复契约兽的HP。', type: 'system' },
        ],
        ch1_lin_playground: [
            { speaker: '林小雨', text: '操场那边好像有什么东西在动...\n我们要去看看吗？', type: 'dialogue' },
        ]
    },

    // ── 任务数据 ──
    quests: {
        ch1_explore: {
            id: 'ch1_explore',
            name: '探索晨光中学',
            type: 'main',
            desc: '探索学校各区域，寻找出路。',
            objectives: [
                { id: 'visit_gym', text: '探索体育馆', done: false },
                { id: 'visit_cafe', text: '探索食堂', done: false },
                { id: 'visit_gate', text: '到达学校大门', done: false },
            ],
            reward: { exp: 50, items: { potion: 2 } }
        },
        ch1_catch: {
            id: 'ch1_catch',
            name: '契约的纽带',
            type: 'main',
            desc: '捕捉你的第一只野生变异兽。',
            objectives: [
                { id: 'catch_first', text: '使用契约卷轴捕捉一只变异兽', done: false },
            ],
            reward: { exp: 30, items: { contract_scroll: 3 } }
        }
    }
};