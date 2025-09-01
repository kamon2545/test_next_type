"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [count, setCount] = useState(0);
  const [userTotal, setUserTotal] = useState<number | null>(null);
  const [countK, setCountK] = useState<number | null>(null);
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    async function fetchData() {
      // 1. ดึง total และ countK จาก /api/count
      const resCount = await fetch("/api/count");
      const dataCount = await resCount.json();
      setUserTotal(dataCount.total);
      setCountK(dataCount.countk);
  
      // 2. ดึง users จาก /api/ccc
      const resUsers = await fetch("/api/ccc");
      const dataUsers = await resUsers.json();
      setUsers(dataUsers.users);
    }
  
    fetchData();
  }, []);
  

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] 
      items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1 className="text-xl">home1</h1>

      <p className="text-lg">จำนวน: {count}</p>
      <button
        onClick={() => setCount(count + 1)}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
      >
        เพิ่มจำนวน
      </button>

      {userTotal !== null && (
        <p className="text-lg mt-4">
          จำนวนผู้ใช้ทั้งหมดจาก server: {userTotal}
        </p>
      )}

      {countK !== null && (
        <p className="text-lg mt-2">
          จำนวนผู้ใช้ที่ขึ้นต้นด้วย K: {countK}
        </p>
      )}

      {/* แสดงข้อมูล users */}
      <div className="mt-6 space-y-2">
        {users.map((user) => (
          <div
            key={user.id}
            className="p-3 border rounded-lg shadow-sm bg-gray-50"
          >
            <p><strong>ID:</strong> {user.id}</p>
            <p><strong>ชื่อ:</strong> {user.fname} {user.lname}</p>
            <p><strong>อีเมล:</strong> {user.username}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
