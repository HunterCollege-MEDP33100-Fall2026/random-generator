const fs = require("fs");
const path = require("path");
var express = require("express");
var router = express.Router();

/* GET home page. */
router.get("/", function (req, res, next) {
   const filePath = path.join(__dirname, "..", "data", "random.json");

   fs.readFile(filePath, "utf8", function (error, data) {
      if (error) return next(error);

      try {
         const colors = JSON.parse(data);
         // random color from json file
         const color = colors[Math.floor(Math.random() * colors.length)];
         res.render("index", { title: "Color Generator", color });
      } catch (parseError) {
         // catch json error
         next(parseError);
      }
   });
});

module.exports = router;
