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
  give(p, "minecraft:ender_pearl", "§f瞬身之術§r");
  give(p, "minecraft:spider_eye", "§4氏族瞳術§r");
}

world.afterEvents.playerSpawn.subscribe((e) => {
  const p = e.player;
  if (get(p, "given", false) && !get(p, "given_v03", false)) { set(p, "given_v03", true); give(p, "minecraft:ender_pearl", "§f瞬身之術§r"); give(p, "minecraft:spider_eye", "§4氏族瞳術§r"); }
  if (!get(p, "given", false)) { set(p, "given", true); set(p, "given_v03", true); set(p, "chakra", 100); set(p, "level", 1); set(p, "xp", 0); set(p, "points", 0); giveKit(p); p.sendMessage("§6歡迎來到忍者世界！長按「忍者之書」隨機決定氏族與屬性。"); }
});

function chooseClan(p) {
  if (get(p, "clan", "")) { p.sendMessage(`§e你已經是${get(p,"clan","")}一族，屬性${get(p,"nature","")}遁。氏族與屬性為隨機決定，不可更改。`); return; }
  const clan = CLANS[Math.floor(Math.random() * CLANS.length)];
  const nature = NATURES[Math.floor(Math.random() * NATURES.length)];
  set(p, "clan", clan); set(p, "nature", nature);
  p.sendMessage(`§a命運決定！你成為${clan}一族的忍者，查克拉屬性：${nature}遁！長按忍術物品施放，長按忍者面板查看狀態。`);
}

function panel(p) {
  const clan = get(p, "clan", "未選擇"), nature = get(p, "nature", "未選擇");
  const lv = get(p, "level", 1), xp = get(p, "xp", 0), pts = get(p, "points", 0);
  const res = Math.min(4, Math.floor(lv / 10));
  new ActionFormData().title("忍者面板")
    .body(`氏族：${clan}\n屬性：${nature}遁\n等級：${lv}（經驗 ${xp}/${lv * 100}）\n查克拉：${Math.floor(get(p, "chakra", 100))}/${maxChakra(p)}\n忍術點：${pts}\n抗性：${res}\n\n擊殺生物獲得忍者經驗，升級得忍術點。`)
    .button(get(p, "learned_clone", false) ? "影分身之術（已學會）" : "學習影分身之術（2 忍術點）")
    .button("關閉").show(p).then(r => {
      if (r.canceled || r.selection !== 0) return;
      if (get(p, "learned_clone", false)) return;
      const pts = get(p, "points", 0);
      if (pts < 2) { p.sendMessage("§c忍術點不足（需要 2 點）"); return; }
      set(p, "points", pts - 2); set(p, "learned_clone", true);
      give(p, "minecraft:echo_shard", "§d影分身之術§r");
      p.sendMessage("§a學會影分身之術！長按物品施放（查克拉 30）。");
    });
}

function spend(p, cost, nature) {
  if (nature && get(p, "nature", "") === nature) cost = Math.ceil(cost * 0.7);
  const c = get(p, "chakra", 100);
  if (c < cost) { p.sendMessage(`§c查克拉不足（需要 ${cost}，目前 ${Math.floor(c)}）`); return false; }
  set(p, "chakra", c - cost); return true;
}

function castFire(p) {
  if (!spend(p, 20, "火")) return;
  const d = p.getViewDirection(), loc = p.location;
  const fb = p.dimension.spawnEntity("minecraft:small_fireball", { x: loc.x + d.x, y: loc.y + 1.5, z: loc.z + d.z });
  fb.applyImpulse({ x: d.x * 1.2, y: d.y * 1.2, z: d.z * 1.2 });
  p.sendMessage("§c火遁·豪火球之術！");
}
function castChidori(p) {
  if (!spend(p, 25, "雷")) return;
  p.addEffect("speed", 100, { amplifier: 2, showParticles: true });
  const hit = p.getBlockFromViewDirection({ maxDistance: 12 });
  if (hit) { const b = hit.block.location; const dist = Math.hypot(b.x - p.location.x, b.z - p.location.z); if (dist > 3) p.dimension.spawnEntity("minecraft:lightning_bolt", b); }
  p.sendMessage("§b雷遁·千鳥！");
}
function castWater(p) {
  if (!spend(p, 20, "水")) return;
  const d = p.getViewDirection(), loc = p.location;
  for (const e of p.dimension.getEntities({ location: loc, maxDistance: 8 })) {
    if (e.id === p.id) continue;
    e.applyKnockback(d.x, d.z, 2.5, 0.6);
    e.applyDamage(6, { damagingEntity: p, cause: "magic" });
  }
  p.runCommand("particle minecraft:water_splash_particle ~ ~1 ~");
  p.sendMessage("§9水遁·水龍彈之術！");
}

function castClone(p) {
  if (!get(p, "learned_clone", false)) { p.sendMessage("§e尚未學會影分身之術：在忍者面板用 2 點忍術點學習。"); return; }
  if (!spend(p, 30)) return;
  for (let i = 0; i < 2; i++) {
    const c = p.dimension.spawnEntity("minecraft:iron_golem", { x: p.location.x + (i ? 2 : -2), y: p.location.y, z: p.location.z });
    c.nameTag = "§d影分身§r"; c.addTag("nrt_clone"); c.setDynamicProperty("nrt:owner", p.id);
    system.runTimeout(() => { try { c.kill(); } catch {} }, 600);
  }
  p.sendMessage("§d影分身之術！");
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

world.afterEvents.itemUse.subscribe((e) => {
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
});

world.afterEvents.entityDie.subscribe((e) => {
  if (e.deadEntity.typeId === "minecraft:player") {
    const p = e.deadEntity; let xp = get(p, "xp", 0) - 50, lv = get(p, "level", 1);
    if (xp < 0) { if (lv > 1) { lv--; xp += lv * 100; } else xp = 0; }
    set(p, "xp", xp); set(p, "level", lv);
    return;
  }
  const killer = e.damageSource.damagingEntity;
  if (!killer || killer.typeId !== "minecraft:player") return;
  let xp = get(killer, "xp", 0) + 10, lv = get(killer, "level", 1);
  while (xp >= lv * 100) { xp -= lv * 100; lv++; set(killer, "points", get(killer, "points", 0) + 2); killer.sendMessage(`§6忍者等級提升！目前 ${lv} 等，忍術點 +2`); }
  set(killer, "xp", xp); set(killer, "level", lv);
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
    p.onScreenDisplay.setActionBar(`§b查克拉 ${Math.floor(c)}/${maxChakra(p)} §7| §6Lv.${get(p, "level", 1)}`);
  }
}, 20);
