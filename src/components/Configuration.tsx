import React, { useEffect, useState } from "react";
import { View } from "./types";
import { Card, Badge, Button, Tabs, TabsList, TabsTrigger, TabsContent, Select, SelectOption, Input, Switch, Textarea } from "./ui";
import { CheckCircle, RefreshCw, AlertCircle } from "lucide-react";

interface ConfigurationProps {
  initialTab: View;
}

const getTabValue = (tab: View) => {
  if (tab === "config-connections" || tab === "config") return "connections";
  if (tab === "config-business") return "business";
  if (tab === "config-strategy") return "strategy";
  if (tab === "config-notifications") return "notifications";
  if (tab === "config-users") return "users";
  return "connections";
};

const connectedAccounts = [
  { id: 1, platform: "Mercado Libre", status: "connected", products: 120, lastSync: "hace 2h", color: "bg-yellow-200", icon: "ML" },
  { id: 2, platform: "Shopify", status: "connected", products: 84, lastSync: "hace 1h", color: "bg-green-200", icon: "SH" },
  { id: 3, platform: "Amazon", status: "error", products: 0, lastSync: "-", color: "bg-orange-200", icon: "AM" },
];

const users = [
  { id: 1, name: "Admin Principal", email: "admin@techstore.mx", role: "Administrador" },
  { id: 2, name: "Analista", email: "analista@techstore.mx", role: "Editor" },
  { id: 3, name: "Stakeholder", email: "stake@techstore.mx", role: "Visualizador" },
];

export const Configuration: React.FC<ConfigurationProps> = ({ initialTab }) => {
  const [activeTab, setActiveTab] = useState(getTabValue(initialTab));

  useEffect(() => {
    setActiveTab(getTabValue(initialTab));
  }, [initialTab]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1>Configuración</h1>
        <Button variant="outline">Guardar cambios</Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-4">
          <TabsTrigger value="connections">Conexiones</TabsTrigger>
          <TabsTrigger value="business">Negocio</TabsTrigger>
          <TabsTrigger value="strategy">Estrategia</TabsTrigger>
          <TabsTrigger value="notifications">Notificaciones</TabsTrigger>
          <TabsTrigger value="users">Usuarios</TabsTrigger>
        </TabsList>

        <TabsContent value="connections" className="space-y-3">
          {connectedAccounts.map((account) => (
            <div key={account.id} className={`flex items-center justify-between p-4 border rounded-lg ${
              account.status === "connected" ? "border-green-200 bg-green-50" : account.status === "error" ? "border-red-200 bg-red-50" : "border-border"
            }`}>
              <div className="flex items-center gap-3">
                <div className={`size-12 ${account.color} rounded flex items-center justify-center`}>
                  <span style={{ fontWeight: 600 }}>{account.icon}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p style={{ fontSize: "14px", fontWeight: 500 }}>{account.platform}</p>
                    {account.status === "connected" && (
                      <Badge variant="default" className="bg-green-600">
                        <CheckCircle className="size-3 mr-1" />
                        Conectado
                      </Badge>
                    )}
                    {account.status === "error" && (
                      <Badge variant="destructive">Revisar</Badge>
                    )}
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
                {account.status === "error" && (
                  <Button size="sm" variant="destructive">Reintentar</Button>
                )}
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between p-4 bg-accent rounded-lg">
            <div>
              <p style={{ fontSize: "14px", fontWeight: 500 }}>Sincronización automática</p>
              <p className="text-muted-foreground mt-1" style={{ fontSize: "12px" }}>
                Actualizar productos y precios cada 15 minutos
              </p>
            </div>
            <Switch defaultChecked />
          </div>
        </TabsContent>

        <TabsContent value="business">
          <Card className="p-4 space-y-3">
            <div>
              <p style={{ fontSize: "14px", fontWeight: 500 }}>Nombre del negocio</p>
              <Input placeholder="TechStore" />
            </div>
            <div>
              <p style={{ fontSize: "14px", fontWeight: 500 }}>Categoría principal</p>
              <Select defaultValue="Electrónica">
                <SelectOption value="Electrónica">Electrónica</SelectOption>
                <SelectOption value="Moda">Moda</SelectOption>
                <SelectOption value="Hogar">Hogar</SelectOption>
                <SelectOption value="Deportes">Deportes</SelectOption>
              </Select>
            </div>
            <div>
              <p style={{ fontSize: "14px", fontWeight: 500 }}>Margen objetivo general</p>
              <Input type="number" placeholder="30" />
            </div>
            <div>
              <p style={{ fontSize: "14px", fontWeight: 500 }}>Moneda principal</p>
              <Select defaultValue="USD">
                <SelectOption value="MXN">MXN</SelectOption>
                <SelectOption value="USD">USD</SelectOption>
                <SelectOption value="ARS">ARS</SelectOption>
                <SelectOption value="CLP">CLP</SelectOption>
              </Select>
            </div>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
              <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Arrastra tu archivo aquí o haz clic para seleccionar</p>
              <p className="text-muted-foreground mt-2" style={{ fontSize: "12px" }}>Formatos aceptados: .csv, .xlsx, .xls</p>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="strategy">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-4 space-y-3">
              <div>
                <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Prioridad principal</p>
                <Select defaultValue="Balance">
                  <SelectOption value="Volumen">Maximizar volumen</SelectOption>
                  <SelectOption value="Margen">Maximizar margen</SelectOption>
                  <SelectOption value="Balance">Balance volumen/margen</SelectOption>
                  <SelectOption value="Cuota">Ganar cuota</SelectOption>
                </Select>
              </div>
              <div>
                <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Agresividad competitiva</p>
                <input type="range" min="1" max="5" defaultValue="3" className="w-full" />
              </div>
              <div className="p-4 border border-border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4>Periféricos</h4>
                  <Badge>Competitivo</Badge>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Margen objetivo</p>
                    <p style={{ fontSize: "14px", fontWeight: 500 }}>28-35%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Estrategia</p>
                    <p style={{ fontSize: "14px", fontWeight: 500 }}>Seguir mercado</p>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span style={{ fontSize: "14px" }}>Protección de margen mínimo</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ fontSize: "14px" }}>Limitar cambios bruscos</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ fontSize: "14px" }}>Mantener precios premium</span>
                  <Switch />
                </div>
              </div>
            </Card>
            <Card className="p-4 space-y-3 bg-purple-50 border-purple-200">
              <h4 className="text-purple-900">Sugerencia AI</h4>
              <p className="text-purple-800" style={{ fontSize: "14px" }}>
                Para monitores premium, mantén un 6-8% sobre la media y activa alertas de caída de reputación del vendedor.
              </p>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="notifications">
          <Card className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span>Cambios de precio de competidores</span>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <span>Nuevos competidores</span>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <span>Oportunidades de mejora</span>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <span>Stock crítico</span>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <span>Reportes semanales</span>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <span>Notificaciones por WhatsApp</span>
              <Switch />
            </div>
            <div>
              <p style={{ fontSize: "14px", fontWeight: 500 }}>Email de notificaciones</p>
              <Input type="email" placeholder="alertas@tuempresa.com" />
            </div>
            <div>
              <p style={{ fontSize: "14px", fontWeight: 500 }}>Número de WhatsApp</p>
              <Input type="tel" placeholder="+52 55 1234 5678" />
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <div className="space-y-3">
            {users.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="size-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span style={{ fontWeight: 600 }}>{user.name.slice(0, 2).toUpperCase()}</span>
                  </div>
                  <div>
                    <p style={{ fontSize: "14px", fontWeight: 500 }}>{user.name}</p>
                    <p className="text-muted-foreground" style={{ fontSize: "12px" }}>{user.email}</p>
                  </div>
                </div>
                <Badge>{user.role}</Badge>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
