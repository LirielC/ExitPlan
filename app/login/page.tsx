"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { LogOut } from "lucide-react"

export default function LoginPage() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const registered = searchParams.get("registered")
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setLoading(true)
        setError(null)

        const formData = new FormData(event.currentTarget)
        const email = formData.get("email") as string
        const password = formData.get("password") as string

        try {
            const res = await signIn("credentials", {
                email,
                password,
                redirect: false,
            })

            if (res?.error) {
                setError("Email ou senha inválidos")
            } else {
                router.push("/dashboard")
                router.refresh()
            }
        } catch (err) {
            setError("Ocorreu um erro ao fazer login")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 p-4">
            <div className="mb-8 flex items-center gap-2">
                <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center shadow-lg">
                    <LogOut className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-2xl font-bold tracking-tight">ExitPlan</span>
            </div>

            <Card className="w-full max-w-md shadow-xl border-0 sm:border">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold text-center">Bem-vindo de volta</CardTitle>
                    <CardDescription className="text-center">
                        Digite seu email para acessar sua conta
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        {registered && (
                            <div className="p-3 text-sm text-green-700 bg-green-100 rounded-md border border-green-200">
                                Conta criada com sucesso! Faça login.
                            </div>
                        )}
                        {error && (
                            <div className="p-3 text-sm text-red-700 bg-red-100 rounded-md border border-red-200">
                                {error}
                            </div>
                        )}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" name="email" type="email" placeholder="seu@email.com" required className="h-11" />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password">Senha</Label>
                                <Link href="#" className="text-xs text-primary hover:underline">Esqueceu a senha?</Link>
                            </div>
                            <Input id="password" name="password" type="password" required className="h-11" />
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-4">
                        <Button type="submit" className="w-full h-11 text-base" disabled={loading}>
                            {loading ? "Entrando..." : "Entrar"}
                        </Button>
                        <div className="text-sm text-center text-muted-foreground">
                            Não tem uma conta?{" "}
                            <Link href="/register" className="text-primary font-medium hover:underline">
                                Cadastre-se
                            </Link>
                        </div>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}
