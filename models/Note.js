module.exports = (sequelize, DataTypes) => {
  const Note = sequelize.define("Note", {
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
  Note.associate = (models) => {
    Note.belongsTo(models.Notebook);
    Note.hasMany(models.Attachment);
    Note.hasMany(models.Reminder);
    Note.hasMany(models.NoteTag);
  };
  return Note;
};
