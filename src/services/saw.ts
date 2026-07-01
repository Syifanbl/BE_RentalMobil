export interface Kriteria {
    id: number;
    bobot: number;
    tipe: 'Benefit' | 'Cost';
}

export interface Alternatif {
    id: number;
    kriteriaValues: { kriteria_id: number; value: number }[];
}

export const hitungSAW = (alternatifs: Alternatif[], kriterias: Kriteria[]) => {
    const maxMin = kriterias.map(k => ({
        kriteria_id: k.id,
        max: Math.max(...alternatifs.map(a => a.kriteriaValues.find(v => v.kriteria_id === k.id)?.value || 0)),
        min: Math.min(...alternatifs.map(a => a.kriteriaValues.find(v => v.kriteria_id === k.id)?.value || 0))
    }));

    return alternatifs.map(alt => {
        const skor = kriterias.reduce((acc, k) => {
            const val = alt.kriteriaValues.find(v => v.kriteria_id === k.id)?.value || 0;
            const mm = maxMin.find(m => m.kriteria_id === k.id)!;
            const normalized = k.tipe === 'Benefit' ? val / mm.max : mm.min / val;
            return acc + (normalized * k.bobot);
        }, 0);
        return { id: alt.id, skor };
    });
};