import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const machines = [
    { id: 1, name: "High-Precision Laser Cutter", status: "operating", temperature: 42.5, processedParts: 1420 },
    { id: 2, name: "Automated Hydraulic Press", status: "maintenance", temperature: 21.0, processedParts: 890 },
    { id: 3, name: "Robotic Welding Arm", status: "alert", temperature: 78.3, processedParts: 2311 }
];

app.get('/api/machines', (req, res) => {
  res.json({
    plant: "Main Facility - Sheet Metal Sector",
    timestamp: new Date(),
    machineryData: machines
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Industrial API running at http://localhost:${PORT}`);
});