const express = require('express');
const { PrismaClient } = require('@prisma/client');
const FormatService = require('../services/formatService');
const { getAdapter } = require('../adapters');

const router = express.Router();
const prisma = new PrismaClient();

// 预览适配结果（不存储）
router.post('/preview', async (req, res) => {
    const { title, contentHtml, platforms } = req.body;
    try {
        const adapted = await FormatService.convertForPlatforms(title, contentHtml, platforms);
        res.json({ success: true, data: adapted });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// 一键发布（支持模拟）
router.post('/publish', async (req, res) => {
    const { title, contentHtml, platforms, simulate = true, contentId = null } = req.body;

    let finalContentId = contentId;
    if (!finalContentId) {
        // 保存原始内容
        const content = await prisma.content.create({
            data: { rawMarkdown: contentHtml }
        });
        finalContentId = content.id;
    }

    const results = [];
    for (const platformId of platforms) {
        const adapter = getAdapter(platformId);
        const adaptedTitle = adapter.formatTitle(title);
        const adaptedBody = adapter.formatBody(contentHtml);
        const adaptedData = { title: adaptedTitle, body: adaptedBody };

        // 模拟发布或真实发布
        let publishResult;
        try {
            publishResult = await adapter.publish(adaptedData, {}, simulate);
        } catch (err) {
            publishResult = { success: false, error: err.message };
        }

        // 记录日志
        const log = await prisma.publishLog.create({
            data: {
                contentId: finalContentId,
                platform: platformId,
                adaptedHtml: adaptedBody,
                status: publishResult.success ? 'success' : 'failed',
                isSimulate: simulate,
                errorMsg: publishResult.error || null,
                platformPostId: publishResult.postId || null
            }
        });

        results.push({
            platform: platformId,
            success: publishResult.success,
            logId: log.id,
            simulated: simulate,
            adaptedContent: adaptedData,
            message: publishResult.message || (publishResult.success ? '发布成功' : '发布失败')
        });
    }

    res.json({ success: true, results });
});

module.exports = router;