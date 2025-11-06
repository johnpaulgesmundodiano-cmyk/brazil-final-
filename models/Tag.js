module.exports = (sequelize, DataTypes) => {
  const Tag = sequelize.define("Tag", {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  Tag.associate = (models) => {
    Tag.hasMany(models.NoteTag);
  };
  return Tag;
};
