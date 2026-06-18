import asyncHandler from "../shared/asyncHandler.js";
import { createUnitService, getUnitsService } from "../services/unit.service.js";

export const createUnit = asyncHandler(async (req, res) => {
  const unit = await createUnitService(req.body);
  res.status(201).json({
    success: true,
    data: unit,
  });
});

export const getUnits = asyncHandler(async (req, res) => {
  const units = await getUnitsService();
  res.json({
    success: true,
    data: units,
  });
});
