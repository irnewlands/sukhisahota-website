import SiteHeader from "@/components/SiteHeader";
import { copy, language } from "@/lib/locale";

const parliament = "https://www.parl.ca/legisinfo/en/bill/45-1/c-39";
const billText = "https://www.parl.ca/DocumentViewer/en/45-1/bill/C-39/third-reading";
const commonsVote = "https://www.ourcommons.ca/Members/en/votes/45/1/239";
const senateFirstReading = "https://sencanada.ca/en/content/sen/chamber/451/journals/110jr_2026-12-03-e";
const senateOrderPaper = "https://sencanada.ca/en/content/sen/chamber/451/orderpaper/111op_2026-12-08-e";
const senatePreStudyUpdate = "https://sencanada.ca/en/newsroom/cscf-special-senate-committee-on-the-building-canada-strong-act-nears-completion-of-bill-pre-study/";
const nextSenateMeeting = "https://sencanada.ca/en/Committees/CSCF/NoticeOfMeeting/713013/45-1";
const thirdReadingDebate = "https://www.ourcommons.ca/DocumentViewer/en/45-1/house/sitting-177/hansard";
const timeAllocation = "https://www.ourcommons.ca/Members/en/votes/45/1/210";
const senatePreStudy = "https://sencanada.ca/en/committees/cscf/noticeofmeeting/710426/45-1";
const committee = "https://www.ourcommons.ca/DocumentViewer/en/45-1/CC39/report-1";
const ubcic = "https://www.ubcic.bc.ca/re_bill_c39_building_canada_strong_acts_impact";
const westCoast = "https://www.wcel.org/blog/scrap-bill-c-39-protect-canadas-environmental-laws";
const labourCongress = "https://canadianlabour.ca/canadas-unions-united-against-new-restrictions-on-the-right-to-strike/";
const actionDay = "https://www.leahgazan.ca/nationwide_solidarity_actions_to_stop_c_39_december_8_2026";
const actionAnnouncement = "https://naturesdefence.ca/2026/12/01/indigenous-youth-declare-december-8th-national-day-of-action-against-bill-c-39/";
const labourRally = "https://workerstogether.ca/events/rally/";
const linkStyle = "font-semibold underline decoration-2 underline-offset-4 hover:text-[#903904]";

const campaigns = [
  {
    name: "Canadian Union of Public Employees",
    description: "Use CUPE’s letter tool to oppose limits on the right to strike and defend free collective bargaining.",
    link: "Use CUPE’s letter tool",
    url: "https://www.billc39.ca/",
  },
  {
    name: "West Coast Environmental Law",
    description: "Join the Vancouver-based organization’s campaign to protect environmental laws. Its action page lets you write to your MP and senators.",
    link: "Join the West Coast Environmental Law campaign",
    url: westCoast,
  },
  {
    name: "Legal Advocates for Nature’s Defence (LAND)",
    description: "Support the campaign alongside Here We Stand, Okiniwak and Friends of the Attawapiskat River to protect lands and waters and uphold Indigenous consent.",
    link: "Use the campaign’s MP letter tool",
    url: "https://naturesdefence.ca/2026/10/19/tell-your-mp-to-stop-bill-c-39/",
  },
  {
    name: "David Suzuki Foundation",
    description: "Join the foundation’s campaign to defend strong environmental laws and meaningful public participation in major project decisions.",
    link: "Take action with the David Suzuki Foundation",
    url: "https://davidsuzuki.org/action/stop-bill-c-39-from-building-canada-wrong/",
  },
  {
    name: "350 Canada",
    description: "Follow the Stop C-39 campaign and share its resources with your union or community group. 350 Canada and Stand.earth helped organize November’s day of action, including rallies in Metro Vancouver.",
    link: "Follow 350 Canada’s Stop C-39 campaign",
    url: "https://350.org/canada/c39/",
  },
];

export default function BillC39() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-cream text-charcoal">
        {language.tag !== "en-CA" && (
          <p className="container py-4 text-base">
            {copy("The full Bill C-39 article and campaign links are presented below in English.")}
          </p>
        )}

        <article lang="en-CA" aria-labelledby="bill-heading">
          <header className="bg-[#273f35] text-white">
            <div className="container grid items-end gap-9 py-14 md:py-20 lg:grid-cols-[3fr_2fr]">
              <div>
                <h1 id="bill-heading" className="font-serif text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                  Stop Bill C-39
                </h1>
                <p className="mt-5 max-w-2xl text-xl leading-relaxed text-white/95">
                  Defend the right to strike, protect rigorous environmental assessments and respect First Nations’ authority over decisions affecting their lands and waters.
                </p>
                <a href="#take-action" className="mt-7 inline-flex rounded-lg bg-[#ffdbab] px-5 py-3 font-bold text-[#273f35] no-underline hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  Take action against Bill C-39
                </a>
              </div>
              <div className="rounded-xl border border-white/30 bg-white/5 p-5 sm:p-6">
                <p className="font-semibold">At second reading in the Senate</p>
                <p className="mt-2 leading-relaxed text-white/90">
                  Updated <time dateTime="2026-12-04">December 4, 2026</time>. The Commons passed Bill C-39 <strong>169–153</strong> on December 3. The Senate gave it first reading the same day and has listed it for second reading on December 8.
                </p>
                <a className="mt-3 inline-block font-bold underline underline-offset-4 hover:text-[#ffdbab]" href={parliament}>
                  Track Bill C-39 in Parliament
                </a>
              </div>
            </div>
          </header>

          <section className="border-b border-charcoal/15 bg-[#f8f1e7]" aria-labelledby="timeline-heading">
            <div className="container py-10 md:py-12">
              <h2 id="timeline-heading" className="font-serif text-3xl font-bold md:text-4xl">Bill C-39 timeline</h2>
              <ol className="mt-5 max-w-4xl space-y-3 text-lg leading-relaxed">
                <li><strong>September 21</strong> — The government introduced the bill in the House of Commons.</li>
                <li><strong>October 8</strong> — MPs passed it at second reading, 296–26, and sent it to a legislative committee.</li>
                <li><strong>November 25</strong> — The <a className={linkStyle} href={committee}>Commons committee reported the bill with amendments</a>.</li>
                <li><strong>November 30</strong> — MPs <a className={linkStyle} href={timeAllocation}>capped third-reading debate at five hours</a>. A <a className={linkStyle} href={senatePreStudy}>Senate committee continued its advance study</a> of the bill.</li>
                <li><strong>December 1</strong> — MPs approved the amended bill at report stage, 167–149, sending it to third reading.</li>
                <li><strong>December 2</strong> — MPs <a className={linkStyle} href={thirdReadingDebate}>debated Bill C-39 at third reading</a>. MP Tamara Jansen moved to delay third reading by six months. The Speaker deferred the recorded vote on that motion to December 3 after Question Period.</li>
                <li><strong>December 3</strong> — MPs <a className={linkStyle} href="https://www.ourcommons.ca/Members/en/votes/45/1/238">rejected the motion to delay third reading</a> and <a className={linkStyle} href={commonsVote}>passed the bill 169–153</a>. The Senate <a className={linkStyle} href={senateFirstReading}>gave it first reading</a> the same day.</li>
                <li><strong>December 4</strong> — The special Senate committee said its <a className={linkStyle} href={senatePreStudyUpdate}>pre-study was nearing completion</a> after hearing from 105 witnesses and receiving more than 145 briefs.</li>
                <li><strong>December 7, scheduled</strong> — The <a className={linkStyle} href={nextSenateMeeting}>special Senate committee meets at noon ET</a> to continue its pre-study.</li>
                <li><strong>December 8, scheduled</strong> — The <a className={linkStyle} href={senateOrderPaper}>Senate Order Paper lists Bill C-39 for second reading</a>.</li>
              </ol>
              <p className="mt-5 max-w-4xl text-lg leading-relaxed">
                A motion on the Senate’s Notice Paper proposes December 11 and December 18 deadlines for Senate second and third reading, respectively. Those deadlines depend on the Senate adopting the motion. The Senate can amend or reject the bill. If senators amend it, the Commons must consider their changes. Both chambers must agree on the same text before royal assent.
              </p>
            </div>
          </section>

          <section className="container py-12 md:py-16" aria-labelledby="implications">
            <div className="max-w-3xl">
              <h2 id="implications" className="font-serif text-3xl font-bold md:text-4xl">What Bill C-39 would change</h2>
              <p className="mt-4 text-lg leading-relaxed">
                I’m calling on senators to oppose Bill C-39. Canada can build the infrastructure we need while protecting the rights of the people who build it, the lands and waters it affects and the authority of First Nations to make decisions about their territories.
              </p>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              <section className="rounded-xl border border-charcoal/15 bg-white p-6">
                <h3 className="font-serif text-2xl font-bold">The right to strike</h3>
                <p className="mt-3 leading-relaxed">
                  Clause 334 would rewrite section 107 of the <em>Canada Labour Code</em>. After considering a special mediator’s report, the federal minister could direct the Canada Industrial Relations Board to order a return to work, extend a collective agreement or impose a binding way to settle a dispute if the minister believes an ongoing lawful strike or lockout harms or could harm the national interest.
                </p>
                <p className="mt-3 leading-relaxed">
                  The amended bill adds parliamentary review after an intervention and keeps the minister’s intervention power. For unions in federally regulated workplaces, the prospect of a minister ending a lawful strike can weaken bargaining leverage before workers even walk a picket line.
                </p>
                <a className={`mt-4 inline-block ${linkStyle}`} href={labourCongress}>Read the Canadian Labour Congress response</a>
              </section>

              <section className="rounded-xl border border-charcoal/15 bg-white p-6">
                <h3 className="font-serif text-2xl font-bold">Environmental review</h3>
                <p className="mt-3 leading-relaxed">
                  The bill would set a one-year timetable for certain federal decisions after the proponent provides the required studies, allow some permits to be issued alongside the assessment decision and let Cabinet designate regions of national interest. After a regional assessment, some types of projects could qualify for streamlined approvals under common conditions.
                </p>
                <p className="mt-3 leading-relaxed">
                  Regional studies can identify cumulative harms. Site-specific evidence still matters when a pipeline route crosses salmon habitat or a project threatens a drinking-water source. Shorter timelines and reliance on regional approvals can leave less room for field studies, independent scrutiny and public input before decisions are made.
                </p>
                <a className={`mt-4 inline-block ${linkStyle}`} href={westCoast}>Read West Coast Environmental Law’s analysis</a>
              </section>

              <section className="rounded-xl border border-charcoal/15 bg-white p-6">
                <h3 className="font-serif text-2xl font-bold">First Nations’ title and rights</h3>
                <p className="mt-3 leading-relaxed">
                  The bill would coordinate federal consultations through a Crown consultation hub. Section 35 rights and the Crown’s duty to consult remain. My concern is that accelerated timelines can give affected Nations less time to review evidence, consult their communities, exercise their own decision-making authority and seek changes before approvals.
                </p>
                <p className="mt-3 leading-relaxed">
                  In British Columbia, that runs against the spirit of the provincial <em>Declaration on the Rights of Indigenous Peoples Act</em> (DRIPA). The federal <em>United Nations Declaration on the Rights of Indigenous Peoples Act</em> requires Canada to work in consultation and cooperation with Indigenous Peoples to align federal laws with the UN Declaration. Project decisions should honour its standard of free, prior and informed consent.
                </p>
                <a className={`mt-4 inline-block ${linkStyle}`} href={ubcic}>Read the Union of BC Indian Chiefs’ letter</a>
              </section>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-base" aria-label="Legislation and committee sources">
              <li><a className={linkStyle} href={billText}>Bill text as passed by the Commons</a></li>
              <li><a className={linkStyle} href={committee}>Committee amendments</a></li>
              <li><a className={linkStyle} href="https://declaration.gov.bc.ca/alignment-of-laws/alignment-of-laws-section-3-2025-2026/">BC’s Declaration Act</a></li>
              <li><a className={linkStyle} href="https://laws-lois.justice.gc.ca/eng/acts/U-2.2/">Federal UN Declaration Act</a></li>
            </ul>
          </section>

          <section id="take-action" className="scroll-mt-20 border-t border-charcoal/15 bg-[#f8f1e7]" aria-labelledby="action-heading">
            <div className="container py-12 md:py-16">
              <h2 id="action-heading" className="font-serif text-3xl font-bold md:text-4xl">Get involved</h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                <section className="rounded-xl bg-[#273f35] p-6 text-white">
                  <h3 className="font-serif text-2xl font-bold">Join the December 8 National Day of Action</h3>
                  <p className="mt-3 leading-relaxed text-white/95">
                    Okiniwak, Here We Stand, Nepeneḵ and the Algonquin Youth Collective are organizing a march starting at <strong>noon ET on December 8</strong> at the Human Rights Monument in Ottawa. The December 8 listings now include four B.C. events in <strong>Kelowna, Nelson, Victoria and Bella Coola</strong>. The listings showed no Vancouver event as of December 4.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                    <a className="font-bold underline underline-offset-4 hover:text-[#ffdbab]" href={actionDay}>Find a solidarity action</a>
                    <a className="font-bold underline underline-offset-4 hover:text-[#ffdbab]" href={actionAnnouncement}>Read the organizers’ invitation</a>
                  </div>
                </section>
                <section className="rounded-xl border border-charcoal/15 bg-white p-6">
                  <h3 className="font-serif text-2xl font-bold">December 9 Rally for the Right to Strike</h3>
                  <p className="mt-3 leading-relaxed">
                    Workers Together is hosting a rally from <strong>12:30 to 1:15 p.m. ET</strong> at Centretown United Church, 507 Bank Street, Ottawa.
                  </p>
                  <a className={`mt-4 inline-block ${linkStyle}`} href={labourRally}>Register for the December 9 rally</a>
                </section>
                <section className="rounded-xl border border-charcoal/15 bg-white p-6">
                  <h3 className="font-serif text-2xl font-bold">Ask senators to oppose Bill C-39</h3>
                  <p className="mt-3 leading-relaxed">
                    Call or write to senators who represent your province. Tell them where you live and why the right to strike, thorough project-by-project review and meaningful consultation and cooperation with First Nations matter to you. Ask them to oppose the bill and request a written reply.
                  </p>
                  <a className={`mt-4 inline-block ${linkStyle}`} href="https://sencanada.ca/en/senators/">Find senators by province</a>
                </section>
              </div>

              <h3 className="mt-9 font-serif text-2xl font-bold">Support the groups organizing</h3>
              <ul className="mt-4 grid gap-4 md:grid-cols-2">
                {campaigns.map(({ name, description, link, url }) => (
                  <li className="rounded-xl border border-charcoal/15 bg-white p-5 sm:p-6" key={name}>
                    <h4 className="font-serif text-xl font-bold">{name}</h4>
                    <p className="mt-2 leading-relaxed">{description}</p>
                    <a className={`mt-3 inline-block ${linkStyle}`} href={url}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      </main>
    </>
  );
}
