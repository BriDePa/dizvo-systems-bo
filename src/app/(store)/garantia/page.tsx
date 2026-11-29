import type { Metadata } from "next"
import { ShieldCheck, CheckCircle2, Clock, Laptop } from "lucide-react"
import { siteConfig } from "@/lib/config"
import { warrantyRepository } from "@/lib/repositories/warranty-repository"
import { WarrantyChecker } from "./warranty-checker"
import warrantiesData from "@/data/warranties.json"
import type { WarrantyRecord } from "@/lib/repositories/warranty-repository"

export const metadata: Metadata = {
  title: `Verificación de Vigencia de Garantía Individual por Accesorio | ${siteConfig.name}`,
  description:
    `Servicio oficial de respaldo y verificación de vigencia de garantía técnica individual por accesorio y memoria en el sitio web de ${siteConfig.name}.`,
}

export default async function GarantiaPage() {
  const initialSerials = await warrantyRepository.getSampleSerials()
  const sampleRecords = warrantiesData as WarrantyRecord[]

  return (
    <div className="mx-auto max-w-5xl px-3.5 py-10 sm:px-6 sm:py-16 lg:px-8 print:p-0 print:m-0 print:max-w-none print:w-full">
      {/* Cabecera Principal (Oculta al Imprimir) */}
      <div className="text-center max-w-3xl mx-auto print:hidden">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-3.5 py-1.5 text-xs font-bold text-primary mb-3">
          <ShieldCheck className="h-4 w-4" />
          <span>Servicio Oficial de Respaldo Técnico</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
          Verificación de Vigencia de Garantía Individual por Accesorio
        </h1>
        <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
          Portal institucional de <strong>{siteConfig.name}</strong> para la consulta, validación y certificación en línea de la cobertura de garantía por cada memoria y accesorio provisto.
        </p>
      </div>

      {/* Características del Respaldo Técnico (Ocultas al Imprimir) */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center print:hidden">
        <div className="rounded-xl border bg-neutral-50/70 p-4">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 mx-auto mb-2" />
          <h2 className="text-xs sm:text-sm font-bold text-foreground">Validación Individual por S/N</h2>
          <p className="text-xs text-muted-foreground mt-1">
            Cada memoria cuenta con registro único e intransferible en el sistema.
          </p>
        </div>
        <div className="rounded-xl border bg-neutral-50/70 p-4">
          <Clock className="h-5 w-5 text-emerald-600 mx-auto mb-2" />
          <h2 className="text-xs sm:text-sm font-bold text-foreground">Cobertura Mayor a 1 Año</h2>
          <p className="text-xs text-muted-foreground mt-1">
            Plazos de garantía técnica de 2 a 3 años de fábrica con soporte directo.
          </p>
        </div>
        <div className="rounded-xl border bg-neutral-50/70 p-4">
          <Laptop className="h-5 w-5 text-emerald-600 mx-auto mb-2" />
          <h2 className="text-xs sm:text-sm font-bold text-foreground">Cumplimiento de Especificaciones</h2>
          <p className="text-xs text-muted-foreground mt-1">
            Componentes homologados con certificación técnica detallada.
          </p>
        </div>
      </div>

      {/* Buscador y Certificado */}
      <div className="mt-8 print:mt-0">
        <WarrantyChecker
          initialSerials={initialSerials}
          sampleRecords={sampleRecords}
        />
      </div>

      {/* Términos de la Cobertura (Ocultos al Imprimir) */}
      <div className="mt-12 rounded-xl border bg-neutral-50 p-6 text-xs sm:text-sm text-muted-foreground leading-relaxed print:hidden">
        <h2 className="font-bold text-foreground text-sm sm:text-base mb-2">
          Condiciones del Servicio de Garantía Dizvo Systems
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 mt-2">
          <li>
            La garantía cubre defectos de fabricación, fallas de funcionamiento de celdas de memoria y problemas de compatibilidad certificada durante todo el plazo de vigencia.
          </li>
          <li>
            Para hacer efectivo el soporte técnico o reemplazo, conserve la memoria con sus etiquetas y números de serie legibles.
          </li>
          <li>
            Las consultas y solicitudes de soporte se canalizan de manera inmediata a través de nuestro centro de atención técnica por WhatsApp al <strong>{siteConfig.contact.displayWhatsapp}</strong>.
          </li>
        </ul>
      </div>
    </div>
  )
}
