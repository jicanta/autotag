import React from "react";
import { Card, Button, Progress, Badge } from "./ui";
import { TrendingUp, TrendingDown, Settings2, AlertCircle, CheckCircle, Info } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { alerts as alertData } from "./mockData";

const kpis = [
  { label: "Ventas Totales (7d)", value: "2,615", trend: 12.5, icon: TrendingUp },
  { label: "Margen Promedio", value: "34.2%", trend: 1.2, icon: TrendingUp },
  { label: "Precio vs Competencia", value: "+4.1%", trend: -0.8, icon: TrendingDown },
  { label: "Calidad Promedio", value: "87", trend: 3.1, icon: TrendingUp },
  { label: "Productos Activos", value: "184", trend: 0, icon: TrendingUp },
];

const salesVsPriceData = [
  { date: "Lun", ventas: 320, precioPromedio: 42 },
  { date: "Mar", ventas: 410, precioPromedio: 44 },
  { date: "Mié", ventas: 380, precioPromedio: 45 },
  { date: "Jue", ventas: 460, precioPromedio: 43 },
  { date: "Vie", ventas: 520, precioPromedio: 46 },
  { date: "Sáb", ventas: 610, precioPromedio: 48 },
  { date: "Dom", ventas: 490, precioPromedio: 47 },
];

const marginData = [
  { date: "Lun", margen: 26 },
  { date: "Mar", margen: 28 },
  { date: "Mié", margen: 27 },
  { date: "Jue", margen: 29 },
  { date: "Vie", margen: 30 },
  { date: "Sáb", margen: 31 },
  { date: "Dom", margen: 32 },
];

const topProducts = [
  { name: "Mouse Pro", margen: 34, ingresos: 120 },
  { name: "Teclado RGB", margen: 31, ingresos: 98 },
  { name: "Monitor 27", margen: 28, ingresos: 87 },
  { name: "Silla Ergo", margen: 30, ingresos: 75 },
  { name: "Headset ANC", margen: 32, ingresos: 68 },
];

const competitorComparison = [
  { name: "Mouse Pro", mio: 1299, competencia: 1240 },
  { name: "Monitor 27", mio: 5799, competencia: 5890 },
  { name: "Teclado RGB", mio: 1999, competencia: 2150 },
  { name: "Silla Ergo", mio: 3499, competencia: 3350 },
];

const channelDistribution = [
  { name: "Mercado Libre", value: 52 },
  { name: "Shopify", value: 28 },
  { name: "Amazon", value: 20 },
];

const pieColors = ["#3b82f6", "#10b981", "#f59e0b"];

export const DashboardOverview: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1>Panel General</h1>
          <p className="text-muted-foreground mt-2">Visión ejecutiva de la salud de tu negocio</p>
        </div>
        <Button variant="outline">
          <Settings2 className="size-4 mr-2" />
          Personalizar Vista
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="p-4">
            <p className="text-muted-foreground" style={{ fontSize: "14px" }}>{kpi.label}</p>
            <h2 className="mt-2">{kpi.value}</h2>
            <div className={`flex items-center gap-1 mt-2 ${kpi.trend >= 0 ? "text-green-600" : "text-red-600"}`}>
              <kpi.icon className="size-4" />
              <span style={{ fontSize: "14px" }}>{kpi.trend > 0 ? "+" : ""}{kpi.trend}%</span>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <h3 className="mb-4">Ventas por canal</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {channelDistribution.map((channel) => (
            <div key={channel.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <p style={{ fontSize: "14px" }}>{channel.name}</p>
                <span style={{ fontSize: "14px", fontWeight: 500 }}>{channel.value}%</span>
              </div>
              <Progress value={channel.value} />
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-6">
          <h3 className="mb-4">Ventas vs Precio Promedio</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesVsPriceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="date" style={{ fontSize: "12px" }} />
              <YAxis yAxisId="left" style={{ fontSize: "12px" }} />
              <YAxis yAxisId="right" orientation="right" style={{ fontSize: "12px" }} />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="ventas" stroke="#3b82f6" strokeWidth={2} name="Ventas" />
              <Line yAxisId="right" type="monotone" dataKey="precioPromedio" stroke="#10b981" strokeWidth={2} name="Precio Promedio" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4">Evolución del Margen</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={marginData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="date" style={{ fontSize: "12px" }} />
              <YAxis style={{ fontSize: "12px" }} />
              <Tooltip />
              <Area type="monotone" dataKey="margen" stroke="#10b981" fill="#d1fae5" strokeWidth={2} name="Margen" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-6 col-span-2">
          <h3 className="mb-4">Top 5 Productos Rentables</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart layout="vertical" data={topProducts}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis type="number" style={{ fontSize: "12px" }} />
              <YAxis dataKey="name" type="category" style={{ fontSize: "12px" }} />
              <Tooltip />
              <Bar dataKey="ingresos" fill="#3b82f6" name="Ingresos" />
              <Bar dataKey="margen" fill="#10b981" name="Margen %" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-6">
          <h3 className="mb-4">Mi precio vs Competencia</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={competitorComparison}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="name" style={{ fontSize: "12px" }} />
              <YAxis style={{ fontSize: "12px" }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="mio" fill="#3b82f6" name="Mi precio" />
              <Bar dataKey="competencia" fill="#f59e0b" name="Competencia" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-6 col-span-2">
          <h3 className="mb-4">Distribución por canal</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie dataKey="value" data={channelDistribution} cx="50%" cy="50%" outerRadius={80} label>
                {channelDistribution.map((_, index) => (
                  <Cell key={index} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-6">
          <h3 className="mb-4">Timeline de alertas</h3>
          <div className="space-y-3">
            {alertData.map((alert) => {
              const color =
                alert.type === "warning"
                  ? "text-orange-500"
                  : alert.type === "danger"
                    ? "text-red-600"
                    : alert.type === "success"
                      ? "text-green-600"
                      : "text-blue-600";
              const Icon =
                alert.type === "warning" ? AlertCircle :
                alert.type === "danger" ? AlertCircle :
                alert.type === "success" ? CheckCircle : Info;
              return (
                <div key={alert.id} className="flex items-start gap-3 p-4 bg-accent rounded-lg hover:bg-accent/80 transition-colors">
                  <Icon className={`size-5 ${color} flex-shrink-0 mt-0.5`} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p style={{ fontSize: "14px" }}>{alert.message}</p>
                      <span className="text-muted-foreground" style={{ fontSize: "12px" }}>{alert.time}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
};
