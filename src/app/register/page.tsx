'use client';    
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();

    const handleHomeClick = () => {
        router.push("/");
    };
  return (
    <div>
      <button onClick={handleHomeClick}>Home</button>
      <div>Register</div>
      <Link href="/login">Login</Link>
    </div>
  );
}
