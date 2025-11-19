export interface Appointment {
  id: string
  patientId: string
  patient?: {
    id: string
    firstName: string
    lastName: string
    phone: string
  }
  date: string
  time: string
  duration: number
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  serviceType?: string
  assignedProfessional?: string
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateAppointmentDto {
  patientId: string
  date: string
  time: string
  duration: number
  status?: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  serviceType?: string
  assignedProfessional?: string
  notes?: string
}

export interface UpdateAppointmentDto extends Partial<CreateAppointmentDto> {}

export interface CheckAvailabilityDto {
  date: string
  time: string
  duration: number
  excludeAppointmentId?: string
}

export interface AvailabilityResponse {
  available: boolean
  conflictingAppointments?: Appointment[]
}

