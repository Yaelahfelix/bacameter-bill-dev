const db = require("../config/connection");
const moment = require("moment");

module.exports = class SinkronDataController {
  static async sinkronData(req, res, next) {
    try {
      const { periode, flagstarif, flagwilayah, flagupdatestan } = req.body;

      if (!periode) {
        return res.status(400).json({
          message: "Parameter periode is required",
        });
      }

      // Validasi format periode (YYYYMM)
      if (!/^\d{6}$/.test(periode)) {
        return res.status(400).json({
          message: "Parameter periode must be in YYYYMM format (e.g., 202508)",
        });
      }

      if (flagstarif === undefined || flagstarif === null) {
        return res.status(400).json({
          message: "Parameter flagstarif is required",
        });
      }

      if (flagwilayah === undefined || flagwilayah === null) {
        return res.status(400).json({
          message: "Parameter flagwilayah is required",
        });
      }

      if (flagupdatestan === undefined || flagupdatestan === null) {
        return res.status(400).json({
          message: "Parameter flagupdatestan is required",
        });
      }

      const validateFlag = (flag, paramName) => {
        if (![0, 1].includes(Number(flag))) {
          throw new Error(`Parameter ${paramName} must be 0 or 1`);
        }
        return Number(flag);
      };

      const validatedFlagStartif = validateFlag(flagstarif, "flagstarif");
      const validatedFlagWilayah = validateFlag(flagwilayah, "flagwilayah");
      const validatedFlagUpdateStan = validateFlag(
        flagupdatestan,
        "flagupdatestan",
      );

      const generatePeriodeParams = (currentPeriode) => {
        const currentMoment = moment(currentPeriode, "YYYYMM");

        if (!currentMoment.isValid()) {
          throw new Error("Invalid periode format");
        }
        const monthNames = [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "Mei",
          "Jun",
          "Jul",
          "Agst",
          "Sep",
          "Okt",
          "Nov",
          "Des",
        ];

        const params = {
          periode: currentPeriode,
          namabulan: `${
            monthNames[currentMoment.month()]
          } ${currentMoment.year()}`,

          // Periode dan nama bulan untuk 3 bulan sebelumnya
          periode1: currentMoment.clone().subtract(1, "month").format("YYYYMM"),
          periode2: currentMoment
            .clone()
            .subtract(2, "months")
            .format("YYYYMM"),
          periode3: currentMoment
            .clone()
            .subtract(3, "months")
            .format("YYYYMM"),

          namabulan1: `${
            monthNames[currentMoment.clone().subtract(1, "month").month()]
          } ${currentMoment.clone().subtract(1, "month").year()}`,
          namabulan2: `${
            monthNames[currentMoment.clone().subtract(2, "months").month()]
          } ${currentMoment.clone().subtract(2, "months").year()}`,
          namabulan3: `${
            monthNames[currentMoment.clone().subtract(3, "months").month()]
          } ${currentMoment.clone().subtract(3, "months").year()}`,

          // Tahun untuk 3 periode sebelumnya
          tahun1: currentMoment.clone().subtract(1, "month").year().toString(),
          tahun2: currentMoment.clone().subtract(2, "months").year().toString(),
          tahun3: currentMoment.clone().subtract(3, "months").year().toString(),
        };

        return params;
      };

      const params = generatePeriodeParams(periode);

      const sinkronResult = await db.raw(`CALL sinkron_data(?, ?, ?)`, [
        validatedFlagStartif,
        validatedFlagWilayah,
        validatedFlagUpdateStan,
      ]);
      console.log("sinkron");
      console.log(sinkronResult[0]);

      const sinkronResponse = sinkronResult?.[0]?.[0]?.[0] ?? {};

      if (sinkronResponse.rescode === 500) {
        console.error("Sinkron data procedure error:", sinkronResponse);
        return res.status(500).json({
          status: 500,
          message: sinkronResponse.message || "Error in sinkron_data procedure",
          error: {
            procedure: "sinkron_data",
            codeerr: sinkronResponse.codeerr,
            details: sinkronResponse.message,
          },
        });
      }

      const createDataResult = await db.raw(
        `CALL create_databaca(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          params.periode,
          params.namabulan,
          params.namabulan1,
          params.namabulan2,
          params.namabulan3,
          params.tahun1,
          params.tahun2,
          params.tahun3,
          params.periode1,
          params.periode2,
          params.periode3,
        ],
      );

      console.log("create");
      console.log(createDataResult[0]);

      const createDataResponse = createDataResult?.[0]?.[0]?.[0] ?? {
        rescode: null,
        message: "",
      };
      if (createDataResponse && createDataResponse.rescode === 500) {
        console.error("Create data baca procedure error:", createDataResponse);
        return res.status(500).json({
          status: 500,
          message:
            createDataResponse.message || "Error in create_databaca procedure",
          error: {
            procedure: "create_databaca",
            codeerr: createDataResponse.codeerr,
            details: createDataResponse.message,
          },
        });
      }

      return res.status(200).json({
        status: 200,
        message: "Create data baca dan sinkronisasi data berhasil",
      });
    } catch (error) {
      console.error("Sinkron data error:", error);

      return res.status(error.status || 500).json({
        status: error.status || 500,
        message: error.message || "Internal server error",
      });
    }
  }
};
