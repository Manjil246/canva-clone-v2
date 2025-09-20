import { auth } from "./auth";


export default auth((request)=>{
    const isLoginPage = request.nextUrl.pathname.startsWith("/login");
    const isAuthUser = !!request.auth;
    if(isLoginPage && isAuthUser){
        return Response.redirect(new URL("/", request.url));
    }
    if(!isLoginPage && !isAuthUser){
        return Response.redirect(new URL("/login", request.url));
    }
})

export const config = {
    matcher: [
        "/",
        "/editor/:path*",
        "/login"
    ]
}