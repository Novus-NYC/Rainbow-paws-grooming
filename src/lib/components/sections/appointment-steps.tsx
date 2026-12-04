import "./appointment-steps.css"
import { groomingSteps } from "@/lib/data/services"

export const appointmentQuestion = "What happens at my appointment?"

/** The five visit steps as a dotted timeline. Shared by Home's "Good to know"
 *  and the Contact FAQ so both always show the same steps. */
export function AppointmentSteps() {
  return (
    <ol className="appointment-steps">
      {groomingSteps.map((step) => (
        <li key={step.title}>
          <span><strong>{step.shortTitle}.</strong> {step.description}</span>
        </li>
      ))}
    </ol>
  )
}
