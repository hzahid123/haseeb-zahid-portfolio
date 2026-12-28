"use client";
import { useEffect, useState } from "react";
const roles = ["Website Builder", "Software Developer", "E-Commerce Specialist", "ASP.NET Core Developer"];
export default function Roles() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2400);
    return () => clearInterval(t);
  }, []);
  return <span className="role-rotator" key={roles[i]}>{roles[i]}</span>;
}
