import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 py-14">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Boss Finance Master
          </h1>
          <p className="text-muted-foreground">
            Holding, şirket ve kişisel finans yönetimi için modern kontrol paneli.
          </p>
        </div>

        <Card className="bg-white/80 backdrop-blur-md">
          <CardHeader>
            <CardTitle>Kurulum tamam</CardTitle>
            <CardDescription>
              Sonraki adım: Firebase Auth + Firestore bağlantısı ve giriş ekranı.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 sm:flex-row">
            <Button asChild className="bg-blue-800 hover:bg-blue-900">
              <Link href="/login">Giriş</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
