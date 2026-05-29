const BaseAdapter = require('./BaseAdapter');

class ZhihuAdapter extends BaseAdapter {
    constructor() {
        super('知乎');
    }

    formatTitle(rawTitle) {
        // 知乎不限长度，但建议简短有力，直接返回
        return rawTitle;
    }

    formatBody(htmlContent) {
        // 知乎适配规则：
        // 1. 段落间空一行（增加margin-bottom）
        // 2. 小标题加粗（h3/h4）
        // 3. 引用块用特殊样式
        let adapted = htmlContent
            .replace(/<p>/g, '<p style="margin-bottom:1.2em;">')
            .replace(/<h3>/g, '<h3 style="font-weight:bold;margin-top:1.5em;">')
            .replace(/<h4>/g, '<h4 style="font-weight:bold;">')
            .replace(/<blockquote>/g, '<blockquote style="border-left:4px solid #ccc;padding-left:1em;color:#666;">');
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
        // 真实发布需要知乎API
        throw new Error('知乎真实发布需实现OAuth2');
    }
}

module.exports = ZhihuAdapter;