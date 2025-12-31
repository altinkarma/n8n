import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto flex w-full max-w-md flex-col px-6 py-14">
        <Card className="bg-white/80 backdrop-blur-md">
          <CardHeader>
            <CardTitle>Giriş</CardTitle>
            <CardDescription>
              Email/Şifre ile giriş (Firebase Auth) bir sonraki adımda bağlanacak.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Bu sayfa şu an iskelet olarak oluşturuldu.
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

