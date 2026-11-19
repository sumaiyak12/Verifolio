const res = await fetch("http://localhost:5000/api/auth/register", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "Sumaiya Khan",
    email: "sumaiyaakhann07@gmail.com",
    password: "password123",
    role: "candidate",
    slug: "sumaiya"
  })
});

const data = await res.json();
console.log("Status:", res.status);
console.log("Response:", data);
