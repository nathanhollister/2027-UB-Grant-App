'use strict';
const sourceTitles = {
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2023&District%20Name=Wyoming": "WVHEPC · Wyoming County schools, 2023 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2024&District%20Name=Wyoming": "WVHEPC · Wyoming County schools, 2024 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2025&District%20Name=Wyoming": "WVHEPC · Wyoming County schools, 2025 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2024&District%20Name=Fayette,Nicholas,Raleigh,Wyoming": "WVHEPC · Four counties, 2024 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2025&District%20Name=Fayette,Nicholas,Raleigh,Wyoming": "WVHEPC · Four counties, 2025 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2024": "WVHEPC · Statewide, 2024 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2025": "WVHEPC · Statewide, 2025 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Methodology.pdf?:showVizHome=no": "WVHEPC · College-going methodology (PDF)",
  "https://apps.sos.wv.gov/adlaw/csr/readfile.aspx?DocId=57460&Format=PDF#page=4": "WVBE · Policy 4110, §3.5 (PDF)",
  "https://nathanhollister.github.io/2027-UB-Grant-App/data/2027-01-01_Fayette_Wyoming_Verification.pdf": "WVU Tech · Fayette and Wyoming verification (PDF)",

  "https://wveis.k12.wv.us/essa/data/2026/essa_data_a.csv": "WVDE · 2025–26 attendance (CSV)",
  "https://wveis.k12.wv.us/essa/data/2025/essa_data_a.csv": "WVDE · 2024–25 attendance (CSV)",
  "https://wveis.k12.wv.us/essa/dashboard.html": "WVDE · Balanced Scorecard",
  "https://wvde.us/media/9181/fte-counselors-26accxlsx": "WVDE · 2025–26 counselors and ratios (XLSX)",
  "https://wvde.us/about-us/finance/school-finance/school-finance-data/2025-2026": "WVDE · 2025–26 school finance tables",
  "https://eddataexpress.ed.gov/sites/default/files/2024-11/SY2223%20Chronic%20Absenteeism%20EDE%20110724.zip": "ED Data Express · 2022–23 chronic absence (ZIP)",
  "https://eddataexpress.ed.gov/resources/reports-and-files/chronic-absenteeism-data": "ED Data Express · chronic absence files",
  "https://www.usaspending.gov/award/ASST_NON_P047A221122_091/": "USAspending · P047A221122",
  "https://civilrightsdata.ed.gov/assets/ocr/docs/2023-24-crdc-data.zip": "Federal CRDC · 2023–24 public data (ZIP)",
  "https://static.k12.wv.us/zoomwv/data/SY25_GraduationRates_Final.xlsx": "WVDE · 2025 graduation (XLSX)",
  "https://static.k12.wv.us/zoomwv/data/SY26_Enrollment-and-SchoolComposition_Final.xlsx": "WVDE · 2025–26 enrollment (XLSX)",
  "https://www.census.gov/quickfacts/fact/table/fayettecountywestvirginia/LFE046224": "Census QuickFacts · local demographics",
  "https://www.census.gov/quickfacts/fact/table/raleighcountywestvirginia/COM100224": "Census QuickFacts · local demographics",
  "https://www.census.gov/quickfacts/fact/table/nicholascountywestvirginia/VET605224": "Census QuickFacts · local demographics",
  "https://www.census.gov/quickfacts/fact/table/wyomingcountywestvirginia/EDU685224": "Census QuickFacts · local demographics",
  "https://www.census.gov/quickfacts/fact/table/WV/NES010224": "Census QuickFacts · local demographics",
  "https://www.census.gov/quickfacts/fact/table/US/SBO020222": "Census QuickFacts · local demographics",
  "https://zoomwv.k12.wv.us/Dashboard/dashboard/2174": "WVDE ZoomWV · attendance",
  "https://www.wvhepc.edu/wp-content/uploads/2024/09/College_Going_Rate_Booklet_2024.pdf": "WVHEPC · 2019–23 college-going booklet (PDF)",
  "https://www.wvhepc.edu/resources/data-and-publication-center/cgr/": "WVHEPC · College-Going Rate Explorer",
  "https://www.wvhepc.edu/resources/data-and-publication-center/data-requests/": "WVHEPC · request data",
  "https://boe.faye.k12.wv.us/staff/": "Fayette County Schools · district staff",
  "https://wvde.us/data-school-improvement/wv-education-information-system-wveis": "WVDE · WVEIS reporting system",
  "https://zoomwv.k12.wv.us/Dashboard/dashboard/2056": "WVDE ZoomWV · headcount enrollment",
  "https://www.boe.rale.k12.wv.us/page/secondary-ed/": "Raleigh County Schools · secondary education",
  "https://ocrdata.ed.gov/data": "Federal CRDC · public data downloads",
  "https://boe.nich.k12.wv.us/o/ncs/page/departments": "Nicholas County Schools · district departments",
  "https://wvde.us/data-school-improvement/education-data/how-make-zoomwv-data-requests": "WVDE · request ZoomWV data",
  "https://boe.wyom.k12.wv.us/staff?page_no=2": "Wyoming County Schools · district staff",
  "https://zoomwv.k12.wv.us/Dashboard/dashboard/2145": "WVDE ZoomWV · annual dropout summary",
  "https://www.wvact.net/about": "Academy of Careers and Technology · school profile",
  "https://www.boe.faye.k12.wv.us/o/fit": "Fayette Institute of Technology · school office",
  "https://www.boe.rale.k12.wv.us/": "Raleigh County Schools · district office",
  "https://wvde.us/educator-staff-development/artificial-intelligence": "WVDE · AI guidance for educators",
  "https://zoomwv.k12.wv.us/Dashboard/dashboard/7123": "WVDE ZoomWV · retention and graduation",
  "https://allk12.com/schools/west-virginia/meadow-bridge-regional-school-meadow-bridge": "AllK12 · Meadow Bridge grade counts",
  "https://boe.faye.k12.wv.us/o/mbhs/staff?page_no=2": "Meadow Bridge · staff directory, p. 2",
  "https://www.boe.faye.k12.wv.us/live-feed?page_no=23": "Fayette County Schools · district news, p. 23",
  "https://schoolsinspect.com/school/midland-trail-high-hico-wv/": "SchoolsInspect · Midland Trail grade counts",
  "https://www.boe.faye.k12.wv.us/o/mths/staff": "Midland Trail · staff directory",
  "https://www.boe.faye.k12.wv.us/o/ohhs/live-feed?page_no=16": "Oak Hill · rolling news feed, p. 16",
  "https://www.boe.faye.k12.wv.us/o/ohhs/staff?page_no=1": "Oak Hill · staff directory, p. 1",
  "https://www.boe.faye.k12.wv.us/o/ohhs/staff?page_no=3": "Oak Hill · staff directory, p. 3",
  "https://boe.nich.k12.wv.us/o/nchs/staff?page_no=2": "Nicholas County High · staff directory, p. 2",
  "https://rhs.nich.k12.wv.us/o/rhs/staff": "Richwood High · staff directory",
  "https://ihs.rale.k12.wv.us/o/inh/staff": "Independence High · staff directory",
  "https://ihs.rale.k12.wv.us/staff/?page_no=3": "Independence High · staff directory, p. 3",
  "https://lhs.rale.k12.wv.us/o/libh/staff": "Liberty High · staff directory",
  "https://lhs.rale.k12.wv.us/o/libh/staff?page_no=3": "Liberty High · staff directory, p. 3",
  "https://sshs.rale.k12.wv.us/staff/?page_no=1": "Shady Spring · staff directory, p. 1",
  "https://sshs.rale.k12.wv.us/o/shsph/staff?page_no=2": "Shady Spring · staff directory, p. 2",
  "https://wwhs.rale.k12.wv.us/o/wwh/staff": "Woodrow Wilson · staff directory, p. 1",
  "https://wwhs.rale.k12.wv.us/o/wwh/staff/?page_no=2": "Woodrow Wilson · staff directory, p. 2",
  "https://wwhs.rale.k12.wv.us/o/wwh/staff?page_no=3": "Woodrow Wilson · staff directory, p. 3",
  "https://wwhs.rale.k12.wv.us/o/wwh/staff?page_no=5": "Woodrow Wilson · staff directory, p. 5",
  "https://wehs.wyom.k12.wv.us/staff/": "Wyoming East · staff directory",
  "https://wehs.wyom.k12.wv.us/live-feed?page_no=27": "Wyoming East · school news, p. 27",
  "https://boe.wyom.k12.wv.us/o/whs/staff?page_no=2": "Westside High · staff directory, p. 2",
  "https://hdpulse.nimhd.nih.gov/data-portal/_social/poverty/table?demo=00007&statefips=54": "NIH HDPulse · family poverty",
  "https://data.census.gov/table/ACSST5Y2024.S1501?g=010XX00US_040XX00US54_050XX00US54019,54067,54081,54109": "Census ACS S1501 · adult attainment",
  "https://hdpulse.nimhd.nih.gov/data-portal/social/table?demo=00010&demo_options=income_3&function=getTable&path=social&race=00&race_options=race_9_old_DNA_APM&sex=0&sex_options=sexboth_1&socialtopic=030&socialtopic_options=social_6&statefips=54&statefips_options=area_states": "NIH HDPulse · median family income",
  "https://data.census.gov/table/ACSDT5Y2024.B19113?g=010XX00US_040XX00US54_050XX00US54019,54081&tp=true": "Census ACS B19113 · median family income",
  "https://data.census.gov/table/ACSST5Y2024.S1702?g=010XX00US_040XX00US54_050XX00US54019,54081&tp=true": "Census ACS S1702 · family poverty",
  "https://hazardnow.com/compare-counties/west-virginia/fayette": "HazardNow · Fayette County geography",
  "https://data.census.gov/table/ACSDT5Y2024.B17001?g=010XX00US_040XX00US54_050XX00US54019,54067,54081,54109": "Census Bureau · population and geography",
  "https://www2.census.gov/programs-surveys/saipe/datasets/2025/2025-school-districts/sd25-wv.txt": "Census SAIPE · 2025 WV district poverty (TXT)",
  "https://wvde.us/sites/default/files/2025-08/24-25%20State%20Data.pdf#page=1": "WVDE · 2024–25 McKinney-Vento data (PDF), p. 1",
  "https://hazardnow.com/compare-counties/west-virginia/raleigh": "HazardNow · Raleigh County geography",
  "https://hazardnow.com/compare-counties/west-virginia/nicholas": "HazardNow · Nicholas County geography",
  "https://hazardnow.com/compare-counties/west-virginia/wyoming": "HazardNow · Wyoming County geography",
  "https://zoomwv.k12.wv.us/Dashboard/dashboard/2111": "WVDE ZoomWV · graduation summary",
  "https://www.census.gov/programs-surveys/geography/guidance/geo-areas/urban-rural.html": "Census Bureau · population and geography",
  "https://data.census.gov/table/ACSST5Y2024.S1702?g=010XX00US_040XX00US54_050XX00US54019,54067,54081,54109": "Census ACS S1702 · family poverty",
  "https://wvde.us/student-support-wellness/child-nutrition/eligibility-free-reduced-price-meals": "WVDE · school meal eligibility",
  "https://nathanhollister.github.io/2027-UB-Grant-App/sources.html#a-v": "WVU Tech · source catalog",
  "https://files.simpler.grants.gov/opportunities/a435c009-780a-4097-b2f3-e46127926b5a/attachments/28c96b6c-d59f-405e-b65b-6ba993a7601d/2027_Upward_Bound_Program_Profile_Form.pdf#page=2": "U.S. Education Department · 2027 UB program profile (PDF), p. 2",
  "https://apcentral.collegeboard.org/media/pdf/school-report-of-ap-exams-grades-11-and-12-2026.pdf": "College Board · 2026 AP school report (PDF)",
  "https://schoolthatfitsme.com/schools/wv/hico/midland-trail-high": "SchoolThatFitsMe · Midland Trail CRDC data",
  "https://nces.ed.gov/ccd/schoolsearch/school_detail.asp?County=Fayette%2FCounty&ID=540030000200&Search=1&State=54": "NCES · Oak Hill High School · 540030000200",
  "https://schoolthatfitsme.com/schools/wv/oak-hill/oak-hill-high": "SchoolThatFitsMe · Oak Hill CRDC data",
  "https://schoolsinspect.com/school/independence-high-school-sophia-wv/": "SchoolsInspect · Independence grade counts",
  "https://schoolthatfitsme.com/schools/wv/sophia/independence-high-school": "SchoolThatFitsMe · Independence CRDC data",
  "https://schoolsinspect.com/school/liberty-high-school-glen-daniel-wv/": "SchoolsInspect · Liberty grade counts",
  "https://schoolthatfitsme.com/schools/wv/glen-daniel/liberty-high-school": "SchoolThatFitsMe · Liberty CRDC data",
  "https://schoolsinspect.com/school/shady-spring-high-shady-spring-wv/": "SchoolsInspect · Shady Spring grade counts",
  "https://schoolthatfitsme.com/schools/wv/shady-spring/shady-spring-high": "SchoolThatFitsMe · Shady Spring CRDC data",
  "https://nces.ed.gov/ccd/schoolsearch/school_detail.asp?ID=540123000991&Miles=20&Search=1&Zip=25801": "NCES · Woodrow Wilson High School · 540123000991",
  "https://schoolthatfitsme.com/schools/wv/beckley/woodrow-wilson-high-school": "SchoolThatFitsMe · Woodrow Wilson CRDC data",
  "https://nces.ed.gov/ccd/schoolsearch/school_detail.asp?DistrictType=1&DistrictType=2&DistrictType=3&DistrictType=4&DistrictType=5&DistrictType=6&DistrictType=7&ID=540102000843&Miles=20&NumOfSchoolsRange=more&NumOfStudentsRange=more&Search=1&Zip=26680": "NCES · Nicholas County High · 540102000843",
  "https://schoolthatfitsme.com/schools/wv/summersville/nicholas-county-high-school": "SchoolThatFitsMe · Nicholas County CRDC data",
  "https://schoolsinspect.com/school/richwood-high-school-craigsville-wv/": "SchoolsInspect · Richwood grade counts",
  "https://schoolthatfitsme.com/schools/wv/craigsville/richwood-high-school": "SchoolThatFitsMe · Richwood CRDC data",
  "https://nces.ed.gov/ccd/schoolsearch/school_detail.asp?DistrictType=1&DistrictType=2&DistrictType=3&DistrictType=4&DistrictType=5&DistrictType=6&DistrictType=7&ID=540165001028&Miles=20&NumOfSchoolsRange=more&NumOfStudentsRange=more&Search=1&Zip=24871": "NCES · Wyoming County East High · 540165001028",
  "https://schoolthatfitsme.com/schools/wv/new-richmond/wyoming-county-east-high-school": "SchoolThatFitsMe · Wyoming East CRDC data",
  "https://schoolsinspect.com/school/westside-high-school-clear-fork-wv/": "SchoolsInspect · Westside grade counts",
  "https://schoolthatfitsme.com/schools/wv/clear-fork/westside-high-school": "SchoolThatFitsMe · Westside CRDC data",
  "https://wvde.us/media/2418/updated-pep-requirements-10523#page=1": "WVDE · personalized education plan requirements (PDF), p. 1",
  "https://wvde.us/media/2418/updated-pep-requirements-10523#page=2": "WVDE · personalized education plan requirements (PDF), p. 2",
  "https://www.boe.faye.k12.wv.us/o/ohhs/live-feed?page_no=27": "Oak Hill · school news, p. 27",
  "https://boe.faye.k12.wv.us/o/fit/staff": "Fayette Institute of Technology · staff directory",
  "https://www.wvact.net/high-school-programs": "Academy of Careers and Technology · high school programs",
  "https://www.wvact.net/coding-app-and-game-design": "Academy of Careers and Technology · coding, apps and games",
  "https://sites.google.com/raleighcountyschools.org/rcstd/students-and-families/secondary-devices-chromebooks": "Raleigh County Schools · Chromebook guidance",
  "https://www.wvutech.edu/news/2025/10/29/wvu-tech-to-host-governor-s-computer-science-institute-for-next-three-years": "WVU Tech · Governor’s Computer Science Institute",
  "https://www.wvutech.edu/directory/engineering/compsci": "WVU Tech · computer science directory",
  "https://admissions.wvutech.edu/apply/type/early": "WVU Tech · early enrollment",
  "https://www.wvutech.edu/": "WVU Tech · university website",
  "https://careerservices.wvutech.edu/about-us": "WVU Tech · career development services",
  "https://careerservices.wvutech.edu/": "WVU Tech · Career Services",
  "https://www.wvutech.edu/camps": "WVU Tech · summer camps",
  "https://techupwardbound.wvutech.edu/summer-program": "WVU Tech Upward Bound · summer program",
  "https://www2.census.gov/programs-surveys/saipe/datasets/2024/2024-school-districts/sd24-wv.txt": "Census SAIPE · 2024 WV district poverty (TXT)",
  "https://wvde.us/articles/west-virginia-graduation-rate-rises-early-learner-interventions-decrease": "WVDE · 2025 statewide graduation announcement",
  "https://www2.census.gov/programs-surveys/saipe/technical-documentation/file-layouts/school-district/2024-district-layout.txt": "Census SAIPE · district estimates and methodology",
  "https://data.census.gov/table/ACSST5Y2024.S1501": "Census ACS S1501 · adult attainment",
  "https://wvde.us/data-school-improvement/education-data": "WVDE · statewide education data portal",
  "https://www.wvhepc.edu/wp-content/uploads/2025/12/HEPC_EnrollmentReport_2025.pdf#page=5": "WVHEPC · fall 2025 enrollment report (PDF), p. 5",
  "https://www.wvhepc.edu/resources/data-and-publication-center/": "WVHEPC · Data and Publication Center",
  "https://www.ed.gov/laws-and-policy/civil-rights-laws/civil-rights-data-collection-crdc/civil-rights-data/civil-rights-data-collection-crdc-2023-24-school-year": "U.S. Education Department · CRDC documentation",
  "https://wvde.us/data-school-improvement/accountability/west-virginia-accountability-system": "WVDE · accountability and Balanced Scorecard",
  "https://wvpolicy.org/wp-content/uploads/2026/11/2026-WV-KC-Data-Book-Final.pdf#page=22": "WV KIDS COUNT · 2026 data book (PDF), p. 22",
  "https://nces.ed.gov/programs/coe/indicator/coi/high-school-graduates": "NCES · adjusted cohort graduation definition",
  "https://www.schoolcounselor.org/getmedia/efe644ea-e26c-4531-82e9-ddbab422227a/24-25-Ratios.pdf": "ASCA · 2024–25 student-to-counselor ratios",
  "https://code.wvlegislature.gov/18-5-18B/": "WV Legislature · school counselors, §18-5-18b",
  "https://www.census.gov/data/datasets/2025/demo/saipe/2025-school-districts.html": "Census SAIPE · district estimates and methodology",
  "https://files.simpler.grants.gov/opportunities/a435c009-780a-4097-b2f3-e46127926b5a/attachments/28c96b6c-d59f-405e-b65b-6ba993a7601d/2027_Upward_Bound_Program_Profile_Form.pdf": "U.S. Education Department · 2027 UB program profile (PDF)",
  "https://files.simpler.grants.gov/opportunities/a435c009-780a-4097-b2f3-e46127926b5a/attachments/97367583-f250-428d-973c-96e981253b85/2027_Upward_Bound_Application_Program_Assurances.pdf": "U.S. Education Department · 2027 UB assurances (PDF)",
  "https://files.simpler.grants.gov/opportunities/a435c009-780a-4097-b2f3-e46127926b5a/attachments/a4944717-a5ee-4995-b90a-9ba58f7e2164/For_Publication_-_FY_2027_Upward_Bound_Application_Notice_and_Instructions.pdf": "U.S. Education Department · FY 2027 Upward Bound notice (PDF)",
  "https://osp.research.wvu.edu/pre-award/proposal-preparation": "WVU · Office of Sponsored Programs",
  "https://www2.census.gov/geo/docs/reference/ua/2020_UA_COUNTY.xlsx": "Census Bureau · 2020 county rural land (Excel)"
};
// Keep each local fallback and its original provider identifiable in the CSV preview.
function describeSource(anchor, raw, heading, subject) {
  const url = new URL(raw);
  const address = raw.split('#')[0];
  const label = sourceTitles[raw] || sourceTitles[address] || url.hostname.replace(/^www\./, '') + ' · ' + heading;
  const place = anchor.getAttribute('href') || '';
  const local = place.startsWith('source-access.html') || place.startsWith('census.html') || url.pathname.endsWith('source-access.html');
  const text = label + (local ? ' (local)' : '');
  anchor.textContent = text + (anchor.target === '_blank' ? ' ↗' : '');
  anchor.title = (local ? 'Local record with original citation · ' : '') + label;
  const context = [text, heading, subject].filter(t => t && !/^https?:/.test(t));
  anchor.setAttribute('aria-label', Array.from(new Set(context)).join(' · '));
}


// Keep the original citation in each download and offer the local record in the preview.
const accessLinks = {
  "admissions.wvutech.edu/apply/type/early": "source-access.html#ref-1",
  "allk12.com/schools/west-virginia/meadow-bridge-regional-school-meadow-bridge": "source-access.html#school-540030001614",
  "apcentral.collegeboard.org/media/pdf/school-report-of-ap-exams-grades-11-and-12-2026.pdf": "source-access.html#ref-3",
  "boe.faye.k12.wv.us/o/fit/staff": "source-access.html#ref-4",
  "boe.faye.k12.wv.us/o/mbhs/staff?page_no=2": "source-access.html#staff-540030001614",
  "boe.faye.k12.wv.us/staff/": "source-access.html#ref-6",
  "boe.nich.k12.wv.us/o/nchs/staff?page_no=2": "source-access.html#staff-540102000843",
  "boe.wyom.k12.wv.us/o/whs/staff?page_no=2": "source-access.html#staff-540165001085",
  "boe.wyom.k12.wv.us/staff?page_no=2": "source-access.html#ref-11",
  "careerservices.wvutech.edu/": "source-access.html#ref-12",
  "careerservices.wvutech.edu/about-us": "source-access.html#ref-13",
  "ihs.rale.k12.wv.us/o/inh/staff": "source-access.html#staff-540123000958",
  "ihs.rale.k12.wv.us/staff/?page_no=3": "source-access.html#staff-540123000958",
  "lhs.rale.k12.wv.us/o/libh/staff": "source-access.html#staff-540123000961",
  "lhs.rale.k12.wv.us/o/libh/staff?page_no=3": "source-access.html#staff-540123000961",
  "osp.research.wvu.edu/pre-award/proposal-preparation": "source-access.html#ref-73",
  "rhs.nich.k12.wv.us/o/rhs/staff": "source-access.html#staff-540102000847",
  "schoolthatfitsme.com/schools/wv/beckley/woodrow-wilson-high-school": "source-access.html#crdc-540123000991",
  "schoolthatfitsme.com/schools/wv/clear-fork/westside-high-school": "source-access.html#crdc-540165001085",
  "schoolthatfitsme.com/schools/wv/craigsville/richwood-high-school": "source-access.html#crdc-540102000847",
  "schoolthatfitsme.com/schools/wv/glen-daniel/liberty-high-school": "source-access.html#crdc-540123000961",
  "schoolthatfitsme.com/schools/wv/hico/midland-trail-high": "source-access.html#crdc-540030000191",
  "schoolthatfitsme.com/schools/wv/new-richmond/wyoming-county-east-high-school": "source-access.html#crdc-540165001028",
  "schoolthatfitsme.com/schools/wv/oak-hill/oak-hill-high": "source-access.html#crdc-540030000200",
  "schoolthatfitsme.com/schools/wv/shady-spring/shady-spring-high": "source-access.html#crdc-540123000980",
  "schoolthatfitsme.com/schools/wv/sophia/independence-high-school": "source-access.html#crdc-540123000958",
  "schoolthatfitsme.com/schools/wv/summersville/nicholas-county-high-school": "source-access.html#crdc-540102000843",
  "sshs.rale.k12.wv.us/o/shsph/staff?page_no=2": "source-access.html#staff-540123000980",
  "sshs.rale.k12.wv.us/staff/?page_no=1": "source-access.html#staff-540123000980",
  "techupwardbound.wvutech.edu/summer-program": "source-access.html#ref-103",
  "wehs.wyom.k12.wv.us/staff/": "source-access.html#staff-540165001028",
  "wvpolicy.org/wp-content/uploads/2026/11/2026-WV-KC-Data-Book-Final.pdf": "source-access.html#ref-127",
  "wwhs.rale.k12.wv.us/o/wwh/staff": "source-access.html#staff-540123000991",
  "wwhs.rale.k12.wv.us/o/wwh/staff/?page_no=2": "source-access.html#staff-540123000991",
  "wwhs.rale.k12.wv.us/o/wwh/staff?page_no=3": "source-access.html#staff-540123000991",
  "wwhs.rale.k12.wv.us/o/wwh/staff?page_no=5": "source-access.html#staff-540123000991",
  "www.boe.faye.k12.wv.us/o/mths/staff": "source-access.html#staff-540030000191",
  "www.boe.faye.k12.wv.us/o/ohhs/staff?page_no=1": "source-access.html#staff-540030000200",
  "www.boe.faye.k12.wv.us/o/ohhs/staff?page_no=3": "source-access.html#staff-540030000200",
  "www.ed.gov/laws-and-policy/civil-rights-laws/civil-rights-data-collection-crdc/civil-rights-data/civil-rights-data-collection-crdc-2023-24-school-year": "source-access.html#crdc",
  "www.wvutech.edu/": "source-access.html#ref-195",
  "www.wvutech.edu/camps": "source-access.html#ref-196",
  "www.wvutech.edu/directory/engineering/compsci": "source-access.html#ref-197",
  "www.wvutech.edu/news/2025/10/29/wvu-tech-to-host-governor-s-computer-science-institute-for-next-three-years": "source-access.html#ref-198"
};
function sourceAccess(url) {
  const key = url.host + url.pathname + url.search;
  return accessLinks[key + url.hash] || accessLinks[key] || '';
}


// Preserve commas, doubled quotes, line breaks and empty cells, including trailing ones.
function parseCSV(text) {
  const rows = [];
  let current = [], value = '', quoted = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (quoted && text[i + 1] === '"') {
        value += '"';
        i++;
      } else quoted = !quoted;
    } else if (!quoted && c === ',') {
      current.push(value);
      value = '';
    } else if (!quoted && (c === '\r' || c === '\n')) {
      if (current.length || value) rows.push([...current, value]);
      current = [];
      value = '';
      if (c === '\r' && text[i + 1] === '\n') i++;
    } else value += c;
  }
  if (current.length || value) rows.push([...current, value]);
  if (quoted || rows.length < 2 || rows.some(row => row.length !== rows[0].length)) {
    throw new Error('The CSV structure is incomplete.');
  }
  return rows;
}

// Census links are citations. Open the corresponding local source table first.
// Keep the original URLs unchanged in CSV downloads.
function censusTopic(url, file, row) {
  if (url.hostname !== 'census.gov' && !url.hostname.endsWith('.census.gov')) return '';
  const path = url.pathname;
  if (path.includes('/saipe/')) return 'districts';
  if (path.includes('B17001')) return 'children';
  if (path.includes('B19113') || path.includes('S1702')) return 'family';
  if (path.includes('S1501')) return 'education';
  if (path.includes('/quickfacts/')) return file === 'source-register.csv' && row[0] === 'A(ii)' ? 'education' : 'households';
  if (path.includes('/geography/') || path.includes('/geo/')) return 'rural';
  return 'main';
}

function makeTable(title, headings, rows) {
  const table = document.createElement('table');
  const caption = table.createCaption();
  caption.className = 'sr-only';
  caption.textContent = title;
  const head = table.createTHead().insertRow();
  const body = table.createTBody();
  headings.forEach((label, i) => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = label;
    if (i > 0 && (label.length > 35 || rows.some(r => r[i].length > 55 && !r[i].startsWith('https://')))) {
      th.className = 'long';
    }
    head.append(th);
  });
  for (const values of rows) {
    const tr = body.insertRow();
    values.forEach((value, i) => {
      const cell = document.createElement(i ? 'td' : 'th');
      if (!i) cell.scope = 'row';
      const urls = value.split(/\s+\|\s+/);
      if (urls.every(url => /^https?:\/\/[^\s]+$/i.test(url))) {
        urls.forEach((raw, j) => {
          if (j) cell.append(document.createTextNode(' · '));
          const url = new URL(raw);
          const link = document.createElement('a');
          const topic = censusTopic(url, select.value, values);
          link.href = topic ? 'census.html#' + topic : url.href;
          const internal = url.origin === location.origin && url.pathname.startsWith(new URL('.', location.href).pathname) && url.pathname.endsWith('.html');
          if (!internal) {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.setAttribute('aria-describedby', 'new-tab-note');
          }
          const label = topic ? 'Census tables ↗' : internal ? 'Source catalog' : url.hostname.replace(/^www\./, '');
          link.textContent = label + (urls.length > 1 ? ' ' + (j + 1) : '');
          link.title = topic ? 'View the figures and original citation on this site' : raw;
          link.setAttribute('aria-label', topic ? 'Census tables and citation for ' + headings[i] : 'Source: ' + raw);
          const alternate = sourceAccess(url);
          if (alternate) {
            link.href = alternate;
            link.textContent = 'Local record ↗' + (urls.length > 1 ? ' ' + (j + 1) : '');
            link.title = 'View the local entry and original source';
            link.setAttribute('aria-label', 'Local record and source for ' + headings[i] + ' (' + url.hostname + ')');
          }
          describeSource(link,raw,headings[i],values[0]);
          cell.append(link);
        });
      } else {
        cell.textContent = value;
        if (/^-?\d+(\.\d+)?$/.test(value)) cell.className = 'num';
      }
      tr.append(cell);
    });
  }
  return table;
}

// Only the published dropdown values can be loaded from the local data directory.
const select = document.getElementById('file');
const controls = document.getElementById('preview-controls');
const info = document.getElementById('file-info');
const view = document.getElementById('preview');
const save = document.getElementById('save-file');
const fallback = document.getElementById('all-files');
const valid = new Map(Array.from(select.options, opt => [opt.value, opt.textContent]));
let loadVersion = 0;

async function showFile() {
  const file = select.value;
  if (!valid.has(file)) return;
  const name = valid.get(file), version = ++loadVersion;
  document.title = name + ' | WVU Tech Upward Bound';
  document.getElementById('table-title').textContent = name;
  save.href = 'data/' + file + '?v=20270101-review5';
  save.download = file;
  save.textContent = 'Download ' + name.split(' (')[0] + ' (CSV)';
  fallback.hidden = true;
  view.hidden = true;
  view.replaceChildren();
  info.textContent = 'Loading ' + file + '…';
  try {
    const response = await fetch(save.href, { cache: 'no-cache' });
    if (!response.ok) throw new Error('File unavailable');
    const [head, ...rows] = parseCSV(await response.text());
    if (version !== loadVersion) return;
    view.replaceChildren(makeTable(name, head, rows));
    view.scrollTop = view.scrollLeft = 0;
    view.hidden = false;
    info.textContent = file + ' · ' + rows.length + ' rows · ' + head.length + ' columns. Scroll across to see all columns.';
  } catch {
    if (version !== loadVersion) return;
    info.textContent = 'The preview could not load. Use Download CSV to open the file in Excel.';
    fallback.hidden = false;
  }
}
function selectFromURL() {
  const initial = new URLSearchParams(location.search).get('file');
  select.value = valid.has(initial) ? initial : select.options[0].value;
  showFile();
}
controls.hidden = false;
select.addEventListener('change', () => {
  const url = new URL(location.href);
  url.searchParams.set('file', select.value);
  history.replaceState(null, '', url);
  showFile();
});
window.addEventListener('popstate', selectFromURL);
selectFromURL();
