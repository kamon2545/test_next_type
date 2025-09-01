// app/api/ccc/route.ts
export async function GET() {
    const res = await fetch("https://www.melivecode.com/api/users");
    const users = await res.json();
  
    return Response.json({
      users,
    });
  }
  