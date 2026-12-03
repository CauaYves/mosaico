import { Link } from "@multiclubes/ui/components/link";

export default function LinkDemo() {
  return (
    <p className="max-w-sm text-sm text-pretty text-muted-foreground">
      Ao continuar, você aceita os <Link href="#">termos de uso</Link> e a{" "}
      <Link href="#">política de privacidade</Link> do clube.
    </p>
  );
}
