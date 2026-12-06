<div align="center">

# 🎯 火眼金睛 · TruthLens AI（Rokid Glasses 原生现实透视智能体）

**单色绿光波导原生 HUD × 钢铁侠导弹锁敌框 × 智能手表/体检报告健康联动 × Rokid 原生 `LanguageModel` 单镜独立运行**

*抬眼锁定目标，2 秒透视现实真相 —— 专治生活中“小字看不懂、掏手机拍太慢太尴尬”的每一个瞬间*

<br/>

[![Rokid Hackathon](https://img.shields.io/badge/Rokid%E9%BB%91%E5%AE%A2%E6%9D%BE-%E6%88%90%E9%83%BD%E7%AB%99%202026-00C853?style=for-the-badge&logo=google-glass&logoColor=white)](https://github.com/lecasnocu-glitch/TruthLens-Rokid)
[![Agent Runtime](https://img.shields.io/badge/Rokid%20AIUI-YODAOS--SPRITE-111111?style=for-the-badge&logoColor=00FF88)](https://aiui.rokid.com/)
[![Native LLM](https://img.shields.io/badge/%E5%8E%9F%E7%94%9F%E5%A4%9A%E6%A8%A1%E6%80%81-LanguageModel%20%E5%8D%95%E9%95%9C%E7%8B%AC%E7%AB%8B-00A859?style=for-the-badge)](https://open.rokid.com/aiui)
[![License](https://img.shields.io/badge/LICENSE-MIT-1E1E1E?style=for-the-badge)](./LICENSE)

[![Demo Video](https://img.shields.io/badge/50s%E5%86%B3%E8%B5%9B%E7%9C%9F%E6%9C%BA%E5%A4%A7%E7%89%87-%E7%82%B9%E5%87%BB%E8%A7%82%E7%9C%8B-FF5252?style=for-the-badge&logo=youtube&logoColor=white)](./demo/TruthLens_Finals_Demo_50s.mp4)
[![Finals PPT](https://img.shields.io/badge/%E5%86%B3%E8%B5%9B%E5%8F%8C%E9%A1%B5PPT-%E8%8B%B9%E6%9E%9C%E9%A3%8E%E5%9B%BE%E6%96%87%E4%B8%80%E4%BD%93-2962FF?style=for-the-badge&logo=microsoftpowerpoint&logoColor=white)](./pitch/%E7%81%AB%E7%9C%BC%E9%87%91%E7%9D%9B_TruthLens_%E5%86%B3%E8%B5%9BPPT.pptx)
[![Pitch Card](https://img.shields.io/badge/2%E5%88%86%E9%92%9F%E8%B7%AF%E6%BC%94%E6%89%8B%E5%8D%A1-PDF%20%2F%20Word-FFAB00?style=for-the-badge&logo=readthedocs&logoColor=black)](./pitch/%E7%81%AB%E7%9C%BC%E9%87%91%E7%9D%9B_2%E5%88%86%E9%92%9F%E8%B6%85%E7%B2%BE%E7%AE%80%E8%B7%AF%E6%BC%94%E6%89%8B%E5%8D%A1.pdf)

> 🏆 **乐奇 Rokid 黑客松 · 成都站（2026.12.05 – 12.06）· 单人作战 48 小时全栈原生硬件作品**  
> **Agent ID**：`2c8ca248e7fe4a27ab75298c3ecbc7e3` · **运行硬件**：`Rokid Glasses (Rokid × BOLON)` · **版本**：`v1.0.12`

<br/>

<img src="./assets/cover_six_scenes.jpg" alt="火眼金睛 TruthLens 六大现实透视场景" width="100%" />

<p><i>▲ 《火眼金睛 TruthLens》六大高频现实透视场景 · 苹果 Bento Grid 视觉总览</i></p>

👉 [🎬 50s 决赛真机演示大片（含体检预警语音）](./demo/TruthLens_Finals_Demo_50s.mp4) | 📊 [决赛双页图文一体 PPTX](./pitch/%E7%81%AB%E7%9C%BC%E9%87%91%E7%9D%9B_TruthLens_%E5%86%B3%E8%B5%9BPPT.pptx) | 📄 [2 分钟超精简路演手卡 PDF](./pitch/%E7%81%AB%E7%9C%BC%E9%87%91%E7%9D%9B_2%E5%88%86%E9%92%9F%E8%B6%85%E7%B2%BE%E7%AE%80%E8%B7%AF%E6%BC%94%E6%89%8B%E5%8D%A1.pdf) | 📣 [全平台宣发文案包（小红书/朋友圈/技术帖）](./pitch/%E5%85%A8%E5%B9%B3%E5%8F%B0%E5%AE%A3%E5%8F%91%E6%96%87%E6%A1%88%E5%8C%85_%E5%B0%8F%E7%BA%A2%E4%B9%A6_%E6%9C%8B%E5%8F%8B%E5%9C%88_%E6%8A%80%E6%9C%AF%E5%B8%96.md)

</div>

---

## 📑 快速目录

- [✨ 一、项目概述与核心痛点](#-一项目概述与核心痛点)
- [📸 二、真机第一视角实拍与硬件展示](#-二真机第一视角实拍与硬件展示)
- [🎯 三、六大高频现实透视场景（零切换自动路由）](#-三六大高频现实透视场景零切换自动路由)
- [🧠 四、硬核技术架构与端侧避坑复盘](#-四硬核技术架构与端侧避坑复盘)
- [🎬 五、决赛宣发三件套（视频 · PPT · 路演手卡）](#-五决赛宣发三件套视频--ppt--路演手卡)
- [🚀 六、快速复现与部署指南](#-六快速复现与部署指南)
- [📂 七、仓库完整目录结构](#-七仓库完整目录结构)

---

## ✨ 一、项目概述与核心痛点

在日常生活中，我们每天都会遇到大量**“必须立刻做决策，但信息极难读取、且掏手机极不方便”**的真实痛点：
- 🥤 **超市买饮料/零食**：双手拎着购物袋，背面 30 行化学配料表字小如蚁；减脂/控糖/三高人群根本不知道这口东西到底适不适合自己吃。
- 📄 **签租房/消费合同**：当着中介或销售的面掏手机逐页拍照分析既慢又社死，极易漏掉“退租扣全额押金”“自动涨价续约”等霸王条款。
- 💊 **老人吃药看说明书**：字太小看不清“头孢禁酒”等救命红线。
- 🍽️ **面对一整桌物品/外文菜单**：通用识图返回一大段长文字，在单色绿光波导上根本无法阅读，且面对多物体时完全不知道 AI 到底在识别哪一个。

**《火眼金睛 · TruthLens AI》** 彻底抛弃“把手机 App 搬到眼镜上”的伪需求思维，专为 **Rokid Glasses（49g 单色绿光双目衍射光波导）** 打造原生空间交互：

| 痛点维度 | 传统手机 App / 通用识图 | 🎯 火眼金睛 TruthLens（降维打击） |
| :--- | :--- | :--- |
| **交互成本** | 解锁手机 → 找 App → 对焦拍照 → 等待长文 | **抬眼锁定 → 喊“扫一下”或轻点镜腿 → 2 秒绿光直出判决** |
| **多物体歧义** | 桌上有饮料/咖啡/水果/零食，AI 胡乱瞎猜 | **首创《钢铁侠》L 型导弹锁敌框**，套住哪个只识哪个 |
| **视觉适配** | 密密麻麻彩色长段文字，在波导上糊成一片 | **448×150 单绿波导专属 4 行高对比度卡片**，0.5 秒一眼扫完 |
| **个性化深度** | 千人一面，只报冰冷热量数字 | **关联智能手表与个人体检报告**，主动警告「根据你的体检报告，你不适合吃这个！」 |
| **部署形态** | 强依赖电脑后端/热点代理，离桌即废 | **全链路调用 Rokid 原生 `LanguageModel`，单镜独立走天下** |

---

## 📸 二、真机第一视角实拍与硬件展示

> 以下均为 **Rokid Glasses（YODAOS-SPRITE）真机实拍无滤镜第一视角 AR 截图**！

| 🎯 钢铁侠科幻导弹锁敌首页（真机实拍） | ⚡ 4 行极简绿光 HUD 判决卡片 + 动作栏（真机实拍） |
| :---: | :---: |
| <img src="./assets/ar_home_hud.jpg" alt="真机钢铁侠锁敌首页" width="100%" /> | <img src="./assets/ar_result_hud.jpg" alt="真机绿光HUD判决卡片" width="100%" /> |
| 视野正中悬浮荧光绿 L 型四角瞄准框 + 六大场景提示，实时语音待命 | 黑底高对比度 4 行决策信息 + 进度条 + `扫下一个 / 语音追问 / 模式` 智能动作栏 |

<div align="center">
  <br/>
  <img src="./assets/tech_architecture.jpg" alt="钢铁侠锁敌 HUD 与四大技术壁垒" width="96%" />
  <p><i>▲ 决赛 PPT 第 2 页：第一视角导弹锁敌实景 HUD × Rokid 原生四大技术壁垒</i></p>
  <br/>
  <img src="./assets/hardware_device.jpg" alt="Rokid Glasses 真机硬件实拍" width="72%" />
  <p><i>▲ 实机开发与调试设备：Rokid Glasses（Rokid × BOLON 联名款）</i></p>
</div>

---

## 🎯 三、六大高频现实透视场景（零切换自动路由）

用户无需翻找任何二级菜单，**眼镜看什么，多模态引擎自动路由至对应领域专家标准**，2 秒输出 0~100 评分与红绿灯判决：

| 序号 | 场景类别 | 精准打击人群与痛点 | 眼镜绿光 HUD 输出 & 语音播报 |
| :---: | :--- | :--- | :--- |
| **1** | **🥤 饮品 / 食品 / 矿泉水** | 减脂控糖、宝妈选零食、三高与过敏人群 | 营养成分 + 热量（kcal）+ 健康指数（0-100）+ **联动智能手表与体检报告主动预警「你不适合吃这个！」** |
| **2** | **📄 合同 / 协议 / 账单小票** | 租房签约、劳动合同、餐厅隐形收费 | 秒抓高危霸王条款（押金不退/自动涨价续约/乱收费）+ 修改避坑建议 |
| **3** | **💊 药品 / 保健品 / 护肤品** | **老人看不清药盒小字**、敏感肌成分党 | 提炼救命级用药禁忌（饭后吃 / **头孢停药7天禁酒** / 孕妇慎用）或致痘酒精排雷 |
| **4** | **🍽️ 餐厅菜单 / 外文菜单** | 出国点菜、减脂期防热量刺客 | 外文秒翻中文 + 预估热量 + 花生/海鲜/乳制品过敏原预警 |
| **5** | **🏷️ 景区特产 / 数码二手商品** | 逛景区防宰客、二手数码验配置 | 识别品牌型号与“三无”标签 + 溢价避坑与性价比建议 |
| **6** | **🔍 万物百科** | 展品、新奇物件、桌面任意物品 | 如实识别瞄准框正中央物体 + 一句话百科解读，支持多轮语音追问 |

---

## 🧠 四、硬核技术架构与端侧避坑复盘

### 1. 系统全链路架构图

```mermaid
flowchart LR
    A["👓 Rokid Glasses 佩戴者<br/>喊 'Siri/扫一下' 或轻点镜腿"] --> B["🎯 钢铁侠 L 型导弹锁敌 HUD<br/>448×150 单色绿光波导"]
    B --> C["📷 Web ImageCapture 拍照<br/>700ms CMOS AE/AF 曝光预热"]
    C --> D["⚡ 原生 btoa 分块极速编码<br/>0x8000 chunk 零栈溢出"]
    D --> E{"🧠 多模态视觉推理引擎"}
    E -->|"优先 · 官方高速通道"| F["Rokid 原生 LanguageModel<br/>单镜独立运行 · 零电脑依赖"]
    E -->|"降级 · 双保险兜底"| G["智谱 GLM-4V-Flash / Gemini<br/>国内直连免费视觉接口"]
    F --> H["📊 严格 JSON 结构化判决<br/>6 大场景零切换自动路由"]
    G --> H
    H --> I["✨ 4 行极简绿光 HUD 卡片<br/>+ TTS 语音播报 + 多轮追问"]
```

### 2. 48 小时真机实测踩坑与工程级突破（黑客松干货）
1. **攻克端侧 CMOS 摄像头黑图难题（`700ms` 曝光预热）**：真机实测发现 `getUserMedia({ video: true })` 刚通电 0ms 立刻调用 `ImageCapture.takePhoto()` 会因 AE/AF 未收敛拍出极暗黑图；加入 **700ms 硬件曝光预热 + `quality: 'medium'`** 后识别成功率飙升。
2. **彻底告别“识别超时”（100 倍编码提速 + 原生 `LanguageModel`）**：弃用慢速纯 JS 逐字节 Base64 编码与不稳定的局域网/隧道转发，切换为 Rokid AIUI 官方文档标准的 `0x8000` 分块原生 `btoa` + **官方原生 `LanguageModel.create({ initialPrompts })`**，实现单副眼镜彻底脱离电脑独立运行。
3. **沉浸式 HUD + 对话式 AIUI 双形态闭环**：在 `448×150` 单绿视口内通过 `ink:if` 互斥渲染追问回复，确保任何状态下绝不溢出可视区；语音识别开启 `interimResults: true` 并错开开场 TTS 避免麦克风抢占。

---

## 🎬 五、决赛宣发三件套（视频 · PPT · 路演手卡）

本项目所有宣发与决赛路演物料已全部开源打包，开箱可复用：

- **🎬 50 秒决赛真机演示大片**：[`demo/TruthLens_Finals_Demo_50s.mp4`](./demo/TruthLens_Finals_Demo_50s.mp4)  
  *（1080p 30fps：Muse 统一主角痛点片头 → 1.65x 真实眼镜 AR 录屏含两侧高斯模糊背景 → 第 27 秒英文菜单精准定格 3.6 秒叠加“根据你的体检报告，你不适合吃这个！”荧光绿警示框与语音 → 苹果 Bento Grid 六大场景海报收尾）*
- **📊 苹果发布会级双页 PPT**：[`pitch/火眼金睛_TruthLens_决赛PPT.pptx`](./pitch/%E7%81%AB%E7%9C%BC%E9%87%91%E7%9D%9B_TruthLens_%E5%86%B3%E8%B5%9BPPT.pptx)
- **📄 2 分钟极限决赛路演手卡（PDF / Word 可编辑版）**：
  - [`pitch/火眼金睛_2分钟超精简路演手卡.pdf`](./pitch/%E7%81%AB%E7%9C%BC%E9%87%91%E7%9D%9B_2%E5%88%86%E9%92%9F%E8%B6%85%E7%B2%BE%E7%AE%80%E8%B7%AF%E6%BC%94%E6%89%8B%E5%8D%A1.pdf)
  - [`pitch/火眼金睛_2分钟超精简路演手卡_可编辑版.docx`](./pitch/%E7%81%AB%E7%9C%BC%E9%87%91%E7%9D%9B_2%E5%88%86%E9%92%9F%E8%B6%85%E7%B2%BE%E7%AE%80%E8%B7%AF%E6%BC%94%E6%89%8B%E5%8D%A1_%E5%8F%AF%E7%BC%96%E8%BE%91%E7%89%88.docx)
- **📣 全平台宣发文案包（小红书爆款 / 朋友圈 / 技术复盘帖）**：[`pitch/全平台宣发文案包_小红书_朋友圈_技术帖.md`](./pitch/%E5%85%A8%E5%B9%B3%E5%8F%B0%E5%AE%A3%E5%8F%91%E6%96%87%E6%A1%88%E5%8C%85_%E5%B0%8F%E7%BA%A2%E4%B9%A6_%E6%9C%8B%E5%8F%8B%E5%9C%88_%E6%8A%80%E6%9C%AF%E5%B8%96.md)

---

## 🚀 六、快速复现与部署指南

### 方式 A：Rokid AIUI Studio 一键复现眼镜端（推荐 · 零本地依赖）
1. 登录 **[Rokid AIUI Studio](https://aiui.rokid.com/)**，新建智能体并选择 **AIUI Coding**（开启官方 `aiui-dev` 技能）。
2. 复制 [`docs/01_AIUI_Studio_开发指令与架构.md`](./docs/01_AIUI_Studio_%E5%BC%80%E5%8F%91%E6%8C%87%E4%BB%A4%E4%B8%8E%E6%9E%B6%E6%9E%84.md) 中的工程指令生成项目。
3. 在「真机调试」点击 **打包并保存**，于手机 **Rokid AI App → 设置 → 开发者 → AIUI → 更新眼镜资源包** 同步至 Rokid Glasses，佩戴并说出 `“乐奇，打开火眼金睛”` 即可体验！

### 方式 B：运行可选本地多模态代理后端（零第三方 npm 依赖）
```bash
# 需要 Node.js 18+
cd backend
# 复制 start_backend.example.bat 为 start_backend.bat 并填入你的智谱 GLM-4V-Flash 或 Gemini API Key
node server.js
```
> 💡 同时提供 [`demo/six_scenes_demo_board.html`](./demo/six_scenes_demo_board.html)（六大场景全屏实测道具台），按 `F11` 全屏、键盘 `1~6` 一键切换六大高对比度道具，方便开发者 30 秒快速回归测试！

---

## 📂 七、仓库完整目录结构

```text
TruthLens-Rokid/
├── README.md                                          # 项目主页与可视化宣发文档
├── LICENSE                                            # MIT 开源协议
├── assets/                                            # 高颜值视觉与真机实拍素材
│   ├── cover_six_scenes.jpg                           # 六大现实透视场景 Bento Grid 大片
│   ├── tech_architecture.jpg                          # 钢铁侠锁敌 HUD × 技术壁垒大片
│   ├── ar_home_hud.jpg                                # Rokid Glasses 真机首页 AR 实拍
│   ├── ar_result_hud.jpg                              # Rokid Glasses 真机判决卡片 AR 实拍
│   └── hardware_device.jpg                            # Rokid × BOLON 真机实拍图
├── demo/                                              # 演示视频与实测道具
│   ├── TruthLens_Finals_Demo_50s.mp4                  # 50s 决赛真机演示大片（含体检预警语音）
│   └── six_scenes_demo_board.html                     # 六大场景全屏实测道具台
├── pitch/                                             # 决赛 PPT、路演稿与宣发文案
│   ├── 火眼金睛_TruthLens_决赛PPT.pptx                 # 16:9 苹果发布会级双页 PPT
│   ├── 火眼金睛_2分钟超精简路演手卡.pdf                # 单页 A4 决赛演讲手卡 PDF
│   ├── 火眼金睛_2分钟超精简路演手卡_可编辑版.docx       # Word 可编辑版手卡
│   ├── 04_3分钟无PPT路演稿与评委问答防御.md            # 完整路演稿与 8 大评委 Q&A
│   └── 全平台宣发文案包_小红书_朋友圈_技术帖.md         # 小红书 / 朋友圈 / 技术帖宣发弹药
├── docs/                                              # AIUI 开发规范、Prompt 与视频分镜
│   ├── 01_AIUI_Studio_开发指令与架构.md
│   ├── 02_System_Prompt.md
│   └── 03_60秒宣传片分镜与AI视频提示词.md
└── backend/                                           # 脱敏版零依赖多模态后端代理（可选）
    ├── server.js
    └── start_backend.example.bat
```

---

<div align="center">

**如果《火眼金睛 · TruthLens AI》启发了你的智能眼镜创意，欢迎点一颗免费的 Star ⭐ 支持！**

Made with 💚 for **Rokid Glasses & AIUI Ecosystem** · Chengdu Hackathon 2026

</div>
