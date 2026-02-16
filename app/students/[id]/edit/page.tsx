
"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function EditStudentPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = use(params);
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        student_id: "",
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
    });

    useEffect(() => {
        const fetchStudent = async () => {
            try {
                const res = await fetch(`/api/students/${id}`);
                if (!res.ok) throw new Error("Not found");
                const data = await res.json();
                setForm({
                    student_id: data.student_id,
                    first_name: data.first_name,
                    last_name: data.last_name,
                    email: data.email || "",
                    phone: data.phone || "",
                });
            } catch {
                setError("ไม่พบข้อมูลนักเรียน");
            } finally {
                setFetching(false);
            }
        };
        fetchStudent();
    }, [id]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch(`/api/students/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || "เกิดข้อผิดพลาด");
                return;
            }

            router.push("/students");
        } catch {
            setError("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้");
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="page-container">
                <div className="loading">กำลังอ่านสมุด</div>
            </div>
        );
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">✏️ แก้ไขข้อมูล</h1>
                    <p className="page-subtitle">~ ลบแล้วเขียนใหม่ ~</p>
                </div>
                <Link href="/students" className="btn btn-secondary">
                    ← กลับ
                </Link>
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            <div className="card">
                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="form-label">
                                รหัสนักเรียน <span className="required">*</span>
                            </label>
                            <input
                                type="text"
                                name="student_id"
                                className="form-input"
                                value={form.student_id}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">
                                ชื่อ <span className="required">*</span>
                            </label>
                            <input
                                type="text"
                                name="first_name"
                                className="form-input"
                                value={form.first_name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">
                                นามสกุล <span className="required">*</span>
                            </label>
                            <input
                                type="text"
                                name="last_name"
                                className="form-input"
                                value={form.last_name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">อีเมล</label>
                            <input
                                type="email"
                                name="email"
                                className="form-input"
                                value={form.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">เบอร์โทร</label>
                            <input
                                type="text"
                                name="phone"
                                className="form-input"
                                value={form.phone}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? "กำลังเขียนใหม่..." : "✎ บันทึก"}
                        </button>
                        <Link href="/students" className="btn btn-secondary">
                            ✕ ยกเลิก
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
