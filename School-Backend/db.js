const sql = require("mssql/msnodesqlv8");

const config = {
  server: "DESKTOP-0R1P7PT\\SQLEXPRESS",
  database: "SchoolManagement",
  driver: "msnodesqlv8",
  options: {
    trustedConnection: true,
    trustServerCertificate: true,
  },
};

sql.connect(config)
  .then(() => console.log("Connected to SQL Server"))
  .catch(err => console.log(err));

module.exports = sql;