
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Student {
    id: number;
    student_id: string;
    first_name: string;
    last_name: string;
    email: string | null;
    phone: string | null;
    created_at: string;
}

export default function StudentsPage() {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const router = useRouter();

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/students");
            if (!res.ok) throw new Error("Failed to fetch");
            const data = await res.json();
            setStudents(data);
            setError("");
        } catch {
            setError("ไม่สามารถดึงข้อมูลได้ กรุณาตรวจสอบการเชื่อมต่อฐานข้อมูล");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    const handleDelete = async (id: number, name: string) => {
        if (!confirm(`ลบ "${name}" ออกจากรายชื่อ?`)) return;
        try {
            const res = await fetch(`/api/students/${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("Failed to delete");
            fetchStudents();
        } catch {
            alert("ไม่สามารถลบนักเรียนได้");
        }
    };

    return (
        <div className="page-container">

            <div className="page-header">
                <div>
                    <h1 className="page-title">
                        ✏️ รายชื่อนักเรียน
                    </h1>
                    <p className="page-subtitle">~ ระบบจัดการข้อมูลนักเรียน ~</p>
                </div>
                <Link href="/students/create" className="btn btn-primary">
                    ✎ เพิ่มนักเรียน
                </Link>
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            {loading ? (
                <div className="loading">กำลังวาด</div>
            ) : students.length === 0 ? (
                <div className="empty-state">
                    <p className="empty-icon">📝</p>
                    <p>ยังไม่ได้เขียนชื่อใครลงสมุด...</p>
                    <Link href="/students/create" className="btn btn-primary" style={{ marginTop: "1rem" }}>
                        เขียนชื่อคนแรก ✎
                    </Link>
                </div>
            ) : (
                <div className="table-container">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>ลำดับ</th>
                                <th>รหัส</th>
                                <th>ชื่อ - นามสกุล</th>
                                <th>อีเมล</th>
                                <th>เบอร์โทร</th>
                                <th>จัดการ</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((student, index) => (
                                <tr key={student.id}>
                                    <td>
                                        <span className="doodle-circle">{index + 1}</span>
                                    </td>
                                    <td>
                                        <span className="badge">{student.student_id}</span>
                                    </td>
                                    <td className="name-cell">
                                        {student.first_name} {student.last_name}
                                    </td>
                                    <td>{student.email || "—"}</td>
                                    <td>{student.phone || "—"}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button
                                                className="btn btn-edit"
                                                onClick={() => router.push(`/students/${student.id}/edit`)}
                                            >
                                                ✏️ แก้ไข
                                            </button>
                                            <button
                                                className="btn btn-delete"
                                                onClick={() =>
                                                    handleDelete(
                                                        student.id,
                                                        `${student.first_name} ${student.last_name}`
                                                    )
                                                }
                                            >
                                                ✕ ลบ
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="table-footer">
                        ✦ ทั้งหมด {students.length} คน ✦
                    </div>
                </div>
            )}
        </div>
    );
}
