const db = require("../config/connection");
const multer = require("multer");
const upload = require("../helper/multer").fields([
  { name: "foto_meter", maxCount: 1 },
  { name: "foto_rumah", maxCount: 1 },
  { name: "video_meter", maxCount: 1 },
  { name: "fotometer_thumnail", maxCount: 1 },
]);
const fs = require("fs");
const path = require("path");
const hitungUlang = async (pakai, idgol, idhasilbaca, iddiameter, periode) => {
  let hargaair = 0;
  let airlimbah = 0;
  let administrasi = 0;
  let pemeliharaan = 0;
  let retribusi = 0;
  let pelayanan = 0;
  let meterai = 0;
  let rekair = 0;
  let totalrekening = 0;

  const dt = await db("hasilbaca")
    .select("*")
    .where({ id: idhasilbaca })
    .where({ sudahbaca: 1 })
    .where({ verifikasi: 0 })
    .first();
  if (!dt) {
    return 0;
  }
  console.log({ idgol: idgol, pakai: pakai });
  const res = await db
    .raw("select `hitungpakaim3`(?,?,?) as total", [idgol, pakai, periode])
    .then((res) => {
      return res[0][0].total;
    });
  hargaair = res;

  const golonganDt = await db("golongan")
    .select("*")
    .where({ id: idgol })
    .first();

  if (golonganDt) {
    pemeliharaan += golonganDt.pemeliharaan;
    administrasi += golonganDt.administrasi;
    retribusi += golonganDt.retribusi;
    pelayanan += golonganDt.pelayanan;
  }

  const diametersDt = await db("diameters")
    .select("*")
    .where({ id: iddiameter })
    .first();
  if (diametersDt) {
    pemeliharaan += diametersDt.by_pemeliharaan;
    administrasi += diametersDt.by_administrasi;
  }
  rekair =
    hargaair + airlimbah + pemeliharaan + administrasi + retribusi + pelayanan;
  console.log(rekair);
  // meterai = await db.raw('select by_materai from materai a where ? > a.min and ? < a.max ',[rekair,rekair]);
  // console.log(meterai)

  const jmeterai = await db
    .raw("select by_materai from materai a where ? > a.min and ? < a.max", [
      rekair,
      rekair,
    ])
    .then((res) => {
      let by_materai = 0;

      if (res[0][0]) {
        by_materai = res[0][0].by_materai;
      }

      return by_materai;
    });
  meterai = jmeterai;

  rekair += meterai;
  totalrekening = rekair;

  await db("hasilbaca").where({ id: idhasilbaca }).update({
    harga_air: hargaair,
    airlimbah,
    totalrekening,
    administrasi,
    pemeliharaan,
    retribusi,
    pelayanan,
    meterai,
  });

  return 1;
};

module.exports = class HasilbacaController {
  static async getAllByPetugas(req, res, next) {
    try {
      const Petugas = req.user.id;
      const Periode = req.params.tahunbln;
      const data = await db("hasilbaca")
        .leftJoin("rutebaca_petugas_r as r", "r.rayon_id", "hasilbaca.rayon_id")
        .select(
          "hasilbaca.rayon_id",
          "kode_rayon",
          "hasilbaca.rayon as nama_rayon",
          db.raw("COUNT(hasilbaca.no_pelanggan) as jml_pelanggan"),
          db.raw(
            "COUNT(CASE WHEN hasilbaca.sudahbaca = false THEN 1 END) as jml_belumbaca",
          ),
          db.raw(
            "COUNT(CASE WHEN hasilbaca.sudahbaca = true THEN 1 END) as jml_sudahbaca",
          ),
        )
        .where({
          "r.petugas_id": Petugas,
          "hasilbaca.periode": Periode,
          "hasilbaca.flagaktif": 1,
          "hasilbaca.sudahbaca": 0,
          "hasilbaca.flagreq_bc_ulang": 0,
          "hasilbaca.verifikasi": false,
        })
        .groupBy("hasilbaca.rayon_id", "kode_rayon");

      return res.status(200).json({
        success: true,
        message: "Success get all data",
        total: data.length,
        data: data,
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async getAllByPetugasBacaUlang(req, res, next) {
    try {
      const Petugas = req.user.id;
      const Periode = req.params.tahunbln;

      const data = await db("rutebaca_petugas_r AS a")
        .leftJoin("hasilbaca", "a.rayon_id", "hasilbaca.rayon_id")
        .select("a.rayon_id", "hasilbaca.kode_rayon")
        .count("hasilbaca.no_pelanggan AS jml_pelanggan")
        .where({
          "a.petugas_id": Petugas,
          "hasilbaca.periode": Periode,
          "hasilbaca.flagaktif": 1,
          "hasilbaca.sudahbaca": true,
          "hasilbaca.flagreq_bc_ulang": 1,
          "hasilbaca.verifikasi": false,
        })
        .groupBy("a.rayon_id", "hasilbaca.kode_rayon");

      return res.status(200).json({
        success: true,
        message: "Success get all data",
        total: data.length,
        data: data,
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async getDetailKonformasi(req, res, next) {
    try {
      const Periode = req.params.tahunbln;
      const rayon_id = req.params.rayon_id;

      const data = await db("hasilbaca").where({
        "hasilbaca.periode": Periode,
        "hasilbaca.flagaktif": 1,
        "hasilbaca.sudahbaca": false,
        "hasilbaca.flagreq_bc_ulang": 0,
        "hasilbaca.verifikasi": false,
        "hasilbaca.rayon_id": rayon_id,
      });

      return res.status(200).json({
        success: true,
        message: "Success get all data",
        total: data.length,
        data: data,
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async getDetailKonformasiBacaUlang(req, res, next) {
    try {
      const Periode = req.params.tahunbln;
      const rayon_id = req.params.rayon_id;
      const data = await db("hasilbaca").where({
        "hasilbaca.periode": Periode,
        "hasilbaca.flagaktif": 1,
        "hasilbaca.sudahbaca": true,
        "hasilbaca.flagreq_bc_ulang": 1,
        "hasilbaca.verifikasi": false,
        "hasilbaca.rayon_id": rayon_id,
      });

      return res.status(200).json({
        success: true,
        message: "Success get all data",
        total: data.length,
        data: data,
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async getAll(req, res, next) {
    try {
      let { page, limit } = req.query;

      page = parseInt(page) || 1;
      limit = parseInt(limit) || 10;

      const offset = (page - 1) * limit;

      const data = await db("hasilbaca")
        .select("id", "nama", "no_pelanggan", "alamat")
        .offset(offset)
        .limit(limit);

      return res.status(200).json({
        success: true,
        message: "Success get all data",
        total: data.length,
        data: data,
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async getDetail(req, res, next) {
    try {
      const nopel = req.params.no_pelanggan;
      const periode = req.params.periode;
      const data = await db("hasilbaca")
        .select("*")
        .where("periode", periode)
        .where("no_pelanggan", nopel)
        .first();

      if (!data) {
        return res.status(404).json({
          success: false,
          message: "Data not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Success get detail",
        data:
          [data].length === 0
            ? null
            : [data].map((d) => {
                return {
                  id: d.id,
                  no_pelanggan: d.no_pelanggan,
                  periode: d.periode,
                  nama: d.nama,
                  alamat: d.alamat,
                  kec_id: d.kec_id,
                  kec: d.kec,
                  kel_id: d.kel_id,
                  kel: d.kel,
                  rayon_id: d.rayon_id,
                  kode_rayon: d.kode_rayon,
                  rayon: d.rayon,
                  jalan_id: d.jalan_id,
                  jalan: d.jalan,
                  wilayah_id: d.wilayah_id,
                  wilayah: d.wilayah,
                  diameter_id: d.diameter_id,
                  diameter: d.diameter,
                  gol_id: d.gol_id,
                  kodegol: d.kodegol,
                  golongan: d.golongan,
                  gol_id_baru: d.gol_id_baru,
                  merek_meter_baru: d.merek_meter_baru,
                  perubahanmeter: db.perubahanmeter,
                  stanlalu: d.stanlalu,
                  stanskrg: d.stanskrg,
                  pakaiskrg: d.pakaiskrg,
                  urutanbaca: d.urutanbaca,
                  stanangkat: d.stanangkat,
                  persen: d.persen,
                  harga_air: d.harga_air,
                  airlimbah: d.airlimbah,
                  administrasi: d.administrasi,
                  pemeliharaan: d.pemeliharaan,
                  retribusi: d.retribusi,
                  pelayanan: d.pelayanan,
                  totalrekening: d.totalrekening,
                  sudahbaca: d.sudahbaca,
                  verifikasi: d.verifikasi,
                  flagbacamanual: d.flagbacamanual,
                  flagkoreksi: d.flagkoreksi,
                  adafotorumah: d.adafotorumah,
                  adavideo: d.adavideo,
                  flagsudahupload: d.flagsudahupload,
                  flagsudahexport: d.flagsudahexport,
                  flagaktif: d.flagaktif,
                  flagreq_bc_ulang: d.flagreq_bc_ulang,
                  stan_req_bc_ulang: d.stan_req_bc_ulang,
                  petugas_id_plot: d.petugas_id_plot,
                  petugas_plot: d.petugas_plot,
                  petugas_id_baca: d.petugas_id_baca,
                  petugas_baca: d.petugas_baca,
                  kelainan_id: d.kelainan_id,
                  kelainan: d.kelainan,
                  datalapangan: d.datalapangan,
                  waktuverifikasi: d.waktuverifikasi,
                  waktubaca: d.waktubaca,
                  waktubacalalu: d.waktubacalalu,
                  waktuupload: d.waktuupload,
                  iduserkoreksi: d.iduserkoreksi,
                  userkoreksi: d.iduserkoreksi,
                  iduserverifikasi: d.userverifikasi,
                  userverifikasi: d.userverifikasi,
                  latitude: d.latitude,
                  longitude: d.longitude,
                  memolapangan: d.memolapangan,
                  keterangan: d.keterangan,
                  bln1: d.bln1,
                  stan1: d.stan1,
                  pakai1: d.pakai1,
                  persen1: d.persen1,
                  bln2: d.bln2,
                  stan2: d.stan2,
                  pakai2: d.pakai2,
                  persen2: d.persen2,
                  bln3: d.bln3,
                  stan3: d.stan3,
                  pakai3: d.pakai3,
                  persen3: d.persen3,
                  kelainan1: d.kelainan1,
                  kelainan2: d.kelainan2,
                  kelainan3: d.kelainan3,
                  rtrt3bln_pakai: d.rtrt3bln_pakai,
                  rtrt3bln_persen: d.rtrt3bln_persen,
                  masterlatlong: d.masterlatlong,
                  foto_meter:
                    d.foto_meter === null
                      ? null
                      : `${process.env.BASE_URL}/${d.foto_meter}`,
                  foto_rumah:
                    d.foto_rumah === null
                      ? null
                      : `${process.env.BASE_URL}/${d.foto_rumah}`,
                  video_meter:
                    d.video_meter === null
                      ? null
                      : `${process.env.BASE_URL}/${d.video_meter}`,
                  fotometer_thumnail:
                    d.fotometer_thumnail === null
                      ? null
                      : `${process.env.BASE_URL}/${d.fotometer_thumnail}`,
                };
              }),
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async create(req, res, next) {
    try {
      const {
        status,
        no_pelanggan,
        no_lama,
        no_kartu,
        nama,
        alamat,
        tmp_lahir,
        tgl_lahir,
        no_ktp,
        no_kk,
        no_telp,
        no_hp,
        email,
        pekerjaan,
        jumlah_penghuni,
        jenis_bangunan,
        kepemilikan,
        nama_pemilik,
        merek_id,
        no_meter,
        golongan_id,
        wilayah_id,
        rayon_id,
        jalan_id,
        diameter_id,
        kec_id,
        kel_id,
        latitude,
        longitude,
        tgl_pasif,
        tgl_pasang,
        tgl_aktif,
        mbr,
        urutanbaca,
      } = req.body;

      await db("hasilbaca").insert({
        status,
        no_pelanggan,
        no_lama,
        no_kartu,
        nama,
        alamat,
        tmp_lahir,
        tgl_lahir,
        no_ktp,
        no_kk,
        no_telp,
        no_hp,
        email,
        pekerjaan,
        jumlah_penghuni,
        jenis_bangunan,
        kepemilikan,
        nama_pemilik,
        merek_id,
        no_meter,
        golongan_id,
        wilayah_id,
        rayon_id,
        jalan_id,
        diameter_id,
        kec_id,
        kel_id,
        latitude,
        longitude,
        tgl_pasif,
        tgl_pasang,
        tgl_aktif,
        mbr,
        urutanbaca,
      });

      return res.status(200).json({
        success: true,
        message: "Success create",
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async update(req, res, next) {
    await upload(req, res, async function (err) {
      try {
        // Inputan params
        const prd = await req.params.periode;
        const nopel = await req.params.no_pelanggan;

        // Inputan body
        const {
          periode,
          kelainan_id,
          kelainan,
          memolapangan,
          perubahangol,
          golongan_baru,
          kodegol_baru,
          gol_id_baru,
          perubahanmeter,
          merek_meter_baru,
          merek_id_baru,
          sudahbaca,
          persen,
          adafotorumah,
          adavideo,
          harga_air,
          totalrekening,
          administrasi,
          pemeliharaan,
          retribusi,
          pelayanan,
          airlimbah,
          waktubaca,
          stanskrg,
          pakaiskrg,
          latitude,
          longitude,
          stan_req_bc_ulang,
          flagsudahupload,
          flagreq_bc_ulang,
          meterai,
          petugas_id_baca,
          petugas_baca,
          datalapangan,
        } = await req.body;

        if (req.body.flagreq_bc_ulang == 0) {
          const dt = await db("hasilbaca")
            .select("*")
            .where({ periode: prd })
            .where({ no_pelanggan: nopel })
            .where({ flagreq_bc_ulang: 0 })
            .first();
          // .toString()

          if (!dt) {
            return res.status(404).json({
              success: false,
              message: "Data not found",
            });
          }

          if (dt.sudahbaca == 1) {
            return res.status(200).json({
              success: true,
              message: "Success update",
            });
          }

          if (err instanceof multer.MulterError) {
            console.log(err);
            return res.status(422).json({
              success: false,
              message: err.message,
            });
          } else if (err) {
            console.error(err); // Log the complete error object, including the stack trace
            return res.status(400).json({
              success: false,
              message:
                "Error occurred during file upload. Check the server logs for details.",
            });
          }

          const urls = req.files;
          if (typeof urls === "undefined") {
            return res.status(422).json({
              success: false,
              message: "Foto meter is required",
            });
          }

          for (const url in urls) {
            if (typeof urls.foto_meter === "undefined") {
              return res.status(422).json({
                success: false,
                message: "Foto meter is required",
              });
            }
            const urlTmp = urls[url][0].path.split("/");
            urlTmp.shift();
            dt[url] = urlTmp.join("/");
          }

          await db("hasilbaca").where("id", dt.id).update({
            foto_meter: dt["foto_meter"],
            foto_rumah: dt["foto_rumah"],
            video_meter: dt["video_meter"],
            fotometer_thumnail: dt["fotometer_thumnail"],
          });

          await db("hasilbaca")
            .where({ periode: prd })
            .where({ no_pelanggan: nopel })
            .update({
              periode,
              kelainan_id,
              kelainan,
              memolapangan,
              perubahangol,
              golongan_baru,
              kodegol_baru,
              gol_id_baru,
              perubahanmeter,
              merek_meter_baru,
              merek_id_baru,
              sudahbaca,
              persen,
              adafotorumah,
              adavideo,
              harga_air,
              totalrekening,
              administrasi,
              pemeliharaan,
              retribusi,
              pelayanan,
              airlimbah,
              waktubaca,
              waktuupload: new Date(),
              stanskrg,
              pakaiskrg,
              latitude,
              longitude,
              stan_req_bc_ulang,
              flagsudahupload: 1,
              flagreq_bc_ulang,
              meterai,
              petugas_id_baca,
              petugas_baca,
              datalapangan,
            });

          return res.status(200).json({
            success: true,
            message: "Success update",
          });
        } else if (req.body.flagreq_bc_ulang == 1) {
          const dt = await db("hasilbaca")
            .select("*")
            .where({ periode: prd })
            .where({ no_pelanggan: nopel })
            .where({ sudahbaca: 1 })
            .where({ flagreq_bc_ulang: 1 })
            .first();
          // .toString()
          if (!dt) {
            return res.status(404).json({
              success: false,
              message: "Data not found",
            });
          }

          if (err instanceof multer.MulterError) {
            return res.status(422).json({
              success: false,
              message: err.message,
            });
          } else if (err) {
            console.error(err); // Log the complete error object, including the stack trace
            return res.status(400).json({
              success: false,
              message:
                "Error occurred during file upload. Check the server logs for details.",
            });
          }

          const urls = req.files;

          if (typeof urls === "undefined") {
            return res.status(422).json({
              success: false,
              message: "Foto meter is required",
            });
          }

          for (const url in urls) {
            if (typeof urls.foto_meter === "undefined") {
              return res.status(422).json({
                success: false,
                message: "Foto meter is required",
              });
            }
            const urlTmp = urls[url][0].path.split("/");
            urlTmp.shift();
            dt[url] = urlTmp.join("/");
          }

          await db("hasilbaca").where("no_pelanggan", nopel).update({
            foto_meter: dt["foto_meter"],
            foto_rumah: dt["foto_rumah"],
            video_meter: dt["video_meter"],
            fotometer_thumnail: dt["fotometer_thumnail"],
          });

          await db("hasilbaca")
            .where({ periode: prd })
            .where({ no_pelanggan: nopel })
            .update({ flagreq_bc_ulang: 2, stan_req_bc_ulang });

          return res.status(200).json({
            success: true,
            message: "Success update",
          });
        }
      } catch (error) {
        console.error(error.message);
        next(error);
      }
    });
  }

  static async update_hasilbaca(req, res, next) {
    try {
      // Inputan params
      const drd_id = await req.params.drd_id;
      const dt = await db("hasilbaca")
        .select("*")
        .where({ id: drd_id })
        .where({ flagreq_bc_ulang: 2 })
        .first();
      // .toString()
      console.log(req.body);
      if (!dt) {
        return res.status(404).json({
          success: false,
          message: "Data not found",
        });
      }
      const sourcepath = path.join(
        "public",
        dt.periode,
        "foto_meter",
        "baca_ulang",
        dt.no_pelanggan + ".jpg",
      );
      const sourcepath2 = path.join(
        "public",
        dt.periode,
        "fotometer_thumbnail",
        "baca_ulang",
        dt.no_pelanggan + ".jpg",
      );
      const destinationPath = path.join(
        "public",
        dt.periode,
        "foto_meter",
        dt.no_pelanggan + ".jpg",
      );
      const destinationPath2 = path.join(
        "public",
        dt.periode,
        "fotometer_thumnail",
        dt.no_pelanggan + ".jpg",
      );

      fs.copyFile(sourcepath, destinationPath, (err) => {
        if (err) {
          console.error("Error copying file:", err);
          return;
        }
        console.log("File copied successfully and replaced if it existed.");
      });
      fs.copyFile(sourcepath2, destinationPath2, (err) => {
        if (err) {
          console.error("Error copying file:", err);
          return;
        }
        console.log("File copied successfully and replaced if it existed.");
      });

      return res.status(200).json({
        success: true,
        message: "Success update",
      });
    } catch (error) {
      console.error(error.message);
      next(error);
    }
  }

  static async getdatabacamandiri(req, res, next) {
    try {
      const prd = req.params.periode;
      const nopel = req.params.no_pelanggan;
      const data = await db("hasilbaca").where({
        "hasilbaca.periode": prd,
        "hasilbaca.flagaktif": 1,
        "hasilbaca.no_pelanggan": nopel,
        "hasilbaca.sudahbaca": false,
        "hasilbaca.flagreq_bc_ulang": 0,
        "hasilbaca.verifikasi": false,
      });

      if (!data || data.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Data not found",
        });
      }
      const firstdata = data.shift();
      return res.status(200).json({
        success: true,
        message: "Success get data",
        total: data.length,
        data: firstdata,
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async bacamandiri(req, res, next) {
    upload(req, res, async function (err) {
      try {
        // Inputan params
        const prd = req.params.periode;
        const nopel = req.params.no_pelanggan;

        // Inputan body
        const { periode, stanskrg, pakaiskrg } = req.body;

        const dt = await db("hasilbaca")
          .select("*")
          .where({ periode: prd })
          .where({ no_pelanggan: nopel })
          .where({ flagreq_bc_ulang: 0 })
          .first();
        // .toString()
        if (!dt) {
          return res.status(404).json({
            success: false,
            message: "Data not found",
          });
        }
        console.log(dt);

        if (dt.sudahbaca == 1) {
          return res.status(404).json({
            success: false,
            message: "Data Sudah Dibaca",
          });
        }

        const urls = req.files;
        if (typeof urls === "undefined") {
          return res.status(422).json({
            success: false,
            message: "Foto meter is required",
          });
        }

        for (const url in urls) {
          if (typeof urls.foto_meter === "undefined") {
            return res.status(422).json({
              success: false,
              message: "Foto meter is required",
            });
          }
          const urlTmp = urls[url][0].path.split("/");

          dt[url] = urlTmp.join("/");
          // console.log(dt[url]);
        }

        await db("hasilbaca").where("id", dt.id).update({
          foto_meter: dt["foto_meter"],
          foto_rumah: dt["foto_rumah"],
          video_meter: dt["video_meter"],
          fotometer_thumnail: dt["fotometer_thumnail"],
        });

        let persen = 100;
        if (dt.pakai1) {
          if (dt.pakai1 != 0) {
            persen = ((pakaiskrg - dt.pakai1) / dt.pakai1) * 100;
          }
          if (isNaN(persen)) {
            persen = 100;
          }
        }

        await db("hasilbaca")
          .where({ id: dt.id })
          .where({ periode: prd })
          .update({
            kelainan_id: 46,
            kelainan: "Baca Mandiri",
            stanskrg: stanskrg,
            pakaiskrg: pakaiskrg,
            datalapangan: stanskrg,
            persen: persen,
            sudahbaca: 1,
            flagreq_bc_ulang: 0,
            waktubaca: new Date(),
            waktuupload: new Date(),
          });

        const flaghitungUlang = await hitungUlang(
          pakaiskrg,
          dt.gol_id,
          dt.id,
          dt.diameter_id,
          prd,
        );

        if (flaghitungUlang == 0) {
          return res.status(422).json({
            success: false,
            message: "Gagal Hitung Rekening",
          });
        }

        if (err instanceof multer.MulterError) {
          return res.status(422).json({
            success: false,
            message: err.message,
          });
        } else if (err) {
          console.error(err); // Log the complete error object, including the stack trace
          return res.status(400).json({
            success: false,
            message:
              "Error occurred during file upload. Check the server logs for details.",
          });
        }

        return res.status(200).json({
          success: true,
          message: "Success update",
        });
      } catch (error) {
        console.error(error.message);
        next(error);
      }
    });
  }

  static async delete(req, res, next) {
    try {
      const id = req.params.id;

      const data = await db("hasilbaca").select("*").where("id", id).first();

      if (!data) {
        return res.status(404).json({
          success: false,
          message: "Data not found",
        });
      }

      await db("hasilbaca").where("id", id).del();

      return res.status(200).json({
        success: true,
        message: "Success delete",
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }
};
