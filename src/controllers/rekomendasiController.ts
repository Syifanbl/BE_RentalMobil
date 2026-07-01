import { Request, Response } from "express";
import { db } from "../lib/db.js";
import { hitungSAW, Alternatif, Kriteria } from "../services/saw.js";

export const getRekomendasi = async (req: Request, res: Response) => {
    // 1. Ambil data kriteria dari DB
    const rawKriteria = await db.kriteria.findMany();
    const kriterias: Kriteria[] = rawKriteria.map((k: any) => ({
        ...k,
        tipe: k.tipe as 'Benefit' | 'Cost'
    }));

    // 2. Ambil TENANT karena di skema kriteriaValues ada di Tenant
    const rawTenants = await db.tenant.findMany({ 
        include: { kriteriaValues: true } 
    });

    // 3. Mapping data ke Alternatif
    const alternatifs: Alternatif[] = rawTenants.map((t: any) => ({
        id: t.id,
        kriteriaValues: t.kriteriaValues.map((kv: any) => ({
            kriteria_id: kv.kriteria_id,
            value: kv.value
        }))
    }));

    // 4. Hitung SAW
    const hasil = hitungSAW(alternatifs, kriterias);
    
    res.json(hasil.sort((a, b) => b.skor - a.skor));
};