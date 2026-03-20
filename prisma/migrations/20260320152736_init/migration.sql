-- CreateTable
CREATE TABLE "Liga" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "sistema" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Equipo" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "abreviatura" TEXT NOT NULL,
    "ligaId" INTEGER NOT NULL,
    "logoUrl" TEXT,
    "presidente" TEXT,
    "delegado" TEXT,
    "telefonoDelegado" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Equipo_ligaId_fkey" FOREIGN KEY ("ligaId") REFERENCES "Liga" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Jugador" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombreCompleto" TEXT NOT NULL,
    "documento" TEXT NOT NULL,
    "fechaNacimiento" TEXT,
    "posicion" TEXT,
    "eps" TEXT,
    "pagoMetodo" TEXT,
    "equipoId" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Jugador_equipoId_fkey" FOREIGN KEY ("equipoId") REFERENCES "Equipo" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "FixturePartido" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "ligaId" INTEGER NOT NULL,
    "equipoLocalId" INTEGER NOT NULL,
    "equipoVisitanteId" INTEGER NOT NULL,
    "fecha" DATETIME NOT NULL,
    "golesLocal" INTEGER,
    "golesVisitante" INTEGER,
    "estado" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "FixturePartido_ligaId_fkey" FOREIGN KEY ("ligaId") REFERENCES "Liga" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "FixturePartido_equipoLocalId_fkey" FOREIGN KEY ("equipoLocalId") REFERENCES "Equipo" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "FixturePartido_equipoVisitanteId_fkey" FOREIGN KEY ("equipoVisitanteId") REFERENCES "Equipo" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "TablaPosiciones" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "ligaId" INTEGER NOT NULL,
    "equipoId" INTEGER NOT NULL,
    "partidosJugados" INTEGER NOT NULL DEFAULT 0,
    "ganados" INTEGER NOT NULL DEFAULT 0,
    "empatados" INTEGER NOT NULL DEFAULT 0,
    "perdidos" INTEGER NOT NULL DEFAULT 0,
    "golesFavor" INTEGER NOT NULL DEFAULT 0,
    "golesContra" INTEGER NOT NULL DEFAULT 0,
    "puntos" INTEGER NOT NULL DEFAULT 0,
    "actualizadoEn" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "TablaPosiciones_ligaId_fkey" FOREIGN KEY ("ligaId") REFERENCES "Liga" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "TablaPosiciones_equipoId_fkey" FOREIGN KEY ("equipoId") REFERENCES "Equipo" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Jugador_documento_key" ON "Jugador"("documento");

-- CreateIndex
CREATE UNIQUE INDEX "TablaPosiciones_ligaId_equipoId_key" ON "TablaPosiciones"("ligaId", "equipoId");
