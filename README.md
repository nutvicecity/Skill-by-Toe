# Skill-by-Toe

คลังสกิลสำหรับ Claude (Claude Code / Claude.ai) เก็บธีม รูปแบบงาน และขั้นตอนที่ใช้ซ้ำ

## Skills

| Skill | เรียกใช้ด้วย | ใช้ทำอะไร |
|---|---|---|
| [`ember-dashboard`](skills/ember-dashboard/SKILL.md) | "ใช้ธีม Ember", "dashboard ธีมส้มดำ" | ธีม dashboard โทนดำ (charcoal) + ส้มถ่านไฟ (ember orange), มี tokens, template HTML พร้อมใช้, สเปกคอมโพเนนต์, กราฟ lollipop/gauge และ motion |

![Ember dashboard](skills/ember-dashboard/assets/preview.png)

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
