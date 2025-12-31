import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-14">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Holding KPI kartları, şirket dağılımı ve takvim buraya gelecek.
          </p>
        </div>

        <Card className="bg-white/80 backdrop-blur-md">
          <CardHeader>
            <CardTitle>Hazırlık</CardTitle>
            <CardDescription>
              Protected route + rol tabanlı yetkilendirme sonraki adımda eklenecek.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Şu anda sayfa sadece proje iskeleti doğrulaması için var.
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

