import { Address } from "../models/Address.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listAddresses = asyncHandler(async (req, res) => {
  const addresses = await Address.find({ user: req.user._id })
    .sort({ isDefault: -1, createdAt: -1 })
    .lean();
  return res.json({ addresses });
});

export const createAddress = asyncHandler(async (req, res) => {
  const data = req.validatedBody;
  if (data.isDefault) {
    await Address.updateMany({ user: req.user._id }, { isDefault: false });
  }
  const address = await Address.create({ ...data, user: req.user._id });
  return res.status(201).json({ address });
});

export const updateAddress = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const data = req.validatedBody;
  const address = await Address.findOne({ _id: id, user: req.user._id });
  if (!address) return res.status(404).json({ error: "Address not found." });

  if (data.isDefault) {
    await Address.updateMany({ user: req.user._id }, { isDefault: false });
  }
  Object.assign(address, data);
  await address.save();
  return res.json({ address });
});

export const deleteAddress = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await Address.findOneAndDelete({ _id: id, user: req.user._id });
  if (!deleted) return res.status(404).json({ error: "Address not found." });
  return res.json({ message: "Address deleted." });
});
