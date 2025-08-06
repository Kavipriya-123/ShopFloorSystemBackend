const { WorkOrder } = require("../../ORM/models");

const createWorkOrder = async (req, res) => {
  try {
    const {
      ProductName,
      ProductCode,
      CustomerName,
      Level,
      TotalQuantity,
      StartDate,
      EndDate,
      Status,
      Priority,
      CreatedBy
    } = req.body;

    // Basic validation
    if (!ProductName || !CustomerName || !TotalQuantity || !StartDate || !EndDate) {
      return res.status(400).json({
        success: false,
        message: 'Required fields are missing'
      });
    }

    if (new Date(EndDate) <= new Date(StartDate)) {
      return res.status(400).json({
        success: false,
        message: 'End date must be after start date'
      });
    }

    const workOrder = await WorkOrder.create({
      ProductName,
      ProductCode,
      CustomerName,
      Level,
      TotalQuantity,
      StartDate: new Date(StartDate),
      EndDate: new Date(EndDate),
      Status: Status || 'Active',
      Priority: Priority || 2,
      CreatedBy,
      UpdatedBy: CreatedBy,
      RemainingQuantity: TotalQuantity
    });

    res.status(201).json({
      success: true,
      message: 'Work order created successfully',
      data: workOrder
    });
  } catch (error) {
    console.error('Error creating work order:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create work order',
      error: error.message
    });
  }
};

module.exports = createWorkOrder;