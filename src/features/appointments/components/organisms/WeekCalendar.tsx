import { useMemo } from "react"
import { Card } from "@/components/ui/card"
import { Appointment } from "../../types"
import { AppointmentCard } from "../molecules/AppointmentCard"
import { cn } from "@/lib/utils"

interface WeekCalendarProps {
  appointments: Appointment[]
  currentDate: Date
  onAppointmentClick: (appointment: Appointment) => void
}

const HOURS = Array.from({ length: 12 }, (_, i) => i + 8) // 8 AM a 7 PM
const DAYS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]

export function WeekCalendar({
  appointments,
  currentDate,
  onAppointmentClick,
}: WeekCalendarProps) {
  const weekDays = useMemo(() => {
    const startOfWeek = new Date(currentDate)
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay())
    
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(startOfWeek)
      date.setDate(date.getDate() + i)
      return date
    })
  }, [currentDate])

  const getAppointmentsForSlot = (day: Date, hour: number) => {
    return appointments.filter((apt) => {
      const aptDate = new Date(apt.date)
      const aptTime = parseInt(apt.time.split(":")[0])
      return (
        aptDate.toDateString() === day.toDateString() &&
        aptTime === hour
      )
    })
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-auto h-full">
        {/* Header con días de la semana */}
        <div className="sticky top-0 bg-card border-b z-10">
          <div className="grid grid-cols-8 gap-px">
            <div className="p-2 bg-muted/50"></div>
            {weekDays.map((day, idx) => (
              <div
                key={idx}
                className={cn(
                  "p-2 text-center border-l",
                  isToday(day) && "bg-primary/10"
                )}
              >
                <div className="text-xs text-muted-foreground">{DAYS[idx]}</div>
                <div
                  className={cn(
                    "text-sm font-semibold mt-1",
                    isToday(day) && "text-primary"
                  )}
                >
                  {day.getDate()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cuerpo del calendario */}
        <div className="grid grid-cols-8 gap-px">
          {/* Columna de horas */}
          <div className="bg-muted/30">
            {HOURS.map((hour) => (
              <div
                key={hour}
                className="h-20 border-b p-2 text-xs text-muted-foreground"
              >
                {hour}:00
              </div>
            ))}
          </div>

          {/* Columnas de días */}
          {weekDays.map((day, dayIdx) => (
            <div key={dayIdx} className="border-l">
              {HOURS.map((hour) => {
                const slotAppointments = getAppointmentsForSlot(day, hour)
                return (
                  <div
                    key={`${dayIdx}-${hour}`}
                    className="h-20 border-b p-1 relative"
                  >
                    {slotAppointments.map((appointment) => (
                      <AppointmentCard
                        key={appointment.id}
                        appointment={appointment}
                        onClick={() => onAppointmentClick(appointment)}
                      />
                    ))}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}

