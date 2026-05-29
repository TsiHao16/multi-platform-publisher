const BaseAdapter = require('./BaseAdapter');

class BilibiliAdapter extends BaseAdapter {
    constructor() {
        super('B站');
    }

    formatTitle(rawTitle) {
        // B站标题建议包含关键词，无硬性长度限制但最好≤50字
        return rawTitle;
    }

    formatBody(htmlContent) {
        // B站适配：
        // 1. 提取纯文本（B站专栏主要用Markdown）
        // 2. 添加结尾关注提示
        let text = this.htmlToMarkdown(htmlContent);
        let adapted = text + '\n\n---\n**如果喜欢请点赞关注~**';
        return adapted;
    }

    async publish(adaptedData, config, isSimulate) {
        if (isSimulate) {
            return {
                success: true,
                simulated: true,
                platform: this.platformName,
                adaptedContent: adaptedData
            };
        }
        throw new Error('B站真实发布需OAuth');
    }
}

module.exports = BilibiliAdapter;