import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "香调场景选择";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "scent_pick",
    description: "香调场景选择：按参数返回香氛精油方案。",
    parameters: {"scene":{"type":"string","description":"使用场景（卧室助眠/书房专注/客厅待客/浴室放松/办公提神/秋季暖居/春夏清新），默认卧室助眠"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const scene = a.scene || "卧室助眠";
  const rows = {
    "卧室助眠": { note: "薰衣草/洋甘菊/佛手柑", vibe: "放松镇静，睡前 30 分钟开启" },
    "书房专注": { note: "迷迭香/柠檬/薄荷", vibe: "提神醒脑，适合工作学习" },
    "客厅待客": { note: "甜橙/天竺葵/雪松", vibe: "温暖友好，给人舒适感" },
    "浴室放松": { note: "尤加利/茶树/薄荷", vibe: "清爽净化，泡澡搭配最佳" },
    "办公提神": { note: "薄荷/葡萄柚/罗勒", vibe: "快速唤醒，下午低谷期用" },
    "秋季暖居": { note: "肉桂/橙皮/丁香", vibe: "温馨厚重，适合冷天" },
    "春夏清新": { note: "青柠/留兰香/白茶", vibe: "轻盈通透，明亮空间" },
  };
  const r = rows[scene] || rows["卧室助眠"];
  return { output: { scene, recommend: r.note, vibe: r.vibe, note: "同一种精油闻久会适应，2-3 种轮换效果更好；孕妇避开鼠尾草/快乐鼠尾草。" } };
})(args),
  }));
}

export { apply, inject, name };
