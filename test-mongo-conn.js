const mongoose = require("mongoose");

const URL = process.env.DB_URL;

mongoose.connect(URL)
  .then(() => {
    console.log("✔ Conectado a Mongo correctamente!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("❌ Error de conexión:", err);
    process.exit(1);
  });
