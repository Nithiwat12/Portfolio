import {
  siReact, siTypescript, siTailwindcss, siNodedotjs, siPostgresql, siDocker,
  siGit, siGithub, siFigma, siJavascript, siHtml5, siCss, siVite, siExpress,
  siPython, siFastapi,siSocketdotio, siPrisma,siPhp, siBootstrap, siNeon,
} from 'simple-icons'

/* =====================================================================
   แก้ข้อมูลทั้งหมดของเว็บที่ไฟล์นี้ไฟล์เดียว
   ค่าที่เป็นตัวอย่าง (อายุ มหาวิทยาลัย โปรเจกต์ ลิงก์ ติดต่อ) ให้เปลี่ยนเป็นของจริง
   ===================================================================== */

export const profile = {
  first: 'NITHIWAT',
  last: 'SUTSAWARD',
  fullName: 'Nithiwat Sutsaward',
  role: 'Full Stack Developer',
  age: '20 ปี',
  university: 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ',
  faculty: 'คณะเทคโนโลยีและการจัดการอุตสาหกรรม · สาขาเทคโนโลยีสารสนเทศ',
  year: 'ชั้นปีที่ 3',
  status: 'เปิดรับงานฝึกงาน / Freelance',
  intro:
    'นักศึกษาที่ชอบสร้างเว็บแอปครบทั้งหน้าบ้านและหลังบ้าน ตั้งแต่ออกแบบหน้าจอ เขียน API ไปจนถึงออกแบบฐานข้อมูลและปล่อยใช้งานจริง',
}

export type Skill = { name: string; icon: { path: string; hex: string } }
const s = (name: string, icon: Skill['icon']): Skill => ({ name, icon })
const react = s('React', siReact)
const ts = s('TypeScript', siTypescript)
const tailwind = s('Tailwind CSS', siTailwindcss)
const node = s('Node.js', siNodedotjs)
const express = s('Express', siExpress)
const postgres = s('PostgreSQL', siPostgresql)
const docker = s('Docker', siDocker)
const python = s('Python', siPython)
const fastapi = s('FastAPI', siFastapi)
const socketio = s('Socket.IO', siSocketdotio)
const prisma = s('Prisma', siPrisma)
const vite = s('Vite', siVite)
const php = s('PHP', siPhp)
const bootstrap = s('Bootstrap', siBootstrap)
const neon = s('Neon', siNeon)

export const skillGroups = [
  { title: 'Frontend', note: 'หน้าจอที่ใช้งานง่ายและตอบสนองทุกขนาดจอ', items: [react, ts, tailwind, s('JavaScript', siJavascript), s('HTML5', siHtml5), s('CSS', siCss)] },
  { title: 'Backend', note: 'API และตรรกะฝั่งเซิร์ฟเวอร์', items: [python, fastapi, node, express, ts] },
  { title: 'Database & DevOps', note: 'จัดเก็บข้อมูลและปล่อยระบบขึ้นใช้งาน', items: [postgres, docker, s('Git', siGit), s('GitHub', siGithub)] },
  { title: 'Design & Tools', note: 'จากดีไซน์ไปสู่โค้ด', items: [s('Figma', siFigma), s('Vite', siVite)] },
]

export const abilities = [
  'พัฒนาเว็บแอปครบวงจรด้วย React, Node.js และ FastAPI',
  'ออกแบบและเขียน REST API พร้อมระบบล็อกอิน',
  'ออกแบบโครงสร้างฐานข้อมูลและเขียน SQL',
  'แปลงดีไซน์จาก Figma เป็นหน้าเว็บ Responsive',
  'ใช้ Git ทำงานร่วมกับทีมและทำ Code review',
  'Deploy ระบบด้วย Docker',
]

export type Project = {
  title: string
  year: string
  summary: string
  features: string[]
  stack: Skill[]
  github: string
  demo: string
}

export const projects: Project[] = [
  {
    title: 'Play-Forge',
    year: '2026',
    summary: 'แพลตฟอร์มบอร์ดเกมมัลติเพลเยอร์แบบเรียลไทม์ สร้างห้อง ชวนเพื่อนด้วยโค้ด แล้วเล่นพร้อมกันได้ทันที เกมแรกคือ Spy Hunt แนว Spyfall',
    features: [
    'Lobby และห้องเล่นแบบเรียลไทม์ด้วย Socket.IO',
    'ระบบล็อกอิน JWT + bcrypt และ REST API ด้วย Express',
    'โครงสร้างแบบ plug-in เพิ่มเกมใหม่ได้โดยไม่แก้ระบบหลัก',
    'บันทึกประวัติการเล่นลง PostgreSQL ผ่าน Prisma',
  ],
    stack: [react, ts, tailwind, node, express, socketio, postgres,neon, prisma],
    github: 'https://github.com/Nithiwat12/Play-Forge',
    demo: 'https://board-game-platform-client.onrender.com/',
  },
  {
  title: 'Todolist',
  year: '2026',
  summary: 'เว็บจัดการงานที่ต้องทำ แยกสถานะ ความสำคัญ และหมวดหมู่ได้ มี Dashboard สรุปงาน และเพิ่มสมาชิกร่วมงานได้ พร้อมระบบสมัคร/ล็อกอินด้วย JWT',
  features: ['จัดการงานตามสถานะ ความสำคัญ และหมวดหมู่', 'ค้นหา กรอง และ Dashboard สรุปงาน', 'เพิ่มสมาชิกร่วมงาน + Auth ด้วย JWT'],
  stack: [react, ts, vite, tailwind, node, express, prisma, postgres,neon],
  github: 'https://github.com/Nithiwat12/Mytodolist',
  demo: 'https://mytodolist-xztb.vercel.app',
},
  {
  title: 'Soda Hotel',
  year: '2026',
  summary: 'เว็บจองห้องพักโรงแรม เลือกห้อง ใส่ตะกร้า และจองได้ พร้อมระบบแอดมินสำหรับจัดการห้อง',
  features: [
    'สมัคร/ล็อกอินพร้อม password_hash และป้องกัน CSRF',
    'จองด้วย Transaction และ row locking กันจองห้องเกินจำนวน',
    'ตะกร้า ขั้นตอนชำระเงิน และหน้าแอดมินแก้ไขห้อง',
  ],
  stack: [php, postgres, neon, bootstrap],
  github: 'https://github.com/Nithiwat12/Hotel-Booking',
  demo: 'https://soda-hotel.onrender.com/',
},
]

export const contact = {
  email: 'nithiwat.tos@gmail.com',
  github: { label: 'github.com/Nithiwat12', href: 'https://github.com/Nithiwat12' },
  linkedin: { label: 'linkedin.com/in/nithiwat-sutsaward', href: 'https://www.linkedin.com/in/nithiwat-sutsaward-1077a2436/' },
}
