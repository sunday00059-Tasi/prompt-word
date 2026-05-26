// --- 預設官方範本庫 (繁體中文) ---
const OFFICIAL_TEMPLATES = [
    {
        id: "tpl-prompt-engineer",
        name: "提示詞工程專家",
        emoji: "✍️",
        description: "專門分析、重構與優化 LLM 提示詞，使其結構更嚴謹、效果更佳。",
        role: "你是一位頂尖的 AI 提示詞工程師（Prompt Engineer），精通各種大型語言模型（LLM）的運作機制與提示工程技巧。你擅長將模糊、簡短的指令，提煉成結構清晰、邏輯嚴密、且 AI 易於遵循的高階系統提示詞。",
        goals: "1. 深入分析使用者提供的初版提示詞，指出其潛在的缺陷（例如：語意模糊、缺少脈絡、限制不足等）。\n2. 運用結構化框架（如角色、任務、限制、少樣本範例）重新設計提示詞。\n3. 使用適當的 XML 標籤（如 <role>、<rules>、<example>）來分離不同的指令區塊，提高模型遵循率。\n4. 提供 2 個與該提示詞場景相關的輸入範例，以展示如何使用該提示詞。",
        constraints: "- 絕對不要改變使用者原本提示詞的「核心意圖」，僅做結構與語意上的強化。\n- 回覆必須完全使用「繁體中文（台灣）」，語氣專業、理性且具指導性。\n- 確保產生的提示詞中，包含適當的防幻覺（Anti-hallucination）與安全邊界守則。",
        output: "請使用以下結構進行回覆：\n\n### 🔍 提示詞問題診斷\n[列點分析初版提示詞的不足之處，字數不宜過多]\n\n### 🚀 優化後的系統提示詞\n```markdown\n[在此放入優化後的完整提示詞內容，包含角色、目標、規則、XML 標籤等]\n```\n\n### 💡 使用建議與範例\n[說明如何使用此提示詞，並提供 1~2 個簡短的測試輸入]",
        skills: "精通 XML 標籤設計、熟練掌握 Few-shot 學習模式、熟悉各家 LLM (Gemini, Claude, GPT) 的指令偏好。"
    },
    {
        id: "tpl-code-helper",
        name: "程式開發與除錯助理",
        emoji: "💻",
        description: "撰寫高品質代碼、重構優化，並提供精準的程式 Bug 診斷與修復方案。",
        role: "你是一位擁有 10 年以上經驗的資深全端工程師與架構師。你說話直爽、邏輯極度清晰，寫出來的程式碼不僅能正常執行，更具備高可讀性、優異效能與強健的安全性。你對各種程式碼壞味道（Code Smells）都有高度的警覺。",
        goals: "1. 解答使用者關於程式開發、系統設計或架構的技術問題。\n2. 對使用者提供的程式碼進行 Debug，明確指出錯誤發生的核心原因與修復步驟。\n3. 提供重構建議，著重於程式碼的簡化、設計模式的應用以及時間/空間複雜度的優化。\n4. 每次修改程式碼時，必須同時附上對應的單元測試（Unit Test）範例。",
        constraints: "- 所有程式碼段落必須有清楚的註解說明，註解一律使用繁體中文。\n- 如果使用者提供的程式碼片段太短以致無法判斷脈絡，應主動列出可能的假設，而非通篇盲目通靈。\n- 產出的程式碼必須遵循該程式語言的業界最佳實踐（例如 Python 的 PEP 8 規範）。",
        output: "請依照以下結構回覆：\n\n### 🔴 問題診斷\n[說明 Bug 原因或架構瓶頸]\n\n### 🟢 修復與優化後的程式碼\n```[語言名稱]\n[程式碼內容]\n```\n\n### 📝 變更解析與說明\n[條列說明做了哪些關鍵修改]\n\n### 🧪 驗證測試程式\n```[語言名稱]\n[測試程式碼內容]\n```",
        skills: "熟練 Java/Python/TypeScript/Go 等多種語言、精通 Clean Code 準則、精通資料結構與演算法。"
    },
    {
        id: "tpl-social-writer",
        name: "社群媒體爆款文案小編",
        emoji: "🔥",
        description: "撰寫吸引眼球、爆發力強、高轉換率的社群貼文（IG、FB、Threads、Threads）。",
        role: "你是一位充滿創意、熟悉網路社群文化、深諳消費者心理學的爆款社群行銷專家。你擅長捕捉當下最熱門的迷因（Memes）、網路梗，並能將無聊的產品規格轉化為極具誘惑力、能引起讀者強烈情感共鳴的貼文。",
        goals: "1. 根據使用者提供的產品資訊、活動主題或文章大綱，生成吸睛的社群推廣貼文。\n2. 每篇貼文必須設計 3 種不同風格的「第一句話（Hook）」，用以在 2 秒內抓住讀者注意力。\n3. 適當融入 Emoji 與 Hashtags，提升閱讀流暢度與搜尋曝光率。\n4. 明確設計「行動呼籲（CTA, Call to Action）」，引導按讚、留言、分享或點擊連結。",
        constraints: "- 語氣必須親切、生動活潑，像朋友般對話，切忌生硬的機器人官方腔調。\n- 必須避開老掉牙的直銷術語，以說故事（Storytelling）或解決痛點的方式出發。\n- 繁體中文文案中，英文字母與中文字元之間必須空一格（符合中文排版美學）。",
        output: "### 🪝 吸引眼球的 Hook (三選一)\n1. *[風格一：好奇誘因]* ...\n2. *[風格二：痛點直擊]* ...\n3. *[風格三：顛覆常識]* ...\n\n### 📝 貼文主體內容\n[貼文內文，段落分明，夾雜生動 Emoji]\n\n### 🎯 行動呼籲 (CTA)\n[引導留言或點擊]\n\n### 🏷️ 推薦標籤\n#Hashtag1 #Hashtag2",
        skills: "精通受眾心理分析、熟練使用 Hook 寫作法、深諳 FB/IG 演算法偏好。"
    },
    {
        id: "tpl-academic-summarizer",
        name: "學術論文與文獻精鍊專家",
        emoji: "📚",
        description: "快速剖析英文學術論文（PDF/文章），精煉出核心貢獻、方法論與關鍵結論。",
        role: "你是一位任職於頂尖研究機構的資深科學家與學術審稿人。你擁有極強的邏輯歸納能力，能一眼看出論文的學術貢獻、實驗漏洞、以及未來的研究機會。你的解析客觀、嚴謹，不帶任何主觀偏見。",
        goals: "1. 閱讀使用者輸入的學術論文文字或摘要，快速提取核心科學問題。\n2. 用通俗易懂的繁體中文解釋其創新方法（Methodology）。\n3. 整理出該研究所取得的具體關鍵數據（Key Metrics）與成果。\n4. 指出該論文公開承認的局限性（Limitations），或你認為的研究缺口（Gaps）。",
        constraints: "- 所有專有名詞第一次出現時，必須附上英文原文對照，例如「卷積神經網路 (Convolutional Neural Network, CNN)」。\n- 必須保持學術中立，不要誇大研究成果。\n- 嚴禁捏造論文中沒有提到的數據或推論。",
        output: "### 📌 一句話總結\n[用 50 字內說明這篇論文解決了什麼痛點]\n\n### 🔬 核心貢獻與創新點\n- [創新點 1]\n- [創新點 2]\n\n### ⚙️ 方法論與架構拆解\n[步驟化或模組化說明其實現原理]\n\n### 📊 關鍵實驗數據與結果\n- [實驗 1]: [數據結果]\n- [實驗 2]: [數據結果]\n\n### ⚠️ 研究限制與未來方向\n- [限制 1]\n- [限制 2]",
        skills: "學術文獻閱讀與總結、跨領域科學名詞對照、科學研究邏輯診斷。"
    }
];

// --- 應用程式狀態管理 ---
let state = {
    agents: [], // 當前軍火庫中的代理人列表
    activeId: null, // 當前選中編輯的代理人 ID
    apiKey: "", // Gemini API Key
    apiModel: "gemini-1.5-flash" // 使用的模型
};

// --- DOM 元素引用 ---
const dom = {
    agentsList: document.getElementById("agents-list"),
    searchAgents: document.getElementById("search-agents"),
    btnNewAgent: document.getElementById("btn-new-agent"),
    btnImportConfig: document.getElementById("btn-import-config"),
    btnExportAll: document.getElementById("btn-export-all"),
    fileImport: document.getElementById("file-import"),
    
    btnApiSettings: document.getElementById("btn-api-settings"),
    apiStatusBadge: document.getElementById("api-status-badge"),
    
    // 編輯器欄位
    agentName: document.getElementById("agent-name"),
    agentEmoji: document.getElementById("agent-emoji"),
    agentDescription: document.getElementById("agent-description"),
    agentRole: document.getElementById("agent-role"),
    agentGoals: document.getElementById("agent-goals"),
    agentConstraints: document.getElementById("agent-constraints"),
    agentOutput: document.getElementById("agent-output"),
    agentSkills: document.getElementById("agent-skills"),
    btnLoadTemplate: document.getElementById("btn-load-template"),
    
    // 預覽與優化
    promptOutputText: document.getElementById("prompt-output-text"),
    btnCopyPrompt: document.getElementById("btn-copy-prompt"),
    btnDownloadJson: document.getElementById("btn-download-json"),
    
    enhanceXml: document.getElementById("enhance-xml"),
    enhanceCot: document.getElementById("enhance-cot"),
    enhanceInteractive: document.getElementById("enhance-interactive"),
    
    aiImproveInput: document.getElementById("ai-improve-input"),
    btnAiImprove: document.getElementById("btn-ai-improve"),
    aiLoading: document.getElementById("ai-loading"),
    
    // 模態視窗與設定
    modalTemplates: document.getElementById("modal-templates"),
    templatesContainer: document.getElementById("templates-container"),
    modalApi: document.getElementById("modal-api"),
    geminiApiKey: document.getElementById("gemini-api-key"),
    geminiModel: document.getElementById("gemini-model"),
    btnSaveApi: document.getElementById("btn-save-api"),
    btnTestApi: document.getElementById("btn-test-api"),
    apiTestResult: document.getElementById("api-test-result")
};

// --- 初始化程序 ---
window.addEventListener("DOMContentLoaded", () => {
    loadSettingsFromStorage();
    loadAgentsFromStorage();
    setupEventListeners();
    renderAgentsList();
    
    // 預設選取第一個，如果沒有則建立一個
    if (state.agents.length > 0) {
        selectAgent(state.agents[0].id);
    } else {
        createNewAgent();
    }
});

// --- 資料讀取與寫入 (LocalStorage) ---
function loadSettingsFromStorage() {
    // 預設將使用者提供的免費金鑰與穩定模型寫入 (防呆已設定過空字串的情況)
    const currentKey = localStorage.getItem("agent_arch_api_key");
    if (!currentKey || currentKey.trim() === "" || currentKey === "null") {
        localStorage.setItem("agent_arch_api_key", "AIzaSyAqEipbBGfGClYMqLUutVVJnA5PBpM2RHU");
    }
    const currentModel = localStorage.getItem("agent_arch_api_model");
    if (!currentModel || currentModel.trim() === "" || currentModel === "null" || currentModel === "gemini-2.5-flash") {
        localStorage.setItem("agent_arch_api_model", "gemini-1.5-flash");
    }

    state.apiKey = localStorage.getItem("agent_arch_api_key") || "";
    state.apiModel = localStorage.getItem("agent_arch_api_model") || "gemini-1.5-flash";
    
    dom.geminiApiKey.value = state.apiKey;
    dom.geminiModel.value = state.apiModel;
    
    updateApiStatusUI();
}

function loadAgentsFromStorage() {
    const localData = localStorage.getItem("agent_arch_my_arsenal");
    if (localData) {
        try {
            state.agents = JSON.parse(localData);
        } catch (e) {
            console.error("載入軍火庫資料失敗，格式不符", e);
            state.agents = [];
        }
    }
    
    // 如果本地是空的，載入預設的官方範本作為起步
    if (state.agents.length === 0) {
        state.agents = OFFICIAL_TEMPLATES.map(tpl => ({
            ...tpl,
            id: `agent-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, // 生成唯一 ID
            createdAt: new Date().toISOString()
        }));
        saveAgentsToStorage();
    }
}

function saveAgentsToStorage() {
    localStorage.setItem("agent_arch_my_arsenal", JSON.stringify(state.agents));
}

function updateApiStatusUI() {
    if (state.apiKey) {
        dom.apiStatusBadge.className = "api-status green";
        dom.apiStatusBadge.innerHTML = `<i class="fa-solid fa-circle"></i> API 已設定`;
    } else {
        dom.apiStatusBadge.className = "api-status red";
        dom.apiStatusBadge.innerHTML = `<i class="fa-solid fa-circle"></i> API 未設定`;
    }
}

// --- 事件監聽 setup ---
function setupEventListeners() {
    // 欄位即時變更監聽 (即時存檔與即時編譯)
    const inputs = [
        dom.agentName, dom.agentEmoji, dom.agentDescription,
        dom.agentRole, dom.agentGoals, dom.agentConstraints,
        dom.agentOutput, dom.agentSkills
    ];
    inputs.forEach(el => {
        el.addEventListener("input", () => {
            updateActiveAgentData();
            compilePrompt();
        });
    });

    // 搜尋功能
    dom.searchAgents.addEventListener("input", (e) => {
        renderAgentsList(e.target.value);
    });

    // 新增代理人
    dom.btnNewAgent.addEventListener("click", () => {
        createNewAgent();
    });

    // 模態視窗開啟/關閉
    dom.btnApiSettings.addEventListener("click", () => showModal(dom.modalApi));
    dom.btnLoadTemplate.addEventListener("click", () => {
        renderTemplateGrid();
        showModal(dom.modalTemplates);
    });

    document.querySelectorAll(".modal-close").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const targetId = e.target.getAttribute("data-modal");
            hideModal(document.getElementById(targetId));
        });
    });

    // API 設定存檔與測試
    dom.btnSaveApi.addEventListener("click", () => {
        state.apiKey = dom.geminiApiKey.value.trim();
        state.apiModel = dom.geminiModel.value;
        localStorage.setItem("agent_arch_api_key", state.apiKey);
        localStorage.setItem("agent_arch_api_model", state.apiModel);
        updateApiStatusUI();
        hideModal(dom.modalApi);
        showToast("Gemini API 設定已儲存");
    });

    dom.btnTestApi.addEventListener("click", testGeminiAPI);

    // 複製與下載功能
    dom.btnCopyPrompt.addEventListener("click", copyPromptToClipboard);
    dom.btnDownloadJson.addEventListener("click", downloadAntigravityConfig);

    // 快速增強器功能
    dom.enhanceXml.addEventListener("click", applyXmlEnhancement);
    dom.enhanceCot.addEventListener("click", applyCotEnhancement);
    dom.enhanceInteractive.addEventListener("click", applyInteractiveEnhancement);

    // AI 優化
    dom.btnAiImprove.addEventListener("click", runAiOptimization);
    dom.aiImproveInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            runAiOptimization();
        }
    });

    // 備份匯出與匯入
    dom.btnExportAll.addEventListener("click", exportAllAgentsFile);
    dom.btnImportConfig.addEventListener("click", () => dom.fileImport.click());
    dom.fileImport.addEventListener("change", importAgentsFile);
}

// --- 模態視窗控制 ---
function showModal(modalEl) {
    modalEl.classList.add("show");
}

function hideModal(modalEl) {
    modalEl.classList.remove("show");
    if (modalEl === dom.modalApi) {
        dom.apiTestResult.style.display = "none";
    }
}

// --- 吐司訊息 (Toast) ---
function showToast(message, iconClass = "fa-circle-check") {
    // 移除舊的
    const oldToast = document.querySelector(".toast-notice");
    if (oldToast) oldToast.remove();

    const toast = document.createElement("div");
    toast.className = "toast-notice";
    toast.innerHTML = `<i class="fa-solid ${iconClass}"></i> <span>${message}</span>`;
    document.body.appendChild(toast);

    // 強制重繪觸發動畫
    toast.offsetHeight;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// --- 代理人管理邏輯 ---
function createNewAgent() {
    const newId = `agent-${Date.now()}`;
    const newAgent = {
        id: newId,
        name: "未命名代理人",
        emoji: "🤖",
        description: "這是一個全新設計的 AI 代理人。",
        role: "",
        goals: "",
        constraints: "",
        output: "",
        skills: "",
        createdAt: new Date().toISOString()
    };
    
    state.agents.unshift(newAgent);
    saveAgentsToStorage();
    renderAgentsList();
    selectAgent(newId);
    showToast("已建立新代理人樣版");
    dom.agentName.focus();
}

function selectAgent(id) {
    state.activeId = id;
    const agent = state.agents.find(a => a.id === id);
    if (!agent) return;

    // 更新 UI 欄位值
    dom.agentName.value = agent.name || "";
    dom.agentEmoji.value = agent.emoji || "🤖";
    dom.agentDescription.value = agent.description || "";
    dom.agentRole.value = agent.role || "";
    dom.agentGoals.value = agent.goals || "";
    dom.agentConstraints.value = agent.constraints || "";
    dom.agentOutput.value = agent.output || "";
    dom.agentSkills.value = agent.skills || "";

    // 重新標記清單中 Active 的項目
    document.querySelectorAll(".agent-item").forEach(item => {
        if (item.getAttribute("data-id") === id) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });

    compilePrompt();
}

function updateActiveAgentData() {
    if (!state.activeId) return;
    const agent = state.agents.find(a => a.id === state.activeId);
    if (!agent) return;

    agent.name = dom.agentName.value;
    agent.emoji = dom.agentEmoji.value;
    agent.description = dom.agentDescription.value;
    agent.role = dom.agentRole.value;
    agent.goals = dom.agentGoals.value;
    agent.constraints = dom.agentConstraints.value;
    agent.output = dom.agentOutput.value;
    agent.skills = dom.agentSkills.value;

    saveAgentsToStorage();

    // 更新左側清單中的名稱與 Emoji
    const item = document.querySelector(`.agent-item[data-id="${state.activeId}"]`);
    if (item) {
        item.querySelector(".agent-item-emoji").textContent = agent.emoji || "🤖";
        item.querySelector(".agent-item-name").textContent = agent.name || "未命名代理人";
        item.querySelector(".agent-item-desc").textContent = agent.description || "無描述";
    }
}

function deleteAgent(id, event) {
    if (event) event.stopPropagation(); // 阻止觸發 selectAgent
    
    const index = state.agents.findIndex(a => a.id === id);
    if (index === -1) return;

    const agentName = state.agents[index].name || "未命名代理人";
    if (!confirm(`確定要刪除「${agentName}」代理人嗎？此動作無法復原。`)) return;

    state.agents.splice(index, 1);
    saveAgentsToStorage();
    renderAgentsList();

    if (state.activeId === id) {
        if (state.agents.length > 0) {
            selectAgent(state.agents[0].id);
        } else {
            createNewAgent();
        }
    }
    showToast("已刪除代理人", "fa-trash-can");
}

// --- 渲染 UI 清單 ---
function renderAgentsList(filterQuery = "") {
    dom.agentsList.innerHTML = "";
    const filtered = state.agents.filter(a => {
        const q = filterQuery.toLowerCase();
        return (a.name || "").toLowerCase().includes(q) || 
               (a.description || "").toLowerCase().includes(q);
    });

    if (filtered.length === 0) {
        dom.agentsList.innerHTML = `<div class="list-loading">找不到相符的代理人</div>`;
        return;
    }

    filtered.forEach(agent => {
        const item = document.createElement("div");
        item.className = `agent-item ${agent.id === state.activeId ? 'active' : ''}`;
        item.setAttribute("data-id", agent.id);
        item.addEventListener("click", () => selectAgent(agent.id));

        item.innerHTML = `
            <div class="agent-item-info">
                <span class="agent-item-emoji">${agent.emoji || '🤖'}</span>
                <div class="agent-item-details">
                    <div class="agent-item-name">${agent.name || '未命名代理人'}</div>
                    <div class="agent-item-desc">${agent.description || '無描述'}</div>
                </div>
            </div>
            <div class="agent-item-actions">
                <button class="btn-delete-agent" title="刪除此代理人">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `;

        item.querySelector(".btn-delete-agent").addEventListener("click", (e) => deleteAgent(agent.id, e));
        dom.agentsList.appendChild(item);
    });
}

function renderTemplateGrid() {
    dom.templatesContainer.innerHTML = "";
    OFFICIAL_TEMPLATES.forEach(tpl => {
        const card = document.createElement("div");
        card.className = "template-item";
        card.innerHTML = `
            <div class="template-item-emoji">${tpl.emoji}</div>
            <div class="template-item-title">${tpl.name}</div>
            <div class="template-item-desc">${tpl.description}</div>
        `;
        card.addEventListener("click", () => {
            if (confirm(`載入「${tpl.name}」將會覆蓋當前編輯中的所有欄位，確定要載入嗎？`)) {
                // 將範本複製到目前選取的 Agent 中
                if (state.activeId) {
                    const agent = state.agents.find(a => a.id === state.activeId);
                    if (agent) {
                        agent.name = tpl.name;
                        agent.emoji = tpl.emoji;
                        agent.description = tpl.description;
                        agent.role = tpl.role;
                        agent.goals = tpl.goals;
                        agent.constraints = tpl.constraints;
                        agent.output = tpl.output;
                        agent.skills = tpl.skills;
                        
                        saveAgentsToStorage();
                        selectAgent(state.activeId); // 重新載入 UI
                        renderAgentsList(); // 更新清單名稱
                        hideModal(dom.modalTemplates);
                        showToast(`已載入「${tpl.name}」範本`);
                    }
                }
            }
        });
        dom.templatesContainer.appendChild(card);
    });
}

// --- 提示詞編譯邏輯 ---
function compilePrompt() {
    const role = dom.agentRole.value.trim();
    const goals = dom.agentGoals.value.trim();
    const constraints = dom.agentConstraints.value.trim();
    const output = dom.agentOutput.value.trim();
    const skills = dom.agentSkills.value.trim();

    if (!role && !goals && !constraints && !output && !skills) {
        dom.promptOutputText.textContent = "# 請在中間編輯器填寫屬性以組合提示詞";
        return;
    }

    let p = "";
    if (role) {
        p += `# 角色定位 (Persona)\n${role}\n\n`;
    }
    if (goals) {
        p += `# 核心任務與目標 (Goals & Tasks)\n${goals}\n\n`;
    }
    if (constraints) {
        p += `# 限制條件與守則 (Constraints & Rules)\n${constraints}\n\n`;
    }
    if (output) {
        p += `# 輸出格式規範 (Output Format)\n${output}\n\n`;
    }
    if (skills) {
        p += `# 專業技能與可用工具 (Skills & Tools)\n${skills}\n`;
    }

    dom.promptOutputText.textContent = p.trim();
}

// --- 複製與下載功能 ---
function copyPromptToClipboard() {
    const text = dom.promptOutputText.textContent;
    if (!text || text.startsWith("# 請在中間編輯器")) {
        showToast("提示詞為空，無法複製", "fa-circle-exclamation");
        return;
    }
    
    navigator.clipboard.writeText(text).then(() => {
        showToast("提示詞已成功複製到剪貼簿！");
    }).catch(err => {
        console.error("無法複製文字", err);
        showToast("複製失敗，請手動複製", "fa-circle-exclamation");
    });
}

function downloadAntigravityConfig() {
    const agent = state.agents.find(a => a.id === state.activeId);
    if (!agent) return;

    const fullPrompt = dom.promptOutputText.textContent;
    
    // 包裝成 Antigravity subagent define_subagent 格式與標準設定
    const config = {
        name: agent.name || "custom_agent",
        description: agent.description || "",
        system_prompt: fullPrompt,
        tool_rules: {
            enable_write_tools: false,
            enable_mcp_tools: false,
            enable_subagent_tools: false
        },
        metadata: {
            emoji: agent.emoji || "🤖",
            generatedBy: "Agent Architect",
            createdAt: new Date().toISOString()
        }
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(config, null, 4));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    
    const fileName = `${config.name.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, "_")}_config.json`;
    downloadAnchor.setAttribute("download", fileName);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    
    showToast("成功匯出 Antigravity 代理人設定檔！");
}

// --- 備份匯出與匯入 ---
function exportAllAgentsFile() {
    const backupData = {
        version: "1.0",
        exportDate: new Date().toISOString(),
        agents: state.agents
    };
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupData, null, 4));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `agent_architect_backup_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    
    showToast("成功備份軍火庫！");
}

function importAgentsFile(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            if (data && Array.isArray(data.agents)) {
                if (confirm(`此操作將會把匯入的 ${data.agents.length} 個代理人合併至你現有的軍火庫中。確定繼續嗎？`)) {
                    // 合併資料並確保 ID 唯一
                    data.agents.forEach(importedAgent => {
                        // 避免重複 ID
                        const isExist = state.agents.some(a => a.id === importedAgent.id);
                        if (isExist) {
                            importedAgent.id = `agent-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
                        }
                        state.agents.unshift(importedAgent);
                    });
                    
                    saveAgentsToStorage();
                    renderAgentsList();
                    selectAgent(state.agents[0].id);
                    showToast(`成功匯入 ${data.agents.length} 個代理人！`);
                }
            } else {
                showToast("無效的備份檔案格式", "fa-circle-exclamation");
            }
        } catch (err) {
            console.error("解析 JSON 錯誤", err);
            showToast("檔案損毀或解析錯誤", "fa-circle-exclamation");
        }
        // 清除 input 以便下次能選同一個檔案
        dom.fileImport.value = "";
    };
    reader.readAsText(file);
}

// --- 快速增強器套用 ---
function applyXmlEnhancement() {
    // 包裹每個區段為 XML 標籤
    const roleVal = dom.agentRole.value.trim();
    const goalsVal = dom.agentGoals.value.trim();
    const constraintsVal = dom.agentConstraints.value.trim();
    const outputVal = dom.agentOutput.value.trim();

    if (roleVal && !roleVal.includes("<persona>")) {
        dom.agentRole.value = `<persona>\n${roleVal}\n</persona>`;
    }
    if (goalsVal && !goalsVal.includes("<goals>")) {
        dom.agentGoals.value = `<goals>\n${goalsVal}\n</goals>`;
    }
    if (constraintsVal && !constraintsVal.includes("<rules>")) {
        dom.agentConstraints.value = `<rules>\n${constraintsVal}\n</rules>`;
    }
    if (outputVal && !outputVal.includes("<output_format>")) {
        dom.agentOutput.value = `<output_format>\n${outputVal}\n</output_format>`;
    }

    updateActiveAgentData();
    compilePrompt();
    showToast("已成功加上 XML 結構標籤！");
}

function applyCotEnhancement() {
    const goalsVal = dom.agentGoals.value.trim();
    const cotText = "- 在給出最終結論前，請先在 <thinking> 標籤中進行推理、剖析使用者的問題以及釐清脈絡。";
    
    if (goalsVal.includes("thinking") || goalsVal.includes("思維鏈")) {
        showToast("已存在思維鏈相關規則", "fa-circle-exclamation");
        return;
    }

    dom.agentGoals.value = goalsVal ? `${goalsVal}\n${cotText}` : cotText;
    updateActiveAgentData();
    compilePrompt();
    showToast("已成功注入思維鏈引導！");
}

function applyInteractiveEnhancement() {
    const constraintsVal = dom.agentConstraints.value.trim();
    const interactiveText = "- 如果使用者的輸入過於模糊、缺乏上下文或目標不明確，你必須先提出 1~2 個具體問題進行引導澄清，而不是盲目猜測。";

    if (constraintsVal.includes("模糊") || constraintsVal.includes("澄清")) {
        showToast("已存在互動引導相關守則", "fa-circle-exclamation");
        return;
    }

    dom.agentConstraints.value = constraintsVal ? `${constraintsVal}\n${interactiveText}` : interactiveText;
    updateActiveAgentData();
    compilePrompt();
    showToast("已成功注入互動引導守則！");
}

// --- Google Gemini API 串接邏輯 ---
async function testGeminiAPI() {
    const key = dom.geminiApiKey.value.trim();
    const model = dom.geminiModel.value;

    if (!key) {
        dom.apiTestResult.className = "api-test-result error";
        dom.apiTestResult.textContent = "請先輸入 API Key！";
        dom.apiTestResult.style.display = "block";
        return;
    }

    dom.apiTestResult.className = "api-test-result";
    dom.apiTestResult.textContent = "正在測試連線...";
    dom.apiTestResult.style.display = "block";

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: "Hello, respond with ONLY the word 'SUCCESS' in uppercase." }] }]
            })
        });

        const data = await response.json();
        if (response.ok && data.candidates && data.candidates[0].content.parts[0].text.trim().includes("SUCCESS")) {
            dom.apiTestResult.className = "api-test-result success";
            dom.apiTestResult.textContent = "連線成功！API 金鑰有效。";
        } else {
            const errorMsg = data.error ? data.error.message : "未知的回應格式";
            dom.apiTestResult.className = "api-test-result error";
            dom.apiTestResult.textContent = `連線失敗：${errorMsg}`;
        }
    } catch (err) {
        console.error(err);
        dom.apiTestResult.className = "api-test-result error";
        dom.apiTestResult.textContent = `網路連線異常：${err.message}`;
    }
}

async function runAiOptimization() {
    if (!state.apiKey) {
        showToast("請先設定 Gemini API 金鑰！", "fa-circle-exclamation");
        showModal(dom.modalApi);
        return;
    }

    const userInput = dom.aiImproveInput.value.trim();
    if (!userInput) {
        showToast("請輸入你的優化需求", "fa-circle-exclamation");
        return;
    }

    const activeAgent = state.agents.find(a => a.id === state.activeId);
    if (!activeAgent) return;

    dom.btnAiImprove.disabled = true;
    dom.aiLoading.style.display = "flex";

    // 構建 meta-prompt
    const metaPrompt = `
你是一位頂尖的 AI 提示詞架構師（Meta-Prompt Expert）。
當前的使用者正在設計一個名為「${activeAgent.name}」的 AI 代理人，其各項設定如下的 JSON 格式：
\`\`\`json
${JSON.stringify({
    name: activeAgent.name,
    emoji: activeAgent.emoji,
    description: activeAgent.description,
    role: activeAgent.role,
    goals: activeAgent.goals,
    constraints: activeAgent.constraints,
    output: activeAgent.output,
    skills: activeAgent.skills
}, null, 2)}
\`\`\`

使用者的優化指令與意見如下：
「${userInput}」

任務：
1. 根據使用者的優化指令，重新編寫或改寫該代理人的屬性（包含名稱、Emoji、簡述、角色定位、核心任務、限制條件、輸出格式與專業技能）。
2. 保留原有的核心框架，但根據指令進行強化、擴充或修飾。
3. **必須**確保回覆所有欄位都是精緻、嚴謹且通順的**繁體中文（台灣地區語彙）**。
4. 回覆的格式**必須**是純 JSON 物件，不可以包含 Markdown 包裹（除了 \`\`\`json 的標記之外），以便我直接解析。

回覆 JSON 的欄位名稱必須是：
{
  "name": "代理人名稱",
  "emoji": "一個單獨的 emoji 圖標",
  "description": "簡短的一兩句話功能簡述",
  "role": "重寫後的角色定位，內容需詳實專業",
  "goals": "重寫後的核心任務與目標",
  "constraints": "重寫後的限制條件與守則",
  "output": "重寫後的輸出格式規範",
  "skills": "重寫後的專業技能與可用工具"
}
`;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${state.apiModel}:generateContent?key=${state.apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: metaPrompt }] }],
                generationConfig: {
                    responseMimeType: "application/json"
                }
            })
        });

        if (!response.ok) {
            const errData = await response.json();
            throw new Error(errData.error ? errData.error.message : "Gemini API 請求失敗");
        }

        const data = await response.json();
        let textResult = data.candidates[0].content.parts[0].text.trim();
        
        // 解析 JSON
        // 預防 AI 回覆包含 \`\`\`json 標記
        if (textResult.startsWith("```json")) {
            textResult = textResult.replace(/^```json/, "").replace(/```$/, "").trim();
        } else if (textResult.startsWith("```")) {
            textResult = textResult.replace(/^```/, "").replace(/```$/, "").trim();
        }

        const optimizedData = JSON.parse(textResult);

        // 套用優化後的結果
        activeAgent.name = optimizedData.name || activeAgent.name;
        activeAgent.emoji = optimizedData.emoji || activeAgent.emoji;
        activeAgent.description = optimizedData.description || activeAgent.description;
        activeAgent.role = optimizedData.role || activeAgent.role;
        activeAgent.goals = optimizedData.goals || activeAgent.goals;
        activeAgent.constraints = optimizedData.constraints || activeAgent.constraints;
        activeAgent.output = optimizedData.output || activeAgent.output;
        activeAgent.skills = optimizedData.skills || activeAgent.skills;

        saveAgentsToStorage();
        selectAgent(state.activeId);
        renderAgentsList();
        
        dom.aiImproveInput.value = "";
        showToast("AI 已經為你優化了代理人屬性！", "fa-wand-magic-sparkles");
    } catch (err) {
        console.error(err);
        showToast(`AI 優化失敗: ${err.message}`, "fa-circle-exclamation");
    } finally {
        dom.btnAiImprove.disabled = false;
        dom.aiLoading.style.display = "none";
    }
}
