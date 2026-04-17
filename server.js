require('dotenv').config();
const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');

const databaseUrl = process.env.DATABASE_URL || 'file:./dev.db';
console.log('Connecting to database:', databaseUrl);

const adapter = new PrismaBetterSqlite3({
  url: databaseUrl,
});
const prisma = new PrismaClient({ adapter });
const app = express();

app.use(express.json());

// Partners endpoints
app.get('/partners', async (req, res) => {
  const partners = await prisma.partner.findMany();
  res.json(partners);
});

app.get('/partners/:id', async (req, res) => {
  const partner = await prisma.partner.findUnique({
    where: { id: Number(req.params.id) },
    include: { phones: true }
  });
  res.json(partner);
});

app.post('/partners', async (req, res) => {
  const partner = await prisma.partner.create({
    data: req.body
  });
  res.json(partner);
});

// Phones endpoints
app.get('/phones', async (req, res) => {
  const phones = await prisma.phone.findMany({
    include: { partner: true }
  });
  res.json(phones);
});

app.get('/phones/:id', async (req, res) => {
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});