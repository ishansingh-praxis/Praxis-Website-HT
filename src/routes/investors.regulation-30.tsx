import { FileText, Download, Eye } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";

type Item = { title: string; url: string };
type YearGroup = { year: string; items: Item[] };

const B =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Regulation30";

const groups: YearGroup[] = [
  {
    year: "2026-27",
    items: [
      {
        title: "Change in Management - Appointment of Chairperson - 15-04-2026",
        url: `${B}/2026-27/ChangeManagemenAppointmentChairperson.pdf`,
      },
      {
        title: "Regulation 30 General Updates - 30-04-2026",
        url: `${B}/2026-27/Regulation30GeneralUpdates-30-04-2026.pdf`,
      },
      {
        title: "Regulation 30 Loan Agreement - 22-05-2026",
        url: `${B}/2026-27/Regulation30-LoanAgreement-22-05-2026.pdf`,
      },
      {
        title: "Outcome of Board Meeting - 29-05-2026",
        url: `${B}/2026-27/OutcomeofBoardMeeting-29-05-2026.pdf`,
      },
      {
        title: "Re-appointment of Internal Auditor - 29-05-2026",
        url: `${B}/2026-27/Re-appointmentInternalAuditor-29-05-2026.pdf`,
      },
      {
        title:
          "Change in Directorate - Appointment of Additional Independent Directors - 12-06-2026",
        url: `${B}/2026-27/ChangeInDirectorateAppointmentOfAdditionalIndependentDirectors.pdf`,
      },
      {
        title: "Change in Management - 29-06-2026",
        url: `${B}/2026-27/Change_in_Management-29062026.pdf`,
      },
      {
        title: "Change in Management - 03-07-2026",
        url: `${B}/2026-27/ChangeManagement03-07-2026.pdf`,
      },
    ],
  },
  {
    year: "2025-26",
    items: [
      {
        title: "Closure of Application by Stock Exchange",
        url: `${B}/2025-26/ClosureOfApplicationByStockExchange.pdf`,
      },
      {
        title: "Allotment of Shares under ESOP - 26-04-2025",
        url: `${B}/2025-26/AllotmentofSharesUnderESOP.pdf`,
      },
      {
        title: "Corrections in Disclosure - 27-04-2025",
        url: `${B}/2025-26/CorrectionsInDisclosure.pdf`,
      },
      { title: "Resignation of CFO - 30-04-2025", url: `${B}/2025-26/ResignationofCFO.pdf` },
      {
        title: "Disclosure on Reclassification - 09-06-2025",
        url: `${B}/2025-26/DisclosureReclassification.pdf`,
      },
      { title: "Resignation of KMP - 26-06-2025", url: `${B}/2025-26/ResignationKMP.pdf` },
      {
        title: "Disclosure of Reclassification - 14-07-2025",
        url: `${B}/2025-26/DisclosureofReclassification.pdf`,
      },
      {
        title: "Appointment of CS and CFO - 14-07-2025",
        url: `${B}/2025-26/AppointmentofCSandCFO.pdf`,
      },
      {
        title: "Disclosure regarding appointment of CS and CFO - 14-07-2025",
        url: `${B}/2025-26/DisclosureRegardingAppointmentOfCSAndCFO-14-07-2025.pdf`,
      },
      {
        title: "Disclosure regarding approval of Board for reclassification - 14-07-2025",
        url: `${B}/2025-26/DisclosureRegardingApprovalOfBoardForReclassification-14-07-2025.pdf`,
      },
      {
        title:
          "Disclosure regarding confirmation received from FCRPL for reclassification - 14-07-2025",
        url: `${B}/2025-26/DisclosureRegardingConfirmationReceivedFromFCRPLForReclassification-14-07-2025.pdf`,
      },
      {
        title: "Disclosure regarding request for reclassification - 14-07-2025",
        url: `${B}/2025-26/DisclosureRegardingRequestForReclassification.pdf`,
      },
      {
        title:
          "Disclosure regarding resignation of Mr. Vimal Dhruve, Company Secretary and Compliance Officer - 25-06-2025",
        url: `${B}/2025-26/DisclosureRegardingResignation-25-06-2025.pdf`,
      },
      {
        title: "Disclosure regarding schedule of Issue for opening and closing date - 30-07-2025",
        url: `${B}/2025-26/DisclosureRegardingSchduleOfIssue-30-07-2025.pdf`,
      },
      {
        title: "Intimation for Allotment of Right Issue - 26-08-2025",
        url: `${B}/2025-26/IntimationForAllotmentRightIssue-26-08-2025.pdf`,
      },
      {
        title: "Allotment of Shares and cancellation of Share Warrants - 10-11-2025",
        url: `${B}/2025-26/AllotmentSharesCancellationShareWarrants-10-11-2025.pdf`,
      },
      {
        title: "Disclosure — Resignation of Samson Samuel - 01-10-2025",
        url: `${B}/2025-26/Disclosure_ResignationSamsonSamuel-01-10-2025.pdf`,
      },
      {
        title: "Change in Management - 29-12-2025",
        url: `${B}/2025-26/ChangeInManagement-29-12-2025.pdf`,
      },
      { title: "Resignation of SMP - 02-01-2026", url: `${B}/2025-26/ResignationOfSMP.pdf` },
      {
        title: "Closure of stores and Imposition of fine - 12-01-2026",
        url: `${B}/2025-26/Closure0fStoresAndImposition0fFine.pdf`,
      },
      { title: "Imposition of Fine - 09-01-2026", url: `${B}/2025-26/ImpositionOfFine.pdf` },
      {
        title: "Board Meeting Outcome — Financial results as on 31-12-2025",
        url: `${B}/2025-26/BoardMeetingOutcome-FinancialResultsAsOn31-12-2025.pdf`,
      },
      {
        title: "Change in Management - Appointment of CEO and Additional Director - 30-01-2026",
        url: `${B}/2025-26/ChangeInManagement-AppointmentOfCEOandAdditionalDir-30-01-2026.pdf`,
      },
      {
        title:
          "Change in Management - Appointment of Shashwat Nigam as CEO & Additional Director - 02-02-2026",
        url: `${B}/2025-26/ChangeInmanagement-AppointmentofShashwatNigamasCEOAdditionalDirector-02-02-2026.pdf`,
      },
      {
        title: "Change in Management - Resignation of Ashish Bhutda - 02-02-2026",
        url: `${B}/2025-26/ChangeInManagement-resignationOfAshishBhutda-02-02-2026.pdf`,
      },
      {
        title: "Change in Management - 09-03-2026",
        url: `${B}/2025-26/ChangeInmanagement-09-03-2026.pdf`,
      },
      {
        title: "Change in Management - Demise of Mr. Viaji - 15-03-2026",
        url: `${B}/2025-26/ChangeInManagement-DemiseOfMrViaji-15-03-2026.pdf`,
      },
      { title: "NCLT Order - 19-03-2026", url: `${B}/2025-26/NCLTorder-19-03-2026.pdf` },
      {
        title: "Change in Management - Term completion of Mr. Jacob - 25-03-2026",
        url: `${B}/2025-26/ChangeInManagement-TermCompletionOfMrJacob-25-03-2026.pdf`,
      },
    ],
  },
  {
    year: "2024-25",
    items: [
      {
        title: "CIRP updates 04-04-2024 to BSE NSE",
        url: `${B}/2024-25/20240404PraxisSEintimationIBC.pdf`,
      },
      {
        title: "CIRP updates 18-04-2024 to BSE NSE",
        url: `${B}/2024-25/SEintimationIBC18042024.pdf`,
      },
      {
        title: "CIRP updates 30-04-2024 to BSE NSE",
        url: `${B}/2024-25/SEintimationIBC30042024.pdf`,
      },
      {
        title: "CIRP updates 06-05-2024 to BSE NSE",
        url: `${B}/2024-25/SEintimationKonceptsIBC6May2024.pdf`,
      },
      {
        title:
          "Outcome of Meeting of Board of Directors for Issuance of Convertible Share Warrants on Preferential Basis",
        url: `${B}/2024-25/SEintimationoutcomeBM29032024Reg30.pdf`,
      },
      {
        title: "Updates about Interlocutory Application",
        url: `${B}/2024-25/SEIntimationReg30FLFLCIRPIA120424.pdf`,
      },
      {
        title: "Updates about Intervention Application",
        url: `${B}/2024-25/SEIntimationReg30InterventionSudhaFLFL.pdf`,
      },
      {
        title: "Intimation about filing of Intervention Application",
        url: `${B}/2024-25/SEIntimationReg30InterventionPetition.pdf`,
      },
      {
        title:
          'Intimation of Approval of New Employee Stock Option Scheme titled "Praxis Employee Stock Option Plan 2024" ("ESOP Plan 2024" / "Plan")',
        url: `${B}/2024-25/SEintimationApprovalofESOPSchemefinalupload.pdf`,
      },
      {
        title: "Outcome of the Board Meeting held on Thursday, May 23, 2024 and Results",
        url: `${B}/2024-25/SEintimationBMoutcome23052024upload.pdf`,
      },
      {
        title:
          "Outcome of the Board Meeting held on Thursday, May 23, 2024, Statement on Impact of Audit Qualifications",
        url: `${B}/2024-25/SEintimationBMOutcomewithimpactstatement.pdf`,
      },
      {
        title:
          "Newspaper Advertisement - Financial Results for the quarter and financial year ended March 31, 2024",
        url: `${B}/2024-25/SEIntimationNewspaperAdvertisement24052024upload.pdf`,
      },
      {
        title: "12 June 24 - FLFLCIRP-IA Matter",
        url: `${B}/2024-25/SEIntimationReg30FLFLCIRPIA120624.pdf`,
      },
      {
        title: "SE Intimation under Reg30 Intervention Application filed for Sudha FLFL",
        url: `${B}/2024-25/SEIntimationReg30InterventionSudhaFLFL.pdf`,
      },
      {
        title: "SE Intimation under Reg30 Intervention Petition",
        url: `${B}/2024-25/SEIntimationReg30InterventionPetition.pdf`,
      },
      {
        title: "SE Intimation under Reg30 IA Sudha FRL June 14, 2024",
        url: `${B}/2024-25/SEIntimationReg30IASudhaFRL1406.pdf`,
      },
      {
        title: "SE Intimation under Reg30 IA Sudha FRL June 18, 2024",
        url: `${B}/2024-25/SEIntimationReg30IASudhaFRL1806.pdf`,
      },
      {
        title: "SE Intimation under Reg30 IA Sudha FRL June 19, 2024",
        url: `${B}/2024-25/SEIntimationReg30IASudhaFRL1906s.pdf`,
      },
      { title: "Resignation of Director", url: `${B}/2024-25/SEintimationChangeinDirector.pdf` },
      { title: "Change in Registered Office", url: `${B}/2024-25/SEIntimationChangeinROReg30.pdf` },
      {
        title: "Reg 30 Disclosure on increase of Authorised Capital",
        url: `${B}/2024-25/DisclosureOnIncreaseOfAuthorisedCapital.pdf`,
      },
      {
        title: "Board Meeting intimation for Others - August 8, 2024",
        url: `${B}/2024-25/Board_Meeting_intimation_for_OthersAugust_8_2024.pdf`,
      },
      {
        title: "Board Meeting intimation for Results - August 8, 2024",
        url: `${B}/2024-25/Board_Meeting_intimation_forResults_August_8_2024.pdf`,
      },
      {
        title: "Resignation of Company Secretary - August 2, 2024",
        url: `${B}/2024-25/Resignation_ofCompanySecretaryAugust_2_24.pdf`,
      },
      {
        title: "Reschedule of Board Meeting - August 12, 2024",
        url: `${B}/2024-25/Reschedule_of_Board_Meeting_August_12_2024.pdf`,
      },
      {
        title: "Change in Management - 12 August 2024",
        url: "https://praxisretail.in/assets/download/websiteupdate_26_08_2024/Change_in_Management-12August2024.pdf",
      },
      { title: "Praxis Release - 26-08-2024", url: `${B}/2024-25/PraxisRelease-26-08-2024.pdf` },
      {
        title: "Disclosure of CIRP of FCRPL - 25-09-2024",
        url: `${B}/2024-25/DisclosureofCIRPofFCRPL-25-09-2024.pdf`,
      },
      {
        title: "Appointment of Directors at AGM - 28-09-2024",
        url: `${B}/2024-25/AppointmentofDirectorsAGM-28-09-2024.pdf`,
      },
      { title: "AGM Proceedings - 28-09-2024", url: `${B}/2024-25/AGMProceedings-28-09-2024.pdf` },
      {
        title: "Allotment of Equity Shares - 15-10-2024",
        url: `${B}/2024-25/AllotmentEquityShares-15-10-2024.pdf`,
      },
      { title: "Grant of ESOPs - 11-11-2024", url: `${B}/2024-25/GrantofESOPs-11-11-2024.pdf` },
      {
        title: "Appointment of CEO & Wholetime Director - 11-11-2024",
        url: `${B}/2024-25/AppointmentofCEO%26WholetimeDirector-11-11-2024.pdf`,
      },
      {
        title: "Press Release for Seasons Mall, Pune",
        url: `${B}/2024-25/PressReleaseforSeasonsMallPune.pdf`,
      },
      { title: "Change of Name of RTA", url: `${B}/2024-25/ChangeOfNameOfRTA.pdf` },
      {
        title: "Store Expansion Press Release",
        url: `${B}/2024-25/StoreExpansionPressRelease.pdf`,
      },
      {
        title: "IA filed by RP of Future Enterprises Ltd.",
        url: `${B}/2024-25/IAfiledByRPofFutureEnterprisesLtd.pdf`,
      },
      { title: "Resignation of SMP - 15-01-2025", url: `${B}/2024-25/Resignation-SMP.pdf` },
      {
        title: "Cancellation of Warrants - 3 February 2025",
        url: `${B}/2024-25/Cancellation_of_Warrants.pdf`,
      },
      {
        title: "Updates on Preferential Issue - 14 Feb 2025",
        url: `${B}/2024-25/UpdatesonPreferentialIssue-14Feb2025.pdf`,
      },
      { title: "Proceedings of EGM", url: `${B}/2024-25/ProceedingsEGM.pdf` },
      { title: "Record Date for Rights Issue", url: `${B}/2024-25/RecordDateRightsIssue.pdf` },
      {
        title: "Rights Issue Announcement - 13-03-2025",
        url: `${B}/2024-25/RightsIssueAnnouncement.pdf`,
      },
      { title: "Closure of Stores", url: `${B}/2024-25/ClosureStores.pdf` },
    ],
  },
  {
    year: "2023-24",
    items: [
      {
        title:
          "Intimation to the holders of physical securities as per SEBI circular dated March 16, 2023",
        url: "https://praxisretail.in/assets/download/BSENSEIntimationKYCComplianceFINAL.pdf",
      },
      {
        title:
          "Appointment of Ms. Lynette Robert Monteiro as an Additional Non-Executive Non-Independent Director",
        url: `${B}/2023-24/Reg_30-Appointment_of_Non-Executive_Non-Independent_Director.pdf`,
      },
      {
        title:
          "COD Outcome - Issue Price, Record Date and other terms and conditions of rights issue 24-05-2023",
        url: `${B}/2023-24/SEintimationOUTCOME24052023SIGNED.pdf`,
      },
      {
        title: "COD Outcome - Issue Schedule, LOF and other documents 26-05-2023",
        url: `${B}/2023-24/SEintimationOUTCOME26052023.pdf`,
      },
      {
        title:
          "Outcome of Meeting of Board of Directors - Audited financial results for quarter and year ended March 2023 on 27-05-2023",
        url: `${B}/2023-24/SEintimationOUTCOME27052023.pdf`,
      },
      {
        title:
          "Outcome of Meeting of Board of Directors - Unaudited standalone financial results for quarter ended September 2023 on 03-11-2023",
        url: `${B}/2023-24/SEOutcomeBoardMeeting03112023FINAL.pdf`,
      },
      {
        title:
          "Outcome of Meeting of Board of Directors - Unaudited standalone financial results for quarter ended June 2023 on 07-08-2023",
        url: `${B}/2023-24/SEIntimationFinancialResults_June2023.pdf`,
      },
      {
        title:
          "Outcome of Meeting of Board of Directors - Unaudited standalone financial results for quarter ended December 2023 on 06-02-2024",
        url: `${B}/2023-24/SEOutcomeBMApprovalofFinancialResultsforDecemberQuarter.pdf`,
      },
      {
        title: "Pre-Issue Advertisement Intimation dated 03-June-2023 to BSE-NSE",
        url: `${B}/2023-24/SEintimationOUTCOME27052023.pdf`,
      },
      {
        title: "CIRP Updates dated 12-04-2023 to BSE-NSE",
        url: `${B}/2023-24/PRAXIS_CIRP_Updates_dated_12-04-2023_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 17-04-2023 to BSE-NSE",
        url: `${B}/2023-24/CIRP_Updates_dated_17-04-2023_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP updates 01-06-2023 to BSE NSE",
        url: `${B}/2023-24/SEintimationIBC01062023Signed.pdf`,
      },
      {
        title: "CIRP updates 19-06-2023 to BSE NSE",
        url: `${B}/2023-24/SEintimationIBC19062023_signed.pdf`,
      },
      {
        title: "CIRP updates 17-07-2023 to BSE NSE",
        url: `${B}/2023-24/SEintimationIBC17072023.pdf`,
      },
      {
        title: "CIRP updates 23-10-2023 to BSE NSE",
        url: `${B}/2023-24/SEintimationIBC_23112023.pdf`,
      },
      {
        title:
          "COD Outcome - Allotment of equity share warrants on preferential basis to specified investors 03-08-2023",
        url: `${B}/2023-24/OutcomeofCODforAllotment_Signed.pdf`,
      },
      {
        title:
          "Appointment of Ashish Bhutda as Chief Operating Officer with effect from 07-08-2023",
        url: `${B}/2023-24/SEIntimationChangesinSMP_FinalSigned.pdf`,
      },
      {
        title: "Appointment of Rahul Prakash as Chief Product Officer with effect from 03-11-2023",
        url: `${B}/2023-24/SEIntimationChangesinSMP.pdf`,
      },
      {
        title: "Proceedings, Outcome, Voting Results and Scrutinizer's Report of 12th AGM",
        url: `${B}/2023-24/SEIntimation_OutcomeProceedingsResults_12thAGM_FinalSigned.pdf`,
      },
      { title: "Change in Director", url: `${B}/2023-24/SEintimation_ChangeinDirector.pdf` },
      {
        title: "Updates - Order by Securities Appellate Tribunal",
        url: `${B}/2023-24/SEintimationSAT22122023Signed.pdf`,
      },
      {
        title: "Intimation about Interlocutory Application",
        url: `${B}/2023-24/SEIntimationReg30FLFLCIRP050124.pdf`,
      },
      {
        title:
          "Intimation under Regulation 30(5) - updated list of persons authorised to determine materiality",
        url: `${B}/2023-24/SEIntimationUpdatedlistofKMPformateriality.pdf`,
      },
      {
        title:
          "Resignation of Harminder Sahni as Non-Executive Independent Director with effect from 20-03-2024",
        url: `${B}/2023-24/RevisedSEintimation_ChangeinDirector_signed.pdf`,
      },
      {
        title:
          "Clarification Letter for clerical and typographical error in Outcome of Board Meeting pursuant to Regulation 30",
        url: `${B}/2023-24/RevisedSEintimationoutcomeBM29032024Reg30.pdf`,
      },
    ],
  },
  {
    year: "2022-23",
    items: [
      {
        title: "Update Details of KMPs under Reg. 30(5) 23-03-2023 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_Update_Details_of_KMPs_under_Reg.30(5)23-03-2023_to_BSE-NSE.pdf`,
      },
      {
        title:
          "Intimation of Resignation of Non-Executive Non-Independent Director 21-03-2023 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_Intimation_of_Resignation_of_Non-Executive_Non-Independent_Director_21-03-2023_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 08-03-2023 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_CIRP_Updates_dated_08-03-2023_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 03-03-2023 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_CIRP_Updates_dated_02-03-2023_to_BSE-NSE.pdf`,
      },
      {
        title: "Intimation 28-Feb-2023 to BSE-NSE - Allotment of ESOP",
        url: `${B}/2022-23/PRAXIS_Intimation_28-Feb-2023_to_BSE-NSE_Allotment_of_ESOP.pdf`,
      },
      {
        title: "Intimation 11-Feb-2023 to BSE-NSE - Allotment of ESOP",
        url: `${B}/2022-23/PRAXIS_Intimation_11-Feb-2023_to_BSE-NSE-Allotment_of_ESOP.pdf`,
      },
      {
        title: "Intimation of Resignation of Company Secretary & Compliance Officer to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_Intimation_of_Resignation_of_Company_Secretary%26Compliance_Officer_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 20-01-2023 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_CIRP_Updates_dated_20-01-2023_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 19-01-2023 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_CIRP_Updates_dated_19-01-2023_to_BSE-NSE.pdf`,
      },
      {
        title: "Intimation on Non-Redemption to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_Intimation_on_Non-Redemption_to_BSE-NSE.pdf`,
      },
      {
        title: "Updates - Corporate Insolvency Resolution Process (CIRP) to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_Updates-Corporate_Insolvency_Resolution_Process_(CIRP)_to_BSE-NSE.pdf`,
      },
      {
        title: "Intimation of Resignation of Non-Executive Non-Independent Director to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_Intimation_of_Resignation_of_Non-Executive_Non-independent_Director_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 08-11-2022 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_CIRP_Updates_dated_08-11-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "Outcome Board Meeting 03-Nov-2022 to BSE-NSE - Grant of ESOP",
        url: `${B}/2022-23/PRAXIS_Outcome_Board_Meeting_03-Nov-2022_to_BSE-NSE-Grant_of_ESOP.pdf`,
      },
      {
        title: "CIRP Updates dated 01-11-2022 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_CIRP_Updates_dated_01-11-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 19-09-2022 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_CIRP_Updates_dated_19-09-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 13-09-2022 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_CIRP_Updates_dated_13-09-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "Proceedings & Outcome of the 11th Annual General Meeting",
        url: `${B}/2022-23/PRAXIS_Proceedings%26Outcome_of_the_11th_Annual_General_Meeting%20(1).pdf`,
      },
      {
        title: "Scrutinizer's Report of the 11th Annual General Meeting",
        url: `${B}/2022-23/PRAXIS_Proceedings%26Outcome_of_the_11th_Annual_General_Meeting.pdf`,
      },
      {
        title: "CIRP Updates dated 12-08-2022 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_CIRP_Updates_dated_12-08-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 03-08-2022 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_CIRP_Updates_dated_03-08-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "11th AGM Intimation to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_11th_AGM_Intimation_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 25-06-2022 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_CIRP_Updates_dated_25-06-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 24-06-2022 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_CIRP_Updates_dated_24-06-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "Outcome Board Meeting 14-May-2022 to BSE-NSE – Statutory Auditor",
        url: `${B}/2022-23/PRAXIS_Outcome_Board_Meeting_14-May-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 05-04-2022 to BSE-NSE",
        url: `${B}/2022-23/PRAXIS_CIRP_Updates_dated_05-04-2022_to_BSE-NSE.pdf`,
      },
    ],
  },
  {
    year: "2021-22",
    items: [
      {
        title: "CIRP Updates dated 31-03-2022 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_CIRP_Updates_dated_31-03-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 09-03-2022 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_CIRP_Updates_dated_09-03-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 02-03-2022 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_CIRP_Updates_dated_02-03-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 22-02-2022 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_CIRP_Updates_dated_22-02-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 21-02-2022 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_CIRP_Updates_dated_21-02-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 31-01-2022 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_CIRP_Updates_dated_31-01-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "Key Managerial Personnel Updates dated 27-01-2022 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_Key_Managerial_Personnel_Updates_dated_27-01-2022_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 24-12-2021 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_CIRP_Updates_dated_24-12-2021_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 23-12-2021 to BSE-NSE",
        url: `${B}/2021-22/PRAXI_CIRP_Updates_dated_23-12-2021_to_BSE-NSE.pdf`,
      },
      {
        title:
          "Intimation of filing of application before NCLT Mumbai under Section 9 of IBC, 2016 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_Intimation_of_filing_of_an_application_before_the_National_Company_Law_Tribunal-Mumbai_Branch_under_section_9_of_Insolvency_and_Bankruptcy_Code_2016_(%E2%80%9CIBC%E2%80%9D)_to_BSE-NSE.pdf`,
      },
      {
        title: "Scrutinizer's Report of the 10th Annual General Meeting",
        url: `${B}/2021-22/PRAXIS_Scrutinizer's_Report_of_the_10th_Annual_General_Meeting.pdf`,
      },
      {
        title: "Proceedings & Outcome of the 10th Annual General Meeting",
        url: `${B}/2021-22/PRAXIS_Scrutinizer's_Report_of_the_10th_Annual_General_Meeting%20(1).pdf`,
      },
      {
        title: "10th AGM Intimation to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_10th_AGM_Intimation_to_BSE-NSE.pdf`,
      },
      {
        title:
          'Appointment of Ms. Anou Singhvi as "Additional Independent Director" — Intimation to BSE-NSE',
        url: `${B}/2021-22/PRAXIS_Appointment_of_Ms.Anou_Singhvi_as_Additional_Independent_Director_Intimation_to_BSE-NSE.pdf`,
      },
      {
        title: "Resignation of Chief Executive Officer, Mr. Sandeep Sharma to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_Resignation_of_Chief_Executive_Officer%2C_Mr._Sandeep_Sharma_to_BSE-NSE.pdf`,
      },
      {
        title: "Resignation of Independent Director, Ms. Sridevi Badiga to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_Resignation_of_Independent_Director%2C_Ms._Sridevi_Badiga_to_BSE-NSE.pdf`,
      },
      {
        title:
          "Intimation of filing of application before NCLT Mumbai under Section 9 of IBC, 2016 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_Intimation_of_filing_of_an_application_before_the_National_Company_Law_Tribunal_-_Mumbai_Branch_under_section_9_of_Insolvency_and_Bankruptcy_Code.pdf`,
      },
      {
        title:
          "Clarification on Intimation dated March 1, 2021 regarding petition filed under Section 9 of IBC by M/s. Profile Interiors to NSE",
        url: `${B}/2021-22/PRAXIS_Clarification_on_Intimation_dated_March_1%2C_2021_with_regard_to_the_petition_filed_under_section_9_of_Insolvency_and_Bankruptcy_Code.pdf`,
      },
      {
        title:
          'Clarification on Appointment of Mr. Mahesh Shah as "Additional Director" designated as Managing Director to NSE',
        url: `${B}/2021-22/PRAXIS_Appointment_of_Mr._Mahesh_Shah_as_Additional_Director_and_Re-designation_of_Mr._Sandeep_Sharma_and_Mr._Jacob_Mathew_Intimation_to_BSE-NSE.pdf`,
      },
      {
        title:
          "Appointment of Mr. Mahesh Shah as Additional Director and Re-designation of Mr. Sandeep Sharma and Mr. Jacob Mathew — Intimation to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_Appointment_of_Mr._Mahesh_Shah_as_Additional_Director_and_Re-designation_of_Mr._Sandeep_Sharma_and_Mr._Jacob_Mathew_Intimation_to_BSE-NSE.pdf`,
      },
      {
        title: "Key Managerial Personnel Updates dated 23-06-2021 to BSE-NSE",
        url: `${B}/2021-22/PRAXIS_Key_Managerial_Personnel_Updates_dated_23-06-2021_to_BSE-NSE.pdf`,
      },
    ],
  },
  {
    year: "2020-21",
    items: [
      {
        title:
          "Appointment of Mr. Mahesh Shah as Additional Director and Re-designation of Mr. Sandeep Sharma and Mr. Jacob Mathew — Intimation to BSE-NSE",
        url: `${B}/2020-21/PRAXIS_Appointment_of_Mr._Mahesh_Shah_as_Additional_Director_and_Re-designation_of_Mr._Sandeep_Sharma_and_Mr._Jacob_Mathew_Intimation_to_BSE-NSE.pdf`,
      },
      {
        title: "Appointment of Additional Director(s) — Intimation to BSE-NSE",
        url: `${B}/2020-21/PRAXIS_Appointment_of_Additional_Director(s)_Intimation_to_BSE-NSE.pdf`,
      },
      {
        title: "Updates on Resignation of Chairman, Mr. Viraj Didwania to BSE-NSE",
        url: `${B}/2020-21/PRAXIS_Updates_on_Resignation_of_Chairman%2C_Mr._Viraj_Didwania_to_BSE-NSE.pdf`,
      },
      {
        title: "Updates on Resignation Letters of the Independent Directors to BSE-NSE",
        url: `${B}/2020-21/PRAXIS_Updates_on_Resignation_Letters_of_the_Independent_Directors_to_BSE-NSE.pdf`,
      },
      {
        title: "Resignation of Chairman and Managing Director, Mr. Viraj Didwania to BSE-NSE",
        url: `${B}/2020-21/PRAXIS_Resignation_of_Chairman_and_Managing_Director%2C_Mr._Viraj_Didwania_to_BSE-NSE.pdf`,
      },
      {
        title: "Resignation of Independent Director, Mr. Shantanu Shah to BSE-NSE",
        url: `${B}/2020-21/PRAXIS_Resignation_of_Independent_Director%2C_Mr._Shantanu_Shah_to_BSE-NSE.pdf`,
      },
      {
        title: "Resignation of Independent Director, Mr. Pankaj Bhargava to BSE-NSE",
        url: `${B}/2020-21/PRAXIS_Resignation_of_Independent_Director%2C_Mr._Pankaj_Bhargava_to_BSE-NSE.pdf`,
      },
      {
        title: "Resignation of Independent Director, Mr. S. Subramanian to BSE-NSE",
        url: `${B}/2020-21/PRAXIS_Resignation_of_Independent_Director%2C_Mr._S._Subramanian_to_BSE-NSE.pdf`,
      },
      {
        title: "Key Managerial Personnel Updates dated 15-03-2021 to BSE-NSE",
        url: `${B}/2020-21/PRAXIS_Key_Managerial_Personnel_Updates_dated_15-03-2021_to_BSE-NSE.pdf`,
      },
      {
        title: "CIRP Updates dated 01-03-2021 to BSE-NSE",
        url: `${B}/2020-21/PRAXIS-CIRP-Updates-dated-01-03-2021-to-BSE-NSE.pdf`,
      },
      {
        title: "Scrutinizer's Report of the 9th Annual General Meeting",
        url: `${B}/2020-21/PRAXIS-Scrutinizer-Report-of-the-9th-Annual-General-Meeting.pdf`,
      },
      {
        title: "Proceedings & Outcome of the 9th Annual General Meeting",
        url: `${B}/2020-21/PRAXIS-Proceedings-%26-Outcome-of-the-9th-Annual-General-Meeting.pdf`,
      },
      {
        title: "9th AGM Intimation to BSE-NSE",
        url: `${B}/2020-21/PRAIXS-9th-AGM-Intimation-to-BSE-NSE.pdf`,
      },
    ],
  },
  {
    year: "2019-20",
    items: [
      {
        title: "Outcome Board Meeting 29-Jun-2020 & Material Impact of COVID-19",
        url: `${B}/2019-20/PRAXIS_Outcome_Board_Meeting_29-Jun-2020_%26_Material_Impact_of_COVID-19.pdf`,
      },
      {
        title: "Intimation dated 25-03-2020 to BSE-NSE regarding disruption in business activities",
        url: `${B}/2019-20/Praxis-Intimation-dated-25-03-2020-to-BSE-NSE-regarding-disruption-in-business-activities.pdf`,
      },
      {
        title: "COD Outcome dated 11-02-2020 to BSE-NSE",
        url: `${B}/2019-20/PRAXIS_COD_Outcome_dated_11-02-2020_to_BSE-NSE.pdf`,
      },
      {
        title: "COD Outcome dated 12-12-2019 to BSE-NSE",
        url: `${B}/2019-20/PRAXIS_COD_Outcome_dated_12-12-2019_to_BSE-NSE.pdf`,
      },
      {
        title: "EGM dated 30-10-2019 Proceedings & Outcome to BSE-NSE",
        url: `${B}/2019-20/PRAXIS_EGM-dated-30-Oct-2019-Proceedings-%26-Outcome-to-BSE-NSE.pdf`,
      },
      {
        title: "Intimation dated 18-10-2019 to BSE-NSE",
        url: `${B}/2019-20/PRAXIS-Intimation-dated-18-10-2019-to-BSE-NSE.pdf`,
      },
      {
        title: "Proceedings & Outcome of the 8th Annual General Meeting",
        url: `${B}/2019-20/Praxis-Proceedings-%26-Outcome-of-the-8th-Annual-General-Meeting.pdf`,
      },
      {
        title: "Scrutinizer's Report of the 8th Annual General Meeting",
        url: `${B}/2019-20/Praxis-Scrutinizer%E2%80%99s-Report-of-the-8th-Annual-General-Meeting.pdf`,
      },
      {
        title: "8th AGM Intimation to BSE-NSE",
        url: `${B}/2019-20/PRAIXS_8th_AGM_Intimation_to_BSE_NSE.pdf`,
      },
      { title: "EGM Proxy Form", url: `${B}/2019-20/PRAXIS_EGM_ProxyForm.pdf` },
      { title: "EGM Attendance Slip", url: `${B}/2019-20/PRAXIS_EGM_Attendance_Slip.pdf` },
      { title: "EGM Notice", url: `${B}/2019-20/PRAXIS_EGM_Notice_2019-20.pdf` },
      {
        title: "EGM Intimation to BSE-NSE",
        url: `${B}/2019-20/PRAIXS_EGM_Intimation_to_BSE-NSE.pdf`,
      },
    ],
  },
];

const infoMemo =
  "https://pub-eb7747fe84894385b91c9ab17f8776d8.r2.dev/praxis%20website%20files/Information-Memorandum/Information_Memorandum.pdf";

export function Page() {
  return (
    <PageShell
      eyebrow="Governance"
      title="Regulation 30 Disclosures"
      intro={
        <p>
          Disclosures pursuant to Regulation 30 of the SEBI (LODR) Regulations, 2015 — organised by
          financial year.
        </p>
      }
    >
      <div className="space-y-10">
        {groups.map((g) => (
          <section key={g.year}>
            <h2 className="font-display text-2xl font-semibold text-brown-deep">FY {g.year}</h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-cream-deep bg-card shadow-soft">
              <ul className="divide-y divide-cream-deep">
                {g.items.map((it) => (
                  <li
                    key={it.title + it.url}
                    className="flex flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-accent text-primary">
                        <FileText className="h-4 w-4" />
                      </span>
                      <p className="text-sm text-foreground/85 md:text-base">{it.title}</p>
                    </div>
                    <div className="flex flex-none items-center gap-2 md:pl-4">
                      <a
                        href={it.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-cream-deep px-3 py-1.5 text-xs font-medium text-brown-deep transition hover:border-primary/40 hover:text-primary"
                      >
                        <Eye className="h-3.5 w-3.5" /> Preview
                      </a>
                      <a
                        href={it.url}
                        download
                        className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition hover:bg-primary/90"
                      >
                        <Download className="h-3.5 w-3.5" /> Download
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <section>
          <h2 className="font-display text-2xl font-semibold text-brown-deep">
            Information Memorandum
          </h2>
          <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-cream-deep bg-card p-5 shadow-soft md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-accent text-primary">
                <FileText className="h-5 w-5" />
              </span>
              <p className="font-display text-lg font-semibold text-brown-deep">
                Information Memorandum
              </p>
            </div>
            <div className="flex flex-none items-center gap-2">
              <a
                href={infoMemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-cream-deep px-3 py-1.5 text-xs font-medium text-brown-deep transition hover:border-primary/40 hover:text-primary"
              >
                <Eye className="h-3.5 w-3.5" /> Preview
              </a>
              <a
                href={infoMemo}
                download
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition hover:bg-primary/90"
              >
                <Download className="h-3.5 w-3.5" /> Download
              </a>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
