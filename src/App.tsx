import { Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { Seo } from "@/components/site/Seo";
import { NotFoundPage } from "@/components/site/NotFoundPage";

import { AboutPage as AboutCmp } from "./routes/about";
import { CareersPage as CareersCmp } from "./routes/careers";
import { ContactPage as ContactCmp } from "./routes/contact";
import { DisclaimerPage as DisclaimerCmp } from "./routes/disclaimer";
import { Index as IndexCmp } from "./routes/index";
import { Page as InvestorsAdvertisementsCmp } from "./routes/investors.advertisements";
import { Page as InvestorsAnalystCallsCmp } from "./routes/investors.analyst-calls";
import { Page as InvestorsAnnualReportsCmp } from "./routes/investors.annual-reports";
import { CommitteesPage as InvestorsCommitteesCmp } from "./routes/investors.committees";
import { Page as InvestorsDetailsOfBusinessCmp } from "./routes/investors.details-of-business";
import { Page as InvestorsEgm2023Cmp } from "./routes/investors.egm-2023";
import { Page as InvestorsEgm2024Cmp } from "./routes/investors.egm-2024";
import { Page as InvestorsEgm2025Cmp } from "./routes/investors.egm-2025";
import { Page as InvestorsFilingsFinancialsCmp } from "./routes/investors.filings-financials";
import { Page as InvestorsFilingsGovernanceCmp } from "./routes/investors.filings-governance";
import { Page as InvestorsFinancialInformationCmp } from "./routes/investors.financial-information";
import { Page as InvestorsFinancialResultsCmp } from "./routes/investors.financial-results";
import { Page as InvestorsFundRaisingCmp } from "./routes/investors.fund-raising";
import { Page as InvestorsGrievanceCmp } from "./routes/investors.grievance";
import { InvestorsHub as InvestorsIndexCmp } from "./routes/investors.index";
import { Page as InvestorsKmpCmp } from "./routes/investors.kmp";
import { Page as InvestorsListingApprovalCmp } from "./routes/investors.listing-approval";
import { Page as InvestorsNoticeOfMeetingCmp } from "./routes/investors.notice-of-meeting";
import { Page as InvestorsOthersCmp } from "./routes/investors.others";
import { PoliciesPage as InvestorsPoliciesCmp } from "./routes/investors.policies";
import { Page as InvestorsPostalBallotCmp } from "./routes/investors.postal-ballot";
import { Page as InvestorsRegulation30Cmp } from "./routes/investors.regulation-30";
import { Page as InvestorsRegulation46Cmp } from "./routes/investors.regulation-46";
import { Page as InvestorsRelatedPartyCmp } from "./routes/investors.related-party";
import { Page as InvestorsRightsIssue2025Cmp } from "./routes/investors.rights-issue-2025";
import { Page as InvestorsRightsIssueCmp } from "./routes/investors.rights-issue";
import { Page as InvestorsSchemeOfArrangementCmp } from "./routes/investors.scheme-of-arrangement";
import { Page as InvestorsSecretarialComplianceCmp } from "./routes/investors.secretarial-compliance";
import { Page as InvestorsShareholderContactCmp } from "./routes/investors.shareholder-contact";
import { Page as InvestorsShareholdingPatternCmp } from "./routes/investors.shareholding-pattern";
import { Page as InvestorsStatutoryCommunicationsCmp } from "./routes/investors.statutory-communications";
import { Page as InvestorsSubsidiaryFinancialsCmp } from "./routes/investors.subsidiary-financials";
import { Page as InvestorsUnclaimedSuspenseCmp } from "./routes/investors.unclaimed-suspense";
import { LeadershipPage as LeadershipCmp } from "./routes/leadership";
import { PartnersPage as PartnersCmp } from "./routes/partners";
import { StoresPage as StoresCmp } from "./routes/stores";
import { ValuesPage as ValuesCmp } from "./routes/values";
import { WhatWeDoPage as WhatWeDoCmp } from "./routes/what-we-do";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/about"
          element={
            <>
              <Seo
                title="Who We Are — Praxis Home Retail Limited"
                description="Founded in 2007, Praxis Home Retail Limited is the company behind HomeTown — India's leading omni-channel home décor and furniture brand."
              />
              <AboutCmp />
            </>
          }
        />
        <Route
          path="/careers"
          element={
            <>
              <Seo
                title="Careers — Praxis Home Retail Limited"
                description="Join HomeTown / Praxis Home Retail Limited. Current openings across Mumbai, Nashik and Ahmedabad."
              />
              <CareersCmp />
            </>
          }
        />
        <Route
          path="/contact"
          element={
            <>
              <Seo
                title="Contact Us — Praxis Home Retail Limited"
                description="Reach the registered office of Praxis Home Retail Limited in Mumbai or send us an enquiry."
              />
              <ContactCmp />
            </>
          }
        />
        <Route
          path="/disclaimer"
          element={
            <>
              <Seo
                title="Disclaimer — Praxis Home Retail Limited"
                description="Website disclaimer and copyright notice for Praxis Home Retail Limited."
              />
              <DisclaimerCmp />
            </>
          }
        />
        <Route
          path="/"
          element={
            <>
              <Seo
                title="HomeTown — Elevating Your Home, in Your Style"
                description="HomeTown, a part of Praxis Home Retail, is India's leading omni-channel destination for furniture, home décor, modular kitchens, wardrobes and complete interiors."
              />
              <IndexCmp />
            </>
          }
        />
        <Route
          path="/investors/advertisements"
          element={
            <>
              <Seo
                title="Advertisements in Newspaper — Praxis Home Retail Limited"
                description="Newspaper advertisements published under Regulation 47(1) of SEBI (LODR), year-wise with downloadable copies."
              />
              <InvestorsAdvertisementsCmp />
            </>
          }
        />
        <Route
          path="/investors/analyst-calls"
          element={
            <>
              <Seo
                title="Analyst Call Recording & Transcript — Praxis Home Retail Limited"
                description="Audio recordings and transcripts of analyst and institutional investor calls."
              />
              <InvestorsAnalystCallsCmp />
            </>
          }
        />
        <Route
          path="/investors/annual-reports"
          element={
            <>
              <Seo
                title="Annual Reports & Returns — Praxis Home Retail Limited"
                description="Annual Reports, AGM notices, ESOP disclosures and Form MGT-7 filings by financial year."
              />
              <InvestorsAnnualReportsCmp />
            </>
          }
        />
        <Route
          path="/investors/committees"
          element={
            <>
              <Seo
                title="Corporate Governance & Board Committees — Praxis Home Retail Limited"
                description="Audit, Nomination & Remuneration, and Stakeholders Relationship Committee composition."
              />
              <InvestorsCommitteesCmp />
            </>
          }
        />
        <Route
          path="/investors/details-of-business"
          element={
            <>
              <Seo
                title="Details of Business — Praxis Home Retail Limited"
                description="HomeTown — our business idea, product assortment and services under Praxis Home Retail Limited."
              />
              <InvestorsDetailsOfBusinessCmp />
            </>
          }
        />
        <Route
          path="/investors/egm-2023"
          element={
            <>
              <Seo
                title="Preferential Issue / EGM 2023 — Praxis Home Retail Limited"
                description="Documents related to the Extraordinary General Meeting held on July 22, 2023."
              />
              <InvestorsEgm2023Cmp />
            </>
          }
        />
        <Route
          path="/investors/egm-2024"
          element={
            <>
              <Seo
                title="Preferential Issue / EGM 2024 — Praxis Home Retail Limited"
                description="Documents related to the Extraordinary General Meeting held on April 27, 2024."
              />
              <InvestorsEgm2024Cmp />
            </>
          }
        />
        <Route
          path="/investors/egm-2025"
          element={
            <>
              <Seo
                title="Preferential Issue / EGM 2025 — Praxis Home Retail Limited"
                description="Documents related to the Extraordinary General Meeting held on March 13, 2025."
              />
              <InvestorsEgm2025Cmp />
            </>
          }
        />
        <Route
          path="/investors/filings-financials"
          element={
            <>
              <Seo
                title="Integrated Filings (Financials) — Praxis Home Retail Limited"
                description="Quarterly integrated financial filings by financial year."
              />
              <InvestorsFilingsFinancialsCmp />
            </>
          }
        />
        <Route
          path="/investors/filings-governance"
          element={
            <>
              <Seo
                title="Integrated Filings (Governance) — Praxis Home Retail Limited"
                description="Integrated governance filings by financial year."
              />
              <InvestorsFilingsGovernanceCmp />
            </>
          }
        />
        <Route
          path="/investors/financial-information"
          element={
            <>
              <Seo
                title="Financial Information — Praxis Home Retail Limited"
                description="Financial information, shareholding pattern, subsidiary financials and statutory disclosures."
              />
              <InvestorsFinancialInformationCmp />
            </>
          }
        />
        <Route
          path="/investors/financial-results"
          element={
            <>
              <Seo
                title="Financial Results — Praxis Home Retail Limited"
                description="Quarterly financial results of Praxis Home Retail Limited by financial year."
              />
              <InvestorsFinancialResultsCmp />
            </>
          }
        />
        <Route
          path="/investors/fund-raising"
          element={
            <>
              <Seo
                title="Fund Raising — Praxis Home Retail Limited"
                description="Preferential Issues, EGM notices and Rights Issue disclosures."
              />
              <InvestorsFundRaisingCmp />
            </>
          }
        />
        <Route
          path="/investors/grievance"
          element={
            <>
              <Seo
                title="Investor Grievance — Praxis Home Retail Limited"
                description="SEBI KYC & Nomination norms for physical shareholders, downloadable forms, SMART ODR portal and investor grievance resources."
              />
              <InvestorsGrievanceCmp />
            </>
          }
        />
        <Route
          path="/investors"
          element={
            <>
              <Seo
                title="Investor Relations — Praxis Home Retail Limited"
                description="Statutory information, governance documents, financial reports and shareholder resources for Praxis Home Retail Limited."
              />
              <InvestorsIndexCmp />
            </>
          }
        />
        <Route
          path="/investors/kmp"
          element={
            <>
              <Seo
                title="Contact Details of Key Managerial Personnel — Praxis Home Retail Limited"
                description="Contact details of KMPs authorised for materiality determination and Regulation 30(5) disclosures."
              />
              <InvestorsKmpCmp />
            </>
          }
        />
        <Route
          path="/investors/listing-approval"
          element={
            <>
              <Seo
                title="Praxis BSE-NSE Listing Approval — Praxis Home Retail Limited"
                description="BSE and NSE listing, trading and in-principle approvals for Rights Issue, CCD conversions and initial listing."
              />
              <InvestorsListingApprovalCmp />
            </>
          }
        />
        <Route
          path="/investors/notice-of-meeting"
          element={
            <>
              <Seo
                title="Notice of Meeting — Praxis Home Retail Limited"
                description="Prior intimation of Board and Committee Meetings under Regulation 29 of SEBI (LODR), year-wise."
              />
              <InvestorsNoticeOfMeetingCmp />
            </>
          }
        />
        <Route
          path="/investors/others"
          element={
            <>
              <Seo
                title="Others — Praxis Home Retail Limited"
                description="Board meeting outcomes, trading window intimations and other statutory disclosures."
              />
              <InvestorsOthersCmp />
            </>
          }
        />
        <Route
          path="/investors/policies"
          element={
            <>
              <Seo
                title="Policies — Praxis Home Retail Limited"
                description="Downloadable corporate, governance and compliance policies of Praxis Home Retail Limited."
              />
              <InvestorsPoliciesCmp />
            </>
          }
        />
        <Route
          path="/investors/postal-ballot"
          element={
            <>
              <Seo
                title="Postal Ballot — Praxis Home Retail Limited"
                description="Postal Ballot notices, stock exchange intimations, newspaper publications and scrutinizer reports, year-wise."
              />
              <InvestorsPostalBallotCmp />
            </>
          }
        />
        <Route
          path="/investors/regulation-30"
          element={
            <>
              <Seo
                title="Regulation 30 Disclosures — Praxis Home Retail Limited"
                description="Regulation 30 disclosures under SEBI (LODR) Regulations, 2015 — year-wise filings and Information Memorandum."
              />
              <InvestorsRegulation30Cmp />
            </>
          }
        />
        <Route
          path="/investors/regulation-46"
          element={
            <>
              <Seo
                title="Disclosure under Regulation 46 — SEBI LODR"
                description="Disclosures made under Regulation 46 of SEBI (LODR) Regulations, 2015."
              />
              <InvestorsRegulation46Cmp />
            </>
          }
        />
        <Route
          path="/investors/related-party"
          element={
            <>
              <Seo
                title="Related Party Disclosure — Praxis Home Retail Limited"
                description="Half-yearly Related Party Transaction disclosures in compliance with SEBI (LODR) Regulations."
              />
              <InvestorsRelatedPartyCmp />
            </>
          }
        />
        <Route
          path="/investors/rights-issue-2025"
          element={
            <>
              <Seo
                title="Rights Issue 2025 — Praxis Home Retail Limited"
                description="Legal disclaimer and access to the 2025 Rights Issue offer documents."
              />
              <InvestorsRightsIssue2025Cmp />
            </>
          }
        />
        <Route
          path="/investors/rights-issue"
          element={
            <>
              <Seo
                title="Rights Issue — Praxis Home Retail Limited"
                description="Legal disclaimer and access to Rights Issue offer documents."
              />
              <InvestorsRightsIssueCmp />
            </>
          }
        />
        <Route
          path="/investors/scheme-of-arrangement"
          element={
            <>
              <Seo
                title="Scheme of Arrangement — Praxis Home Retail Limited"
                description="NCLT Order, Scheme of Arrangement and related advertisements for Praxis Home Retail Limited."
              />
              <InvestorsSchemeOfArrangementCmp />
            </>
          }
        />
        <Route
          path="/investors/secretarial-compliance"
          element={
            <>
              <Seo
                title="Secretarial Compliance Report — Praxis Home Retail Limited"
                description="Annual Secretarial Compliance Reports of Praxis Home Retail Limited."
              />
              <InvestorsSecretarialComplianceCmp />
            </>
          }
        />
        <Route
          path="/investors/shareholder-contact"
          element={
            <>
              <Seo
                title="Shareholder Contact — Praxis Home Retail Limited"
                description="Investor contact details — Company Secretary & Compliance Officer, and Registrar & Transfer Agent."
              />
              <InvestorsShareholderContactCmp />
            </>
          }
        />
        <Route
          path="/investors/shareholding-pattern"
          element={
            <>
              <Seo
                title="Shareholding Pattern — Praxis Home Retail Limited"
                description="Quarterly shareholding pattern of Praxis Home Retail Limited."
              />
              <InvestorsShareholdingPatternCmp />
            </>
          }
        />
        <Route
          path="/investors/statutory-communications"
          element={
            <>
              <Seo
                title="Other Statutory Communications — Praxis Home Retail Limited"
                description="Notice of Meetings, Deviation or Variation, Corporate Governance Report and Newspaper Advertisements."
              />
              <InvestorsStatutoryCommunicationsCmp />
            </>
          }
        />
        <Route
          path="/investors/subsidiary-financials"
          element={
            <>
              <Seo
                title="Subsidiary Financials — Praxis Home Retail Limited"
                description="Financial statements of subsidiaries of Praxis Home Retail Limited."
              />
              <InvestorsSubsidiaryFinancialsCmp />
            </>
          }
        />
        <Route
          path="/investors/unclaimed-suspense"
          element={
            <>
              <Seo
                title="Unclaimed Suspense Account — Praxis Home Retail Limited"
                description="Disclosures regarding transfer of equity shares to the Unclaimed Suspense Account of Praxis Home Retail Limited."
              />
              <InvestorsUnclaimedSuspenseCmp />
            </>
          }
        />
        <Route
          path="/leadership"
          element={
            <>
              <Seo
                title="Leadership & Board of Directors — Praxis Home Retail Limited"
                description="Meet the Board of Directors of Praxis Home Retail Limited — Ravi Venkatraman, Shashwat Nigam, Anou Singhvi and Lynette Monteiro."
              />
              <LeadershipCmp />
            </>
          }
        />
        <Route
          path="/partners"
          element={
            <>
              <Seo
                title="Partners & Vendors — Praxis Home Retail Limited"
                description="Become a supplier partner of Praxis Home Retail Limited. Submit a vendor enquiry."
              />
              <PartnersCmp />
            </>
          }
        />
        <Route
          path="/stores"
          element={
            <>
              <Seo
                title="HomeTown Stores — 14 Stores across 7 States"
                description="Find a HomeTown store near you. 14 large-format stores across 7 states in India."
              />
              <StoresCmp />
            </>
          }
        />
        <Route
          path="/values"
          element={
            <>
              <Seo
                title="Praxis Values — How We Work, Engage and Decide"
                description="Three guiding pillars of Praxis Home Retail Limited: Inter-Employee, External, and Strategy."
              />
              <ValuesCmp />
            </>
          }
        />
        <Route
          path="/what-we-do"
          element={
            <>
              <Seo
                title="What We Do — Praxis Home Retail's Business"
                description="Furniture, Home Decor, Kitchen & Appliances, Home Furnishing and Interiors — complete home solutions from HomeTown."
              />
              <WhatWeDoCmp />
            </>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Toaster />
    </>
  );
}

export default App;
