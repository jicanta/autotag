import React, { useMemo, useState } from "react";
import { competitorListings as initialCompetitors } from "./mockData";
import { Card, Badge, Button, Table, TableHeader, TableRow, TableHead, TableBody, TableCell, Tabs, TabsContent, TabsList, TabsTrigger, Select, SelectOption, Checkbox } from "./ui";
import { AlertCircle, ExternalLink, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { LineChart, Line, BarChart, Bar, ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from "recharts";

export const CompetitionMonitor: React.FC = () => {
  const [competitors, setCompetitors] = useState(initialCompetitors);
  const [excluded, setExcluded] = useState<typeof initialCompetitors>([]);
  const [activeTab, setActiveTab] = useState("list");

  const marketPriceData = [
    { name: "Mouse Pro", mio: 1299, competidor: 1240, top: 1210 },
    { name: "Teclado", mio: 1999, competidor: 2150, top: 2090 },
    { name: "Monitor", mio: 5799, competidor: 5890, top: 5600 },
  ];

  const priceDistribution = [
    { rango: "< $1000", cantidad: 12 },
    { rango: "$1000-$2000", cantidad: 30 },
    { rango: "$2000-$4000", cantidad: 18 },
    { rango: ">$4000", cantidad: 9 },
  ];

  const variationData = [
    { mes: "Ene", variacion: 1.2 },
    { mes: "Feb", variacion: -0.5 },
    { mes: "Mar", variacion: 2.1 },
    { mes: "Abr", variacion: 1.4 },
    { mes: "May", variacion: 0.6 },
  ];

  const handleToggle = (id: number) => {
    const listing = competitors.find((c) => c.id === id);
    if (!listing) return;
    setCompetitors((prev) => prev.filter((c) => c.id !== id));
    setExcluded((prev) => [...prev, { ...listing, active: false }]);
  };

  const handleRestore = (id: number) => {
    const listing = excluded.find((c) => c.id === id);
    if (!listing) return;
    setExcluded((prev) => prev.filter((c) => c.id !== id));
    setCompetitors((prev) => [...prev, { ...listing, active: true }]);
  };

  const stats = useMemo(() => {
    return {
      productos: competitors.length,
      activos: competitors.filter((c) => c.active).length,
      cambios: 18,
      posicion: 1.7,
    };
  }, [competitors]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1>Monitoreo de Competencia</h1>
        <Button variant="outline">Actualizar ahora</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Productos Monitoreados</p>
          <h2 className="mt-2">{stats.productos}</h2>
        </Card>
        <Card className="p-4">
          <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Competidores Activos</p>
          <h2 className="mt-2">{stats.activos}</h2>
        </Card>
        <Card className="p-4">
          <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Cambios Hoy</p>
          <h2 className="mt-2">{stats.cambios}</h2>
        </Card>
        <Card className="p-4">
          <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Posición Promedio</p>
          <h2 className="mt-2">{stats.posicion}</h2>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-4">
          <TabsTrigger value="list">Listado</TabsTrigger>
          <TabsTrigger value="analysis">Análisis del Mercado</TabsTrigger>
          <TabsTrigger value="excluded">Excluidos</TabsTrigger>
        </TabsList>

        <TabsContent value="list">
          <Card className="p-4 bg-blue-50 border-blue-200 mb-3">
            <div className="flex items-start gap-2">
              <AlertCircle className="size-5 text-blue-600 mt-0.5" />
              <div>
                <p style={{ fontSize: "14px", fontWeight: 500 }} className="text-blue-900">Excluye competidores irrelevantes</p>
                <p className="text-blue-800 mt-1" style={{ fontSize: "14px" }}>Modelos distintos o versiones antiguas no deben afectar tu pricing.</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox checked={false} readOnly />
                  </TableHead>
                  <TableHead>Producto</TableHead>
                  <TableHead>Vendedor</TableHead>
                  <TableHead>Título</TableHead>
                  <TableHead>Mi Precio</TableHead>
                  <TableHead>Su Precio</TableHead>
                  <TableHead>Cambio 24h</TableHead>
                  <TableHead>Reputación</TableHead>
                  <TableHead>Ventas</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Envío</TableHead>
                  <TableHead>Link</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {competitors.map((listing) => (
                  <TableRow key={listing.id}>
                    <TableCell>
                      <Checkbox checked={listing.active} onChange={() => handleToggle(listing.id)} />
                    </TableCell>
                    <TableCell>{listing.product}</TableCell>
                    <TableCell>{listing.seller}</TableCell>
                    <TableCell>{listing.title}</TableCell>
                    <TableCell>${listing.myPrice}</TableCell>
                    <TableCell className={listing.price < listing.myPrice ? "text-red-600" : "text-green-600"}>${listing.price}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {listing.change24h > 0 ? <TrendingUp className="size-4 text-green-600" /> : listing.change24h < 0 ? <TrendingDown className="size-4 text-red-600" /> : <Minus className="size-4 text-muted-foreground" />} 
                        <span>{listing.change24h > 0 ? "+" : ""}{listing.change24h}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        <span>{listing.reputation}%</span>
                      </div>
                    </TableCell>
                    <TableCell>{listing.sales}</TableCell>
                    <TableCell>
                      <Badge variant={listing.stock === "Alto" ? "default" : listing.stock === "Medio" ? "secondary" : "outline"}>{listing.stock}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={listing.shipping === "Gratis" ? "default" : "secondary"}>{listing.shipping}</Badge>
                    </TableCell>
                    <TableCell>
                      <a href={listing.url} className="text-primary inline-flex items-center gap-1" style={{ fontSize: "14px" }}>
                        Abrir <ExternalLink className="size-4" />
                      </a>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="analysis">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p style={{ fontSize: "14px", fontWeight: 500 }}>Evolución de precios vs top competidores</p>
                </div>
                <Select defaultValue="Mouse">
                  <SelectOption value="Mouse">Mouse Pro</SelectOption>
                  <SelectOption value="Teclado">Teclado RGB</SelectOption>
                </Select>
              </div>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={variationData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="mes" style={{ fontSize: "12px" }} />
                  <YAxis style={{ fontSize: "12px" }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="variacion" stroke="#3b82f6" strokeWidth={2} name="Variación promedio" />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-4">
              <p style={{ fontSize: "14px", fontWeight: 500 }} className="mb-3">Distribución de precios del mercado</p>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={priceDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="rango" style={{ fontSize: "12px" }} />
                  <YAxis style={{ fontSize: "12px" }} />
                  <Tooltip />
                  <Bar dataKey="cantidad" fill="#f59e0b" name="# publicaciones" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          <Card className="p-4">
            <p style={{ fontSize: "14px", fontWeight: 500 }} className="mb-3">Ranking de competidores más activos</p>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={marketPriceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="name" style={{ fontSize: "12px" }} />
                <YAxis style={{ fontSize: "12px" }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="mio" fill="#3b82f6" name="Mi precio" />
                <Bar dataKey="competidor" fill="#f59e0b" name="Competidor" />
                <Bar dataKey="top" fill="#8b5cf6" name="Top mercado" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        <TabsContent value="excluded">
          <Card className="p-4 bg-blue-50 border-blue-200 mb-3">
            <div className="flex items-start gap-2">
              <AlertCircle className="size-5 text-blue-600 mt-0.5" />
              <div>
                <p style={{ fontSize: "14px", fontWeight: 500 }} className="text-blue-900">Machine learning activo</p>
                <p className="text-blue-800 mt-1" style={{ fontSize: "14px" }}>Aprendemos de tus exclusiones para mejorar las sugerencias futuras.</p>
              </div>
            </div>
          </Card>
          {excluded.length === 0 ? (
            <div className="text-center py-12">
              <AlertCircle className="size-12 mx-auto mb-4 text-muted-foreground" />
              <h4 className="text-muted-foreground">No hay competidores excluidos</h4>
              <p className="text-muted-foreground mt-2" style={{ fontSize: "14px" }}>
                Los competidores que des-tickees aparecerán aquí
              </p>
            </div>
          ) : (
            <Card className="p-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Producto</TableHead>
                    <TableHead>Vendedor</TableHead>
                    <TableHead>Razón Sugerida</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {excluded.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.product}</TableCell>
                      <TableCell>{item.seller}</TableCell>
                      <TableCell>
                        {item.price < item.myPrice * 0.7 ? "Modelo diferente" : "Segmento distinto"}
                      </TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline" onClick={() => handleRestore(item.id)}>
                          Restaurar
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};
