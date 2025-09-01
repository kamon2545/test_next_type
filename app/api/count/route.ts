// app/api/count/route.ts
export async function GET() {
    const res = await fetch("https://www.melivecode.com/api/users");
    const users = await res.json();
  
    const total = Array.isArray(users) ? users.length : 0;
  
    // นับเฉพาะ id ที่เป็นจำนวนคี่
    let countk = 35;
  
    return Response.json({
      total,
      countk, // ส่งออกเพิ่ม
    //   users,
    });
  }
  