import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper function to read JSON files safely
const readJsonFile = (filePath: string, fallback: any) => {
  try {
    const fullPath = path.join(process.cwd(), filePath);
    if (fs.existsSync(fullPath)) {
      const data = fs.readFileSync(fullPath, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
  }
  return fallback;
};

// Helper function to write JSON files safely
const writeJsonFile = (filePath: string, data: any) => {
  try {
    const fullPath = path.join(process.cwd(), filePath);
    const dir = path.dirname(fullPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(fullPath, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error(`Error writing ${filePath}:`, err);
  }
};

// =====================================
// API ENDPOINTS
// =====================================

// 1. Services
app.get("/api/servicios", (req, res) => {
  const servicios = readJsonFile("/server/data/servicios.json", []);
  res.json(servicios);
});

// 2. Professionals
app.get("/api/profesionales", (req, res) => {
  const profesionales = readJsonFile("/server/data/profesionales.json", []);
  res.json(profesionales);
});

// 3. User Profile
app.get("/api/usuario", (req, res) => {
  const usuario = readJsonFile("/server/data/usuarios.json", {
    id: "usr-100",
    name: "Sofía Benítez",
    email: "sofia.benitez@example.com",
    phone: "+593 99 234 5678",
    address: "Av. de los Granados N34-12 y Cumbayá",
    addressReference: "Edificio Alambra, Apto 4B",
    glowPoints: 240,
    wishlistIds: ["srv-1", "srv-3", "srv-5"]
  });
  res.json(usuario);
});

app.put("/api/usuario", (req, res) => {
  const usuario = readJsonFile("/server/data/usuarios.json", {});
  const updated = { ...usuario, ...req.body };
  writeJsonFile("/server/data/usuarios.json", updated);
  res.json(updated);
});

// 4. Bookings / Reservas
app.get("/api/reservas", (req, res) => {
  const reservas = readJsonFile("/server/data/reservas.json", []);
  res.json(reservas);
});

app.post("/api/reservas", (req, res) => {
  const reservas = readJsonFile("/server/data/reservas.json", []);
  const newBooking = req.body;
  newBooking.id = `BK-${Math.floor(1000 + Math.random() * 9000)}`;
  newBooking.createdAt = new Date().toISOString();
  
  // Status history initialization
  newBooking.statusHistory = [
    {
      status: newBooking.status || 'recibida',
      timestamp: new Date().toLocaleString("es-EC"),
      note: "Reserva recibida con éxito"
    }
  ];

  reservas.unshift(newBooking);
  writeJsonFile("/server/data/reservas.json", reservas);

  // Update user glow points
  if (newBooking.pointsEarned && newBooking.pointsEarned > 0) {
    const usuario = readJsonFile("/server/data/usuarios.json", {});
    usuario.glowPoints = (usuario.glowPoints || 0) + newBooking.pointsEarned;
    writeJsonFile("/server/data/usuarios.json", usuario);

    // Register point transaction
    const puntos = readJsonFile("/server/data/puntos.json", []);
    puntos.unshift({
      id: `pts-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
      points: newBooking.pointsEarned,
      type: "earn",
      description: `Puntos ganados por reserva ${newBooking.id}`
    });
    writeJsonFile("/server/data/puntos.json", puntos);
  }

  res.status(201).json(newBooking);
});

// Update booking status (Used by professional panel / simulation)
app.put("/api/reservas/:id/status", (req, res) => {
  const { id } = req.params;
  const { status, note, estimatedArrivalMinutes } = req.body;
  
  const reservas = readJsonFile("/server/data/reservas.json", []);
  const index = reservas.findIndex((b: any) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Reserva no encontrada" });
  }

  reservas[index].status = status;
  if (estimatedArrivalMinutes !== undefined) {
    reservas[index].estimatedArrivalMinutes = estimatedArrivalMinutes;
  }

  if (!reservas[index].statusHistory) {
    reservas[index].statusHistory = [];
  }

  reservas[index].statusHistory.push({
    status,
    timestamp: new Date().toLocaleString("es-EC"),
    note: note || `Estado actualizado a ${status}`
  });

  writeJsonFile("/server/data/reservas.json", reservas);
  res.json(reservas[index]);
});

// 5. Points & GlowPoints Wheel
app.get("/api/puntos", (req, res) => {
  const puntos = readJsonFile("/server/data/puntos.json", []);
  const usuario = readJsonFile("/server/data/usuarios.json", { glowPoints: 240 });
  res.json({
    glowPoints: usuario.glowPoints || 240,
    history: puntos
  });
});

app.post("/api/puntos/canjear", (req, res) => {
  const { prizeTitle, pointsCost } = req.body;
  const usuario = readJsonFile("/server/data/usuarios.json", { glowPoints: 240 });

  if ((usuario.glowPoints || 0) < pointsCost) {
    return res.status(400).json({ error: "Puntos insuficientes para canjear" });
  }

  usuario.glowPoints = usuario.glowPoints - pointsCost;
  writeJsonFile("/server/data/usuarios.json", usuario);

  const puntos = readJsonFile("/server/data/puntos.json", []);
  const newTx = {
    id: `pts-${Date.now()}`,
    date: new Date().toISOString().split("T")[0],
    points: -pointsCost,
    type: "redeem",
    description: `Canje de premio en Ruleta GlowPoints: ${prizeTitle}`
  };
  puntos.unshift(newTx);
  writeJsonFile("/server/data/puntos.json", puntos);

  res.json({ success: true, remainingPoints: usuario.glowPoints, transaction: newTx });
});

// 6. Wishlist Toggle
app.post("/api/favoritos/toggle", (req, res) => {
  const { serviceId } = req.body;
  const usuario = readJsonFile("/server/data/usuarios.json", { wishlistIds: [] });

  let wishlistIds: string[] = usuario.wishlistIds || [];
  if (wishlistIds.includes(serviceId)) {
    wishlistIds = wishlistIds.filter((id: string) => id !== serviceId);
  } else {
    wishlistIds.push(serviceId);
  }

  usuario.wishlistIds = wishlistIds;
  writeJsonFile("/server/data/usuarios.json", usuario);

  res.json({ wishlistIds });
});

// =====================================
// VITE / STATIC MIDDLEWARE SETUP
// =====================================

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`GlowHome server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
