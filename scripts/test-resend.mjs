/**
 * 临时脚本：测试 Resend 发信（使用 .env.local 中的参数）
 * 运行: npm run test:resend
 * 或: node --env-file=.env.local scripts/test-resend.mjs
 */

import { Resend } from "resend";
import { readFileSync, existsSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

// 若未通过 --env-file 注入，则从 .env.local 读取
if (!process.env.RESEND_API_KEY && existsSync(join(__dirname, "..", ".env.local"))) {
  const content = readFileSync(join(__dirname, "..", ".env.local"), "utf8");
  for (const line of content.split("\n")) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (m) {
      let v = m[2].replace(/#.*$/, "").trim(); // 去掉行尾 # 注释
      v = v.replace(/^["']|["']$/g, "").trim();
      process.env[m[1]] = v;
    }
  }
}

const rawKey = (process.env.RESEND_API_KEY || "").replace(/[^\x00-\x7F]/g, "").trim();
const apiKey = rawKey.length > 10 ? rawKey : "";
const from = (process.env.RESEND_FROM || "onboarding@resend.dev").trim();
const to = process.env.CONTACT_EMAIL || "whiplashzhao@gmail.com";

if (!apiKey) {
  console.error("缺少或无效的 RESEND_API_KEY。请检查 .env.local：");
  console.error("  - 值必须是 Resend 后台复制的完整 key（仅英文/数字/下划线），例如 re_xxxxxxxxxxxx");
  console.error("  - 不要使用中文占位符（如「你的真实Key」），否则会被过滤导致无效");
  process.exit(1);
}

console.log("Resend 测试");
console.log("  From:", from);
console.log("  To:  ", to);
console.log("  Key: ", apiKey.slice(0, 8) + "...");
console.log("");

const resend = new Resend(apiKey);

try {
  const { data, error } = await resend.emails.send({
    from,
    to: [to],
    subject: "[Test] Resend 功能测试 - Smart Home",
    text: "这是一封来自 test-resend 脚本的测试邮件。若收到说明 Resend 配置正常。",
    html: "<p>这是一封来自 <strong>test-resend</strong> 脚本的测试邮件。</p><p>若收到说明 Resend 配置正常。</p>",
  });

  if (error) {
    console.error("发送失败:", error);
    process.exit(1);
  }

  console.log("发送成功:", data?.id || "ok");
  console.log("请检查收件箱:", to);
} catch (e) {
  console.error("异常:", e.message || e);
  process.exit(1);
}
