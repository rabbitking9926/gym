/* Gom tất cả model: require("../database/models") */
module.exports = {
  ...require("./user"),
  ...require("./health"),
  ...require("./plan"),
  ...require("./subscription"),
  ...require("./product"),
  ...require("./order"),
  ...require("./checkin"),
  ...require("./exp-log"),
  ...require("./badge"),
  ...require("./settings"),
};
