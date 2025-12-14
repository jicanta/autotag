import React, { DragEvent, useEffect, useMemo, useState } from "react";
import { Card, Badge, Button, Select, SelectOption, Slider, Textarea } from "./ui";
import { products, pricingRules as initialRules, PricingRule, PricingStrategy, savedScenarios } from "./mockData";
import { AlertCircle, Play, Save, Upload, Sparkles, GripVertical } from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, Legend, LineChart, Line } from "recharts";

const buildStrategy = (priceGap: number, margin: number, stock: number): PricingStrategy => {
  if (priceGap > 5 && stock > 50) {
    return {
      strategy: "Reducción agresiva",
      margin: Math.max(margin - 4, 10),
      reasoning: [
        "Competencia está por debajo, necesitamos recuperar share",
        "Stock saludable permite ser agresivos",
        "Elasticidad alta en la categoría",
      ],
      rules: [
        { name: "Match -3%", description: "Igualar precio -3% para 7 días", impact: "+12% ventas", riskLevel: "Medio" },
        { name: "Proteger margen", description: "No bajar bajo 15%", impact: "Margen estable", riskLevel: "Bajo" },
      ],
    };
  }
  if (margin > 30) {
    return {
      strategy: "Mantener premium",
      margin,
      reasoning: [
        "Margen saludable permite precio premium",
        "Competidores no presionan el precio",
        "Marca percibida como superior",
      ],
      rules: [
        { name: "+5% premium", description: "Aumentar 5% en best sellers", impact: "+6% margen", riskLevel: "Medio" },
        { name: "Monitoreo diario", description: "Alertar si brecha > 10%", impact: "Control competitivo", riskLevel: "Bajo" },
      ],
    };
  }
  return {
    strategy: "Optimizar margen",
    margin: margin + 2,
    reasoning: [
      "Brecha de precio equilibrada",
      "Podemos subir puntos de margen sin perder share",
      "Stock controlado, sin necesidad de liquidar",
    ],
    rules: [
      { name: "+2% gradual", description: "Subir 2% durante 14 días", impact: "+4% margen", riskLevel: "Bajo" },
      { name: "No superar top", description: "Mantenerse < 8% por encima", impact: "Estabilidad", riskLevel: "Medio" },
    ],
  };
};

export const PriceOptimization: React.FC = () => {
  const [selectedProductId, setSelectedProductId] = useState<number | null>(products[0]?.id ?? null);
  const [isDragging, setIsDragging] = useState(false);
  const [draggedRule, setDraggedRule] = useState<number | null>(null);
  const [rules, setRules] = useState<PricingRule[]>(initialRules);
  const [priceAdjustment, setPriceAdjustment] = useState([0]);
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [notes, setNotes] = useState("");

  const selectedProduct = useMemo(() => products.find((p) => p.id === selectedProductId), [selectedProductId]);

  const strategy = useMemo(() => {
    if (!selectedProduct) {
      return buildStrategy(0, 20, 0);
    }
    const priceGap = 5;
    return buildStrategy(priceGap, selectedProduct.margin, selectedProduct.stock);
  }, [selectedProduct]);

  useEffect(() => {
    setSelectedProductId(products[0]?.id ?? null);
  }, []);

  const onDragStart = (id: number) => setDraggedRule(id);
  const onDragOver = (event: DragEvent<HTMLDivElement>, id: number) => {
    event.preventDefault();
    if (draggedRule === null || draggedRule === id) return;
    const currentIndex = rules.findIndex((r) => r.id === draggedRule);
    const targetIndex = rules.findIndex((r) => r.id === id);
    const newRules = [...rules];
    const [moved] = newRules.splice(currentIndex, 1);
    newRules.splice(targetIndex, 0, moved);
    setRules(newRules.map((r, idx) => ({ ...r, priority: idx + 1 })));
  };

  const onDragEnd = () => setDraggedRule(null);

  const calculateSimulation = () => {
    const adjustment = priceAdjustment[0];
    const salesImpact = -adjustment * 2.5;
    const marginImpact = adjustment * 0.8;
    const revenueImpact = salesImpact * 0.7 + adjustment * 0.3;
    return {
      salesChange: Number(salesImpact.toFixed(1)),
      marginChange: Number(marginImpact.toFixed(1)),
      revenueChange: Number(revenueImpact.toFixed(1)),
    };
  };

  const runSimulation = () => {
    setSimulationRunning(true);
    setTimeout(() => setSimulationRunning(false), 600);
  };

  const simulation = calculateSimulation();
  const sensitivityData = Array.from({ length: 7 }).map((_, idx) => {
    const delta = -15 + idx * 5;
    const marginChange = delta * 0.8;
    return { delta, margin: marginChange };
  });

  const generateSimulationData = () => [
    { name: "Actual", ventas: 100, ingresos: 100 },
    { name: "Simulación", ventas: 100 + simulation.salesChange, ingresos: 100 + simulation.revenueChange },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1>Optimización de Precios</h1>
        <Button variant="outline">Aplicar reglas</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Reglas activas</p>
          <h2 className="mt-2">{rules.length}</h2>
        </Card>
        <Card className="p-4">
          <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Productos optimizados</p>
          <h2 className="mt-2">112</h2>
        </Card>
        <Card className="p-4">
          <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Ahorro de tiempo</p>
          <h2 className="mt-2">12.4h/sem</h2>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-4 lg:col-span-2">
          <h3 className="mb-2">Estrategia por producto</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <p style={{ fontSize: "14px" }}>Producto</p>
              <Select value={selectedProductId?.toString()} onChange={(e) => setSelectedProductId(Number(e.target.value))}>
                {products.map((product) => (
                  <SelectOption key={product.id} value={product.id.toString()}>
                    {product.name} - ${product.price}
                  </SelectOption>
                ))}
              </Select>
            </div>
            <div>
              <p style={{ fontSize: "14px" }}>Área de contexto</p>
              <Textarea placeholder="Notas, adjuntos, restricciones" value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>
          </div>

          <div
            className={`border-2 border-dashed rounded-lg p-6 text-center ${isDragging ? "border-primary bg-accent" : "border-border"}`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
            }}
          >
            <Upload className="size-8 mx-auto mb-2 text-muted-foreground" />
            <p style={{ fontSize: "14px" }}>Arrastra archivos aquí o haz clic para seleccionar</p>
          </div>

          <Card className="p-6 border-2 border-purple-200 bg-purple-50 mt-4">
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
              <h4 className="text-purple-900 mb-3">Reglas sugeridas</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {strategy.rules.map((rule, idx) => (
                  <Card key={idx} className="p-3 bg-white border-purple-100">
                    <div className="flex items-center justify-between mb-2">
                      <p style={{ fontSize: "14px", fontWeight: 500 }}>{rule.name}</p>
                      <Badge variant={rule.riskLevel === "Alto" ? "destructive" : "secondary"}>{rule.riskLevel}</Badge>
                    </div>
                    <p className="text-muted-foreground" style={{ fontSize: "14px" }}>{rule.description}</p>
                    <p className="text-green-700 mt-2" style={{ fontSize: "14px" }}>{rule.impact}</p>
                  </Card>
                ))}
              </div>
            </div>
          </Card>
        </Card>

        <Card className="p-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-3">
            <div className="flex items-start gap-3">
              <AlertCircle className="size-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <p style={{ fontSize: "14px", fontWeight: 500 }} className="text-blue-900">Orden de prioridad</p>
                <p className="text-blue-800 mt-1" style={{ fontSize: "14px" }}>Arrastra las reglas para cambiar el orden. La primera coincidencia se aplica.</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {rules.map((rule) => (
              <div
                key={rule.id}
                draggable
                onDragStart={() => onDragStart(rule.id)}
                onDragOver={(e) => onDragOver(e, rule.id)}
                onDragEnd={onDragEnd}
                className="border rounded-lg p-4 transition-all cursor-move hover:border-primary"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GripVertical className="size-4 text-muted-foreground" />
                    <p style={{ fontSize: "14px", fontWeight: 500 }}>{rule.name}</p>
                  </div>
                  <Badge variant="secondary">#{rule.priority}</Badge>
                </div>
                <p className="text-muted-foreground mt-1" style={{ fontSize: "14px" }}>{rule.condition}</p>
                <p className="mt-1" style={{ fontSize: "14px" }}>{rule.action}</p>
                <p className="text-muted-foreground mt-1" style={{ fontSize: "12px" }}>{rule.products} productos</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-3">
            <h4>Simulador de impacto</h4>
            <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Ajusta el precio y observa impacto estimado.</p>
            <Slider
              min={-15}
              max={15}
              step={1}
              value={priceAdjustment[0]}
              onChange={(e) => setPriceAdjustment([Number((e.target as HTMLInputElement).value)])}
            />
            <div className="grid grid-cols-3 gap-3">
              <Card className="p-3">
                <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Cambio ventas</p>
                <span style={{ fontSize: "18px", fontWeight: 600 }} className={simulation.salesChange > 0 ? "text-green-600" : "text-red-600"}>
                  {simulation.salesChange > 0 ? "+" : ""}{simulation.salesChange}%
                </span>
              </Card>
              <Card className="p-3">
                <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Impacto margen</p>
                <span style={{ fontSize: "18px", fontWeight: 600 }} className={simulation.marginChange > 0 ? "text-green-600" : "text-red-600"}>
                  {simulation.marginChange > 0 ? "+" : ""}{simulation.marginChange}%
                </span>
              </Card>
              <Card className="p-3">
                <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Impacto ingresos</p>
                <span style={{ fontSize: "18px", fontWeight: 600 }} className={simulation.revenueChange > 0 ? "text-green-600" : "text-red-600"}>
                  {simulation.revenueChange > 0 ? "+" : ""}{simulation.revenueChange}%
                </span>
              </Card>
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
            <h4 className="mb-3">Comparación visual</h4>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={generateSimulationData()}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="name" style={{ fontSize: "12px" }} />
                <YAxis style={{ fontSize: "12px" }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="ventas" fill="#3b82f6" name="Ventas" />
                <Bar dataKey="ingresos" fill="#10b981" name="Ingresos" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <h4 className="mb-3">Análisis de sensibilidad</h4>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={sensitivityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="delta" style={{ fontSize: "12px" }} />
            <YAxis style={{ fontSize: "12px" }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="margin" stroke="#8b5cf6" strokeWidth={2} name="Impacto margen" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-4">
        <h4 className="mb-3">Escenarios guardados</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {savedScenarios.map((scenario) => (
            <div key={scenario.id} className="p-4 border border-border rounded-lg hover:border-primary transition-colors">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4>{scenario.name}</h4>
                  <p className="text-muted-foreground mt-1" style={{ fontSize: "14px" }}>{scenario.description}</p>
                </div>
                <span className="text-muted-foreground" style={{ fontSize: "12px" }}>{scenario.date}</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-2 bg-accent rounded">
                  <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Cambio Precio</p>
                  <p style={{ fontSize: "16px", fontWeight: 600 }} className={scenario.priceChange > 0 ? "text-green-600" : "text-red-600"}>
                    {scenario.priceChange > 0 ? "+" : ""}{scenario.priceChange}%
                  </p>
                </div>
                <div className="p-2 bg-accent rounded">
                  <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Est. Ventas</p>
                  <p style={{ fontSize: "16px", fontWeight: 600 }} className={scenario.salesChange > 0 ? "text-green-600" : "text-red-600"}>
                    {scenario.salesChange > 0 ? "+" : ""}{scenario.salesChange}%
                  </p>
                </div>
                <div className="p-2 bg-accent rounded">
                  <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Est. Margen</p>
                  <p style={{ fontSize: "16px", fontWeight: 600 }} className={scenario.marginChange > 0 ? "text-green-600" : "text-red-600"}>
                    {scenario.marginChange > 0 ? "+" : ""}{scenario.marginChange}%
                  </p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-3">Cargar escenario</Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
