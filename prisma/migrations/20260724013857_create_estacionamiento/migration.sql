/*
  Warnings:

  - A unique constraint covering the columns `[usuarioid]` on the table `Usuario` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `usuarioid` to the `Usuario` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipo` to the `Vehiculo` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Vehiculo" DROP CONSTRAINT "Vehiculo_usuarioId_fkey";

-- AlterTable
ALTER TABLE "Usuario" ADD COLUMN     "usuarioid" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Vehiculo" ADD COLUMN     "tipo" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "Estacionamiento" (
    "id" SERIAL NOT NULL,
    "parqueaderoId" INTEGER NOT NULL,
    "vehiculoId" INTEGER NOT NULL,
    "horaEntrada" TIMESTAMP(3) NOT NULL,
    "horaSalida" TIMESTAMP(3),
    "estado" TEXT NOT NULL DEFAULT 'OCUPADO',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Estacionamiento_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_usuarioid_key" ON "Usuario"("usuarioid");

-- AddForeignKey
ALTER TABLE "Vehiculo" ADD CONSTRAINT "Vehiculo_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Estacionamiento" ADD CONSTRAINT "Estacionamiento_parqueaderoId_fkey" FOREIGN KEY ("parqueaderoId") REFERENCES "Parqueadero"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Estacionamiento" ADD CONSTRAINT "Estacionamiento_vehiculoId_fkey" FOREIGN KEY ("vehiculoId") REFERENCES "Vehiculo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
