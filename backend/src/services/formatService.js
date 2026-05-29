const { getAdapter } = require('../adapters');

class FormatService {
    static async convertForPlatforms(rawTitle, rawHtml, platforms) {
        const results = [];
        for (const platformId of platforms) {
            const adapter = getAdapter(platformId);
            const adaptedTitle = adapter.formatTitle(rawTitle);
            const adaptedBody = adapter.formatBody(rawHtml);
            results.push({
                platform: platformId,
                title: adaptedTitle,
                body: adaptedBody,
                capabilities: adapter.getCapabilities()
            });
        }
        return results;
    }
}

module.exports = FormatService;