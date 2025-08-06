const { WorkOrder } = require("../../ORM/models");
const { Op } = require("sequelize");

const getWorkOrders = async (req, res) => {
  try {
    const { 
      workOrderNo,
      status,
      priority,
      startDate,
      endDate,
      page = 1,
      limit = 20
    } = req.query;

    const where = {};
    
    if (workOrderNo) where.WorkOrderNo = { [Op.like]: `%${workOrderNo}%` };
    if (status) where.Status = status;
    if (priority) where.Priority = priority;
    
    if (startDate || endDate) {
      where.StartDate = {};
      if (startDate) where.StartDate[Op.gte] = new Date(startDate);
      if (endDate) where.StartDate[Op.lte] = new Date(endDate);
    }

    const offset = (page - 1) * limit;
    const totalCount = await WorkOrder.count({ where });

    const workOrders = await WorkOrder.findAll({
      where,
      order: [
        ['Priority', 'ASC'],
        ['StartDate', 'ASC']
      ],
      limit: parseInt(limit),
      offset,
      include: [
        { association: 'CreatedByEmployee', attributes: ['EmployeesId', 'Name'] },
        { association: 'UpdatedByEmployee', attributes: ['EmployeesId', 'Name'] }
      ]
    });

    res.status(200).json({
      success: true,
      count: workOrders.length,
      total: totalCount,
      page: parseInt(page),
      totalPages: Math.ceil(totalCount / limit),
      data: workOrders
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