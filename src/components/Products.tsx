import React, { useEffect, useMemo, useState } from "react";
import { View } from "./types";
import { products as mockProducts, Product } from "./mockData";
import { Card, Badge, Button, Input, Select, SelectOption, Tabs, TabsContent, TabsList, TabsTrigger, Table, TableHead, TableRow, TableHeader, TableCell, TableBody } from "./ui";
import { Search, TrendingUp, TrendingDown, ArrowUpRight } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, CartesianGrid, XAxis, YAxis, Legend, ScatterChart, Scatter } from "recharts";
import { useDataContext } from "./DataContext";

interface ProductsProps {
  initialTab: View;
}

const getTabValue = (tab: View) => {
  if (tab === "products-catalog" || tab === "products") return "catalog";
  if (tab === "products-competition") return "competition";
  if (tab === "products-pricing") return "pricing";
  if (tab === "products-quality") return "quality";
  return "catalog";
};

const categories = ["Periféricos", "Monitores", "Muebles", "Audio", "General"];
const channels = ["Mercado Libre", "Shopify", "Amazon"];

export const Products: React.FC<ProductsProps> = ({ initialTab }) => {
  const [activeTab, setActiveTab] = useState(getTabValue(initialTab));
  const { products, loading, source, refreshProducts, createProduct, user } = useDataContext();
  const [search, setSearch] = useState("");
  const [channelFilter, setChannelFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [newProduct, setNewProduct] = useState({
    name: "",
    sku: "",
    price: "",
    stock: "",
    channel: "web",
    tags: "",
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(getTabValue(initialTab));
  }, [initialTab]);

  const categoryData = useMemo(() => {
    return categories.map((category) => ({
      name: category,
      value: products.filter((p) => p.category === category).length,
    }));
  }, [products]);

  const channelData = useMemo(() => {
    return channels.map((channel) => ({
      name: channel,
      value: products.filter((p) => p.channel === channel).length,
    }));
  }, [products]);

  const rentabilityData = useMemo(() => {
    return categories.map((category) => ({
      name: category,
      margen: Math.round(
        products.filter((p) => p.category === category).reduce((acc, p) => acc + p.margin, 0) /
          Math.max(products.filter((p) => p.category === category).length, 1)
      ),
    }));
  }, [products]);

  const scatterData = products.map((p) => ({ name: p.name, x: p.stock, y: p.sales30d }));

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase());
      const matchesChannel = channelFilter === "all" || p.channel === channelFilter;
      const matchesCategory = categoryFilter === "all" || p.category === categoryFilter;
      return matchesSearch && matchesChannel && matchesCategory;
    });
  }, [products, search, channelFilter, categoryFilter]);

  const averageMargin = useMemo(() => {
    if (products.length === 0) return "0.0";
    return (products.reduce((a, p) => a + p.margin, 0) / products.length).toFixed(1);
  }, [products]);

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (!newProduct.name || !newProduct.sku) {
      setFormError("Completa al menos nombre y SKU");
      return;
    }

    try {
      await createProduct({
        name: newProduct.name,
        sku: newProduct.sku,
        price: Number(newProduct.price) || 0,
        stock: Number(newProduct.stock) || 0,
        channel: newProduct.channel,
        status: "active",
        tags: newProduct.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      });
      setFormSuccess("Producto creado en tu cuenta");
      setNewProduct({ name: "", sku: "", price: "", stock: "", channel: "web", tags: "" });
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "No se pudo crear el producto");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1>Catálogo de Productos</h1>
        <div className="flex items-center gap-2">
          <Badge variant="outline">{source === "mock" ? "Mock" : "Backend"}</Badge>
          <Button onClick={refreshProducts} disabled={loading}>
            {loading ? "Actualizando..." : "Refrescar"}
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-4">
          <TabsTrigger value="catalog">Catálogo General</TabsTrigger>
          <TabsTrigger value="competition">Monitoreo de Competencia</TabsTrigger>
          <TabsTrigger value="pricing">Optimización de Precios</TabsTrigger>
          <TabsTrigger value="quality">Calidad de Publicaciones</TabsTrigger>
        </TabsList>

        <TabsContent value="catalog" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-4">
              <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Total Productos</p>
              <h2 className="mt-2">{products.length}</h2>
            </Card>
            <Card className="p-4">
              <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Margen Promedio</p>
              <h2 className="mt-2">{averageMargin}%</h2>
              <div className="flex items-center gap-1 mt-2 text-green-600">
                <TrendingUp className="size-4" />
                <span style={{ fontSize: "14px" }}>+1.2%</span>
              </div>
            </Card>
            <Card className="p-4">
              <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Stock Total</p>
              <h2 className="mt-2">{products.reduce((a, p) => a + p.stock, 0)}</h2>
            </Card>
            <Card className="p-4">
              <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Productos en Riesgo</p>
              <h2 className="mt-2">{products.filter((p) => p.tags.includes("en riesgo") || p.tags.includes("stock crítico")).length}</h2>
              <div className="flex items-center gap-1 mt-2 text-red-600">
                <TrendingDown className="size-4" />
                <span style={{ fontSize: "14px" }}>Atender hoy</span>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre o SKU..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <Select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <SelectOption value="all">Todas las categorías</SelectOption>
            {categories.map((category) => (
              <SelectOption key={category} value={category}>{category}</SelectOption>
            ))}
          </Select>
          <Select value={channelFilter} onChange={(e) => setChannelFilter(e.target.value)}>
            <SelectOption value="all">Todos los canales</SelectOption>
            {channels.map((channel) => (
              <SelectOption key={channel} value={channel}>{channel}</SelectOption>
            ))}
          </Select>
          </div>

          <Card className="p-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="mb-1">Agregar producto propio</h4>
                  <p className="text-muted-foreground" style={{ fontSize: "14px" }}>
                    Regístrate o inicia sesión para guardar en tu backend. Admin/admin sigue disponible en modo mock.
                  </p>
                </div>
                <Badge variant={source === "backend" ? "default" : "secondary"}>
                  {source === "backend" ? "Conectado" : "Mock local"}
                </Badge>
              </div>
              <form className="grid grid-cols-1 md:grid-cols-6 gap-2" onSubmit={handleCreateProduct}>
                <Input
                  placeholder="Nombre"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct((p) => ({ ...p, name: e.target.value }))}
                  className="md:col-span-2"
                />
                <Input
                  placeholder="SKU"
                  value={newProduct.sku}
                  onChange={(e) => setNewProduct((p) => ({ ...p, sku: e.target.value }))}
                />
                <Input
                  type="number"
                  placeholder="Precio"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct((p) => ({ ...p, price: e.target.value }))}
                />
                <Input
                  type="number"
                  placeholder="Stock"
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct((p) => ({ ...p, stock: e.target.value }))}
                />
                <Select
                  value={newProduct.channel}
                  onChange={(e) => setNewProduct((p) => ({ ...p, channel: e.target.value }))}
                >
                  <SelectOption value="marketplace">Mercado Libre</SelectOption>
                  <SelectOption value="web">Shopify</SelectOption>
                  <SelectOption value="amazon">Amazon</SelectOption>
                </Select>
                <Input
                  placeholder="Tags separados por coma (primero = categoría)"
                  value={newProduct.tags}
                  onChange={(e) => setNewProduct((p) => ({ ...p, tags: e.target.value }))}
                  className="md:col-span-4"
                />
                <Button
                  type="submit"
                  disabled={loading || source === "mock" || !user}
                  className="md:col-span-2"
                >
                  {loading ? "Guardando..." : source === "backend" ? "Guardar" : "Conectar para guardar"}
                </Button>
              </form>
              {formError && <p className="text-sm text-red-500">{formError}</p>}
              {formSuccess && <p className="text-sm text-green-600">{formSuccess}</p>}
            </div>
          </Card>

          <Card className="p-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Producto</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>Categoría</TableHead>
                  <TableHead>Canal</TableHead>
                  <TableHead>Precio</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Ventas 30d</TableHead>
                  <TableHead>Margen</TableHead>
                  <TableHead>Calidad</TableHead>
                  <TableHead>Etiquetas</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
            <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>{product.name}</TableCell>
                    <TableCell className="text-muted-foreground">{product.sku}</TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell>{product.channel}</TableCell>
                    <TableCell>${product.price.toLocaleString()}</TableCell>
                    <TableCell>{product.stock}</TableCell>
                    <TableCell>{product.sales30d}</TableCell>
                    <TableCell>{product.margin}%</TableCell>
                    <TableCell>
                      <Badge variant={product.quality > 85 ? "default" : "secondary"}>{product.quality}</Badge>
                    </TableCell>
                    <TableCell className="space-x-1">
                      {product.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant={tag === "en riesgo" || tag === "stock crítico" ? "destructive" : tag === "bajo margen" ? "secondary" : "default"}
                        >
                          {tag}
                        </Badge>
                      ))}
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">
                        <ArrowUpRight className="size-4 mr-1" />
                        Ver
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card className="p-4">
              <h4 className="mb-3">Distribución por Categoría</h4>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={80} label>
                    {categoryData.map((_, index) => (
                      <Cell key={index} fill={["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6"][index % 4]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>
            <Card className="p-4">
              <h4 className="mb-3">Distribución por Canal</h4>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={channelData} dataKey="value" nameKey="name" outerRadius={80} label>
                    {channelData.map((_, index) => (
                      <Cell key={index} fill={["#3b82f6", "#10b981", "#f59e0b"][index % 3]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>
            <Card className="p-4">
              <h4 className="mb-3">Rentabilidad por Categoría</h4>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={rentabilityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="name" style={{ fontSize: "12px" }} />
                  <YAxis style={{ fontSize: "12px" }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="margen" fill="#10b981" name="Margen %" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          <Card className="p-4">
            <h4 className="mb-3">Stock vs Rotación</h4>
            <ResponsiveContainer width="100%" height={260}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="x" name="Stock" style={{ fontSize: "12px" }} />
                <YAxis dataKey="y" name="Ventas" style={{ fontSize: "12px" }} />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                <Scatter data={scatterData} fill="#3b82f6" />
              </ScatterChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        <TabsContent value="competition">
          <p className="text-muted-foreground">Usa el menú de la izquierda para abrir Monitoreo de Competencia.</p>
        </TabsContent>
        <TabsContent value="pricing">
          <p className="text-muted-foreground">Usa el menú de la izquierda para abrir Optimización de Precios.</p>
        </TabsContent>
        <TabsContent value="quality">
          <p className="text-muted-foreground">Usa el menú de la izquierda para abrir Calidad de Publicaciones.</p>
        </TabsContent>
      </Tabs>
    </div>
  );
};
