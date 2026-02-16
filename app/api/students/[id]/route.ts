

import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/db";
import { ResultSetHeader, RowDataPacket } from "mysql2";


export async function GET(
    _request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const [rows] = await pool.query<RowDataPacket[]>(
            "SELECT * FROM students WHERE id = ?",
            [id]
        );

        if (rows.length === 0) {
            return NextResponse.json(
                { error: "ไม่พบนักเรียนที่ต้องการ" },
                { status: 404 }
            );
        }

        return NextResponse.json(rows[0]);
    } catch (error) {
        console.error("Error fetching student:", error);
        return NextResponse.json(
            { error: "ไม่สามารถดึงข้อมูลนักเรียนได้" },
            { status: 500 }
        );
    }
}


export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { student_id, first_name, last_name, email, phone } = body;


        if (!student_id || !first_name || !last_name) {
            return NextResponse.json(
                { error: "กรุณากรอก รหัสนักเรียน, ชื่อ, และนามสกุล" },
                { status: 400 }
            );
        }

        const [result] = await pool.query<ResultSetHeader>(
            "UPDATE students SET student_id = ?, first_name = ?, last_name = ?, email = ?, phone = ? WHERE id = ?",
            [student_id, first_name, last_name, email || null, phone || null, id]
        );

        if (result.affectedRows === 0) {
            return NextResponse.json(
                { error: "ไม่พบนักเรียนที่ต้องการแก้ไข" },
                { status: 404 }
            );
        }

        return NextResponse.json({ message: "แก้ไขข้อมูลสำเร็จ" });
    } catch (error: unknown) {
        console.error("Error updating student:", error);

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
            { error: "ไม่สามารถแก้ไขข้อมูลได้" },
            { status: 500 }
        );
    }
}


export async function DELETE(
    _request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const [result] = await pool.query<ResultSetHeader>(
            "DELETE FROM students WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return NextResponse.json(
                { error: "ไม่พบนักเรียนที่ต้องการลบ" },
                { status: 404 }
            );
        }

        return NextResponse.json({ message: "ลบนักเรียนสำเร็จ" });
    } catch (error) {
        console.error("Error deleting student:", error);
        return NextResponse.json(
            { error: "ไม่สามารถลบนักเรียนได้" },
            { status: 500 }
        );
    }
}
