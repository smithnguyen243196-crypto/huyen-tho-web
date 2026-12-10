export type Product = {
  id: string;
  name: string;
  price: number | null;
  images: string[];
  usage: string;
  productType: string | null;
  detailTypes: string[];
  /** Nhóm nhỏ (tab con): đối tượng gây hại, bệnh, dạng thuốc, công dụng phân bón. */
  subTypes: string[];
  /** Phân bón: cây trồng phù hợp. */
  cropTypes: string[];
  crops: string[];
  usageStages: string[];
  distributor: string | null;
  priority: string | null;
  managementLevel: string | null;
  volumes: string[];
  code: string | null;
  kiotCode: string | null;
  stamped: boolean;
  activeIngredient: string;
  shortDesc: string;
  strengths: string;
  techNotes: string;
  manufacturer: string;
  origin: string;
  regNo: string;
};

export type GrowthStage = {
  id: string;
  name: string;
  crop: string;
  order: number;
  nssStart: number | null;
  nssEnd: number | null;
  goal: string;
  image: string | null;
  processItemIds: string[];
};

export type ProcessItem = {
  id: string;
  name: string;
  interventionType: string | null;
  dosage: string;
  usageTiming: string;
  note: string;
  orderInStage: number | null;
  recommendedProductIds: string[];
};

export type CompanyProcess = {
  id: string;
  name: string;
  company: string;
  crops: string[];
  productIds: string[];
  processItemIds: string[];
};
