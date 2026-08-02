import { NextFunction, Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { leadSchema } from '../schemas/lead.schema';

const whatsappNumbers = (process.env.WHATSAPP_NUMBERS || '')
  .split(',')
  .map((n) => n.trim())
  .filter(Boolean);

let cursor = 0;
const nextNumber = () => {
  if (whatsappNumbers.length === 0) return null;
  const number = whatsappNumbers[cursor % whatsappNumbers.length];
  cursor += 1;
  return number;
};

export const createLead = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = leadSchema.parse(req.body);
    const lead = await prisma.lead.create({ data });

    let vehicleLabel = '';
    if (data.vehicleId) {
      const vehicle = await prisma.vehicle.findUnique({ where: { id: data.vehicleId } });
      if (vehicle) vehicleLabel = ` no ${vehicle.make} ${vehicle.model}`;
    }

    const number = nextNumber();
    if (!number) {
      return res.status(201).json({
        lead,
        whatsappLink: null,
        message: 'Lead salvo, mas nenhum número de WhatsApp está configurado (WHATSAPP_NUMBERS).',
      });
    }

    const text = encodeURIComponent(`Olá! Meu nome é ${data.name} e tenho interesse${vehicleLabel}.`);
    res.status(201).json({ lead, whatsappLink: `https://wa.me/${number}?text=${text}` });
  } catch (err) {
    next(err);
  }
};

export const listLeads = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: 'desc' },
      include: { vehicle: true },
    });
    res.json(leads);
  } catch (err) {
    next(err);
  }
};
