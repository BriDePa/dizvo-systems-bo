"use client"

import { useState } from "react"
import { Search, CheckCircle2, ShieldCheck, Printer, ArrowRight, AlertCircle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/config"
import type { WarrantyRecord } from "@/lib/repositories/warranty-repository"

interface WarrantyCheckerProps {
  initialSerials: string[]
  sampleRecords: WarrantyRecord[]
}

export function WarrantyChecker({ initialSerials, sampleRecords }: WarrantyCheckerProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [searched, setSearched] = useState(false)
  const [result, setResult] = useState<WarrantyRecord | null>(null)
  const [printDate] = useState(() => new Date().toLocaleDateString("es-BO", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }))

  function handleSearch(termToSearch?: string) {
    const term = (termToSearch ?? searchTerm).trim().toUpperCase()
    if (!term) return

    setSearched(true)
    const found = sampleRecords.find(
      (r) => r.serialNumber.trim().toUpperCase() === term
    )
    setResult(found || null)
  }

  function handleQuickSelect(serial: string) {
    setSearchTerm(serial)
    handleSearch(serial)
  }

  function handlePrint() {
    window.print()
  }

  return (
    <div className="w-full">
      {/* Buscador de Serial (Oculto en Impresión) */}
      <div className="rounded-2xl border border-neutral-200/90 bg-white p-5 sm:p-8 shadow-sm print:hidden">
        <label htmlFor="serial-search" className="block text-sm sm:text-base font-bold text-foreground">
          Ingrese el Número de Serie (S/N) o Código del Accesorio
        </label>
        <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
          Consulte la validez y tiempo de cobertura de la garantía individual provista por {siteConfig.name}.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSearch()
          }}
          className="mt-4 flex flex-col sm:flex-row gap-2.5"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              id="serial-search"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Ej: DZ-RAM-8G1600-001"
              className="w-full rounded-xl border border-neutral-300 bg-neutral-50/50 py-3 pl-11 pr-4 text-sm sm:text-base font-mono uppercase tracking-wider text-foreground placeholder:text-neutral-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
              required
            />
          </div>
          <Button type="submit" size="lg" className="h-12 px-6 font-bold text-sm sm:text-base shrink-0">
            <span>Consultar Vigencia</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </form>

        {/* Botones de prueba rápida */}
        <div className="mt-5 border-t border-neutral-100 pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Números de serie de prueba para verificación inmediata:
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {initialSerials.map((sn) => (
              <button
                key={sn}
                type="button"
                onClick={() => handleQuickSelect(sn)}
                className="rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 font-mono text-xs font-medium text-foreground transition-all hover:border-neutral-400 hover:bg-neutral-100 active:scale-95"
              >
                {sn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Resultado: Certificado Oficial de Garantía Vigente */}
      {searched && result && (
        <div
          id="printable-warranty-certificate"
          className="mt-8 rounded-2xl border-2 border-emerald-500/50 bg-white shadow-lg overflow-hidden transition-all animate-in fade-in-50 duration-300 print:m-0 print:border-2 print:border-neutral-800 print:shadow-none print:rounded-none"
        >
          {/* Cabecera del certificado */}
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 px-6 py-5 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 print:bg-none print:bg-white print:text-black print:border-b-2 print:border-neutral-800 print:p-4">
            <div className="flex items-center gap-4">
              <img
                src="/images/dizvo-logo.png"
                alt={siteConfig.name}
                className="hidden print:block h-12 w-auto object-contain"
              />
              <div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-6 w-6 text-emerald-200 shrink-0 print:hidden" />
                  <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-100 print:text-neutral-800">
                    {siteConfig.name} — SERVICIO DE VERIFICACIÓN TÉCNICA OFICIAL
                  </span>
                </div>
                <h2 className="mt-1 text-lg sm:text-2xl font-bold tracking-tight print:text-xl print:text-black">
                  Constancia Oficial de Vigencia de Garantía Técnica
                </h2>
                <p className="text-xs text-emerald-100/90 print:text-neutral-600 mt-0.5">
                  Emisión digital de verificación individual por accesorio y número de serie
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur px-3.5 py-1.5 text-xs sm:text-sm font-extrabold text-white shrink-0 w-fit print:border print:border-emerald-700 print:text-emerald-800 print:bg-emerald-50">
              <CheckCircle2 className="h-4 w-4 text-emerald-200 print:text-emerald-700" />
              <span>GARANTÍA VIGENTE</span>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6 print:p-4 print:space-y-4">
            {/* Metadatos de impresión */}
            <div className="hidden print:flex justify-between items-center text-xs text-neutral-600 border-b pb-2">
              <span><strong>Empresa Emisora:</strong> {siteConfig.name}</span>
              <span><strong>Fecha de Consulta:</strong> {printDate}</span>
              <span><strong>Soporte:</strong> {siteConfig.contact.phone}</span>
            </div>

            {/* 1. Datos de Identificación */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground border-b pb-1.5 print:text-black print:border-neutral-400">
                1. Datos de Identificación del Accesorio
              </h3>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 print:grid-cols-4 print:gap-2">
                <div className="rounded-xl bg-neutral-50 p-3 border print:rounded-none print:border-neutral-400 print:p-2">
                  <p className="text-xs text-muted-foreground print:text-neutral-700">Número de Serie (S/N)</p>
                  <p className="mt-0.5 font-mono text-sm sm:text-base font-bold text-foreground print:text-sm print:text-black">
                    {result.serialNumber}
                  </p>
                </div>
                <div className="rounded-xl bg-neutral-50 p-3 border print:rounded-none print:border-neutral-400 print:p-2">
                  <p className="text-xs text-muted-foreground print:text-neutral-700">MARCA</p>
                  <p className="mt-0.5 text-sm sm:text-base font-bold text-foreground print:text-sm print:text-black">
                    {result.brand}
                  </p>
                </div>
                <div className="rounded-xl bg-neutral-50 p-3 border print:rounded-none print:border-neutral-400 print:p-2">
                  <p className="text-xs text-muted-foreground print:text-neutral-700">MODELO</p>
                  <p className="mt-0.5 font-mono text-sm sm:text-base font-bold text-foreground print:text-sm print:text-black">
                    {result.model}
                  </p>
                </div>
                <div className="rounded-xl bg-neutral-50 p-3 border print:rounded-none print:border-neutral-400 print:p-2">
                  <p className="text-xs text-muted-foreground print:text-neutral-700">PAÍS DE ORIGEN</p>
                  <p className="mt-0.5 text-sm sm:text-base font-bold text-foreground print:text-sm print:text-black">
                    {result.countryOfOrigin}
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Plazos y Vigencia de Garantía */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground border-b pb-1.5 print:text-black print:border-neutral-400">
                2. Plazos y Vigencia de la Cobertura (Mayor a 1 año)
              </h3>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 print:grid-cols-3 print:gap-2">
                <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3.5 print:rounded-none print:border-neutral-400 print:bg-neutral-50 print:p-2">
                  <p className="text-xs font-semibold text-emerald-800 print:text-black">Tiempo de Garantía Ofrecido</p>
                  <p className="mt-0.5 text-base sm:text-lg font-extrabold text-emerald-950 print:text-sm print:text-black">
                    {result.warrantyPeriod}
                  </p>
                  <p className="text-[11px] text-emerald-700 print:text-neutral-600">
                    Cumplimiento formal de especificación mayor a 1 año
                  </p>
                </div>

                <div className="rounded-xl bg-neutral-50 border p-3.5 print:rounded-none print:border-neutral-400 print:p-2">
                  <p className="text-xs text-muted-foreground print:text-neutral-700">Fecha de Venta / Emisión</p>
                  <p className="mt-0.5 text-sm sm:text-base font-bold text-foreground print:text-sm print:text-black">
                    {result.purchaseDate}
                  </p>
                  {result.invoice && (
                    <p className="text-[11px] text-muted-foreground print:text-neutral-600">
                      Documento: {result.invoice}
                    </p>
                  )}
                </div>

                <div className="rounded-xl bg-neutral-50 border p-3.5 print:rounded-none print:border-neutral-400 print:p-2">
                  <p className="text-xs text-muted-foreground print:text-neutral-700">Fecha de Vencimiento de Garantía</p>
                  <p className="mt-0.5 text-sm sm:text-base font-bold text-emerald-700 print:text-sm print:text-black">
                    {result.expirationDate}
                  </p>
                  <p className="text-[11px] text-muted-foreground print:text-neutral-600">
                    Soporte técnico y reposición directa
                  </p>
                </div>
              </div>
            </div>

            {/* 3. Ficha Técnica Completa y Detallada */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground border-b pb-1.5 print:text-black print:border-neutral-400">
                3. Especificaciones Técnicas Detalladas y Certificadas
              </h3>
              <div className="mt-3 overflow-hidden rounded-xl border print:rounded-none print:border-neutral-400">
                <table className="w-full text-left text-xs sm:text-sm print:text-xs">
                  <tbody>
                    {/* Requerimientos solicitados */}
                    <tr className="border-b bg-neutral-50/70 print:bg-neutral-100">
                      <th className="px-3.5 py-2 font-semibold text-muted-foreground print:text-black w-2/5 sm:w-1/3">
                        Tipo de memoria
                      </th>
                      <td className="px-3.5 py-2 font-bold text-foreground print:text-black">
                        {result.memoryType}
                      </td>
                    </tr>
                    <tr className="border-b">
                      <th className="px-3.5 py-2 font-semibold text-muted-foreground print:text-black">
                        Capacidad
                      </th>
                      <td className="px-3.5 py-2 font-bold text-foreground print:text-black">
                        {result.capacity}
                      </td>
                    </tr>
                    <tr className="border-b bg-neutral-50/70 print:bg-neutral-100">
                      <th className="px-3.5 py-2 font-semibold text-muted-foreground print:text-black">
                        Forma de factor de memoria
                      </th>
                      <td className="px-3.5 py-2 font-bold text-foreground print:text-black">
                        {result.formFactor}
                      </td>
                    </tr>
                    <tr className="border-b">
                      <th className="px-3.5 py-2 font-semibold text-muted-foreground print:text-black">
                        Frecuencia
                      </th>
                      <td className="px-3.5 py-2 font-bold text-foreground print:text-black">
                        {result.frequency}
                      </td>
                    </tr>
                    <tr className="border-b bg-neutral-50/70 print:bg-neutral-100">
                      <th className="px-3.5 py-2 font-semibold text-muted-foreground print:text-black">
                        Latencia CAS
                      </th>
                      <td className="px-3.5 py-2 font-bold text-foreground print:text-black">
                        {result.casLatency}
                      </td>
                    </tr>
                    <tr className="border-b">
                      <th className="px-3.5 py-2 font-semibold text-muted-foreground print:text-black">
                        Voltaje
                      </th>
                      <td className="px-3.5 py-2 font-bold text-foreground print:text-black">
                        {result.voltage}
                      </td>
                    </tr>
                    <tr className="border-b bg-neutral-50/70 print:bg-neutral-100">
                      <th className="px-3.5 py-2 font-semibold text-muted-foreground print:text-black">
                        Temperatura de funcionamiento
                      </th>
                      <td className="px-3.5 py-2 font-bold text-foreground print:text-black">
                        {result.operatingTemperature}
                      </td>
                    </tr>
                    <tr className="border-b">
                      <th className="px-3.5 py-2 font-semibold text-muted-foreground print:text-black">
                        Temperatura de almacenamiento
                      </th>
                      <td className="px-3.5 py-2 font-bold text-foreground print:text-black">
                        {result.storageTemperature}
                      </td>
                    </tr>

                    {/* Especificaciones complementarias rigurosas */}
                    <tr className="border-b bg-neutral-50/70 print:bg-neutral-100">
                      <th className="px-3.5 py-2 font-semibold text-muted-foreground print:text-black">
                        Ancho de banda de transferencia
                      </th>
                      <td className="px-3.5 py-2 font-medium text-foreground print:text-black">
                        {result.bandwidth}
                      </td>
                    </tr>
                    <tr className="border-b">
                      <th className="px-3.5 py-2 font-semibold text-muted-foreground print:text-black">
                        Tipo de búfer y corrección de error
                      </th>
                      <td className="px-3.5 py-2 font-medium text-foreground print:text-black">
                        {result.eccType}
                      </td>
                    </tr>
                    <tr className="border-b bg-neutral-50/70 print:bg-neutral-100">
                      <th className="px-3.5 py-2 font-semibold text-muted-foreground print:text-black">
                        Temporizaciones completas (Timings)
                      </th>
                      <td className="px-3.5 py-2 font-mono text-xs sm:text-sm font-medium text-foreground print:text-black">
                        {result.timings}
                      </td>
                    </tr>
                    <tr className="border-b">
                      <th className="px-3.5 py-2 font-semibold text-muted-foreground print:text-black">
                        Configuración de módulos y chips
                      </th>
                      <td className="px-3.5 py-2 font-medium text-foreground print:text-black">
                        {result.moduleConfiguration}
                      </td>
                    </tr>
                    <tr className="border-b bg-neutral-50/70 print:bg-neutral-100">
                      <th className="px-3.5 py-2 font-semibold text-muted-foreground print:text-black">
                        Contactos y pines
                      </th>
                      <td className="px-3.5 py-2 font-medium text-foreground print:text-black">
                        {result.pinContacts}
                      </td>
                    </tr>
                    <tr className="border-b">
                      <th className="px-3.5 py-2 font-semibold text-muted-foreground print:text-black">
                        Velocidad de reloj I/O / Bus
                      </th>
                      <td className="px-3.5 py-2 font-medium text-foreground print:text-black">
                        {result.clockSpeed}
                      </td>
                    </tr>
                    <tr className="border-b bg-neutral-50/70 print:bg-neutral-100">
                      <th className="px-3.5 py-2 font-semibold text-muted-foreground print:text-black">
                        Diseño de PCB
                      </th>
                      <td className="px-3.5 py-2 font-medium text-foreground print:text-black">
                        {result.pcbLayers}
                      </td>
                    </tr>
                    <tr>
                      <th className="px-3.5 py-2 font-semibold text-muted-foreground print:text-black">
                        Estándares y certificaciones
                      </th>
                      <td className="px-3.5 py-2 font-medium text-foreground print:text-black">
                        {result.standardsCompliance}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sello y Validación Institucional (Visible en Impresión / PDF) */}
            <div className="hidden print:grid grid-cols-2 gap-8 pt-8 mt-6 border-t border-neutral-400 text-xs">
              <div>
                <p className="font-bold text-neutral-800 uppercase">Respaldo Institucional Dizvo Systems:</p>
                <p className="text-neutral-600 mt-1 leading-relaxed">
                  El presente documento certifica que el accesorio individual detallado se encuentra registrado con cobertura técnica vigente bajo los términos de garantía comercial y soporte oficial.
                </p>
                <p className="mt-2 text-neutral-600">
                  Verificable en: <strong>{siteConfig.url}/garantia</strong>
                </p>
              </div>
              <div className="flex flex-col items-center justify-end text-center">
                <div className="w-56 border-b-2 border-neutral-700 mb-2"></div>
                <p className="font-bold text-neutral-900">Deymar Brian Patty Montoya</p>
                <p className="font-semibold text-neutral-700">Departamento Técnico y Garantías</p>
                <p className="text-neutral-600">{siteConfig.name} — Bolivia</p>
                <p className="text-[11px] text-neutral-500">WhatsApp Oficial: +591 {siteConfig.contact.displayWhatsapp}</p>
              </div>
            </div>

            {/* Botones de Acción (Ocultos en Impresión) */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 print:hidden">
              <Button
                variant="outline"
                onClick={handlePrint}
                className="w-full sm:w-auto h-11 px-5 font-semibold flex items-center justify-center gap-2"
              >
                <Printer className="h-4 w-4" />
                <span>Imprimir / Descargar Constancia Digital</span>
              </Button>

              <Button
                asChild
                className="w-full sm:w-auto h-11 px-6 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold"
              >
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
                    `Hola Dizvo Systems! Requiero soporte o información de garantía para el accesorio con Número de Serie: ${result.serialNumber} (${result.productName}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <svg className="h-4 w-4 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                  <span>Validar por WhatsApp con Soporte</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* No encontrado (Oculto en Impresión) */}
      {searched && !result && (
        <div className="mt-8 rounded-2xl border border-red-200 bg-red-50/60 p-6 sm:p-8 text-center animate-in fade-in-50 print:hidden">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 mb-3">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-bold text-red-950">
            Número de serie no encontrado
          </h3>
          <p className="mt-2 text-sm text-red-800 max-w-lg mx-auto leading-relaxed">
            El código <strong>&ldquo;{searchTerm}&rdquo;</strong> no coincide con ningún accesorio registrado en nuestro sistema de garantía. Verifique el número de serie en la etiqueta del producto o contacte a soporte técnico para asistencia personalizada.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("")
                setSearched(false)
              }}
              className="font-semibold"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Intentar con otro código
            </Button>
            <Button asChild className="bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold">
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
                  `Hola Dizvo Systems! Tengo una consulta sobre la garantía de un accesorio con serie: ${searchTerm}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar por WhatsApp
              </a>
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
