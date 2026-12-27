# Equipment data review — working log

Started 27 Dec 2026. Every entry in `data.js` is checked one at a time: origin, type, speed, armament, range, in-service year, users, status, the fact text and recognition features.

**The game quizzes players on** origin, operators (users), speed, armament and in-service year, so errors in those fields matter most. Each finding below says which field is affected.

**Sources:** the entry's English Wikipedia article (infobox and text) is checked first, then at least one independent source (manufacturer, Army Recognition, Military-Today, Janes, FAS, CSIS Missile Threat, official forces sites, IISS-derived lists) for any figure that is disputed or doesn't match Wikipedia.

Severity key:
- **❌ Error:** wrong, should be changed.
- **⚠️ Check:** misleading, disputed or out of date.
- **✏️ Wording:** a minor tidy-up.
- **➕ Missing:** needs recognition features.

---

## Data-wide issues

**D1. Users lists drive a quiz question, so they must be complete and current.** In `app.js` (~line 2793), "Which of these countries does NOT operate this equipment?" takes its *correct* answer from any country in the dataset that is **not** in the entry's users list. So:
- if a real operator is missing (e.g. F-16 without Greece or Egypt), the game can mark a country that *does* operate it as the right answer;
- if a former operator is listed (e.g. Netherlands for F-16, UK for M109), the game treats a country that no longer operates it as a current operator.
- **Fix options:** make users lists complete (current operators only), **or** change the question to draw only from a curated "definitely not an operator" list, **or** reword it as "Which of these countries operates this equipment?" (the correct answer comes from the list, so omissions can't produce a wrong answer). The rewording is the safest change.

**D2. Placeholder strings in users lists.** 31 entries contain items such as "40+ countries", "100+ countries worldwide", "NATO", "NATO allies", "Former Soviet states", "Asia-Pacific (undisclosed)" or "United States Navy". The quiz filters out most of these, but they still appear in the Practice Hub summary text, and "NATO" / "Former Soviet states" / "Asia-Pacific (undisclosed)" / "United States Navy" pass the Practice Hub filter and appear in the **Operated By** dropdown. Suggest moving these into the fact text and keeping users to real country names.

**D3. Inconsistent country names.** "UK" (4 entries) vs "United Kingdom" (37); "UAE" (18) vs "United Arab Emirates" (4). The Practice Hub filter drops "UK", so filtering Operated By → United Kingdom **misses** F-35 and 3 others. Suggest standardising on "United Kingdom" and "United Arab Emirates".

**D4. Origin separators.** Most joint origins use " / " (e.g. "United Kingdom / France"), but "Germany/Italy" (Type 212) and "France/Italy" (SAMP/T) have no spaces. The Practice Hub splits on " / ", so "France/Italy" and "Germany/Italy" show up as fake countries in the Country of Origin dropdown. Suggest using " / " everywhere.

**D5. Duplicate ids.** Several ids are shared by two entries, for example 113, 114, 115, 116, 117, 118, 119, 120, 122–131, 143, 145, 150–156. The intel brief uses id to avoid repeating the last fact, so duplicates are harmless today but fragile. Suggest renumbering the duplicates (the full list is in Appendix A).

**D6. 29 entries have no fact** (the intel brief skips them, and the Practice Hub card has nothing to show): F-35, Su-57, MiG-29, J-20, Rafale, USS Gerald R. Ford, Type 055, Kirov-class, Queen Elizabeth-class, S-400, Patriot PAC-3, Iron Dome, Bavar-373, HQ-9, CAESAR, M270 MLRS, 2S19 Msta, K9 Thunder, Koksan, Bayraktar TB2, MQ-9 Reaper, Shahed-136, Wing Loong II, M4A1, AK-74M, Type 88 (NK), KH-2002, HK G36, ZSD 89. Draft facts will be proposed with the recognition features.


**D7. Small-arms "speed" field is used inconsistently.** For guns the app stores **rate of fire** in `specs.speed` (e.g. Uzi "600 rounds/min"), but many rifles and machine guns have "N/A" (QBZ-95, QBZ-191, L7A2, M240, PKM and others). Since the speed question uses this field, filling it with the cyclic rate (sourced per weapon below) gives those entries a quiz question and makes them consistent.

**D8. Spec key labels.** Several aircraft and helicopters store a normal or combat range under `ferryRange` (UH-60, CH-47, Puma, Mi-17, C-130, C-17). Ferry range is the much longer no-payload figure. Suggest renaming the key to match the number, or replacing the number.

---

## Entry-by-entry findings

> **27 Dec 2026: the drafts in review_proposals/ are merged.** All 293 entries now have both a fact and recognition features.
> - **Facts:** 29 added.
> - **Recognition features:** 142 sets added. Kornet-EM was drafted twice; the missiles-file version was used.
> - **Edited before merging:**
>   - Kirov fact: Admiral Nakhimov went back to sea for trials in 2026.
>   - ZSD-89 fact: the "entered service in the late 1990s" line is dropped, to match the 1990 in-service year.
> - **Also fixed:** SAMP/T, Patria AMV and GQL-111 had non-standard recognition keys, so some panel rows showed blank. Patria's "design" key even made it display in the MANPADS layout. All three now use wheels/hull/armament/turret.

> **27 Dec 2026: the ⚠️ checks are resolved too (59 entries changed, plus id renumbering).**
>
> Checked against current news:
> - **USS Nimitz:** retirement moved to March 2027, so the fact now says "10 were built" and mentions this.
> - **AJAX:** IOC was withdrawn in 2026 and trials restarted under controls, so the status is now "Limited Service - Troubled".
> - **Malaysia FA-50M:** the first two arrived in Nov 2026, so Malaysia is kept.
> - **Greek Zubrs:** only one is left in service, so the fact is updated.
> - **T-14:** there is still no confirmed serial service, so it is now "Limited / Pre-series" with an estimated year.
>
> Renamed:
> - T-90A → **T-90** (in service 1992, export users added)
> - Buk (SA-17) → **Buk (SA-11/SA-17)** (1980)
> - Marder 1A5 → **Marder 1**
>
> Duplicate ids: all 47 repeats (including 31.5) now have unique whole numbers from 320 up. Equipment ids are only used by the intel card.
>
> Kept as is:
> - JF-17 speed
> - Arjun 58 km/h (the Mk 1A figure)
> - Rakhsh range
> - MH-6 users
> - F-15E Qatar
> - NIMR users
> - GCZ-112 (already estimated)
> - Type 075 figures
> - M777 origin
>
> Deviation: Mi-24 speed is set to **335 km/h** (the Wikipedia spec figure), not the 320 km/h this note suggested.

> **27 Dec 2026: the ✏️ corrections are now applied to data.js too (174 entries changed).** That includes every concrete figure, year, users addition, fact rewording, the D7 rates of fire and the D8 range-label fixes (`ferryRange` renamed to `range` where the number was a normal range).
>
> Not changed, because the note says OK, keep it, optional, or check first:
> - Su-34: Algeria not added.
> - Eurofighter: Mach 2.35 not applied.
> - Su-30MKI: origin kept.
> - Kirov: refit note not added.
> - Ohio: SSGN note not added.
> - BTR-82A: Syria not added.
> - Krasukha-2: kept as is.
> - A-50: shoot-down fact not added.
> - Kornet: speed left as N/A.
> - M249, SCAR, Lynx, Fahd, Eitan, CM-32, L7A2 and P320: origins kept.
> - Milkor: UK kept.
> - Pinaka: range kept.
> - Glock: kept as is.
>
> Other notes:
> - Type 05 is renamed **ZBD-05**.
> - Pizarro users are now Spain only.
> - Otokar Tulpar's in-service year is marked estimated.
> - KF-21's estimated flag is cleared.
> - DR Congo is written as "Democratic Republic of the Congo".

> **27 Dec 2026: all 95 ❌ items below have been applied to data.js** (marked ✔ Applied), plus a data-wide clean-up:
> - D2: placeholders such as "40+ countries" removed from 29 more entries;
> - D3: "UK" / "UAE" spellings fixed;
> - D4: origin separators fixed.
>
> Deviations from the notes below:
> - **Uzi:** Germany was kept, because Wikipedia still lists it as a current user.
> - **Ghost Bat:** the fact's AMRAAM date was also corrected, from Dec 2024 to Dec 2025.
> - **Arjun:** renamed to "Arjun Mk 1A".
> - **Ajax:** its new type, "Reconnaissance Vehicle", stays in the APC/IFV game category.
>
> ✏️ and ⚠️ items have **not** been applied yet.

### Main battle tanks

**#0 M1 Abrams (id 1)**
- ⚠️ **Users** are incomplete. Current operators missing: Morocco (222 M1A1SA), Poland (M1A1FEP + M1A2 SEPv3), Taiwan (M1A2T), Ukraine (31 M1A1SA). Bahrain and Romania have orders only, so leave them out. *(Wikipedia operators list, sourced to IISS Military Balance 2025)*
- ✅ Speed 67 km/h (M1A2, governed), range 426 km, 120mm M256, in service 1980, 1,500 hp AGT1500 multi-fuel turbine: all correct *(Wikipedia; GDLS)*.
- ✅ Recognition features are OK.

**#1 Leopard 2A7 (id 2)**
- ❌ ✔ **Applied.** **Speed** 72 km/h → **70 km/h** *(KNDS product page "≤70 km/h"; Army Recognition 70 km/h; Wikipedia Leopard 2 70 km/h)*.
- ❌ ✔ **Applied.** **Range** 500 km → **450 km** *(KNDS product page 450 km; Army Recognition 450 km)*.
- ✅ 120mm L/55, in service 2014, users Germany/Hungary/Qatar: correct.

**#2 Al-Khalid (VT-1A) (id 3)**
- ❌ ✔ **Applied.** **Users:** remove **Sri Lanka**. Its 2008 talks never led to a purchase; Wikipedia lists it under "failed contracts". Bangladesh (44 MBT-2000), Morocco (54) and Myanmar (180+) are correct.
- ⚠️ **Origin** "Pakistan": it was jointly developed by Pakistan (HIT) and China (Norinco), and Wikipedia gives the origin as "Pakistan / China". For consistency with JF-17 ("China / Pakistan"), consider **"Pakistan / China"**.
- ✅ 72 km/h, 500 km, 125mm, 2001, 1,200 hp KMDB 6TD-2, and an autoloader of about 8 rds/min: correct.

**#3 Challenger 2 (id 4)**
- ❌ ✔ **Applied.** **Users:** add **Ukraine** (14 delivered in 2023, still in service) *(Wikipedia; UK MoD)*.
- ⚠️ **Range** 450 km: the British Army's own page gives **550 km road / 250 km off-road on internal fuel**, though several secondary sources say 450 km. Suggest 550 km to match the official figure.
- ⚠️ **Recognition features (needs a second check before changing):**
  - "No return rollers visible – track runs directly over wheels": Challenger 2 has track-return rollers hidden behind the side skirts, so this is misleading.
  - "Driver's hatch offset to right side": the Challenger 2 driver sits on the hull centreline, as on Chieftain/Challenger 1.
  - Both will be confirmed in the recognition-feature pass.
- ✅ 59 km/h, L30A1 120mm rifled, in service 1998, Oman: correct. The "sniper rifle" quote was widely reported from Ukrainian crews.

**#4 T-14 Armata (id 6)**
- ⚠️ **Speed** 90 km/h is the highest manufacturer claim. Wikipedia gives **75–80 km/h (estimated)**. Suggest "75–80 km/h (claimed)".
- ⚠️ **In service 2024 / status "Active"**: Russia has never confirmed it is in operational service. Rostec's CEO said in 2024 it was too expensive to field, and only low tens were built. Suggest **status "Limited / pre-series"** and marking the in-service year as estimated (`inServiceEstimated: true`).
- ✅ 125mm 2A82-1M, range 500 km: correct.

**#5 Merkava Mk.4 (id 7)**
- ✏️ **Armament** "120mm MG253": the Mk 4 gun is the MG253 (Wikipedia's infobox says MG251-LR for the family; MG253 is correct for Mk 4). OK.
- ✅ 64 km/h, 500 km, 2004, front engine, rear doors, internal 60mm mortar: correct.

**#6 Type 99A (ZTZ-99) (id 8)**
- ⚠️ **Speed** 80 km/h: Wikipedia gives **76 km/h** road for the Type 99A. Sources vary between 70 and 80.
- ✅ 125mm ZPT-98, range 600 km (Wikipedia 600–650), in service 2011, gun-launched ATGM: correct.

**#7 K2 Black Panther (id 9)**
- ⚠️ **Recognition feature** "ERA blocks often visible on skirts": production K2s for Korea and Poland don't normally carry ERA on the skirts. Suggest removing this.
- ✅ 70 km/h, 450 km, 120mm L/55 (CN08), 2014, South Korea + Poland: correct.

**#8 Chonma-2 (id 120)**
- ⚠️ **Speed 65 km/h and range 500 km are unverified.** North Korea has published no specifications, and Wikipedia's Cheonma-2 article and defence databases give none. Suggest "Unknown" or mark both as estimates.
- ⚠️ **Name/year:** first shown in October 2020 (the Western label was "M2020"), officially named Cheonma-2 in 2024, and a longer-gun "Chonma-20" series was shown in October 2025. "In service 2020" is the unveiling date, not a confirmed service entry, so suggest `inServiceEstimated: true`.
- ⚠️ **Duplicate id 120** (also used by ASMI and EA-18G): see data-wide issues.
- ✅ Recognition features (7 road wheels, ATGM launcher, APS) match analysts' descriptions.

**#12 Zulfiqar-3 (id 11)**
- ⚠️ **In service 2016:** no source confirms a service-entry year. Zulfiqar-3 was unveiled around 2011–12, and Wikipedia gives at least 100 in service. Suggest `inServiceEstimated: true`.
- ✏️ **Fact:** Wikipedia says the hull and suspension come from the **M48/M60** and the gun from the T-72, so the fact is fine. Recognition says "hull resembling Abrams"; Wikipedia agrees the Zulfiqar-3 resembles the M1. OK.
- ✅ 70 km/h, 450 km, 125mm 2A46: correct.

**#13 Arjun Mk.2 (id 12)** — **significant**
- ❌ ✔ **Applied.** **Not in service.** The Mk 2 was renamed **Arjun Mk 1A**. 118 were ordered in Sept 2021, but **none had been delivered as of January 2026**, and deliveries have slipped to 2028–31 because the MTU engine became unavailable *(Wikipedia; IDRW Jan 2026; Janes)*. "In service 2014" is wrong.
- **Options:** (a) re-label the entry **"Arjun Mk.1"** with in service **2004**, speed **70 km/h**, range 450 km (if the photo shows a Mk 1); or (b) keep "Arjun Mk.1A" with status **"In development"** and an estimated in-service year.
- ⚠️ **Speed** 58 km/h has no source for the Mk 1A. The Mk 1 is about 70 km/h.
- ✅ 120mm rifled, 2010 comparative trials against the T-90 (widely reported): correct.

**#14 BM Oplot (id 151)**
- ✏️ **Range** 500 km → Wikipedia gives **540 km**.
- ⚠️ **Duplicate id 151** (also used by V-22 Osprey).
- ✅ 70 km/h, 125mm KBA-3, in service 1999 (Wikipedia: "entered service… in 1999"), Ukraine + Thailand (49): correct.

**#15 Leclerc (id 13)**
- ❌ ✔ **Applied.** **Fact:** "the first Western main battle tank to feature an automatic loading system" is **wrong**. Sweden's **Strv 103** (1967) had an autoloader 25 years earlier. Suggest "one of the first Western MBTs with an autoloader" or "the first Western MBT in NATO service with an autoloader".
- ✏️ **Speed** 72 km/h → Wikipedia **71 km/h** (minor).
- ✅ 120mm CN120-26, 550 km, 1992, France/UAE/Jordan: correct.

**#16 C1 Ariete (id 155)**
- ❌ ✔ **Applied.** **Fact:** "Italy's only domestically designed and produced main battle tank" is **wrong**. The **OTO Melara OF-40** (1980) was an Italian-designed MBT built for export. Suggest "the first MBT designed in Italy for the Italian Army".
- ✏️ **Range** 550 km → Wikipedia **600 km**.
- ⚠️ **Duplicate id 155** (also used by Patria AMV).
- ✅ 65 km/h, 120mm L/44, 1995, 200 built, TURMS shared with Centauro: correct.

**#17 Type 10 (id 14)**
- ✏️ **Range** 440 km → Wikipedia **500 km**. (A second source would help; Japanese MoD figures are not published.)
- ✏️ **Fact:** "a capability NATO only began standardising years later" is unsupported editorialising. Suggest cutting that clause.
- ✅ 70 km/h, 120mm L/44, 2012, about 44 t: correct.

**#18 Olifant (id 15)**
- ✅ Speed 58 km/h (Mk 1B/2; Wikipedia gives 35 mph ≈ 56 km/h), 105mm GT-3 (an L7 derivative), in service 1976, about 224 built: correct.
- ✏️ **Origin** "South Africa": Wikipedia gives "United Kingdom / South Africa" (a Centurion rebuild). Keep it as South Africa; the fact already explains the Centurion link.

**#19 T-72 (id 16)**
- ⚠️ **Users** leave out the largest current wartime operator, **Ukraine**. "Syria": the Assad-era army was dissolved in Dec 2024, so its status is uncertain. Suggest adding Ukraine and Belarus and dropping Syria.
- ✏️ **Range** 460 km → Wikipedia **500 km** (650–700 km with fuel drums).
- ✅ 60 km/h, 125mm 2A46M, 1973, about 25,000 built: correct.

**#20 BMPT Terminator (id 115)**
- ✅ About 60 km/h, ≥550 km, 2× 30mm 2A42 + 4× Ataka, crew 5, Russia/Kazakhstan/Algeria: correct. Russian Army adoption in 2017–18 fits "2018"; Kazakhstan has had it since 2011.
- ✏️ **Fact:** the crew of 5 includes two grenade-launcher operators, which is fine.
- ➕ Recognition features missing.

**#21 Altay (id 118)**
- ❌ ✔ **Applied.** **Recognition feature** "Hydropneumatic suspension": the Altay uses Hyundai Rotem's **passive in-arm suspension unit (ISU)**, not the K2's active hydropneumatic system *(Wikipedia, citing Hyundai Rotem/BMC)*.
- ✏️ **Range** 500 km → Wikipedia **450 km** (T1).
- ✅ 65 km/h, MKE 120mm L/55, in service 2025, based on K2 technology transfer: correct.

**#22 MT-LB (id 119)**
- ❌ ✔ **Applied.** **Users** contains the string **"40+ countries"**, which shows up as a fake country in the Practice Hub "Operated by" filter and could appear in operator quiz answers (see data-wide issues).
- ⚠️ **Users:** Wikipedia lists **Poland as a former operator**. Suggest replacing it with Belarus or Kazakhstan.
- ✅ 61 km/h, 500 km, 7.62mm PKT (base vehicle), early 1970s, 2 crew + 11: correct.
- ➕ Recognition features missing.

### Artillery (first three, listed early in the file)

**#9 M109 Paladin (id 113)**
- ❌ ✔ **Applied.** **Users** include many **former** operators that retired it years ago: **United Kingdom, Germany (2007), Netherlands, Canada, Belgium, Denmark, Norway (donated to Ukraine), Italy, Japan**. Oman, Tunisia and Turkey are not in IISS 2024 either. It also contains the string **"30+ countries"**.
  - Current operators per IISS 2024 (via Wikipedia): USA, Austria, Bahrain, Brazil, Chile, Egypt, Greece, Indonesia, Iran, Iraq, Israel, Jordan, Kuwait, Latvia, Lebanon, Morocco, Pakistan, Peru, Portugal, Saudi Arabia, South Korea, Spain, Switzerland, Taiwan, Thailand, UAE, Ukraine.
- ✅ 56 km/h (A7: 61 km/h), 155mm M284 (A5–A7), 30 km RAP, in service 1963: correct.
- ➕ Recognition features missing.

**#10 2S35 Koalitsiya-SV (id 124)**
- ⚠️ **In service 2020:** Wikipedia gives **2023** (the first serial batch was delivered to the Russian Ground Forces in 2023; 2020 was trial/pre-series units). Suggest 2023.
- ⚠️ **Range** 70 km: the widely quoted claim. Wikipedia gives 80 km with a rocket-assisted round. Keep it, but call it "claimed".
- ✏️ **Fact:** "nearly double the range of most Western howitzers" overstates it. Standard 155mm L/52 guns reach about 40 km, and 70+ km with special rounds. Suggest "well beyond the standard range of most Western howitzers".
- ➕ Recognition features missing.

**#11 2S7 Pion (id 125)**
- ❌ ✔ **Applied.** **Users:** **Belarus and Poland are former operators** *(Wikipedia operators list)*. Current operators: Russia, Ukraine, Azerbaijan, Georgia, North Korea, Angola.
- ✏️ **In service** 1975 → Wikipedia **1976** (production began 1975).
- ✅ 50 km/h, 203mm 2A44, 47.5 km assisted, 110 kg shell, nuclear-capable, firing alarm about 5 s before the shot *(Wikipedia)*: correct.
- ➕ Recognition features missing.

### Aircraft

**#23 F-35 Lightning II (id 17)**
- ❌ ✔ **Applied.** **Users:** "UK" → "United Kingdom" (D3). Add current operators **Denmark, Belgium, Poland, Finland, Canada, Germany** (all receiving or flying aircraft by late 2026, per Wikipedia's operator list). Of these, Canada, Finland and Germany only have aircraft at the US training base so far, so check before adding.
- ➕ **No fact.**
- ✅ Mach 1.6, combat radius 1,240 km (669 nmi on internal fuel), in service 2015 (F-35B, USMC, 31 July 2015): correct.

**#24 Mitsubishi F-2 (id 122)**
- ✏️ **Armament:** the gun is the **JM61A2**, not JM61A1 *(Wikipedia spec)*.
- ✅ Mach 2.0, 833 km, in service 2000, the first operational fighter with an AESA radar (J/APG-1), about 25% larger wing than the F-16: correct.

**#25 F-15J Eagle (id 123)**
- ⚠️ **Fact:** "Japan is the largest operator of the F-15 Eagle outside the United States" was true historically, but **Saudi Arabia** now flies a comparable or larger F-15 fleet (F-15C/D/S/SA). Suggest "Japan was the largest export operator of the F-15 Eagle…".
- ⚠️ **Fact:** "They scramble over 1,000 times annually" overstates it. The JASDF peak was **1,168 scrambles in FY2016**, recent years have been about 650–780, and not all are F-15s. Suggest "JASDF fighters have scrambled more than 1,000 times in a single year".
- ✏️ **Range** "4,600 km" is a ferry range. Label it "ferry range" or use a combat radius of about 1,900 km.
- ✅ Mach 2.5, M61 Vulcan, AAM-4, in service 1981, 213 built: correct.

**#26 F-16 Fighting Falcon (id 18)**
- ❌ ✔ **Applied.** **Users:** **Netherlands retired its F-16s in 2024**, so it is a former operator *(Wikipedia)*. Major current operators are missing, which matters because of D1: **Egypt, Greece, Pakistan, UAE, Jordan, Chile, Singapore, Thailand, Romania, Indonesia, Portugal, Norway (former), Denmark (former)**.
- ⚠️ **In service** 1980 → Wikipedia introduction **17 August 1978** (first USAF unit), with initial operational capability in 1980. Suggest 1978 or keep 1980 consistently as IOC.
- ✅ Mach 2+, M61A1 20mm, combat radius 550 km (295 nmi), over 4,600 built, the most numerous fixed-wing military aircraft: correct.

**#27 A-10 Thunderbolt II (id 19)**
- ✏️ **Speed** 680 km/h → Wikipedia **706 km/h** (max at sea level, clean).
- ✏️ **Fact:** Wikipedia's wording is "fly with one engine, one tail, one elevator and half of a wing missing". Suggest matching that.
- ✅ GAU-8/A 30mm at 3,900 rpm, 460 km combat radius, in service 1977: correct.

**#28 JAS 39 Gripen D (id 20)**
- ✏️ **In service 2003:** the C/D standard entered Swedish service around 2002–03, so this is fine. (The Gripen family entered service in 1996.)
- ✅ Mach 2, 800 km, IRIS-T/AIM-120/RBS-15, no gun on the D, users Sweden/Czech Republic/Hungary/South Africa/Thailand: correct.

**#29 F-22 Raptor (id 21)**
- ✏️ **Fact:** "the most advanced air superiority fighter ever built" is opinion. Suggest "widely regarded as…".
- ✅ Mach 2.25, combat radius about 1,100 km (595 nmi subsonic), in service Dec 2005, 195 built: correct.

**#30 Su-57 Felon (id 22)**
- ➕ **No fact.**
- ✅ Mach 2, R-77M, Kh-59MK2, 1,250 km, in service 2020, about 44 built by 2026: correct.

**#31 Su-35 (id 303)**
- ❌ ✔ **Applied.** **Users:** **Iran** has **not received** any Su-35s. Iran's army said on 31 Oct 2026 that the jets will arrive "after the war", and no delivery is confirmed *(Army Recognition, EurAsian Times, Oct–Nov 2026)*. Wikipedia lists current operators as Russia, China, **Algeria** and **Ethiopia**. Suggest replacing Iran with Algeria and Ethiopia.
- ✅ Mach 2.25, GSh-30-1, 8,000 kg, 3,600 km, in service Feb 2014: correct.

**#32 Su-34 Fullback (id 312)**
- ✏️ **Users:** Wikipedia also lists **Algeria** (ordered 2016; reported deliveries). Check before adding.
- ✅ Mach 1.8, 1,100 km, in service March 2014, side-by-side seating, titanium armoured cockpit: correct.

**#33 IRIAF F-14 Tomcat (id 23)**
- ⚠️ **Status "Active":** Israeli strikes in June 2025 reportedly hit F-14s at Isfahan, and few Iranian Tomcats may still be airworthy. Suggest "Active – very limited".
- ✏️ **Fact:** 80 were ordered and **79 delivered** (the 80th was kept in the US after the revolution). Suggest saying so.
- ✅ Mach 2.34, AIM-54 Phoenix, in service 1976, Iran the only export operator: correct.

**#34 MiG-29 Fulcrum (id 24)**
- ⚠️ **Users** leave out key current operators: **Ukraine** (heavily used in the war), **Algeria, Egypt, Serbia, Bangladesh, Belarus, Azerbaijan, Peru, Myanmar**. "Poland" is correct (a few remain after donations to Ukraine). "Iran" is plausible (a small fleet was delivered in 1990 and Iraqi aircraft fled there in 1991), but Wikipedia's operator list omits it, so treat it as unconfirmed.
- ➕ **No fact.**
- ✅ Mach 2.25 (Wikipedia 2.3+), R-73/R-27, 700–900 km, in service 1983 (Wikipedia: August 1983): correct.

**#35 Su-25 Frogfoot (id 25)**
- ✏️ **Fact:** fine as written. Suggest adding that it is nicknamed "Grach" (Rook) by Russian crews.
- ✅ 975 km/h, GSh-30-2, 750 km, in service 1981, Russia/Ukraine/North Korea/Iraq/Bulgaria: correct.

**#36 J-20 Mighty Dragon (id 26)**
- ⚠️ **Armament** "PL-21": Wikipedia mentions the PL-21 only as a possible future very-long-range missile, and its service status is unconfirmed. Suggest **"PL-15, PL-10"**.
- ➕ **No fact.**
- ✅ Mach 2.0, 2,000 km (estimated), in service March 2017, about 500 built by mid-2026: correct.

**#37 Chengdu J-10 (id 313)**
- ✏️ **In service** 2005 → Wikipedia **2004** (citing Bronk/RUSI). Sources vary between 2004 and 2006.
- ✏️ **Users:** Wikipedia also lists **Uzbekistan** (J-10CE delivered 2025). Fact says "Over 500 built"; Wikipedia says **600+ (IISS 2024)**.
- ✅ Mach 1.8, GSh-23, PL-10/PL-15, 1,240 km: correct.

**#38 JF-17 Thunder (id 150)**
- ⚠️ **Speed** Mach 1.6: PAC/CAC brochures give **Mach 1.6** but Wikipedia gives **1.8**. Keep 1.6 (the manufacturer figure). Noted only.
- ⚠️ **Duplicate id 150** (also used by E-2 Hawkeye).
- ✅ PL-15/SD-10/C-802AK, 900 km, in service 2007, users Pakistan/Myanmar/Nigeria/Azerbaijan: correct.

**#39 Rafale (id 27)**
- ❌ ✔ **Applied.** **Users:** add **Croatia** (12 delivered 2023–25) and **Indonesia** (first deliveries 2026, per Wikipedia's current list). UAE and Serbia are on order. Check both before adding.
- ⚠️ **Combat radius** "1,850 km (estimated)": Wikipedia gives **1,056 km** (hi-lo-hi with 2 SCALP + 4 MICA + 3 tanks). Dassault quotes about 1,850 km for some profiles. Suggest "1,050–1,850 km depending on mission", or keep and label it "max".
- ➕ **No fact.**
- ✅ Mach 1.8, MICA/Meteor/SCALP, in service 2001 (Navy): correct.

**#40 Eurofighter Typhoon (id 28)**
- ✏️ **Speed** Mach 2.0 → Wikipedia **Mach 2.35** at altitude (Eurofighter GmbH quotes Mach 2.0 for some loadouts). Optional.
- ✅ AMRAAM/ASRAAM/Meteor, 1,390 km, in service Aug 2003, users: correct (Turkey has ordered).

**#41 F/A-18 Hornet (id 143)**
- ❌ ✔ **Applied.** **Users:** **Australia retired its classic Hornets in Dec 2021**, so it is a former operator *(Wikipedia)*.
- ⚠️ **Duplicate id 143** (also used by CV90).
- ✅ Mach 1.8, 740 km (400 nmi), in service Jan 1983 (USMC), Canada/Finland/Kuwait/Malaysia/Spain/Switzerland/USMC: correct.

### Bombers

**#42 B-2 Spirit (id 30)**
- ✏️ **Fact:** "the only acknowledged aircraft that can carry large air-to-surface standoff weapons in a stealth configuration" is now dated, because the B-21 has been flying since Nov 2023. Suggest "the only operational…".
- ✅ Mach 0.95, 11,100 km (6,000 nmi), nuclear/conventional, in service 1997 (IOC): correct.

**#43 B-52 Stratofortress (id 31)**
- ✅ Mach 0.86 (650 mph max), 70,000 lb ordnance, 14,200 km combat range (8,800 mi), in service Feb 1955, 744 built: correct.

**#44 B-1 Lancer (id 31.5)**
- ⚠️ **id is 31.5**, the only non-integer id. Suggest giving it a whole number (D5).
- ✅ Mach 1.25, 75,000 lb, 9,400 km (5,100 nmi), in service Oct 1986, "nearly 50 world records" (USAF fact sheet): correct.

**#45 B-21 Raider (id 121)**
- ⚠️ **Speed** Mach 0.95 is not published. Wikipedia gives "0.8+". Suggest "Subsonic (undisclosed)".
- ⚠️ **Fact:** "AI-capable autonomous flight" is unsupported. The USAF describes it as designed to be **optionally crewed**. Suggest that wording.
- ✅ First flight 10 Nov 2023, service planned for 2027, at least 100 planned, will replace the B-1 and B-2: correct.

### Helicopters

**#46 AH-64 Apache (id 32)**
- ⚠️ **In service** 1984 → Wikipedia **April 1986** (initial operational capability; production deliveries began in 1984). Suggest 1986.
- ✏️ **Speed** 300 km/h → Wikipedia **293 km/h** (158 kn).
- ❌ ✔ **Applied.** **Users:** add current operators **Australia** (AH-64E from 2025), **Morocco** (2024–25), **Poland**, **Taiwan**. "UAE" → "United Arab Emirates" (D3).
- ✅ 30mm M230 + Hellfire, 480 km, helmet-cued gun (IHADSS): correct.

**#47 Mi-24 Hind (id 33)**
- ❌ ✔ **Applied.** **Fact:** "Over 3,500 have been produced" → Wikipedia gives **2,648 built**. "52+ countries" is unsourced. Suggest "over 2,600 built… used by more than 50 countries" (Wikipedia's lists support about 50 current and former operators).
- ❌ ✔ **Applied.** **Users** include **former operators**: Czech Republic, Hungary, Slovakia (donated to Ukraine), Nicaragua, Vietnam, Syria, Yemen. DR Congo, South Sudan and Zambia are not on Wikipedia's current list. Missing current operators: Egypt, Indonesia, Pakistan, Serbia, Sri Lanka, Uzbekistan, Myanmar, Afghanistan.
- ⚠️ **Speed** 350 km/h → Wikipedia **320 km/h** (335 km/h is often quoted for the Mi-35; the 368 km/h record was a modified A-10 variant).
- ✅ 12.7mm Gatling + ATGMs, 450 km, in service 1972, transport + gunship hybrid: correct.

**#48 MiG-31 Foxhound (id 34)**
- ❌ ✔ **Applied.** **Users:** **Kazakhstan retired its MiG-31s in 2023** *(Wikipedia)*. Russia only.
- ✅ Mach 2.8 (2.83), R-33/R-37M, 1,450 km, in service May 1981, Zaslon radar, Kinzhal (MiG-31K): correct.

**#49 Su-30MKI (id 35)**
- ✏️ **Origin** "Russia": Wikipedia gives "Russia / India" (designed by Sukhoi, licence-built by HAL). Optional.
- ✅ Mach 2.0, R-77/R-27/BrahMos, 3,000 km, in service Sept 2002, about 260 in service: correct.

**#50 UH-60 Black Hawk (id 36)**
- ❌ ✔ **Applied.** **Fact is backwards / wrong:** "…it gives its name to the Black Hawk War of 1832, not the other way around." A 1974 helicopter cannot name an 1832 war. The UH-60 is **named after Black Hawk, the Sauk war leader**, following the US Army's tradition of naming helicopters after Native American figures and nations. Suggested fact: *"The UH-60 is named after Black Hawk, a Sauk war leader, in keeping with the US Army's tradition of naming helicopters after Native American nations and leaders. More than 5,000 have been built since 1979, and it became famous through the 1993 Battle of Mogadishu (Black Hawk Down)."*
- ✏️ **Spec label:** "ferryRange 590 km" is actually the **combat range** (320 nmi). Ferry range is about 2,220 km (1,199 nmi with ESSS tanks). Suggest renaming the key to combatRange.
- ❌ ✔ **Applied.** **Users** are far too short (D1): only 4 of about 40 current operators. Notable missing: Australia, Austria, Brazil, Chile, China, Croatia, Egypt, Israel, Japan, Jordan, Mexico, Morocco, Poland, Saudi Arabia, Sweden, Taiwan, Thailand, UAE, Ukraine.
- ✅ 294 km/h (159 kn), M240/M134, in service 1979: correct.

**#51 CH-47 Chinook (id 37)**
- ✏️ **Spec label:** "ferryRange 741 km" is the normal **range** (400 nmi). Ferry range is about 2,250 km.
- ❌ ✔ **Applied.** **Users** are too short (D1). Missing current operators: Australia, Canada, Netherlands, Spain, Italy, Greece, Egypt, Saudi Arabia, Singapore, South Korea, Turkey, UAE, Morocco, Iran, Taiwan.
- ✅ 315 km/h (170 kn), in service 1962, can land on water: correct.

**#52 V-22 Osprey (id 151)**
- ⚠️ **Duplicate id 151** (also used by BM Oplot).
- ✅ 509 km/h (275 kn), 722 km combat radius (390 nmi), in service 2007, US/Japan, the first production tiltrotor: correct.

**#53 SA 330 Puma (id 144)** — **significant**
- ❌ ✔ **Applied.** **Users** list mainly **former** operators *(Wikipedia operators list)*: **United Kingdom** (RAF Puma HC2 retired March 2025), **South Africa** (replaced by the Oryx), **Portugal, Algeria, Indonesia**. It also contains "40+ countries".
  - Current operators: France, Romania, Brazil, Chile, Ecuador, Gabon, Kenya, Kuwait, Lebanon, Malawi, Morocco, Pakistan, Ukraine.
- ✏️ **Origin** "United Kingdom / France": Wikipedia gives **France** (designed by Sud Aviation; Westland was a licensed production partner under the 1967 Anglo-French agreement). The fact's "jointly developed" is a slight stretch, so suggest "built jointly by France and the UK".
- ✏️ **In service** 1969 → Wikipedia **1968**. "ferryRange 580 km" is the normal range.
- ✅ 257 km/h, optional 7.62mm MGs, 697 built: correct.

**#54 Mi-17 (id 302)**
- ✏️ **Speed** 250 km/h → Wikipedia **280 km/h** (Mi-17V-5). "ferryRange 580 km" → Wikipedia range **800 km**.
- ❌ ✔ **Applied.** **Users** contains "Over 80 countries" (D2).
- ✅ S-8 rockets/PKT, in service 1981, tail rotor on the **left** (unlike the Mi-8): correct.

**#55 C-130 Hercules (id 116)**
- ✏️ **Spec label:** "ferryRange 3,800 km" is the normal **range** (2,050 nmi). Ferry range is about 7,400 km.
- ❌ ✔ **Applied.** **Users** contains "60+ nations" (D2), and the named users are only USA/Australia/Canada.
- ✅ 592 km/h (320 kn), in service Dec 1956, longest continuously produced military aircraft: correct.

**#56 C-17 Globemaster III (id 129)**
- ❌ ✔ **Applied.** **Users:** add **Kuwait** (2 delivered 2013–14). "NATO" is actually the 12-nation **Strategic Airlift Capability** (Heavy Airlift Wing, Pápa, Hungary), so name it in the fact rather than as a country. "UK" / "UAE" spelling (D3).
- ✏️ **Spec label:** "ferryRange 4,480 km" is the **range with a 157,000 lb payload** (2,420 nmi).
- ✅ 830 km/h, in service 1995: correct.

### Naval vessels (first block)

**#57 USS Gerald R. Ford (id 38)**
- ❌ ✔ **Applied.** **Users** "United States Navy" → "United States" (D2).
- ➕ **No fact** and **no recognition features.**
- ✅ 30+ kn, about 75+ aircraft, nuclear (about 25 years before mid-life refuelling), commissioned 22 July 2017: correct.

**#58 Type 055 Destroyer (id 39)**
- ➕ **No fact** and **no recognition features.**
- ✅ 30 kn, 112 VLS cells, 9,300 km (5,000 nmi at 12 kn), in service 2020, 11 active: correct.

**#59 Kirov-class Battlecruiser (id 40)**
- ✏️ **Status:** only *Pyotr Velikiy* has been active in recent years. *Admiral Nakhimov* has been in a refit that started in 1999 and was due to finish around 2025–26. Suggest noting "1 active, 1 in refit" in the fact.
- ➕ **No fact** and **no recognition features.**
- ✅ 32 kn, P-700 Granit, nuclear, in service 1980: correct.

**#60 Queen Elizabeth-class Carrier (id 41)**
- ✏️ **Armament** "40+ F-35B Aircraft": the design carries **up to about 40 aircraft** normally (36 F-35B + helicopters), with a 72-aircraft surge figure sometimes quoted. Suggest "Up to 40 aircraft (F-35B + helicopters)".
- ➕ **No fact** and **no recognition features.**
- ✅ 25+ kn (tested to 32), 18,500 km (10,000 nmi), in service 2017: correct.

**#61 Nimitz-class Aircraft Carrier (id 304)**
- ⚠️ **Fact** "comprises 10 … carriers": the lead ship **USS Nimitz (CVN-68) was due to be decommissioned in 2026**, after a final deployment in 2025. Check its status before publishing. Suggest "10 were built".
- ✏️ **Fact:** "around 90 fixed-wing planes and helicopters" is the design maximum. A typical air wing is about 60–65.
- ✅ 30+ kn, Sea Sparrow/RAM/CIWS, nuclear, in service 1975: correct.

**#62 Type 212 Submarine (id 305)**
- ❌ ✔ **Applied.** **Origin** "Germany/Italy" → "Germany / Italy" (D4).
- ✏️ **Fact:** "almost zero acoustic or thermal signature" overstates it. Suggest "an extremely low acoustic and thermal signature".
- ✅ 20 kn submerged, 6× 533mm tubes, up to 3 weeks submerged on AIP, in service 2005, 10 active (Germany 6, Italy 4): correct.

**#63 Delta IV SSBN (id 42)**
- ✏️ **In service** 1985 → the first boat (K-51) was commissioned in **Dec 1984** *(Wikipedia "1984–present")*.
- ✏️ **Fact:** "capable of ice-breaking operations" → "able to surface through Arctic ice to launch".
- ✅ 24 kn submerged, 16 R-29RMU Sineva, nuclear, built 1981–92, about 6 active: correct.
- ➕ No recognition features.

### Small arms (first block)

**#64 QBZ-95 (id 43)**
- ✏️ **Speed** "N/A" → **650 rounds/min** (D7).
- ✅ 5.8×42mm, 400 m point target, in service 1997, about 3 million built: correct.
- ➕ No recognition features.

**#65 QBZ-191 (id 114)**
- ✏️ **Speed** "N/A" → **750 rounds/min** (the fact already says 750) (D7).
- ⚠️ **Duplicate id 114** (also used by PLZ-05 and Daewoo K2).
- ✅ 5.8×42mm DBP191, 400 m, in service 2019, unveiled at the 2019 National Day parade, replacing the QBZ-95: correct.
- ➕ No recognition features.

**#66 ASMI (id 120)** — checked in the second fetch pass (see below).

**#67 L7A2 GPMG (id 139)**
- ✏️ **Speed** "N/A" → **650–1,000 rounds/min** (the fact says 750).
- ⚠️ **Users** contains "80+ countries (FN MAG variant)" (D2).
- ✏️ **Origin** "United Kingdom": the design is Belgian (FN MAG) and the L7 is a UK licence-built version. That fits the game's "where built" premise, but the fact should keep the FN MAG credit (it does).
- ✅ 7.62×51mm, 800 m bipod / 1,800 m tripod, in UK service since the early 1960s: correct.
- ➕ No recognition features.

**#68 M240 (id 141)**
- ✏️ **Speed** "N/A" → **650–950 rounds/min** (depends on gas setting).
- ⚠️ **Users:** "Syria" is doubtful (no reliable source shows Syrian Army M240 use). The list also contains "30+ countries" (D2).
- ✅ 7.62×51mm, 1,800 m (tripod), in service 1977: correct.
- ➕ No recognition features and **no fact**.

**#69 PKM (id 145)**
- ✏️ **Speed** "N/A" → **650 rounds/min** (600–800).
- ⚠️ **Duplicate id 145** (also used by C-5M).
- ✅ 7.62×54mmR, 1,000 m, in service 1969 (the PK from 1961), 7.5 kg vs the M240B's 12.5 kg, designed by Kalashnikov, ejects left: correct.
- ➕ No recognition features.

**#70 Uzi (id 146)**
- ❌ ✔ **Applied.** **Users:** **Germany** replaced its MP2 (Uzi) with the MP7 in **2007**, so it is a former operator. **Israel's IDF phased the Uzi out** of front-line service in the 1980s and fully by **Dec 2003**, although Israeli security and police units still use variants. Belgium is likely former too. Also contains "90+ countries" (D2).
- ✅ 600 rounds/min, 9×19mm, 200 m, in service 1954, designed by Uziel Gal, telescoping bolt with the magazine in the grip: correct.
- ➕ No recognition features.

**#71 QCW-05 (id 147)**
- ⚠️ **Fact:** "earning it the nickname 'Small Gun' among Chinese special forces" has **no source**. Suggest removing it.
- ✏️ **Effective range** 150 m → Wikipedia **200 m**.
- ✅ 900 rounds/min, 5.8×21mm DCV05 subsonic, bullpup with integral suppressor, 2005: correct.
- ➕ No recognition features.

**#72 M2 Browning (id 148)**
- ✏️ **Users** contains "100+ countries" (D2).
- ✅ 450–600 rounds/min (M2HB), .50 BMG, 1,830 m, in service 1933, "Ma Deuce": correct.
- ➕ No recognition features.

### Missiles (first block)

**#73 NLAW (id 122)**
- ✏️ **Max range** 800 m → **1,000 m** for current production (Saab; Wikipedia). Early rounds were 600–800 m.
- ⚠️ **Users:** **Luxembourg** donated its NLAWs to Ukraine, and Wikipedia lists it as a former operator. Add **Switzerland**.
- ⚠️ **Duplicate id 122** (also used by Mitsubishi F-2 and A-50).
- ✅ 200 m/s max, 150mm HEAT, in service 2009, about 12.5 kg, overfly top attack, UK/Sweden: correct.

**#74 Taurus KEPD-350 (id 123)**
- ❌ ✔ **Applied.** **Users:** **Sweden never bought the Taurus.** Saab Bofors co-developed it, but Sweden is not an operator *(Wikipedia used_by: Germany, South Korea, Spain; MBDA/TAURUS Systems)*.
- ✏️ **Origin** "Germany" → "Germany / Sweden" (TAURUS Systems GmbH is a joint venture of MBDA Germany and Saab).
- ✏️ **Speed** Mach 0.9 → Wikipedia **Mach 0.95**. **In service** 2005 → **2006** (production began 2005).
- ✅ 481 kg MEPHISTO, 500+ km: correct.

**#75 Storm Shadow / SCALP (id 124)**
- ✏️ **Fact:** "terrain-following radar" is wrong. Storm Shadow uses **TERPROM terrain-reference navigation** (no radar), plus GPS/INS and an imaging-infrared terminal seeker. "while remaining undetected" is overstated; suggest "with low observability".
- ✏️ **In service** 2002 → Wikipedia **2003**. Add **Croatia** (SCALP with Rafale). "UAE" spelling (D3).
- ⚠️ **Duplicate id 124** (also used by 2S35 and KJ-2000).
- ✅ Mach 0.8–0.95, 450 kg BROACH, 550 km, combat use in Libya/Syria/Ukraine: correct.

**#76 Tomahawk (id 126)**
- ✅ Mach 0.75 (about 0.74), 450 kg HE, 1,600 km (Block IV 864 nmi), in service 1983, US/UK/Australia/Japan/Netherlands, more than 2,000 fired, wings fold away: correct.
- ⚠️ **Duplicate id 126** (also used by T91 and Glock 17).

**#77 Brimstone (id 127)**
- ❌ ✔ **Applied.** **Users:** **Poland** has only signed development work with the UK (a tank destroyer concept), not bought it. Wikipedia lists it under future operators. Add **Germany** (current, per Wikipedia).
- ✅ Mach 1.3, 6.3 kg tandem HEAT, about 60 km (Brimstone 2 air-launched), in service 2005, mm-wave radar + laser: correct.

**#78 RS-24 Yars (id 125)**
- ✏️ **Armament** "200 kt" vs fact "150–300 kilotons": make them consistent. Wikipedia and FAS give **3–4 MIRVs of about 150–250 kt**.
- ✅ Mach 20+ (Wikipedia says Mach 25), 11,000 km (11,000–12,000), in service 2010, road-mobile and silo: correct.

**#66 ASMI (id 120)**
- ✏️ **Speed** "N/A" → **600 rounds/min** (D7).
- ✅ 9×19mm, 100 m, in service 2024, DRDO / Lt Col Prasad Bansod design, Indian-designed: correct.
- ➕ No recognition features.

### Assault rifles (first block)

**#79 KS-1 (L403A1) (id 44)**
- ✏️ **Users:** Wikipedia also lists **South Korea** (special forces). "Speed" N/A: Knight's doesn't publish a cyclic rate.
- ✅ 5.56×45mm, in service 2023 (Project Hunter), 13.7 in barrel, made by Knight's Armament (US): correct.

**#80 T91 (id 126)**
- ⚠️ **Users:** "Indonesia" is not on Wikipedia's users list (which is all cited). Remove it unless you have a source. "UAE" spelling (D3).
- ✏️ **Speed** "N/A" → **800–850 rounds/min**.
- ✅ 5.56mm, 600 m with optics, in service 2003, Bosnia/Jordan/Kuwait/India/Haiti/Gambia: correct.

**#81 FARA 83 (id 127)**
- ✏️ **Effective range** 600 m → Wikipedia **500 m**. **Speed** → **700–800 rounds/min**.
- ✅ 5.56mm, in service 1984, Chichizola design, FMAP-DM 1984–90, "limited use": correct.

**#82 Pindad SS1 (id 128)**
- ✏️ **Users:** Wikipedia also lists **Nigeria** and the **UAE**. **Speed** → **600–650 rounds/min**.
- ✅ 5.56mm, 450 m, in service 1991 (FN FNC licence), Cambodia/Laos/Mali: correct.

**#83 EF88 Austeyr (id 129)**
- ✏️ **Speed** → **680–750 rounds/min** (AUG family).
- ⚠️ **Duplicate id 129** (also used by C-17 and QSZ-92).
- ✅ 5.56mm, in service 2016 (replacing the F88), made by Thales Australia at Lithgow: correct.

**#84 Howa Type 89 (id 130)**
- ✏️ **Speed** → **750 rounds/min**.
- ✅ 5.56mm, 500 m, in service 1989, replaced the Type 64, AR-18-derived: correct.

**#85 Howa Type 20 (id 131)**
- ✏️ **Speed** → **650–850 rounds/min**. Wikipedia gives service from 2019 and production from 2020; JGSDF procurement began in FY2020, so 2020 is fine.
- ✅ 5.56mm, 500 m, ambidextrous controls: correct.

**#86 M27 IAR (id 45)**
- ⚠️ **Origin** "United States": the M27 is a **Heckler & Koch** HK416 variant made by HK, and Wikipedia gives "Germany / United States". For a game about where things are built, this matters. Suggest **"Germany / United States"**, or "Germany" (the sister HK416 entry is "Germany").
- ✏️ **Effective range** 800 m → Wikipedia **550 m point / 700 m area**. **Speed** → **700–900 rounds/min**.
- ✅ 5.56mm, in service 2010 (USMC), replaced the M249 in rifle squads, about 3–4 kg lighter: correct.

### Air defence (first block)

**#87 S-400 Triumf (id 46)**
- ✏️ **Users:** add **Algeria** (current per Wikipedia).
- ➕ **No fact** and **no recognition features.**
- ✅ 400 km (40N6E), in service Aug 2007, China/Turkey/India/Belarus: correct.

**#88 2S6M1 Tunguska (id 117)**
- ❌ ✔ **Applied.** **Users:** **Syria** is not on Wikipedia's operator list (Syria uses the Pantsir-S1, which is easy to confuse with this). Add **Myanmar**.
- ✏️ **In service:** the 2S6 dates from **1982**, and the M1 upgrade from 2003. 2003 is fine for the "M1" name, but the fact should say the family dates from 1982.
- ✅ 65 km/h, 2× twin 30mm 2A38M, 8× 9M311-M1, 10 km: correct.

**#89 Patriot PAC-3 (id 47)**
- ❌ ✔ **Applied.** **Users:** **Israel retired its Patriot batteries in 2024**, so remove it. The list is also far too short (D1). Wikipedia lists 18 current operators; add **Netherlands, Spain, Greece, Poland, Romania, Sweden, Ukraine, Qatar, UAE, Kuwait, Jordan, Egypt, South Korea, Taiwan**.
- ⚠️ **Name vs in-service mismatch:** 1984 is the original Patriot's initial operating capability; **PAC-3 entered service in 2001**. Either rename the entry "MIM-104 Patriot" (keep 1984, range up to 160 km with PAC-2 GEM-T) or keep "PAC-3" and change in service to **2001**.
- ✏️ **Speed** "Static": you could use the interceptor speed instead (PAC-3 about Mach 5, 6,170 km/h).
- ➕ **No fact** and **no recognition features.**

**#90 Iron Dome (id 48)**
- ✅ 70 km max (4–70 km), Tamir interceptor (Mach 2.2), in service 2011, Israel and the US Army (2 batteries bought 2019): correct.
- ➕ **No fact** and **no recognition features.**

**#91 SAMP/T (id 306)**
- ❌ ✔ **Applied.** **Origin** "France/Italy" → "France / Italy" (D4).
- ✅ Mach 4.5 (Aster 30 about 5,560 km/h), 8 Aster 30 per launcher, 120 km, France/Italy/Singapore/Ukraine: correct. **Denmark** has ordered SAMP/T NG (future operator; don't add yet).
- ✏️ **In service** 2011: the French Air Force declared it operational around 2010–11. OK.

**#92 AMX-10 RC (id 307)**
- ✏️ **Users:** add **Cameroon** (Wikipedia).
- ⚠️ **Fact:**
  - "fully amphibious … with no preparation required" overstates it. The original vehicle swims with waterjets after brief preparation (the trim vane is raised), and the uparmoured **AMX-10 RCR has lost much of its amphibious capability**. Suggest "the original version is amphibious, propelled by two waterjets".
  - "France **deployed** it to Ukraine" → "France **supplied** it to Ukraine (2023)". France did not deploy its own forces.
- ✅ 85 km/h, 105mm F2 BK MECA, 800 km, in service 1981: correct.

**#93 Type 16 MCV (id 308)**
- ⚠️ **Fact:** "allowing Japan to circumvent constitutional limits on offensive weapons" is **speculative and unsourced**. Suggest removing that clause.
- ✅ 100 km/h, 105mm L/52 (Japan Steel Works), 400 km, in service 2016, 26 t, airliftable by C-2, built by Mitsubishi: correct.

**#94 Bavar-373 (id 49)**
- ✏️ **Range** 300 km is Iran's **claim** for the Sayyad-4. Suggest "300 km (claimed)", the same approach as Flamingo.
- ✅ Sayyad-4, in service Aug 2019, Iran: correct.
- ➕ **No fact** and **no recognition features.**

**#95 HQ-9 (id 50)**
- ✏️ **In service** 1997 → Wikipedia **2001**.
- ❌ ✔ **Applied.** **Users** are incomplete (D1). Add **Azerbaijan, Egypt, Morocco, Turkmenistan, Uzbekistan** (Wikipedia current operators; several are recent HQ-9B exports).
- ✅ 200 km (HQ-9 120 km / HQ-9B 260 km), China/Pakistan: correct.
- ➕ **No fact** and **no recognition features.**

**#96 Pantsir-S1 (id 51)**
- ❌ ✔ **Applied.** **Users:** **Syria** is now a former operator (Wikipedia: "Ba'athist Syria"; the Assad government fell in Dec 2024). Add **Serbia, Libya, Ethiopia**. "UAE" spelling (D3).
- ✅ 90 km/h (KAMAZ 8×8), 12 missiles + 2× 30mm, 20 km, in service 2012: correct.

**#97 Strela-10 (id 52)**
- ✏️ **In service** 1979 → Wikipedia **1976**.
- ❌ ✔ **Applied.** **Users:** **Afghanistan** is a former operator. The list is short (D1); Wikipedia's current list includes Armenia, Azerbaijan, Belarus, Croatia, Czech Republic, Georgia, Kazakhstan, North Korea and others.
- ✅ 61.5 km/h, 4 ready missiles, 5 km, MT-LB chassis: correct.

**#98 Tor (id 53)**
- ✏️ **In service** 1991 → Wikipedia **1986** (the original 9K330 Tor; the Tor-M1 came in 1991). If 1991 was chosen for the M1 (the fact names the Tor-M1), rename the entry "Tor-M1"; otherwise use 1986.
- ❌ ✔ **Applied.** **Users:** remove **Peru** (former), and remove **Venezuela, Yemen, Myanmar**, which are not on Wikipedia's operator list. Add **Algeria**. ⚠️ Check **Azerbaijan** separately; Wikipedia's list doesn't show it.
- ✏️ **Missile range** 15 km: Tor-M1 is about 12 km and Tor-M2 about 15–16 km. Acceptable for the M2.
- ✅ 65 km/h, 8 vertically launched missiles, 48 detected / 10 tracked / 2 engaged (Tor-M1): correct.

**#99 Buk (id 54)**
- ⚠️ **Name vs date:** "SA-17" is the NATO name for the **Buk-M2 (2008)**. The original 1979–80 Buk is the SA-11 Gadfly. Suggest "Buk (SA-11/SA-17)", and in service **1980** (Wikipedia).
- ❌ ✔ **Applied.** **Users:** **Finland** (retired its Buk-M1 in the 2010s) and **Syria** are former operators. Remove **Serbia** and **Vietnam**, which aren't on Wikipedia's list. Add **Algeria, Iran, Cyprus**.
- ✏️ **Fact:** "9M317 … Mach 4 with a 45 km range": Wikipedia/9M317 gives Mach 3 for the 9M38 and about **Mach 4 / 45–50 km for the 9M317**. OK, as long as the entry is about the M1-2/M2.
- ✅ 65 km/h, 4 ready missiles: correct.

**#100 THAAD (id 153)**
- ❌ ✔ **Applied.** **Users:** **South Korea** and **Israel** host **US Army** THAAD batteries; neither country operates THAAD itself. Wikipedia's current operators are USA, UAE, Saudi Arabia and Jordan. ⚠️ Jordan likely also hosts a US battery, so leave it out. Saudi Arabia's first battery went operational in 2025 ✅. Qatar is a future operator. "UAE" spelling (D3).
- ⚠️ **Duplicate id 153** (also used by Mi-26).
- ✅ 200 km, 150 km ceiling, about 2,800 m/s (Mach 8.2), 48 interceptors per battery, in service 2008, UAE first combat intercept Jan 2022: correct.

### Artillery & rocket artillery (block 2)

**#101 CAESAR (id 55)**
- ❌ ✔ **Applied.** **Users:**
  - **Denmark** is a former operator: it gave all 19 of its CAESAR 8×8s to Ukraine *(Wikipedia)*.
  - The **Czech Republic** is a future operator (CAESAR 8×8 deliveries are under way, but Wikipedia lists it as future). Keep it only if you count first deliveries.
  - Add **Morocco, Saudi Arabia, Thailand, Estonia, Armenia**.
- ✅ 100 km/h, 155mm L/52, 42 km (40 km ERFB / 46 km Excalibur), in service 2008: correct.
- ➕ **No fact** and **no recognition features.**

**#102 RCH-155 (id 149)**
- ❌ ✔ **Applied.** **In service** 2024 → **2025**. The first gun was handed over to Ukraine at Kassel on 13 Jan 2025, but it only reached the Ukrainian Armed Forces in Sept 2026 *(Wikipedia; Ukrainska Pravda; 19FortyFive; GAU)*.
- ❌ ✔ **Applied.** **Users:** **Germany** only ordered its first RCH 155s in **Dec 2025** and has none in service yet (Wikipedia lists it as a future operator). Current operators are Ukraine and Qatar.
- ⚠️ **Fact** "world's first artillery system capable of firing while moving" is a manufacturer-style claim. Suggest "designed to fire while on the move (up to about 30 km/h on suitable ground), crewed by just two soldiers".
- ✅ 100 km/h (Boxer drive module), 155mm L/52, 54 km: correct.

**#103 M270 MLRS (id 56)**
- ❌ ✔ **Applied.** **Users** are incomplete (D1). Add **Italy, Greece, Turkey, Egypt, Saudi Arabia, Bahrain, Finland, South Korea, Ukraine**. The **Netherlands** is a former operator (not listed in the app, which is correct). "UK" spelling (D3).
- ✅ 64 km/h (40 mph), 227mm, 300 km (ATACMS), in service 1983: correct.
- ➕ **No fact** and **no recognition features.**

**#104 K239 Chunmoo (id 300)**
- ✏️ **Speed** 90 km/h → Wikipedia **80 km/h**.
- ✏️ **Users:** add **Saudi Arabia**. "UAE" spelling (D3).
- ✅ 239mm guided rockets, 80–290 km, in service 2015, Poland's Homar-K: correct.

**#105 M142 HIMARS (id 57)**
- ❌ ✔ **Applied.** **Users:**
  - **Finland does not operate HIMARS.** It operates the tracked **M270**, which Wikipedia lists under the M270.
  - **Latvia** and **Lithuania** are listed by Wikipedia as **future** operators (ordered, deliveries due from about 2026–27). Check whether their first launchers have arrived before keeping them.
  - Add **Taiwan**. "UAE" spelling (D3).
- ✅ 94 km/h, GMLRS, 92 km, in service 2005: correct.

**#106 BM-30 Smerch (id 156)**
- ❌ ✔ **Applied.** **Users:** **Peru** is not on Wikipedia's operator list, so remove it. Add **Armenia, Libya, Venezuela**. "UAE" spelling (D3).
- ⚠️ **Duplicate id 156** (also used by Mi-28 and Rheinmetall Skyranger).
- ✅ 60 km/h, 12× 300mm, 90 km (9M55; 120 km for 9M542), in service 1989, 280 kg warhead, about 67 ha per salvo: correct.

**#107 2S19 Msta (id 58)**
- ❌ ✔ **Applied.** **Users:** **Belarus** is a former operator per Wikipedia. ⚠️ Belarus still shows 2S19s in some IISS editions, so check *The Military Balance* if you have access; otherwise follow Wikipedia. Add **Azerbaijan, Georgia, Venezuela, Ethiopia**.
- ✅ 60 km/h, 152mm 2A64, 29 km (base bleed), in service 1989: correct.
- ➕ **No fact** and **no recognition features.**

**#108 Tornado-S (id 59)**
- ❌ ✔ **Applied.** **Fact:** "replacing older Soviet-era BM-21, BM-27, and BM-30" is wrong. The **Tornado-S replaces the BM-30 Smerch**; the separate **Tornado-G** replaces the BM-21 Grad, and the Uragan-1M replaces the BM-27. Suggest "an upgraded successor to the BM-30 Smerch".
- ✏️ **In service** 2011 → Wikipedia **2014** (production began 2011).
- ✏️ **Max range** 90 km → **120 km** (9M542), with up to 200 km claimed for the 9M544. Since this is the guided successor, 120 km is the fairest figure.
- ✅ 90 km/h, 300mm, GLONASS-guided rockets, Russia only: correct.

**#109 TOS-1A Solntsepek (id 60)**
- ✏️ **Users:** add **Algeria, Armenia, Tajikistan**. Ukraine only uses captured vehicles, so leave it out.
- ✏️ **Max range** 6 km: the original TOS-1A rocket reaches 6 km, and newer rockets reach **10 km** *(Wikipedia)*. Suggest "6–10 km".
- ✏️ **Fact:** "vacuum" is a common simplification. Suggest "a powerful blast and overpressure wave that consumes oxygen".
- ✅ 60 km/h, 220mm thermobaric, in service 2001 (TOS-1A; TOS-1 1988), Azerbaijan/Iraq/Kazakhstan/Saudi Arabia/Syria: correct.

**#110 K9 Thunder (id 61)**
- ✏️ **Users** are incomplete (D1). Add **Australia** (AS9 Huntsman, in service 2025), **Egypt, Estonia, Finland**. Romania and Vietnam have ordered it (future).
- ✅ 67 km/h, 155mm L/52, 40 km (41 km base bleed HE), in service 1999, Turkey/Poland/India/Norway: correct.
- ➕ **No fact** and **no recognition features.**

**#111 Koksan (id 62)**
- ✏️ **Users:** add **Russia**. North Korea sent Koksans to Russia in 2024, and Wikipedia lists Russia as a current operator. Iraq and the UAE are former operators (correctly not listed).
- ✏️ **Name:** M-1978 is the original and M-1989 is the newer chassis. That's fine.
- ✅ 40 km/h (30–40), 170mm, 60 km with RAP, in service 1978: correct.
- ➕ **No fact** and **no recognition features.**

**#112 OTR-21 Tochka (id 63)**
- ❌ ✔ **Applied.** **Users:** **Belarus** and **Yemen** are former operators *(Wikipedia)*. Add **Azerbaijan, Bulgaria, North Korea, Syria**.
- ✏️ **In service** 1975 → Wikipedia **1976**.
- ✅ Mach 5.3 (1.8 km/s), 120 km (Tochka-U), nuclear/chemical/conventional warheads: correct.

**#113 L118 Light Gun (id 109)**
- ❌ ✔ **Applied.** **Users:**
  - **Australia retired its L118/L119 "Hamel" guns** (replaced by the M777; Wikipedia lists it as former). Remove it.
  - The **US** uses the **M119**, a licence-built derivative of the L119 (not the L118). Suggest keeping it, but say so in the fact.
  - Also contains "20+ countries" (D2). Add **Kenya, Morocco, Oman, Bahrain, Botswana, Malawi, Nepal**.
- ✏️ **In service** 1976 → Wikipedia **1974**.
- ⚠️ **Duplicate id 109** (also used by AH-1Z and Spike).
- ✅ 105mm, 17.2 km, towed: correct.

**#114 M777 Howitzer (id 110)**
- ✅ 155mm L/39, 30 km (40 km with Excalibur), in service 2005, 4.2 t, US/Australia/Canada/India/Saudi Arabia/Ukraine: correct.
- ✏️ **Fact:** "43% lighter than the M198" → about **42%** (7.15 t vs 4.2 t). Minor.
- ⚠️ **Colombia** has signed up but Wikipedia lists it under future operators. Low priority.
- ⚠️ **Origin:** "United States / United Kingdom" is fine (designed by BAE in the UK; final assembly in the US).

**#115 2A18 D-30 Howitzer (id 111)**
- ✏️ **Origin** "Russia" → **Soviet Union** *(Wikipedia)*. If the game uses present-day countries, "Russia" is acceptable; apply the same rule across all Soviet-era entries.
- ✏️ **Users** contains "60+ countries" (D2). Wikipedia's current list is very long, including Afghanistan, Algeria, Angola, Finland, Croatia, Estonia, Pakistan and Vietnam. Note that **Germany and Poland are former operators**.
- ✅ 122mm, 15.3 km (15.4 km; 21.9 km with RAP), in service 1960, 360° three-leg carriage: correct.

**#116 PCL-09 (id 112)**
- ✏️ **Max range** 18 km → Wikipedia **22 km** with a conventional round (27 km with RAP).
- ✅ 85 km/h, 122mm, in service 2009: correct.
- ⚠️ "300+ units in service" has no source on Wikipedia. Suggest dropping the number.

**#117 PLZ-05 (id 114)**
- ⚠️ **Duplicate id 114.**
- ✏️ **In service** 2008: Wikipedia gives no service date (production 2003–2025); SinoDefence and Army Recognition say about 2008. OK.
- ✅ 56 km/h, 155mm L/52, 50 km (ERFB-BB-RA): correct.

**#118 Raad-2 (id 115)**
- ❌ ✔ **Applied.** **In service** 2013 → Wikipedia **1997** (production 1997–present).
- ✏️ **Speed** "N/A" → **70 km/h** (it is self-propelled).
- ✅ 155mm HM44, 30 km, Iran: correct.

**#119 Archer (id 119)**
- ❌ ✔ **Applied.** **Users:** **Norway withdrew from Archer in Dec 2013** and never fielded it; it later bought the K9 VIDAR. Remove Norway. Add the **United Kingdom** (14 ex-Swedish Archers bought in 2023 as an interim replacement for AS90; Wikipedia lists the UK as current).
- ✏️ **Max range** 60 km is the Excalibur figure. Standard ERFB rounds reach about 40 km. Suggest "40 km (60 km with Excalibur)".
- ✅ 70 km/h, 155mm L/52, in service 2016 (Wikipedia: since 2016; IOC 2013): correct.

### Drones (block 1)

**#120 Bayraktar TB2 (id 64)**
- ✏️ **Users** are far too short (D1). Wikipedia lists more than 30 operators, notably **Qatar, Morocco, Ethiopia, Pakistan, Nigeria, Iraq, Kuwait, Japan, Romania, Croatia, UAE, Bangladesh, Turkmenistan, Kyrgyzstan, Somalia, Mali, Niger, Togo, Kenya, Albania, Kosovo**.
- ✅ 220 km/h, MAM-L/MAM-C, 150 km (line-of-sight datalink), in service 2014: correct.
- ➕ **No fact** and **no recognition features.**

**#121 MQ-1C Gray Eagle (id 65)**
- ✅ 310 km/h (167 kn), Hellfire (×4), in service 2009, US Army: correct.
- ✏️ **Range** 400 km: there is no clear official figure. Endurance (about 25 h) is the usual published spec. Acceptable.

**#122 MQ-9 Reaper (id 66)**
- ❌ ✔ **Applied.** **Users** are far too short (D1). Wikipedia's current operators also include **Belgium, Canada, Denmark, Germany, India, Japan, Morocco, Netherlands, Poland, Spain, Taiwan**. "UK" spelling (D3).
- ✅ 482 km/h, Hellfire/GBU-12, 1,850 km (1,000 nmi), in service May 2007: correct.
- ➕ **No fact** and **no recognition features.**

**#123 Shahed-136 (id 67)**
- ✏️ **Range** 2,000 km → Wikipedia **2,500 km** (the figure most sources quote; about 1,000 km for Russian Geran-2s with the larger 90 kg warhead). Suggest "2,000–2,500 km".
- ✏️ **Armament** "40kg warhead": the original is about 40–50 kg, and later Geran-2s about 90 kg. OK.
- ✅ 185 km/h, Iran/Russia (Geran-2), in service around 2021: correct.
- ➕ **No fact** and **no recognition features.**

**#124 Wing Loong II (id 68)**
- ✏️ **Users** are incomplete (D1). Add **Algeria, Bangladesh, Egypt, Libya (LNA, via UAE), Morocco, Nigeria, Somalia**. "UAE" spelling (D3).
- ⚠️ **Range** 4,000 km: Wikipedia gives no range. Manufacturer (AVIC) brochures quote about 1,500 km datalink radius with satellite control beyond that. Suggest changing to **endurance "32 hours"**, the figure AVIC widely publishes, or dropping it.
- ✅ 370 km/h, BA-7/YZ-212, in service 2017: correct.
- ➕ **No fact** and **no recognition features.**

**#125 Eleron-3SW (id 69)**
- ✅ 130 km/h, unarmed EO/IR, 25 km, 5.3 kg, about 100 min endurance, catapult launch / parachute recovery *(Enics manufacturer data; Wikipedia has no article)*: correct.
- ➕ No recognition features.

**#126 Orlan-10 (id 70)**
- ✏️ **Range** 600 km is the **ferry range**; the operating radius is about **110 km** *(Wikipedia)*. Suggest "110 km (datalink radius)".
- ✏️ **Users:** add **Armenia, Belarus, Venezuela** (and China per Wikipedia).
- ✅ 150 km/h, unarmed, in service 2010, about 16 h endurance: correct.

**#127 RQ-7B Shadow (id 177)** — **significant**
- ❌ ✔ **Applied.** **Status:** the **US Army retired the Shadow in 2024**, and **Australia** and **Romania** are former operators too *(Wikipedia; Defense One, Feb 2024)*.
  - Users should become **Turkey, Italy, Sweden**. Wikipedia's current list also shows a residual US entry, but the Army, the main user, has divested it.
  - Status → "Active – limited (retired by US Army 2024)".
  - The fact's "the US Army's primary tactical UAV" must change to the past tense.
  - Jordan isn't on Wikipedia's list, so remove it.
- ✏️ **Speed** 222 km/h ≈ 120 kn, but Wikipedia gives max **110 kn = 204 km/h**. **Range** 125 km vs Wikipedia **109.5 km**.

**#128 Ghost Bat (MQ-28) (id 71)** — **significant**
- ❌ ✔ **Applied.** **In service** 2021 is the **first flight** (27 Feb 2021). The MQ-28 is **still in flight test, with introduction planned for 2028** *(Wikipedia; Boeing)*. Suggest in service 2028 (planned), flag it `inServiceEstimated`, and set status "In development / testing". Check how the era medals treat future dates.
- ✏️ **Range** 3,700 km ≈ 2,000 nmi ✅.
- ✅ Mach 0.9, modular payload bay, Australia's first domestically designed combat aircraft in more than 50 years, AIM-120 live-fire test (Dec 2025): correct.

**#129 M4A1 Carbine (id 72)**
- ❌ ✔ **Applied.** **Users** "NATO allies, 80+ countries worldwide" are placeholders (D2). Replace with named countries; Wikipedia lists more than 60 (e.g. Argentina, Australia, Brazil, Colombia, Croatia, Czech Republic, Egypt, France, Georgia, Greece, India, Indonesia, Iraq, Israel, Italy, Japan, Jordan, Kenya, Kuwait, Lebanon, Malaysia, Morocco, New Zealand, Oman, Philippines, Poland, Saudi Arabia, Thailand, Ukraine, UK special forces).
- ✏️ **Speed** "N/A" → **700–970 rounds/min**.
- ✅ 5.56×45mm, 500 m (point target), in service 1994: correct.
- ➕ **No fact** and **no recognition features.**

### Assault rifles (block 2)

**#130 AK-74M (id 73)**
- ❌ ✔ **Applied.** **Users** "Former Soviet states" is a placeholder (D2). Replace it with named countries from Wikipedia's current list, e.g. **Armenia, Azerbaijan, Georgia, Kyrgyzstan, Tajikistan, Turkmenistan, Uzbekistan, Ukraine, Moldova**, plus Cuba, Egypt, Mongolia, Pakistan, Myanmar.
- ✏️ **Speed** "N/A" → **650 rounds/min**.
- ✏️ **Origin** "Russia": the AK-74 is Soviet and the AK-74M is Russian (1991). "Russia" is correct for the M.
- ✅ 5.45×39mm, 500 m, in service 1991: correct.
- ➕ **No fact** and **no recognition features.**

**#131 AK-203 (id 74)**
- ❌ ✔ **Applied.** **In service** 2019 is the year the Indo-Russian joint venture was founded. The **contract for 601,427 rifles was signed Dec 2021**, and the first Korwa-built rifles reached the Indian Army around **2023**; 35,000 were delivered by July 2024 and 48,000 by July 2025 *(Janes; Business Insider India; IRRPL statements)*. Suggest **2023**.
- ✏️ **Effective range** 800 m is the **sight setting**; effective range for 7.62×39mm AKs is about **400–500 m**. Suggest **"500 m"**.
- ✏️ **Speed** "N/A" → **700 rounds/min**.
- ✏️ **Fact:** "over 600,000" → "601,427 rifles"; the made-in-India version is named **'Sher'**.
- ⚠️ My title mapping fetched the AK-12 article by mistake, so the AK-203 was checked against Janes and IRRPL sources instead.

**#132 AK-47 (id 75)**
- ✏️ **Origin** "Russia" → **Soviet Union**, applying the D-30 rule (see #115) consistently.
- ❌ ✔ **Applied.** **Users** "100+ countries worldwide" is a placeholder (D2). Also, the **Soviet/Russian army replaced the AK-47 with the AK-74 in 1974** (Wikipedia: Soviet service 1949–1974). Russia as a front-line user is questionable, though reserve stocks exist.
- ✏️ **Speed** "N/A" → **600 rounds/min**.
- ⚠️ **Fact:** "initially wanted to build farm equipment" misstates the source. In later life Kalashnikov said he **wished** he had invented something to help farmers, such as a lawnmower; it wasn't his original plan. The "wounded in 1941 and heard soldiers' complaints" part is well documented. Suggest: *"Mikhail Kalashnikov began designing weapons while recovering from wounds suffered in 1941. He later said he would rather have invented something to help farmers — like a lawnmower."*
- ✅ 7.62×39mm, 350 m, in service 1949: correct.

**#133 Steyr AUG (id 76)**
- ❌ ✔ **Applied.** **Users:** **New Zealand** replaced the AUG with the LMT MARS-L in 2016–17 and is a former operator *(Wikipedia)*. **Australia** replaced the F88 with the EF88 (an AUG derivative), so it can stay. Contains "40+ countries" (D2).
- ✏️ **Speed** "N/A" → **680–750 rounds/min**.
- ✅ 5.56mm, 300 m, in service 1978, Ireland/Malaysia/Saudi Arabia: correct.

**#134 Type 88 (North Korea) (id 77)**
- ✏️ **Effective range** 440 m has no source (Wikipedia gives none); it's the AK-74's point-blank figure. Acceptable as an estimate. Wikipedia also lists **Zambia** as a user.
- ✅ 5.45×39mm, about 1988, North Korea: correct.
- ➕ **No fact** and **no recognition features.**

**#135 KH-2002 Khaybar (id 78)**
- ✏️ **Status:** production ran 2003–2012 and it is used "in limited numbers" *(Wikipedia)*. Suggest "Active – Limited Use".
- ✏️ **Speed** "N/A" → **800–850 rounds/min**.
- ✅ 5.56mm, 450 m, in service 2004: correct.
- ➕ **No fact** and **no recognition features.**

**#136 FN SCAR (id 79)**
- ✏️ **In service** 2004 → Wikipedia **2009** (first deployed by US SOCOM in 2009; production began 2004).
- ✏️ **Effective range** 600 m is the SCAR-H figure (SCAR-L 500 m). **Speed** → **550–650 rounds/min**.
- ✏️ **Origin:** Wikipedia gives "Belgium / United States" (FN Herstal; US SOCOM rifles made by FN America). Keep "Belgium" as the designer, or match the M27 decision.
- ✅ Users Belgium/US/France (special forces)/Japan/South Korea are plausible, but I couldn't verify them individually from Wikipedia's prose list. Low priority.

**#137 FAMAS (id 80)**
- ✏️ **Fact** "has been the standard issue service rifle … since 1978" → "**was** the standard French service rifle from 1978 until the HK416F began replacing it in 2017". The status "Being Replaced" is already right.
- ✏️ **Speed** "N/A" → **900–1,100 rounds/min**.
- ✏️ **Users:** add **Djibouti, Gabon, Lebanon, Ivory Coast, Ukraine** and others *(Wikipedia)*. "UAE" spelling (D3).
- ✅ 5.56mm, 300 m (F1), "Le Clairon": correct.

**#138 IWI Tavor (id 81)**
- ✏️ **Users:** Wikipedia lists 34 users. Add notable ones: **Azerbaijan, Brazil, Colombia, Georgia, Mexico, Philippines, Portugal, Turkey, Kenya, Nigeria**.
- ✏️ **Effective range** 500 m → Wikipedia **550 m**. **Speed** → **750–950 rounds/min**.
- ✅ 5.56mm, in service 2001, IDF standard, exported to more than 25 countries: correct.
- ➕ No recognition features.

**#139 SA80 (L85) (id 82)**
- ✏️ **In service** 1987 → Wikipedia **1985**.
- ✏️ **Users:** add **Ukraine** (donated), **Nepal, Bolivia, Mozambique, Papua New Guinea, Sierra Leone, Zimbabwe** *(Wikipedia)*.
- ✏️ **Speed** "N/A" → **610–775 rounds/min**.
- ✅ 5.56mm, 400 m: correct.

**#140 HK G36 (id 83)**
- ✏️ **Effective range** 800 m → Wikipedia **600 m**.
- ⚠️ **Users:** the **United Kingdom** uses the G36 only with **police** firearms units, not the armed forces. Remove it unless police use counts. Wikipedia says "40+ countries"; add **Lithuania, Latvia, Portugal, Mexico, Malaysia, Philippines**.
- ✏️ **Status:** Germany is replacing the G36 with the HK416A8 (designated **G95**) from 2024. Suggest "Active – Being Replaced (Germany)".
- ✏️ **Speed** "N/A" → **750 rounds/min**.
- ➕ **No fact** and **no recognition features.**

**#141 HK416 (id 116)**
- ⚠️ **Duplicate id 116** (also used by C-130 and SVD).
- ✏️ **In service** 2005 → Wikipedia **2004**. **Speed** → **850 rounds/min**.
- ✏️ **Users** contains "20+ countries" (D2).
- ✅ 5.56mm, Norway/France (HK416F)/Germany (G95)/Netherlands/Australia (special forces), Operation Neptune Spear (widely reported): correct.

**#142 FX-05 Xiuhcoatl (id 84)**
- ✏️ **Effective range** 800 m → Wikipedia **200–600 m** with sight adjustment. Suggest **600 m**.
- ✏️ **Speed** "N/A" → **720–850 rounds/min**.
- ✅ 5.56mm, in service 2008, "Fire Serpent", replaced the G3, G36-like appearance (HK's copying dispute was settled in 2007): correct.

**#143 Vektor R5 (id 117)**
- ✏️ **Users:** add **Burundi, Rwanda, Malawi, Lesotho, Eswatini, Republic of the Congo, Haiti** *(Wikipedia)*.
- ✏️ **Speed** "N/A" → **600–750 rounds/min**. In service 1980 is when the R4 was adopted; the R5 carbine followed shortly after. OK.
- ✅ 5.56mm, 500 m, Galil-derived, LM5 = semi-auto civilian version: correct.

### Vehicles (block 1)

**#144 Humvee (HMMWV) (id 85)**
- ✏️ **Users** contains "50+ countries" (D2). Wikipedia lists about 60, including **Canada, Colombia, Egypt, Greece, Mexico, Morocco, Philippines, Poland, Saudi Arabia, Taiwan, Ukraine**.
- ✏️ **Speed** 105 km/h: Wikipedia gives **113 km/h top speed** (89 km/h at max gross weight). Suggest **113 km/h**.
- ✅ 400 km (250–350 mi), in service 1985, about 281,000 built: correct.
- ➕ No recognition features.

**#145 Foxhound (id 86)**
- ✅ About 110 km/h (MoD: 70 mph ≈ 112 km/h; Wikipedia's 132 km/h looks wrong), optional 7.62mm GPMGs, 600 km (Army Recognition; Wikipedia says 500 km), in service 2012 (arrived in Afghanistan June 2012, replacing the Snatch Land Rover) *(gov.uk; army.mod.uk; Army Recognition)*: correct.

**#146 Jackal (id 87)**
- ✅ 130 km/h, HMG/GMG/GPMG, 800 km, in service 2007 (combat debut in Afghanistan 2008), designed by Supacat *(GlobalMilitary; Defense Industry Daily; Wikipedia "Jackal (vehicle)")*: correct.
- ➕ No recognition features.

**#147 Oshkosh M-ATV (id 88)**
- ✏️ **Users:** add **Bahrain, Iraq, Morocco, Poland, Uzbekistan** *(Wikipedia)*. "UAE" spelling (D3).
- ✅ 105 km/h (65 mph, electronically limited), M2/M240/Mk19, 510 km (320 mi), in service 2009, 370 hp, TAK-4 suspension: correct.
- ➕ No recognition features.

**#148 Bushmaster PMV (id 89)**
- ✏️ **In service** 1997 → Wikipedia **2004**. Production started in 1997, but the Australian Army took it into service in 2004 or later.
- ✏️ **Users:** add **Spain, UAE, Libya** *(Wikipedia; all small numbers)*.
- ✅ 100 km/h (governed), 800 km, Netherlands/UK/Japan/Ukraine/Indonesia/Jamaica/Fiji/New Zealand: correct.

**#149 BAE ACV (id 90)**
- ❌ ✔ **Applied.** **Armament** "30mm Cannon": the main **ACV-P** personnel variant carries a **remote weapon station with a 12.7mm M2 or 40mm Mk 19**. The **ACV-30** with the 30mm cannon is a later variant. Suggest "12.7mm/40mm RWS (30mm on ACV-30)", and fix the fact, which names the ACV-30 as the AAV7 replacement, to "the ACV family".
- ✏️ **Origin** "United States" → Wikipedia **"United States / Italy"** (based on the Iveco SuperAV and built by BAE Systems with Iveco).
- ✅ 105 km/h (65 mph), 520 km (325 mi), USMC initial operational capability Nov 2020, swims at 6 kn, carries 13 Marines: correct.

**#150 ZBD-04 (id 91)**
- ❌ ✔ **Applied.** **Fact:** "swim at speeds up to 30 km/h, making it one of the fastest amphibious IFVs" is **wrong for the ZBD-04**. Wikipedia gives **20 km/h** in water (ZBD-04) and 6–8 km/h (ZBD-04A). The fast-swimming vehicle is the **ZBD-05** amphibious assault vehicle. Suggest a new fact: *"The ZBD-04 pairs a 100mm low-pressure gun, which can fire anti-tank missiles, with a 30mm autocannon in the same turret, a layout borrowed from the Russian BMP-3."*
- ✏️ **Speed** 75 km/h is the ZBD-04A figure (ZBD-04: 65 km/h). **Range** 600 km → Wikipedia **500 km**.
- ✏️ **Armament** "30mm cannon" → "100mm gun + 30mm cannon".
- ✅ In service 2004 (Wikipedia's 1999 seems to refer to the earlier ZBD-97 name), China only: correct.

**#151 ZBL-08 (id 92)**
- ✏️ **Fact:** "over 1,000 units produced" is out of date. Wikipedia gives **6,150+** for the whole Type 08 family.
- ✏️ **Users:** add **Gabon, Nigeria, Thailand** *(Wikipedia)*.
- ✏️ **In service** 2009 → Wikipedia **2008**.
- ✅ 100 km/h, 30mm, 800 km, Venezuela: correct.

**#152 ZSD-89 (id 93)**
- ❌ ✔ **Applied.** **Armament** "73mm gun" is wrong. The ZSD-89 (Type 89) is an **APC armed with a 12.7mm QJC-88 heavy machine gun** *(Wikipedia)*. 73mm guns are a BMP-1 feature and don't belong to this vehicle.
- ✏️ **Type** "IFV" → **APC**. **In service** 1999 → production began **1990**, and the PLA adopted it around 1990.
- ✏️ **Users:** add **Myanmar**.
- ✅ 65 km/h (66), 500 km, amphibious: correct.
- ➕ **No fact.**

**#153 M2 Bradley (id 94)**
- ❌ ✔ **Applied.** **Fact:** "is amphibious … 7.2 km/h in water" is out of date. Only the **original M2 (and M2A1)** could swim, using a deployable flotation screen. The **heavier M2A2 and later versions can no longer swim** *(Wikipedia; Hunnicutt)*. Suggest: *"Early M2 Bradleys could swim at 7.2 km/h behind an inflatable flotation screen, but extra armour added from the M2A2 onwards made today's Bradleys too heavy to float."*
- ✏️ **Range** 400 km → Wikipedia **480 km** (300 mi).
- ✅ 66 km/h, 25mm M242 + TOW, in service 1981, Saudi Arabia/Croatia/Lebanon/Ukraine: correct.

**#154 Stryker ICV (id 95)**
- ✏️ **Origin** "United States" → Wikipedia **"Canada / United States"** (derived from the LAV III; built by General Dynamics Land Systems in both countries).
- ✏️ **Users:** add **Bulgaria** (deliveries 2024–25) and **Argentina** *(both in Wikipedia's current list)*.
- ✅ 100 km/h (60 mph), M2/Mk19 RWS, 500 km, in service 2002, named after two posthumous Medal of Honor recipients: correct.

**#155 Boxer (id 96)**
- ❌ ✔ **Applied.** **Users:** **Slovenia** pulled out of its Boxer purchase and is not an operator *(Wikipedia operator list)*. Add **Ukraine**.
- ✏️ **Origin** "Germany" → Wikipedia **"Germany / Netherlands"** (ARTEC joint venture; Dutch and German production).
- ✏️ **In service** 2009 → Wikipedia **2011** (production began 2009).
- ⚠️ **Armament** "30mm cannon" is only the Schakal / RCT30 and Australian Lance variants; the standard APC carries a 12.7mm or 40mm RWS. Suggest "12.7mm RWS to 30mm turret (by module)".
- ✅ 105 km/h, about 1,000 km (1,050), modular mission modules: correct.

**#156 B1 Centauro (id 154)**
- ✏️ **Speed** 105 km/h → Wikipedia **108 km/h**.
- ✏️ **Users:** add **Brazil** (Centauro II; Wikipedia current).
- ⚠️ **Duplicate id 154** (also used by K808).
- ✅ 105mm/52 OTO Melara, 800 km, in service 1991, TURMS fire control shared with Ariete, Spain/Jordan/Oman/Ukraine: correct.

**#157 VBCI (id 152)**
- ❌ ✔ **Applied.** **Users:** **Qatar never received the VBCI.** Its 2018 letter of intent for 490 vehicles never became a delivered contract, and Wikipedia lists France only as current. Remove Qatar.
- ⚠️ **Duplicate id 152** (also used by Trojan).
- ✅ 100 km/h, 25mm M811 + 7.62mm, 750 km, in service 2008, replaced the AMX-10P, aluminium hull with titanium appliqué: correct.

**#158 Borsuk (id 153)**
- ❌ ✔ **Applied.** **In service** 2023 → Wikipedia **2025** (first series vehicles from the first contract for 111; 2023 saw only prototype and pre-series vehicles).
- ✏️ **Range** 600 km → Wikipedia **550 km**.
- ⚠️ **Duplicate id 153.**
- ✅ 65 km/h (8 km/h in water), 30mm Mk44S + 2× Spike-LR, ZSSW-30 turret, replacing the BWP-1: correct.

**#159 K808 White Tiger (id 154)**
- ❌ ✔ **Applied.** **Users:** **Peru** has ordered it, but Wikipedia lists it as a future operator (with Chile). Remove it until deliveries are confirmed.
- ✏️ **In service** 2016 → Wikipedia **2018** (production started 2016).
- ⚠️ **Duplicate id 154.**
- ✅ 100 km/h (8 km/h in water), 12.7mm/40mm, 700 km, Hyundai Rotem, amphibious with waterjets: correct.

**#160 Patria AMV (id 155)**
- ✏️ **Users:** add **Slovakia** and **Sweden**. South Africa's Badger is a licence-built AMV derivative (Denel), so it's fine to keep. "UAE" spelling (D3).
- ⚠️ **Duplicate id 155.**
- ✅ 100 km/h, modular up to 105mm gun / 120mm NEMO-AMOS mortar, 800 km (600–850), in service 2004: correct.

**#161 Puma (id 97)**
- ✅ 70 km/h, 30mm MK30-2/ABM, 600 km, in service 2015, Germany only, modular protection levels A/C: correct.
- ➕ No recognition features.

**#162 CV90 (id 143)**
- ❌ ✔ **Applied.** **Origin** "Sweden / Czech Republic / Lithuania" is wrong. The CV90 is designed and built by **BAE Systems Hägglunds, Sweden**. The **Czech Republic and Lithuania** ordered it in 2024 and are **future operators**, and the Czech Republic should come off the users list for now. Suggest origin **"Sweden"**. If the CZ/LT lines were added because of local assembly agreements, that is not yet true of any delivered vehicle.
- ✏️ **In service** 1993 → Wikipedia **1994**.
- ✏️ **Range** 300 km is the off-road figure (320 km); on-road it is up to 900 km. Suggest "Up to 900 km (road)", or state that 320 km is off-road.
- ⚠️ **Duplicate id 143** (also used by F/A-18).
- ✅ 70 km/h, 30/35/40mm, Sweden/Norway/Finland/Denmark/Netherlands/Estonia/Switzerland/Slovakia/Ukraine: correct.

**#163 AJAX (id 98)**
- ❌ ✔ **Applied.** **Type** "IFV" → **Reconnaissance vehicle (tracked)**. Ajax is the reconnaissance variant and carries no infantry section.
- ⚠️ **Status:** the British Army declared **initial operating capability in Nov 2025**, but use was **paused shortly afterwards** following fresh crew noise and vibration injuries on exercise *(widely reported, Nov 2025)*. Check the current status before publishing; consider "Active – Troubled".
- ✏️ **Origin:** designed by General Dynamics (US parent) from the ASCOD and built at Merthyr Tydfil, Wales. "United Kingdom" is fine.
- ✅ 70 km/h, 40mm CTAS40, replacing CVR(T): correct.

**#164 FV510 Warrior (id 314)**
- ✏️ **In service** 1988 → Wikipedia **1987**. The fact says "since 1988" and needs the same change.
- ✅ 75 km/h, 30mm RARDEN, 660 km, UK/Kuwait, WCSP cancelled 2021, being withdrawn: correct.

**#165 Namer (id 99)**
- ✅ 60 km/h, 12.7mm Samson RCWS, 500 km, in service 2008, Merkava IV chassis. Wikipedia's 85.2 km/h looks wrong for a 60 t+ tracked vehicle; the Merkava 4 is about 64 km/h, so keep **60**.

**#166 Eitan (id 309)**
- ✅ 90 km/h, 12.7mm Samson RCWS, 1,000 km, in service May 2023, Israel: correct.
- ✏️ **Origin:** Wikipedia gives "Israel / United States" (some production at Oshkosh, US). The Eitan is Israeli-designed, so keeping "Israel" is fine.

**#167 BTR-82A (id 100)**
- ✅ 80 km/h, 30mm 2A72, 600 km, in service 2013 (BTR-82A accepted 2013), Russia/Kazakhstan/Belarus: correct.
- ✏️ **Users:** **Syria** received BTR-82As (seen from 2013); add it if you count pre-Dec 2024 Syria. Otherwise, OK. *(My mapping fetched the general BTR-80 article, whose operator list covers the whole BTR-80 family.)*

**#168 BMP-2 (id 101)**
- ✏️ **Origin** "Russia" → **Soviet Union** (same rule as #115).
- ✏️ **Users** are incomplete (D1). Add **Algeria, Armenia, Azerbaijan, Belarus, Czech Republic, Kazakhstan, Kuwait, Slovakia, Sri Lanka, Ukraine, Vietnam, Yemen** and others *(Wikipedia)*.
- ✅ 65 km/h, 30mm 2A42, 600 km, in service 1980, high-elevation gun: correct.

**#169 BMP-3 (id 102)**
- ✏️ **Origin** "Russia" → **Soviet Union** (in service 1987).
- ✏️ **Users:** add **Azerbaijan, Cyprus, Indonesia, Iraq, Turkmenistan, Venezuela** (and Ukraine, from captured stock). "UAE" spelling (D3).
- ✏️ **Speed** 70 → Wikipedia **72 km/h** (minor).
- ✅ 100mm 2A70 that fires 9M117 ATGMs, 600 km, in service 1987, South Korea (received as Soviet debt repayment): correct.

**#170 BTR-90 (id 103)**
- ✏️ **In service** 2004 → Wikipedia **2008** (production 2004–2011; only a small number built).
- ✅ 100 km/h, 30mm 2A42, 800 km, limited service, too costly: correct.

**#171 Otokar Tulpar (id 179)**
- ✏️ **In service** 2015 is the year of the **prototype reveal** (it was first shown at IDEF 2013). Since the status is "Prototype / Trials", set inService to the first-prototype year or flag it `inServiceEstimated` so it doesn't count as in service. Wikipedia lists a Turkish user, tagged "better source needed".
- ✅ 70 km/h, 30mm, 600 km, named after the mythical Turkic winged horse: correct.

**#172 Rakhsh (id 104)**
- ✏️ **Speed** 105 km/h → Wikipedia **80 km/h**.
- ✏️ **Users:** add **Sudan** *(Wikipedia)*.
- ⚠️ **Range** 700 km and in service 2011: Wikipedia gives neither. The 2011 unveiling is well reported (Iranian state media), so keep it. 700 km is unsourced. Low priority.
- ✅ 12.7mm, named after Rostam's horse: correct.

**#173 Boragh (id 105)**
- ✏️ **Range** 500 → Wikipedia **550 km**. **Users:** add **Sudan**.
- ✏️ **Fact:** the Boragh is based on the **Chinese Type 86 (a licence-built BMP-1)** and resembles the BMP-1. Suggest "based on the BMP-1 / Chinese Type 86".
- ✅ 65 km/h, 12.7mm, in service around 2000 (production 1997–): correct.

**#174 Type 05 (id 106)**
- ✏️ **Speed** 54 km/h → Wikipedia **65 km/h** on land (28–30 km/h on water).
- ⚠️ **Fact:** "the world's fastest amphibious armoured fighting vehicle" goes too far, because the US EFV was faster (about 46 km/h on water) but was cancelled. Suggest "**one of the fastest-swimming** armoured vehicles in service, planing at about 30 km/h on water".
- ✏️ **Users:** add **Venezuela** (VN-18) and **Thailand** (VN-16) *(Wikipedia)*.
- ✏️ **Name:** "Type 05" covers a family (ZBD-05 IFV, ZTD-05 assault gun). The 30mm armament matches the ZBD-05, so suggest "ZBD-05".
- ✅ 500 km, in service 2005: correct.

### Engineer, EW & support vehicles

*(Wikipedia has no standalone articles for several of these, so my mappings landed on the parent chassis article (T-72, BTR-60). Their operator lists cover the whole chassis family and don't apply. Where needed I've used Military-Today / Army Recognition / manufacturer data.)*

**#175 MTU-72 (id 107)**
- ✏️ **Origin** "Russia" → **Soviet Union**.
- ⚠️ **Users:** Poland fields its own BLG-67 and PMC-Leguan bridgelayers. I found no source for Polish MTU-72s, so remove Poland unless you have one.
- ✅ 60 km/h, 450 km, about 1974, T-72 chassis, 20 m bridge laid in about 3 minutes: correct.

**#176 TMM-6 (id 108)**
- ✏️ **Speed** 60 → Wikipedia **70 km/h** on road. **Range** 1,000 → **1,100 km**.
- ✅ In service 2000, Russia/Azerbaijan/Syria/Vietnam: correct.
- ➕ No recognition features.

**#177 BMR-3M Vepr (id 109)**
- ⚠️ **Duplicate id 109.**
- ✅ About 50–60 km/h, 12.7mm Kord, T-90 chassis, KMT-7 trawl, in service around 2010 *(Military-Today; Army Recognition)*: correct.

**#178 GMZ-3 (id 110)**
- ❌ ✔ **Applied.** **Armament** "14.5mm MG" → **7.62mm PKT** *(Wikipedia)*.
- ⚠️ **Users:** Armenia, Azerbaijan, Kyrgyzstan and Tajikistan aren't on Wikipedia's list, which shows Belarus, Kazakhstan, Moldova, Russia, Turkmenistan, Ukraine and Uzbekistan. Low priority.
- ⚠️ **Duplicate id 110.**
- ✅ 60 km/h, 500 km, 208 mines, 1984: correct.

**#179 Trojan AVRE (id 152)**
- ✅ 59 km/h, 7.62mm L94A1, 450 km, in service 2007, Challenger 2 chassis, Python rocket-propelled hose clearing a 7 m × 230 m lane *(army.mod.uk; Army Recognition)*: correct.
- ⚠️ **Duplicate id 152.**

**#180 Krasukha-2 (id 111)**
- ✏️ **Users:** Wikipedia's operator list (family-wide) also shows **Ethiopia, Libya, Serbia, Vietnam**. These exports are poorly documented, so I'd suggest keeping just **Russia**, and Algeria/Iran only if you have a source.
- ✅ 80 km/h, 250 km jamming range, in service 2014, aimed at AWACS radars: correct.

**#181 R-145BM "Chaika" (id 112)**
- ✅ 80 km/h, BTR-60 chassis, unarmed command post, 1964 *(Military-Today)*: correct.
- ✏️ **Range** "N/A" → **500 km** (BTR-60PB chassis, Foss).
- ⚠️ **Duplicate id 112.**

**#182 CZ Bren 2 (id 113)**
- ✏️ **Users:** Wikipedia lists 19. Add **Brazil, Philippines, Poland, Portugal, Mexico, Argentina, Vietnam, Kenya, Ghana, Moldova**.
- ✏️ **Speed** "N/A" → **850 rounds/min**.
- ✅ 5.56mm / 7.62×39mm, 500 m, in service 2016 (the CZ 805 predecessor dates from 2011), French GIGN: correct.
- ⚠️ **Duplicate id 113.**

### Small arms (block 3)

**#183 Daewoo K2 (id 114)**
- ⚠️ **Duplicate id 114** (three entries).
- ✏️ **Fact** "Adopted in 1984" vs in service **1985**: align them. Wikipedia gives service from 1985.
- ✏️ **Speed** → **700–900 rounds/min**. **Users:** add **Ecuador, Fiji, Lebanon, Mexico, Nepal, Senegal, Thailand** *(Wikipedia)*.
- ✅ 5.56mm, 500–600 m: correct.

**#184 Sako TRG M10 (id 115)**
- ✅ Users check out: Estonia (order 2023), Poland (150 ordered 2016), Canada (C21), Finland and Sweden *(Wikipedia; Defence News)*. In service 2011 (production start), .338/.300/7.62, 1,500 m: correct.
- ⚠️ **Duplicate id 115.**

**#185 SVD Dragunov (id 116)**
- ❌ ✔ **Applied.** **Fact:** "over 7 million units have been produced" has **no source**, and it's implausible for a specialist marksman rifle (Wikipedia gives no production total). Remove it.
- ✏️ **Origin** "Russia" → **Soviet Union**. **Users** contains "50+ countries" (D2).
- ✅ 7.62×54mmR, 800 m, 1963, Yevgeny Dragunov, semi-automatic designated marksman rifle: correct.
- ⚠️ **Duplicate id 116.**

**#186 McMillan TAC-50 (id 117)**
- ❌ ✔ **Applied.** **Fact:** "The current #4 record stands at 3,540 meters" is confused. The 3,540 m shot (JTF2, Iraq 2017) is the **current Guinness World Record** for longest confirmed sniper kill. A **Ukrainian claim of 3,800 m (Nov 2023)** has been widely reported but is not recognised by Guinness *(Guinness World Records; Wikipedia "Longest recorded sniper kills")*. Suggest: *"Canadian JTF2 snipers using the TAC-50 (C15) hold three of the longest confirmed sniper kills, including the Guinness record of 3,540 m set in Iraq in 2017."*
- ✏️ **Users:** add **Georgia, Jordan, South Africa** *(Wikipedia)*.
- ✅ .50 BMG, 1,800 m, 2000: correct.
- ⚠️ **Duplicate id 117.**

**#187 L115A3 (AWM) (id 118)**
- ✅ .338 Lapua, 1,500 m, in service 2008, Craig Harrison's 2,475 m shot (Nov 2009) stood as the confirmed record until 2017: correct.
- ⚠️ **Users** Netherlands/Germany/Poland/Malaysia/New Zealand operate **other AWM variants** (e.g. the German G22), not the British-designated "L115A3". Suggest renaming the entry "Accuracy International AWM (L115A3)", or keeping only the UK.
- ⚠️ **Duplicate id 118.**

**#188 FGM-148 Javelin (id 119)**
- ✏️ **Users** contains "20+ countries" (D2). Wikipedia lists 28, including **Albania, Bahrain, Croatia, Czechia, Egypt, Georgia, Indonesia, Ireland, Jordan, Lithuania, New Zealand, Norway, Oman, Qatar, Saudi Arabia, Taiwan, Turkey, Tunisia, UAE**.
- ✅ 140 m/s, tandem HEAT, 4,000 m (lightweight CLU), in service 1996, 150 m top-attack apex, soft launch: correct.
- ⚠️ **Duplicate id 119.**

**#189 RPG-7 (id 301)**
- ✏️ **Origin** "Russia" → **Soviet Union**. **Users** contains "Over 40 countries"; Wikipedia's list has more than 100.
- ✅ 115 m/s launch (300 m/s in flight), HEAT/tandem, about 500 m (330 m vs moving targets with PG-7V; 700 m OG-7V), 1961, more than 9 million produced: correct.

### Special-mission aircraft & ships

**#190 EA-18G Growler (id 120)**
- ✏️ **Speed** Mach 1.6 → Wikipedia **Mach 1.8** (at 40,000 ft).
- ⚠️ **Duplicate id 120.**
- ✅ AGM-88 HARM + AIM-120, 722 km combat radius (390 nmi), in service Sept 2009, US/Australia: correct.

**#191 C-5M Super Galaxy (id 145)**
- ✏️ **"ferryRange" 8,897 km** is the range **with a 120,000 lb payload** (4,800 nmi). True ferry range is 7,000 nmi ≈ **12,960 km** (D8).
- ✏️ **Speed** Mach 0.77 is the cruise speed (max 0.79). OK.
- ✅ C-5M in service 2014 (RERP initial operating capability; the C-5 entered service in 1970), US only: correct.
- ⚠️ **Duplicate id 145.**

**#192 A-50 Mainstay (id 122)**
- ✏️ **In service** 1984 → Wikipedia **1985**.
- ✏️ **Range** 5,000 km vs Wikipedia **7,500 km**. Suggest 7,500 km (max).
- ✏️ **Users:** **India** operates the **A-50EI "Phalcon"**, an Il-76 with an Israeli EL/W-2090 radar. That's a different system, but listing India is acceptable as an A-50 airframe user.
- ✏️ **Fact** addition (optional, well sourced): Ukraine shot down two A-50s in Jan–Feb 2024 and damaged another on the ground in 2023.
- ✅ 800 km/h, 9 m rotodome, Il-76 base: correct.
- ⚠️ **Duplicate id 122.**

**#193 Boeing E-3 Sentry (id 123)**
- ✏️ **Users:** "NATO" is a multinational force (NATO AEW&C Force, Geilenkirchen) and stands out next to country names (D2). Keep it only if you want the quiz to treat it as a country; otherwise move it to the fact. The **UK retired its E-3D in 2021** (correctly not listed).
- ✏️ **Range** 9,250 km vs Wikipedia **7,400 km** (4,000 nmi).
- ✅ 854 km/h (461 kn), in service March 1977, 9.1 m rotodome, one rotation every 10 s, France/Saudi Arabia/Chile: correct.
- ⚠️ **Duplicate id 123.**

**#194 KJ-2000 (id 124)**
- ✏️ **Speed** 900 → Wikipedia **850 km/h**. **Range** 5,000 → **5,500 km**.
- ✅ About 2007, China, fixed radome with three AESA arrays: correct.
- ⚠️ **Duplicate id 124.**

**#195 E-2 Hawkeye (id 150)**
- ✅ 650 km/h (350 kn), 2,708 km ferry (1,462 nmi), in service Jan 1964, US/France/Japan/Egypt/Taiwan/Mexico. Israel and Singapore are former operators and correctly not listed.
- ⚠️ **Duplicate id 150.**

**#196 USS Zumwalt (id 125)** — **significant**
- ❌ ✔ **Applied.** **Armament** "Hypersonic missiles" is **not yet operational**. The two 155mm Advanced Gun Systems were removed and replaced with **Conventional Prompt Strike** tubes (conversion finished at HII Pascagoula in **Dec 2026**). The **first at-sea CPS test firing is planned for 2027** *(USNI News Jan 2026; GAO-26-107974; Naval News Dec 2026)*. Suggest: "80 Mk 57 VLS cells (CPS hypersonic launchers being integrated)".
- ⚠️ **Status:** the ship has spent 2023–26 in the shipyard. "Active" is technically right (still commissioned) but could note "in modernisation".
- ✏️ **Speed** 30 kn → Wikipedia **33.5 kn**. Fact: "the most technologically advanced surface combatant ever built" is subjective. Suggest "one of the most technologically advanced".
- ✅ In service 2016, tumblehome hull, 78 MW Integrated Power System: correct.
- ⚠️ **Duplicate id 125.**

**#197 Zubr-class LCAC (id 140)**
- ⚠️ **Users:** **Greece**'s four Zubrs have been reported as **non-operational / laid up** since the late 2010s because of maintenance problems. Check this before keeping Greece. China bought four (built in Ukraine and China).
- ✅ 63 kn, 2× AK-630 + 2× 140mm 22-tube rocket launchers, 560 km (300 nmi at 55 kn), 1986, world's largest military hovercraft, 3 MBTs or 140 troops: correct.

### Pistols

**#198 Glock 17 (id 126)**
- ✅ 9×19mm, 50 m, in service 1982 (Austrian Army P80), first *commercially successful* polymer-frame pistol (the HK VP70 came first, but sold poorly), UK L131A1, France (2020): correct.
- ✏️ **Speed** "N/A": semi-automatic only. Leave as is.
- ⚠️ **Duplicate id 126.**

**#199 Makarov PM (id 127)**
- ❌ ✔ **Applied.** **Users:**
  - **East Germany** no longer exists, so remove it.
  - **Poland** and the **Czech Republic** used their own designs (P-64 and the CZ 82/CZ 50), not the Makarov as a standard sidearm. Remove them; neither is on Wikipedia's list.
  - **North Korea** is a former operator per Wikipedia.
  - Add **Belarus, Kazakhstan, Georgia, Armenia, Cuba, Mongolia**.
- ✏️ **Origin** "Russia" → **Soviet Union**.
- ✅ 9×18mm, 50 m, 1951, replaced from 2003 by the MP-443 Grach: correct.
- ⚠️ **Duplicate id 127.**

**#200 SIG Sauer P320 (id 128)**
- ✏️ **Origin** "United States": Wikipedia gives "United States / Germany / Switzerland" (designed by SIG Sauer Inc. in New Hampshire, US). Keeping "United States" is reasonable.
- ✅ 9mm, in service 2017 as the M17/M18 (the commercial P320 dates from 2014), replaced the M9 after 32 years: correct.
- ⚠️ **Duplicate id 128.**

**#201 QSZ-92 (id 129)**
- ✏️ **Users:** add **Iraq, South Sudan** *(Wikipedia)*. Hong Kong is a territory (PLA garrison and police). OK, but it doesn't fit a list of countries.
- ✅ 9mm / 5.8×21mm, 50 m, 1998, rotating-barrel lock: correct.
- ⚠️ **Duplicate id 129.**

**#202 A-29 Super Tucano (id 130)**
- ⚠️ **Users:** **Afghanistan**'s A-29s were flown to Uzbekistan in Aug 2021 or captured by the Taliban, and are mostly unserviceable. Suggest removing it.
- ✏️ **Users:** add **Chile, Ecuador, Ghana, Honduras, Mali, Mauritania, Paraguay, Uruguay, Angola, Burkina Faso, Panama, Turkmenistan** *(Wikipedia)*.
- ✏️ **Speed** 593 → Wikipedia **590 km/h** (minor).
- ✅ 2× 12.7mm, 1,550 kg, 550 km combat radius, 2003: correct.
- ⚠️ **Duplicate id 130.**

**#203 Beretta 92 (id 131)**
- ✅ 9mm, 50 m, 1976, US M9 1985–2017, replaced the M1911, about 600,000 M9s: correct.
- ⚠️ **Duplicate id 131.**

### Helicopters (block 2)

**#204 Ka-52 Alligator (id 132)**
- ✏️ **Speed** 300 → Wikipedia **315 km/h** max (270 cruise). **Range** 460 → **545 km** (combat range 470 km).
- ✅ 30mm 2A42, Vikhr ATGMs, rockets, in service 2011 (Wikipedia's 1995 is the Ka-50), Russia/Egypt: correct.

**#205 AH-1Z Viper (id 156)**
- ✏️ **Speed** 411 km/h is the **never-exceed speed** (222 kn). The usual quoted figure is **cruise 296 km/h** (160 kn). Use one consistently with the other helicopters (most entries give max/cruise, not Vne).
- ✅ M197 20mm, Hellfire, AIM-9, 231 km combat radius (125 nmi), in service Sept 2010, US/Bahrain/Czech Republic: correct. Nigeria is a future operator and correctly not listed.
- ⚠️ **Duplicate id 156.**

**#206 Leonardo M-346 Master (id 157)**
- ❌ ✔ **Applied.** **Speed** Mach 1.2 → Wikipedia **Mach 0.95** max level speed (1,090 km/h). It is a transonic trainer; Mach 1.2 is not a published figure.
- ❌ ✔ **Applied.** **Users:** **Egypt** isn't an M-346 operator (not on Wikipedia's list), so remove it. **Nigeria** is listed as a future operator (M-346FA ordered). Add **Turkmenistan**.
- ⚠️ **In service** 2010 vs Wikipedia's "September 2015" introduction. The first deliveries (Italy, Singapore) were around **2011–12**. Suggest **2012**.
- ✅ 1,925 km range, Embedded Tactical Training System: correct.

**#207 AC-130 (id 158)**
- ✅ 671 km/h (669), 30mm GAU-23 + 105mm + SDB + Griffin, in service 2017 (AC-130J; earlier AC-130 variants from 1968), US: correct.
- ✏️ "ferryRange 4,828 km" (3,000 mi) is the normal **range**, not ferry range (D8).

**#208 SR-25 (id 159)**
- ⚠️ **Users:** Wikipedia's current list is **Australia, Philippines, United States**. The IDF did use the SR-25 / Mk 11, but I couldn't verify **Poland, Thailand or Turkey**. Suggest removing those three unless you have sources, and adding the **Philippines**.
- ✅ 7.62mm, 800 m, about 1990, Eugene Stoner design: correct.
- ➕ No recognition features.

**#209 MP5 (id 133)**
- ✏️ **Speed** "N/A" → **800 rounds/min**.
- ✏️ **Origin:** Wikipedia gives **West Germany** (1966). "Germany" is fine if you use present-day names, but decide the rule once for Soviet Union / West Germany together.
- ✅ 9mm, 200 m, 1966, roller-delayed blowback, SAS / 1980 Iranian Embassy siege: correct. Users plausible.

**#210 Mirage 2000D (id 134)** — **significant**
- ❌ ✔ **Applied.** **Users:** the **Mirage 2000D is flown only by France**. Egypt (2000EM/BM), Greece (2000EG/-5 Mk2), India (2000H/I), Peru (2000P), Taiwan (2000-5EI) and the UAE (2000-9) all operate **other Mirage 2000 variants** *(Wikipedia: "Status: Active (2000D only)", primary user French Air and Space Force; 86 2000Ds built)*. Either set users to **France** (and, from 2024–25, **Ukraine**, which has received ex-French Mirage 2000-5Fs, not 2000Ds), or rename the entry "Mirage 2000" and change the specs and fact to the family.
- ✅ Mach 1.4 (low level), SCALP/GBU-12/MICA, 1,480 km combat range, in service 1993–95, developed from the 2000N: correct.

**#211 Type 96 (id 135)**
- ✏️ **Users:** add **Tanzania** *(Wikipedia)*.
- ✅ 65 km/h (Type 96B: 74), 125mm, 400 km, 1997, Sudan: correct.

**#212 K1 (id 180)**
- ⚠️ **Fact:** the "Baby Abrams" nickname has no source (it isn't in Wikipedia). Suggest dropping it, keeping the General Dynamics / Abrams-inspired design point, and adding the well-documented **hydropneumatic suspension that lets it "kneel" and tilt**, useful in Korea's hilly terrain.
- ✅ 65 km/h, 105mm M68A1 (the K1A1/A2 have 120mm), 500 km, 1987: correct.

**#213 Type 90 (id 181)**
- ✅ 70 km/h, 120mm L/44 with autoloader, 350 km, in service 1990, Japan, 341 built: correct.

**#214 T-90A (id 182)**
- ⚠️ **Users:** India (T-90S "Bhishma"), Algeria (T-90SA) and the others listed operate **export T-90S/SA/MS**, not the Russian T-90A. Either rename the entry "T-90" or note the variants. If you go with "T-90", add **Armenia, Azerbaijan, Iraq, Myanmar, Turkmenistan, Uganda, Vietnam** *(Wikipedia)*.
- ✏️ **In service** 1992 is when the original T-90 entered service; the T-90A dates from **2004**. Match the year to the name.
- ✅ 60 km/h, 125mm 2A46M, 550 km, T-72 hull with a T-80U-derived fire control system, Shtora-1 (a soft-kill electro-optical jammer, often called an APS): correct.

**#215 AKM (id 136)**
- ✏️ **Origin** "Russia" → **Soviet Union**.
- ✏️ **Effective range** 350 m → Wikipedia **300 m** (some sources give 350 m; minor). **Speed** "N/A" → **600 rounds/min**.
- ✅ 7.62×39mm, 1959, stamped receiver about 1 kg lighter, about 10.3 million built, slanted muzzle compensator: correct.

**#216 M16 (id 137)**
- ❌ ✔ **Applied.** **Users:**
  - **Australia** replaced the M16A1 with the F88 Austeyr in the late 1980s, so it's a former front-line user.
  - **Canada** uses the **C7**, a licence-built derivative (Colt Canada). Note it as such.
  - **Israel** and **South Korea** now use the Tavor/M4 and the K2 as standard; the M16 is reserve-only there.
  - Suggest dropping Australia, keeping the others with a note, and adding the **Philippines** and **Thailand** (already listed).
- ✏️ **Fact:** "served American forces for over 50 years": the **USMC replaced the M16A4 with the M4** as its standard rifle in 2015–16, and the Army had already switched to the M4. Change to "served as the standard US rifle from the Vietnam War until the 2010s".
- ✏️ **Speed** "N/A" → **700–950 rounds/min**.
- ✅ 5.56mm, 550 m, 1964, Eugene Stoner, about 8 million built: correct.

**#217 Benelli M4 (id 138)**
- ✏️ **Users:** add **Australia, Belgium, France, Denmark, Ireland, Malaysia, Georgia, Ukraine** *(Wikipedia)*. Italy isn't on Wikipedia's list, but Italian forces do use Benelli shotguns, so keeping it is OK.
- ✅ 12 gauge, about 50 m, 1999, M1014 / L128A1, ARGO gas system: correct.

**#218 9M133 Kornet-EM (id 118)**
- ✏️ **Speed** "N/A": the missile flies at about **300 m/s** (Rosoboronexport brochure; Army Recognition). Use that, or keep N/A.
- ✏️ **Max range** 10 km is the **HE** round; the anti-tank round reaches **8 km** *(Wikipedia)*. Suggest "8 km (AT) / 10 km (HE)".
- ✏️ **Users** contains "20+ countries" (D2). Wikipedia lists about 30. Note that most Kornet users have the *basic* Kornet-E, not the EM.
- ⚠️ **Duplicate id 118.**
- ✅ Laser beam-riding SACLOS, about 1,300mm penetration after ERA, in service 2012 (EM): correct.

**#219 Sigma 155 (Ro'em) (id 142)**
- ❌ ✔ **Applied.** **Users** "Asia-Pacific (undisclosed)" is a placeholder and breaks the quiz. Remove it.
- ✏️ **In service** 2024: the **first operational firing** by IDF gunners was June 2024, but the **formal handover and induction** was **late Dec 2025**, with first combat use against Hezbollah in Apr 2026 *(Wikipedia; Defense News 29 Dec 2025; Ynet; Washington Times Apr 2026)*. Suggest **2025**.
- ✅ 155mm L/52, about 40 km, Oshkosh 10×10, crew of 3, replacing the M109: correct.
- ➕ No recognition features.

**#220 ZALA Lancet-3 (id 160)**
- ✏️ **In service** 2019 → Wikipedia **2020** (first combat use in Syria; unveiled 2019).
- ✏️ **Speed** 80–110 km/h is the cruise speed; it dives at about **300 km/h**. Suggest "110 km/h (300 km/h dive)".
- ✅ 3 kg HE (Lancet-3; later versions carry about 5 kg), 40 km, Russia: correct.

**#221 Aérospatiale Gazelle (id 161)**: corrected earlier in this session.
- ✏️ **Origin** "United Kingdom / France": as with the Puma (#53), Wikipedia gives **France**, with Westland as co-producer. Decide the rule once.
- ✏️ **Users:** Wikipedia also lists **Bosnia & Herzegovina, Cameroon, Rwanda, Tunisia, Malawi, Burundi, Angola, Niger, Eswatini, CAR**. The **UK retired its last Gazelles in 2023** (correctly not listed).
- ✅ 310 km/h, HOT + 20mm GIAT M621 pod (French SA342M), 670 km, 1973, first helicopter with a fenestron: correct.

**#222 MH-6 Little Bird (id 176)**
- ✅ 282 km/h (152 kn), M134 / Hydra 70, 430 km (232 nmi), 1980, flown by the 160th SOAR: correct.
- ⚠️ **Users:** Wikipedia also lists South Korea and Thailand, but they fly other MD 500 / AH-6 derivatives, so keeping **United States only** is correct for "MH-6".

**#223 L129A1 Sharpshooter (id 162)**
- ⚠️ **Users:** **New Zealand** uses the **LMT MARS-H** as its designated marksman rifle, a related LMT design but not the British L129A1. Suggest **UK only**.
- ✏️ **In service** 2010: Wikipedia says **Oct 2009** (urgent operational requirement for Afghanistan). Minor.
- ✅ 7.62mm, 800 m, LMT (US): correct.

**#224 Tupolev Tu-160 (id 163)**
- ✏️ **Origin** "Russia" → **Soviet Union** (in service 1987).
- ✏️ **Fact:** "world's largest and heaviest combat aircraft" → "the largest and heaviest **supersonic** combat aircraft ever built". The qualifier is standard; the Tu-160 is not larger than every combat aircraft by every measure.
- ✅ Mach 2.05, Kh-55/Kh-101, 12,300 km, "White Swan": correct.

**#225 Tupolev Tu-95 (id 164)**
- ✏️ **Origin** "Russia" → **Soviet Union** (1956).
- ✅ 925 km/h, Kh-55/101, 15,000 km, 1956: correct.

**#226 WZ523 (id 112)**
- ✏️ **Users:** add **Chad, Ethiopia, Sudan** *(Wikipedia)*.
- ⚠️ **Duplicate id 112.**
- ✅ 85 km/h, 12.7mm, 600 km, 1984, amphibious with waterjets: correct.

**#227 Panzerhaubitze 2000 (id 165)**
- ✏️ **Speed** 60 → Wikipedia **67 km/h** on road.
- ✅ 155mm L52, 40 km (base bleed; 54 km V-LAP), 1998, MRSI with up to 5 rounds, operators all correct.

**#228 M113 (id 166)**
- ✏️ **Users** contains "50+ countries" (D2). **Italy** and **New Zealand** are former operators *(Wikipedia)*; neither is listed in the app, which is correct.
- ✅ 67 km/h, M2, 480 km, 1960, about 80,000 built, aluminium hull, "Green Dragon": correct.

**#229 BM-21 Grad (id 167)**
- ✏️ **Origin** "Russia" → **Soviet Union**. **Users** contains "50+ countries" (D2).
- ✏️ **Max range** 40 km: the standard 9M22U reaches 20.4 km; 40 km needs the extended-range 9M521, and Wikipedia gives a range of **0.5–52 km** across rocket types. Suggest "20–40 km".
- ✅ 75 km/h, 122mm × 40, 1963, 18 launchers × 40 = 720 rockets in about 20 s: correct.

**#230 Flakpanzer Gepard (id 168)** — **significant**
- ❌ ✔ **Applied.** **Users:** **Germany** retired the Gepard in 2010–12. **Jordan** and **Qatar** sold or returned theirs, and the stock went to **Ukraine**. Wikipedia's **current** operators are **Brazil, Romania, Ukraine** only; Belgium, Chile, Germany, Jordan, the Netherlands and Qatar are former operators. Set users to **Brazil, Romania, Ukraine**.
- ✏️ **Status:** "Active" is still correct (Ukraine, Brazil, Romania).
- ✏️ **Origin:** Wikipedia gives "Switzerland / West Germany" (Oerlikon guns and turret; Krauss-Maffei and the Leopard 1 hull). "Germany" is fine.
- ✅ 65 km/h, 2× 35mm Oerlikon, 5.5 km, 1976, effective against Shahed drones in Ukraine: correct.

**#231 FIM-92 Stinger (id 178)**
- ✏️ **Speed** Mach 2.54: Wikipedia gives **745 m/s ≈ Mach 2.2**, though Raytheon and some references quote Mach 2.54. Suggest **Mach 2.2**.
- ✏️ **Users** "NATO allies, 29+ countries" are placeholders (D2). Wikipedia lists about 40, including **Australia, Denmark, Egypt, Finland, France, Germany, Greece, India, Israel, Italy, Japan, South Korea, Netherlands, Norway, Pakistan, Qatar, Saudi Arabia, Turkey, UK**.
- ✅ 3 kg HE, 4.8 km, 1981, Afghan mujahideen in the 1980s: correct.

**#232 Type 075 LHD (id 169)**
- ❌ ✔ **Applied.** **Armament** "H/PJ-11 30mm CIWS" → Wikipedia (Kennedy & Caldwell, CMSI 2022) gives **2× H/PJ-14 30mm CIWS** + 2× HQ-10.
- ✏️ **Fact:**
  - "can simultaneously operate up to 30 helicopters": it **carries** about 28–30 helicopters but has **six** deck landing spots.
  - "Three vessels were built … between 2018 and 2024": Wikipedia now lists **4 active**.
  - Suggest: *"China's first LHD carries around 30 helicopters and has six deck spots. Four were commissioned in just a few years, a pace that surprised Western analysts."*
- ⚠️ **Range** 6,000 nmi and speed 23 kn appear in many sources (Naval News, GlobalSecurity), but Wikipedia gives no figure. Keep them as estimates.
- ✅ In service 2021: correct.

**#233 Ohio-class SSBN (id 170)**
- ✏️ **Speed** 25 kn is the "reported" figure; the official figure is **20+ kn** submerged. Suggest "20+ knots (submerged)".
- ✏️ **Armament:** the "20× Trident II D5" applies to the 14 SSBNs. Four boats were converted to SSGNs carrying 154 Tomahawks; optionally mention this in a fact.
- ✅ 1981, US, nuclear: correct.

**#234 Astute-class Submarine (id 171)**
- ✅ 30 kn submerged, 6× 533mm (Spearfish/Tomahawk, 38 weapons), nuclear, 2010, PWR2 never refuelled, makes its own oxygen and water: correct.

**#235 Arleigh Burke-class Destroyer (id 172)**
- ❌ ✔ **Applied.** **Fact:** "these ships were the first U.S. Navy vessels to be designed specifically to combat … Soviet anti-ship missile raids" is wrong. The **Ticonderoga-class cruisers (1983)** were the first Aegis ships. Suggest: *"…built around the Aegis Combat System first fielded on the Ticonderoga-class cruisers, and designed to defeat massed Soviet anti-ship missile raids."*
- ✅ 30+ kn (31+), 90–96 Mk 41 cells, 5-inch Mk 45, CIWS, 4,400 nmi at 20 kn, 1991, longest-running US destroyer programme (76+ ships): correct.

**#236 Type 052D Destroyer (id 173)**
- ✅ 30 kn, 64 universal VLS cells, 130mm gun, CIWS, 4,500 nmi, March 2014, "Chinese Aegis", first Chinese destroyer with universal VLS, about 35 active: correct.

**#237 Slava-class Cruiser (id 174)**
- ✏️ **Range** 10,000 nmi → Wikipedia **6,800 nmi at 18 kn**. (7,500 nmi at 15 kn also appears in some references; 10,000 is too high.)
- ✏️ **Origin** "Russia" → **Soviet Union** (1982).
- ✅ 32 kn, 16× P-1000 Vulkan, 64× S-300F, twin 130mm, 2 active (Marshal Ustinov, Varyag), Moskva sunk by Neptune missiles in April 2022: correct.

**#238 Visby-class Corvette (id 175)**
- ❌ ✔ **Applied.** **In service** 2002 → Wikipedia **2009**. The lead ship was *delivered* in 2002 for trials, but the class was first commissioned in Dec 2009, with full operational capability around 2015.
- ✏️ **Fact:** "the first vessel in the world to feature fully operational stealth technology" is too absolute. Earlier ships used stealth shaping (e.g. the La Fayette-class, 1996). Suggest "one of the first warships designed from the keel up for stealth, with a carbon-fibre hull that is almost non-magnetic".
- ✅ 35+ kn, 57mm Bofors, 8× RBS15, 400mm torpedoes, 2,500 nmi, 5 ships: correct.

**#239 Type 08 (id 200)** — ⚠️ **Duplicate entry.** This is the same vehicle family as **#151 ZBL-08** (id 92), which has the same specs (100 km/h, 800 km) and overlapping users. Players could see two near-identical questions. Suggest merging, or making this entry specifically the **ZTL-11 assault gun** (105mm) with its own image.
- ✏️ **Users:** add **Gabon** *(Wikipedia)*.
- ✅ Specs match Wikipedia.

**#240 LAV VI (id 201)**
- ✏️ **In service** 2015 → Wikipedia **2016**.
- ✏️ **Users:** add **Ukraine** (Canada donated LAV 6 ACSVs from 2023). Qatar has ordered it (future).
- ✅ 100 km/h, 25mm M242, 600 km, Double-V hull: correct.

**#241 GQL-111 (id 202)**
- ⚠️ **No English Wikipedia article**, and I found no reliable open source for the specs (90 km/h, 800 km), the **Peru** user, or the "15-metre segment in under 10 minutes" claim. Treat the entry as **unverified**: keep it only if you have a source, or cut the users to China and soften the fact.
- ➕ No recognition features.

**#242 Pilatus PC-21 (id 203)**
- ❌ ✔ **Applied.** **Users:** **India** flies the **PC-7 Mk II**, not the PC-21, so remove it. Add **Canada** and the **United Kingdom** (both in Wikipedia's current list; the UK's Texan T1 replacement is also proceeding). "United Arab Emirates" is fine.
- ✅ 685 km/h, 5 hardpoints, 1,330 km, introduced April 2008: correct.

**#243 SAR 21 (id 204)**
- ⚠️ **Users:** **Bahrain** isn't on Wikipedia's list, so remove it unless you have a source. Add **Botswana, Indonesia, Morocco, Peru, Thailand, Sri Lanka**.
- ✏️ **Speed** "N/A" → **450–650 rounds/min**.
- ✅ 5.56mm, 460 m (M193), 1999, Kevlar cheek plate: correct.

**#244 Naval Strike Missile (id 205)**
- ❌ ✔ **Applied.** **Users:** **Malaysia, Germany, Romania and Canada** are listed by Wikipedia as **future** operators (ordered, not yet operational). Current operators are **Norway, Poland, the US (Navy and USMC), Australia, the Netherlands and the UK**. Remove the four future operators and add the Netherlands and UK.
- ✏️ **Speed** Mach 0.9 → Wikipedia **Mach 0.93** (minor).
- ✅ 125 kg HE, 185+ km (>200 km), 2012, passive imaging-IR seeker: correct.

**#245 NORA B-52 M15 (id 206)**
- ✏️ **Users:** add **Azerbaijan** *(Wikipedia)*.
- ✅ 90 km/h, 155mm L/52, 41 km (54+ km RAP; Wikipedia max 56 km), Serbia/Bangladesh/Myanmar/Cyprus/Kenya: correct.

**#246 Zastava M21 (id 207)**
- ✏️ **Users:** add **Azerbaijan, Bosnia & Herzegovina, Cameroon, Iraq, Lebanon, North Macedonia, Peru** *(Wikipedia)*.
- ✏️ **Speed** "N/A" → **680 rounds/min**. **Effective range** 500 m → Wikipedia **450 m with iron sights / 600 m with optics**.
- ✅ 5.56mm, 2004: correct.

**#247 Zuzana 2 (id 208)**
- ✏️ **Users:** add **Cyprus** *(Wikipedia)*.
- ✏️ **Range:** Wikipedia gives a 600 km vehicle range. The app's 41 km is the firing range, which is fine.
- ✅ 90 km/h, 155mm L/52, about 2021 (Zuzana 2 production from 2019), Slovakia/Ukraine: correct.

**#248 VHS (id 209)**
- ✏️ **Users:** add **Albania, Bosnia & Herzegovina, Cameroon, Iraq, Togo** *(Wikipedia)*.
- ✏️ **Speed** "N/A" → **750–860 rounds/min**.
- ✅ 5.56mm, 2009, HS Produkt (maker of the HS2000 / Springfield XD): correct.

**#249 NIMR Ajban (id 210)**
- ❌ ✔ **Applied.** **Fact:** "roughly 7.5-tonne class GVW" is wrong. Army Recognition gives **10,750 kg** gross for the 440A and EDGE's own flyer **12,500 kg** (440AE). Suggest "a 10–12.5-tonne class vehicle".
- ✅ 110 km/h, 700 km at 100 km/h *(EDGE flyer; Army Technology)*: correct.
- ⚠️ **Users:** Jordan/Lebanon/Algeria (plus Libya, Egypt, Tunisia) are reported for the **Ajban family** (Army Recognition; Wikipedia "Nimr (armored personnel carrier)"); I couldn't confirm each 440A buyer. OK to keep.
- ✏️ **In service** 2013: Ajban production began around 2013. OK.

**#250 GAZ Tigr (id 315)**
- ❌ ✔ **Applied.** **Users:** **Brazil** is a **future** operator (ordered, per Wikipedia), and I found no source for **Serbian** Tigrs. Remove both. Add **Algeria, Chad, Kyrgyzstan, Mongolia, Nicaragua, Tajikistan, Uzbekistan** *(Wikipedia)*.
- ✏️ **In service** 2006 → Wikipedia **2005**.
- ✅ 140 km/h, Kord/PKP/AGS-17 (the app lists "30mm AGS-17" correctly), 1,000 km: correct.

**#251 Dongfeng Mengshi (id 316)**
- ✏️ **Users:** add **Belarus, Cambodia, Cuba, Gabon, Laos, Mali, Venezuela, Vietnam, Zimbabwe** and others *(Wikipedia; 18 current users)*.
- ✅ 130 km/h, 12.7mm/HJ-8/HJ-9 options, 600 km, 2007: correct.

**#252 VAB (id 317)**
- ✏️ **In service** 1976 → Wikipedia **1979**. The fact says "since 1976" and needs the same change. (1976 is the year the French Army selected it; deliveries began in 1979.)
- ⚠️ **Users:** **Qatar** isn't on Wikipedia's current list, so remove it unless you have a source. Add **Kuwait, Oman, Saudi Arabia, Indonesia, Gabon, Tunisia, Chad, CAR, Benin, Brunei**.
- ✅ 110 km/h, 12.7mm/7.62mm, 1,200 km, about 5,000 built, amphibious: correct.

**#253 Milkor MGL (id 211)**
- ✏️ **Effective range** 375 → Wikipedia **400 m**.
- ✏️ **Users** contains "60+ countries" (D2). The **US M32** is a licensed Milkor USA variant, so the US is fine. The **UK** use is unclear; I couldn't confirm it from Wikipedia's users list. Low priority.
- ✅ 40×46mm, 6-round cylinder, 1983: correct.

**#254 Piorun (id 212)**
- ✏️ **Users:** add **Belgium, Georgia, Latvia, Lithuania, Moldova, Sweden, United States** *(Wikipedia; 11 current users)*.
- ✅ 660 m/s, about 1.8 kg warhead, 6.5 km, in service 2019, Grom/Igla lineage: correct.

**#255 Rooikat (id 213)**
- ✏️ **In service** 1990: Wikipedia gives "1987–present" service (production 1987–). Most other sources (Army Recognition, Denel) say it **entered service around 1989–90**. Keep 1990, but the fact and the field agree, which is good.
- ✅ 120 km/h, 76mm GT-4, 1,000 km, South Africa, "red cat"/caracal: correct.

**#256 Pizarro (id 214)**
- ✏️ **In service** 1998 → Wikipedia **2002** (deliveries to the Spanish Army).
- ✏️ **Users:** **Austria** operates the **Ulan**, its own ASCOD variant, not the Pizarro. The fact already explains ASCOD. Suggest users **Spain** only, or rename the entry "ASCOD (Pizarro/Ulan)".
- ✏️ **Speed** 70 → **72 km/h** (minor).
- ✅ 30mm Mauser MK 30-2, 500 km: correct.

**#257 ASTROS II (id 215)**
- ✏️ **Users:** add **Iraq** *(Wikipedia)*.
- ✏️ **Speed** 90 → Wikipedia **100 km/h**.
- ✅ 127–300mm (450mm in Wikipedia's calibre field is the AV-TM; the app's "up to 300 km" is fine), 1983, "Artillery SAturation ROcket System": correct.

**#258 M249 SAW (id 216)**
- ⚠️ **Users:** **Australia** (F89), **Canada** (C9) and the **UK** (L110) use **Minimi** variants, not the US-built M249. Wikipedia's M249 list includes none of them. Either rename the entry "FN Minimi / M249", or swap them for Wikipedia's M249 users: **Argentina, Colombia, Czech Republic, Georgia, Hungary, Iraq, Lebanon, Malaysia, Nepal, Pakistan, Philippines, Thailand, Ukraine**. Also contains "75+ countries" (D2).
- ✏️ **Origin:** Wikipedia gives "Belgium / United States". **Speed** "N/A" → **850 rounds/min**.
- ✅ 5.56mm, 800 m, 1984: correct.

**#259 Carl-Gustaf M4 (id 217)**
- ✏️ **In service** 2014 is when the M4 was **unveiled**. First deliveries were around **2017–18** (Slovakia, Saab). Suggest 2017, or keep 2014 with `inServiceEstimated`.
- ✏️ **Users** contains "40+ countries"; Wikipedia lists more than 50 (for all Carl-Gustaf models, not just the M4). The **Netherlands** and **Singapore** are former operators.
- ✅ 84mm, 500 m (1,000+ m with guided/HE), Saab, first service 1948: correct.

**#260 Galil ACE (id 218)**
- ❌ ✔ **Applied.** **Fact:** "the rifle Israel developed after the 1973 Yom Kippur War" is wrong. The Galil was developed **after the 1967 Six-Day War** (FN FALs jammed in desert sand), adopted in **1972**, and only just entering issue when the 1973 war began *(American Rifleman; National Interest; Wikipedia "Galil")*.
- ❌ ✔ **Applied.** **Users:** **Israel** does not field the Galil ACE (the IDF uses the Tavor and M4), and it isn't on Wikipedia's ACE list. Remove it. Add **Mexico, Peru, Philippines, India, Ukraine, Thailand, Guatemala, Honduras** and others. Also contains "25+ countries" (D2).
- ✏️ **Speed** "N/A" → **620–880 rounds/min**.
- ✅ 5.56mm, 500 m, 2008, Colombia (Indumil)/Chile/Vietnam: correct.

**#261 M10 Booker (id 219)**
- ❌ ✔ **Applied.** **Fact** is out of date. It says "the US Army's new … vehicle … entering service in 2024", but the **Army cancelled the M10 Booker in mid-2025** after only a handful were delivered for testing (Wikipedia: "2024–2025 (testing)"). The status field already says "Cancelled", so only the fact needs rewriting, e.g. *"…delivered for testing from 2024, the M10 was cancelled in 2025 when the Army decided it was too heavy for its light-infantry role."*
- ✅ 64 km/h (40 mph), 105mm M35, about 560 km: correct.

**#262 T-80B (id 220)**
- ❌ ✔ **Applied.** **Users:** **Belarus** is a former T-80 operator (Wikipedia). **Cyprus** operates the **T-80U/UK**, and Pakistan the T-80UD, not the T-80B. For a "T-80B" entry, users should be **Russia, Ukraine**.
- ✏️ **Origin** "Russia" → **Soviet Union**.
- ✅ 70 km/h, 125mm 2A46, 335 km, in service 1978 (T-80B; the T-80 dates from 1976): correct.

**#263 FN P90 (id 221)**
- ✏️ **In service** 1991 → Wikipedia **1990**. **Speed** "N/A" → **900 rounds/min** (850–1,100).
- ✏️ **Users** contains "40+ countries" (D2).
- ✅ 5.7×28mm, 200 m: correct.

**#264 Lynx KF41 (id 222)**
- ✏️ **Users:** add **Ukraine** *(Wikipedia; first Ukrainian-ordered KF41s)*. **Italy** has a large order and is a future operator.
- ✏️ **Origin** "Germany / Hungary": designed by Rheinmetall (Germany) and built under licence at Zalaegerszeg, Hungary. Wikipedia gives **Germany**. Keeping "Germany / Hungary" is defensible, but it's inconsistent with entries such as the M777 and AK-203.
- ✅ 70 km/h, 35mm Wotan + Spike LR2, about 500 km, in service 2022 (Hungary): correct.

**#265 F-15E Strike Eagle (id 223)**
- ⚠️ **Users:** Wikipedia's F-15E-family list is **US, Israel (F-15I), Saudi Arabia (F-15S/SA), South Korea (F-15K), Singapore (F-15SG)**. **Qatar's F-15QA** is a later Advanced Eagle derivative. It can stay, but it isn't strictly an F-15E.
- ✅ Mach 2.5, M61 + AIM-120 + JDAM/Paveway, 1,270 km (687 nmi), initial operating capability Sept 1989: correct.
- ➕ No recognition features.

**#266 PSRL-1 (id 224)**
- ✏️ **Effective range** 330 m is the **RPG-7 / PG-7V** figure. With its improved sights the PSRL-1 is rated **up to 800 m+, depending on round** (AirTronic; Wikipedia). Suggest "Up to 800 m (round-dependent)".
- ✏️ **Users:** add **Peru, Turkey** *(Wikipedia)*.
- ✅ 40mm launcher for RPG-7 rounds, 2017, AirTronic USA: correct.

**#267 9K720 Iskander (id 225)**
- ✅ Mach 6–7 (2,100 m/s), about 480–700 kg warhead, 500 km, 2006, Russia/Armenia/Algeria/Belarus, replaced the Tochka and Oka: correct.

**#268 Walther PDP Compact (id 226)**
- ✅ 9mm, 50 m, 2021, successor to the PPQ, optics-ready: correct. Users Germany/US are mainly **police** adopters; that's acceptable, since the app lists other police-heavy pistols the same way.
- ➕ No recognition features.

**#269 TPz Fuchs 2 NBC (id 227)**
- ⚠️ **Users** mix the two generations. Per Wikipedia, the **Fuchs 2** (first deliveries 2007) is used by **Algeria, Kuwait, the UK and the UAE**. **Germany**'s NBC fleet is mostly **Fuchs 1A8**, the **US** used the Fuchs 1-based **M93 Fox**, and **Saudi Arabia** bought Fuchs 1 NBC vehicles. Either rename the entry "TPz Fuchs NBC" (the whole family, keeping the current users) or set users to Algeria/Kuwait/UK/UAE (plus Germany if you count the Fuchs 1A8).
- ✏️ **In service** 2004 → Fuchs 2 first deliveries **2007** (production from 2005).
- ✅ 105 km/h, 7.62mm, 800 km, amphibious, Rheinmetall: correct.
- ✏️ **Fact:** "The US Army bought it as the M93 Fox and used it famously during the 1991 Gulf War". In 1991 the US used Fuchs vehicles **loaned by Germany**; the M93 Fox was procured afterwards. Suggested wording: "US troops used German-supplied Fuchs NBC vehicles in the 1991 Gulf War, and the US Army later adopted it as the M93 Fox."

**#270 Mowag Piranha IIIC (id 228)**
- ✅ 100 km/h, about 750 km (Wikipedia 700–780), Belgium/Spain/Ireland (IIIH)/Denmark/Switzerland/Romania, Stryker and LAV lineage: correct.
- ⚠️ **Armament** "30mm ORCWS-30" fits some IIIC fleets (Belgium uses a Cockerill or FN 12.7mm turret by variant). Suggest "12.7mm–30mm (variant dependent)".
- ✏️ **In service** 2008: the Piranha III family dates from the late 1990s; Belgium's IIIC entered service around 2007–08. OK for "IIIC".

**#271 Pinaka MLRS (id 229)**
- ✏️ **Max range** 75 km is the **guided Pinaka**. Mk I reaches 37.5 km, Mk II 60 km, and Mk II ER 90 km. Fine as is, but consider "37.5–90 km (by rocket)".
- ✅ 80 km/h, 214mm × 12, in service 2000 (combat debut in the 1999 Kargil war), India/Armenia: correct.

**#272 Black Hornet (id 230)**
- ✏️ **Users** contains "40+ countries" (D2). Wikipedia lists **Algeria, Denmark, Germany, Greece, India, Indonesia, Malaysia, Netherlands, New Zealand, South Africa, Spain, Switzerland, Turkey, Ukraine**.
- ✅ 21 km/h, unarmed, 2 km, 2012 (UK in Afghanistan), about 33 g (Black Hornet 3; the original weighed about 18 g), Prox Dynamics → Teledyne FLIR: correct.
- ⚠️ **Fact:** "barely 10cm long" is the original PD-100; the current Black Hornet 3 is larger (about 33 g, which the fact also quotes). Suggest dropping the length or saying "palm-sized".

**#273 M1150 ABV (id 231)**
- ✏️ **Users:** add **Ukraine** and **Australia** (from 2025) *(Wikipedia)*. The **USMC divested its ABVs around 2023**; the US Army still uses them.
- ✅ About 70 km/h (M1 chassis), 2× MICLIC + plough + 12.7mm RWS, 2009: correct.
- ✏️ **Fact:** "operated by both the Army and Marine Corps". The USMC retired its ABVs around 2023, so say "used by the US Army (and formerly the Marine Corps)".

**#274 IMR-3M (id 232)**
- ✅ 60 km/h, 7.62mm, 500 km, T-90 chassis, in service around 2000 *(Military-Today; my mapping fetched the IMR-2 article by mistake, so I couldn't compare against Wikipedia)*.

**#275 Terrier (id 310)**
- ✅ 70 km/h (40 km/h cross-country), 7.62mm GPMG, 600 km, 2013, 60 built, BAE Systems: correct.

**#276 Fahd (id 311)**
- ✏️ **Origin:** Wikipedia gives "**Egypt / West Germany**" (designed by Thyssen Henschel, built by Kader Factory). Keep "Egypt"; add the German design credit to a fact.
- ✏️ **Users:** add **DR Congo**. **Bangladesh** and **Iraq** are former operators (correctly not listed).
- ✅ 100 km/h, 7.62mm MGs, 700 km, 1986: correct.

**#277 GCZ-112 (id 233)**
- ⚠️ **Unverified.** The specs are already marked "estimated", there's no Wikipedia article, and I found no reliable open source. Keep it flagged as estimated, or drop it until a source is found.

**#278 Matador (id 234)**
- ⚠️ **Users:** **Kazakhstan**'s Paramount-derived vehicle is the 4×4 **Arlan** (a Marauder variant), not the 6×6 Matador. Remove it unless you have a source. Add **Gabon** *(Wikipedia)*.
- ✅ 100 km/h (100–120 tyre-dependent), 12.7mm RWS / 7.62mm, 700 km, Paramount Group, licence production in Azerbaijan: correct.

**#279 Marder 1A5 (id 235)**
- ⚠️ **Users:** Chile, Indonesia, Jordan and Ukraine operate the **Marder 1A3** (ex-German stocks); only Germany uses the 1A5. Suggest renaming the entry "Marder 1", or noting the variants.
- ✏️ **Origin:** Wikipedia gives **West Germany** (1971). The "Germany" rule applies (see #209).
- ✅ 75 km/h, 20mm Rh202 + MILAN, 520 km, 1971: correct.

**#280 KF-21 Boramae (id 236)**
- ✏️ **In service** 2026 is flagged **estimated**, but Wikipedia now records **introduction on 22 Sept 2026**. Remove the estimated flag.
- ❌ ✔ **Applied.** **Users:** **Indonesia** is a development partner whose purchase is not yet delivered. Remove it for now (or keep it as a future operator in the fact).
- ✅ Mach 1.8 (1.81), M61A2 + IRIS-T + Meteor, about 1,000 km combat range, KAI's first domestic fighter: correct.

**#281 KAI FA-50 (id 318)**
- ⚠️ **Malaysia**'s FA-50M deliveries were due from 2026. Check that the first jets have arrived before keeping it. Wikipedia lists **Iraq** (T-50IQ), **Indonesia** (T-50i) and **Thailand** (T-50TH), but those are **T-50 trainer** variants, so don't add them to an FA-50 entry.
- ✏️ **Armament:** "20mm A-50 rotary cannon" matches General Dynamics' name for the 3-barrel M197 variant. OK.
- ✅ Mach 1.5, AIM-9/AGM-65/JDAM, 444 km, in service 2013 (FA-50; the T-50 family dates from 2005), Philippines/Poland: correct.

**#282 TAI T129 ATAK (id 319)**
- ✏️ **Users:** add **Iraq** and **Somalia** *(Wikipedia, recent deliveries)*. ⚠️ Moderate confidence; both are recent and thinly sourced.
- ✅ 281 km/h, 20mm M197 + UMTAS + Cirit + Stinger, 537 km, 2014, Philippines/Nigeria: correct.

**#283 HAL Tejas (id 237)**
- ✏️ **Speed** Mach 1.6 → Wikipedia **Mach 1.8**.
- ✅ GSh-23 + Astra + R-73, about 500 km combat radius, India: correct. In service: Wikipedia gives **17 Jan 2015** (initial handover), and the first IAF squadron (No. 45) formed in **July 2016**. Either year is defensible; 2016 is fine.

**#284 De Zeven Provinciën-class Frigate (id 238)**
- ✅ 30 kn, 127mm + 40-cell Mk 41 (SM-2/ESSM) + Harpoon, 4,000 nmi at 18 kn, 2002, 4 ships, Netherlands: correct.

**#285 Iver Huitfeldt-class Frigate (id 239)**
- ✅ **Armament** "2x 76mm guns": correct as normally fitted. One 76mm is permanent, and the second usually sits in the bow StanFlex slot *(Wikipedia)*. The 35mm Millennium CIWS could be added to the list.
- ✏️ **In service** 2011 → Wikipedia **2012** (commissioned).
- ✅ 28 kn, 9,000 nmi at 18 kn, 3 ships, Absalon-derived hull, StanFlex modules: correct.

**#286 TR-85M1 Bizonul (id 240)**
- ✅ 60 km/h, 100mm A308, 400 km, 1997 (M1 upgrade 1997–2009; base TR-85 from 1986), Romania: correct.
- ✏️ **Fact:** "a Romanian engine based on the Leopard 1's" → Wikipedia: "a Romanian 860 hp V8 **similar in concept to** the Leopard 1's MTU powerpack" (Krauss-Maffei refused to supply the technology).

**#287 2S22 Bohdana (id 241)**
- ✅ 80 km/h, 155mm L/52, 42 km (42–60 depending on round), 2022, Ukraine: correct.

**#288 BTR-4 Bucephalus (id 242)**
- ✏️ **In service** 2012 → Wikipedia **2009**.
- ✅ 110 km/h, 30mm + 7.62mm + ATGM, 690 km, Ukraine/Iraq/Myanmar/Indonesia/Nigeria: correct.

**#289 F-CK-1 Ching-kuo (id 243)**
- ❌ ✔ **Applied.** **Speed** "Mach 1.2 (unconfirmed)" → Wikipedia **Mach 1.8** (2,220 km/h).
- ✅ M61A1 + Sky Sword I/II, 1,100 km, 1992, Taiwan, US refusal to sell F-16/F-20, General Dynamics help: correct.
- ✏️ **Fact:** the last sentence ("top speed not confirmed… Mach 1.2 to Mach 1.8") conflicts with the proposed speed fix. If you accept Mach 1.8, replace it with "Its top speed is about Mach 1.8."

**#290 CM-32 Clouded Leopard (id 244)**
- ✏️ **Origin:** Wikipedia gives "**Taiwan / Ireland**" (developed from a Timoney design). The fact already says this. Keeping "Taiwan" is fine.
- ✅ 120 km/h, 40mm AGL + 7.62mm (30mm on CM-34), 800 km, 2007, named after the Formosan clouded leopard: correct.

**#291 IA 58 Pucará (id 245)**
- ✅ 500 km/h, 2× 20mm + 4× 7.62mm, 350 km, May 1975, limited use, Falklands 1982 and Argentina's only air-to-air kill of the war (a Scout helicopter): correct.

**#292 FP-5 Flamingo (id 246)**: added earlier this session.
- ✅ Matches Wikipedia: 950 km/h max, 3,000 km, 1,150 kg (claimed), 2025, Ukraine (19th Missile Brigade).
- ✅ **Fact:** the Kerch Bridge claim is verified. Ukrainska Pravda, Militarnyi, Al Jazeera and The Defense Post report Flamingo strikes on the bridge on 16–19 Nov 2026. The first combat use (30 Aug 2025, Crimea) is also reported.

---

---

## Appendix A — Duplicate ids (D5)

31 ids are used by more than one entry (46 extra entries in all), and one id is a decimal. The highest id in use is **319**.

In `app.js`, the id is only used by the intel brief to avoid showing the same fact twice in a row (`lastIntelId`). Duplicates therefore cause no visible bug today, but they would break anything keyed by id in future (saved progress, favourites, deep links).

**Proposal:** keep the first entry on each id and renumber the others from **320 upwards**. Also renumber `31.5` (B-1 Lancer). No other code needs to change.

| id | Entries sharing it (the first one keeps the id) |
|---|---|
| 109 | L118 Light Gun / BMR-3M |
| 110 | M777 Howitzer / GMZ-3 |
| 111 | 2A18 D-30 Howitzer / Krasukha-2 |
| 112 | PCL-09 / R-145BM "Chaika" / WZ523 |
| 113 | M109 Paladin / CZ Bren 2 |
| 114 | QBZ-191 / PLZ-05 / Daewoo K2 |
| 115 | BMPT Terminator / Raad-2 / Sako TRG M10 |
| 116 | C-130 Hercules / HK416 / SVD Dragunov |
| 117 | 2S6M1 Tunguska / Vektor LM5 (R5) / McMillan TAC-50 |
| 118 | Altay / L115A3 (AWM) / 9M133 Kornet-EM |
| 119 | MT-LB / Archer / FGM-148 Javelin |
| 120 | Chonma-2 / ASMI / EA-18G Growler |
| 122 | Mitsubishi F-2 / NLAW / A-50 Mainstay |
| 123 | F-15J Eagle / Taurus KEPD-350 / E-3 Sentry |
| 124 | 2S35 Koalitsiya-SV / Storm Shadow / KJ-2000 |
| 125 | 2S7 Pion / RS-24 Yars / USS Zumwalt |
| 126 | Tomahawk / T91 / Glock 17 |
| 127 | Brimstone / FARA 83 / Makarov PM |
| 128 | Pindad SS1 / SIG Sauer P320 |
| 129 | C-17 Globemaster III / EF88 Austeyr / QSZ-92 |
| 130 | Howa Type 89 / A-29 Super Tucano |
| 131 | Howa Type 20 / Beretta 92 |
| 143 | F/A-18 Hornet / CV90 |
| 145 | PKM / C-5M Super Galaxy |
| 150 | JF-17 Thunder / E-2 Hawkeye |
| 151 | BM Oplot / V-22 Osprey |
| 152 | VBCI / Trojan AVRE |
| 153 | THAAD / Borsuk |
| 154 | B1 Centauro / K808 White Tiger |
| 155 | C1 Ariete / Patria AMV |
| 156 | BM-30 Smerch / AH-1Z Viper |
| 31.5 | B-1 Lancer (non-integer) |

## Appendix B — Drafted content (in `review_proposals/`)

| File | Contents |
|---|---|
| `recognition_features_part1.json` | 12 entries: artillery and tank-support vehicles, MT-LB, warships, submarine |
| `recognition_features_part2_small_arms.json` | 54 entries: rifles, MGs, SMGs, pistols, snipers, anti-tank launchers |
| `recognition_features_part3_missiles_ad_artillery.json` | 35 entries: cruise and ballistic missiles, air defence, artillery |
| `recognition_features_part4_vehicles_drones.json` | 41 entries: vehicles, engineering, EW, drones |
| `missing_facts.json` | 29 entries: facts for every entry that had none |

- **142 of the 142** entries without recognition features now have a draft.
- Keys follow the app's own format detection (WHAT / WEFT / REFT / SMASH / missile / small arms / launcher).
- Entries are keyed `id|name` because ids are duplicated.

## Decisions needed from you before applying

1. ✅ **Origin rule — DONE (27 Dec 2026).** 36 entries adopted before Dec 1991 now say "Soviet Union"; clicking any of the 15 successor states counts as correct, and all 15 highlight green. The MP5, Gepard and Marder now say "West Germany". Post-1991 Russian designs keep "Russia".
2. **Variant names:** where the stats describe one variant but the users list covers the whole family (T-90A, Mirage 2000D, Marder 1A5, Fuchs 2, L115A3, FA-50), should I rename the entry to the family, or trim the users list to that variant?
3. **"Which country does NOT operate this" (D1):** fix the data only, or also make the question safer?
4. **Small-arms rate of fire (D7):** fill in the cyclic rate where `specs.speed` is "N/A"?
5. **Former operators:** remove them from users (recommended, since the quiz treats users as current operators), or keep them?
