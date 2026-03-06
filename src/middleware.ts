import { withAuth } from "next-auth/middleware";

export default withAuth({
    callbacks: {
        authorized: ({ token }) => {
            // トークンが存在し、かつメールアドレスが指定のドメインであればOK
            return !!token && !!token.email && token.email.endsWith("@spurs-inc.com");
        },
    },
});

// すべてのページに適用（ただしAPIのauth関連や静的ファイルは除く）
export const config = {
    matcher: [
        "/((?!api/auth|auth/signin|_next/static|_next/image|favicon.ico|logo.png).*)",
    ],
};
