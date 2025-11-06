module.exports = (sequelize, DataTypes) => {
  const Attachment = sequelize.define("Attachment", {
    file_urL: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    file_type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    uploaded_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  });
  Attachment.associate = (models) => {
    Attachment.belongsTo(models.Note);
  };
  return Attachment;
};
