import { nanoid } from 'nanoid';
import Url from '../models/Url.js';

// Validate URL format
const isValidUrl = (string) => {
  try {
    const url = new URL(string);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

// POST /api/shorten
export const shortenUrl = async (req, res, next) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({ success: false, message: 'URL is required.' });
    }

    if (!isValidUrl(originalUrl)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid URL. Please include http:// or https://',
      });
    }

    // Check if this URL has already been shortened
    const existing = await Url.findOne({ originalUrl });
    if (existing) {
      return res.status(200).json({
        success: true,
        data: {
          originalUrl: existing.originalUrl,
          shortCode: existing.shortCode,
          shortUrl: `${process.env.BASE_URL}/${existing.shortCode}`,
          clicks: existing.clicks,
          createdAt: existing.createdAt,
        },
      });
    }

    // Generate a unique 6-character short code
    let shortCode;
    let isUnique = false;
    while (!isUnique) {
      shortCode = nanoid(6);
      const exists = await Url.findOne({ shortCode });
      if (!exists) isUnique = true;
    }

    const newUrl = await Url.create({
      originalUrl,
      shortCode,
      clicks: 0,
      createdAt: new Date(),
    });

    return res.status(201).json({
      success: true,
      data: {
        originalUrl: newUrl.originalUrl,
        shortCode: newUrl.shortCode,
        shortUrl: `${process.env.BASE_URL}/${newUrl.shortCode}`,
        clicks: newUrl.clicks,
        createdAt: newUrl.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /:shortCode  — redirect to original URL
export const redirectUrl = async (req, res, next) => {
  try {
    const { shortCode } = req.params;

    const url = await Url.findOneAndUpdate(
      { shortCode },
      { $inc: { clicks: 1 } },
      { new: true }
    );

    if (!url) {
      return res.status(404).json({ success: false, message: 'Short URL not found.' });
    }

    return res.redirect(301, url.originalUrl);
  } catch (error) {
    next(error);
  }
};

// GET /api/stats/:shortCode  — get stats for a short URL
export const getStats = async (req, res, next) => {
  try {
    const { shortCode } = req.params;
    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({ success: false, message: 'Short URL not found.' });
    }

    return res.status(200).json({
      success: true,
      data: {
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
        clicks: url.clicks,
        createdAt: url.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};
