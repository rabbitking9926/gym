/* Luật nghiệp vụ dùng chung: require("../logic") trả về tất cả hàm bên dưới */
module.exports = {
  ...require("./time"),
  ...require("./validate"),
  ...require("./bmi"),
  ...require("./rewards"),
};
