import React from "react";
import { publications } from "./mockData";
import { Card, Badge, Button, Progress, Tabs, TabsList, TabsTrigger, TabsContent } from "./ui";
import { AlertCircle, CheckCircle, Info } from "lucide-react";

export const PublicationQuality: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1>Calidad de Publicaciones</h1>
        <Button variant="outline">Generar recomendaciones</Button>
      </div>

      <Tabs value="quality" onValueChange={() => {}}>
        <TabsList className="mb-4">
          <TabsTrigger value="quality">Calidad</TabsTrigger>
          <TabsTrigger value="issues">Oportunidades</TabsTrigger>
        </TabsList>

        <TabsContent value="quality">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {publications.map((pub) => (
              <Card key={pub.id} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p style={{ fontSize: "14px", fontWeight: 500 }}>{pub.name}</p>
                    <p className="text-muted-foreground" style={{ fontSize: "12px" }}>{pub.title}</p>
                  </div>
                  <Badge variant={pub.qualityScore > 85 ? "default" : "secondary"}>{pub.qualityScore}</Badge>
                </div>
                <Progress value={pub.qualityScore} className="mb-3" />
                <div className="grid grid-cols-3 gap-3 mb-3">
                  <div className="p-2 bg-accent rounded">
                    <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Imágenes</p>
                    <p style={{ fontSize: "16px", fontWeight: 600 }}>{pub.images}</p>
                  </div>
                  <div className="p-2 bg-accent rounded">
                    <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Keywords</p>
                    <p style={{ fontSize: "16px", fontWeight: 600 }}>{pub.keywords}</p>
                  </div>
                  <div className="p-2 bg-accent rounded">
                    <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Conversión</p>
                    <p style={{ fontSize: "16px", fontWeight: 600 }}>{pub.conversion}%</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {pub.issues.map((issue, idx) => {
                    const Icon = issue.type === "success" ? CheckCircle : issue.type === "warning" ? AlertCircle : Info;
                    const color = issue.type === "success" ? "text-green-600" : issue.type === "warning" ? "text-orange-500" : "text-blue-600";
                    return (
                      <div key={idx} className="flex items-start gap-2 bg-accent rounded p-2">
                        <Icon className={`size-4 ${color} mt-0.5`} />
                        <p style={{ fontSize: "14px" }}>{issue.message}</p>
                      </div>
                    );
                  })}
                </div>
                <Button variant="outline" className="w-full mt-3">Editar publicación</Button>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="issues">
          <Card className="p-4 bg-orange-50 border-orange-200">
            <div className="flex items-start gap-2">
              <AlertCircle className="size-5 text-orange-600 mt-0.5" />
              <div>
                <p style={{ fontSize: "14px", fontWeight: 500 }} className="text-orange-900">Checklist de optimización</p>
                <p className="text-orange-800 mt-1" style={{ fontSize: "14px" }}>Completa títulos, agrega keywords long-tail y asegura 8 imágenes por publicación.</p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
