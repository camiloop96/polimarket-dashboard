export interface Patient {
  id: string
  firstName: string
  lastName: string
  email?: string
  phone: string
  dateOfBirth?: Date
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface CreatePatientDto {
  firstName: string
  lastName: string
  email?: string
  phone: string
  dateOfBirth?: string
  notes?: string
}

export interface UpdatePatientDto extends Partial<CreatePatientDto> {}

