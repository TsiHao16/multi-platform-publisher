const express = require('express');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();
const prisma = new PrismaClient();

// 保存草稿
router.post('/', async (req, res) => {
    const { markdown } = req.body;
    const content = await prisma.content.create({
        data: { rawMarkdown: markdown }
    });
    res.json({ success: true, contentId: content.id });
});

// 获取内容
router.get('/:id', async (req, res) => {
    const content = await prisma.content.findUnique({
        where: { id: req.params.id },
        include: { publishLogs: true }
    });
    res.json(content);
});

module.exports = router;