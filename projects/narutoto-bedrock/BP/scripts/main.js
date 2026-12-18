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
};

function get(p, k, d) { const v = p.getDynamicProperty("nrt:" + k); return v === undefined ? d : v; }
function set(p, k, v) { p.setDynamicProperty("nrt:" + k, v); }
function maxChakra(p) { return 100 + (get(p, "level", 1) - 1) * 20; }

function give(p, typeId, name) {
  const it = new ItemStack(typeId, 1); it.nameTag = name;
  p.getComponent("inventory").container.addItem(it);
}
function giveKit(p) {
  give(p, "minecraft:book", "§6忍者之書§r");
  give(p, "minecraft:paper", "§e忍者面板§r");
  give(p, "minecraft:blaze_powder", "§c火遁·豪火球之術§r");
  give(p, "minecraft:prismarine_crystals", "§b雷遁·千鳥§r");
  give(p, "minecraft:heart_of_the_sea", "§9水遁·水龍彈之術§r");
  give(p, "minecraft:arrow", "§7苦無§r");
}

world.afterEvents.playerSpawn.subscribe((e) => {
  const p = e.player;
  if (!get(p, "given", false)) { set(p, "given", true); set(p, "chakra", 100); set(p, "level", 1); set(p, "xp", 0); set(p, "points", 0); giveKit(p); p.sendMessage("§6歡迎來到忍者世界！長按「忍者之書」選擇氏族與屬性。"); }
});

async function chooseClan(p) {
  const f = new ActionFormData().title("選擇氏族").body("選擇你的氏族（之後可在面板查看）");
  CLANS.forEach(c => f.button(c));
  const r = await f.show(p); if (r.canceled) return;
  set(p, "clan", CLANS[r.selection]);
  const f2 = new ActionFormData().title("選擇查克拉屬性").body("選擇你的查克拉屬性");
  NATURES.forEach(n => f2.button(n + "遁"));
  const r2 = await f2.show(p); if (r2.canceled) return;
  set(p, "nature", NATURES[r2.selection]);
  p.sendMessage(`§a你已成為${CLANS[r.selection]}一族的忍者，查克拉屬性：${NATURES[r2.selection]}遁！長按忍術物品施放，長按忍者面板查看狀態。`);
}

function panel(p) {
  const clan = get(p, "clan", "未選擇"), nature = get(p, "nature", "未選擇");
  const lv = get(p, "level", 1), xp = get(p, "xp", 0), pts = get(p, "points", 0);
  const res = Math.min(4, Math.floor(lv / 10));
  new ActionFormData().title("忍者面板")
    .body(`氏族：${clan}\n屬性：${nature}遁\n等級：${lv}（經驗 ${xp}/${lv * 100}）\n查克拉：${Math.floor(get(p, "chakra", 100))}/${maxChakra(p)}\n忍術點：${pts}\n抗性：${res}\n\n擊殺生物獲得忍者經驗，升級得忍術點。`)
    .button("關閉").show(p);
}

function spend(p, cost) {
  const c = get(p, "chakra", 100);
  if (c < cost) { p.sendMessage(`§c查克拉不足（需要 ${cost}，目前 ${Math.floor(c)}）`); return false; }
  set(p, "chakra", c - cost); return true;
}

function castFire(p) {
  if (!spend(p, 20)) return;
  const d = p.getViewDirection(), loc = p.location;
  const fb = p.dimension.spawnEntity("minecraft:small_fireball", { x: loc.x + d.x, y: loc.y + 1.5, z: loc.z + d.z });
  fb.applyImpulse({ x: d.x * 1.2, y: d.y * 1.2, z: d.z * 1.2 });
  p.sendMessage("§c火遁·豪火球之術！");
}
function castChidori(p) {
  if (!spend(p, 25)) return;
  p.addEffect("speed", 100, { amplifier: 2, showParticles: true });
  const hit = p.getBlockFromViewDirection({ maxDistance: 12 });
  if (hit) p.dimension.spawnEntity("minecraft:lightning_bolt", hit.block.location);
  p.sendMessage("§b雷遁·千鳥！");
}
function castWater(p) {
  if (!spend(p, 20)) return;
  const d = p.getViewDirection(), loc = p.location;
  for (const e of p.dimension.getEntities({ location: loc, maxDistance: 8 })) {
    if (e.id === p.id) continue;
    e.applyKnockback(d.x, d.z, 2.5, 0.6);
    e.applyDamage(6, { damagingEntity: p, cause: "magic" });
  }
  p.runCommand("particle minecraft:water_splash_particle ~ ~1 ~");
  p.sendMessage("§9水遁·水龍彈之術！");
}

world.afterEvents.itemUse.subscribe((e) => {
  const kind = ITEMS[e.itemStack.nameTag]; if (!kind) return;
  const p = e.source;
  if (kind === "book") chooseClan(p);
  else if (kind === "panel") panel(p);
  else if (kind === "fire") castFire(p);
  else if (kind === "chidori") castChidori(p);
  else if (kind === "water") castWater(p);
});

world.afterEvents.entityDie.subscribe((e) => {
  const killer = e.damageSource.damagingEntity;
  if (!killer || killer.typeId !== "minecraft:player") return;
  let xp = get(killer, "xp", 0) + 10, lv = get(killer, "level", 1);
  while (xp >= lv * 100) { xp -= lv * 100; lv++; set(killer, "points", get(killer, "points", 0) + 2); killer.sendMessage(`§6忍者等級提升！目前 ${lv} 等，忍術點 +2`); }
  set(killer, "xp", xp); set(killer, "level", lv);
});

system.runInterval(() => {
  for (const p of world.getAllPlayers()) {
    const c = Math.min(maxChakra(p), get(p, "chakra", 100) + 2);
    set(p, "chakra", c);
    p.onScreenDisplay.setActionBar(`§b查克拉 ${Math.floor(c)}/${maxChakra(p)} §7| §6Lv.${get(p, "level", 1)}`);
  }
}, 20);
