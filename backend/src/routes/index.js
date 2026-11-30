
const express = require('express');
const { asyncHandler: h } = require('../middlewares/errorHandler');
const { requireAuth, requireAdmin } = require('../middlewares/auth');

const auth = require('../controllers/authController');
const destinations = require('../controllers/destinationController');
const tips = require('../controllers/tipController');
const comments = require('../controllers/commentController');
const urgentAlerts = require('../controllers/urgentAlertController');
const videos = require('../controllers/videoController');

const efreiDocument = require('../controllers/efreiDocuments');
const router = express.Router();

router.post('/auth/register', h(auth.register));
router.post('/auth/verify-email', h(auth.verifyEmail));
router.post('/auth/forgot-password', h(auth.forgotPassword));
router.post('/auth/reset-password', h(auth.resetPassword));
router.post('/auth/login', h(auth.login));
router.post('/auth/logout', auth.logout);
router.get('/auth/me', h(auth.me));

router.get('/destinations', requireAuth, h(destinations.list));
router.get('/destinations/:slug', requireAuth, h(destinations.getBySlug));
router.post('/destinations', requireAdmin, h(destinations.create));
router.put('/destinations/:id', requireAdmin, h(destinations.update));
router.delete('/destinations/:id', requireAdmin, h(destinations.remove));

router.get('/tips', requireAuth, h(tips.list));
router.post('/tips', requireAdmin, h(tips.create));
router.put('/tips/:id', requireAdmin, h(tips.update));
router.delete('/tips/:id', requireAdmin, h(tips.remove));

router.get('/destinations/:destinationId/comments', requireAuth, h(comments.listForDestination));
router.post('/destinations/:destinationId/comments', requireAuth, h(comments.create));
router.put('/comments/:id', requireAuth, h(comments.update));
router.delete('/comments/:id', requireAuth, h(comments.remove));
router.post('/comments/:id/like', requireAuth, h(comments.like));
router.delete('/comments/:id/like', requireAuth, h(comments.unlike));

router.get(
  '/destinations/:destinationId/urgent-alerts',
  requireAuth,
  h(urgentAlerts.listForDestination)
);

router.get(
  '/urgent-alerts',
  requireAdmin,
  h(urgentAlerts.listForAdmin)
);

router.post(
  '/urgent-alerts',
  requireAdmin,
  h(urgentAlerts.create)
);

router.put(
  '/urgent-alerts/:id',
  requireAdmin,
  h(urgentAlerts.update)
);
router.get('/destinations/:destinationId/videos', requireAuth, h(videos.listForDestination));
router.get('/videos', requireAdmin, h(videos.listAll));
router.post('/videos', requireAdmin, h(videos.create));
router.delete('/videos/:id', requireAdmin, h(videos.remove));


router.get(
  '/efrei-document/status',
  requireAuth,
  efreiDocument.status
);

router.post(
  '/efrei-document/unlock',
  requireAuth,
  efreiDocument.unlock
);

router.get(
  '/efrei-document/preview',
  requireAuth,
  efreiDocument.preview
);

router.get(
  '/efrei-document/download',
  requireAuth,
  efreiDocument.download
);
module.exports = router;
