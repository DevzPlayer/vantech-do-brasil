import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, lerToken } from "@/lib/auth";

// Protege /painel: sem sessao valida, vai para /login. Quem ja entrou e abre /login vai direto ao painel.
export async function proxy(req: NextRequest) {
  const sessao = await lerToken(req.cookies.get(COOKIE)?.value);
  const { pathname, search } = req.nextUrl;

  if (pathname.startsWith("/painel") && !sessao) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.search = `?proximo=${encodeURIComponent(pathname + search)}`;
    return NextResponse.redirect(url);
  }
  if (pathname === "/login" && sessao) {
    const url = req.nextUrl.clone();
    url.pathname = "/painel";
    url.search = "";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/painel/:path*", "/login"] };
