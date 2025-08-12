require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const app = express();
const path = require("path");
const port = process.env.PORT;
const petugasRouter = require("./routes/petugas.routes");
const sinkronDataRouter = require("./routes/sinkrondata.routes");
const authRouter = require("./routes/auth.routes");
const downlaodRouter = require("./routes/download.routes");
const diameterRouter = require("./routes/diameter.routes");
const golonganRouter = require("./routes/golongan.routes");
const hasilbacaRouter = require("./routes/hasilbaca.routes");
const jalanRouter = require("./routes/jalan.routes");
const kecamatanRouter = require("./routes/kecamatan.routes");
const kelainanRouter = require("./routes/kelainan.routes");
const kelurahanRouter = require("./routes/kelurahan.routes");
const materaiRouter = require("./routes/materai.routes");
const merekmeterRouter = require("./routes/merekmeter.routes");
const pelangganRouter = require("./routes/pelanggan.routes");
const periodeRouter = require("./routes/periode.routes");
const rayonRouter = require("./routes/rayon.routes");
const settingRouter = require("./routes/setting.routes");
const sktarifRouter = require("./routes/sktarif.routes");
const tarifRouter = require("./routes/tarif.routes");
const wilayahRouter = require("./routes/wilayah.routes");
const pergantianMeterRouter = require("./routes/pergantian-meter.routes");
const dashboardLoketRouter = require("./routes/dashboard-loket.routes");

app.set("view engine", "ejs");
app.use(morgan("dev"));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: false, limit: "50mb" }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.use("/static", express.static("public"));
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );

  if (req.method === "OPTIONS") {
    res.sendStatus(200);
  } else {
    next();
  }
});

app.use("/v1/petugas", petugasRouter);
app.use("/v1/login", authRouter);
app.use("/v1/download", downlaodRouter);
app.use("/v1/diameter", diameterRouter);
app.use("/v1/golongan", golonganRouter);
app.use("/v1/hasilbaca", hasilbacaRouter);
app.use("/v1/jalan", jalanRouter);
app.use("/v1/dashboard-loket", dashboardLoketRouter);
app.use("/v1/kecamatan", kecamatanRouter);
app.use("/v1/kelainan", kelainanRouter);
app.use("/v1/kelurahan", kelurahanRouter);
app.use("/v1/materai", materaiRouter);
app.use("/v1/merek-meter", merekmeterRouter);
app.use("/v1/pelanggan", pelangganRouter);
app.use("/v1/periode", periodeRouter);
app.use("/v1/rayon", rayonRouter);
app.use("/v1/setting", settingRouter);
app.use("/v1/sk-tarif", sktarifRouter);
app.use("/v1/tarif", tarifRouter);
app.use("/v1/wilayah", wilayahRouter);
app.use("/v1/pergantian-meter", pergantianMeterRouter);
app.use("/v1/sinkrondata", sinkronDataRouter);

app.use((req, res, next) => {
  res.status(404).json({
    status: "error",
    message: "url not found",
  });
  next();
});

app.listen(port, () => {
  console.log(`Running on port : ${port}`);
});

module.exports = app;
