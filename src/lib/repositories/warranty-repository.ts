import warrantiesData from "@/data/warranties.json"

export interface WarrantyRecord {
  serialNumber: string
  productName: string
  brand: string
  model: string
  countryOfOrigin: string
  memoryType: string
  capacity: string
  formFactor: string
  frequency: string
  casLatency: string
  voltage: string
  operatingTemperature: string
  storageTemperature: string
  bandwidth: string
  eccType: string
  timings: string
  moduleConfiguration: string
  pinContacts: string
  standardsCompliance: string
  clockSpeed: string
  pcbLayers: string
  warrantyPeriod: string
  purchaseDate: string
  expirationDate: string
  status: "vigente" | "vencida" | "en_revision"
  client?: string
  invoice?: string
  supportContact: string
}

export const warrantyRepository = {
  /**
   * Busca un registro de garantía por su número de serie (S/N)
   * Realiza búsqueda insensible a mayúsculas/minúsculas y omite espacios.
   */
  async getBySerialNumber(serial: string): Promise<WarrantyRecord | null> {
    const cleanSerial = serial.trim().toUpperCase()
    if (!cleanSerial) return null

    const found = warrantiesData.find(
      (item) => item.serialNumber.trim().toUpperCase() === cleanSerial
    )

    return (found as WarrantyRecord) || null
  },

  /**
   * Retorna ejemplos de números de serie para pruebas
   */
  async getSampleSerials(): Promise<string[]> {
    return warrantiesData.map((item) => item.serialNumber)
  },
}
