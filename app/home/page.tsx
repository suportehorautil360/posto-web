"use client";

import { FileText, Fuel, History, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { AppHeader } from "@/components/auth/app-header";
import { CrispIdentify } from "@/components/CrispIdentify";
import { PainelHistorico } from "@/components/historico/painel-historico";
import { PainelAbastecimento } from "@/components/fleetfuel/painel-abastecimento";
import { PainelNotas } from "@/components/notas/painel-notas";
import { useSession } from "@/components/providers/session-provider";
import { Button } from "@/components/ui/button";

type Aba = "abastecimento" | "historico" | "notas";

const ABAS: { id: Aba; label: string; icon: typeof Fuel }[] = [
  { id: "abastecimento", label: "Abastecimento", icon: Fuel },
  { id: "historico", label: "Histórico", icon: History },
  { id: "notas", label: "Notas Fiscais", icon: FileText },
];

export default function HomePage() {
  const router = useRouter();
  const { operador, hydrated, sair } = useSession();
  const [aba, setAba] = useState<Aba>("abastecimento");

  useEffect(() => {
    if (hydrated && !operador) router.replace("/");
  }, [hydrated, operador, router]);
  if (!hydrated || !operador) return null;

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <CrispIdentify
        email={operador.usuario.includes("@") ? operador.usuario : undefined}
        name={operador.nome}
        postoId={operador.postoId}
      />
      <AppHeader />

      <div className="flex items-center justify-between border-b border-border px-5 py-2.5">
        <span className="text-sm font-medium">{operador.nome}</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            sair();
            router.replace("/");
          }}
        >
          <LogOut className="size-4" aria-hidden /> Sair
        </Button>
      </div>

      <nav className="flex gap-1 border-b border-border px-3" aria-label="Seções do painel">
        {ABAS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setAba(id)}
            className={`flex items-center gap-1.5 border-b-2 px-3 py-3 text-sm font-medium transition-colors ${
              aba === id
                ? "border-brand text-brand"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
            aria-current={aba === id ? "page" : undefined}
          >
            <Icon className="size-4" aria-hidden /> {label}
          </button>
        ))}
      </nav>

      <main className="flex-1 pb-20">
        {aba === "abastecimento" ? (
          <PainelAbastecimento />
        ) : aba === "historico" ? (
          <PainelHistorico />
        ) : (
          <PainelNotas />
        )}
      </main>
    </div>
  );
}
