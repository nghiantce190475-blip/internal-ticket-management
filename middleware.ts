import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Lấy giá trị cookie 'auth-token'
  const token = request.cookies.get('auth-token')?.value;
  const { pathname } = request.nextUrl;

  // Xác định các route cần kiểm tra
  const isProtectedRoute = pathname.startsWith('/tickets');
  const isLoginPage = pathname === '/login';

  // Nếu vào trang protected mà chưa có token -> redirect về login kèm URL gốc
  if (isProtectedRoute && !token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Nếu đã có token mà vào trang login -> redirect thẳng về danh sách tickets
  if (isLoginPage && token) {
    return NextResponse.redirect(new URL('/tickets', request.url));
  }

  return NextResponse.next();
}

// Chỉ chạy middleware trên các routes cần thiết để tối ưu hiệu năng
export const config = {
  matcher: ['/tickets/:path*', '/login'],
};
