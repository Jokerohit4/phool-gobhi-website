import Image from 'next/image';
import { diabetesPlans } from '@/lib/health-journeys/diabetes';
import JourneyDownloads from './JourneyDownloads';
import TrackedLink from '@/components/TrackedLink';

export default function DiabetesPlans() {
  return (
    <div className="health-journeys hj-diabetes-page">
      <section id="diabetes-plans" className="hj-shell hj-diabetes" aria-labelledby="diabetes-plans-title">
        <div className="hj-diabetes-intro">
          <div>
            <p className="hj-kicker">Type 2 diabetes and prediabetes</p>
            <h2 id="diabetes-plans-title">From “What do I do now?” to a plan you can follow.</h2>
            <p>Start with your HbA1c report. Choose a 30- or 90-day plan and see how meals and movement can fit into your week. Talk it through with the Phool Gobhi team and pick a next step you can stick to.</p>
            <div className="hj-diabetes-actions">
              <TrackedLink cta="diabetes_upload_report_top" className="hj-button" href="/story/upload-report">Upload your report</TrackedLink>
              <a className="hj-text-button" href="#compare-plans">Compare the plans ↓</a>
            </div>
          </div>
          <Image src="/story/beat-5.webp" alt="Gobhi beside a phone showing a sample report and room for a follow-up result." width={746} height={668} />
        </div>
        <section id="compare-plans" aria-labelledby="compare-plans-title">
          <h3 id="compare-plans-title">Choose the plan that fits your life.</h3>
          <div className="hj-diabetes-plan-grid">
            {diabetesPlans.map(plan => (
              <article className="hj-diabetes-plan" key={plan.key}>
                <p className="hj-kicker">{plan.title}</p>
                <h4>{plan.headline}</h4>
                <p>{plan.description}</p>
                <details>
                  <summary>See what the plan covers</summary>
                  <ul>{plan.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
                </details>
                <TrackedLink cta={`diabetes_plan_${plan.key}_ask`} className="hj-button" href={`/story/book-call?plan=${plan.key}`}>Ask about the {plan.title.toLowerCase()}</TrackedLink>
              </article>
            ))}
          </div>
          <p className="hj-diabetes-help">In Gurugram, ask which plans include partner-gym access or in-person trainer support. Outside Gurugram, ask about remote support.</p>
          <p className="hj-diabetes-help"><TrackedLink cta="diabetes_request_call" href="/story/book-call" className="hj-text-button">Request a plan call</TrackedLink>. We’ll follow up by email to confirm what’s available in your city and how to get started.</p>
        </section>
        <section className="hj-diabetes-follow" aria-labelledby="follow-plan-title">
          <h3 id="follow-plan-title">Make the plan part of your week.</h3>
          <dl>
            <div><dt>Turn the report into a next step</dt><dd>Upload your report, choose your plan and decide what you want to make time for this week.</dd></div>
            <div><dt>Get back on track when plans change</dt><dd>Missed a workout or had a busy week? Do the session today or start with one meal. Build from there.</dd></div>
            <div><dt>See what changed at your follow-up</dt><dd>Compare your results with your starting report and talk through your targets with your doctor.</dd></div>
          </dl>
          <div className="hj-diabetes-actions">
            <TrackedLink cta="diabetes_upload_report_bottom" className="hj-button" href="/story/upload-report">Get started with a report</TrackedLink>
            <a className="hj-text-button" href="#app-preview">Try a sample week ↑</a>
          </div>
        </section>
        <JourneyDownloads />
      </section>
    </div>
  );
}
