import { useState, useEffect } from "react";
import { CheckIcon, XMarkIcon } from "@heroicons/react/20/solid";
import { UserIcon, UserGroupIcon, BuildingOffice2Icon } from "@heroicons/react/24/outline";
import site from "../styles/site.module.css";
import styles from "../styles/pricing.module.css";

function Card({ children, borderStyle = "default" }) {
  let borderClass = "";

  switch (borderStyle) {
    case "default":
      borderClass = "";
      break;
    case "highlight":
      borderClass = styles.highlight;
      break;
  }

  return (
    <div
      className={`${styles.card} mx-auto mt-4 max-w-2xl ${borderClass} lg:mx-0 lg:flex lg:max-w-none`}
    >
      <div className="px-8 sm:px-10 py-8 lg:flex-auto">{children}</div>
    </div>
  );
}

function PricingTable({ prices }) {
  return (
    <table className="mt-2 w-full whitespace-nowrap text-left text-sm/6">

      <thead className="border-b border-gray-200 text-gray-900">
        <tr>
          <th scope="col" className="px-0 py-3 font-semibold">
            Runner size
          </th>
          <th
            scope="col"
            className="hidden py-3 pl-8 pr-0 text-right font-semibold sm:table-cell"
          >
            Cost per minute
          </th>
          <th scope="col" className="py-3 pl-8 pr-0 text-right font-semibold">
            Cost per month
          </th>
        </tr>
      </thead>
      <tbody>
        {prices.map((price) => (
          <tr key={price.runnerSize} className="border-b border-gray-100">
            <td className="max-w-0 px-0 py-2 align-top">
              <div className="truncate font-medium text-gray-900">
                {price.runnerSize}
              </div>
            </td>
            <td className="hidden py-2 pl-8 pr-0 text-right align-top tabular-nums text-gray-700 sm:table-cell">
              <span
                className={`px-2 py-1 ${
                  price.highlight
                    ? "font-semibold text-indigo-600 bg-indigo-50 rounded"
                    : ""
                }`}
              >
                ${price.costPerMinute}
              </span>
            </td>
            <td className="py-2 pl-8 pr-0 text-right align-top tabular-nums text-gray-700">
              <span
                className={`px-2 py-1 ${
                  price.highlight
                    ? "font-semibold text-indigo-600 bg-indigo-50 rounded"
                    : ""
                }`}
              >
                ${price.costPerMonth}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Input({
  id,
  name = id,
  label,
  value,
  onChange,
  leadingAddon,
  trailingAddon,
  disabled,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-sm/6 font-medium text-gray-900"
      >
        {label}
      </label>
      <div className="mt-2">
        <div
          className={
            "flex items-center rounded-md  px-3 outline outline-1 -outline-offset-1  focus-within:outline focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-600" +
            (disabled
              ? " cursor-not-allowed bg-gray-50 text-gray-500 outline-gray-200"
              : "bg-white outline-gray-300")
          }
        >
          {leadingAddon && (
            <div className="shrink-0 select-none text-base text-gray-500 sm:text-sm/6">
              {leadingAddon}
            </div>
          )}
          <input
            id={name}
            name={name}
            value={value}
            type="number"
            inputMode="numeric"
            placeholder="0"
            aria-describedby={trailingAddon ? `${name}-addon` : undefined}
            className="block min-w-0 grow py-1.5 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400 focus:outline focus:outline-0  disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 disabled:outline-gray-200 sm:text-sm/6"
            onChange={onChange && ((e) => onChange(e.target.value))}
            disabled={disabled}
          />
          {trailingAddon && (
            <div
              id={`${name}-addon`}
              className="shrink-0 select-none text-base text-gray-500 sm:text-sm/6"
            >
              {trailingAddon}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const PERSONAL = {
  name: "Personal",
  servers: 1,
  price: 25,
  // checkout: "https://buy.polar.sh/polar_cl_VYdbJBPbnBP2phj29IJrSw6BiK1nMxZrfYHvO2fBwfr",
};
const TEAM_RATE = 150;
const MAX_TEAM_SERVERS = 15;
const TEAM_CHECKOUT =
  "https://buy.polar.sh/polar_cl_U1y5LRnxHl7U2l7PCGtfCcLNMUEknPiMn84xS0PWcb5";

const ENTERPRISE_CONTACT = "https://forms.gle/8XmpTTWXbZwWkfqT6";

const unlimitedUsage = "Unlimited build minutes and concurrency*";
const sshDebugging = "SSH debugging for Linux jobs";

const offers = [
  {
    ...PERSONAL,
    billing: "USD / month",
    icon: UserIcon,
    description: "GitHub Actions for your Personal Repositories",
    action: "Coming soon",
    excluded: ["Apple Silicon"],
    optionalHeading: "Optional add-ons",
    optional: [
      "Docker registry cache",
      "Local actions cache",
    ],
    benefits: [
      "Personal and commercial use",
      "Private and public repositories",
      "1x Server (or mini PC, RPi, etc)",
      "Arm64 or x86_64",
      unlimitedUsage,
      "Custom RAM and vCPU sizes",
      "Usage reports for your repositories",
      "Add another machine with a second subscription",
    ],
  },
  {
    name: "Teams",
    icon: UserGroupIcon,
    description: "Unlimited GitHub Actions minutes for your whole organisation. Self-service only.",
    price: TEAM_RATE,
    billing: "USD per server / month",
    checkout: TEAM_CHECKOUT,
    action: "Get started with Teams",
    excluded: [
      "Server installation and configuration",
      "Ongoing server administration and troubleshooting",
    ],
    optionalHeading: "Optional add-ons",
    optional: [
      "Docker registry cache",
      "Local actions cache",
      "Paid server installation and initial setup",
    ],
    benefits: [
      `Run on up to ${MAX_TEAM_SERVERS} servers`,
      "Arm64, x86_64, and Apple Silicon",
      "Shared runners for your GitHub organisation",
      unlimitedUsage,
      "Usage reports by repository and team member",
      "Prometheus metrics for servers and jobs",
      sshDebugging,
      "Best-effort support via email",
    ],
  },
  {
    name: "Enterprise",
    billing: "Billed annually",
    icon: BuildingOffice2Icon,
    description: "GitHub Actions with advanced security controls and direct support.",
    checkout: ENTERPRISE_CONTACT,
    optional: [
      "Dedicated Actuated control-plane",
      "Egress filtering for HTTPS and DNS",
      "Private peering for agents",
    ],
    action: "Talk to us",
    benefitsHeading: "Everything in Teams, plus:",
    benefits: [
      "Unlimited servers for all your GitHub organisations",
      "Usage reports across GitHub organisations",
      "Support via email & Slack",
    ],
  },
];

function Offers({ selected, onSelect }) {
  return (
    <div className={styles.offers} role="radiogroup" aria-label="Choose a plan">
      {offers.map(({ name, icon: Icon, description, price, billing, checkout, action, benefits, benefitsHeading, optional, optionalHeading = "Additional options", excluded }) => (
        <section key={name} className={styles.offer} aria-label={name}>
          <h2>
            <label>
              <Icon aria-hidden="true" />{name}
              <input type="radio" name="plan" value={name} checked={selected === name}
                onChange={() => onSelect(name)} />
            </label>
          </h2>
          <p>{description}</p>
          <div className={styles.rate}>
            <strong>{price ? `$${price}` : "Custom"}</strong>
            <span>{billing}</span>
          </div>
          {checkout ? (
            <a className={name === selected ? site.button : site.secondaryButton} href={checkout}>
              {action}
            </a>
          ) : (
            <button type="button" className={site.secondaryButton} disabled>
              {action}
            </button>
          )}
          <div className={styles.benefits}>
            {benefitsHeading && (
              <h3 className="mb-2 text-sm font-semibold">{benefitsHeading}</h3>
            )}
            <ul>
              {benefits.map(benefit => (
                <li key={benefit}><CheckIcon aria-hidden="true" />{benefit}</li>
              ))}
            </ul>
            {excluded && (
              <>
                <h3 className="mt-4 mb-1 text-sm font-semibold">Not included</h3>
                <ul className={styles.excluded}>
                  {excluded.map(feature => (
                    <li key={feature}><XMarkIcon aria-hidden="true" />{feature}</li>
                  ))}
                </ul>
              </>
            )}
            {optional && (
              <>
                <h3 className="mt-4 mb-1 text-sm font-semibold">{optionalHeading}</h3>
                <ul>
                  {optional.map(option => (
                    <li key={option}><CheckIcon aria-hidden="true" />{option}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}

function ActuatedLogo() {
  return <img src="/images/actuated.png" alt="Actuated Logo" />;
}

function GitHubLogo() {
  return <img src="/images/github-mark.png" alt="GitHub Logo" />;
}

const githuActionPrices = [
  {
    name: "2-core",
    costPerMinute: 0.006,
  },
  {
    name: "4-core",
    costPerMinute: 0.012,
  },
  {
    name: "8-core",
    costPerMinute: 0.022,
  },
  {
    name: "16-core",
    costPerMinute: 0.042,
  },
  {
    name: "32-core",
    costPerMinute: 0.082,
  },
];

function isWithinPercentageCeiling(val, ref, percentage) {
  const tolerance = ref * (percentage / 100);
  const upperBound = ref + tolerance;

  return val <= upperBound;
}

function calculateRunnerPricing(minutesTotal, actuatedPlanPrice) {
  const actuatedPerMinuteCost = actuatedPlanPrice / minutesTotal;

  return githuActionPrices.map((price) => {
    return {
      runnerSize: price.name,
      github: {
        costPerMinute: price.costPerMinute.toFixed(3),
        costPerMonth: (price.costPerMinute * minutesTotal).toFixed(0),
      },
      actuated: {
        costPerMinute: actuatedPerMinuteCost.toFixed(3),
        costPerMonth: actuatedPlanPrice.toFixed(0),
        highlight: isWithinPercentageCeiling(
          actuatedPerMinuteCost,
          price.costPerMinute,
          20
        ),
      },
    };
  });
}

function PricingCard({ title, prices, logo, borderStyle = "default" }) {
  return (
    <Card borderStyle={borderStyle}>
      <div className="flex flex-col lg:flex-row gap-2 items-center">
        <div className="w-6 h-6">{logo}</div>
        <h3 className="text-xl font-semibold tracking-tight text-gray-900">
          {title}
        </h3>
      </div>
      <PricingTable prices={prices} />
    </Card>
  );
}

function ComparisonSection({
  servers,
  jobs,
  setJobs,
  minutes,
  setMinutes,
  minutesTotal,
  setMinutesTotal,
  runnerPricing,
}) {
  return (
    <div className={styles.comparisonBody}>
      <Card>
        <h3 className="text-xl font-semibold tracking-tight text-gray-900">
          Compare the platform fees
        </h3>
        <p className="mt-1 text-base leading-7 text-gray-600">
          Estimate your build minutes to compare fees. The Actuated column excludes your hardware and hosting costs. GitHub rates shown are for Linux x64, before any included minutes or discounts.
        </p>
        <div className="mt-4 space-y-3">
          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              id="job-num"
              label="Number of jobs"
              trailingAddon="/month"
              value={jobs}
              onChange={setJobs}
            />
            <Input
              id="job-duration"
              label="Average job duration"
              trailingAddon="min"
              value={minutes}
              onChange={setMinutes}
            />
          </div>

          <div className="max-w-xs">
            <Input
              id="minutes-total"
              label="Build minutes per month"
              trailingAddon="min"
              value={minutesTotal}
              onChange={(value) => {
                setMinutesTotal(value);
                setJobs(undefined);
                setMinutes(undefined);
              }}
            />
            {(!jobs || !minutes) && (
              <p className="mt-1 text-xs text-gray-500">
                Set both jobs and duration above to use the estimator instead.
              </p>
            )}
          </div>

          <p className="text-sm text-gray-500 max-w-lg">
            Find your usage with{" "}
            <a
              href="https://github.com/self-actuated/actions-usage"
              className="text-indigo-600 hover:text-indigo-500 underline decoration-1 hover:decoration-2"
            >
              our free actions-usage tool
            </a>.
          </p>
          <p className="text-sm text-gray-500">
            <a href="https://docs.github.com/en/billing/reference/actions-runner-pricing" className="text-indigo-600 underline">GitHub rate source</a> · checked 4 December 2026.
          </p>
        </div>
      </Card>

      {runnerPricing && (
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <PricingCard
              title={`Self-hosted with ${servers}x actuated server${servers > 1 ? "s" : ""}`}
              borderStyle="highlight"
              prices={runnerPricing.map((price) => ({
                runnerSize: price.runnerSize,
                costPerMinute: price.actuated.costPerMinute,
                costPerMonth: price.actuated.costPerMonth,
                highlight: price.actuated.highlight,
              }))}
              logo={<ActuatedLogo />}
            />
          </div>
          <div className="flex-1">
            <PricingCard
              title="GitHub Actions hosted runners"
              prices={runnerPricing.map((price) => ({
                runnerSize: price.runnerSize,
                costPerMinute: price.github.costPerMinute,
                costPerMonth: price.github.costPerMonth,
              }))}
              logo={<GitHubLogo />}
            />
          </div>
        </div>
      )}
    </div>
  );
}

const DEFAULT_JOBS = 3000;
const DEFAULT_AVG_MINUTES = 10;

function PriceCalculator() {
  const [plan, setPlan] = useState("Teams");
  const [teamServers, setTeamServers] = useState(1);
  const personal = plan === PERSONAL.name;
  const enterprise = plan === "Enterprise";
  const servers = personal ? PERSONAL.servers : teamServers;
  const price = enterprise ? null : personal ? PERSONAL.price : TEAM_RATE * teamServers;
  const [jobs, setJobs] = useState(DEFAULT_JOBS);
  const [minutes, setMinutes] = useState(DEFAULT_AVG_MINUTES);
  const [minutesTotal, setMinutesTotal] = useState(
    DEFAULT_JOBS * DEFAULT_AVG_MINUTES
  );

  useEffect(() => {
    if (minutes && minutes != 0 && jobs && jobs != 0) {
      setMinutesTotal(minutes * jobs);
    }
  }, [jobs, minutes]);

  const runnerPricing = !enterprise && minutesTotal > 0
    ? calculateRunnerPricing(minutesTotal, price)
    : null;

  return (
    <>
      <Offers selected={plan} onSelect={setPlan} />
      <p className={styles.capacity}>* Unlimited within the capacity of your enrolled servers.</p>
      <details className={styles.comparisonDisclosure}>
        <summary aria-live="polite">
          {enterprise ? "Enterprise pricing" : `Compare ${plan} with GitHub-hosted runners · $${price} USD/month`}
        </summary>
        {enterprise ? (
          <p className={styles.enquiry}>
            Enterprise pricing depends on your fleet and support needs.{" "}
            <a href={ENTERPRISE_CONTACT}>Request a quote</a>
          </p>
        ) : (
          <>
            <div className={styles.estimate}>
              {!personal && (
                <div className={styles.serverSlider}>
                  <label htmlFor="team-servers">How many servers?</label>
                  <input
                    id="team-servers"
                    type="range"
                    min={1}
                    max={MAX_TEAM_SERVERS}
                    value={teamServers}
                    onChange={event => setTeamServers(event.target.valueAsNumber)}
                  />
                  <div className={styles.serverCounts}>
                    {Array.from({ length: MAX_TEAM_SERVERS }, (_, i) => (
                      <button
                        key={i + 1}
                        type="button"
                        aria-label={i === 0 ? "1 server" : `${i + 1} servers`}
                        aria-pressed={teamServers === i + 1}
                        onClick={() => setTeamServers(i + 1)}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <output>{servers} server{servers > 1 ? "s" : ""} · ${price} USD/month</output>
            </div>
            <ComparisonSection
              servers={servers}
              jobs={jobs}
              setJobs={setJobs}
              minutes={minutes}
              setMinutes={setMinutes}
              minutesTotal={minutesTotal}
              setMinutesTotal={setMinutesTotal}
              runnerPricing={runnerPricing}
            />
          </>
        )}
      </details>
    </>
  );
}

export default PriceCalculator;
