import { Router } from 'express';
import { upload } from '../middleware/upload';
import {
  createVehicle,
  deleteVehicle,
  getVehicle,
  listVehicles,
  updateVehicle,
} from '../controllers/vehicles.controller';

const router = Router();

router.get('/', listVehicles);
router.get('/:id', getVehicle);
router.post('/', upload.array('images', 10), createVehicle);
router.put('/:id', upload.array('images', 10), updateVehicle);
router.delete('/:id', deleteVehicle);

export default router;
