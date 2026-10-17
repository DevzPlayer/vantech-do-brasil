import { NextResponse } from "next/server";
import { COOKIE } from "@/lib/auth";

// Encerra a sessao (usado quando o usuario foi desativado) e volta ao login.
export async function GET(req: Request) {
  const res = NextResponse.redirect(new URL("/login", req.url));
  res.cookies.delete(COOKIE);
  return res;
}
