"use client";
import { useEffect, useState } from "react";
export default function Roles({ roles }: { roles: string[] }) {
  const list = roles.length ? roles : [""];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % list.length), 2400);
    return () => clearInterval(t);
  }, [list.length]);
  return <span className="role-rotator" key={list[i % list.length]}>{list[i % list.length]}</span>;
}
