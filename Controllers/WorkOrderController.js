const db = require('../ORM/models/index');
const WorkOrder = db.workorders;
const { Op } = require('sequelize');

/**
 * @desc    Create a new work order
 * @route   POST /api/workorders
 * @access  Private
 */
exports.createWorkOrder = async (req, res) => {
    const t = await db.sequelize.transaction();
    try {
        // Validate required fields
        const requiredFields = ['product_name', 'customer_name', 'level', 'total_quantity', 
                              'start_date', 'end_date', 'created_by'];
        const missingFields = requiredFields.filter(field => !req.body[field]);
        
        if (missingFields.length > 0) {
            await t.rollback();
            return res.status(400).json({
                success: false,
                message: `Missing required fields: ${missingFields.join(', ')}`
            });
        }

        // Set default values
        req.body.remaining_quantity = req.body.total_quantity - (req.body.finished_quantity || 0);
        req.body.updated_by = req.body.created_by;
        req.body.status = req.body.status || 'active';
        req.body.priority = req.body.priority || 2;

        // Create work order with transaction
        const workOrder = await WorkOrder.create(req.body, { transaction: t });
        await t.commit();

        res.status(201).json({
            success: true,
            message: 'Work order created successfully',
            data: workOrder
        });
    } catch (err) {
        await t.rollback();
        console.error('Create work order error:', err);
        
        // Handle Sequelize validation errors
        if (err.name === 'SequelizeValidationError') {
            const messages = err.errors.map(e => e.message);
            return res.status(400).json({
                success: false,
                message: 'Validation error',
                errors: messages
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to create work order',
            error: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
};

/**
 * @desc    Get all work orders with filtering and pagination
 * @route   GET /api/workorders
 * @access  Private
 */
exports.getWorkOrders = async (req, res) => {
    try {
        const { status, priority, customer_name, level, 
               start_date_from, start_date_to, 
               page = 1, limit = 10, sort = 'created_at', order = 'DESC' } = req.query;
        
        const offset = (page - 1) * limit;
        const whereClause = {};
        
        // Build filters
        if (status) whereClause.status = status;
        if (priority) whereClause.priority = priority;
        if (level) whereClause.level = level;
        if (customer_name) {
            whereClause.customer_name = {
                [Op.like]: `%${customer_name}%`
            };
        }
        if (start_date_from || start_date_to) {
            whereClause.start_date = {};
            if (start_date_from) whereClause.start_date[Op.gte] = start_date_from;
            if (start_date_to) whereClause.start_date[Op.lte] = start_date_to;
        }

        const { count, rows } = await WorkOrder.findAndCountAll({
            where: whereClause,
            order: [[sort, order]],
            limit: parseInt(limit),
            offset: parseInt(offset)
        });

        res.status(200).json({
            success: true,
            count: rows.length,
            total: count,
            page: parseInt(page),
            totalPages: Math.ceil(count / limit),
            data: rows
        });
    } catch (err) {
        console.error('Get work orders error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch work orders',
            error: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
};

/**
 * @desc    Get single work order by WO number
 * @route   GET /api/workorders/:wo_no
 * @access  Private
 */
exports.getWorkOrder = async (req, res) => {
    try {
        const workOrder = await WorkOrder.findByPk(req.params.wo_no);
        
        if (!workOrder) {
            return res.status(404).json({
                success: false,
                message: 'Work order not found'
            });
        }

        res.status(200).json({
            success: true,
            data: workOrder
        });
    } catch (err) {
        console.error('Get work order error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch work order',
            error: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
};

/**
 * @desc    Update work order
 * @route   PUT /api/workorders/:wo_no
 * @access  Private
 */
exports.updateWorkOrder = async (req, res) => {
    const t = await db.sequelize.transaction();
    try {
        const workOrder = await WorkOrder.findByPk(req.params.wo_no, { transaction: t });
        
        if (!workOrder) {
            await t.rollback();
            return res.status(404).json({
                success: false,
                message: 'Work order not found'
            });
        }

        // Calculate remaining quantity if quantities change
        if (req.body.total_quantity !== undefined || req.body.finished_quantity !== undefined) {
            const total = req.body.total_quantity !== undefined ? req.body.total_quantity : workOrder.total_quantity;
            const finished = req.body.finished_quantity !== undefined ? req.body.finished_quantity : workOrder.finished_quantity;
            req.body.remaining_quantity = total - finished;
            
            // Auto-update status if all items are finished
            if (req.body.remaining_quantity === 0) {
                req.body.status = 'completed';
            }
        }

        // Update work order with transaction
        await workOrder.update(req.body, { transaction: t });
        await t.commit();

        res.status(200).json({
            success: true,
            message: 'Work order updated successfully',
            data: workOrder
        });
    } catch (err) {
        await t.rollback();
        console.error('Update work order error:', err);
        
        if (err.name === 'SequelizeValidationError') {
            const messages = err.errors.map(e => e.message);
            return res.status(400).json({
                success: false,
                message: 'Validation error',
                errors: messages
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to update work order',
            error: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
};

/**
 * @desc    Delete work order
 * @route   DELETE /api/workorders/:wo_no
 * @access  Private
 */
exports.deleteWorkOrder = async (req, res) => {
    const t = await db.sequelize.transaction();
    try {
        const deleted = await WorkOrder.destroy({
            where: { wo_no: req.params.wo_no },
            transaction: t
        });
        
        await t.commit();

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: 'Work order not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Work order deleted successfully'
        });
    } catch (err) {
        await t.rollback();
        console.error('Delete work order error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to delete work order',
            error: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
};

/**
 * @desc    Get work order statistics
 * @route   GET /api/workorders/stats
 * @access  Private
 */
exports.getWorkOrderStats = async (req, res) => {
    try {
        // Status counts
        const statusStats = await WorkOrder.findAll({
            attributes: [
                'status',
                [db.sequelize.fn('COUNT', db.sequelize.col('wo_no')), 'count']
            ],
            group: ['status']
        });

        // Priority counts
        const priorityStats = await WorkOrder.findAll({
            attributes: [
                'priority',
                [db.sequelize.fn('COUNT', db.sequelize.col('wo_no')), 'count']
            ],
            group: ['priority']
        });

        // Quantity totals
        const totalQuantity = await WorkOrder.sum('total_quantity');
        const completedQuantity = await WorkOrder.sum('finished_quantity');
        const remainingQuantity = await WorkOrder.sum('remaining_quantity');

        // Recent activities
        const recentActivities = await WorkOrder.findAll({
            attributes: ['wo_no', 'product_name', 'status', 'updated_at'],
            order: [['updated_at', 'DESC']],
            limit: 5
        });

        res.status(200).json({
            success: true,
            data: {
                statusStats,
                priorityStats,
                quantities: {
                    total: totalQuantity || 0,
                    completed: completedQuantity || 0,
                    remaining: remainingQuantity || 0
                },
                recentActivities
            }
        });
    } catch (err) {
        console.error('Get stats error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch statistics',
            error: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
};

/**
 * @desc    Search work orders
 * @route   GET /api/workorders/search
 * @access  Private
 */
exports.searchWorkOrders = async (req, res) => {
    try {
        const { query } = req.query;
        
        if (!query || query.length < 3) {
            return res.status(400).json({
                success: false,
                message: 'Search query must be at least 3 characters long'
            });
        }

        const workOrders = await WorkOrder.findAll({
            where: {
                [Op.or]: [
                    { wo_no: { [Op.like]: `%${query}%` } },
                    { product_name: { [Op.like]: `%${query}%` } },
                    { customer_name: { [Op.like]: `%${query}%` } },
                    { product_code: { [Op.like]: `%${query}%` } }
                ]
            },
            limit: 20
        });

        res.status(200).json({
            success: true,
            count: workOrders.length,
            data: workOrders
        });
    } catch (err) {
        console.error('Search error:', err);
        res.status(500).json({
            success: false,
            message: 'Search failed',
            error: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
};