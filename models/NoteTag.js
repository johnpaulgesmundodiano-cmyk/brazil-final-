module.exports = (sequelize, DataTypes) => {
  const NoteTag = sequelize.define("NoteTag", {});
  NoteTag.associate = (models) => {
    NoteTag.belongsTo(models.Note);
    NoteTag.belongsTo(models.Tag);
  };

  return NoteTag;
};
