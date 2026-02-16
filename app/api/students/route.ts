

import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/db";
import { ResultSetHeader, RowDataPacket } from "mysql2";


export async function GET() {
    try {
        const [rows] = await pool.query<RowDataPacket[]>(
            "SELECT * FROM students ORDER BY id DESC"
        );
        return NextResponse.json(rows);
    } catch (error) {
        console.error("Error fetching students:", error);
        return NextResponse.json(
            { error: "ไม่สามารถดึงข้อมูลนักเรียนได้" },
            { status: 500 }
        );
    }
}


export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { student_id, first_name, last_name, email, phone } = body;


        if (!student_id || !first_name || !last_name) {
            return NextResponse.json(
                { error: "กรุณากรอก รหัสนักเรียน, ชื่อ, และนามสกุล" },
                { status: 400 }
            );
        }

        const [result] = await pool.query<ResultSetHeader>(
            "INSERT INTO students (student_id, first_name, last_name, email, phone) VALUES (?, ?, ?, ?, ?)",
            [student_id, first_name, last_name, email || null, phone || null]
        );

        return NextResponse.json(
            { message: "เพิ่มนักเรียนสำเร็จ", id: result.insertId },
            { status: 201 }
        );
    } catch (error: unknown) {
        console.error("Error creating student:", error);


        if (
            error instanceof Error &&
            "code" in error &&
            (error as { code: string }).code === "ER_DUP_ENTRY"
        ) {
            return NextResponse.json(
                { error: "รหัสนักเรียนนี้มีอยู่ในระบบแล้ว" },
                { status: 409 }
            );
        }

        return NextResponse.json(
            { error: "ไม่สามารถเพิ่มนักเรียนได้" },
            { status: 500 }
        );
    }
}
