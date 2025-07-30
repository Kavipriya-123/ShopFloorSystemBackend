const { Op } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    const WorkOrder = sequelize.define("workorders", {
        wo_no: {
            type: DataTypes.STRING,
            allowNull: true,
            primaryKey: true,
        },
        product_name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        product_code: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        customer_name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        level: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        total_quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: { min: 1 },
        },
        remaining_quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
        },
        finished_quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
            validate: { min: 0 },
        },
        start_date: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        end_date: {
            type: DataTypes.DATE,
            allowNull: false,
            validate: {
                isAfterStartDate(value) {
                    if (value < this.start_date) {
                        throw new Error('End date must be after start date');
                    }
                }
            },
        },
        status: {
            type: DataTypes.ENUM('active', 'inactive', 'completed'),
            allowNull: false,
            defaultValue: 'active',
        },
        priority: {
            type: DataTypes.INTEGER,
            validate: { min: 1, max: 3 },
            allowNull: false,
            defaultValue: 2,
        },
        created_by: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        updated_by: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    }, {
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        hooks: {
            beforeCreate: async (workorder) => {
                // Generate wo_no if not provided
                if (workorder.wo_no) return; 

                const now = new Date();
                const year = now.getFullYear();
                const month = (now.getMonth() + 1).toString().padStart(2, '0');
                const monthYear = `${year}${month}`;
                const prefix = `WO${monthYear}`;

                // Use sequence table if available
                const sequenceTableExists = await sequelize.getQueryInterface().tableExists('workorder_sequences');
                if (sequenceTableExists) {
                    const [sequence] = await sequelize.models.WorkOrderSequence.findOrCreate({
                        where: { month_year: monthYear },
                        defaults: { current_value: 0 }
                    });
                    sequence.current_value += 1;
                    await sequence.save();
                    workorder.wo_no = `${prefix}${sequence.current_value.toString().padStart(3, '0')}`;
                } else {
                    // Fallback: get last WO number
                    const lastWO = await WorkOrder.findOne({
                        where: { wo_no: { [Op.like]: `${prefix}%` } },
                        order: [['wo_no', 'DESC']],
                        raw: true
                    });
                    let sequence = 1;
                    if (lastWO) {
                        const lastSeq = parseInt(lastWO.wo_no.replace(prefix, ''));
                        if (!isNaN(lastSeq)) sequence = lastSeq + 1;
                    }
                    workorder.wo_no = `${prefix}${sequence.toString().padStart(3, '0')}`;
                }
            },
            beforeUpdate: (workorder) => {
                // Auto-update remaining quantity
                if (workorder.changed('total_quantity') || workorder.changed('finished_quantity')) {
                    workorder.remaining_quantity = workorder.total_quantity - workorder.finished_quantity;
                    if (workorder.remaining_quantity === 0) {
                        workorder.status = 'completed';
                    }
                }
            }
        }
    });

    // Sequence table for tracking numbers
    if (!sequelize.models.WorkOrderSequence) {
        sequelize.define("WorkOrderSequence", {
            month_year: {
                type: DataTypes.STRING,
                primaryKey: true
            },
            current_value: {
                type: DataTypes.INTEGER,
                defaultValue: 0
            }
        }, {
            tableName: 'workorder_sequences',
            timestamps: true
        });
    }

    return WorkOrder;
};
