import express from 'express';
import { shortenUrl, redirectUrl, getStats } from '../controllers/urlController.js';

const router = express.Router();

// POST /api/shorten
router.post('/shorten', shortenUrl);

// GET /api/stats/:shortCode
router.get('/stats/:shortCode', getStats);

// GET /:shortCode  (redirect — mounted at root in server.js)
router.get('/:shortCode', redirectUrl);

export default router;
