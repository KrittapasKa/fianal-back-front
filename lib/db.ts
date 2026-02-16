// lib/db.ts — ไฟล์เชื่อมต่อ MySQL Database + สร้างตารางอัตโนมัติ
// ใช้ mysql2/promise เพื่อรองรับ async/await

import mysql from "mysql2/promise";

// สร้าง Connection Pool (ไม่ต้องเปิด-ปิด connection ทุกครั้ง)
const pool = mysql.createPool({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "Admin1234",
    database: "student_db",
    waitForConnections: true,
    connectionLimit: 10, // จำนวน connection สูงสุดที่เปิดพร้อมกันได้
});

// ===== สร้างตารางอัตโนมัติ เมื่อเรียกใช้ครั้งแรก =====
let initialized = false;

async function initDatabase() {
    if (initialized) return; // ถ้าสร้างแล้ว ไม่ต้องสร้างซ้ำ

    try {
        await pool.query(`
      CREATE TABLE IF NOT EXISTS students (
        id          INT AUTO_INCREMENT PRIMARY KEY,
        student_id  VARCHAR(20) NOT NULL UNIQUE,
        first_name  VARCHAR(100) NOT NULL,
        last_name   VARCHAR(100) NOT NULL,
        email       VARCHAR(150),
        phone       VARCHAR(20),
        created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
        initialized = true;
        console.log("✅ ตาราง students พร้อมใช้งาน");
    } catch (error) {
        console.error("❌ สร้างตารางไม่สำเร็จ:", error);
    }
}

// เรียก initDatabase() ทันทีเมื่อ import ไฟล์นี้
initDatabase();

export default pool;
