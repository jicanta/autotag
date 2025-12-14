# Autotag - Especificación Técnica Completa

## 1. DESCRIPCIÓN GENERAL

**Autotag** es una plataforma SaaS para vendedores de eCommerce en marketplaces (principalmente Mercado Libre, Shopify, Amazon) que automatiza la optimización de precios y mejora la calidad de publicaciones. La aplicación está construida con React, TypeScript, Tailwind CSS v4.0 y utiliza componentes de shadcn/ui.

### Objetivo Principal
Proporcionar a vendedores una herramienta integral que:
- Monitorea competencia en tiempo real
- Automatiza repricing con reglas personalizables
- Analiza y mejora la calidad de publicaciones
- Genera reportes de performance con visualizaciones
- Simula escenarios de pricing antes de aplicarlos

---

## 2. ARQUITECTURA DE LA APLICACIÓN

### 2.1 Estructura de Archivos
```
/
├── App.tsx (Entry point - renderiza <Dashboard />)
├── components/
│   ├── Dashboard.tsx (Layout principal + routing)
│   ├── Sidebar.tsx (Navegación con submenús colapsables)
│   ├── DashboardOverview.tsx (Panel General - KPIs y gráficos)
│   ├── Products.tsx (Catálogo con tabs)
│   ├── CompetitionMonitor.tsx (Monitoreo de competencia)
│   ├── PriceOptimization.tsx (Optimización de precios)
│   ├── PublicationQuality.tsx (Calidad de publicaciones)
│   ├── Reports.tsx (Reportes y simulaciones)
│   ├── Configuration.tsx (Configuración general)
│   └── ui/ (Componentes shadcn/ui)
├── styles/
│   └── globals.css (Tailwind v4.0 + Design Tokens)
```

### 2.2 Sistema de Navegación

**Tipo de Vista:**
```typescript
export type View = 
  | "overview" 
  | "products" | "products-catalog" | "products-competition" | "products-pricing" | "products-quality" 
  | "reports" | "reports-performance" | "reports-impact" | "reports-scenarios"
  | "config" | "config-connections" | "config-business" | "config-strategy" | "config-notifications" | "config-users";
```

**Estructura Jerárquica:**
1. **Panel General** (overview)
2. **Catálogo de Productos** (products)
   - Catálogo General (products-catalog)
   - Monitoreo de Competencia (products-competition)
   - Optimización de Precios (products-pricing)
   - Calidad de Publicaciones (products-quality)
3. **Reportes y Simulaciones** (reports)
   - Análisis de Performance (reports-performance)
   - Impacto de Precios (reports-impact)
   - Simulador de Escenarios (reports-scenarios)
4. **Configuración** (config)
   - Cuentas y Conexiones (config-connections)
   - Datos de Negocio (config-business)
   - Estrategia de Pricing (config-strategy)
   - Notificaciones (config-notifications)
   - Usuarios y Permisos (config-users)

---

## 3. SISTEMA DE DISEÑO

### 3.1 Paleta de Colores (globals.css)
```css
:root {
  --background: #ffffff;
  --foreground: oklch(0.145 0 0);
  --card: #ffffff;
  --primary: #030213; /* Negro intenso para elementos activos */
  --primary-foreground: oklch(1 0 0); /* Blanco */
  --secondary: oklch(0.95 0.0058 264.53);
  --muted: #ececf0;
  --muted-foreground: #717182;
  --accent: #e9ebef; /* Gris claro para backgrounds secundarios */
  --accent-foreground: #030213;
  --destructive: #d4183d; /* Rojo para alertas */
  --border: rgba(0, 0, 0, 0.1);
  --input-background: #f3f3f5;
  --radius: 0.625rem; /* 10px - border radius global */
}
```

### 3.2 Tipografía
**IMPORTANTE:** La aplicación usa un sistema de tipografía automático definido en `globals.css`. **NUNCA** uses clases de Tailwind para font-size, font-weight o line-height a menos que el usuario lo solicite explícitamente.

```css
h1 { font-size: var(--text-2xl); font-weight: 500; line-height: 1.5; }
h2 { font-size: var(--text-xl); font-weight: 500; line-height: 1.5; }
h3 { font-size: var(--text-lg); font-weight: 500; line-height: 1.5; }
h4 { font-size: var(--text-base); font-weight: 500; line-height: 1.5; }
p, label, button, input { font-size: var(--text-base); font-weight: 400; line-height: 1.5; }
```

**Para casos específicos de texto pequeño**, usa inline styles:
```tsx
<p style={{ fontSize: "14px" }}>Texto normal</p>
<p style={{ fontSize: "12px" }}>Texto pequeño</p>
<span style={{ fontSize: "14px", fontWeight: "500" }}>Texto medium</span>
```

### 3.3 Espaciado y Layout
- **Padding de páginas principales:** `p-8` (32px)
- **Gaps entre cards:** `gap-4` (16px) o `gap-6` (24px)
- **Padding interno de cards:** `p-4` (16px) o `p-6` (24px)
- **Espaciado vertical entre secciones:** `mb-6` o `mb-8`

### 3.4 Componentes UI (shadcn/ui)
Disponibles en `/components/ui/`:
- **Card**: Contenedor principal con bordes y sombra sutil
- **Badge**: Etiquetas de estado (default, secondary, outline, destructive)
- **Button**: Variantes (default, outline, ghost, destructive)
- **Input, Textarea, Label**: Formularios
- **Select**: Dropdowns con SelectTrigger, SelectContent, SelectItem
- **Switch**: Toggle switches
- **Tabs**: TabsList, TabsTrigger, TabsContent
- **Table**: TableHeader, TableRow, TableHead, TableBody, TableCell
- **Progress**: Barras de progreso
- **Slider**: Control deslizante para rangos
- **Checkbox**: Casillas de verificación

---

## 4. COMPONENTES PRINCIPALES - ESPECIFICACIÓN DETALLADA

### 4.1 SIDEBAR (`Sidebar.tsx`)

**Ubicación:** Barra lateral izquierda fija, ancho 256px (`w-64`).

**Estructura:**
```tsx
<aside className="w-64 bg-card border-r border-border flex flex-col">
  {/* Header con logo y tagline */}
  <div className="p-6 border-b border-border">
    <h1 className="text-primary">Autotag</h1>
    <p className="text-muted-foreground mt-1" style={{ fontSize: "14px", fontWeight: "400" }}>
      Optimización inteligente de eCommerce
    </p>
  </div>
  
  {/* Navegación principal */}
  <nav className="flex-1 p-4 overflow-y-auto">
    {/* Menú items con submenús colapsables */}
  </nav>
  
  {/* Footer con tip del día */}
  <div className="p-4 border-t border-border">
    <div className="bg-accent rounded-lg p-3">
      <p style={{ fontSize: "12px", fontWeight: "500" }}>💡 Tip del día</p>
      <p style={{ fontSize: "12px", fontWeight: "400" }}>
        Ajusta precios según la demanda para maximizar ventas
      </p>
    </div>
  </div>
</aside>
```

**Funcionalidad de Navegación:**
- Items principales con `hasSubmenu: true` pueden expandirse/colapsarse
- Los submenús se muestran indentados (`ml-4`)
- Estado activo: fondo `bg-primary` con texto `text-primary-foreground`
- Estado de sección activa (sin submenu seleccionado): `bg-accent text-accent-foreground`
- Iconos: `lucide-react` (LayoutDashboard, Package, BarChart3, Settings, Eye, DollarSign, FileText, etc.)

**Estados de expansión:**
```typescript
const [productsExpanded, setProductsExpanded] = useState(true);
const [reportsExpanded, setReportsExpanded] = useState(false);
const [configExpanded, setConfigExpanded] = useState(false);
```

**Comportamiento al hacer clic:**
- Si el item tiene submenu, toggle expansión + navegar al primer submenu item si la sección no está activa
- Si no tiene submenu, navegar directamente a esa vista

---

### 4.2 DASHBOARD OVERVIEW (`DashboardOverview.tsx`)

**Vista:** Panel General - Primera vista que ve el usuario.

**Secciones:**

#### 4.2.1 Header
```tsx
<div className="flex items-center justify-between mb-8">
  <div>
    <h1>Panel General</h1>
    <p className="text-muted-foreground mt-2">
      Visión ejecutiva de la salud de tu negocio
    </p>
  </div>
  <Button variant="outline">
    <Settings2 className="size-4 mr-2" />
    Personalizar Vista
  </Button>
</div>
```

#### 4.2.2 KPI Cards (Grid 5 columnas)
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
  <Card className="p-4">
    <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Ventas Totales (7d)</p>
    <h2 className="mt-2">2,615</h2>
    <div className="flex items-center gap-1 mt-2 text-green-600">
      <TrendingUp className="size-4" />
      <span style={{ fontSize: "14px" }}>+12.5%</span>
    </div>
  </Card>
  {/* ... más cards: Margen Promedio, Precio vs Competencia, Calidad Promedio, Productos Activos */}
</div>
```

**Estructura de KPI Card:**
- Texto descriptivo pequeño (14px)
- Métrica principal grande (h2)
- Indicador de cambio con ícono (TrendingUp/TrendingDown) y color (green-600/red-600)

#### 4.2.3 Ventas por Canal
Progress bars horizontales para cada canal (Mercado Libre, Shopify, Amazon):
```tsx
<div className="h-2 bg-accent rounded-full overflow-hidden">
  <div 
    className="h-full bg-primary rounded-full transition-all"
    style={{ width: `${channel.porcentaje}%` }}
  />
</div>
```

#### 4.2.4 Gráficos Principales (Recharts)

**Biblioteca:** `recharts`

**Tipos de gráficos usados:**

1. **LineChart** - Ventas vs Precio Promedio (dual Y-axis)
```tsx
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
```

2. **AreaChart** - Evolución del Margen
3. **BarChart** - Top 5 Productos Rentables (layout="vertical")
4. **BarChart** - Mi Precio vs Competencia (comparación side-by-side)

**Colores de gráficos:**
- Azul: `#3b82f6` (ventas, primario)
- Verde: `#10b981` (márgenes, positivo)
- Naranja: `#f59e0b` (competencia)
- Morado: `#8b5cf6` (análisis avanzado)

#### 4.2.5 Timeline de Alertas
```tsx
<div className="space-y-3">
  {alerts.map((alert) => (
    <div key={alert.id} className="flex items-start gap-3 p-4 bg-accent rounded-lg hover:bg-accent/80 transition-colors">
      {/* Ícono de tipo (AlertCircle, CheckCircle) con color según tipo */}
      {alert.type === "warning" && <AlertCircle className="size-5 text-orange-500 flex-shrink-0 mt-0.5" />}
      {/* ... */}
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <p style={{ fontSize: "14px" }}>{alert.message}</p>
          <span className="text-muted-foreground" style={{ fontSize: "12px" }}>{alert.time}</span>
        </div>
      </div>
    </div>
  ))}
</div>
```

**Tipos de alertas:**
- `warning` (naranja): Cambios de competencia, calidad baja
- `danger` (rojo): Pérdida de posicionamiento, stock crítico
- `success` (verde): Logros, mejoras
- `info` (azul): Información general

---

### 4.3 PRODUCTS (`Products.tsx`)

**Vista:** Catálogo de Productos con 4 tabs.

**Estructura Tabs:**
```tsx
<Tabs value={activeTab} onValueChange={setActiveTab}>
  <TabsList>
    <TabsTrigger value="catalog">Catálogo General</TabsTrigger>
    <TabsTrigger value="competition">Monitoreo de Competencia</TabsTrigger>
    <TabsTrigger value="pricing">Optimización de Precios</TabsTrigger>
    <TabsTrigger value="quality">Calidad de Publicaciones</TabsTrigger>
  </TabsList>
  
  <TabsContent value="catalog">...</TabsContent>
  {/* ... otros tabs */}
</Tabs>
```

**Mapeo de initialTab a tab value:**
```typescript
const getTabValue = (tab: string) => {
  if (tab === "products-catalog" || tab === "products") return "catalog";
  if (tab === "products-competition") return "competition";
  if (tab === "products-pricing") return "pricing";
  if (tab === "products-quality") return "quality";
  return "catalog";
};
```

#### 4.3.1 Tab: Catálogo General

**Stats Cards (4 columnas):**
- Total Productos
- Margen Promedio (con TrendingUp/Down)
- Stock Total
- Productos en Riesgo

**Filtros:**
```tsx
<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
  {/* Search Input con ícono */}
  <div className="md:col-span-2">
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
      <Input placeholder="Buscar por nombre o SKU..." className="pl-10" />
    </div>
  </div>
  {/* Select Categoría */}
  {/* Select Canal */}
</div>
```

**Tabla de Productos:**
```tsx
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
    {/* Rows con datos y badges */}
  </TableBody>
</Table>
```

**Badges de Etiquetas:**
- `"destacado"`: default (azul)
- `"en riesgo"`: destructive (rojo)
- `"bajo margen"`: secondary (gris)
- `"stock crítico"`: destructive (rojo)

**Gráficos de Analytics:**
- 2 PieCharts: Distribución por Categoría y Canal
- BarChart: Rentabilidad por Categoría
- ScatterChart: Stock vs Rotación (ventas)

---

### 4.4 COMPETITION MONITOR (`CompetitionMonitor.tsx`)

**Vista:** Monitoreo de Competencia con sistema de exclusión de competidores.

**Características Principales:**

#### 4.4.1 Stats Cards (4 columnas)
- Productos Monitoreados
- Competidores Activos (dinámico)
- Cambios Hoy
- Posición Promedio

#### 4.4.2 Tabs System (3 tabs)

**Tab 1: Listado de Competidores**
```tsx
<Table>
  <TableHeader>
    <TableRow>
      <TableHead className="w-12">
        <Checkbox checked={false} />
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
    {competitorListings.map((listing) => (
      <TableRow key={listing.id}>
        <TableCell>
          <Checkbox 
            checked={listing.active} 
            onCheckedChange={() => handleToggleCompetitor(listing.id)} 
          />
        </TableCell>
        {/* ... resto de celdas */}
      </TableRow>
    ))}
  </TableBody>
</Table>
```

**Funcionalidad de Exclusión:**
- Al des-tickear un checkbox, el competidor se mueve de `competitorListings` a `excludedListings`
- Se muestra un banner azul explicando por qué excluir competidores (modelos diferentes, versiones antiguas, segmentos distintos)
- El sistema "aprende" de las exclusiones para mejorar detecciones futuras

**Indicadores Visuales:**
- Precio competidor < Mi precio: texto `text-red-600`
- Precio competidor > Mi precio: texto `text-green-600`
- Cambio 24h: TrendingUp (verde), TrendingDown (rojo), Minus (gris) para sin cambios
- Reputación: Estrella amarilla + porcentaje
- Stock: Badge default (Alto), secondary (Medio), outline (Bajo)
- Envío: Badge default (Gratis), secondary (con costo)

**Tab 2: Análisis del Mercado**
- Filtro por producto (Select dropdown)
- LineChart: Evolución de Precios vs Top Competidores (3 líneas)
- BarChart: Distribución de Precios del Mercado (por rangos)
- BarChart horizontal: Ranking de Competidores Más Activos (por cantidad de cambios)
- AreaChart: Variación Promedio de Precios de la Competencia

**Tab 3: Competidores Excluidos**
- Tabla de competidores excluidos
- Columna "Razón Sugerida" (inferida del precio: modelo diferente si < 70% del precio propio)
- Botón "Restaurar" para reactivar competidores
- Estado vacío si no hay exclusiones
- Banner azul de Machine Learning explicando que el sistema aprende

---

### 4.5 PRICE OPTIMIZATION (`PriceOptimization.tsx`)

**Vista:** Optimización de Precios - Reglas automáticas y estrategias por producto.

**Características Principales:**

#### 4.5.1 Stats Cards (4 columnas)
- Reglas Activas
- Productos Optimizados
- Ajustes Hoy
- Ahorro de Tiempo

#### 4.5.2 Tabs System (3 tabs)

**Tab 1: Estrategia por Producto**

**Selector de Producto:**
```tsx
<Select value={selectedProduct?.toString()} onValueChange={(v) => setSelectedProduct(Number(v))}>
  <SelectTrigger className="mt-2">
    <SelectValue placeholder="Elige un producto para analizar..." />
  </SelectTrigger>
  <SelectContent>
    {products.map((product) => (
      <SelectItem key={product.id} value={product.id.toString()}>
        {product.name} - ${product.price}
      </SelectItem>
    ))}
  </SelectContent>
</Select>
```

**Área de Contexto Adicional:**
- Textarea para información libre
- Drag & drop zone para archivos (CSV, Excel, PDF, imágenes)
```tsx
<div 
  className={`border-2 border-dashed rounded-lg p-8 text-center ${isDragging ? "border-primary bg-accent" : "border-border"}`}
  onDragOver={handleDragOver}
  onDragLeave={handleDragLeave}
  onDrop={handleDrop}
>
  <Upload className="size-8 mx-auto mb-2 text-muted-foreground" />
  <p style={{ fontSize: "14px" }}>Arrastra archivos aquí o haz clic para seleccionar</p>
</div>
```

**Card de Estrategia Recomendada:**
```tsx
<Card className="p-6 border-2 border-purple-200 bg-purple-50">
  <div className="flex items-start gap-3 mb-4">
    <div className="p-2 bg-purple-600 rounded-lg">
      <Sparkles className="size-5 text-white" />
    </div>
    <div className="flex-1">
      <h3 className="text-purple-900">Estrategia Recomendada</h3>
      <h2 className="text-purple-900 mt-1">{strategy.strategy}</h2>
    </div>
    <Badge className="bg-purple-600">Margen: {strategy.margin}%</Badge>
  </div>
  
  <div className="mb-6">
    <h4 className="text-purple-900 mb-3">Justificación</h4>
    <div className="space-y-2">
      {strategy.reasoning.map((reason, idx) => (
        <div key={idx} className="flex items-start gap-2">
          <div className="size-1.5 bg-purple-600 rounded-full mt-2 flex-shrink-0" />
          <p className="text-purple-800" style={{ fontSize: "14px" }}>{reason}</p>
        </div>
      ))}
    </div>
  </div>
  
  <div>
    <h4 className="text-purple-900 mb-3">Reglas Sugeridas</h4>
    {/* Cards con reglas implementables */}
  </div>
</Card>
```

**Lógica de Estrategia:**
La función `getRecommendedStrategy()` analiza:
- Diferencia de precio vs competencia
- Volumen de ventas
- Margen actual
- Stock disponible
- Número de competidores

Y genera:
- Estrategia (string): "Reducción agresiva", "Mantener premium", "Optimizar margen"
- Justificación (array de strings): 3 razones basadas en datos
- Reglas sugeridas (array): Cada regla tiene name, description, impact, riskLevel

**Tab 2: Reglas Automáticas**

**Sistema de Prioridades con Drag & Drop:**

```tsx
interface PricingRule {
  id: number;
  name: string;
  condition: string;
  action: string;
  products: number;
  active: boolean;
  priority: number; // 1 es más alta prioridad
}
```

**Banner Informativo:**
```tsx
<div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
  <div className="flex items-start gap-3">
    <AlertCircle className="size-5 text-blue-600 mt-0.5 flex-shrink-0" />
    <div>
      <p style={{ fontSize: "14px", fontWeight: "500" }} className="text-blue-900">
        Orden de Prioridad de Reglas
      </p>
      <p className="text-blue-800 mt-1" style={{ fontSize: "14px" }}>
        Las reglas se evalúan en orden de prioridad. Arrastra las reglas para cambiar su orden.
        La primera regla que coincida con las condiciones de un producto será la que se aplique.
      </p>
    </div>
  </div>
</div>
```

**Componente de Regla con Drag & Drop:**
```tsx
<div
  draggable
  onDragStart={() => handleRuleDragStart(rule.id)}
  onDragOver={(e) => handleRuleDragOver(e, rule.id)}
  onDragEnd={handleRuleDragEnd}
  className={`border rounded-lg p-4 transition-all cursor-move hover:border-primary ${
    draggedRule === rule.id ? "opacity-50" : ""
  } ${!rule.active ? "bg-muted/50" : "bg-card"}`}
>
  <div className="flex items-center gap-4">
    {/* Drag Handle + Priority Badge */}
    <div className="flex items-center gap-3">
      <GripVertical className="size-5 text-muted-foreground flex-shrink-0" />
      <div className="flex items-center justify-center size-8 rounded-full bg-primary/10 flex-shrink-0">
        <span style={{ fontSize: "14px", fontWeight: "600" }} className="text-primary">
          {rule.priority}
        </span>
      </div>
    </div>
    
    {/* Rule Info Grid */}
    <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
      <div>
        <p style={{ fontSize: "12px" }} className="text-muted-foreground">Regla</p>
        <p style={{ fontSize: "14px", fontWeight: "500" }}>{rule.name}</p>
      </div>
      {/* ... condition, action, products */}
    </div>
    
    {/* Actions: Badge, Play/Pause, Delete */}
    <div className="flex items-center gap-2 flex-shrink-0">
      <Badge variant={rule.active ? "default" : "secondary"}>
        {rule.active ? "Activa" : "Pausada"}
      </Badge>
      <Button size="sm" variant="ghost" onClick={() => toggleRuleActive(rule.id)}>
        {rule.active ? <Pause className="size-4" /> : <Play className="size-4" />}
      </Button>
      <Button size="sm" variant="ghost" onClick={() => deleteRule(rule.id)}>
        <Trash2 className="size-4 text-destructive" />
      </Button>
    </div>
  </div>
</div>
```

**Funciones de Drag & Drop:**
```typescript
const handleRuleDragOver = (e: React.DragEvent, targetRuleId: number) => {
  e.preventDefault();
  if (draggedRule === null || draggedRule === targetRuleId) return;
  
  const draggedIndex = pricingRules.findIndex(r => r.id === draggedRule);
  const targetIndex = pricingRules.findIndex(r => r.id === targetRuleId);
  
  const newRules = [...pricingRules];
  const [draggedItem] = newRules.splice(draggedIndex, 1);
  newRules.splice(targetIndex, 0, draggedItem);
  
  // Update priorities based on new order
  const updatedRules = newRules.map((rule, index) => ({
    ...rule,
    priority: index + 1,
  }));
  
  setPricingRules(updatedRules);
};
```

**Formulario de Nueva Regla:**
```tsx
{showNewRule && (
  <Card className="p-4 mb-4 bg-accent">
    <h4 className="mb-4">Crear Nueva Regla</h4>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <Label>Nombre de la regla</Label>
        <Input placeholder="Ej: Competir agresivamente" className="mt-2" />
      </div>
      <div>
        <Label>Aplicar a</Label>
        <Select>
          <SelectTrigger className="mt-2">
            <SelectValue placeholder="Seleccionar productos" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los productos</SelectItem>
            <SelectItem value="category">Por categoría</SelectItem>
            <SelectItem value="specific">Productos específicos</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {/* ... más campos: Condición, Acción */}
    </div>
    <div className="flex gap-2 mt-4">
      <Button>Guardar Regla</Button>
      <Button variant="outline" onClick={() => setShowNewRule(false)}>Cancelar</Button>
    </div>
  </Card>
)}
```

**Tab 3: Configuración General**
(Similar al tab anterior pero con configuraciones globales de pricing)

---

### 4.6 PUBLICATION QUALITY (`PublicationQuality.tsx`)

**Vista:** Calidad de Publicaciones - Análisis y mejora de listings.

#### 4.6.1 Stats Cards (4 columnas)
- Calidad Promedio (78.5/100 con cambio vs semana anterior)
- Publicaciones Óptimas (Score ≥ 80)
- Requieren Mejora (Score < 60)
- Correlación Calidad-Ventas (+68%)

#### 4.6.2 Factores de Calidad (3 columnas)
```tsx
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  <div>
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-2">
        <Image className="size-5 text-blue-500" />
        <span style={{ fontSize: "14px", fontWeight: "500" }}>Imágenes</span>
      </div>
      <span style={{ fontSize: "14px" }}>82%</span>
    </div>
    <Progress value={82} className="h-2" />
    <p className="text-muted-foreground mt-2" style={{ fontSize: "12px" }}>
      Promedio de 4.8 imágenes por publicación
    </p>
  </div>
  {/* ... Descripción, Palabras Clave */}
</div>
```

#### 4.6.3 Listado de Publicaciones

**Card por Producto:**
```tsx
<Card key={pub.id} className="p-6">
  <div className="flex items-start justify-between mb-4">
    <div className="flex-1">
      <h4>{pub.name}</h4>
      <div className="flex items-center gap-4 mt-2 flex-wrap">
        <Badge variant={pub.qualityScore >= 80 ? "default" : pub.qualityScore >= 60 ? "secondary" : "outline"}>
          Calidad: {pub.qualityScore}/100
        </Badge>
        <span className="text-muted-foreground" style={{ fontSize: "14px" }}>
          {pub.images} imágenes
        </span>
        {/* ... más metadata */}
      </div>
    </div>
    <div className="flex gap-2">
      <Button variant="outline" size="sm" onClick={() => setSelectedProduct(pub.id)}>
        Ver Detalles
      </Button>
      <Button size="sm" onClick={() => { setSelectedProduct(pub.id); setIsEditing(true); }}>
        <Edit className="size-4 mr-2" />
        Mejorar
      </Button>
    </div>
  </div>
  
  <Progress value={pub.qualityScore} className="h-2 mb-4" />
  
  <div className="space-y-2">
    {pub.issues.map((issue, idx) => (
      <div key={idx} className="flex items-start gap-2">
        {issue.type === "success" ? (
          <CheckCircle className="size-5 text-green-500 flex-shrink-0 mt-0.5" />
        ) : issue.type === "warning" ? (
          <AlertCircle className="size-5 text-orange-500 flex-shrink-0 mt-0.5" />
        ) : (
          <AlertCircle className="size-5 text-blue-500 flex-shrink-0 mt-0.5" />
        )}
        <p style={{ fontSize: "14px" }}>{issue.message}</p>
      </div>
    ))}
  </div>
</Card>
```

**Tipos de Issues:**
- `success`: Elementos correctos (CheckCircle verde)
- `warning`: Mejoras recomendadas (AlertCircle naranja)
- `info`: Sugerencias adicionales (AlertCircle azul)

#### 4.6.4 Modal de Edición Rápida
```tsx
{selectedPub && isEditing && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <Card className="max-w-3xl w-full max-h-[90vh] overflow-auto">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3>Edición Rápida: {selectedPub.name}</h3>
            <p className="text-muted-foreground mt-1" style={{ fontSize: "14px" }}>
              Calidad actual: {selectedPub.qualityScore}/100
            </p>
          </div>
          <Button variant="ghost" onClick={() => setIsEditing(false)}>✕</Button>
        </div>
        
        <div className="space-y-4">
          <div>
            <Label>Título</Label>
            <Input defaultValue={selectedPub.title} className="mt-2" />
          </div>
          <div>
            <Label>Descripción</Label>
            <Textarea rows={6} className="mt-2" />
          </div>
          <div>
            <Label>Palabras Clave Sugeridas</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              <Badge variant="outline">bluetooth</Badge>
              <Badge variant="outline">inalámbrico</Badge>
              {/* ... más keywords */}
            </div>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p style={{ fontSize: "14px" }} className="text-blue-900">
            💡 <strong>Impacto estimado:</strong> Al implementar estas mejoras, la calidad podría aumentar
            de {selectedPub.qualityScore} a ~{Math.min(100, selectedPub.qualityScore + 15)}/100
          </p>
        </div>
      </div>
    </Card>
  </div>
)}
```

#### 4.6.5 Análisis de Calidad (Tab 2)
- BarChart: Distribución de Puntajes (con celdas de colores según rango)
- BarChart horizontal: Cobertura de Atributos (Título, Descripción, Imágenes, etc.)
- ScatterChart: Correlación Calidad vs Conversión

#### 4.6.6 Top Publicaciones (Tab 3)
- BarChart horizontal de mejores publicaciones
- Card con características comunes (bg-green-50):
  - 6+ imágenes de alta resolución
  - Descripciones de 400-600 caracteres
  - Títulos con palabras clave
  - Especificaciones completas
  - Videos demostrativos

---

### 4.7 REPORTS (`Reports.tsx`)

**Vista:** Reportes y Simulaciones con 3 tabs.

**Header con Selector de Período:**
```tsx
<div className="flex items-center justify-between mb-8">
  <div>
    <h1>Reportes y Simulaciones</h1>
    <p className="text-muted-foreground mt-2">
      Analiza resultados y visualiza escenarios estratégicos
    </p>
  </div>
  <div className="flex gap-3">
    <Select value={period} onValueChange={setPeriod}>
      <SelectTrigger className="w-40">
        <Calendar className="size-4 mr-2" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">Última semana</SelectItem>
        <SelectItem value="month">Último mes</SelectItem>
        <SelectItem value="quarter">Último trimestre</SelectItem>
        <SelectItem value="year">Último año</SelectItem>
      </SelectContent>
    </Select>
    <Button variant="outline">
      <Download className="size-4 mr-2" />
      Exportar
    </Button>
  </div>
</div>
```

#### 4.7.1 Tab 1: Análisis de Performance

**Gráficos:**
1. AreaChart: Evolución de Ventas (azul con fill opacity 0.2)
2. LineChart dual-axis: Ingresos (verde) y Margen % (naranja)
3. BarChart dual-axis: Rendimiento por Categoría (Ventas + Crecimiento %)

**Resumen del Período (4 cards):**
- Total Ventas (con % vs período anterior)
- Ingresos Totales
- Margen Promedio
- Ajustes de Precio (número de cambios realizados)

#### 4.7.2 Tab 2: Impacto de Precios

**LineChart: Correlación Precio-Ventas**
- Dual Y-axis: Precio Promedio (morado) vs Ventas (azul)
- Datos por día de la semana
- Banner azul con insight: "Una reducción del 5.6% en el precio promedio resultó en un aumento del 35% en ventas"

#### 4.7.3 Tab 3: Simulador de Escenarios

**Simulador Interactivo:**
```tsx
<Card className="p-6">
  <h3 className="mb-4">Simulador Interactivo de Precios</h3>
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    <div>
      {/* Control Slider */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <Label>Ajuste de Precio</Label>
          <span style={{ fontSize: "20px", fontWeight: "600" }} className={priceAdjustment[0] < 0 ? "text-red-600" : priceAdjustment[0] > 0 ? "text-green-600" : ""}>
            {priceAdjustment[0] > 0 ? "+" : ""}{priceAdjustment[0]}%
          </span>
        </div>
        <Slider
          value={priceAdjustment}
          onValueChange={setPriceAdjustment}
          min={-30}
          max={30}
          step={1}
        />
        <div className="flex items-center justify-between mt-2 text-muted-foreground" style={{ fontSize: "12px" }}>
          <span>-30%</span>
          <span>0%</span>
          <span>+30%</span>
        </div>
      </div>
      
      {/* Cards de Impacto */}
      <div className="space-y-3">
        <div className="p-4 bg-accent rounded-lg">
          <div className="flex items-center justify-between">
            <span style={{ fontSize: "14px", fontWeight: "500" }}>Impacto en Ventas</span>
            <div className="flex items-center gap-2">
              {parseFloat(simulation.salesChange) > 0 ? (
                <TrendingUp className="size-5 text-green-600" />
              ) : parseFloat(simulation.salesChange) < 0 ? (
                <TrendingDown className="size-5 text-red-600" />
              ) : null}
              <span style={{ fontSize: "18px", fontWeight: "600" }} className={/* ... color class */}>
                {simulation.salesChange > 0 ? "+" : ""}{simulation.salesChange}%
              </span>
            </div>
          </div>
        </div>
        {/* ... Impacto en Margen, Impacto en Ingresos */}
      </div>
      
      <div className="flex gap-2">
        <Button className="flex-1" onClick={runSimulation} disabled={simulationRunning}>
          <Play className="size-4 mr-2" />
          {simulationRunning ? "Simulando..." : "Ejecutar Simulación"}
        </Button>
        <Button variant="outline">
          <Save className="size-4 mr-2" />
          Guardar Escenario
        </Button>
      </div>
    </div>
    
    <div>
      <h4 className="mb-4">Comparación Visual</h4>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={generateSimulationData()}>
          {/* ... */}
          <Bar dataKey="ventas" fill="#3b82f6" name="Ventas" />
          <Bar dataKey="ingresos" fill="#10b981" name="Ingresos" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
</Card>
```

**Cálculo de Simulación (simplificado):**
```typescript
const calculateSimulation = () => {
  const adjustment = priceAdjustment[0];
  const salesImpact = -adjustment * 2.5; // elasticidad
  const marginImpact = adjustment * 0.8;
  const revenueImpact = salesImpact * 0.7 + adjustment * 0.3;
  
  return {
    salesChange: salesImpact.toFixed(1),
    marginChange: marginImpact.toFixed(1),
    revenueChange: revenueImpact.toFixed(1),
  };
};
```

**Análisis de Sensibilidad:**
- LineChart mostrando impacto en rentabilidad según variación de precio (-15% a +15%)

**Escenarios Guardados:**
```tsx
{savedScenarios.map((scenario) => (
  <div key={scenario.id} className="p-4 border border-border rounded-lg hover:border-primary transition-colors">
    <div className="flex items-start justify-between mb-2">
      <div>
        <h4>{scenario.name}</h4>
        <p className="text-muted-foreground mt-1" style={{ fontSize: "14px" }}>
          {scenario.description}
        </p>
      </div>
      <span className="text-muted-foreground" style={{ fontSize: "12px" }}>
        {scenario.date}
      </span>
    </div>
    <div className="grid grid-cols-3 gap-4 mt-3">
      <div className="p-2 bg-accent rounded">
        <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Cambio Precio</p>
        <p style={{ fontSize: "16px", fontWeight: "600" }} className={scenario.priceChange > 0 ? "text-green-600" : "text-red-600"}>
          {scenario.priceChange > 0 ? "+" : ""}{scenario.priceChange}%
        </p>
      </div>
      {/* ... Est. Ventas, Est. Margen */}
    </div>
    <Button variant="outline" size="sm" className="w-full mt-3">
      Cargar Escenario
    </Button>
  </div>
))}
```

---

### 4.8 CONFIGURATION (`Configuration.tsx`)

**Vista:** Configuración con 5 tabs.

#### 4.8.1 Tab 1: Cuentas y Conexiones

**Lista de Plataformas:**
```tsx
{connectedAccounts.map((account) => (
  <div key={account.id} className={`flex items-center justify-between p-4 border rounded-lg ${
    account.status === "connected" ? "border-green-200 bg-green-50" : 
    account.status === "error" ? "border-red-200 bg-red-50" : 
    "border-border"
  }`}>
    <div className="flex items-center gap-3">
      <div className={`size-12 ${account.color} rounded flex items-center justify-center`}>
        <span style={{ fontWeight: "600" }}>{account.icon}</span>
      </div>
      <div>
        <div className="flex items-center gap-2">
          <p style={{ fontSize: "14px", fontWeight: "500" }}>{account.platform}</p>
          {account.status === "connected" && (
            <Badge variant="default" className="bg-green-600">
              <CheckCircle className="size-3 mr-1" />
              Conectado
            </Badge>
          )}
          {/* ... otros estados */}
        </div>
        <p className="text-muted-foreground mt-1" style={{ fontSize: "12px" }}>
          {account.products} productos • Última sync: {account.lastSync}
        </p>
      </div>
    </div>
    <div className="flex gap-2">
      {account.status === "connected" && (
        <>
          <Button size="sm" variant="outline">
            <RefreshCw className="size-4 mr-2" />
            Sincronizar
          </Button>
          <Button size="sm" variant="outline">Configurar</Button>
        </>
      )}
      {account.status === "disconnected" && (
        <Button size="sm">Conectar</Button>
      )}
    </div>
  </div>
))}
```

**Estados de Conexión:**
- `connected`: border verde, bg verde claro, badge verde
- `error`: border rojo, bg rojo claro, badge rojo
- `disconnected`: border normal, badge gris

**Plataformas Soportadas:**
- Mercado Libre (amarillo, ML)
- Shopify (verde, SH)
- Amazon (naranja, AM)
- Tiendanube (azul, TN)
- WooCommerce (morado, WC)

**Configuración de Sincronización:**
```tsx
<div className="flex items-center justify-between p-4 bg-accent rounded-lg">
  <div>
    <p style={{ fontSize: "14px", fontWeight: "500" }}>Sincronización automática</p>
    <p className="text-muted-foreground mt-1" style={{ fontSize: "12px" }}>
      Actualizar productos y precios cada 15 minutos
    </p>
  </div>
  <Switch defaultChecked />
</div>
```

#### 4.8.2 Tab 2: Datos de Negocio

**Formulario de Información:**
- Nombre del negocio (Input)
- Categoría principal (Select: Electrónica, Moda, Hogar, Deportes)
- Margen objetivo general (Input type="number")
- Moneda principal (Select: MXN, USD, ARS, CLP)

**Zona de Drag & Drop para archivos:**
```tsx
<div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
  <p className="text-muted-foreground" style={{ fontSize: "14px" }}>
    Arrastra tu archivo aquí o haz clic para seleccionar
  </p>
  <p className="text-muted-foreground mt-2" style={{ fontSize: "12px" }}>
    Formatos aceptados: .csv, .xlsx, .xls
  </p>
</div>
```

#### 4.8.3 Tab 3: Estrategia de Pricing

**Objetivos de Negocio:**
- Prioridad principal (Select):
  - Maximizar volumen de ventas
  - Maximizar rentabilidad/margen
  - Balance entre volumen y margen
  - Ganar cuota de mercado

**Agresividad Competitiva:**
```tsx
<div>
  <div className="flex items-center justify-between mb-2">
    <span style={{ fontSize: "14px" }}>Conservador</span>
    <span style={{ fontSize: "14px" }}>Agresivo</span>
  </div>
  <input type="range" min="1" max="5" defaultValue="3" className="w-full" />
</div>
```

**Políticas por Categoría:**
```tsx
<div className="p-4 border border-border rounded-lg">
  <div className="flex items-center justify-between mb-3">
    <h4>Periféricos</h4>
    <Badge>Competitivo</Badge>
  </div>
  <div className="grid grid-cols-2 gap-3">
    <div>
      <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Margen objetivo</p>
      <p style={{ fontSize: "14px", fontWeight: "500" }}>28-35%</p>
    </div>
    <div>
      <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Estrategia</p>
      <p style={{ fontSize: "14px", fontWeight: "500" }}>Seguir mercado</p>
    </div>
  </div>
</div>
```

**Reglas de Protección (Switches):**
- Protección de margen mínimo
- Limitar cambios bruscos (máx 15% por día)
- Mantener precios premium

#### 4.8.4 Tab 4: Notificaciones

**Preferencias con Switches:**
- Cambios de precio de competidores
- Nuevos competidores
- Oportunidades de mejora
- Stock crítico
- Reportes semanales
- Notificaciones por WhatsApp

**Configuración de Entrega:**
- Email para notificaciones (Input type="email")
- Número de WhatsApp (Input type="tel")

#### 4.8.5 Tab 5: Usuarios y Permisos

**Lista de Usuarios:**
```tsx
<div className="flex items-center justify-between p-4 border border-border rounded-lg">
  <div className="flex items-center gap-3">
    <div className="size-10 bg-blue-100 rounded-full flex items-center justify-center">
      <span style={{ fontWeight: "600" }}>AD</span>
    </div>
    <div>
      <p style={{ fontSize: "14px", fontWeight: "500" }}>Admin Principal</p>
      <p className="text-muted-foreground" style={{ fontSize: "12px" }}>
        admin@techstore.mx
      </p>
    </div>
  </div>
  <Badge>Administrador</Badge>
</div>
```

**Roles:**
- **Administrador:** Acceso completo
- **Editor:** Puede editar productos y precios, ver reportes
- **Visualizador:** Solo lectura

---

## 5. DATOS Y ESTRUCTURAS

### 5.1 Producto
```typescript
interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  channel: string; // "Mercado Libre" | "Shopify" | "Amazon"
  price: number;
  cost: number;
  stock: number;
  sales30d: number;
  margin: number; // porcentaje
  quality: number; // 0-100
  tags: string[]; // ["destacado", "en riesgo", "bajo margen", "stock crítico"]
}
```

### 5.2 Competidor
```typescript
interface CompetitorListing {
  id: number;
  product: string;
  productId: number;
  seller: string;
  title: string;
  price: number;
  myPrice: number;
  reputation: number; // 0-100
  sales: number;
  stock: "Alto" | "Medio" | "Bajo";
  shipping: "Gratis" | string; // precio o "Gratis"
  url: string;
  change24h: number; // positivo = subida, negativo = bajada
  active: boolean; // si está incluido en análisis
}
```

### 5.3 Regla de Pricing
```typescript
interface PricingRule {
  id: number;
  name: string;
  condition: string; // "Margen < 15%", "Precio competidor < Mi precio"
  action: string; // "No bajar precio", "Igualar precio - $10"
  products: number; // cantidad de productos afectados
  active: boolean;
  priority: number; // 1 = más alta prioridad
}
```

### 5.4 Publicación
```typescript
interface Publication {
  id: number;
  name: string;
  qualityScore: number; // 0-100
  title: string;
  issues: Array<{
    type: "success" | "warning" | "info";
    message: string;
  }>;
  images: number;
  description: string;
  keywords: "Excelente" | "Bueno" | "Regular";
  conversion: number; // porcentaje
}
```

### 5.5 Alerta
```typescript
interface Alert {
  id: number;
  type: "warning" | "danger" | "success" | "info";
  time: string; // "Hace 2h"
  message: string;
}
```

---

## 6. GRÁFICOS Y VISUALIZACIONES

### 6.1 Biblioteca: Recharts

**Instalación:** `import { LineChart, Line, BarChart, Bar, AreaChart, Area, ScatterChart, Scatter, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"`

### 6.2 Configuración Estándar

**ResponsiveContainer:**
```tsx
<ResponsiveContainer width="100%" height={300}>
  {/* Chart Component */}
</ResponsiveContainer>
```

**CartesianGrid:**
```tsx
<CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
```

**Ejes:**
```tsx
<XAxis dataKey="date" style={{ fontSize: "12px" }} />
<YAxis style={{ fontSize: "12px" }} />
```

**Dual Y-Axis:**
```tsx
<YAxis yAxisId="left" style={{ fontSize: "12px" }} />
<YAxis yAxisId="right" orientation="right" style={{ fontSize: "12px" }} />
```

**Tooltip y Legend:**
```tsx
<Tooltip />
<Legend />
```

### 6.3 Tipos de Gráficos Utilizados

**LineChart:**
- Evoluciones temporales
- Comparaciones de métricas
- Correlaciones precio-ventas

**BarChart:**
- Distribuciones por categoría
- Comparaciones entre productos
- Top rankings

**AreaChart:**
- Tendencias con énfasis en volumen
- Márgenes a lo largo del tiempo

**ScatterChart:**
- Correlaciones (calidad vs conversión, stock vs rotación)

**PieChart:**
- Distribuciones porcentuales (canales, categorías)

---

## 7. INTERACTIVIDAD Y ESTADO

### 7.1 Gestión de Estado (React useState)

**Navegación:**
```typescript
const [currentView, setCurrentView] = useState<View>("overview");
```

**Tabs:**
```typescript
const [activeTab, setActiveTab] = useState("catalog");
```

**Filtros:**
```typescript
const [searchTerm, setSearchTerm] = useState("");
const [categoryFilter, setCategoryFilter] = useState("all");
```

**Drag & Drop:**
```typescript
const [isDragging, setIsDragging] = useState(false);
const [draggedRule, setDraggedRule] = useState<number | null>(null);
```

**Modales:**
```typescript
const [isEditing, setIsEditing] = useState(false);
const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
```

**Listas Dinámicas:**
```typescript
const [competitorListings, setCompetitorListings] = useState(initialData);
const [excludedListings, setExcludedListings] = useState<CompetitorListing[]>([]);
```

**Simulaciones:**
```typescript
const [priceAdjustment, setPriceAdjustment] = useState([0]);
const [simulationRunning, setSimulationRunning] = useState(false);
```

### 7.2 useEffect para Sincronización de Tabs

Cuando un componente recibe `initialTab` como prop, debe sincronizar su estado interno:

```typescript
useEffect(() => {
  setActiveTab(getTabValue(initialTab));
}, [initialTab]);
```

---

## 8. CONVENCIONES DE CÓDIGO

### 8.1 Clases CSS de Tailwind

**Responsive:**
- Mobile-first: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`
- Breakpoints: `sm:`, `md:`, `lg:`, `xl:`

**Colores semánticos:**
- Texto principal: `text-foreground`
- Texto secundario: `text-muted-foreground`
- Backgrounds: `bg-background`, `bg-card`, `bg-accent`
- Bordes: `border-border`

**Estados:**
- Hover: `hover:bg-accent`, `hover:border-primary`
- Focus: automático vía `outline-ring/50`
- Active: `bg-primary text-primary-foreground`

**Transiciones:**
```tsx
className="transition-colors hover:bg-accent/80"
```

### 8.2 Iconos (lucide-react)

**Importación:**
```tsx
import { TrendingUp, TrendingDown, AlertCircle, CheckCircle, Star, Search, Filter, ExternalLink, Settings2, Calendar, Download, Play, Pause, Save, Upload, FileText, X, GripVertical, Edit, Sparkles, Target, Bell, Link2, Users, Store, Database, Package, LayoutDashboard, BarChart3, DollarSign, Eye, Minus, Plus, Trash2, RefreshCw } from "lucide-react";
```

**Tamaños:**
- Pequeño: `size-3` (12px)
- Normal: `size-4` (16px)
- Mediano: `size-5` (20px)
- Grande: `size-6` (24px)

**En botones:**
```tsx
<Button>
  <Settings2 className="size-4 mr-2" />
  Configurar
</Button>
```

### 8.3 Formateo de Números

**Moneda:**
```tsx
${product.price.toLocaleString()}
```

**Porcentajes:**
```tsx
{margin.toFixed(1)}%
```

**Con signo:**
```tsx
{value > 0 ? "+" : ""}{value}%
```

---

## 9. CONSIDERACIONES DE UX

### 9.1 Feedback Visual

**Loading States:**
```tsx
<Button disabled={simulationRunning}>
  {simulationRunning ? "Simulando..." : "Ejecutar Simulación"}
</Button>
```

**Estados Vacíos:**
```tsx
{excludedListings.length === 0 ? (
  <div className="text-center py-12">
    <AlertCircle className="size-12 mx-auto mb-4 text-muted-foreground" />
    <h4 className="text-muted-foreground">No hay competidores excluidos</h4>
    <p className="text-muted-foreground mt-2" style={{ fontSize: "14px" }}>
      Los competidores que des-tickees aparecerán aquí
    </p>
  </div>
) : (
  {/* Contenido */}
)}
```

**Banners Informativos:**
```tsx
<Card className="p-4 bg-blue-50 border-blue-200">
  <div className="flex items-start gap-2">
    <AlertCircle className="size-5 text-blue-600 flex-shrink-0 mt-0.5" />
    <div>
      <p style={{ fontSize: "14px", fontWeight: "500" }} className="text-blue-900">
        Título del Banner
      </p>
      <p className="text-blue-800 mt-1" style={{ fontSize: "14px" }}>
        Texto explicativo...
      </p>
    </div>
  </div>
</Card>
```

**Colores de Banners:**
- Azul (`bg-blue-50 border-blue-200`): Información, tips
- Verde (`bg-green-50 border-green-200`): Éxito, mejores prácticas
- Amarillo/Naranja (`bg-orange-50 border-orange-200`): Advertencias
- Morado (`bg-purple-50 border-purple-200`): Estrategias, IA

### 9.2 Accesibilidad

**Labels asociados:**
```tsx
<Label htmlFor="business-name">Nombre del negocio</Label>
<Input id="business-name" />
```

**Screen readers:**
```tsx
<Button>
  <Trash2 className="size-4" />
  <span className="sr-only">Eliminar</span>
</Button>
```

**Focus visible:** Automático vía `outline-ring/50` en globals.css

---

## 10. PRÓXIMOS PASOS - INTEGRACIÓN SUPABASE

### 10.1 Tablas Necesarias

**products:**
```sql
id, user_id, name, sku, category, channel, price, cost, stock, sales_30d, margin, quality, tags, created_at, updated_at
```

**competitors:**
```sql
id, product_id, seller, title, price, reputation, sales, stock, shipping, url, change_24h, active, created_at, updated_at
```

**pricing_rules:**
```sql
id, user_id, name, condition, action, products_count, active, priority, created_at, updated_at
```

**publications:**
```sql
id, product_id, quality_score, title, images_count, description_length, keywords_quality, conversion_rate, issues, created_at, updated_at
```

**alerts:**
```sql
id, user_id, type, message, time, read, created_at
```

**users:**
```sql
id, email, name, role, avatar_initials, created_at
```

**configurations:**
```sql
id, user_id, business_name, category, target_margin, currency, auto_sync, apply_auto_pricing, sync_stock, created_at, updated_at
```

### 10.2 Funciones y Políticas RLS

**Row Level Security:** Todos los datos filtrados por `user_id`

**Realtime subscriptions:**
- Cambios en competidores
- Nuevas alertas
- Actualizaciones de precios

---

## 11. RESUMEN DE DISEÑO VISUAL

### 11.1 Paleta de Colores de Datos
- **Azul (`#3b82f6`):** Ventas, métricas principales
- **Verde (`#10b981`):** Márgenes, éxitos, positivo
- **Rojo (`#d4183d`, red-600):** Alertas, negativos
- **Naranja (`#f59e0b`):** Competencia, advertencias
- **Morado (`#8b5cf6`):** Análisis, estrategias IA
- **Amarillo:** Badges de Mercado Libre, oro para calidad

### 11.2 Jerarquía Tipográfica
- **h1:** Títulos de página (var(--text-2xl), peso 500)
- **h2:** KPIs grandes (var(--text-xl), peso 500)
- **h3:** Títulos de sección (var(--text-lg), peso 500)
- **h4:** Subtítulos (var(--text-base), peso 500)
- **p, span:** Texto normal (16px base)
- **14px:** Metadatos, descripciones
- **12px:** Labels pequeños, timestamps

### 11.3 Espaciado Consistente
- **Entre secciones:** `mb-6` o `mb-8`
- **Padding de cards:** `p-4` (16px) o `p-6` (24px)
- **Gaps en grids:** `gap-4` (16px) o `gap-6` (24px)
- **Espaciado interno de elementos:** `gap-2` (8px), `gap-3` (12px)

### 11.4 Borders y Radios
- **Border radius:** `rounded-lg` (10px - var(--radius))
- **Border color:** `border-border` (rgba(0, 0, 0, 0.1))
- **Cards:** Borde sutil con sombra implícita
- **Inputs:** Fondo `bg-input-background` (#f3f3f5)

---

## 12. CHECKLIST DE IMPLEMENTACIÓN

Para implementar esta aplicación desde cero:

- [ ] Configurar proyecto React + TypeScript + Tailwind v4.0
- [ ] Copiar `globals.css` con design tokens
- [ ] Instalar componentes shadcn/ui necesarios
- [ ] Instalar dependencias: recharts, lucide-react
- [ ] Crear estructura de carpetas `/components` y `/components/ui`
- [ ] Implementar `App.tsx` → `Dashboard.tsx`
- [ ] Implementar `Sidebar.tsx` con navegación jerárquica
- [ ] Implementar `DashboardOverview.tsx` con KPIs y gráficos
- [ ] Implementar `Products.tsx` con tabs (Catálogo, Competencia, Pricing, Calidad)
- [ ] Implementar `CompetitionMonitor.tsx` con sistema de exclusión
- [ ] Implementar `PriceOptimization.tsx` con drag & drop de reglas
- [ ] Implementar `PublicationQuality.tsx` con análisis y edición
- [ ] Implementar `Reports.tsx` con simulador interactivo
- [ ] Implementar `Configuration.tsx` con 5 tabs
- [ ] Conectar con Supabase para persistencia
- [ ] Implementar autenticación de usuarios
- [ ] Configurar Row Level Security en Supabase
- [ ] Implementar sincronización en tiempo real
- [ ] Testing y optimización de rendimiento

---

**NOTA FINAL:** Esta especificación documenta el estado actual completo de la aplicación Autotag. Cada componente, función y decisión de diseño ha sido detallada para permitir la recreación exacta o evolución de la plataforma. La aplicación está lista para conectarse a Supabase para persistencia de datos y funcionalidad multi-usuario.
