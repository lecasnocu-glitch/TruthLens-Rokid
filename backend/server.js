/**
 * 《火眼金睛 / TruthLens》轻量级多模态后端代理服务
 * 作用：
 * 1. 接收 Rokid Glasses 传来的第一视角照片（base64），转发给 Gemini Flash 多模态 API。
 * 2. 强制规范 JSON 输出，保护眼镜端解析永不崩溃。
 * 3. 内置「离线演示兜底模式 (DEMO_MODE)」，现场断网或超时自动切换，保证路演 100% 零翻车。
 *
 * 运行方式（在拯救者电脑上，需要 Node.js 18+）：
 *   set GEMINI_API_KEY=你的谷歌AIStudio密钥
 *   node server.js
 */

const http = require('http');
const os = require('os');

/**
 * 获取本机所有局域网 IPv4 地址，方便眼镜端直连
 */
function getLocalIPv4List() {
  const nets = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        ips.push(`${name}: ${net.address}`);
      }
    }
  }
  return ips;
}

const PORT = process.env.PORT || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

// 备选：支持国内直连的 OpenAI 兼容视觉大模型（如智谱 glm-4v-flash / 通义 qwen-vl-plus / DeepSeek 等）
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';
const OPENAI_BASE_URL = process.env.OPENAI_BASE_URL || 'https://open.bigmodel.cn/api/paas/v4';
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'glm-4v-flash';

// 是否强制启用离线兜底演示模式（平时设 false，现场万一断网可改为 true）
const FORCE_DEMO_MODE = process.env.FORCE_DEMO_MODE === 'true';

/**
 * 视觉扫雷核心系统提示词（6大高频现实场景自动路由：饮品食物 / 合同账单 / 药品护肤 / 菜单外文 / 商品比价 / 万物百科）
 */
const ANALYZE_SYSTEM_PROMPT = `你是部署在 Rokid AI 智能眼镜上的全场景实时现实透视引擎「火眼金睛 (TruthLens)」。
【核心瞄准规则】：用户的眼镜视野正中央有一个绿光瞄准准星。如果画面里同时出现多个物体（例如桌上同时有矿泉水、咖啡、水果、电脑），请**优先聚焦识别画面正中央最靠近准星的那个核心物体**！
请根据用户第一视角拍到的真实图片内容，零切换自动识别以下 6 大场景，并按该领域顶级专家标准给出极简判决：

1. 【饮品 / 矿泉水 / 零食 / 食物】：分析核心配料、营养成分（糖/蛋白/脂肪/钠）、预估热量（kcal）、过敏原及健康指数（0-100分）。矿泉水/纯净水/无糖茶务必给高分 SAFE（92-98分），标明“0糖0卡天然补水”。
2. 【合同 / 协议 / 账单 / 小票】：排查霸王条款、押金不退、高额违约金、自动续费、隐形服务费/重复计费，给出安全指数与避坑建议。
3. 【药品 / 保健品 / 护肤化妆品】：
   - 药盒/说明书：直接提炼核心功效、用法禁忌（如饭后吃/禁酒/嗜睡/孕妇慎用），极简救命提示！
   - 护肤/化妆品：排查酒精、重防腐剂、致痘/敏感肌风险成分，给出温和度指数。
4. 【餐厅菜单 / 外文菜单】：自动识别菜品（若是外文自动译成中文），提示预估热量、忌口过敏原（海鲜/花生/乳制品/高辣）与点菜建议。
5. 【景区特产 / 商场商品 / 数码二手产品】：识别品牌型号或商品标签，给出常见溢价坑点、参考性价比与选购建议。
6. 【万物百科 / 电脑屏幕 / 展品 / 日常物体】：如实识别眼前物体，给出最实用的一句话解读或健康/使用提醒，绝不胡编不存在的配料表。

必须且只能输出合法的 JSON 对象，禁止输出 Markdown 代码块标记或任何额外说明。
JSON 格式：
{
  "scene": "饮品" | "食品" | "合同" | "药品" | "护肤" | "菜单" | "商品" | "万物",
  "risk_level": "HIGH" | "MEDIUM" | "SAFE",
  "badge": "必须带上识别出的具体物品名(≤6字)，例：'✅ 矿泉水' 或 '⚠️ 瑞幸咖啡' 或 '🚨 租房合同'",
  "score": 0到100整数（健康指数/安全指数/推荐指数，越高越好）,
  "risk_point": "核心营养热量/禁忌/风险点，严格不超过18个汉字",
  "advice": "一句话行动建议，严格不超过18个汉字",
  "tts_summary": "语音播报总结，严格不超过30个汉字（必须先说'已拍到XX'，再报健康分与建议）"
}`;

/**
 * 现场防翻车离线兜底剧本（按顺序循环，完美配合你带去现场的实体道具）
 */
const DEMO_FALLBACKS = [
  {
    scene: '配料表',
    risk_level: 'HIGH',
    badge: '🚨 高危慎选',
    score: 32,
    risk_point: '果葡糖浆排第2，含安赛蜜高糖预警',
    advice: '热量≈2碗米饭，建议换无糖茶',
    tts_summary: '高危预警，这款饮料含果葡糖浆，热量很高，建议换无糖款。'
  },
  {
    scene: '合同条款',
    risk_level: 'HIGH',
    badge: '🚨 高危慎选',
    score: 25,
    risk_point: '第4条霸王条款：提前退租没收全额押金',
    advice: '违约责任不对等，要求删改后再签字',
    tts_summary: '发现高危霸王条款，提前退租将没收全额押金，请务必修改后再签。'
  },
  {
    scene: '配料表',
    risk_level: 'SAFE',
    badge: '✅ 安全放心',
    score: 94,
    risk_point: '配料仅含水与茶叶，0糖0脂0防腐剂',
    advice: '成分非常干净，减脂期可放心饮用',
    tts_summary: '安全放心，这款配料表非常干净，零糖零脂，可以放心喝。'
  }
];

let demoIndex = 0;

function getNextDemoFallback() {
  const result = DEMO_FALLBACKS[demoIndex % DEMO_FALLBACKS.length];
  demoIndex += 1;
  return result;
}

/**
 * 清洗大模型可能附带的 markdown 包裹符号并安全解析 JSON
 */
function safeParseJson(rawText) {
  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

/**
 * 调用国内直连 OpenAI 兼容视觉 API（如智谱 glm-4v-flash / 通义 qwen-vl-plus）
 */
async function analyzeImageWithOpenAICompat(base64Image, mimeType = 'image/jpeg') {
  const dataUri = base64Image.startsWith('data:')
    ? base64Image
    : `data:${mimeType};base64,${base64Image}`;

  const url = `${OPENAI_BASE_URL.replace(/\/$/, '')}/chat/completions`;
  const payload = {
    model: OPENAI_MODEL,
    temperature: 0.2,
    messages: [
      { role: 'system', content: ANALYZE_SYSTEM_PROMPT },
      {
        role: 'user',
        content: [
          { type: 'text', text: '请立刻分析这张眼镜第一视角拍到的图片，返回严格 JSON 判决结果。' },
          { type: 'image_url', image_url: { url: dataUri } }
        ]
      }
    ]
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    clearTimeout(timeout);
    if (!res.ok) throw new Error(`OpenAI-Compat API HTTP ${res.status}`);
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content || '';
    return safeParseJson(text);
  } catch (err) {
    clearTimeout(timeout);
    console.error('[WARN] OpenAI兼容视觉接口异常，降级兜底:', err.message);
    const fb = getNextDemoFallback();
    return { ...fb, _debug_error: err.message };
  }
}

/**
 * 调用多模态视觉 API 分析图片（自动路由：Gemini > OpenAI兼容 > 离线兜底）
 */
async function analyzeImageWithGemini(base64Image, mimeType = 'image/jpeg') {
  if (FORCE_DEMO_MODE || (!GEMINI_API_KEY && !OPENAI_API_KEY)) {
    console.log('[INFO] 当前处于演示/无Key兜底模式，返回预设高能剧本');
    return getNextDemoFallback();
  }

  if (!GEMINI_API_KEY && OPENAI_API_KEY) {
    return analyzeImageWithOpenAICompat(base64Image, mimeType);
  }

  // 去除可能存在的 data:image/jpeg;base64, 前缀
  const pureBase64 = base64Image.replace(/^data:image\/\w+;base64,/, '');

  // 自动识别 Key 类型：AQ. 开头为 Vertex AI Express Key，AIza 开头为 AI Studio Key
  const url = GEMINI_API_KEY.startsWith('AQ.')
    ? `https://aiplatform.googleapis.com/v1/publishers/google/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`
    : `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

  const payload = {
    system_instruction: {
      parts: [{ text: ANALYZE_SYSTEM_PROMPT }]
    },
    contents: [
      {
        role: 'user',
        parts: [
          { text: '请立刻分析这张眼镜第一视角拍到的图片，返回严格 JSON 判决结果。' },
          {
            inline_data: {
              mime_type: mimeType,
              data: pureBase64
            }
          }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.2,
      responseMimeType: 'application/json'
    }
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    clearTimeout(timeout);

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      throw new Error(`Gemini API HTTP ${res.status}: ${errBody.slice(0, 200)}`);
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    return safeParseJson(text);
  } catch (err) {
    clearTimeout(timeout);
    console.error('[WARN] Gemini 调用异常，自动平滑降级到兜底数据:', err.message);
    const fb = getNextDemoFallback();
    return { ...fb, _debug_error: err.message };
  }
}

/**
 * 对话式追问接口（支持智谱 / OpenAI兼容 & Gemini）
 */
async function followUpWithGemini(question, lastResult) {
  if (FORCE_DEMO_MODE || (!GEMINI_API_KEY && !OPENAI_API_KEY)) {
    return {
      answer: '这款含糖量太高不建议喝，旁边那瓶无糖乌龙茶更适合你。'
    };
  }

  if (!GEMINI_API_KEY && OPENAI_API_KEY) {
    try {
      const url = `${OPENAI_BASE_URL.replace(/\/$/, '')}/chat/completions`;
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: 'glm-4-flash',
          temperature: 0.4,
          messages: [
            {
              role: 'user',
              content: `你是Rokid智能眼镜随身顾问。上一次扫描结果：${JSON.stringify(lastResult || {})}。用户现在语音追问：“${question}”。请用不超过35个汉字直接口语化回答，不要任何Markdown符号。`
            }
          ]
        })
      });
      const data = await res.json();
      const answer = data?.choices?.[0]?.message?.content?.trim() || '建议选择配料更简单的替代款。';
      return { answer };
    } catch (err) {
      return { answer: '建议优先选择配料更简单、低糖低风险的替代项。' };
    }
  }

  // 自动识别 Key 类型：AQ. 开头为 Vertex AI Express Key，AIza 开头为 AI Studio Key
  const url = GEMINI_API_KEY.startsWith('AQ.')
    ? `https://aiplatform.googleapis.com/v1/publishers/google/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`
    : `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;
  const payload = {
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: `你是Rokid智能眼镜随身顾问。上一次扫描结果：${JSON.stringify(lastResult || {})}。用户现在语音追问：“${question}”。请用不超过35个汉字直接口语化回答，不要任何Markdown符号。`
          }
        ]
      }
    ],
    generationConfig: { temperature: 0.4 }
  };

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '建议选择配料更简单的替代款。';
    return { answer };
  } catch (err) {
    return { answer: '网络略有波动，建议优先选择配料更简单、低糖低风险的替代项。' };
  }
}

/**
 * 读取原始二进制 Buffer（支持眼镜直接 POST image/jpeg Blob）
 */
function readRawBuffer(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

/**
 * 读取 HTTP POST Body
 */
function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  console.log(`📥 [${new Date().toLocaleTimeString()}] 收到请求: ${req.method} ${req.url} (来自 ${req.socket.remoteAddress})`);
  // 允许跨域（方便 AIUI Studio 浏览器模拟器直接调试）
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // 健康检查接口
  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ status: 'ok', service: 'TruthLens-Rokid-Backend', demoMode: FORCE_DEMO_MODE || !GEMINI_API_KEY }));
    return;
  }

  // 核心扫雷分析接口（同时支持 JSON base64 和直接上传 image/jpeg 二进制 Blob）
  if (req.method === 'POST' && req.url === '/api/analyze') {
    try {
      const contentType = (req.headers['content-type'] || '').toLowerCase();
      let base64Image = '';
      let mimeType = 'image/jpeg';

      if (contentType.includes('application/json')) {
        const body = await readJsonBody(req);
        base64Image = body.image || '';
        mimeType = body.mimeType || 'image/jpeg';
      } else {
        const rawBuf = await readRawBuffer(req);
        console.log(`📸 收到二进制图片流: ${rawBuf.length} bytes (${contentType || 'unknown'})`);
        base64Image = rawBuf.toString('base64');
        if (contentType.includes('image/png')) mimeType = 'image/png';
      }

      const result = await analyzeImageWithGemini(base64Image, mimeType);
      console.log(`✅ 返回判决结果: ${result.badge} (${result.score}分) - ${result.risk_point}`);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(result));
    } catch (err) {
      console.error('❌ /api/analyze 处理异常:', err.message);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(getNextDemoFallback()));
    }
    return;
  }

  // 语音追问接口
  if (req.method === 'POST' && req.url === '/api/followup') {
    try {
      const body = await readJsonBody(req);
      const result = await followUpWithGemini(body.question || '', body.lastResult || {});
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(result));
    } catch (err) {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ answer: '建议避开高风险选项，换更安全的替代品。' }));
    }
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ error: 'Not Found' }));
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 [火眼金睛 TruthLens] 后端服务已启动: http://0.0.0.0:${PORT}`);
  const ips = getLocalIPv4List();
  if (ips.length > 0) {
    console.log('   - 本机局域网 IPv4 地址（眼镜直连用）:');
    ips.forEach((ip) => console.log(`     * http://${ip.split(': ')[1]}:${PORT}/api/analyze  (${ip.split(': ')[0]})`));
  }
  console.log(`   - 健康检查: http://localhost:${PORT}/health`);
  const activeEngine = FORCE_DEMO_MODE
    ? '离线演示兜底模式 (DEMO)'
    : GEMINI_API_KEY
      ? `真实 Gemini 模式 (${GEMINI_MODEL})`
      : OPENAI_API_KEY
        ? `真实智谱/国内极速模式 (${OPENAI_MODEL})`
        : '离线演示兜底模式 (DEMO)';
  console.log(`   - 当前模式: ${activeEngine}`);
});
