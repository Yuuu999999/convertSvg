// 全局变量
let selectedFormat = 'png';

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function () {
    initializeFormatSelector();
    initializeQualitySlider();
});

// 初始化格式选择器
function initializeFormatSelector() {
    const formatBtns = document.querySelectorAll('.format-btn');

    formatBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // 移除其他按钮的active类
            formatBtns.forEach(b => b.classList.remove('active'));
            // 添加当前按钮的active类
            this.classList.add('active');

            selectedFormat = this.dataset.format;

            // 根据格式显示/隐藏质量设置
            const qualityGroup = document.getElementById('qualityGroup');
            const qualityInput = document.getElementById('qualityInput');
            const qualityValue = document.getElementById('qualityValue');

            if (selectedFormat === 'jpg') {
                qualityInput.style.display = 'block';
                qualityValue.style.display = 'inline';
            } else {
                qualityInput.style.display = 'none';
                qualityValue.style.display = 'none';
            }
        });
    });
}

// 初始化质量滑块
function initializeQualitySlider() {
    const qualityInput = document.getElementById('qualityInput');
    const qualityValue = document.getElementById('qualityValue');

    qualityInput.addEventListener('input', function () {
        qualityValue.textContent = this.value + '%';
    });
}

// 加载示例SVG
function loadExample() {
    const exampleSvg = `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="blueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#E3F2FD;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#BBDEFB;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="greenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#E8F5E8;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#C8E6C9;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#FFF3E0;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#FFCC80;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#F3E5F5;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#CE93D8;stop-opacity:1" />
    </linearGradient>
  </defs>

  <!-- 背景 -->
  <rect width="800" height="600" fill="#FAFAFA"/>
  
  <!-- 标题 -->
  <text x="400" y="30" text-anchor="middle" font-size="18" font-weight="bold" fill="#1565C0">基于知识增强和协作推理的司法事件抽取架构</text>
  
  <!-- 应用层 -->
  <rect x="50" y="50" width="700" height="60" rx="8" fill="url(#purpleGrad)" stroke="#7B1FA2" stroke-width="2"/>
  <text x="400" y="75" text-anchor="middle" font-size="14" font-weight="bold" fill="#4A148C">应用层 (Application Layer)</text>
  <text x="400" y="95" text-anchor="middle" font-size="11" fill="#6A1B9A">司法案例检索 | 判决预测 | 法律知识图谱构建 | 辅助审判</text>

  <!-- 协作推理层 -->
  <rect x="50" y="130" width="700" height="140" rx="8" fill="url(#blueGrad)" stroke="#1976D2" stroke-width="2"/>
  <text x="400" y="150" text-anchor="middle" font-size="14" font-weight="bold" fill="#0D47A1">协作推理层 (Multi-Agent Collaboration Layer)</text>
  
  <!-- 四个代理 -->
  <rect x="70" y="160" width="150" height="80" rx="5" fill="white" stroke="#1976D2" stroke-width="1"/>
  <text x="145" y="180" text-anchor="middle" font-size="12" font-weight="bold" fill="#1565C0">规划代理</text>
  <text x="145" y="195" text-anchor="middle" font-size="10" fill="#1976D2">Planning Agent</text>
  <text x="145" y="210" text-anchor="middle" font-size="9" fill="#424242">任务分解</text>
  <text x="145" y="225" text-anchor="middle" font-size="9" fill="#424242">策略制定</text>
  
  <rect x="240" y="160" width="150" height="80" rx="5" fill="white" stroke="#1976D2" stroke-width="1"/>
  <text x="315" y="180" text-anchor="middle" font-size="12" font-weight="bold" fill="#1565C0">检索代理</text>
  <text x="315" y="195" text-anchor="middle" font-size="10" fill="#1976D2">Retrieval Agent</text>
  <text x="315" y="210" text-anchor="middle" font-size="9" fill="#424242">知识检索</text>
  <text x="315" y="225" text-anchor="middle" font-size="9" fill="#424242">证据收集</text>
  
  <rect x="410" y="160" width="150" height="80" rx="5" fill="white" stroke="#1976D2" stroke-width="1"/>
  <text x="485" y="180" text-anchor="middle" font-size="12" font-weight="bold" fill="#1565C0">抽取代理</text>
  <text x="485" y="195" text-anchor="middle" font-size="10" fill="#1976D2">Extraction Agent</text>
  <text x="485" y="210" text-anchor="middle" font-size="9" fill="#424242">事件识别</text>
  <text x="485" y="225" text-anchor="middle" font-size="9" fill="#424242">要素提取</text>
  
  <rect x="580" y="160" width="150" height="80" rx="5" fill="white" stroke="#1976D2" stroke-width="1"/>
  <text x="655" y="180" text-anchor="middle" font-size="12" font-weight="bold" fill="#1565C0">审查代理</text>
  <text x="655" y="195" text-anchor="middle" font-size="10" fill="#1976D2">Review Agent</text>
  <text x="655" y="210" text-anchor="middle" font-size="9" fill="#424242">逻辑检验</text>
  <text x="655" y="225" text-anchor="middle" font-size="9" fill="#424242">一致性审查</text>

  <!-- 代理间协作箭头 -->
  <path d="M 220 200 L 240 200" stroke="#1976D2" stroke-width="2" marker-end="url(#arrowhead)"/>
  <path d="M 390 200 L 410 200" stroke="#1976D2" stroke-width="2" marker-end="url(#arrowhead)"/>
  <path d="M 560 200 L 580 200" stroke="#1976D2" stroke-width="2" marker-end="url(#arrowhead)"/>

  <!-- 知识增强层 -->
  <rect x="50" y="290" width="700" height="120" rx="8" fill="url(#greenGrad)" stroke="#388E3C" stroke-width="2"/>
  <text x="400" y="310" text-anchor="middle" font-size="14" font-weight="bold" fill="#1B5E20">知识增强层 (Knowledge Enhancement Layer)</text>
  
  <!-- RAG组件 -->
  <rect x="70" y="320" width="200" height="70" rx="5" fill="white" stroke="#388E3C" stroke-width="1"/>
  <text x="170" y="340" text-anchor="middle" font-size="12" font-weight="bold" fill="#2E7D32">RAG检索增强</text>
  <text x="170" y="355" text-anchor="middle" font-size="10" fill="#388E3C">向量检索</text>
  <text x="170" y="370" text-anchor="middle" font-size="10" fill="#388E3C">相似度匹配</text>
  <text x="170" y="385" text-anchor="middle" font-size="10" fill="#388E3C">上下文融合</text>
  
  <!-- Graph RAG -->
  <rect x="300" y="320" width="200" height="70" rx="5" fill="white" stroke="#388E3C" stroke-width="1"/>
  <text x="400" y="340" text-anchor="middle" font-size="12" font-weight="bold" fill="#2E7D32">Graph RAG</text>
  <text x="400" y="355" text-anchor="middle" font-size="10" fill="#388E3C">图谱导航</text>
  <text x="400" y="370" text-anchor="middle" font-size="10" fill="#388E3C">关系推理</text>
  <text x="400" y="385" text-anchor="middle" font-size="10" fill="#388E3C">多跳查询</text>
  
  <!-- 知识融合 -->
  <rect x="530" y="320" width="200" height="70" rx="5" fill="white" stroke="#388E3C" stroke-width="1"/>
  <text x="630" y="340" text-anchor="middle" font-size="12" font-weight="bold" fill="#2E7D32">知识融合</text>
  <text x="630" y="355" text-anchor="middle" font-size="10" fill="#388E3C">知识对齐</text>
  <text x="630" y="370" text-anchor="middle" font-size="10" fill="#388E3C">冲突消解</text>
  <text x="630" y="385" text-anchor="middle" font-size="10" fill="#388E3C">可信度评估</text>

  <!-- 基础设施层 -->
  <rect x="50" y="430" width="700" height="140" rx="8" fill="url(#orangeGrad)" stroke="#F57C00" stroke-width="2"/>
  <text x="400" y="450" text-anchor="middle" font-size="14" font-weight="bold" fill="#E65100">基础设施层 (Infrastructure Layer)</text>
  
  <!-- 知识库 -->
  <rect x="70" y="460" width="160" height="90" rx="5" fill="white" stroke="#F57C00" stroke-width="1"/>
  <text x="150" y="480" text-anchor="middle" font-size="12" font-weight="bold" fill="#F57C00">司法知识库</text>
  <text x="150" y="500" text-anchor="middle" font-size="10" fill="#FF8F00">法律法规</text>
  <text x="150" y="515" text-anchor="middle" font-size="10" fill="#FF8F00">司法判例</text>
  <text x="150" y="530" text-anchor="middle" font-size="10" fill="#FF8F00">刑法知识图谱</text>
  <text x="150" y="545" text-anchor="middle" font-size="10" fill="#FF8F00">案件要素库</text>
  
  <!-- 大语言模型 -->
  <rect x="250" y="460" width="160" height="90" rx="5" fill="white" stroke="#F57C00" stroke-width="1"/>
  <text x="330" y="480" text-anchor="middle" font-size="12" font-weight="bold" fill="#F57C00">大语言模型</text>
  <text x="330" y="500" text-anchor="middle" font-size="10" fill="#FF8F00">基座模型</text>
  <text x="330" y="515" text-anchor="middle" font-size="10" fill="#FF8F00">司法微调</text>
  <text x="330" y="530" text-anchor="middle" font-size="10" fill="#FF8F00">指令优化</text>
  <text x="330" y="545" text-anchor="middle" font-size="10" fill="#FF8F00">推理增强</text>
  
  <!-- 向量数据库 -->
  <rect x="430" y="460" width="160" height="90" rx="5" fill="white" stroke="#F57C00" stroke-width="1"/>
  <text x="510" y="480" text-anchor="middle" font-size="12" font-weight="bold" fill="#F57C00">向量数据库</text>
  <text x="510" y="500" text-anchor="middle" font-size="10" fill="#FF8F00">文档向量化</text>
  <text x="510" y="515" text-anchor="middle" font-size="10" fill="#FF8F00">语义索引</text>
  <text x="510" y="530" text-anchor="middle" font-size="10" fill="#FF8F00">高效检索</text>
  <text x="510" y="545" text-anchor="middle" font-size="10" fill="#FF8F00">相似度计算</text>
  
  <!-- 计算平台 -->
  <rect x="610" y="460" width="120" height="90" rx="5" fill="white" stroke="#F57C00" stroke-width="1"/>
  <text x="670" y="480" text-anchor="middle" font-size="12" font-weight="bold" fill="#F57C00">计算平台</text>
  <text x="670" y="500" text-anchor="middle" font-size="10" fill="#FF8F00">GPU集群</text>
  <text x="670" y="515" text-anchor="middle" font-size="10" fill="#FF8F00">分布式推理</text>
  <text x="670" y="530" text-anchor="middle" font-size="10" fill="#FF8F00">负载均衡</text>
  <text x="670" y="545" text-anchor="middle" font-size="10" fill="#FF8F00">弹性扩缩</text>

  <!-- 层间连接箭头 -->
  <path d="M 400 290 L 400 270" stroke="#666" stroke-width="2" marker-end="url(#arrowhead)"/>
  <path d="M 400 430 L 400 410" stroke="#666" stroke-width="2" marker-end="url(#arrowhead)"/>
  <path d="M 400 130 L 400 110" stroke="#666" stroke-width="2" marker-end="url(#arrowhead)"/>

  <!-- 箭头标记定义 -->
  <defs>
    <marker id="arrowhead" markerWidth="10" markerHeight="7" 
     refX="9" refY="3.5" orient="auto">
      <polygon points="0 0, 10 3.5, 0 7" fill="#666" />
    </marker>
  </defs>
</svg>`;

    document.getElementById('svgInput').value = exampleSvg;
    updatePreview();
    showStatus('示例SVG已加载！', 'success');
}

// 更新预览
function updatePreview() {
    const svgContent = document.getElementById('svgInput').value.trim();
    const previewContainer = document.getElementById('previewContainer');

    if (svgContent) {
        try {
            // 验证SVG格式
            const parser = new DOMParser();
            const doc = parser.parseFromString(svgContent, 'image/svg+xml');
            const parserError = doc.querySelector('parsererror');

            if (parserError) {
                throw new Error('SVG格式错误');
            }

            // 显示预览
            previewContainer.innerHTML = svgContent;
        } catch (error) {
            previewContainer.innerHTML = `
                <div class="preview-placeholder">
                    <i class="fas fa-exclamation-triangle" style="color: #dc3545;"></i>
                    <p>SVG格式错误，请检查代码</p>
                </div>
            `;
        }
    } else {
        previewContainer.innerHTML = `
            <div class="preview-placeholder">
                <i class="fas fa-image"></i>
                <p>在左侧输入SVG代码以查看预览</p>
            </div>
        `;
    }
}

// 转换SVG
async function convertSvg() {
    const svgContent = document.getElementById('svgInput').value.trim();

    if (!svgContent) {
        showStatus('请先输入SVG代码', 'error');
        return;
    }

    const convertBtn = document.querySelector('.convert-btn');
    const originalText = convertBtn.innerHTML;

    try {
        // 显示加载状态
        convertBtn.disabled = true;
        convertBtn.innerHTML = '<div class="loading"></div> 转换中...';

        // 获取参数
        const width = parseInt(document.getElementById('widthInput').value) || 800;
        const height = parseInt(document.getElementById('heightInput').value) || 600;
        const quality = parseInt(document.getElementById('qualityInput').value) || 90;

        // 准备请求数据
        const requestData = {
            svgContent: svgContent,
            format: selectedFormat,
            width: width,
            height: height,
            quality: quality
        };

        // 发送转换请求
        const response = await fetch('/api/convert', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestData)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || '转换失败');
        }

        // 下载文件
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `converted_${Date.now()}.${selectedFormat}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        showStatus(`🎉 ${selectedFormat.toUpperCase()}文件转换成功并已下载！`, 'success');

    } catch (error) {
        console.error('转换错误:', error);
        showStatus(`转换失败: ${error.message}`, 'error');
    } finally {
        // 恢复按钮状态
        convertBtn.disabled = false;
        convertBtn.innerHTML = originalText;
    }
}

// 显示状态消息
function showStatus(message, type) {
    const statusElement = document.getElementById('statusMessage');
    statusElement.textContent = message;
    statusElement.className = `status-message ${type}`;
    statusElement.style.display = 'block';

    // 3秒后自动隐藏
    setTimeout(() => {
        statusElement.style.display = 'none';
    }, 3000);
}

// 键盘快捷键
document.addEventListener('keydown', function (e) {
    // Ctrl+Enter 快速转换
    if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault();
        convertSvg();
    }

    // Ctrl+L 加载示例
    if (e.ctrlKey && e.key === 'l') {
        e.preventDefault();
        loadExample();
    }
});
