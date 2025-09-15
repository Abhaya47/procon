"use client";
import { useRouter } from "next/navigation";

export default function Hello() {
  const router = useRouter()
  router.push('/pages/home');

  return null;

}
