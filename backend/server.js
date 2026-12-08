const express = require("express");
const sql = require("mssql/msnodesqlv8");
const cors = require("cors");
const { json } = require("body-parser");
const port = 3000;
const app = express();
app.use(cors());
app.use(express.json());
const dbConfig = {
  connectionString:
    "Driver={ODBC Driver 17 for SQL Server};Server=localhost;Database=UserDB;Trusted_Connection=yes;",
  server: "localhost",
  database: "UserDB",
  driver: "msnodesqlv8",
  options: {
    trustedConnection: true,
  },
};
app.post("/api/GetUsers", async (req, res) => {
  const { Email, MatKhau } = req.body;
  try {
    const pool = await sql.connect(dbConfig);
    const data = await pool
      .request()
      .input("Email", sql.VarChar, Email)
      .input("MatKhau", sql.VarChar, MatKhau)
      .query("Select * from Users where Email = @Email and MatKhau = @MatKhau");
    res.json(data.recordset);
  } catch (e) {
    console.error(e);
    res.status(500).send(e.message);
  }
});
app.post("/api/InsertUsers", async (req, res) => {
  const { HoTen, GioiTinh, NgaySinh, Email, MatKhau } = req.body;

  try {
    const pool = await sql.connect(dbConfig);
    await pool
      .request()
      .input("HoTen", sql.NVarChar, HoTen)
      .input("GioiTinh", sql.Bit, GioiTinh)
      .input("NgaySinh", sql.Date, NgaySinh)
      .input("Email", sql.VarChar, Email)
      .input("MatKhau", sql.VarChar, MatKhau)
      .query(
        "Insert into Users values (@HoTen,@GioiTinh,@NgaySinh,@Email,@MatKhau)",
      );
    res.status(200).json({ message: "Success" });
  } catch (e) {
    console.error(e);
    res.status(500).send(e.message);
  }
});
app.delete("/api/users/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const pool = await sql.connect(dbConfig);
    await pool
      .request()
      .input("id", sql.NVarChar, id)
      .query("Delete from Users where id = @id");
  } catch (e) {
    console.error(e);
    res.status(500).send(e.message);
  }
});
app.put(`/api/users/:id`, async (req, res) => {
  const { id } = req.params;
  const { Email, Pass } = req.body;
  try {
    const pool = await sql.connect(dbConfig);
    await pool
      .request()
      .input("id", sql.NVarChar, id)
      .input("Email", sql.NVarChar, Email)
      .input("Pass", sql.NVarChar, Pass)
      .query("Update Users set Email = @Email,Pass = @Pass where id = @id");
  } catch (e) {
    console.error(e);
    res.status(500).send(e.message);
  }
});
app.listen(port);
