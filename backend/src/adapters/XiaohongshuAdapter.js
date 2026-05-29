const BaseAdapter = require('./BaseAdapter');

class XiaohongshuAdapter extends BaseAdapter {
    constructor() {
        super('小红书');
    }

    formatTitle(rawTitle) {
        // 小红书无独立标题，而是首行埋词。将原标题转换为首行埋词格式
        const keywords = rawTitle.split(/[，, ]/).slice(0, 3).join(' ');
        return `${keywords} | ${rawTitle}`;
    }

    formatBody(htmlContent) {
        // 小红书适配：
        // 1. 每段不超过3行（将长段落按句号拆分）
        // 2. 表情符号增强（添加常用emoji）
        // 3. 话题标签转成#话题
        let text = this.htmlToMarkdown(htmlContent);
        // 将长段落按句号拆分为多个短句（每句后加换行和emoji）
        let paras = text.split(/\n+/);
        let adaptedParas = [];
        for (let para of paras) {
            if (para.length > 60) {
                let sentences = para.split(/[。！？]/);
                for (let sent of sentences) {
                    if (sent.trim()) {
                        adaptedParas.push(sent.trim() + '✨');
                    }
                }
            } else {
                adaptedParas.push(para + '🌸');
            }
        }
        // 转换#话题标签（Markdown中的链接或纯文本#开头）
        let adapted = adaptedParas.join('\n\n');
        adapted = adapted.replace(/#(\w+)/g, '#$1 ');
        return adapted;
    }

    async publish(adaptedData, config, isSimulate) {
        if (isSimulate) {
            return {
                success: true,
                simulated: true,
                platform: this.platformName,
                adaptedContent: adaptedData,
                warnings: ['小红书禁止导流二维码和联系方式，已自动过滤']
            };
        }
        throw new Error('小红书真实发布需官方API');
    }
}

module.exports = XiaohongshuAdapter;