export interface InsulinProduct {
    id: string;
    brandName: string;
    genericName?: string;
}

export interface InsulinGroup {
    id: string;
    categoryName: string;
    items: InsulinProduct[];
}

export const INSULIN_GROUPS: InsulinGroup[] = [

    {
        id: "rapid-analogues",
        categoryName: "RAPID-ACTING",
        items: [
            { id: "apidra", brandName: "Apidra", genericName: "Insulin Glulisine" },
            { id: "humalog", brandName: "Humalog", genericName: "Insulin Lispro" },
            { id: "novorapid", brandName: "NovoRapid", genericName: "Insulin Aspart" },
            { id: "fiasp", brandName: "Fiasp", genericName: "Insulin Aspart" }
        ]
    },
    {
        id: "long-analogues",
        categoryName: "LONG-ACTING",
        items: [
            { id: "abasaglar", brandName: "Abasaglar", genericName: "Insulin Glargine" },
            { id: "semglee", brandName: "Semglee", genericName: "Insulin Glargine" },
            { id: "lantus", brandName: "Lantus", genericName: "Insulin Glargine" },
            { id: "toujeo", brandName: "Toujeo", genericName: "Insulin Glargine" },
            { id: "levemir", brandName: "Levemir", genericName: "Insulin Detemir" },
            { id: "tresiba", brandName: "Tresiba", genericName: "Insulin degludec" }
        ]
    },
    {
        id: "intermediate",
        categoryName: "INTERMEDIATE",
        items: [
            { id: "insuman-basal", brandName: "Insuman Basal", genericName: "Isophane Insulin" },
            { id: "insulatard", brandName: "Insulatard", genericName: "Isophane Insulin" },
            { id: "humulin-i", brandName: "Humulin I", genericName: "Isophane Insulin" },
            { id: "hypurin-bovine-iso", brandName: "Hypurin Bovine Isophane", genericName: "Isophane Insulin" },
            { id: "hypurin-porcine-iso", brandName: "Hypurin Porcine Isophane", genericName: "Isophane Insulin" },
            { id: "hypurin-bovine-lente", brandName: "Hypurin Bovine Lente", genericName: "Insulin Zinc suspension" }
        ]
    },
    {
        id: "soluble",
        categoryName: "SOLUBLE",
        items: [
            { id: "actrapid", brandName: "Actrapid" },
            { id: "humulin-s", brandName: "Humulin S" },
            { id: "insuman-rapid", brandName: "Insuman Rapid" },
            { id: "hypurin-bovine-neutral", brandName: "Hypurin Bovine Neutral" },
            { id: "hypurin-porcine-neutral", brandName: "Hypurin Porcine Neutral" }
        ]
    },
    {
        id: "biphasic",
        categoryName: "BIPHASIC",
        items: [
            { id: "humulin-m3", brandName: "Humulin M3", genericName: "Biphasic Isophane Insulin" },
            { id: "insuman-comb-25", brandName: "Insuman Comb 25", genericName: "Biphasic Isophane Insulin" },
            { id: "insuman-comb-15", brandName: "Insuman Comb 15", genericName: "Biphasic Isophane Insulin" },
            { id: "insuman-comb-50", brandName: "Insuman Comb 50", genericName: "Biphasic Isophane Insulin" },
            { id: "humalog-mix25", brandName: "Humalog Mix25", genericName: "Biphasic Insulin Lispro" },
            { id: "humalog-mix50", brandName: "Humalog Mix50", genericName: "Biphasic Insulin Lispro" },
            { id: "hypurin-porcine-mix", brandName: "Hypurin Porcine 30/70 Mix", genericName: "Biphasic Isophane Insulin" },
            { id: "novomix-30", brandName: "NovoMix 30", genericName: "Biphasic Insulin Aspart" }
        ]
    },
];
