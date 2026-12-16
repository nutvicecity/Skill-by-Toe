# Skill-by-Toe

คลังสกิลสำหรับ Claude (Claude Code / Claude.ai) เก็บธีม รูปแบบงาน และขั้นตอนที่ใช้ซ้ำ

## Skills

| Skill | เรียกใช้ด้วย | ใช้ทำอะไร |
|---|---|---|
| [`ember-dashboard`](skills/ember-dashboard/SKILL.md) | "ใช้ธีม Ember", "dashboard ธีมส้มดำ" | ธีม dashboard โทนดำ (charcoal) + ส้มถ่านไฟ (ember orange), มี tokens, template HTML พร้อมใช้, สเปกคอมโพเนนต์, กราฟ lollipop/gauge และ motion |
| [`industrial-3d`](skills/industrial-3d/SKILL.md) | "ใช้ธีม Industrial 3D", "ธีม 3D โลหะ ส้ม-เทา" | ธีม UI แนวแผงเครื่องจักร 3D: พื้นโลหะเทา + กราไฟต์ + ส้มสัญญาณ, ปุ่มนูน, ช่องกรอกจม, จอตัวเลขในกรอบเงินมีน็อต, tokens + คอมโพเนนต์ CSS, template, ตัวอย่างจริง (HydroPulse) |
| [`frost-glass`](skills/frost-glass/SKILL.md) | "ใช้ธีม Frost Glass", "ธีมกระจกใส", "ปุ่มกระจกฟ้าขาว" | ธีม UI กระจกฝ้าโทนขาว-ฟ้าอ่อน บนพื้นเทาอ่อน: ปุ่มแคปซูลขอบกระจกหนา, ช่องค้นหา, segmented, สวิตช์, แถบแท็บ, การ์ดกระจก, tokens + คอมโพเนนต์ CSS, template, โหมดมืด และ fallback ด้านการเข้าถึง |

![Ember dashboard](skills/ember-dashboard/assets/preview.png)

![Industrial 3D](skills/industrial-3d/assets/preview.png)

## โครงสร้าง
```
skills/<skill-name>/
  SKILL.md        # คำอธิบาย + กฎ (frontmatter: name, description)
  assets/         # ไฟล์ที่ก๊อปไปใช้ได้เลย (template, tokens, รูป)
  references/     # เอกสารละเอียด อ่านเมื่อจำเป็น
```

## ติดตั้งสกิล
- **Claude Code:** คัดลอกโฟลเดอร์สกิลไปที่ `~/.claude/skills/` (ใช้ทุกโปรเจกต์) หรือ `.claude/skills/` ในโปรเจกต์
- **Claude.ai:** zip โฟลเดอร์สกิล แล้วอัปโหลดที่ Settings → Capabilities → Skills
