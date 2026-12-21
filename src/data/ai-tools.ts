export interface AiToolRecord {
  name: string;
  category: 'chat' | 'coding' | 'image' | 'audio';
  categoryLabel: string;
  logo: string;
  platform: string;
  networkTip: string;
}

export const aiCategories = {
  chat: 'AI 对话与大模型',
  coding: 'AI 编程与开发',
  image: 'AI 图像与视频',
  audio: 'AI 音频与效率',
} as const;

export const aiTools: AiToolRecord[] = [
  // AI 对话与大模型
  { name: 'ChatGPT', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/chatgpt.svg', platform: 'Web / iOS(外区) / Android / 桌面端', networkTip: '需美/日/新/台节点（避开香港）' },
  { name: 'Claude', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/claude.svg', platform: 'Web / iOS(外区) / Android / 桌面端', networkTip: '严格风控，建议固定单地区出口' },
  { name: 'Gemini', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/gemini.svg', platform: 'Web / Android / Google App', networkTip: '需美/日/新/台节点（避开香港）' },
  { name: 'DeepSeek', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/deepseek.svg', platform: 'Web / iOS / Android', networkTip: '国内直连可用，API 跨境需分流' },
  { name: 'Grok', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/grok.svg', platform: 'Web / X App / iOS(外区)', networkTip: '需海外常规节点与 X 账号' },
  { name: 'Qwen (通义千问)', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/qwen.svg', platform: 'Web / 客户端 / GitHub 开源权重', networkTip: '开源模型下载可走代理加速 HuggingFace' },
  { name: 'Kimi', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/kimi.svg', platform: 'Web / iOS / Android', networkTip: '国内直连，需在规则模式直连名单内' },
  { name: 'Perplexity', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/perplexity.svg', platform: 'Web / iOS(外区) / Android / macOS', networkTip: '需海外节点，防 Cloudflare 频繁验证' },
  { name: 'Poe', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/poe.svg', platform: 'Web / iOS(外区) / Android', networkTip: '需海外节点，外区 App Store 下载' },
  { name: 'Manus', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/manus.svg', platform: 'Web 端任务工作台', networkTip: '需稳定低丢包海外线路维持长连接' },
  { name: 'Genspark', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/genspark.svg', platform: 'Web 端 AI 搜索与工作台', networkTip: '需海外节点访问，避免高频切换 IP' },

  // AI 编程与开发
  { name: 'Claude Code', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/claude-code.svg', platform: 'npm CLI (@anthropic-ai/claude-code)', networkTip: '终端需配置 TUN 或 HTTP_PROXY' },
  { name: 'OpenAI Codex CLI', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/openai-codex.svg', platform: 'npm CLI (@openai/codex)', networkTip: '终端需走代理且节点支持 OpenAI' },
  { name: 'Gemini CLI', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/gemini-cli.svg', platform: 'npm CLI (@google/gemini-cli)', networkTip: '需美/日/新节点与终端代理' },
  { name: 'Cursor', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/cursor.svg', platform: 'Windows / macOS / Linux', networkTip: '安装与插件更新建议开启 TUN 模式' },
  { name: 'Windsurf', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/windsurf.svg', platform: 'Windows / macOS / Linux', networkTip: '代码补全与模型请求需稳定低延迟代理' },
  { name: 'GitHub Copilot', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/github-copilot.svg', platform: 'VS Code / JetBrains 插件', networkTip: '需保证 GitHub API 与 Copilot 走代理' },
  { name: 'Antigravity', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/antigravity.svg', platform: '桌面 IDE 客户端', networkTip: '建议使用 TUN 模式确保后台进程连通' },
  { name: 'Cline', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/cline.svg', platform: 'VS Code 扩展', networkTip: '插件市场与 API 请求均依赖代理' },
  { name: 'Roo Code', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/roo-code.svg', platform: 'VS Code 扩展', networkTip: '支持自定义 API 端点与终端代理' },
  { name: 'OpenCode', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/opencode.svg', platform: '终端 CLI / GitHub Release', networkTip: 'GitHub 下载与模型调用需终端代理' },
  { name: 'Aider', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/aider.svg', platform: 'pip / uv Python 包', networkTip: '需配置 pip 代理或开启 TUN 模式' },

  // AI 图像与视频
  { name: 'Midjourney', category: 'image', categoryLabel: 'AI 图像与视频', logo: '/images/ai/midjourney.svg', platform: 'Web / Discord 客户端', networkTip: '需稳定海外节点加载高清大图' },
  { name: 'DALL·E', category: 'image', categoryLabel: 'AI 图像与视频', logo: '/images/ai/dalle.svg', platform: '集成于 ChatGPT / OpenAI API', networkTip: '同 ChatGPT 地区与出口要求' },
  { name: 'Sora', category: 'image', categoryLabel: 'AI 图像与视频', logo: '/images/ai/sora.svg', platform: 'Web / iOS(美区)', networkTip: '高清视频流对带宽与专线稳定性要求高' },
  { name: 'Ideogram', category: 'image', categoryLabel: 'AI 图像与视频', logo: '/images/ai/ideogram.svg', platform: 'Web 端生成平台', networkTip: '需海外节点，保持浏览器登录态' },
  { name: 'Krea AI', category: 'image', categoryLabel: 'AI 图像与视频', logo: '/images/ai/krea.svg', platform: 'Web 实时画布', networkTip: '实时渲染依赖 WebSocket 低延迟线路' },
  { name: 'Runway', category: 'image', categoryLabel: 'AI 图像与视频', logo: '/images/ai/runway.svg', platform: 'Web / iOS(外区)', networkTip: '需稳定海外节点上传与导出视频' },
  { name: '可灵 (Kling AI)', category: 'image', categoryLabel: 'AI 图像与视频', logo: '/images/ai/kling.svg', platform: 'Web / App', networkTip: '国内版可直连，海外版需对应节点' },
  { name: 'Pika', category: 'image', categoryLabel: 'AI 图像与视频', logo: '/images/ai/pika.svg', platform: 'Web / iOS(外区)', networkTip: '视频生成与预览需稳定海外线路' },
  { name: 'NovelAI', category: 'image', categoryLabel: 'AI 图像与视频', logo: '/images/ai/novelai.svg', platform: 'Web 端生成平台', networkTip: '需海外节点稳定连接 API' },

  // AI 音频与效率
  { name: 'Suno', category: 'audio', categoryLabel: 'AI 音频与效率', logo: '/images/ai/suno.svg', platform: 'Web / iOS / Android', networkTip: '音乐生成与音频流需海外节点' },
  { name: 'ElevenLabs', category: 'audio', categoryLabel: 'AI 音频与效率', logo: '/images/ai/elevenlabs.svg', platform: 'Web / API', networkTip: '语音合成 API 建议走低延迟美/新节点' },
  { name: 'Notion AI', category: 'audio', categoryLabel: 'AI 音频与效率', logo: '/images/ai/notion-ai.svg', platform: 'Web / 桌面端 / 移动端', networkTip: '需稳定海外节点保障实时同步' },
  { name: 'Photoroom', category: 'audio', categoryLabel: 'AI 音频与效率', logo: '/images/ai/photoroom.svg', platform: 'Web / iOS / Android', networkTip: '外区应用与云端抠图需海外代理' },
  { name: 'Magnific AI', category: 'audio', categoryLabel: 'AI 音频与效率', logo: '/images/ai/magnific-ai.svg', platform: 'Web 端高清放大', networkTip: '大图上传下载依赖高带宽专线' },
];
