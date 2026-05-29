const WechatAdapter = require('./WechatAdapter');
const ZhihuAdapter = require('./ZhihuAdapter');
const BilibiliAdapter = require('./BilibiliAdapter');
const XiaohongshuAdapter = require('./XiaohongshuAdapter');

const adapterMap = {
    wechat: WechatAdapter,
    zhihu: ZhihuAdapter,
    bilibili: BilibiliAdapter,
    xiaohongshu: XiaohongshuAdapter
};

function getAdapter(platformId) {
    const AdapterClass = adapterMap[platformId];
    if (!AdapterClass) throw new Error(`未知平台: ${platformId}`);
    return new AdapterClass();
}

module.exports = { getAdapter, adapterMap };