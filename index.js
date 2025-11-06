const express = require("express");
const app = express();

const PORT = 3005;

const db = require("./models");

const tagRouter = require("./routes/tag");
const userRouter = require("./routes/user");
const reminderRouter = require("./routes/reminder");
const noteRouter = require("./routes/note");
const notebookRouter = require("./routes/notebook");
const noteTagRouter = require("./routes/noteTag");
const attachmentRouter = require("./routes/attachment");

app.use(express.json());

app.use("/api/tag", tagRouter);
app.use("/api/user", userRouter);
app.use("/api/reminder", reminderRouter);
app.use("/api/note", noteRouter);
app.use("/api/notebook", notebookRouter);
app.use("/api/noteTag", noteTagRouter);
app.use("/api/attachment", attachmentRouter);

db.sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
});
