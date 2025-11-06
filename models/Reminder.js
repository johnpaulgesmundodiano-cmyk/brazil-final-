module.exports = (sequelize, DataTypes) => {
  const Reminder = sequelize.define("Reminder", {
    remind_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    is_recurring: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
  });
  Reminder.associate = (models) => {
    Reminder.belongsTo(models.Note);
  };
  return Reminder;
};
