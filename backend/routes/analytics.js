const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');
const authMiddleware = require('../middleware/auth');

// Apply auth middleware
router.use(authMiddleware);

// GET /api/analytics - Get dashboard analytics
router.get('/', async (req, res) => {
  try {
    // Total leads
    const totalLeads = await Lead.countDocuments();

    // Converted leads (Won)
    const convertedLeads = await Lead.countDocuments({ stage: 'Won' });

    // Lost leads
    const lostLeads = await Lead.countDocuments({ stage: 'Lost' });

    // Active leads
    const activeLeads = await Lead.countDocuments({ status: 'Active' });

    // Leads by stage
    const leadsByStage = await Lead.aggregate([
      {
        $group: {
          _id: '$stage',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    // Leads by source
    const leadsBySource = await Lead.aggregate([
      {
        $group: {
          _id: '$source',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    // Average deal value
    const dealValueStats = await Lead.aggregate([
      {
        $group: {
          _id: null,
          avgValue: { $avg: '$value' },
          totalValue: { $sum: '$value' }
        }
      }
    ]);

    // Won deals total value
    const wonDealsValue = await Lead.aggregate([
      {
        $match: { stage: 'Won' }
      },
      {
        $group: {
          _id: null,
          totalValue: { $sum: '$value' }
        }
      }
    ]);

    // Conversion rate
    const conversionRate = totalLeads > 0 
      ? ((convertedLeads / totalLeads) * 100).toFixed(2)
      : 0;

    // Recent leads (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentLeads = await Lead.countDocuments({
      createdAt: { $gte: thirtyDaysAgo }
    });

    // Leads trend by month (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    
    const leadsTrend = await Lead.aggregate([
      {
        $match: {
          createdAt: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      }
    ]);

    res.json({
      summary: {
        totalLeads,
        convertedLeads,
        lostLeads,
        activeLeads,
        conversionRate: parseFloat(conversionRate),
        recentLeads,
        avgDealValue: dealValueStats[0]?.avgValue?.toFixed(2) || 0,
        totalDealValue: dealValueStats[0]?.totalValue || 0,
        wonDealsValue: wonDealsValue[0]?.totalValue || 0
      },
      leadsByStage: leadsByStage.map(item => ({
        stage: item._id,
        count: item.count
      })),
      leadsBySource: leadsBySource.map(item => ({
        source: item._id,
        count: item.count
      })),
      leadsTrend: leadsTrend.map(item => ({
        month: `${item._id.year}-${String(item._id.month).padStart(2, '0')}`,
        count: item.count
      }))
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ message: 'Server error while fetching analytics' });
  }
});

module.exports = router;
