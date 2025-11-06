module.exports = (sequelize, DataTypes) => {
  const Notebook = sequelize.define("Notebook", {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    pinned: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },

    archived: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
  });
  Notebook.associate = (models) => {
    Notebook.belongsTo(models.User);
    Notebook.hasMany(models.Note);
  };
  return Notebook;
};
