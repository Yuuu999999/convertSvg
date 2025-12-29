# SVG转图片工具

一个功能强大的SVG转图片工具，支持将SVG代码转换为PNG、JPG、PDF和SVG格式并导出。

## 功能特点

✨ **多格式支持**: PNG、JPG、PDF、SVG四种导出格式
🎨 **实时预览**: 输入SVG代码后即时显示预览效果
📏 **自定义尺寸**: 可设置输出图片的宽度和高度
🔧 **质量控制**: JPG格式支持质量调节
🚀 **现代化界面**: 美观易用的Web界面
⚡ **高性能转换**: 基于Puppeteer的高质量渲染

## 技术栈

- **后端**: Node.js + Express
- **转换引擎**: Puppeteer (无头浏览器)
- **图像处理**: Sharp
- **前端**: 原生HTML/CSS/JavaScript
- **样式**: Font Awesome图标库

## 安装和使用

### 1. 安装依赖

```bash
npm install
```

### 2. 启动服务

```bash
# 生产环境
npm start

# 开发环境 (自动重启)
npm run dev
```

### 3. 访问应用

打开浏览器访问: `http://localhost:3000`

## 使用说明

1. **输入SVG代码**: 在左侧文本框中粘贴您的SVG代码
2. **实时预览**: 右侧会自动显示SVG的预览效果
3. **选择格式**: 选择PNG、JPG、PDF或SVG导出格式
4. **设置参数**: 
   - 调整输出尺寸(宽度/高度)
   - JPG格式可调整质量(10-100%)
5. **转换下载**: 点击"转换并下载"按钮

## API接口

### POST /api/convert

转换SVG为图片/PDF

**请求参数:**
```json
{
  "svgContent": "SVG代码字符串",
  "format": "png|jpg|pdf|svg",
  "width": 800,
  "height": 600,
  "quality": 90
}
```

**响应:**
- 成功: 返回对应格式的文件流
- 失败: 返回错误信息JSON

### GET /api/health

健康检查接口

## 项目结构

```
convertSvg/
├── server.js          # 后端服务器
├── package.json       # 项目配置
├── README.md         # 项目说明
├── public/           # 前端静态文件
│   ├── index.html    # 主页面
│   └── app.js        # 前端逻辑
└── output/           # 临时文件目录(自动创建)
```

## 快捷键

- `Ctrl + Enter`: 快速转换
- `Ctrl + L`: 加载示例SVG

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 注意事项

1. SVG代码必须是有效的XML格式
2. 建议输出尺寸不超过5000x5000像素
3. 复杂的SVG可能需要较长转换时间
4. 临时文件会在5秒后自动清理

## 许可证

MIT License
