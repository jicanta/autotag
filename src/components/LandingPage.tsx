import React from "react";
import { Button, Card, Badge } from "./ui";
import {
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Zap,
  Rocket,
  ArrowRight,
  CheckCircle2,
  Play,
  LayoutDashboard,
  BarChart3,
  Link2,
  Users,
  Clock3,
} from "lucide-react";

interface LandingPageProps {
  onOpenAuth: (mode: "login" | "register") => void;
  onDemo: () => void;
  demoError?: string | null;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenAuth, onDemo, demoError }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/30 via-slate-900 to-slate-950 blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-400 to-cyan-300 flex items-center justify-center shadow-lg">
              <Sparkles className="size-5 text-slate-900" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-indigo-200">Autotag</p>
              <p className="text-sm text-slate-200">Pricing + Catálogo + Alertas</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              onClick={() => onOpenAuth("login")}
              className="text-white hover:bg-white/10 px-4"
            >
              Ingresar
            </Button>
            <Button
              variant="outline"
              onClick={() => onOpenAuth("register")}
              className="border-indigo-300/60 bg-white/10 hover:bg-white/20 text-white"
            >
              Registrarse
            </Button>
            <Button onClick={() => onOpenAuth("register")}>
              Probar gratis <ArrowRight className="size-4 ml-2" />
            </Button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pb-20 space-y-14">
        <section className="grid md:grid-cols-2 gap-12 items-center pt-8">
          <div className="space-y-6">
            <Badge variant="secondary" className="bg-white/10 text-indigo-100 border-indigo-500/40 w-fit">
              E-commerce Intelligence
            </Badge>
            <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
              Lanza tu centro de control de SKUs en minutos.
            </h1>
            <p className="text-lg text-slate-300">
              Conecta canales, monitorea competencia y ajusta precios sin perder margen. Multiusuario, alertas y reportes en un solo panel.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" onClick={() => onOpenAuth("register")} className="px-6">
                Empezar gratis
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => onOpenAuth("login")}
                className="border-white/30 text-white px-6"
              >
                Ya tengo cuenta
              </Button>
              <Button
                size="lg"
                variant="ghost"
                onClick={onDemo}
                className="text-indigo-200 hover:bg-white/10 px-6"
              >
                <Play className="size-4 mr-2" /> Ver demo (admin/admin)
              </Button>
            </div>
            {demoError && (
              <p className="text-sm text-red-300 bg-red-900/40 border border-red-800/40 rounded-md px-3 py-2 max-w-md">
                {demoError}
              </p>
            )}
            <div className="flex items-center gap-4 text-sm text-slate-300 flex-wrap">
              <div className="flex items-center gap-1">
                <CheckCircle2 className="size-4 text-emerald-300" /> Sin tarjeta
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle2 className="size-4 text-emerald-300" /> API token seguro
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle2 className="size-4 text-emerald-300" /> Multiusuario
              </div>
            </div>
          </div>

          <Card className="bg-white/5 border-white/10 text-white p-6 shadow-2xl space-y-3">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-sm text-slate-300">Autotag Control</p>
                <h3 className="text-2xl font-semibold">Snapshot en vivo</h3>
              </div>
              <Badge variant="outline" className="border-indigo-400 text-indigo-200 bg-indigo-500/10">
                Tiempo real
              </Badge>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="size-4 text-emerald-300" />
                  <div>
                    <p className="text-xs text-slate-300">Margen medio</p>
                    <p className="text-lg font-semibold text-white">32.4%</p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-100 border-emerald-300/30">+1.8%</Badge>
              </div>
              <div className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-cyan-300" />
                  <div>
                    <p className="text-xs text-slate-300">Publicaciones sanas</p>
                    <p className="text-lg font-semibold text-white">92%</p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-100 border-cyan-300/30">+3 pts</Badge>
              </div>
              <div className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <Zap className="size-4 text-amber-300" />
                  <div>
                    <p className="text-xs text-slate-300">Alertas activas</p>
                    <p className="text-lg font-semibold text-white">4</p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-amber-500/20 text-amber-100 border-amber-300/30">Hoy</Badge>
              </div>
              <div className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <LayoutDashboard className="size-4 text-indigo-300" />
                  <div>
                    <p className="text-xs text-slate-300">SKUs gestionados</p>
                    <p className="text-lg font-semibold text-white">+12k</p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-indigo-500/20 text-indigo-100 border-indigo-300/30">Activos</Badge>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-indigo-500/15 border border-indigo-400/30 flex items-center gap-2">
              <Rocket className="size-4 text-indigo-200" />
              <p className="text-sm text-indigo-100">Conecta Shopify, Mercado Libre o Amazon y empieza a optimizar.</p>
            </div>
          </Card>
        </section>

        <section className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center gap-3">
            <Users className="size-5 text-indigo-200" />
            <p className="text-slate-200 text-sm">Equipos de retail que confían en flujos multiusuario y alertas.</p>
          </div>
          <div className="flex items-center gap-3 text-slate-300 text-sm">
            <Badge variant="secondary" className="bg-white/10 border-white/10">Shopify</Badge>
            <Badge variant="secondary" className="bg-white/10 border-white/10">Mercado Libre</Badge>
            <Badge variant="secondary" className="bg-white/10 border-white/10">Amazon</Badge>
            <Badge variant="secondary" className="bg-white/10 border-white/10">Custom API</Badge>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-4">
          {[
            { title: "Catálogo inteligente", desc: "Carga SKUs, etiquetas y canales. Todo en un solo panel.", icon: <Sparkles className="size-5 text-amber-300" /> },
            { title: "Pricing proactivo", desc: "Simula precios, protege margen y empuja best-sellers.", icon: <TrendingUp className="size-5 text-emerald-300" /> },
            { title: "Alertas accionables", desc: "Detecta baja de precio de competidores y stock crítico.", icon: <ShieldCheck className="size-5 text-cyan-300" /> },
          ].map((item) => (
            <Card key={item.title} className="bg-white/5 border-white/10 text-white p-4 space-y-2">
              <div className="flex items-center gap-2">
                {item.icon}
                <h4 className="text-lg font-semibold">{item.title}</h4>
              </div>
              <p className="text-sm text-slate-300">{item.desc}</p>
            </Card>
          ))}
        </section>

        <section className="grid md:grid-cols-3 gap-4">
          {[
            { title: "Conecta canales", desc: "Enlaza tiendas y marketplaces en minutos.", icon: <Link2 className="size-5 text-cyan-300" /> },
            { title: "Crea y ajusta SKUs", desc: "Carga productos, tags y precios con control de margen.", icon: <LayoutDashboard className="size-5 text-amber-300" /> },
            { title: "Analiza y decide", desc: "Reportes y alertas en tiempo real para tu equipo.", icon: <BarChart3 className="size-5 text-emerald-300" /> },
          ].map((item, idx) => (
            <Card key={item.title} className="bg-white/5 border-white/10 text-white p-4 space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="bg-white/10 border-white/10">{`0${idx + 1}`}</Badge>
                {item.icon}
                <h4 className="text-lg font-semibold">{item.title}</h4>
              </div>
              <p className="text-sm text-slate-300">{item.desc}</p>
            </Card>
          ))}
        </section>

        <section className="grid md:grid-cols-2 gap-6 items-center">
          <Card className="bg-white/5 border-white/10 text-white p-5">
            <div className="flex items-center gap-2 mb-2">
              <Clock3 className="size-4 text-indigo-300" />
              <p className="text-sm text-slate-300">Onboarding rápido</p>
            </div>
            <h4 className="text-xl font-semibold mb-2">Activa tu cuenta en menos de 5 minutos</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-emerald-300" /> Crear cuenta o ingresar</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-emerald-300" /> Cargar tus SKUs y etiquetas</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-emerald-300" /> Conectar canal (Shopify / Mercado Libre / Amazon)</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-emerald-300" /> Activar alertas y reportes</li>
            </ul>
          </Card>
          <Card className="bg-gradient-to-br from-indigo-600/30 via-indigo-500/20 to-slate-900 border border-indigo-400/40 text-white p-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm text-indigo-100">¿Listo para empezar?</p>
                <h4 className="text-2xl font-semibold">Acceso inmediato</h4>
              </div>
              <Badge variant="outline" className="border-white/20 text-white">Beta estable</Badge>
            </div>
            <p className="text-slate-100 mb-4">
              Regístrate para guardar tus SKUs en tu backend o ingresa si ya tienes cuenta. Modo demo sigue disponible (admin/admin).
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={() => onOpenAuth("register")} className="px-6">
                Crear cuenta
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => onOpenAuth("login")}
                className="border-white/40 text-white px-6"
              >
                Ingresar
              </Button>
              <Button
                size="lg"
                variant="ghost"
                onClick={onDemo}
                className="text-indigo-100 hover:bg-white/10 px-6"
              >
                Ver demo
              </Button>
            </div>
          </Card>
        </section>
      </main>
    </div>
  );
};
