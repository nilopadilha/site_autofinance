import { NextFunction, Request, Response } from 'express';
import { Prisma, VehicleStatus } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { createVehicleSchema, updateVehicleSchema } from '../schemas/vehicle.schema';

const toPublicUrl = (req: Request, filename: string) => `${req.protocol}://${req.get('host')}/uploads/${filename}`;

export const listVehicles = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { make, bodyType, status, q, maxPrice } = req.query;
    const where: Prisma.VehicleWhereInput = {};

    if (make) where.make = String(make);
    if (bodyType) where.bodyType = String(bodyType);
    if (status) where.status = String(status) as VehicleStatus;
    if (maxPrice) where.price = { lte: Number(maxPrice) };
    if (q) {
      where.OR = [
        { make: { contains: String(q), mode: 'insensitive' } },
        { model: { contains: String(q), mode: 'insensitive' } },
      ];
    }

    const vehicles = await prisma.vehicle.findMany({ where, orderBy: { createdAt: 'desc' } });
    res.json(vehicles);
  } catch (err) {
    next(err);
  }
};

export const getVehicle = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const vehicle = await prisma.vehicle.findUnique({ where: { id: req.params.id } });
    if (!vehicle) return res.status(404).json({ message: 'Veículo não encontrado.' });
    res.json(vehicle);
  } catch (err) {
    next(err);
  }
};

export const createVehicle = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = createVehicleSchema.parse(req.body);
    const files = (req.files as Express.Multer.File[]) || [];

    if (files.length === 0) {
      return res.status(400).json({ message: 'Envie ao menos uma imagem do veículo.' });
    }

    const images = files.map((f) => toPublicUrl(req, f.filename));
    const vehicle = await prisma.vehicle.create({ data: { ...data, images } });
    res.status(201).json(vehicle);
  } catch (err) {
    next(err);
  }
};

export const updateVehicle = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = updateVehicleSchema.parse(req.body);
    const files = (req.files as Express.Multer.File[]) || [];

    const updateData: Prisma.VehicleUpdateInput = { ...data };
    if (files.length > 0) {
      updateData.images = files.map((f) => toPublicUrl(req, f.filename));
    }

    const vehicle = await prisma.vehicle.update({ where: { id: req.params.id }, data: updateData });
    res.json(vehicle);
  } catch (err) {
    next(err);
  }
};

export const deleteVehicle = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.vehicle.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
