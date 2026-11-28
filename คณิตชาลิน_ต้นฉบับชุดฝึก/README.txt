คณิตชาลิน — ชุดฝึก PDF (ต้นฉบับ)
ไฟล์:
  template.html  เทมเพลตหน้ากระดาษ (โจทย์ = #T1-q, เฉลย = #T1-k)
  helpers.js     ฟังก์ชันวาดแผนภูมิ ตาราง รอยขีด และน้องฮูกฮู
  sets/*.js      ข้อสอบ 9 ชุด (T1–T3, P1–P2, U1, G1, C1, M1)
  build.py       สร้าง PDF ทั้งหมดลงโฟลเดอร์ out/
วิธีสร้าง PDF ใหม่:
  1) pip install playwright && playwright install chromium
  2) npm pack @fontsource/sarabun @fontsource/itim แล้วแตกไฟล์ไว้ใน fonts/fontsource-sarabun และ fonts/fontsource-itim
  3) python3 build.py
