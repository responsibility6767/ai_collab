import { world, system, ItemStack } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";

const CLANS = ["宇智波", "日向", "漩渦", "無氏族"];
const NATURES = ["火", "水", "雷", "風", "土"];
const ITEMS = {
  "§6忍者之書§r": "book",
  "§e忍者面板§r": "panel",
  "§c火遁·豪火球之術§r": "fire",
  "§b雷遁·千鳥§r": "chidori",
  "§9水遁·水龍彈之術§r": "water",
  "§d影分身之術§r": "clone",
  "§f瞬身之術§r": "teleport",
  "§4氏族瞳術§r": "dojutsu",
  "§a風遁·螺旋丸§r": "rasengan",
  "§6土遁·土流壁§r": "wall",
  "§e任務卷軸§r": "mission",
  "§c叛忍召喚卷軸§r": "boss",
  "§5氏族秘術§r": "clan_jutsu",
  "§2風遁·大突破§r": "wind",
  "§6土遁·裂地掌§r": "earth",
  "§e忍者老師召喚§r": "sensei",
  "§a忍者村建造卷軸§r": "village",
  "§c九尾召喚卷軸§r": "kyubi",
  "§c尾獸召喚卷軸§r": "biju",
  "§5曉組織召喚卷軸§r": "akatsuki",
  "§b查克拉藥水§r": "potion",
  "§a忍者跳§r": "jump",
  "§9水上行走§r": "waterwalk",
  "§e替身術§r": "substitute",
  "§c八門遁甲§r": "gates",
  "§e飛雷神之術§r": "hiraishin",
  "§a仙人模式§r": "sage",
  "§d醫療忍術§r": "heal",
  "§5須佐能乎§r": "susanoo",
  "§c九尾查克拉模式§r": "kurama",
  "§2DNA注射器§r": "dna",
  "§c仇恨鎖定§r": "lock",
  "§5穢土轉生§r": "edo",
  "§7屍鬼封盡§r": "shiki",
  "§6大蛇丸召喚§r": "orochimaru",
  "§e三代火影召喚§r": "hiruzen",
  "§c我愛羅尾獸化§r": "gaara",
  "§5有名忍者召喚§r": "famous",
  "§6劇情卷軸§r": "story",
  "§a修行之葉§r": "training",
  "§c尾獸外衣§r": "cloak",
  "§5咒印§r": "curse",
};

function get(p, k, d) { const v = p.getDynamicProperty("nrt:" + k); return v === undefined ? d : v; }
function set(p, k, v) { p.setDynamicProperty("nrt:" + k, v); }
function maxChakra(p) { return 100 + (get(p, "level", 1) - 1) * 20 + get(p, "cha", 0) * 20; }

function give(p, typeId, name) {
  const it = new ItemStack(typeId, 1); it.nameTag = name;
  p.getComponent("inventory").container.addItem(it);
}
function giveKit(p) {
  give(p, "nrt:ninja_book", "§6忍者之書§r");
  give(p, "minecraft:paper", "§e忍者面板§r");
  give(p, "minecraft:blaze_powder", "§c火遁·豪火球之術§r");
  give(p, "minecraft:prismarine_crystals", "§b雷遁·千鳥§r");
  give(p, "minecraft:heart_of_the_sea", "§9水遁·水龍彈之術§r");
  give(p, "minecraft:arrow", "§7苦無§r");
  give(p, "minecraft:ender_pearl", "§f瞬身之術§r");
  give(p, "minecraft:spider_eye", "§4氏族瞳術§r");
  give(p, "minecraft:wind_charge", "§a風遁·螺旋丸§r");
  give(p, "minecraft:dirt", "§6土遁·土流壁§r");
  give(p, "minecraft:map", "§e任務卷軸§r");
  give(p, "minecraft:totem_of_undying", "§c叛忍召喚卷軸§r");
  give(p, "minecraft:nether_star", "§5氏族秘術§r");
  give(p, "minecraft:feather", "§2風遁·大突破§r");
  give(p, "minecraft:stone", "§6土遁·裂地掌§r");
  give(p, "minecraft:bell", "§e忍者老師召喚§r");
  give(p, "minecraft:structure_block", "§a忍者村建造卷軸§r");
  give(p, "minecraft:dragon_egg", "§c九尾召喚卷軸§r");
  give(p, "minecraft:egg", "§c尾獸召喚卷軸§r");
  give(p, "minecraft:banner_pattern", "§5曉組織召喚卷軸§r");
  give(p, "minecraft:rabbit_foot", "§a忍者跳§r");
  give(p, "minecraft:lily_pad", "§9水上行走§r");
  give(p, "minecraft:oak_log", "§e替身術§r");
  give(p, "minecraft:redstone", "§c八門遁甲§r");
  give(p, "minecraft:golden_carrot", "§e飛雷神之術§r");
  give(p, "minecraft:glow_berries", "§a仙人模式§r");
  give(p, "minecraft:ghast_tear", "§d醫療忍術§r");
  give(p, "minecraft:flint", "手裏劍"); give(p, "minecraft:tnt", "起爆符"); give(p, "minecraft:diamond_sword", "草薙劍");
}

world.afterEvents.playerSpawn.subscribe((e) => {
  const p = e.player;
  if (get(p, "given", false) && !get(p, "given_v15", false)) { set(p, "given_v15", true);
    p.sendMessage("§a全集元素加入：塵遁/嵐遁/灼遁/晶遁/伊邪那岐/無限月讀/轉生眼等。"); }
  if (get(p, "given", false) && !get(p, "given_v13", false)) { set(p, "given_v13", true);
    give(p, "minecraft:book", "§6劇情卷軸§r"); give(p, "minecraft:oak_leaves", "§a修行之葉§r");
    give(p, "minecraft:blaze_rod", "§c尾獸外衣§r"); give(p, "minecraft:purple_dye", "§5咒印§r");
    p.sendMessage("§a國外模組靈感加入：劇情章節、修行、尾獸外衣、咒印、血繼限界隨機。"); }
  if (get(p, "given", false) && !get(p, "given_v12", false)) { set(p, "given_v12", true);
    give(p, "minecraft:netherite_ingot", "§5有名忍者召喚§r");
    p.sendMessage("§a疾風傳有名忍術與人物加入：佩恩、斑、鼬、卡卡西等。"); }
  if (get(p, "given", false) && !get(p, "given_v11", false)) { set(p, "given_v11", true);
    give(p, "minecraft:ender_eye", "§5穢土轉生§r"); give(p, "minecraft:wither_skeleton_skull", "§7屍鬼封盡§r");
    give(p, "minecraft:egg", "§6大蛇丸召喚§r"); give(p, "minecraft:golden_helmet", "§e三代火影召喚§r"); give(p, "minecraft:sand", "§c我愛羅尾獸化§r");
    p.sendMessage("§a獲得第72集元素：穢土轉生、屍鬼封盡、大蛇丸、三代火影、我愛羅尾獸化。"); }
  if (get(p, "given", false) && !get(p, "given_v10", false)) { set(p, "given_v10", true);
    give(p, "minecraft:compass", "§c仇恨鎖定§r");
    p.sendMessage("§a忍術卷軸補齊至 66 種，獲得仇恨鎖定。"); }
  if (get(p, "given", false) && !get(p, "given_v09", false)) { set(p, "given_v09", true);
    give(p, "minecraft:flint", "手裏劍"); give(p, "minecraft:tnt", "起爆符"); give(p, "minecraft:diamond_sword", "草薙劍");
    p.sendMessage("§a獲得忍術卷軸包（20 種忍術）與忍具：手裏劍、起爆符、草薙劍。"); }
  if (get(p, "given", false) && !get(p, "given_v08", false)) { set(p, "given_v08", true); give(p, "minecraft:rabbit_foot", "§a忍者跳§r"); give(p, "minecraft:lily_pad", "§9水上行走§r"); give(p, "minecraft:oak_log", "§e替身術§r"); give(p, "minecraft:redstone", "§c八門遁甲§r"); give(p, "minecraft:golden_carrot", "§e飛雷神之術§r"); give(p, "minecraft:glow_berries", "§a仙人模式§r"); give(p, "minecraft:ghast_tear", "§d醫療忍術§r"); }
  if (get(p, "given", false) && !get(p, "given_v07", false)) { set(p, "given_v07", true); give(p, "minecraft:egg", "§c尾獸召喚卷軸§r"); give(p, "minecraft:banner_pattern", "§5曉組織召喚卷軸§r"); }
  if (get(p, "given", false) && !get(p, "given_v06", false)) { set(p, "given_v06", true); give(p, "minecraft:structure_block", "§a忍者村建造卷軸§r"); give(p, "minecraft:dragon_egg", "§c九尾召喚卷軸§r"); }
  if (get(p, "given", false) && !get(p, "given_v05", false)) { set(p, "given_v05", true); give(p, "minecraft:nether_star", "§5氏族秘術§r"); give(p, "minecraft:feather", "§2風遁·大突破§r"); give(p, "minecraft:stone", "§6土遁·裂地掌§r"); give(p, "minecraft:bell", "§e忍者老師召喚§r"); }
  if (get(p, "given", false) && !get(p, "given_v04", false)) { set(p, "given_v04", true); give(p, "minecraft:wind_charge", "§a風遁·螺旋丸§r"); give(p, "minecraft:dirt", "§6土遁·土流壁§r"); give(p, "minecraft:map", "§e任務卷軸§r"); give(p, "minecraft:totem_of_undying", "§c叛忍召喚卷軸§r"); }
  if (get(p, "given", false) && !get(p, "given_v03", false)) { set(p, "given_v03", true); give(p, "minecraft:ender_pearl", "§f瞬身之術§r"); give(p, "minecraft:spider_eye", "§4氏族瞳術§r"); }
  if (!get(p, "given", false)) { set(p, "given", true); set(p, "given_v03", true); set(p, "given_v04", true); set(p, "given_v05", true); set(p, "given_v06", true); set(p, "given_v07", true); set(p, "given_v08", true); set(p, "given_v09", true); set(p, "given_v10", true); set(p, "given_v11", true); set(p, "given_v12", true); set(p, "given_v13", true); set(p, "given_v15", true); set(p, "chakra", 100); set(p, "level", 1); set(p, "xp", 0); set(p, "points", 0); giveKit(p); p.sendMessage("§6歡迎來到忍者世界！長按「忍者之書」隨機決定氏族與屬性。"); }
});

function chooseClan(p) {
  if (get(p, "clan", "")) { p.sendMessage(`§e你已經是${get(p,"clan","")}一族，屬性${get(p,"nature","")}遁。氏族與屬性為隨機決定，不可更改。`); return; }
  const clan = CLANS[Math.floor(Math.random() * CLANS.length)];
  const village = ["木葉村","砂隱村","霧隱村","雲隱村","岩隱村"][Math.floor(Math.random() * 5)];
  set(p, "village", village);
  const nature = Math.random() < 0.1 ? "無" : NATURES[Math.floor(Math.random() * NATURES.length)];
  set(p, "clan", clan); set(p, "nature", nature);
  const kekkei = Math.random() < 0.25 ? ["冰遁","熔遁","沸遁","木遁","磁遁"][Math.floor(Math.random()*5)] : "無";
  set(p, "kekkei", kekkei); if (kekkei !== "無") p.sendMessage(`§d覺醒血繼限界：${kekkei}！`);
  sfx(p, "nrt.levelup"); p.sendMessage(`§a命運決定！你出生於${village}，成為${clan}一族的忍者，查克拉屬性：${nature}遁！長按忍術物品施放，長按忍者面板查看狀態。`);
}


async function quickJutsu(p) {
  const quick = ["火遁·豪火球之術","雷遁·千鳥","水遁·水龍彈之術","風遁·螺旋丸","土遁·土流壁","影分身之術","瞬身之術","天照"];
  const form = new ActionFormData().title("忍術快捷欄");
  for (const n of quick) form.button(n);
  const r = await form.show(p);
  if (!r.canceled) castGeneric(p, quick[r.selection]);
}
async function jutsuPanel(p) {
  const cats = [["火遁","火"],["水遁","水"],["雷遁","雷"],["風遁","風"],["土遁","土"],["幻術","幻"],["封印","封"],["瞳術","瞳"],["血繼","血"],["體術","體"],["醫療","醫"],["通靈","通"]];
  const form = new ActionFormData().title("忍術面板").body(`查克拉 ${Math.floor(get(p,"chakra",0))}/${maxChakra(p)}　等級 ${get(p,"level",1)}`);
  for (const [label] of cats) form.button(label);
  const r = await form.show(p);
  if (r.canceled) return;
  const nature = cats[r.selection][1];
  const list = Object.keys(JUTSU).filter(n => JUTSU[n][0] === nature);
  const form2 = new ActionFormData().title(cats[r.selection][0]);
  for (const n of list) form2.button(`${n}（${JUTSU[n][1]} 查克拉）`);
  const r2 = await form2.show(p);
  if (!r2.canceled) castGeneric(p, list[r2.selection]);
}

function panel(p) {
  const clan = get(p, "clan", "未選擇"), nature = get(p, "nature", "未選擇");
  const lv = get(p, "level", 1), xp = get(p, "xp", 0), pts = get(p, "points", 0);
  const res = Math.min(4, Math.floor(lv / 10));
  const rank = lv >= 30 ? "影" : lv >= 20 ? "上忍" : lv >= 10 ? "中忍" : lv >= 5 ? "下忍" : "忍者學校學生";
  new ActionFormData().title("忍者面板")
    .body(`氏族：${clan}\n屬性：${nature}遁\n等級：${lv}（經驗 ${xp}/${lv * 100}）\n查克拉：${Math.floor(get(p, "chakra", 100))}/${maxChakra(p)}\n忍術點：${pts}　屬性點：${get(p, "attr", 0)}\n階級：${rank}　金錢：${get(p, "money", 0)}$\n抗性：${res}\n體術 ${get(p,"str",0)} 忍術 ${get(p,"nin",0)} 瞳術 ${get(p,"dou",0)} 智力 ${get(p,"int",0)} 查克拉 ${get(p,"cha",0)}\n\n擊殺生物獲得忍者經驗，升級得忍術點與屬性點。`)
    .button("忍術面板（選忍術施放）")
    .button(get(p, "battle", false) ? "戰鬥模式：開（點關閉）" : "戰鬥模式：關（點開啟）")
    .button("忍術快捷欄（快速施放）")
    .button(get(p, "learned_clone", false) ? "影分身之術（已學會）" : "學習影分身之術（2 忍術點）")
    .button("分配：體術 +1（近戰傷害）")
    .button("分配：忍術 +1（忍術傷害）")
    .button("分配：瞳術 +1（瞳術持續）")
    .button("分配：智力 +1（學高級忍術）")
    .button("分配：查克拉 +1（上限+20）")
    .button("重抽氏族與屬性（3 忍術點）")
    .button("商店：買查克拉藥水（100$）")
    .button("商店：買忍術點（500$）")
    .button("商店：買DNA注射器（800$）")
    .button("商店：忍者裝備組（600$）")
    .button("關閉").show(p).then(r => {
      if (r.canceled) return;
      if (r.selection === 0) { jutsuPanel(p); return; }
      if (r.selection === 1) { const b = !get(p, "battle", false); set(p, "battle", b);
        p.sendMessage(b ? "§c戰鬥模式開啟：用忍術快捷欄快速施放。" : "§7戰鬥模式關閉。"); return; }
      if (r.selection === 2) { quickJutsu(p); return; }
      if (r.selection >= 4 && r.selection <= 8) { const a = get(p, "attr", 0); if (a < 1) { p.sendMessage("§c屬性點不足"); return; } set(p, "attr", a - 1);
        const keys = ["str", "nin", "dou", "int", "cha"]; const names = ["體術", "忍術", "瞳術", "智力", "查克拉"];
        const k = keys[r.selection - 4]; set(p, k, get(p, k, 0) + 1);
        p.sendMessage(`§a${names[r.selection - 4]}提升！目前 ${get(p, k, 0)}`); return; }
      if (r.selection === 9) { const pts2 = get(p, "points", 0); if (pts2 < 3) { p.sendMessage("§c忍術點不足（需要 3 點）"); return; } set(p, "points", pts2 - 3); set(p, "clan", ""); set(p, "nature", ""); chooseClan(p); return; }
      if (r.selection === 10) { const m = get(p, "money", 0); if (m < 100) { p.sendMessage("§c金錢不足（需要 100$）"); return; } set(p, "money", m - 100); give(p, "minecraft:potion", "§b查克拉藥水§r"); p.sendMessage("§a買到查克拉藥水，長按使用回復全部查克拉。"); return; }
      if (r.selection === 11) { const m = get(p, "money", 0); if (m < 500) { p.sendMessage("§c金錢不足（需要 500$）"); return; } set(p, "money", m - 500); set(p, "points", get(p, "points", 0) + 1); p.sendMessage("§a忍術點 +1"); return; }
      if (r.selection === 12) { const m = get(p, "money", 0); if (m < 800) { p.sendMessage("§c金錢不足（需要 800$）"); return; } set(p, "money", m - 800); give(p, "minecraft:stick", "§2DNA注射器§r"); p.sendMessage("§a買到DNA注射器，長按使用獲得新屬性。"); return; }
      if (r.selection === 13) { const m = get(p, "money", 0); if (m < 600) { p.sendMessage("§c金錢不足（需要 600$）"); return; } set(p, "money", m - 600);
        give(p, "minecraft:iron_helmet", "§f忍者護額§r"); give(p, "minecraft:iron_chestplate", "§f上忍背心§r"); give(p, "minecraft:iron_leggings", "§f忍者褲§r"); give(p, "minecraft:iron_boots", "§f忍者鞋§r");
        p.sendMessage("§a買到忍者裝備組：護額、上忍背心、忍者褲、忍者鞋。"); return; }
      if (r.selection !== 3) return;
      if (get(p, "learned_clone", false)) return;
      const pts = get(p, "points", 0);
      if (pts < 2) { p.sendMessage("§c忍術點不足（需要 2 點）"); return; }
      set(p, "points", pts - 2); set(p, "learned_clone", true);
      give(p, "minecraft:echo_shard", "§d影分身之術§r");
      p.sendMessage("§a學會影分身之術！長按物品施放（查克拉 30）。");
    });
}

function spend(p, cost, nature) {
  if (nature && (get(p, "nature", "") === nature || get(p, "nature2", "") === nature)) cost = Math.ceil(cost * 0.7);
  const c = get(p, "chakra", 100);
  if (c < cost) { p.sendMessage(`§c查克拉不足（需要 ${cost}，目前 ${Math.floor(c)}）`); return false; }
  set(p, "chakra", c - cost); return true;
}

function castFire(p) {
  if (!spend(p, 20, "火")) return;
  const d = p.getViewDirection(), loc = p.location;
  const fb = shootModel(p, "nrt:fireball", 0.9, 10 + get(p, "str", 0));
  fb.applyImpulse({ x: d.x * 1.2, y: d.y * 1.2, z: d.z * 1.2 });
  sfx(p, "nrt.fire"); beam(p, PARTICLES["火"], 12); burst(p, PARTICLES["火"]); p.sendMessage("§c火遁·豪火球之術！");
}
function castChidori(p) {
  if (!spend(p, 25, "雷")) return;
  p.addEffect("speed", 100, { amplifier: 2, showParticles: true });
  const hit = p.getBlockFromViewDirection({ maxDistance: 12 });
  if (hit) { const b = hit.block.location; const dist = Math.hypot(b.x - p.location.x, b.z - p.location.z); if (dist > 3) p.dimension.spawnEntity("minecraft:lightning_bolt", b); }
  sfx(p, "nrt.thunder"); spiral(p, PARTICLES["雷"]); beam(p, PARTICLES["雷"], 8); p.sendMessage("§b雷遁·千鳥！");
}
function castWater(p) {
  if (!spend(p, 20, "水")) return;
  const d = p.getViewDirection(), loc = p.location;
  for (const e of p.dimension.getEntities({ location: loc, maxDistance: 8 })) {
    if (e.id === p.id) continue;
    e.applyKnockback(d.x, d.z, 2.5, 0.6);
    e.applyDamage(6 + get(p, "str", 0), { damagingEntity: p, cause: "magic" });
  }
  p.runCommand("particle minecraft:water_splash_particle ~ ~1 ~");
  sfx(p, "nrt.water"); shootModel(p, "nrt:waterdragon", 0.8, 12); beam(p, PARTICLES["水"], 10); burst(p, PARTICLES["水"], 32, 2); p.sendMessage("§9水遁·水龍彈之術！");
}

function castClone(p) {
  if (!get(p, "learned_clone", false)) { p.sendMessage("§e尚未學會影分身之術：在忍者面板用 2 點忍術點學習。"); return; }
  if (!spend(p, 30)) return;
  for (let i = 0; i < 2; i++) {
    const c = p.dimension.spawnEntity("minecraft:iron_golem", { x: p.location.x + (i ? 2 : -2), y: p.location.y, z: p.location.z });
    c.nameTag = "§d影分身§r"; c.addTag("nrt_clone"); c.setDynamicProperty("nrt:owner", p.id);
    system.runTimeout(() => { try { c.kill(); } catch {} }, 600);
  }
  sfx(p, "nrt.pop"); burst(p, "minecraft:basic_smoke_particle", 40, 2); p.sendMessage("§d影分身之術！");
}
function castTeleport(p) {
  if (!spend(p, 15)) return;
  const d = p.getViewDirection();
  const tx = Math.floor(p.location.x + d.x * 8), tz = Math.floor(p.location.z + d.z * 8);
  let ty = Math.floor(p.location.y) + 2;
  try { const top = p.dimension.getTopmostBlock({ x: tx, z: tz }); if (top) ty = top.location.y + 1; } catch {}
  p.teleport({ x: tx + 0.5, y: ty, z: tz + 0.5 });
  p.sendMessage("§f瞬身之術！");
}
function castDojutsu(p) {
  const clan = get(p, "clan", "");
  if (clan === "宇智波") { if (!spend(p, 10)) return; p.addEffect("night_vision", 600, { amplifier: 0, showParticles: false }); p.addEffect("speed", 200, { amplifier: 1 }); p.sendMessage("§4寫輪眼開眼！"); }
  else if (clan === "日向") { if (!spend(p, 10)) return; for (const e of p.dimension.getEntities({ location: p.location, maxDistance: 32 })) if (e.id !== p.id) e.addEffect("glowing", 200, { amplifier: 0 }); p.sendMessage("§f白眼！周圍生物現形。"); }
  else if (clan === "漩渦") { set(p, "chakra", maxChakra(p)); p.sendMessage("§6漩渦一族查克拉爆發，查克拉全滿！"); }
  else p.sendMessage("§7無氏族沒有瞳術，靠忍術點學更多忍術吧。");
}

function castRasengan(p) {
  if (!spend(p, 30, "風")) return;
  const d = p.getViewDirection();
  for (const e of p.dimension.getEntities({ location: p.location, maxDistance: 4 })) {
    if (e.id === p.id || e.hasTag("nrt_clone")) continue;
    e.applyDamage(14 + get(p, "str", 0), { damagingEntity: p, cause: "magic" });
    e.applyKnockback(d.x, d.z, 3, 0.8);
  }
  p.runCommand("particle minecraft:basic_smoke_particle ~ ~1 ~");
  sfx(p, "nrt.rasengan"); spiral(p, "nrt:chakra_glow"); burst(p, "minecraft:basic_smoke_particle", 30, 1.8); p.sendMessage("§a風遁·螺旋丸！");
}
function castWall(p) {
  if (!spend(p, 15, "土")) return;
  const d = p.getViewDirection();
  const bx = Math.floor(p.location.x + d.x * 3), bz = Math.floor(p.location.z + d.z * 3), by = Math.floor(p.location.y);
  for (let y = 0; y < 3; y++) for (let i = -1; i <= 1; i++) {
    const x = Math.abs(d.x) > Math.abs(d.z) ? bx : bx + i;
    const z = Math.abs(d.x) > Math.abs(d.z) ? bz + i : bz;
    try { p.dimension.getBlock({ x, y: by + y, z }).setType("minecraft:dirt"); } catch {}
  }
  burst(p, PARTICLES["土"], 20, 2.5, 3); p.sendMessage("§6土遁·土流壁！");
}
function mission(p) {
  if (get(p, "mission_need", 0) > 0) { p.sendMessage(`§e進行中任務：擊殺 ${get(p, "mission_need", 0)} 個生物（${get(p, "mission_done", 0)}/${get(p, "mission_need", 0)}）`); return; }
  const need = 5 + Math.floor(Math.random() * 6);
  set(p, "mission_need", need); set(p, "mission_done", 0);
  p.sendMessage(`§a接下任務：擊殺 ${need} 個生物，完成獎勵 200$ 與 50 經驗。`);
}
function summonBoss(p) {
  const b = p.dimension.spawnEntity("nrt:ninja", { x: p.location.x + 5, y: p.location.y, z: p.location.z });
  b.nameTag = "§c叛忍§r"; b.addTag("nrt_boss");
  b.addEffect("speed", 999999, { amplifier: 1 }); b.addEffect("strength", 999999, { amplifier: 1 });
  p.sendMessage("§c叛忍出現了！擊敗他獲得大量經驗與金錢。");
}

function castClanJutsu(p) {
  const clan = get(p, "clan", "");
  if (clan === "宇智波") { if (!spend(p, 40)) return; const hit = p.getBlockFromViewDirection({ maxDistance: 16 }); if (hit) { const b = hit.block.location; for (const e of p.dimension.getEntities({ location: b, maxDistance: 4 })) if (e.id !== p.id) { e.setOnFire(10); e.applyDamage(12, { damagingEntity: p, cause: "fire" }); } } p.sendMessage("§5天照！黑炎燃燒目標。"); }
  else if (clan === "日向") { if (!spend(p, 30)) return; for (const e of p.dimension.getEntities({ location: p.location, maxDistance: 5 })) { if (e.id === p.id || e.hasTag("nrt_clone")) continue; const dx = e.location.x - p.location.x, dz = e.location.z - p.location.z; const m = Math.hypot(dx, dz) || 1; e.applyKnockback(dx / m, dz / m, 3, 0.7); e.applyDamage(8, { damagingEntity: p, cause: "magic" }); } p.sendMessage("§f八卦掌·回天！"); }
  else if (clan === "漩渦") { if (!spend(p, 30)) return; for (const e of p.dimension.getEntities({ location: p.location, maxDistance: 10 })) { if (e.id === p.id) continue; e.addEffect("slowness", 200, { amplifier: 3 }); e.addEffect("weakness", 200, { amplifier: 2 }); } p.sendMessage("§6金剛封鎖！敵人被封印束縛。"); }
  else p.sendMessage("§7無氏族沒有秘術。");
}
function castWind(p) {
  if (!spend(p, 18, "風")) return;
  const d = p.getViewDirection();
  for (const e of p.dimension.getEntities({ location: p.location, maxDistance: 10 })) {
    if (e.id === p.id || e.hasTag("nrt_clone")) continue;
    e.applyKnockback(d.x, d.z, 3.5, 0.9); e.applyDamage(5 + get(p, "str", 0), { damagingEntity: p, cause: "magic" });
  }
  p.sendMessage("§2風遁·大突破！");
}
function castEarth(p) {
  if (!spend(p, 22, "土")) return;
  for (const e of p.dimension.getEntities({ location: p.location, maxDistance: 6 })) {
    if (e.id === p.id || e.hasTag("nrt_clone")) continue;
    e.applyDamage(10 + get(p, "str", 0), { damagingEntity: p, cause: "magic" });
    e.addEffect("slowness", 100, { amplifier: 2 });
  }
  p.runCommand("particle minecraft:explosion_particle ~ ~ ~");
  p.sendMessage("§6土遁·裂地掌！");
}
function summonSensei(p) {
  const t = p.dimension.spawnEntity("minecraft:villager_v2", { x: p.location.x + 2, y: p.location.y, z: p.location.z });
  t.nameTag = "§e忍者老師§r"; t.addTag("nrt_sensei");
  p.sendMessage("§e忍者老師出現了！用任務卷軸接任務，升級後回來找老師。");
  if (get(p, "mission_need", 0) === 0) mission(p);
}

function buildVillage(p) {
  const village = get(p, "village", "木葉村");
  const wall = village === "砂隱村" ? "minecraft:sandstone" : village === "霧隱村" ? "minecraft:stone_bricks" : "minecraft:oak_planks";
  const roof = village === "砂隱村" ? "minecraft:smooth_sandstone" : village === "霧隱村" ? "minecraft:deepslate_tiles" : "minecraft:dark_oak_planks";
  const dim = p.dimension, ox = Math.floor(p.location.x) + 6, oz = Math.floor(p.location.z), oy = Math.floor(p.location.y);
  const set = (x, y, z, t) => { try { dim.getBlock({ x: ox + x, y: oy + y, z: oz + z }).setType(t); } catch {} };
  // 三棟小屋
  for (const hx of [0, 8, 16]) {
    for (let x = 0; x < 5; x++) for (let z = 0; z < 5; z++) { set(hx + x, -1, z, "minecraft:oak_planks"); set(hx + x, 4, z, roof); }
    for (let y = 0; y < 4; y++) for (let x = 0; x < 5; x++) { set(hx + x, y, 0, "minecraft:oak_log"); set(hx + x, y, 4, "minecraft:oak_log"); }
    for (let y = 0; y < 4; y++) for (let z = 0; z < 5; z++) { set(hx, y, z, wall); set(hx + 4, y, z, wall); }
    set(hx + 2, 0, 0, "minecraft:air"); set(hx + 2, 1, 0, "minecraft:air");
    set(hx + 1, 2, 0, "minecraft:glass"); set(hx + 3, 2, 0, "minecraft:glass");
    set(hx + 2, 3, 2, "minecraft:lantern");
  }
  // 村門與道路
  for (let i = 0; i < 22; i++) set(i, -1, -3, "minecraft:gravel");
  for (let y = 0; y < 6; y++) { set(-2, y, -3, "minecraft:oak_log"); set(22, y, -3, "minecraft:oak_log"); }
  for (let i = -2; i <= 22; i++) set(i, 6, -3, "minecraft:dark_oak_planks");
  p.sendMessage(`§a${village}風格忍者村建造完成！三棟小屋、村門與道路。`);
}
function summonKyubi(p) {
  const b = p.dimension.spawnEntity("nrt:kyubi", { x: p.location.x + 8, y: p.location.y, z: p.location.z });
  b.nameTag = "§c九尾§r"; b.addTag("nrt_kyubi");
  b.addEffect("strength", 999999, { amplifier: 2 }); b.addEffect("resistance", 999999, { amplifier: 1 });
  sfx(p, "nrt.roar"); p.sendMessage("§c九尾出現了！擊敗它獲得 500 經驗、1000$ 與忍術點。");
}

const BIJU = [["nrt:shukaku","一尾守鶴"],["nrt:matatabi","二尾又旅"],["nrt:isobu","三尾磯撫"],["nrt:son","四尾孫悟空"],["nrt:kokuo","五尾穆王"],["nrt:saiken","六尾犀犬"],["nrt:chomei","七尾重明"],["nrt:gyuki","八尾牛鬼"]];
function summonBiju(p) {
  const [eid, name] = BIJU[Math.floor(Math.random() * BIJU.length)];
  const b = p.dimension.spawnEntity(eid, { x: p.location.x + 8, y: p.location.y, z: p.location.z });
  b.nameTag = `§c${name}§r`; b.addTag("nrt_biju");
  b.addEffect("strength", 999999, { amplifier: 1 });
  sfx(p, "nrt.roar"); p.sendMessage(`§c${name}出現了！擊敗得 300 經驗與 600$。`);
}
function summonAkatsuki(p) {
  for (let i = 0; i < 3; i++) {
    const b = p.dimension.spawnEntity("nrt:ninja", { x: p.location.x + 5 + i * 2, y: p.location.y, z: p.location.z + i });
    b.nameTag = "§5曉組織成員§r"; b.addTag("nrt_akatsuki");
    b.addEffect("speed", 999999, { amplifier: 1 }); b.addEffect("strength", 999999, { amplifier: 1 });
  }
  sfx(p, "nrt.roar"); p.sendMessage("§5曉組織來襲！擊敗每名成員得 80 經驗。");
}

function castSpecial(p, kind) {
  if (kind === "jump") { p.applyImpulse({ x: 0, y: 0.9, z: 0 }); p.sendMessage("§a忍者跳！"); }
  else if (kind === "waterwalk") { const on = !get(p, "waterwalk", false); set(p, "waterwalk", on); p.sendMessage(on ? "§9水上行走開啟" : "§7水上行走關閉"); }
  else if (kind === "substitute") { if (!spend(p, 10)) return; const d = p.getViewDirection(); p.teleport({ x: p.location.x - d.x * 5, y: p.location.y + 1, z: p.location.z - d.z * 5 }); p.runCommand("particle minecraft:basic_smoke_particle ~ ~1 ~"); p.sendMessage("§e替身術！"); }
  else if (kind === "gates") { if (!spend(p, 30)) return; p.addEffect("speed", 400, { amplifier: 3 }); p.addEffect("strength", 400, { amplifier: 2 }); p.applyDamage(4, { cause: "magic" }); burst(p, "nrt:fire_glow", 48, 1.5, 2.5); p.sendMessage("§c八門遁甲·開門！力量暴增但身體受損。"); }
  else if (kind === "hiraishin") { if (!spend(p, 20)) return; const hit = p.getBlockFromViewDirection({ maxDistance: 32 }); if (hit) { const b = hit.block.location; p.teleport({ x: b.x + 0.5, y: b.y + 1, z: b.z + 0.5 }); p.sendMessage("§e飛雷神之術！"); } }
  else if (kind === "sage") { if (!spend(p, 40)) return; p.addEffect("strength", 600, { amplifier: 1 }); p.addEffect("resistance", 600, { amplifier: 1 }); p.addEffect("regeneration", 600, { amplifier: 0 }); set(p, "chakra", maxChakra(p)); spiral(p, "nrt:chakra_glow"); burst(p, "nrt:fire_glow", 24, 1.5); p.sendMessage("§a仙人模式！查克拉全滿。"); }
  else if (kind === "heal") { if (!spend(p, 25)) return; p.addEffect("regeneration", 200, { amplifier: 2 }); p.sendMessage("§d醫療忍術，傷勢恢復中。"); }
  else if (kind === "susanoo") { if (get(p, "dou", 0) < 30) { p.sendMessage("§c須佐能乎需要瞳術 30 點（面板分配）。"); return; } if (get(p, "clan", "") !== "宇智波") { p.sendMessage("§7只有宇智波一族能使用須佐能乎。"); return; } if (!spend(p, 50)) return; p.addEffect("resistance", 400, { amplifier: 3 }); p.addEffect("strength", 400, { amplifier: 2 }); burst(p, "minecraft:mob_portal", 64, 3, 4); p.sendMessage("§5須佐能乎！"); }
  else if (kind === "kurama") { if (!get(p, "jinchuriki", false)) { p.sendMessage("§7你還不是人柱力：擊敗九尾後封印即可成為人柱力。"); return; } p.addEffect("speed", 600, { amplifier: 2 }); p.addEffect("strength", 600, { amplifier: 2 }); set(p, "chakra", maxChakra(p) * 2); spiral(p, "nrt:fire_glow"); burst(p, "nrt:fire_glow", 48, 2, 2.5); p.sendMessage("§c九尾查克拉模式！"); }
  else if (kind === "edo") { if (!spend(p, 50)) return; for (let i=0;i<3;i++){ const c=p.dimension.spawnEntity("nrt:ninja",{x:p.location.x+2+i*2,y:p.location.y,z:p.location.z}); c.nameTag="§5穢土轉生忍者§r"; c.addTag("nrt_clone"); c.setDynamicProperty("nrt:owner",p.id); } burst(p,"minecraft:mob_portal",48,3); p.sendMessage("§5穢土轉生！先代忍者復活助戰。"); }
  else if (kind === "shiki") { const hit=p.getEntitiesFromViewDirection({maxDistance:16})[0]; if(!hit){p.sendMessage("§7準星沒有目標。");return;} hit.entity.applyDamage(60,{damagingEntity:p,cause:"magic"}); p.applyDamage(10,{cause:"magic"}); burst(p,"minecraft:mob_portal",64,2.5,3); p.sendMessage("§7屍鬼封盡！以自身生命為代價封印目標。"); }
  else if (kind === "orochimaru") { const b=p.dimension.spawnEntity("nrt:ninja",{x:p.location.x+6,y:p.location.y,z:p.location.z}); b.nameTag="§6大蛇丸§r"; b.addTag("nrt_boss"); b.addEffect("strength",999999,{amplifier:2}); b.addEffect("regeneration",999999,{amplifier:1}); p.sendMessage("§6大蛇丸出現了！"); }
  else if (kind === "hiruzen") { const b=p.dimension.spawnEntity("nrt:ninja",{x:p.location.x+3,y:p.location.y,z:p.location.z}); b.nameTag="§e三代火影§r"; b.addTag("nrt_clone"); b.setDynamicProperty("nrt:owner",p.id); p.sendMessage("§e三代火影前來助戰！"); }
  else if (kind === "gaara") { const b=p.dimension.spawnEntity("nrt:shukaku",{x:p.location.x+8,y:p.location.y,z:p.location.z}); b.nameTag="§c我愛羅·尾獸化§r"; b.addTag("nrt_biju"); p.sendMessage("§c我愛羅尾獸化，守鶴現身！"); }
  else if (kind === "famous") { const names = Object.keys(FAMOUS); const name = names[Math.floor(Math.random() * names.length)]; const [str, res] = FAMOUS[name]; const b = p.dimension.spawnEntity("nrt:ninja", { x: p.location.x + 6, y: p.location.y, z: p.location.z }); b.nameTag = `§5${name}§r`; b.addTag("nrt_boss"); b.addEffect("strength", 999999, { amplifier: str }); b.addEffect("resistance", 999999, { amplifier: res }); burst(p, "minecraft:mob_portal", 40, 2.5); p.sendMessage(`§5${name}出現了！擊敗得大量經驗。`); }
  else if (kind === "story") { const ch = get(p, "chapter", 1); const arcs = ["忍者學校畢業","波之國再不斬","中忍考試","木葉崩潰","佐助奪回","風影奪還","曉討伐","佩恩襲擊","五影會談","忍界大戰","輝夜決戰","終末之谷"]; const arc = arcs[Math.min(ch-1, arcs.length-1)]; const b = p.dimension.spawnEntity("nrt:ninja", { x: p.location.x + 6, y: p.location.y, z: p.location.z }); b.nameTag = `§6劇情${ch}：${arc}§r`; b.addTag("nrt_story"); b.addEffect("strength", 999999, { amplifier: Math.min(4, Math.floor(ch/3)) }); set(p, "chapter", ch + 1); p.sendMessage(`§6劇情第${ch}章「${arc}」開始！擊敗對手推進劇情。`); }
  else if (kind === "training") { const t = get(p, "training", 0) + 1; set(p, "training", t); set(p, "xp", get(p, "xp", 0) + 5); burst(p, "nrt:chakra_glow", 16, 1); p.sendMessage(`§a修行 ${t} 次，忍者經驗 +5。${t % 10 === 0 ? "查克拉控制提升！" : ""}`); if (t % 10 === 0) set(p, "cha", get(p, "cha", 0) + 1); }
  else if (kind === "cloak") { if (!get(p, "jinchuriki", false)) { p.sendMessage("§7需要先成為人柱力。"); return; } const tails = Math.min(9, 1 + Math.floor(get(p, "level", 1) / 5)); p.addEffect("speed", 600, { amplifier: 2 }); p.addEffect("strength", 600, { amplifier: Math.min(4, tails) }); spiral(p, "nrt:fire_glow"); p.sendMessage(`§c尾獸外衣 ${tails} 尾形態！`); }
  else if (kind === "curse") { if (!spend(p, 20)) return; p.addEffect("strength", 400, { amplifier: 2 }); p.addEffect("speed", 400, { amplifier: 2 }); p.applyDamage(6, { cause: "magic" }); burst(p, "minecraft:mob_portal", 40, 1.5); p.sendMessage("§5咒印解放！力量暴增但侵蝕身體。"); }
  else if (kind === "lock") { const hit = p.getEntitiesFromViewDirection({ maxDistance: 32 })[0]; if (hit) { hit.entity.addEffect("glowing", 400, { amplifier: 0 }); p.sendMessage(`§c已鎖定 ${hit.entity.nameTag || hit.entity.typeId}`); } else p.sendMessage("§7準星沒有目標。"); }
  else if (kind === "dna") { const others = NATURES.filter(n => n !== get(p, "nature", "") && n !== get(p, "nature2", "")); if (!others.length) { p.sendMessage("§7已擁有全部屬性。"); return; } const n = others[Math.floor(Math.random() * others.length)]; if (!get(p, "nature2", "")) set(p, "nature2", n); p.sendMessage(`§2DNA移植成功！獲得${n}遁屬性。`); }
}

const JUTSU = {
  "火遁·鳳仙火之術": ["火", 18, 7, 8], "火遁·龍火之術": ["火", 24, 10, 10], "火遁·火龍炎彈": ["火", 35, 15, 12],
  "水遁·水牢之術": ["水", 20, 4, 6], "水遁·大瀑布之術": ["水", 32, 13, 12], "水遁·水鮫彈之術": ["水", 26, 11, 10],
  "雷遁·地走": ["雷", 18, 7, 8], "雷遁·雷切": ["雷", 32, 16, 4], "雷遁·麒麟": ["雷", 45, 22, 16],
  "風遁·風切之術": ["風", 16, 6, 8], "風遁·螺旋手裏劍": ["風", 45, 24, 10], "風遁·真空波": ["風", 22, 9, 10],
  "土遁·土龍彈": ["土", 24, 10, 10], "土遁·黃泉沼": ["土", 20, 4, 8], "土遁·山土之術": ["土", 38, 17, 12],
  "幻術·魔幻枷杭之術": ["幻", 25, 3, 8], "封印術·四象封印": ["封", 30, 5, 8], "通靈術·蛤蟆": ["通", 35, 0, 0],
  "通靈術·萬蛇": ["通", 35, 0, 0], "通靈術·蛞蝓": ["通", 35, 0, 0],
};

Object.assign(JUTSU, {
  "火遁·灰積燒": ["火", 22, 9, 9], "火遁·頭刻苦": ["火", 30, 14, 11], "火遁·豪炎之術": ["火", 26, 12, 10],
  "水遁·水陣壁": ["水", 16, 3, 6], "水遁·水斷波": ["水", 28, 13, 12], "水遁·霧隱之術": ["水", 18, 2, 14],
  "雷遁·雷虎通殺": ["雷", 28, 14, 10], "雷遁·雷遁鎧甲": ["雷", 24, 4, 4], "雷遁·黑雷": ["雷", 34, 17, 10],
  "風遁·風塵之術": ["風", 18, 7, 9], "風遁·大鐮鼬": ["風", 26, 12, 11], "風遁·壓害": ["風", 32, 15, 12],
  "土遁·土流大河": ["土", 24, 10, 10], "土遁·岩宿崩": ["土", 30, 14, 9], "土遁·硬化術": ["土", 16, 2, 4],
  "幻術·奈落見之術": ["幻", 18, 2, 8], "幻術·黑暗行之術": ["幻", 30, 4, 12],
  "醫療·掌仙術": ["醫", 25, 0, 4], "封印·五行封印": ["封", 35, 6, 8],
  "體術·木葉旋風": ["體", 10, 8, 4], "體術·獅子連彈": ["體", 18, 13, 4], "體術·表蓮華": ["體", 28, 18, 4],
  "通靈術·忍犬": ["通", 25, 0, 0], "通靈術·猿魔": ["通", 40, 0, 0],
  "血繼·冰遁魔鏡冰晶": ["血", 35, 16, 10], "血繼·熔遁溶怪之術": ["血", 35, 16, 10],
  "血繼·沸遁巧霧之術": ["血", 35, 15, 10], "血繼·木遁樹界降誕": ["血", 50, 20, 16],
  "瞳術·神威": ["瞳", 40, 18, 12], "瞳術·月讀": ["瞳", 40, 14, 10], "瞳術·別天神": ["瞳", 60, 10, 10],
});


Object.assign(JUTSU, {
  "佩恩·神羅天征": ["瞳", 45, 20, 14], "佩恩·地爆天星": ["瞳", 60, 26, 16], "佩恩·萬象天引": ["瞳", 35, 12, 12],
  "宇智波斑·豪火滅卻": ["火", 50, 24, 16], "宇智波斑·天礙震星": ["瞳", 70, 32, 18],
  "卡卡西·雷切": ["雷", 35, 20, 5], "綱手·百豪之術": ["醫", 40, 0, 4],
  "我愛羅·砂瀑送葬": ["土", 40, 22, 10], "鹿丸·影子模仿術": ["陰", 25, 4, 12],
  "迪達拉·C4迦樓羅": ["爆", 55, 28, 16], "鬼鮫·大鮫彈之術": ["水", 40, 20, 12],
  "奇拉比·雷犁熱刀": ["雷", 35, 20, 5], "千手柱間·木遁花樹界降臨": ["血", 60, 24, 18],
  "大筒木輝夜·共殺灰骨": ["血", 70, 34, 12], "六道·地爆天星": ["瞳", 80, 36, 20],
});
const FAMOUS = {
  "宇智波鼬": [2,1], "宇智波斑": [3,2], "宇智波帶土": [2,2], "旗木卡卡西": [1,1],
  "自來也": [2,1], "綱手": [2,2], "佩恩": [3,2], "迪達拉": [1,0], "赤砂之蠍": [1,1],
  "飛段": [1,1], "角都": [2,1], "干柿鬼鮫": [2,1], "波風水門": [2,0], "千手柱間": [3,2],
};


Object.assign(JUTSU, {
  "塵遁·原界剝離之術": ["血", 45, 26, 14], "嵐遁·勵挫鎖苛素": ["血", 35, 18, 12],
  "灼遁·過蒸殺": ["血", 35, 18, 10], "晶遁·結晶五角牢": ["血", 30, 14, 10],
  "鋼遁·鋼拳": ["血", 25, 15, 4], "迅遁·迅拳": ["血", 25, 14, 6],
  "伊邪那岐": ["瞳", 50, 0, 4], "伊邪那美": ["瞳", 50, 16, 10],
  "無限月讀": ["瞳", 80, 30, 20], "轉生眼·金輪轉生爆": ["瞳", 70, 34, 16],
  "忍者聯軍·聯合忍術": ["聯", 55, 26, 16], "六道·陰陽遁": ["瞳", 65, 30, 14],
});

const MOVING = [];
function shootModel(p, type, speed, damage) {
  const v = p.getViewDirection();
  const e = p.dimension.spawnEntity(type, { x: p.location.x + v.x * 3, y: p.location.y + 1.5, z: p.location.z + v.z * 3 });
  MOVING.push({ e, v, speed, damage, owner: p, life: 40 });
}
system.runInterval(() => {
  for (let i = MOVING.length - 1; i >= 0; i--) {
    const m = MOVING[i];
    try {
      m.life--;
      const nx = m.e.location.x + m.v.x * m.speed, ny = m.e.location.y + m.v.y * m.speed, nz = m.e.location.z + m.v.z * m.speed;
      try { const blk = m.e.dimension.getBlock({ x: Math.floor(nx), y: Math.floor(ny), z: Math.floor(nz) });
        if (blk && !blk.isAir && !blk.isLiquid) m.life = 0; } catch {}
      m.e.teleport({ x: nx, y: ny, z: nz });
      for (let k = 0; k < 4; k++) m.e.dimension.spawnParticle("nrt:fire_glow",
        { x: m.e.location.x + (Math.random()-0.5), y: m.e.location.y + (Math.random()-0.5), z: m.e.location.z + (Math.random()-0.5) });
      try { m.e.setRotation({ x: 0, y: (m.life * 30) % 360 }); } catch {}
      for (const t of m.e.dimension.getEntities({ location: m.e.location, maxDistance: 2 })) {
        if (t.id !== m.owner.id && t.id !== m.e.id && !["minecraft:item","minecraft:villager_v2","minecraft:villager","minecraft:wolf","minecraft:cat"].includes(t.typeId) && !t.hasTag("nrt_clone")) { t.applyDamage(m.damage, { cause: "projectile", damagingEntity: m.owner }); m.life = 0; }
      }
      if (m.life <= 0) { m.e.remove(); MOVING.splice(i, 1); }
    } catch { MOVING.splice(i, 1); }
  }
}, 2);
function sealAnimation(p, nature, done) {
  sfx(p, "nrt.pop", 1.4);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    try { p.dimension.spawnParticle(PARTICLES[nature] || "minecraft:basic_smoke_particle",
      { x: p.location.x + Math.cos(a) * 1.2, y: p.location.y + 1, z: p.location.z + Math.sin(a) * 1.2 }); } catch {}
  }
  system.runTimeout(() => { spiral(p, PARTICLES[nature] || "minecraft:basic_smoke_particle"); done(); }, 10);
}

Object.assign(JUTSU, {
  "火遁·豪火球之術": ["火", 20, 12, 12], "雷遁·千鳥": ["雷", 25, 14, 8],
  "水遁·水龍彈之術": ["水", 20, 12, 12], "風遁·螺旋丸": ["風", 30, 16, 6],
  "土遁·土流壁": ["土", 15, 0, 6], "影分身之術": ["通", 30, 0, 4],
  "瞬身之術": ["體", 15, 0, 8], "八門遁甲": ["體", 30, 10, 4],
  "飛雷神之術": ["封", 25, 0, 32], "仙人模式": ["醫", 40, 0, 4],
  "須佐能乎": ["瞳", 60, 20, 8], "天照": ["瞳", 50, 22, 12],
  "穢土轉生": ["通", 50, 0, 6], "屍鬼封盡": ["封", 60, 40, 10],
  "尾獸玉": ["血", 70, 36, 16],
});

function castGeneric(p, name) {
  const [nature, cost, dmg, range] = JUTSU[name];
  const needInt = dmg >= 20 ? 20 : dmg >= 14 ? 15 : dmg >= 10 ? 10 : 0;
  if (get(p, "int", 0) < needInt) { p.sendMessage(`§c智力不足：此忍術需要智力 ${needInt}（目前 ${get(p, "int", 0)}），在面板分配屬性點。`); return; }
  if (!spend(p, cost, nature)) return;
  if (name.startsWith("通靈術")) {
    const type = name.includes("蛤蟆") ? "nrt:gamabunta" : name.includes("萬蛇") ? "nrt:manda" : name.includes("蛞蝓") ? "nrt:katsuyu" : "minecraft:wolf";
    const c = p.dimension.spawnEntity(type, { x: p.location.x + 3, y: p.location.y, z: p.location.z });
    c.nameTag = `§a${name.split("·")[1]}§r`; c.addTag("nrt_clone"); c.setDynamicProperty("nrt:owner", p.id);
    system.runTimeout(() => { try { c.kill(); } catch {} }, 1200);
  } else {
    for (const e of p.dimension.getEntities({ location: p.location, maxDistance: range })) {
      if (e.id === p.id || e.hasTag("nrt_clone")) continue;
      e.applyDamage(dmg + get(p, "nin", 0) + Math.floor(get(p, "prof_" + name, 0) / 20), { damagingEntity: p, cause: "magic" });
      if (nature === "火") e.setOnFire(5);
      if (nature === "雷") e.addEffect("slowness", 60, { amplifier: 2 });
      if (nature === "幻") e.addEffect("blindness", 200, { amplifier: 0 });
      if (nature === "封") { e.addEffect("slowness", 300, { amplifier: 4 }); e.addEffect("weakness", 300, { amplifier: 3 }); }
    }
  }
  sfx(p, SOUNDS[nature] || "nrt.pop"); sealAnimation(p, nature, () => { const MODEL = { "火":"nrt:jutsu_fire","水":"nrt:jutsu_water","雷":"nrt:jutsu_lightning","風":"nrt:jutsu_wind","土":"nrt:jutsu_earth","幻":"nrt:jutsu_genjutsu","封":"nrt:jutsu_seal","瞳":"nrt:jutsu_eye","血":"nrt:jutsu_blood","醫":"nrt:jutsu_medical","體":"nrt:jutsu_taijutsu","通":"nrt:jutsu_summon","爆":"nrt:jutsu_fire","陰":"nrt:jutsu_genjutsu","聯":"nrt:jutsu_wind" };
  if (!name.startsWith("通靈術")) shootModel(p, MODEL[nature] || "nrt:jutsu_wind", 0.8, dmg);
  burst(p, PARTICLES[nature] || "minecraft:basic_smoke_particle", 32, 2); beam(p, PARTICLES[nature] || "minecraft:basic_smoke_particle", range || 6);
  spiral(p, PARTICLES[nature] || "minecraft:basic_smoke_particle"); set(p, "prof_" + name, get(p, "prof_" + name, 0) + 1);
  p.sendMessage(`§b${name}！熟練度 ${get(p, "prof_" + name, 0)}`); });
}
const WEAPONS = { "手裏劍": "shuriken", "起爆符": "explosive", "草薙劍": "sword" };
function useWeapon(p, name) {
  const d = p.getViewDirection();
  if (name === "手裏劍") { const a = p.dimension.spawnEntity("minecraft:arrow", { x: p.location.x, y: p.location.y + 1.5, z: p.location.z }); a.applyImpulse({ x: d.x * 2, y: d.y * 2, z: d.z * 2 }); }
  else if (name === "起爆符") { const hit = p.getBlockFromViewDirection({ maxDistance: 16 }); if (hit) { const b = hit.block.location; p.dimension.createExplosion(b, 3, { causesFire: true, breaksBlocks: false, source: p }); } }
  else if (name === "草薙劍") { for (const e of p.dimension.getEntities({ location: p.location, maxDistance: 4 })) if (e.id !== p.id) e.applyDamage(12 + get(p, "str", 0), { damagingEntity: p, cause: "entityAttack" }); p.sendMessage("§f草薙劍斬擊！"); }
}

const SOUNDS = { "火": "nrt.fire", "水": "nrt.water", "雷": "nrt.thunder", "風": "nrt.wind", "土": "nrt.earth", "幻": "nrt.portal", "封": "nrt.heal", "瞳": "nrt.portal", "血": "nrt.roar", "醫": "nrt.levelup", "體": "nrt.earth", "通": "nrt.portal", "爆": "nrt.earth", "陰": "nrt.portal", "聯": "nrt.levelup" };
function sfx(p, sound, pitch = 1) { try { p.dimension.playSound(sound, p.location, { volume: 1, pitch }); } catch { try { p.playSound(sound, { volume: 1, pitch }); } catch {} } }
const PARTICLES = { "火": "nrt:fire_glow", "水": "minecraft:water_splash_particle", "雷": "nrt:lightning_glow", "風": "minecraft:basic_smoke_particle", "土": "minecraft:explosion_particle", "幻": "minecraft:mob_portal", "封": "nrt:chakra_glow" };
function burst(p, particle, count = 24, radius = 1.2, height = 2) {
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    try { p.dimension.spawnParticle(particle, { x: p.location.x + Math.cos(a) * radius, y: p.location.y + (i % 5) * (height / 5), z: p.location.z + Math.sin(a) * radius }); } catch {}
  }
}
function spiral(p, particle) {
  for (let i = 0; i < 36; i++) {
    const a = i * 0.6, r = 0.3 + i * 0.03;
    try { p.dimension.spawnParticle(particle, { x: p.location.x + Math.cos(a) * r, y: p.location.y + 0.2 + i * 0.05, z: p.location.z + Math.sin(a) * r }); } catch {}
  }
}
function beam(p, particle, dist = 10) {
  const d = p.getViewDirection();
  for (let i = 1; i <= dist; i++) {
    try { p.dimension.spawnParticle(particle, { x: p.location.x + d.x * i, y: p.location.y + 1.2 + d.y * i, z: p.location.z + d.z * i }); } catch {}
  }
}

const NPC_LINES = {
  "忍者老師": ["查克拉的控制是忍者的基礎。", "任務能讓你成長，去接任務吧。", "記得分配屬性點。"],
  "三代火影": ["木葉飛舞之處，火亦生生不息。", "保護村子是火影的責任。"],
  "大蛇丸": ["呵呵……你的身體很有趣。", "想要力量嗎？咒印可以給你。"],
  "宇智波鼬": ["原諒我，佐助。", "你沒有殺的價值。"],
  "旗木卡卡西": ["不遵守規則的是廢物，不珍惜同伴的連廢物都不如。", "來搶鈴鐺吧。"],
  "自來也": ["我是妙木山蛤蟆仙人！", "修行要勞逸結合。"],
  "綱手": ["醫療忍者不能死在小隊前面。", "賭一把嗎？"],
  "佩恩": ["感受痛苦吧。", "世界將在痛苦中成長。"],
  "宇智波斑": ["你也想起舞嗎？", "這就是我的全盛時期。"],
};
async function npcTalk(p, e) {
  const name = (e.nameTag || "").replace(/§./g, "") || "忍者";
  const lines = NPC_LINES[name] || ["……", "有什麼事嗎？", "修行還順利嗎？"];
  const line = lines[Math.floor(Math.random() * lines.length)]; sfx(p, "nrt.pop", 1.2);
  const r = await new ActionFormData().title(name).body(`「${line}」`)
    .button("接任務").button("商店").button("修行指導（+10 經驗）").button("切磋").button("離開").show(p);
  if (r.canceled) return;
  if (r.selection === 0) mission(p);
  else if (r.selection === 1) panel(p);
  else if (r.selection === 2) { set(p, "xp", get(p, "xp", 0) + 10); p.sendMessage(`§a${name}指導了你，忍者經驗 +10`); }
  else if (r.selection === 3) { e.addTag("nrt_boss"); p.sendMessage(`§c與${name}切磋開始！`); }
}
world.afterEvents.playerInteractWithEntity.subscribe((e) => {
  const t = e.target;
  if (t.typeId === "nrt:ninja" || t.typeId === "minecraft:villager_v2") npcTalk(e.player, t);
});

world.afterEvents.itemUse.subscribe((e) => {
  const raw = (e.itemStack.nameTag || "").replace(/§./g, "");
  if (JUTSU[raw]) { castGeneric(e.source, raw); return; }
  if (WEAPONS[raw]) { useWeapon(e.source, raw); return; }
  const kind = ITEMS[e.itemStack.nameTag]; if (!kind) return;
  const p = e.source;
  if (kind === "book") chooseClan(p);
  else if (kind === "panel") panel(p);
  else if (kind === "fire") castFire(p);
  else if (kind === "chidori") castChidori(p);
  else if (kind === "water") castWater(p);
  else if (kind === "clone") castClone(p);
  else if (kind === "teleport") castTeleport(p);
  else if (kind === "dojutsu") castDojutsu(p);
  else if (kind === "rasengan") castRasengan(p);
  else if (kind === "wall") castWall(p);
  else if (kind === "mission") mission(p);
  else if (kind === "boss") summonBoss(p);
  else if (kind === "clan_jutsu") castClanJutsu(p);
  else if (kind === "wind") castWind(p);
  else if (kind === "earth") castEarth(p);
  else if (kind === "sensei") summonSensei(p);
  else if (kind === "village") buildVillage(p);
  else if (kind === "kyubi") summonKyubi(p);
  else if (kind === "biju") summonBiju(p);
  else if (kind === "akatsuki") summonAkatsuki(p);
  else if (["jump","waterwalk","substitute","gates","hiraishin","sage","heal","susanoo","kurama","dna","lock","edo","shiki","orochimaru","hiruzen","gaara","famous","story","training","cloak","curse"].includes(kind)) castSpecial(p, kind);
  else if (kind === "potion") { set(p, "chakra", maxChakra(p)); p.sendMessage("§b查克拉全滿！"); }
});

world.afterEvents.entityDie.subscribe((e) => {
  if (e.deadEntity.typeId === "minecraft:player") {
    const p = e.deadEntity; let xp = get(p, "xp", 0) - 50, lv = get(p, "level", 1);
    if (xp < 0) { if (lv > 1) { lv--; xp += lv * 100; } else xp = 0; }
    set(p, "xp", xp); set(p, "level", lv); set(p, "money", Math.max(0, get(p, "money", 0) - 100)); p.sendMessage("§c死亡懲罰：-50 經驗、-100$");
    return;
  }
  const killer = e.damageSource.damagingEntity;
  if (!killer || killer.typeId !== "minecraft:player") return;
  let xp = get(killer, "xp", 0) + (e.deadEntity.hasTag("nrt_kyubi") ? 500 : e.deadEntity.hasTag("nrt_biju") ? 300 : e.deadEntity.hasTag("nrt_akatsuki") ? 80 : e.deadEntity.hasTag("nrt_boss") ? 100 : 10), lv = get(killer, "level", 1);
  while (xp >= lv * 100) { xp -= lv * 100; lv++; set(killer, "points", get(killer, "points", 0) + 2); set(killer, "attr", get(killer, "attr", 0) + 5); killer.sendMessage(`§6忍者等級提升！目前 ${lv} 等，忍術點 +2，屬性點 +5`);
    if (lv === 10) killer.sendMessage(`§d瞳術覺醒！${get(killer,"clan","") === "宇智波" ? "寫輪眼" : get(killer,"clan","") === "日向" ? "白眼" : "查克拉感知"}開啟。`);
    if ([5,10,20,30].includes(lv)) killer.sendMessage(`§6通過晉升考試！階級提升為 ${lv>=30?"影":lv>=20?"上忍":lv>=10?"中忍":"下忍"}！`);
    if (lv === 15 && !get(killer, "nature2", "")) { const others = NATURES.filter(n => n !== get(killer, "nature", "")); const n2 = others[Math.floor(Math.random() * others.length)]; set(killer, "nature2", n2); killer.sendMessage(`§a覺醒第二查克拉屬性：${n2}遁！`); } }
  set(killer, "xp", xp); set(killer, "level", lv);
  set(killer, "money", get(killer, "money", 0) + (e.deadEntity.hasTag("nrt_kyubi") ? 1000 : e.deadEntity.hasTag("nrt_biju") ? 600 : 10));
  if (e.deadEntity.hasTag("nrt_kyubi")) { set(killer, "points", get(killer, "points", 0) + 5); killer.sendMessage("§6擊敗九尾並封印成功，成為九尾人柱力！忍術點 +5"); set(killer, "jinchuriki", true); give(killer, "minecraft:blaze_rod", "§c九尾查克拉模式§r"); give(killer, "minecraft:stick", "§2DNA注射器§r"); }
  const need = get(killer, "mission_need", 0);
  if (need > 0) { const done = get(killer, "mission_done", 0) + 1; set(killer, "mission_done", done);
    if (done >= need) { set(killer, "mission_need", 0); set(killer, "mission_done", 0); set(killer, "money", get(killer, "money", 0) + 200); set(killer, "xp", get(killer, "xp", 0) + 50); killer.sendMessage("§a任務完成！獎勵 200$ 與 50 忍者經驗。"); }
    else killer.sendMessage(`§e任務進度 ${done}/${need}`); }
});

system.runInterval(() => {
  for (const p of world.getAllPlayers()) {
    for (const c of p.dimension.getEntities({ tags: ["nrt_clone"] })) {
      if (c.getDynamicProperty("nrt:owner") !== p.id) continue;
      let best = null, bd = 16;
      for (const e of p.dimension.getEntities({ location: c.location, maxDistance: 16 })) {
        if (e.id === p.id || e.hasTag("nrt_clone")) continue;
        const d = Math.hypot(e.location.x - c.location.x, e.location.z - c.location.z);
        if (d < bd) { bd = d; best = e; }
      }
      if (best) {
        if (bd > 2) c.teleport({ x: best.location.x + 1, y: best.location.y, z: best.location.z });
        else best.applyDamage(4, { damagingEntity: p, cause: "entityAttack" });
      } else if (Math.hypot(p.location.x - c.location.x, p.location.z - c.location.z) > 6) {
        c.teleport({ x: p.location.x + 2, y: p.location.y, z: p.location.z });
      }
    }
  }
}, 20);
system.runInterval(() => {
  for (const p of world.getAllPlayers()) {
    const c = Math.min(maxChakra(p), get(p, "chakra", 100) + (get(p, "clan", "") === "漩渦" ? 4 : 2));
    set(p, "chakra", c);
    if (get(p, "battle", false)) p.addEffect("speed", 40, { amplifier: 1, showParticles: false });
    if (p.getVelocity().y < -0.5) p.addEffect("slow_falling", 20, { amplifier: 0, showParticles: false });
    if (get(p, "waterwalk", false)) { try { const below = p.dimension.getBlock({ x: Math.floor(p.location.x), y: Math.floor(p.location.y) - 1, z: Math.floor(p.location.z) }); if (below && below.typeId === "minecraft:water") p.teleport({ x: p.location.x, y: Math.floor(p.location.y), z: p.location.z }); } catch {} }
    const res2 = Math.min(4, Math.floor(get(p, "level", 1) / 10));
    if (res2 > 0) p.addEffect("resistance", 40, { amplifier: res2 - 1, showParticles: false });
    p.onScreenDisplay.setActionBar(`§b查克拉 ${Math.floor(c)}/${maxChakra(p)} §7| §6Lv.${get(p, "level", 1)}`);
  }
}, 20);
