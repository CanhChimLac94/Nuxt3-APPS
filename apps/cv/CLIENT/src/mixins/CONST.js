export const RATE = [
  '', '',
  "Kém", "Trung Bình", "Khá", "Giỏi"
]

export const CONTENT_TYPE = {
  STRING: 'string',
  OBJECT: 'object'
}

export const TECH_RATE = (val) => {
  if (val < 5) return "Aware (Basic, need to practice more)";
  if (val < 8) return "Knowledgeable (Intermediate, can use it at work)";
  if (val < 11) return "Proficient (Advanced, very good to use it at work)";
  return 'N/A';
}

