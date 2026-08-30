const PlanModel = require("./PlanModel");

module.exports.getPlan = async (req, res) => {
  const myPlan = await PlanModel.find();
  res.send(myPlan);
};

module.exports.savePlan = async (req, res) => {
  const { title } = req.body;
  PlanModel.create({ title }).then((data) => {
    console.log("New Plan's activity created");
    res.send(data);
  });
};

module.exports.deletePlan = async (req, res) => {
  const { _id } = req.body;
  PlanModel.findByIdAndDelete(_id).then(() =>
    res.send("Deleted a plan's activity"),
  );
};

module.exports.editPlan = async (req, res) => {
  const { _id, title } = req.body;
  PlanModel.findByIdAndUpdate(_id, { title }).then(() =>
    res.send("Edited a plan's activity"),
  );
};
