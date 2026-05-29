const BaseAdapter = require('./BaseAdapter');

class WechatAdapter extends BaseAdapter {
    constructor() {
        super('微信公众号');
    }

    formatTitle(rawTitle) {
        // 公众号标题限22字符，超出则截断并加省略号
        let title = rawTitle.replace(/\n/g, '');
        if (title.length > 22) {
            title = title.slice(0, 19) + '...';
        }
        return title;
    }

    formatBody(htmlContent) {
        // 公众号适配规则：
        // 1. 段落间增加空行（<p>后加<br>）
        // 2. 图片自动居中并设置宽度100%
        // 3. 一级标题加粗并字号增大
        let adapted = htmlContent
            .replace(/<p>/g, '<p style="margin-bottom: 1em;">')
            .replace(/<img /g, '<img style="max-width:100%;display:block;margin:0 auto;" ')
            .replace(/<h1>/g, '<h1 style="font-size:1.5em;font-weight:bold;">')
            .replace(/<h2>/g, '<h2 style="font-size:1.3em;font-weight:bold;">');

        // 移除可能存在的小程序链接（公众号不允许外链）
        adapted = adapted.replace(/<a[^>]*>(.*?)<\/a>/g, '$1');
        return adapted;
    }

    async publish(adaptedData, config, isSimulate) {
        if (isSimulate) {
            return {
                success: true,
                simulated: true,
                platform: this.platformName,
                adaptedContent: adaptedData,
                warnings: ['公众号真实发布需要微信开放平台资质，当前为模拟']
            };
        }
        // 真实发布需要调用微信公众平台API，需配置appid和secret
        // 这里省略真实实现
        throw new Error('公众号真实发布需配置微信开放平台凭证');
    }
}

module.exports = WechatAdapter;