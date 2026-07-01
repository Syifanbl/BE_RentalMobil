import express from 'express';
import dotenv from 'dotenv';
import rekomendasiRoute from "./routes/rekomendasiRoute.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/rekomendasi", rekomendasiRoute);

// Main Route
app.get('/', (req, res) => {
  res.json({ message: "Backend Rental Mobil Berhasil Dijalankan!" });
});

app.listen(PORT, () => {
  console.log(`Server berjalan lancar di http://localhost:${PORT}`);
});