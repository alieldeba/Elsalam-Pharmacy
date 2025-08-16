import { ModeToggle } from "@/src/components/ModeToggle";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="absolute top-5 right-5">
        <ModeToggle />
      </div>
      {children}
    </>
  );
}
