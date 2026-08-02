import { Router } from 'express';
import { createLead, listLeads } from '../controllers/leads.controller';

const router = Router();

router.post('/', createLead);
router.get('/', listLeads);

export default router;
