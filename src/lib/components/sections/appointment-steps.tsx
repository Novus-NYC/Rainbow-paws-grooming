import "./appointment-steps.css"
import { groomingSteps } from "@/lib/data/services"

export const appointmentQuestion = "What happens at my appointment?"

export function AppointmentSteps() {
  return (
    <ol className="appointment-steps">
      {groomingSteps.map((step) => (
        <li key={step.title}>
          <span><strong>{step.title}.</strong> {step.description}</span>
        </li>
      ))}
    </ol>
  )
}
