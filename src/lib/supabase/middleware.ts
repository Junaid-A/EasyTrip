import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import {
  getAuthorizationRole,
  isApprovedAgent,
  mustChangePassword,
  type AuthRole,
} from "@/lib/auth/authorization";

function getDashboardPathByRole(role: AuthRole | null) {
  switch (role) {
    case "admin":
      return "/admin/dashboard";
    case "agent":
      return "/agent/dashboard";
    case "customer":
      return "/customer/dashboard";
    default:
      return "/";
  }
}

export async function updateSession(request: NextRequest) {
  const response = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value);
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
  const isAgentRoute = pathname === "/agent" || pathname.startsWith("/agent/");
  const isCustomerRoute =
    pathname === "/customer" || pathname.startsWith("/customer/");

  const isAdminPublicRoute = pathname === "/admin/login";
  const isAgentPublicRoute =
    pathname === "/agent/login" ||
    pathname === "/agent/onboarding" ||
    pathname === "/agent/reset-password";

  const role = user ? getAuthorizationRole(user) : null;
  const approvedAgent = user ? isApprovedAgent(user) : false;
  const passwordResetRequired = user ? mustChangePassword(user) : false;

  // ADMIN ROUTE PROTECTION
  if (isAdminRoute && !isAdminPublicRoute) {
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }

    if (role !== "admin") {
      const url = request.nextUrl.clone();
      url.pathname = getDashboardPathByRole(role);
      return NextResponse.redirect(url);
    }
  }

  // AGENT ROUTE PROTECTION
  if (isAgentRoute && !isAgentPublicRoute) {
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = "/agent/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }

    if (role !== "agent") {
      const url = request.nextUrl.clone();
      url.pathname = getDashboardPathByRole(role);
      return NextResponse.redirect(url);
    }

    if (!approvedAgent) {
      await supabase.auth.signOut();

      const url = request.nextUrl.clone();
      url.pathname = "/agent/login";
      url.searchParams.set("error", "not-approved");
      return NextResponse.redirect(url);
    }

    if (passwordResetRequired) {
      const url = request.nextUrl.clone();
      url.pathname = "/agent/reset-password";
      return NextResponse.redirect(url);
    }
  }

  // CUSTOMER ROUTE PROTECTION
  if (isCustomerRoute) {
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      url.searchParams.set("auth", "login");
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }

    if (role === "admin" || role === "agent") {
      const url = request.nextUrl.clone();
      url.pathname = getDashboardPathByRole(role);
      return NextResponse.redirect(url);
    }
  }

  // If admin is already logged in, don't show login page again
  if (isAdminPublicRoute && user && role === "admin") {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/dashboard";
    return NextResponse.redirect(url);
  }

  // If approved agent is already logged in, don't show login page again
  if (pathname === "/agent/login" && user && role === "agent") {
    if (!approvedAgent) {
      await supabase.auth.signOut();

      const url = request.nextUrl.clone();
      url.pathname = "/agent/login";
      url.searchParams.set("error", "not-approved");
      return NextResponse.redirect(url);
    }

    if (passwordResetRequired) {
      const url = request.nextUrl.clone();
      url.pathname = "/agent/reset-password";
      return NextResponse.redirect(url);
    }

    const url = request.nextUrl.clone();
    url.pathname = "/agent/dashboard";
    return NextResponse.redirect(url);
  }

  // Prevent non-agent users from opening password reset page
  if (pathname === "/agent/reset-password") {
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = "/agent/login";
      return NextResponse.redirect(url);
    }

    if (role !== "agent") {
      const url = request.nextUrl.clone();
      url.pathname = getDashboardPathByRole(role);
      return NextResponse.redirect(url);
    }

    if (!approvedAgent) {
      await supabase.auth.signOut();

      const url = request.nextUrl.clone();
      url.pathname = "/agent/login";
      url.searchParams.set("error", "not-approved");
      return NextResponse.redirect(url);
    }
  }

  return response;
}
