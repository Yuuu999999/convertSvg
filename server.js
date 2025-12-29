const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const puppeteer = require('puppeteer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(express.static('public'));

// 确保输出目录存在
const outputDir = path.join(__dirname, 'output');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// SVG转换为图片的核心函数
async function convertSvgToImage(svgContent, format = 'png', width = 800, height = 600, quality = 90) {
    let browser;
    try {
        // 启动浏览器
        browser = await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });

        const page = await browser.newPage();

        // 设置视窗大小
        await page.setViewport({ width, height });

        // 创建完整的HTML页面
        const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { margin: 0; padding: 0; }
            svg { display: block; }
          </style>
        </head>
        <body>
          ${svgContent}
        </body>
      </html>
    `;

        // 设置页面内容
        await page.setContent(html, { waitUntil: 'networkidle0' });

        // 获取SVG元素的尺寸
        const svgDimensions = await page.evaluate(() => {
            const svg = document.querySelector('svg');
            if (svg) {
                const rect = svg.getBoundingClientRect();
                return {
                    width: rect.width,
                    height: rect.height
                };
            }
            return { width: 800, height: 600 };
        });

        // 截图
        const screenshot = await page.screenshot({
            type: format === 'jpg' ? 'jpeg' : 'png',
            quality: format === 'jpg' ? quality : undefined,
            fullPage: false,
            clip: {
                x: 0,
                y: 0,
                width: svgDimensions.width,
                height: svgDimensions.height
            }
        });

        return screenshot;

    } catch (error) {
        throw new Error(`转换失败: ${error.message}`);
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}

// PDF转换函数
async function convertSvgToPdf(svgContent, width = 800, height = 600) {
    let browser;
    try {
        browser = await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });

        const page = await browser.newPage();

        const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { margin: 0; padding: 0; }
            svg { display: block; }
          </style>
        </head>
        <body>
          ${svgContent}
        </body>
      </html>
    `;

        await page.setContent(html, { waitUntil: 'networkidle0' });

        const pdf = await page.pdf({
            format: 'A4',
            printBackground: true,
            margin: {
                top: '20px',
                right: '20px',
                bottom: '20px',
                left: '20px'
            }
        });

        return pdf;

    } catch (error) {
        throw new Error(`PDF转换失败: ${error.message}`);
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}

// API路由
app.post('/api/convert', async (req, res) => {
    try {
        const { svgContent, format = 'png', width = 800, height = 600, quality = 90 } = req.body;

        if (!svgContent) {
            return res.status(400).json({ error: 'SVG内容不能为空' });
        }

        let result;
        let contentType;
        let fileExtension;

        if (format === 'pdf') {
            result = await convertSvgToPdf(svgContent, width, height);
            contentType = 'application/pdf';
            fileExtension = 'pdf';
        } else if (format === 'svg') {
            // 直接返回SVG内容
            result = Buffer.from(svgContent, 'utf8');
            contentType = 'image/svg+xml';
            fileExtension = 'svg';
        } else {
            result = await convertSvgToImage(svgContent, format, width, height, quality);
            contentType = format === 'jpg' ? 'image/jpeg' : 'image/png';
            fileExtension = format;
        }

        // 生成文件名
        const fileName = `converted_${Date.now()}.${fileExtension}`;
        const filePath = path.join(outputDir, fileName);

        // 保存文件
        fs.writeFileSync(filePath, result);

        // 设置响应头
        res.setHeader('Content-Type', contentType);
        res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);

        // 发送文件
        res.sendFile(filePath, (err) => {
            if (err) {
                console.error('发送文件时出错:', err);
            }
            // 清理临时文件
            setTimeout(() => {
                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                }
            }, 5000);
        });

    } catch (error) {
        console.error('转换错误:', error);
        res.status(500).json({ error: error.message });
    }
});

// 健康检查
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'SVG转换服务运行正常' });
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`🚀 SVG转换服务已启动，访问地址: http://localhost:${PORT}`);
});
