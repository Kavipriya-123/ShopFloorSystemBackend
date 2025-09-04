const { WorkOrder, Sequelize } = require('../../ORM/models');
const { Op } = Sequelize;

const getWorkOrders = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      priority,
      customerId,
      sortBy = 'CreatedAt',
      sortOrder = 'DESC'
    } = req.query;

    // Build where clause
    const where = {};
    if (status) where.Status = status;
    if (priority) where.Priority = priority;
    if (customerId) where.CustomerId = customerId;

    // Build order clause
    const order = [[sortBy, sortOrder.toUpperCase()]];

    // Execute query with pagination
    const { count, rows } = await WorkOrder.findAndCountAll({
      where,
      order,
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit)
    });

    res.status(200).json({
      success: true,
      data: rows,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(count / limit),
        totalItems: count,
        itemsPerPage: parseInt(limit)
      }
    });

  } catch (error) {
    console.error('Error fetching work orders:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch work orders',
      error: error.message
    });
  }
};

module.exports = getWorkOrders;