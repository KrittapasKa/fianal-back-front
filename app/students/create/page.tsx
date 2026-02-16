
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CreateStudentPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        student_id: "",
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/students", {
                method: "POST",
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

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">✎ เพิ่มนักเรียนใหม่</h1>
                    <p className="page-subtitle">~ เขียนข้อมูลลงสมุด ~</p>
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
                                placeholder="เช่น STD001"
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
                                placeholder="เขียนชื่อ..."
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
                                placeholder="เขียนนามสกุล..."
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
                                placeholder="example@email.com"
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
                                placeholder="0xx-xxx-xxxx"
                                value={form.phone}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? "กำลังเขียน..." : "✎ บันทึกลงสมุด"}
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
