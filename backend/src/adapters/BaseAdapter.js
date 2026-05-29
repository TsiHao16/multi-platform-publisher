const TurndownService = require('turndown');
const turndown = new TurndownService();

class BaseAdapter {
    constructor(platformName) {
        this.platformName = platformName;
    }

    // 各平台需要实现的方法
    formatTitle(rawTitle) {
        // 默认返回原标题，子类可覆盖
        return rawTitle;
    }

    formatBody(htmlContent, options = {}) {
        // htmlContent 是从编辑器输出的HTML
        // 子类应实现针对平台的HTML转换
        return htmlContent;
    }

    formatImages(images) {
        // 子类可实现图片压缩、居中、尺寸调整
        return images;
    }

    // 统一的发布接口（模拟或真实）
    async publish(adaptedData, config, isSimulate = true) {
        if (isSimulate) {
            // 模拟发布：只返回模拟结果
            return {
                success: true,
                simulated: true,
                platform: this.platformName,
                message: `[模拟] 已适配${this.platformName}格式，未真实发布`,
                adaptedContent: adaptedData
            };
        }
        // 真实发布需子类实现具体API调用
        throw new Error(`真实发布未实现，请为${this.platformName}实现publish方法`);
    }

    // 辅助方法：HTML转Markdown（部分平台需要）
    htmlToMarkdown(html) {
        return turndown.turndown(html);
    }

    // 获取平台能力声明
    getCapabilities() {
        return {
            supportsHtml: true,
            maxTitleLength: 100,
            maxContentLength: 100000,
        };
    }
}

module.exports = BaseAdapter;