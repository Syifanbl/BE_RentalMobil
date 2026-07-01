import { Kriteria, Alternatif } from "./saw.js";

export const hitungWP = (alternatifs: Alternatif[], kriterias: Kriteria[]) => {
    return alternatifs.map(alt => {
        const s = kriterias.reduce((acc, k) => {
            
            const val = alt.kriteriaValues.find((v: any) => v.kriteria_id === k.id)?.value || 0;
            const bobot = k.tipe === 'Benefit' ? k.bobot : -k.bobot;
            return acc * Math.pow(val, bobot);
        }, 1);
        return { id: alt.id, s };
    });
};