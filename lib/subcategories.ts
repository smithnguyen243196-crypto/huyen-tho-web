/**
 * Chia nhóm nhỏ (tab con) cho sản phẩm, tự suy ra từ tên, hoạt chất và phạm vi sử dụng theo nhãn.
 * - Ốc: dạng gói / dạng chai / ốc mồi
 * - Cỏ: khai hoang / diệt mầm / cỏ vườn cây / cỏ chọn lọc (lúa)
 * - Sâu: theo đối tượng gây hại
 * - Bệnh: theo bệnh (đạo ôn, khô vằn...)
 * - Phân bón: theo cây trồng (lúa / cây ăn trái / rau màu) và theo công dụng
 * Sản phẩm chưa gắn "Phân Loại" trong Notion thì đoán nhóm chính theo hoạt chất.
 */

export type ProductText = {
  name: string;
  activeIngredient: string;
  usage: string;
  shortDesc: string;
  productType: string | null;
  detailTypes: string[];
};

export type Classified = {
  /** Nhóm chính (trùng tên với các nhóm đang dùng: "Thuốc Trừ Ốc", "Phân Bón"...). */
  group: string | null;
  /** Nhóm nhỏ theo đối tượng / dạng / công dụng. Một sản phẩm có thể thuộc nhiều nhóm nhỏ. */
  subTypes: string[];
  /** Riêng phân bón: cây trồng phù hợp. */
  cropTypes: string[];
};

function norm(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

type Rule = { name: string; text?: RegExp; ai?: RegExp };

/** Kiểm tra theo chữ (đã bỏ dấu) trong tên + phạm vi sử dụng, hoặc theo hoạt chất. */
function match(rules: Rule[], text: string, ai: string): string[] {
  return rules.filter((r) => (r.text && r.text.test(text)) || (r.ai && r.ai.test(ai))).map((r) => r.name);
}

// ---------- Nhóm chính khi Notion chưa phân loại ----------
const AI_HERBICIDE =
  /glyphosate|glufosinate|paraquat|diquat|pretilachlor|butachlor|pendimethalin|oxadiazon|bispyribac|cyhalofop|fenoxaprop|penoxsulam|quinclorac|propanil|bensulfuron|pyrazosulfuron|metsulfuron|2,4[- ]?d|mcpa|florpyrauxifen|atrazine|ametryn|mesotrione|nicosulfuron|haloxyfop|clethodim|quizalofop|oxyfluorfen|indaziflam|triafamone|fluroxypyr|bentazone|bentazon/;
const AI_MOLLUSCICIDE = /niclosamide|metaldehyde|saponin|clodinafop/;
const AI_INSECTICIDE =
  /emamectin|abamectin|chlorantraniliprole|indoxacarb|fipronil|cartap|lufenuron|chlorfenapyr|spinetoram|spinosad|flubendiamide|cypermethrin|cyhalothrin|deltamethrin|profenofos|chlorpyrifos|pymetrozine|dinotefuran|imidacloprid|thiamethoxam|nitenpyram|buprofezin|clothianidin|acetamiprid|sulfoxaflor|pyridaben|hexythiazox|propargite|fenpyroximate|spirodiclofen|spirotetramat|fosthiazate|ethoprophos|cadusafos|diafenthiuron|matrine|rotenone|azadirachtin|beauveria|metarhizium|bacillus thuringiensis|fenobucarb|isoprocarb|quinalphos|dimethoate|thiosultap|bifenthrin|permethrin|etofenprox|novaluron|methoxyfenozide|tolfenpyrad|cyantraniliprole|flonicamid|afidopyropen|pyriproxyfen|chlorfluazuron|teflubenzuron|petroleum|dau khoang|mineral oil|isocycloseram|triflumezopyrim|phoxim|fenvalerate|cartap/;
const AI_FUNGICIDE =
  /tricyclazole|isoprothiolane|fenoxanil|kasugamycin|hexaconazole|validamycin|thifluzamide|pencycuron|difenoconazole|propiconazole|tebuconazole|azoxystrobin|trifloxystrobin|pyraclostrobin|picoxystrobin|kresoxim|mancozeb|propineb|metiram|zineb|chlorothalonil|carbendazim|thiophanate|metalaxyl|fosetyl|dimethomorph|cymoxanil|mandipropamid|phosphorous|phosphonate|copper|dong oxychloride|cuprous|bismerthiazol|oxolinic|streptomycin|bronopol|thiodiazole|ningnanmycin|sulfur|luu huynh|iprodione|fludioxonil|prochloraz|epoxiconazole|flutriafol|tetraconazole|cyproconazole|fluopyram|fluxapyroxad|boscalid|chitosan|trichoderma|oxine|ethaboxam|fluazinam|famoxadone|zinc thiazole|polyoxin|eugenol|gentamicin|oxytetracycline|ziram|thiram/;
const AI_RODENTICIDE = /brodifacoum|bromadiolone|coumatetralyl|flocoumafen|zinc phosphide|warfarin/;

function guessGroup(text: string, ai: string): string | null {
  if (AI_RODENTICIDE.test(ai) || /\bchuot\b/.test(text)) return "Thuốc diệt chuột";
  if (AI_MOLLUSCICIDE.test(ai) || /\boc buou|tru oc|diet oc\b/.test(text)) return "Thuốc Trừ Ốc";
  if (/phan huy|lua lon|ra rom|chaetomium|actinomyces|saccharomyces/.test(ai + " " + text)) return "Phân Bón";
  if (/trisiloxane|bam dinh|chat trai|chat ho tro/.test(ai + " " + text)) return "Chất Hỗ Trợ";
  if (AI_HERBICIDE.test(ai)) return "Thuốc Trừ Cỏ";
  if (AI_FUNGICIDE.test(ai) && !AI_INSECTICIDE.test(ai)) return "Thuốc Trừ Bệnh";
  if (AI_INSECTICIDE.test(ai) || /\b(ledan|padan)\b/.test(text)) return "Thuốc Trừ Sâu";
  if (/vi sinh|phan huy|lua lon|ra rom|bacillus|actinomyces|chaetomium|saccharomyces|humic|fulvic|amino|kali|lan |dam |n:|p2o5|k2o|trung vi luong|bo |canxi|silic|magie|kem|phan bon|brassinolide|polyphenol|kich thich/.test(ai + " " + text))
    return "Phân Bón";
  return null;
}

// ---------- Ốc ----------
function snailTypes(name: string): string[] {
  const n = norm(name);
  if (/moi|\d+\s*(gb|gr|rb|bb)\b|vien/.test(n)) return ["Ốc mồi"];
  if (/chai|lon|can|\d+\s*(ec|sc|sl|ew|me|od|se|cs|al)\b/.test(n)) return ["Dạng chai"];
  return ["Dạng gói"];
}

// ---------- Cỏ ----------
function herbTypes(text: string, ai: string): string[] {
  if (/glyphosate|paraquat|diquat/.test(ai) || /khai hoang|khong chon loc|dat trong|bo vung/.test(text)) return ["Khai hoang"];
  if (/glufosinate|indaziflam/.test(ai) || (/vuon|cay an trai|ca phe|cao su|ho tieu|sau rieng/.test(text) && !/\blua\b/.test(text)))
    return ["Cỏ vườn cây"];
  if (/pretilachlor|butachlor|pendimethalin|oxadiazon|oxyfluorfen/.test(ai) || /tien nay mam|diet mam|truoc khi co moc|co chua moc/.test(text))
    return ["Diệt mầm"];
  return ["Cỏ chọn lọc"];
}

// ---------- Sâu ----------
const INSECT_RULES: Rule[] = [
  {
    name: "Rầy, rệp, bọ trĩ",
    text: /ray|rep|bo tri|bu lach|bo phan|ruoi trang/,
    ai: /triflumezopyrim|pymetrozine|dinotefuran|imidacloprid|thiamethoxam|nitenpyram|buprofezin|clothianidin|acetamiprid|sulfoxaflor|flonicamid|afidopyropen|spirotetramat|isoprocarb|fenobucarb/,
  },
  {
    name: "Sâu cuốn lá, đục thân",
    text: /sau cuon la|sau duc|duc than|duc trai|duc buong|sau keo|sau to|sau an la|sau xanh|sau khoang|sau rom|sau ve bua|sau hai|sau non|sau mieng nhai|cac loai sau/,
    ai: /emamectin|abamectin|cypermethrin|cyhalothrin|deltamethrin|fenvalerate|profenofos|chlorpyrifos|fipronil|phoxim|metaflumizone|chlorantraniliprole|indoxacarb|cartap|thiosultap|lufenuron|chlorfenapyr|spinetoram|spinosad|flubendiamide|cyantraniliprole|methoxyfenozide|novaluron|chlorfluazuron|teflubenzuron|bacillus thuringiensis/,
  },
  {
    name: "Nhện đỏ, nhện gié",
    text: /nhen/,
    ai: /hexythiazox|propargite|pyridaben|fenpyroximate|spirodiclofen|etoxazole|bifenazate/,
  },
  {
    name: "Bọ xít, ruồi vàng, bọ cánh cứng",
    text: /bo xit|ruoi vang|ruoi duc|bo canh cung|bo ha|mot duc|bo dua|sung|xen toc|bo cau/,
  },
  {
    name: "Tuyến trùng, mối, côn trùng trong đất",
    text: /tuyen trung|con moi|moi hai|rep sap goc|bo hung|de dui|kien lua|kien hai|con kien|con trung trong dat|sau dat/,
    ai: /fosthiazate|ethoprophos|cadusafos|fluopyram/,
  },
];

// ---------- Bệnh ----------
const DISEASE_RULES: Rule[] = [
  { name: "Đạo ôn", text: /dao on|chay la lua|thoi co bong|cay co bong/, ai: /tricyclazole|isoprothiolane|fenoxanil|kasugamycin|trifloxystrobin/ },
  { name: "Khô vằn", text: /kho van|lo co re|nam hong/, ai: /validamycin|thifluzamide|pencycuron|hexaconazole|tebuconazole/ },
  { name: "Lem lép hạt, vàng lá", text: /lem lep|lep hat|vang la|thoi be|dom vong|than thu hat/, ai: /propiconazole|difenoconazole|tebuconazole|azoxystrobin/ },
  {
    name: "Bạc lá, vi khuẩn",
    text: /bac la|vi khuan|\bkhuan\b|thoi nhun|dom soc|loet|chay bia la|heo xanh/,
    ai: /bismerthiazol|oxolinic|streptomycin|bronopol|thiodiazole|zinc thiazole|gentamicin|oxytetracycline|ningnanmycin/,
  },
  { name: "Thán thư, đốm lá", text: /than thu|dom la|dom den|chet nhanh|ghe|seo|dom nau|dom mat cua|chay la/, ai: /mancozeb|propineb|metiram|chlorothalonil|pyraclostrobin|azoxystrobin|difenoconazole|ziram|thiram|carbendazim|thiophanate|prochloraz/ },
  {
    name: "Thối rễ, xì mủ, sương mai",
    text: /thoi re|xi mu|nut than|phytophthora|suong mai|moc suong|chet nhanh|thoi trai|heo ru|chet cay con|loet soc mieng cao|thoi goc|vang la thoi re/,
    ai: /metalaxyl|fosetyl|dimethomorph|cymoxanil|mandipropamid|phosphorous|phosphonate|ethaboxam|fluazinam/,
  },
  { name: "Phấn trắng, gỉ sắt", text: /phan trang|gi sat|ri sat|nam muoi|bo hong|mot den/ , ai: /sulfur|luu huynh/ },
];

// ---------- Phân bón ----------
const CROP_RULES: Rule[] = [
  { name: "Lúa", text: /\blua\b|de nhanh|lam dong|nuoi dong|tro deu|vo gao|chac hat/ },
  {
    name: "Cây ăn trái",
    text: /cay an trai|cay an qua|sau rieng|xoai|buoi|\bcam\b|chanh|nhan|chom chom|thanh long|\bmit\b|mang cut|\boi\b|vu sua|\bnho\b|ho tieu|\btieu\b|ca phe|dieu|cay lau nam|lon trai|nuoi trai|dau trai|ra hoa/,
  },
  { name: "Rau màu", text: /\brau\b|dua leo|dua hau|\bot\b|ca chua|\bbap\b|\bngo\b|dau xanh|dau nanh|dau phong|khoai|\bhanh\b|bap cai|cai xanh|\bbau\b|\bbi\b|muop|kho qua|hoa kieng|hoa mai|hoa lan|cay mau/ },
];

const FERT_RULES: Rule[] = [
  { name: "Ra rễ, cải tạo đất", text: /ra re|\bre\b|kich re|bo re|humic|fulvic|cai tao dat|ha phen|giai doc|vi sinh|trichoderma|huu co|phan huy|ra rom|lua lon/ },
  { name: "Đâm chồi, xanh lá", text: /dam choi|choi|xanh la|xanh cay|de nhanh|phat trien la|dam la|nuoi la|phan dam|giau dam|nitro|\bure\b|phuc hoi/ },
  { name: "Ra hoa, đậu trái", text: /ra hoa|tao mam hoa|phan hoa mam|kich hoa|dau trai|dau qua|chong rung hoa|\bbo\b|boron|bortrac|lan cao|nuoi hoa|hoa ra/ },
  { name: "Nuôi trái, lớn trái, chắc hạt", text: /lon trai|nuoi trai|to trai|nang ky|chac hat|vo gao|mau hat|sang hat|ngot trai|mau trai|kali|lam dong|nuoi dong|tro deu/ },
  { name: "Chống rụng, chống nứt trái", text: /chong rung|rung trai|nut trai|canxi|calci|cung cay|chong do/ },
  { name: "Kích thích sinh trưởng", text: /kich thich|dieu hoa sinh truong|ga3|gibberellin|paclobutrazol|cytokinin|auxin|naa|atonik|sieu ra/ },
];

export function classify(p: ProductText): Classified {
  const ai = norm(p.activeIngredient);
  const text = norm(`${p.name} ${p.usage} ${p.shortDesc}`);
  const group = p.productType ?? guessGroup(text, ai);
  let subTypes: string[] = [];
  let cropTypes: string[] = [];
  switch (group) {
    case "Thuốc Trừ Ốc":
      subTypes = snailTypes(p.name);
      break;
    case "Thuốc Trừ Cỏ":
      subTypes = herbTypes(text, ai);
      break;
    case "Thuốc Trừ Sâu":
      subTypes = match(INSECT_RULES, text, ai);
      if (!subTypes.length) subTypes = ["Sâu hại khác"];
      break;
    case "Thuốc Trừ Bệnh":
      subTypes = match(DISEASE_RULES, text, ai);
      if (!subTypes.length) subTypes = ["Bệnh khác"];
      break;
    case "Phân Bón":
      cropTypes = match(CROP_RULES, text, ai);
      if (!cropTypes.length) cropTypes = ["Dùng chung"];
      subTypes = match(FERT_RULES, text, ai);
      if (!subTypes.length) subTypes = ["Dinh dưỡng tổng hợp"];
      break;
  }
  return { group, subTypes, cropTypes };
}

/** Thứ tự hiện các tab con. */
export const SUBTYPE_ORDER: Record<string, string[]> = {
  "Thuốc Trừ Ốc": ["Dạng gói", "Dạng chai", "Ốc mồi"],
  "Thuốc Trừ Cỏ": ["Khai hoang", "Diệt mầm", "Cỏ vườn cây", "Cỏ chọn lọc"],
  "Thuốc Trừ Sâu": [...INSECT_RULES.map((r) => r.name), "Sâu hại khác"],
  "Thuốc Trừ Bệnh": [...DISEASE_RULES.map((r) => r.name), "Bệnh khác"],
  "Phân Bón": [...FERT_RULES.map((r) => r.name), "Dinh dưỡng tổng hợp"],
};
export const CROP_ORDER = [...CROP_RULES.map((r) => r.name), "Dùng chung"];
