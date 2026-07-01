// src/controllers/mobilController.ts
import { db } from"../lib/db.js";
import { Request, Response } from "express";

export const getAllMobil = async (req: Request, res: Response) => {
    const mobils = await db.mobil.findMany();
    res.json(mobils);
};

export const createMobil = async (req: Request, res: Response) => {
    // Pastikan data yang masuk di-parse ke tipe yang benar
    const { nama, harga_sewa, tenant_id, tipe_kendaraan_id, no_pol, no_wa } = req.body;

    try {
        const newMobil = await db.mobil.create({
            data: {
                nama,
                no_pol,
                no_wa,
                harga_sewa: Number(harga_sewa), // Pastikan angka
                tenant: { connect: { id: Number(tenant_id) } }, // Gunakan format relasi
                tipe: { connect: { id: Number(tipe_kendaraan_id) } } // Gunakan format relasi
            }
        });
        res.json(newMobil);
    } catch (error) {
        res.status(400).json({ error: "Gagal membuat data mobil", details: error });
    }
};