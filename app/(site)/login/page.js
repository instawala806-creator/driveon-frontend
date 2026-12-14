import LoginPanel from "@/components/website/LoginPanel";

export const metadata = {
  title: "Login",
  description:
    "Sign in to your DriveOn account to view bookings and rental history. Frontend demonstration — no real authentication.",
};

export default function LoginPage() {
  return <LoginPanel />;
}
