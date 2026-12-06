import { formatCopy } from "@/lib/formatCopy";
import BillC39Poster from "@/components/BillC39Poster";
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
const actionDay = "https://nationaldayofaction.ca/events";
const vancouverRally = "https://nationaldayofaction.ca/events/vancouver-bc";
const actionAnnouncement = "https://naturesdefence.ca/2026/12/01/indigenous-youth-declare-december-8th-national-day-of-action-against-bill-c-39/";
const labourRally = "https://workerstogether.ca/events/rally/";
const linkStyle = "font-semibold underline decoration-2 underline-offset-4 hover:text-[#903904]";

const campaigns = [
  {
    name: copy("Canadian Union of Public Employees"),
    description: copy("Use CUPE’s letter tool to oppose limits on the right to strike and defend free collective bargaining."),
    link: copy("Use CUPE’s letter tool"),
    url: "https://www.billc39.ca/",
  },
  {
    name: copy("West Coast Environmental Law"),
    description: copy("Join the Vancouver-based organization’s campaign to protect environmental laws. Its action page lets you write to your MP and senators."),
    link: copy("Join the West Coast Environmental Law campaign"),
    url: westCoast,
  },
  {
    name: copy("Legal Advocates for Nature’s Defence (LAND)"),
    description: copy("Support the campaign alongside Here We Stand, Okiniwak and Friends of the Attawapiskat River to protect lands and waters and uphold Indigenous consent."),
    link: copy("Use the campaign’s MP letter tool"),
    url: "https://naturesdefence.ca/2026/10/19/tell-your-mp-to-stop-bill-c-39/",
  },
  {
    name: copy("David Suzuki Foundation"),
    description: copy("Join the foundation’s campaign to defend strong environmental laws and meaningful public participation in major project decisions."),
    link: copy("Take action with the David Suzuki Foundation"),
    url: "https://davidsuzuki.org/action/stop-bill-c-39-from-building-canada-wrong/",
  },
  {
    name: copy("350 Canada"),
    description: copy("Follow the Stop C-39 campaign and share its resources with your union or community group. 350 Canada and Stand.earth helped organize November’s day of action, including rallies in Metro Vancouver."),
    link: copy("Follow 350 Canada’s Stop C-39 campaign"),
    url: "https://350.org/canada/c39/",
  },
];

export default function BillC39() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-cream text-charcoal">

        <article lang={language.tag} aria-labelledby="bill-heading">
          <header className="bg-[#273f35] text-white">
            <div className="container grid items-end gap-9 py-14 md:py-20 lg:grid-cols-[3fr_2fr]">
              <div>
                <h1 id="bill-heading" className="font-serif text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">{copy("Stop Bill C-39")}</h1>
                <p className="mt-5 max-w-2xl text-xl leading-relaxed text-white/95">{copy("Defend the right to strike, protect rigorous environmental assessments and respect First Nations’ authority over decisions affecting their lands and waters.")}</p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a href="#take-action" className="inline-flex rounded-lg bg-[#ffdbab] px-5 py-3 font-bold text-[#273f35] no-underline hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{copy("Take action against Bill C-39")}</a>
                  <a href="#vancouver-rally" className="font-bold underline underline-offset-4 hover:text-[#ffdbab]">{copy("See the Vancouver rally details")}</a>
                </div>
              </div>
              <div className="rounded-xl border border-white/30 bg-white/5 p-5 sm:p-6">
                <p className="font-semibold">{copy("At second reading in the Senate")}</p>
                <p className="mt-2 leading-relaxed text-white/90">{formatCopy(copy("Updated <1>December 4, 2026</1>. The Commons passed Bill C-39 <2>169–153</2> on December 3. The Senate gave it first reading the same day and has listed it for second reading on December 8."), [<time dateTime="2026-12-04" />, <strong />])}</p>
                <a className="mt-3 inline-block font-bold underline underline-offset-4 hover:text-[#ffdbab]" href={parliament}>{copy("Track Bill C-39 in Parliament")}</a>
              </div>
            </div>
          </header>

          <section className="border-b border-charcoal/15 bg-[#f8f1e7]" aria-labelledby="timeline-heading">
            <div className="container py-10 md:py-12">
              <h2 id="timeline-heading" className="font-serif text-3xl font-bold md:text-4xl">{copy("Bill C-39 timeline")}</h2>
              <ol className="mt-5 max-w-4xl space-y-3 text-lg leading-relaxed">
                <li>{formatCopy(copy("<1>September 21</1> — The government introduced the bill in the House of Commons."), [<strong />])}</li>
                <li>{formatCopy(copy("<1>October 8</1> — MPs passed it at second reading, 296–26, and sent it to a legislative committee."), [<strong />])}</li>
                <li>{formatCopy(copy("<1>November 25</1> — The <2>Commons committee reported the bill with amendments</2>."), [<strong />, <a className={linkStyle} href={committee} />])}</li>
                <li>{formatCopy(copy("<1>November 30</1> — MPs <2>capped third-reading debate at five hours</2>. A <3>Senate committee continued its advance study</3> of the bill."), [<strong />, <a className={linkStyle} href={timeAllocation} />, <a className={linkStyle} href={senatePreStudy} />])}</li>
                <li>{formatCopy(copy("<1>December 1</1> — MPs approved the amended bill at report stage, 167–149, sending it to third reading."), [<strong />])}</li>
                <li>{formatCopy(copy("<1>December 2</1> — MPs <2>debated Bill C-39 at third reading</2>. MP Tamara Jansen moved to delay third reading by six months. The Speaker deferred the recorded vote on that motion to December 3 after Question Period."), [<strong />, <a className={linkStyle} href={thirdReadingDebate} />])}</li>
                <li>{formatCopy(copy("<1>December 3</1> — MPs <2>rejected the motion to delay third reading</2> and <3>passed the bill 169–153</3>. The Senate <4>gave it first reading</4> the same day."), [<strong />, <a className={linkStyle} href="https://www.ourcommons.ca/Members/en/votes/45/1/238" />, <a className={linkStyle} href={commonsVote} />, <a className={linkStyle} href={senateFirstReading} />])}</li>
                <li>{formatCopy(copy("<1>December 4</1> — The special Senate committee said its <2>pre-study was nearing completion</2> after hearing from 105 witnesses and receiving more than 145 briefs."), [<strong />, <a className={linkStyle} href={senatePreStudyUpdate} />])}</li>
                <li>{formatCopy(copy("<1>December 7, scheduled</1> — The <2>special Senate committee meets at noon ET</2> to continue its pre-study."), [<strong />, <a className={linkStyle} href={nextSenateMeeting} />])}</li>
                <li>{formatCopy(copy("<1>December 8, scheduled</1> — The <2>Senate Order Paper lists Bill C-39 for second reading</2>."), [<strong />, <a className={linkStyle} href={senateOrderPaper} />])}</li>
              </ol>
              <p className="mt-5 max-w-4xl text-lg leading-relaxed">{copy("A motion on the Senate’s Notice Paper proposes December 11 and December 18 deadlines for Senate second and third reading, respectively. Those deadlines depend on the Senate adopting the motion. The Senate can amend or reject the bill. If senators amend it, the Commons must consider their changes. Both chambers must agree on the same text before royal assent.")}</p>
            </div>
          </section>

          <section className="container py-12 md:py-16" aria-labelledby="implications">
            <div className="max-w-3xl">
              <h2 id="implications" className="font-serif text-3xl font-bold md:text-4xl">{copy("What Bill C-39 would change")}</h2>
              <p className="mt-4 text-lg leading-relaxed">{copy("I’m calling on senators to oppose Bill C-39. Canada can build the infrastructure we need while protecting the rights of the people who build it, the lands and waters it affects and the authority of First Nations to make decisions about their territories.")}</p>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              <section className="rounded-xl border border-charcoal/15 bg-white p-6">
                <h3 className="font-serif text-2xl font-bold">{copy("The right to strike")}</h3>
                <p className="mt-3 leading-relaxed">{formatCopy(copy("Clause 334 would rewrite section 107 of the <1>Canada Labour Code</1>. After considering a special mediator’s report, the federal minister could direct the Canada Industrial Relations Board to order a return to work, extend a collective agreement or impose a binding way to settle a dispute if the minister believes an ongoing lawful strike or lockout harms or could harm the national interest."), [<em />])}</p>
                <p className="mt-3 leading-relaxed">{copy("The amended bill adds parliamentary review after an intervention and keeps the minister’s intervention power. For unions in federally regulated workplaces, the prospect of a minister ending a lawful strike can weaken bargaining leverage before workers even walk a picket line.")}</p>
                <a className={`mt-4 inline-block ${linkStyle}`} href={labourCongress}>{copy("Read the Canadian Labour Congress response")}</a>
              </section>

              <section className="rounded-xl border border-charcoal/15 bg-white p-6">
                <h3 className="font-serif text-2xl font-bold">{copy("Environmental review")}</h3>
                <p className="mt-3 leading-relaxed">{copy("The bill would set a one-year timetable for certain federal decisions after the proponent provides the required studies, allow some permits to be issued alongside the assessment decision and let Cabinet designate regions of national interest. After a regional assessment, some types of projects could qualify for streamlined approvals under common conditions.")}</p>
                <p className="mt-3 leading-relaxed">{copy("Regional studies can identify cumulative harms. Site-specific evidence still matters when a pipeline route crosses salmon habitat or a project threatens a drinking-water source. Shorter timelines and reliance on regional approvals can leave less room for field studies, independent scrutiny and public input before decisions are made.")}</p>
                <a className={`mt-4 inline-block ${linkStyle}`} href={westCoast}>{copy("Read West Coast Environmental Law’s analysis")}</a>
              </section>

              <section className="rounded-xl border border-charcoal/15 bg-white p-6">
                <h3 className="font-serif text-2xl font-bold">{copy("First Nations’ title and rights")}</h3>
                <p className="mt-3 leading-relaxed">{copy("The bill would coordinate federal consultations through a Crown consultation hub. Section 35 rights and the Crown’s duty to consult remain. My concern is that accelerated timelines can give affected Nations less time to review evidence, consult their communities, exercise their own decision-making authority and seek changes before approvals.")}</p>
                <p className="mt-3 leading-relaxed">{formatCopy(copy("In British Columbia, that runs against the spirit of the provincial <1>Declaration on the Rights of Indigenous Peoples Act</1> (DRIPA). The federal <2>United Nations Declaration on the Rights of Indigenous Peoples Act</2> requires Canada to work in consultation and cooperation with Indigenous Peoples to align federal laws with the UN Declaration. Project decisions should honour its standard of free, prior and informed consent."), [<em />, <em />])}</p>
                <a className={`mt-4 inline-block ${linkStyle}`} href={ubcic}>{copy("Read the Union of BC Indian Chiefs’ letter")}</a>
              </section>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-base" aria-label={copy("Legislation and committee sources")}>
              <li>{formatCopy(copy("<1>Bill text as passed by the Commons</1>"), [<a className={linkStyle} href={billText} />])}</li>
              <li>{formatCopy(copy("<1>Committee amendments</1>"), [<a className={linkStyle} href={committee} />])}</li>
              <li>{formatCopy(copy("<1>BC’s Declaration Act</1>"), [<a className={linkStyle} href="https://declaration.gov.bc.ca/alignment-of-laws/alignment-of-laws-section-3-2025-2026/" />])}</li>
              <li>{formatCopy(copy("<1>Federal UN Declaration Act</1>"), [<a className={linkStyle} href="https://laws-lois.justice.gc.ca/eng/acts/U-2.2/" />])}</li>
            </ul>
          </section>

          <section id="take-action" className="scroll-mt-20 border-t border-charcoal/15 bg-[#f8f1e7]" aria-labelledby="action-heading">
            <div className="container py-12 md:py-16">
              <h2 id="action-heading" className="font-serif text-3xl font-bold md:text-4xl">{copy("Get involved")}</h2>
              <div className="mt-6 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
                <section className="rounded-xl bg-[#273f35] p-6 text-white">
                  <h3 className="font-serif text-2xl font-bold">{copy("Join the December 8 National Day of Action")}</h3>
                  <div id="vancouver-rally" className="mt-4 rounded-lg border border-white/35 p-4">
                    <h4 className="text-lg font-bold">{copy("Vancouver rally")}</h4>
                    <p className="mt-2 leading-relaxed text-white/95">{formatCopy(copy("Meet at <1>noon local time on Tuesday, December 8</1> outside the Vancouver Art Gallery on the south side, along Robson Street."), [<time dateTime="2026-12-08T12:00" className="font-bold" />])}</p>
                    <a className="mt-3 inline-block font-bold text-[#ffdbab] underline underline-offset-4 hover:text-white" href={vancouverRally}>{copy("See the Vancouver rally details")}</a>
                    <BillC39Poster className="mt-4 h-auto w-full rounded-md" />
                  </div>
                  <p className="mt-4 leading-relaxed text-white/95">{formatCopy(copy("The Ottawa march starts at <1>noon ET on December 8</1> at the Human Rights Monument. Other B.C. events are listed in Delta, Kelowna, Nelson, Victoria and Bella Coola."), [<strong />])}</p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                    <a className="font-bold underline underline-offset-4 hover:text-[#ffdbab]" href={actionDay}>{copy("Find a solidarity action")}</a>
                    <a className="font-bold underline underline-offset-4 hover:text-[#ffdbab]" href={actionAnnouncement}>{copy("Read the organizers’ invitation")}</a>
                  </div>
                </section>
                <section className="rounded-xl border border-charcoal/15 bg-white p-6">
                  <h3 className="font-serif text-2xl font-bold">{copy("December 9 Rally for the Right to Strike")}</h3>
                  <p className="mt-3 leading-relaxed">{formatCopy(copy("Workers Together is hosting a rally from <1>12:30 to 1:15 p.m. ET</1> at Centretown United Church, 507 Bank Street, Ottawa."), [<strong />])}</p>
                  <a className={`mt-4 inline-block ${linkStyle}`} href={labourRally}>{copy("Register for the December 9 rally")}</a>
                </section>
                <section className="rounded-xl border border-charcoal/15 bg-white p-6">
                  <h3 className="font-serif text-2xl font-bold">{copy("Ask senators to oppose Bill C-39")}</h3>
                  <p className="mt-3 leading-relaxed">{copy("Call or write to senators who represent your province. Tell them where you live and why the right to strike, thorough project-by-project review and meaningful consultation and cooperation with First Nations matter to you. Ask them to oppose the bill and request a written reply.")}</p>
                  <a className={`mt-4 inline-block ${linkStyle}`} href="https://sencanada.ca/en/senators/">{copy("Find senators by province")}</a>
                </section>
              </div>

              <h3 className="mt-9 font-serif text-2xl font-bold">{copy("Support the groups organizing")}</h3>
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
