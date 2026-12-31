// Battle Guesser data. One entry per battle.
// area: the battle area as [lat, lng] points (approximate, simplified), used for scoring.
// zone: the countries the wider conflict was fought in, drawn hatched after the guess.
// sides.a / sides.b: countries that fought (map names) and non-state groups; label names the side.
// backers: countries that supplied or hosted a side without fighting, shaded lighter.
// equipment: ids from data.js and the side that used them ("a", "b" or "both"), most important first.
// Every fact is checked against at least two sources (listed in sources).
window.battleData = [
    {
        id: 1,
        name: 'US invasion of Panama',
        aka: 'Operation Just Cause',
        years: '1989–1990',
        dates: '20 December 1989 – 31 January 1990',
        area: [[9.42, -79.98], [9.42, -79.82], [9.12, -79.40], [9.08, -79.33], [8.92, -79.40], [8.92, -79.60], [9.05, -79.75], [9.25, -79.98]],
        zone: ['Panama'],
        sides: {
            a: { label: 'United States', countries: ['United States'], groups: [] },
            b: { label: "Noriega's Panamanian Defence Forces", countries: ['Panama'], groups: [] }
        },
        backers: { a: [], b: [] },
        equipment: [
            { id: 32, side: 'a' }, { id: 85, side: 'a' }, { id: 158, side: 'a' }, { id: 166, side: 'a' },
            { id: 36, side: 'a' }, { id: 176, side: 'a' }, { id: 116, side: 'a' }
        ],
        clues: [
            "US forces against a military ruler's defence force, in a country where the US already had bases",
            'A capital city at one end of a famous shipping route between two oceans',
            "The country's leader hid in the Vatican's embassy while troops played loud rock music outside"
        ],
        battle: "In the early hours of 20 December 1989, about 27,000 US troops struck targets across the country, including La Comandancia, the defence forces' headquarters in the capital. Manuel Noriega took refuge in the Vatican's embassy and surrendered on 3 January 1990.",
        conflict: 'The US said it acted to protect American citizens, defend democracy, fight drug trafficking and protect the Panama Canal treaties. The Organization of American States condemned the invasion. It was the first combat deployment of the AH-64 Apache, the Humvee and the F-117.',
        images: ['assets/battles/Panama1.jpg', 'assets/battles/Panama2.jpg'],
        imageCredits: [
            'Photo: U.S. Department of Defense / PH1(SW) J. Elliott / Public Domain — image modified (cropped, country name removed)',
            'Photo: U.S. Department of Defense / MSgt Ken Hammond / Public Domain — image modified (cropped)'
        ],
        sources: [
            { title: 'United States invasion of Panama (Wikipedia)', url: 'https://en.wikipedia.org/wiki/United_States_invasion_of_Panama' },
            { title: 'Operation Just Cause remembered 25 years later (U.S. Army)', url: 'https://www.army.mil/article/139395/operation_just_cause_in_panama_remembered_25_years_later' },
            { title: 'Operation Just Cause: the invasion of Panama (U.S. Army)', url: 'https://www.army.mil/article/14302/operation-just-cause-the-invasion-of-panama-december-1989' }
        ]
    },
    {
        id: 2,
        name: 'Battle of Mogadishu',
        aka: 'Black Hawk Down',
        years: '1993',
        dates: '3–4 October 1993',
        area: [[2.075, 45.295], [2.075, 45.365], [2.030, 45.365], [2.008, 45.320], [2.018, 45.288]],
        zone: ['Somalia'],
        sides: {
            a: { label: 'US forces and UN troops', countries: ['United States', 'Malaysia', 'Pakistan'], groups: ['UNOSOM II'] },
            b: { label: 'Somali National Alliance militia', countries: [], groups: ['Somali National Alliance'] }
        },
        backers: { a: [], b: [] },
        equipment: [
            { id: 36, side: 'a' }, { id: 176, side: 'a' }, { id: 85, side: 'a' }, { id: 166, side: 'a' }, { id: 301, side: 'b' }
        ],
        clues: [
            'US special operations forces and UN troops against a clan-based militia',
            'A hot coastal capital on the Indian Ocean, in a country with no working government',
            'Two Black Hawk helicopters were brought down by rocket-propelled grenades in one afternoon'
        ],
        battle: "US Rangers and Delta Force raided the city centre to seize two lieutenants of the militia leader Mohamed Farrah Aidid. Somali fighters shot down two Black Hawks, trapping the force overnight until a UN convoy with Pakistani and Malaysian troops reached them. 18 US soldiers were killed in action; Somali losses, militia and civilian, were far higher.",
        conflict: "Part of the UN mission in Somalia's civil war, begun in 1992 to protect famine relief. The losses turned US opinion against the mission, and US forces withdrew in early 1994.",
        images: ['assets/battles/Mogadishu1.jpg', 'assets/battles/Mogadishu2.jpg'],
        imageCredits: [
            'Photo: U.S. Army Rangers / Public Domain — image modified (cropped)',
            'Photo: CT Snow / Wikimedia Commons / CC BY 2.0 — Malaysian Condor APCs at the UN compound, 1992–93 — image modified (number plate removed)'
        ],
        sources: [
            { title: 'Battle of Mogadishu (1993) (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Battle_of_Mogadishu_(1993)' },
            { title: '10 facts about Black Hawk Down (History Hit)', url: 'https://www.historyhit.com/facts-about-the-black-hawk-down-incident/' }
        ]
    },
    {
        id: 3,
        name: 'Second Battle of Fallujah',
        aka: 'Operation Al-Fajr (Phantom Fury)',
        years: '2004',
        dates: '7 November – 23 December 2004',
        area: [[33.385, 43.735], [33.385, 43.815], [33.335, 43.830], [33.315, 43.790], [33.325, 43.740]],
        zone: ['Iraq'],
        sides: {
            a: { label: 'US-led coalition and Iraqi forces', countries: ['United States', 'Iraq', 'United Kingdom'], groups: [] },
            b: { label: 'Insurgents', countries: [], groups: ['Al-Qaeda in Iraq', 'Iraqi insurgent groups'] }
        },
        backers: { a: [], b: [] },
        equipment: [
            { id: 1, side: 'a' }, { id: 94, side: 'a' }, { id: 85, side: 'a' }, { id: 158, side: 'a' },
            { id: 19, side: 'a' }, { id: 223, side: 'a' }, { id: 18, side: 'a' }, { id: 31, side: 'a' }, { id: 141, side: 'a' }
        ],
        clues: [
            'US Marines and government troops against insurgents, including a local branch of al-Qaeda',
            "A city of many mosques beside a great river, west of its country's capital",
            'A first attempt to take the city, seven months earlier, had been called off'
        ],
        battle: 'US Marines and soldiers, with Iraqi troops, cleared the city block by block after it became the main insurgent stronghold, while the British Black Watch patrolled the highways to the east. It was the most intense urban fighting US Marines had seen since the Battle of Hue in Vietnam.',
        conflict: 'Part of the insurgency that followed the 2003 US-led invasion of Iraq. A first assault on the city in April 2004 had been called off. Estimates of US deaths in the battle range from 82 to 95.',
        images: ['assets/battles/Fallujah1.jpg', 'assets/battles/Fallujah2.jpg'],
        imageCredits: [
            'Photo: U.S. Marine Corps / LCpl James J. Vooris / Public Domain',
            'Photo: U.S. Navy / PH2 Philip Forrest / Public Domain — image modified (cropped, sign lettering removed)'
        ],
        sources: [
            { title: 'Second Battle of Fallujah (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Second_Battle_of_Fallujah' },
            { title: '20 years later, the Marine Corps can still learn from Fallujah (Military Times)', url: 'https://www.militarytimes.com/news/your-marine-corps/2024/11/07/20-years-later-the-marine-corps-can-still-learn-from-fallujah/' }
        ]
    },
    {
        id: 4,
        name: 'Operation Anaconda',
        aka: 'Battle of Shah-i-Kot',
        years: '2002',
        dates: '2–18 March 2002',
        area: [[33.43, 69.14], [33.43, 69.26], [33.30, 69.28], [33.27, 69.20], [33.31, 69.12]],
        zone: ['Afghanistan'],
        sides: {
            a: { label: 'US-led coalition and Afghan forces', countries: ['United States', 'Afghanistan', 'Australia', 'Canada', 'United Kingdom', 'Germany', 'France', 'Norway', 'Netherlands', 'Denmark', 'New Zealand'], groups: [] },
            b: { label: 'Al-Qaeda and the Taliban', countries: [], groups: ['Al-Qaeda', 'Taliban', 'Islamic Movement of Uzbekistan'] }
        },
        backers: { a: [], b: [] },
        equipment: [
            { id: 37, side: 'a' }, { id: 32, side: 'a' }, { id: 158, side: 'a' }, { id: 19, side: 'a' }, { id: 31, side: 'a' },
            { id: 320, side: 'a' }, { id: 143, side: 'a' }, { id: 148, side: 'a' }, { id: 145, side: 'b' }, { id: 301, side: 'b' }, { id: 347, side: 'b' }
        ],
        clues: [
            'US airborne and mountain troops with allied special forces, against al-Qaeda and the Taliban',
            'A snowy valley about 2,800 m up, ringed by peaks and close to a border',
            'Special forces helicopters were shot up landing on a single peak'
        ],
        battle: 'US, Afghan and allied troops flew into a high mountain valley by helicopter to trap al-Qaeda and Taliban fighters, who were dug in on the ridges and fought harder than expected. Seven of the eight Americans killed died in the fight for one peak, Takur Ghar.',
        conflict: 'The largest battle of the early war in Afghanistan, three months after the Taliban government fell in late 2001. Many fighters escaped towards the tribal areas across the Pakistani border, as others had after Tora Bora.',
        images: ['assets/battles/Anaconda1.jpg', 'assets/battles/Anaconda2.jpg'],
        imageCredits: [
            'Photo: U.S. Army / Spc. David Marck Jr. / Public Domain — image modified (cropped)',
            'Photo: U.S. Army / Spc. David Marck Jr. / Public Domain — image modified (cropped)'
        ],
        sources: [
            { title: 'Operation Anaconda (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Operation_Anaconda' },
            { title: 'Operation Anaconda, Shah-i-Khot Valley, 2–10 March 2002 (Adam Geibel, Military Review)', url: 'https://www.govinfo.gov/content/pkg/GOVPUB-D110-c8aaef82e26966248e7c3ab0267dc0a9/pdf/GOVPUB-D110-c8aaef82e26966248e7c3ab0267dc0a9.pdf' }
        ]
    },
    {
        id: 5,
        name: 'Battle of Kyiv',
        aka: 'Kyiv offensive',
        years: '2022',
        dates: '24 February – 2 April 2022',
        area: [[50.70, 29.75], [50.68, 30.35], [50.62, 30.95], [50.42, 30.98], [50.38, 30.65], [50.33, 30.30], [50.38, 29.75]],
        zone: ['Ukraine'],
        sides: {
            a: { label: 'Ukraine', countries: ['Ukraine'], groups: [] },
            b: { label: 'Russia', countries: ['Russia'], groups: [] }
        },
        backers: { a: ['United States', 'United Kingdom'], b: ['Belarus'] },
        backerNote: { a: 'supplied anti-tank weapons', b: 'let Russian forces attack from its territory' },
        equipment: [
            { id: 401, side: 'a' }, { id: 323, side: 'a' }, { id: 350, side: 'a' }, { id: 64, side: 'a' }, { id: 16, side: 'b' },
            { id: 132, side: 'b' }, { id: 167, side: 'both' }
        ],
        clues: [
            'Russian airborne and motor rifle units against the national army and territorial defence',
            "Forest and river suburbs on the approach to a capital, close to a neighbouring country's border",
            "The world's largest aircraft was destroyed in its hangar"
        ],
        battle: 'Russian forces advanced on the capital from Belarus on 24 February 2022, landing airborne troops at Hostomel airport on the first day. Ukrainian forces stopped them in the north-western suburbs such as Irpin and Moshchun. After heavy losses Russia withdrew, and Ukraine declared the Kyiv region free on 2 April.',
        conflict: "The opening phase of Russia's full-scale invasion of Ukraine, which followed its 2014 annexation of Crimea and the war in Donbas. After failing to take Kyiv, Russia moved its main effort to the east and south. The war is ongoing.",
        images: ['assets/battles/Kyiv1.jpg', 'assets/battles/Kyiv2.jpg'],
        imageCredits: [
            'Photo: Oleksandr Ratushniak / Wikimedia Commons / CC BY-SA 4.0 — the wrecked An-225 Mriya at Hostomel — image modified (cropped, lettering removed)',
            'Photo: Kyiv City State Administration, Oleksii Samsonov / CC BY 4.0 — Hostomel airport, April 2022 — image modified (cropped)'
        ],
        sources: [
            { title: 'Kyiv offensive (2022) (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Kyiv_offensive_(2022)' },
            { title: 'Battle of Kyiv (2022) (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Battle_of_Kyiv_(2022)' },
            { title: 'New phase in war opens up as Ukraine defeats Russia in battle of Kyiv (Kyiv Independent)', url: 'https://kyivindependent.com/politics/new-phase-in-war-opens-up-as-ukraine-defeats-russia-in-battle-of-kyiv/' },
            { title: 'Russian convoy blitzed near Kyiv by troops with British anti-tank weapons (LBC)', url: 'https://lbc.co.uk/news/russian-convoy-blitzed-by-ukrainian-troops-armed-with-brit-anti-tank-weapons' }
        ]
    },
    {
        id: 6,
        name: 'Battle of Goose Green',
        aka: 'Falklands War',
        years: '1982',
        dates: '28–29 May 1982',
        area: [[-51.78, -59.06], [-51.78, -58.90], [-51.87, -58.90], [-51.87, -59.06]],
        zone: ['Falkland Islands'],
        sides: {
            a: { label: 'United Kingdom', countries: ['United Kingdom'], groups: [] },
            b: { label: 'Argentina', countries: ['Argentina'], groups: [] }
        },
        backers: { a: [], b: [] },
        equipment: [
            { id: 407, side: 'a' }, { id: 400, side: 'b' }, { id: 245, side: 'b' }, { id: 37, side: 'b' }, { id: 144, side: 'b' }
        ],
        clues: [
            'A parachute battalion against a larger garrison, in the first big land battle of its war',
            'A narrow neck of land between two inlets, on windswept, treeless islands',
            "The battalion's commanding officer was killed leading a charge and awarded the Victoria Cross"
        ],
        battle: "About 690 men of the 2nd Battalion, the Parachute Regiment attacked Argentine positions at Darwin and Goose Green, supported by Harriers and a frigate. Their commanding officer, Lieutenant Colonel H Jones, was killed. After a day and a half of fighting the garrison of between 1,000 and 1,600 surrendered. 18 British servicemen and about 45 to 55 Argentine troops were killed.",
        conflict: 'Argentina invaded the Falkland Islands, a British overseas territory it claims, on 2 April 1982. Britain sent a task force, landed at San Carlos on 21 May and retook Stanley on 14 June, when the Argentine forces surrendered. 255 British servicemen, 649 Argentine military personnel and 3 islanders died in the war.',
        images: ['assets/battles/GooseGreen1.jpg', 'assets/battles/GooseGreen2.jpg'],
        imageCredits: [
            'Photo: Government of Argentina (Argentina.gob.ar) / CC BY-SA 4.0 — Argentine 35 mm anti-aircraft gun at Goose Green, 1982',
            'Photo: John5199 / Wikimedia Commons / CC BY 2.0 — Goose Green settlement, 2012 — image modified (cropped)'
        ],
        sources: [
            { title: 'Battle of Goose Green (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Battle_of_Goose_Green' },
            { title: 'The British Army and the Falklands War (National Army Museum)', url: 'https://www.nam.ac.uk/explore/british-army-and-falklands-war' },
            { title: 'Lieutenant Colonel H Jones (ParaData)', url: 'https://www.paradata.org.uk/node/11100' }
        ]
    },
    {
        id: 7,
        name: 'Siege of Sarajevo',
        aka: 'Bosnian War',
        years: '1992–1996',
        dates: '5 April 1992 – 29 February 1996',
        area: [[43.90, 18.24], [43.92, 18.36], [43.90, 18.48], [43.84, 18.52], [43.79, 18.46], [43.80, 18.30], [43.83, 18.22]],
        zone: ['Bosnia and Herzegovina'],
        sides: {
            a: { label: 'Bosnian government forces', countries: ['Bosnia and Herzegovina'], groups: ['NATO air strikes (1994–1995)'] },
            b: { label: 'Bosnian Serb army', countries: [], groups: ['Army of Republika Srpska'] }
        },
        backers: { a: [], b: ['Serbia'] },
        backerNote: { b: 'Yugoslavia, which backed the Bosnian Serbs' },
        equipment: [
            { id: 19, side: 'a' }, { id: 18, side: 'a' }
        ],
        clues: [
            'Forces on the surrounding hills shelled and sniped at a capital for almost four years',
            'A mountain-ringed capital that had hosted the Winter Olympics eight years before the fighting began',
            "A tunnel dug under the airport runway became the city's lifeline"
        ],
        battle: "The Bosnian Serb army surrounded the city from April 1992 and shelled it from the hills, while snipers targeted streets such as 'Sniper Alley'. The UN kept the airport open for an airlift. The siege lasted 1,425 days, the longest of a capital city in modern history, and between about 12,000 and 14,000 people were killed, more than 5,000 of them civilians.",
        conflict: 'Part of the Bosnian War, fought as Yugoslavia broke apart. After a second massacre at the Markale market in August 1995, NATO launched air strikes on Bosnian Serb forces. The Dayton Agreement ended the war in December 1995, and the siege was declared over in February 1996.',
        images: ['assets/battles/Sarajevo1.jpg', 'assets/battles/Sarajevo2.jpg'],
        imageCredits: [
            'Photo: MSgt Michael J. Haggerty, U.S. Air Force / Public Domain — graves at the 1984 Winter Olympics sports complex, June 1995',
            'Photo: MSgt Michael J. Haggerty, U.S. Air Force / Public Domain — UN peacekeepers, 1996'
        ],
        sources: [
            { title: 'Siege of Sarajevo (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Siege_of_Sarajevo' },
            { title: 'What caused the Siege of Sarajevo and why did it last so long? (History Hit)', url: 'https://www.historyhit.com/the-longest-siege-in-modern-history-how-did-the-siege-of-sarajevo-unfold/' },
            { title: 'Sarajevo remembers the longest siege in modern warfare (N1)', url: 'https://n1info.ba/english/news/33rd-anniversary-sarajevo-remembers-the-longest-siege-in-modern-warfare/' }
        ]
    },
    {
        id: 8,
        name: 'Battle of Baghdad',
        aka: 'Fall of Baghdad, Iraq War',
        years: '2003',
        dates: '3–9 April 2003',
        area: [[33.48, 44.20], [33.48, 44.52], [33.20, 44.55], [33.15, 44.30], [33.22, 44.18]],
        zone: ['Iraq'],
        sides: {
            a: { label: 'United States', countries: ['United States'], groups: [] },
            b: { label: "Saddam Hussein's Iraq", countries: ['Iraq'], groups: ['Republican Guard', 'Fedayeen Saddam'] }
        },
        backers: { a: [], b: [] },
        equipment: [
            { id: 1, side: 'a' }, { id: 94, side: 'a' }, { id: 387, side: 'a' }, { id: 166, side: 'a' },
            { id: 85, side: 'a' }, { id: 19, side: 'a' }, { id: 16, side: 'b' }
        ],
        clues: [
            "Armoured columns raced into a capital in raids nicknamed 'Thunder Runs', three weeks into an invasion",
            'A capital of palaces, mosques and palm-lined boulevards on the banks of a great river',
            "A Marine recovery vehicle pulled down the ruler's statue in a city square"
        ],
        battle: "After taking the airport, a US armoured column made the first 'Thunder Run' through the south of the city on 5 April, and a second drove into the government district on 7 April. On 9 April a US Marine M88 pulled down the statue of Saddam Hussein in Firdos Square, and his government collapsed. 34 US troops were killed.",
        conflict: 'The battle ended the main phase of the US-led invasion of Iraq, which began on 20 March 2003. The US said Iraq held weapons of mass destruction, which were never found. An insurgency followed, and US forces stayed until 2011.',
        images: ['assets/battles/Baghdad1.jpg', 'assets/battles/Baghdad2.jpg'],
        imageCredits: [
            'Photo: U.S. Marine Corps / Public Domain — Marine Abrams tanks on patrol, 14 April 2003 — image modified (cropped)',
            'Photo: TSgt John L. Houghton Jr., U.S. Air Force / Public Domain — Abrams tanks under the Swords of Qādisīyah, November 2003'
        ],
        sources: [
            { title: 'Battle of Baghdad (2003) (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Battle_of_Baghdad_(2003)' },
            { title: "Remembering the 3rd Infantry Division's Thunder Runs (DVIDS)", url: 'https://www.dvidshub.net/news/printable/534049' },
            { title: 'Baghdad falls (History.com)', url: 'https://www.history.com/this-day-in-history/April-9/baghdad-falls-iraq-war' }
        ]
    },
    {
        id: 9,
        name: 'Battle of Mosul',
        aka: 'War against the Islamic State',
        years: '2016–2017',
        dates: '16 October 2016 – 20 July 2017',
        area: [[36.46, 43.03], [36.44, 43.25], [36.30, 43.28], [36.22, 43.18], [36.27, 43.02]],
        zone: ['Iraq', 'Syria'],
        sides: {
            a: { label: 'Iraqi forces and the US-led coalition', countries: ['Iraq', 'United States', 'United Kingdom', 'France'], groups: ['Kurdish Peshmerga', 'Popular Mobilization Forces'] },
            b: { label: 'Islamic State (ISIS)', countries: [], groups: [] }
        },
        backers: { a: [], b: [] },
        equipment: [
            { id: 113, side: 'a' }, { id: 57, side: 'a' }, { id: 110, side: 'a' }, { id: 66, side: 'a' },
            { id: 374, side: 'a' }
        ],
        clues: [
            "Government troops, Kurdish fighters and coalition air power against a jihadist 'caliphate'",
            'An ancient city on both banks of a great river, its old town on the western side',
            "The 'caliphate' had been proclaimed in the city's great mosque, which its fighters later blew up"
        ],
        battle: "Iraqi forces, Kurdish Peshmerga and militias advanced on the city from October 2016, backed by coalition air strikes and artillery. Iraq declared the east of the city retaken on 24 January 2017, but the narrow streets of the old city in the west took months more. ISIS blew up the al-Nuri mosque and its leaning minaret in June, and Iraq's prime minister declared victory on 10 July 2017.",
        conflict: "ISIS seized the city in June 2014, and its leader Abu Bakr al-Baghdadi proclaimed a 'caliphate' from the al-Nuri mosque. It was the group's largest city. Losing it, and Raqqa in Syria later in 2017, broke the 'caliphate', which lost its last territory in 2019.",
        images: ['assets/battles/Mosul1.jpg', 'assets/battles/Mosul2.jpg'],
        imageCredits: [
            'Photo: Enno Lenze / Wikimedia Commons / CC BY 2.0 — the shelled old city after the battle — image modified (resized)',
            'Photo: Spc. Christopher Brecht, U.S. Army / Public Domain — an M109A6 Paladin fires in support of the push on the city, October 2016 — image modified (cropped)'
        ],
        sources: [
            { title: 'Battle of Mosul (2016–2017) (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Battle_of_Mosul_(2016%E2%80%932017)' },
            { title: 'ISIS destroys historic mosque in Mosul as Iraqi forces close in (NPR)', url: 'https://www.npr.org/sections/thetwo-way/2017/06/22/533903315/isis-destroys-historic-mosque-in-mosul-as-iraqi-forces-close-in' },
            { title: "Iraq declares Mosul's total liberation from Islamic State (UPI)", url: 'https://www.upi.com/Top_News/World-News/2017/07/10/Iraq-declares-Mosuls-total-liberation-from-Islamic-State/8711499715428/' }
        ]
    },
    {
        id: 10,
        name: 'Siege of Mariupol',
        aka: 'Russian invasion of Ukraine',
        years: '2022',
        dates: '24 February – 20 May 2022',
        area: [[47.17, 37.42], [47.18, 37.62], [47.12, 37.72], [47.05, 37.68], [47.03, 37.50], [47.08, 37.40]],
        zone: ['Ukraine'],
        sides: {
            a: { label: 'Ukraine', countries: ['Ukraine'], groups: ['Azov Regiment', 'Ukrainian marines'] },
            b: { label: 'Russia', countries: ['Russia'], groups: ["Donetsk People's Republic forces", 'Chechen Kadyrovites'] }
        },
        backers: { a: [], b: [] },
        equipment: [
            { id: 167, side: 'b' }, { id: 25, side: 'b' }, { id: 405, side: 'b' }, { id: 350, side: 'a' }, { id: 178, side: 'a' }
        ],
        clues: [
            'Russian troops, separatists and Chechen units against marines, national guard and a volunteer-founded regiment',
            'A port city on a shallow inland sea, on the land route between an annexed peninsula and the separatist east',
            'The last defenders held out in tunnels beneath a giant steelworks'
        ],
        battle: 'Russian and separatist forces surrounded the port city in early March 2022. A maternity hospital was bombed on 9 March, and the drama theatre, where hundreds of civilians were sheltering, was destroyed on 16 March. The last defenders held out in the Azovstal steelworks, resupplied by helicopter at first, until they surrendered between 16 and 20 May. Thousands of civilians were killed.',
        conflict: "Part of Russia's full-scale invasion of Ukraine, which began on 24 February 2022. Taking the city gave Russia a land corridor from its own territory to Crimea, which it had annexed in 2014. The war is ongoing.",
        images: ['assets/battles/Mariupol1.jpg', 'assets/battles/Mariupol2.jpg'],
        imageCredits: [
            'Photo: Wanderer777 / Wikimedia Commons / CC BY-SA 4.0 — burnt-out flats, 23 March 2022 — image modified (cropped)',
            'Photo: Chad Nagle / Wikimedia Commons / CC BY 2.0 — the Azovstal steelworks before the war, 2014 — image modified (cropped)'
        ],
        sources: [
            { title: 'Siege of Mariupol (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Siege_of_Mariupol' },
            { title: 'Russia says Azovstal siege is over, in full control of Mariupol (Al Jazeera)', url: 'https://www.aljazeera.com/news/2022/5/21/russia-azovstal-siege-over-full-control-ukraines-mariupol' },
            { title: "Russia says it has taken full control of Mariupol (PBS NewsHour)", url: 'https://www.pbs.org/newshour/world/russia-says-it-has-taken-full-control-of-mariupol-in-its-biggest-victory-of-the-war' }
        ]
    },
    {
        id: 11,
        name: 'Battle of Cuito Cuanavale',
        aka: 'Angolan Civil War',
        years: '1987–1988',
        dates: '14 August 1987 – 23 March 1988',
        area: [[-15.05, 19.08], [-15.05, 19.45], [-15.45, 19.55], [-15.95, 19.60], [-15.95, 19.10], [-15.45, 19.05]],
        zone: ['Angola', 'Namibia'],
        sides: {
            a: { label: 'Angolan army and Cuba', countries: ['Angola', 'Cuba'], groups: [] },
            b: { label: 'South Africa and UNITA', countries: ['South Africa'], groups: ['UNITA rebels'] }
        },
        backers: { a: ['Russia'], b: ['United States'] },
        backerNote: { a: 'then the Soviet Union, which supplied arms and advisers', b: 'which supported UNITA, not South Africa' },
        equipment: [
            { id: 379, side: 'b' }, { id: 15, side: 'b' }, { id: 368, side: 'a' }, { id: 367, side: 'a' }, { id: 33, side: 'a' }, { id: 167, side: 'a' }, { id: 178, side: 'b' }
        ],
        clues: [
            'A government army and an ally from across the ocean, against a neighbouring power and the rebels it supported',
            'Sandy bush and minefields around a small town where two rivers meet',
            "Often called Africa's largest conventional battle since the Second World War"
        ],
        battle: "An Angolan offensive against UNITA rebels was smashed at the Lomba River in September and October 1987. South African and UNITA forces pushed the survivors back towards Cuito Cuanavale, but repeated assaults on the Tumpo Triangle, east of the town, failed against Angolan and Cuban defenders. Both sides claimed victory, and many outside observers call it a stalemate.",
        conflict: "Angola's civil war began at independence from Portugal in 1975 and became a Cold War battleground, tied to South Africa's war over Namibia. The battle was followed by talks that led to Cuban and South African withdrawal and to Namibia's independence in March 1990. The civil war itself went on until 2002.",
        images: ['assets/battles/CuitoCuanavale1.jpg', 'assets/battles/CuitoCuanavale2.jpg'],
        imageCredits: [
            'Photo: MaraJara / Wikimedia Commons / CC BY-SA 4.0 — a tank destroyed by a mine in the civil war, Angola, photographed in 2006 — image modified (cropped)',
            'Photo: Koninklijke Landmacht (Netherlands Institute of Military History) / CC BY-SA 4.0 — Angolan military vehicles, seen by UN observers in 1992–93 — image modified (resized)'
        ],
        sources: [
            { title: 'Battle of Cuito Cuanavale (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Battle_of_Cuito_Cuanavale' },
            { title: "It's 30 years since Cuito Cuanavale (The Conversation)", url: 'https://theconversation.com/its-30-years-since-cuito-cuanavale-how-the-battle-redefined-southern-africa-78134' },
            { title: 'Battle of Cuito Cuanavale 1988 (South African History Online)', url: 'https://sahistory.org.za/article/battle-cuito-cuanavale-1988' }
        ]
    },
    {
        id: 12,
        name: 'Battle of Khafji',
        aka: 'Gulf War',
        years: '1991',
        dates: '29 January – 1 February 1991',
        area: [[28.54, 48.36], [28.53, 48.44], [28.43, 48.53], [28.34, 48.55], [28.32, 48.40]],
        zone: ['Saudi Arabia', 'Kuwait', 'Iraq'],
        sides: {
            a: { label: 'US-led coalition', countries: ['Saudi Arabia', 'United States', 'Qatar'], groups: [] },
            b: { label: 'Iraq', countries: ['Iraq'], groups: [] }
        },
        backers: { a: [], b: [] },
        equipment: [
            { id: 158, side: 'a' }, { id: 19, side: 'a' }, { id: 85, side: 'a' }, { id: 368, side: 'b' }, { id: 374, side: 'b' }
        ],
        clues: [
            'Arab troops with US Marine and air support, against an invading mechanised division',
            'A deserted coastal town just inside the border, between flat desert and a warm sea',
            'US Marine scouts stayed hidden inside the captured town, calling in fire'
        ],
        battle: "Iraqi armour crossed from occupied Kuwait on the night of 29 January 1991 and took the evacuated Saudi town of Khafji. Saudi and Qatari troops, backed by US Marines, artillery and aircraft, retook it by 1 February. The coalition lost 43 dead: 18 Saudis and Qataris and 25 Americans, 14 of them on one AC-130 gunship and 11 killed by friendly fire.",
        conflict: "Iraq invaded and annexed Kuwait in August 1990. A US-led coalition began bombing on 17 January 1991, and Khafji was the first major ground battle of the war. The coalition's own ground offensive began on 24 February and freed Kuwait within 100 hours.",
        images: ['assets/battles/Khafji1.jpg', 'assets/battles/Khafji2.jpg'],
        imageCredits: [
            'Photo: Richard Lovell / Wikimedia Commons / CC BY-SA 4.0 — a US Marine Humvee hit by small arms fire at Khafji — image modified (cropped)',
            'Photo: USMC Archives, John Courtenay Collection / CC BY 2.0 — a Marine Arabic interpreter at the gates of Khafji, 1991 — image modified (cropped)'
        ],
        sources: [
            { title: 'Battle of Khafji (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Battle_of_Khafji' },
            { title: 'The Epic Little Battle of Khafji (Air & Space Forces Magazine)', url: 'https://www.airandspaceforces.com/article/0298khafji/' },
            { title: 'Al-Khafji brief history (US Marine Corps History Division)', url: 'https://www.usmcu.edu/Portals/218/HD/Brief%20Histories/Al-Khafji.pdf' }
        ]
    },
    {
        id: 13,
        name: 'First Battle of Grozny',
        aka: 'First Chechen War',
        years: '1994–1995',
        dates: '31 December 1994 – early March 1995',
        area: [[43.39, 45.60], [43.39, 45.80], [43.26, 45.80], [43.25, 45.62]],
        zone: ['Russia'],
        sides: {
            a: { label: 'Russia', countries: ['Russia'], groups: [] },
            b: { label: 'Chechen separatists', countries: [], groups: ['Chechen Republic of Ichkeria'] }
        },
        backers: { a: [], b: [] },
        equipment: [
            { id: 220, side: 'a' }, { id: 16, side: 'a' }, { id: 101, side: 'a' }, { id: 117, side: 'a' }, { id: 405, side: 'a' }, { id: 301, side: 'b' }
        ],
        clues: [
            'A large conventional army against separatist fighters, many of them veterans of the same army',
            "Wide streets and apartment blocks in a republic's capital, north of a high mountain range",
            "The first main assault, on New Year's Eve, sent armoured columns into the streets with little infantry"
        ],
        battle: "Four Russian armoured columns drove into Grozny on New Year's Eve 1994, expecting light resistance. Small Chechen teams with rocket launchers trapped them, and the 131st Maikop Brigade was almost destroyed near the railway station. Russia turned to heavy shelling and bombing, took the presidential palace in January and held the city by early March. Estimates of civilian deaths run from about 25,000 to 30,000 and are disputed.",
        conflict: "Chechnya declared independence as the Soviet Union broke up in 1991, and Russia sent in troops in December 1994. Chechen fighters retook Grozny in August 1996, and a peace deal ended the war that month. A second war began in 1999 and returned Chechnya to Russian control.",
        images: ['assets/battles/Grozny1.jpg', 'assets/battles/Grozny2.jpg'],
        imageCredits: [
            'Photo: Mikhail Evstafiev / Wikimedia Commons / CC BY-SA 2.5 — a Chechen fighter runs past a burnt-out BMP-2, Grozny, January 1995',
            'Photo: Mikhail Evstafiev / Wikimedia Commons / CC BY-SA 2.5 — a Chechen fighter near the presidential palace, Grozny, January 1995'
        ],
        sources: [
            { title: 'Battle of Grozny (1994–1995) (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Battle_of_Grozny_(1994–1995)' },
            { title: 'First Chechnya War (GlobalSecurity.org)', url: 'https://www.globalsecurity.org/military/world/war/chechnya1.htm' }
        ]
    },
    {
        id: 14,
        name: 'Battle of Tiger Hill',
        aka: 'Kargil War',
        years: '1999',
        dates: '3–4 July 1999',
        area: [[34.53, 75.61], [34.53, 75.72], [34.44, 75.72], [34.44, 75.61]],
        zone: ['India'],
        sides: {
            a: { label: 'India', countries: ['India'], groups: [] },
            b: { label: 'Pakistan', countries: ['Pakistan'], groups: [] }
        },
        backers: { a: [], b: [] },
        equipment: [
            { id: 302, side: 'a' }, { id: 367, side: 'a' }, { id: 178, side: 'b' }
        ],
        clues: [
            'Mountain infantry of one nuclear-armed neighbour against dug-in troops of the other',
            'A bare peak of about 5,000 m, overlooking a vital road and close to a disputed ceasefire line',
            'Climbers fixed ropes on a sheer cliff at night to reach the defenders from an unexpected side'
        ],
        battle: "Pakistani troops of the Northern Light Infantry held Tiger Hill, which overlooks the road from Srinagar to Leh. On 24 June 1999 Indian Mirage 2000s hit it with laser-guided bombs. From 3 July, behind a huge artillery barrage, soldiers of 18 Grenadiers climbed a cliff on ropes while 8 Sikh attacked from another side. India announced the summit's capture on 4 July.",
        conflict: "In early 1999 Pakistani forces occupied heights on the Indian side of the Line of Control in Kashmir, which both countries claim. Pakistan at first said they were local militants. India recaptured most of the heights and Pakistan withdrew from others under international pressure. The war ended on 26 July. India counts 527 dead; figures for Pakistan's losses are disputed.",
        images: ['assets/battles/TigerHill1.jpg', 'assets/battles/TigerHill2.jpg'],
        imageCredits: [
            'Photo: Cgirish / Wikimedia Commons / CC BY-SA 4.0 — Garhwal Rifles soldiers before an assault on another peak in the same war, Point 4700 — image modified (cropped)',
            'Image: Indian Air Force / GODL-India — targeting video of a laser-guided bomb strike on Tiger Hill, 24 June 1999'
        ],
        sources: [
            { title: 'Battle of Tiger Hill (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Battle_of_Tiger_Hill' },
            { title: 'Kargil War (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Kargil_War' },
            { title: 'The air war at Kargil (Air & Space Forces Magazine)', url: 'https://www.airandspaceforces.com/article/0912kargil/' },
            { title: 'Hurriedly configured bombs changed course of Kargil war (The Tribune)', url: 'https://www.tribuneindia.com/news/archive/nation/hurriedly-configured-bombs-changed-course-of-kargil-war-792484' }
        ]
    },
    {
        id: 15,
        name: 'Siege of Marawi',
        aka: 'Battle of Marawi',
        years: '2017',
        dates: '23 May – 23 October 2017',
        area: [[8.03, 124.26], [8.03, 124.32], [7.985, 124.32], [7.975, 124.26]],
        zone: ['Philippines'],
        sides: {
            a: { label: 'Philippines', countries: ['Philippines'], groups: [] },
            b: { label: 'Islamic State-linked militants', countries: [], groups: ['Maute group', 'Abu Sayyaf'] }
        },
        backers: { a: ['United States', 'Australia'], b: [] },
        backerNote: { a: 'surveillance and technical support' },
        equipment: [
            { id: 318, side: 'a' }, { id: 166, side: 'a' }, { id: 301, side: 'b' }
        ],
        clues: [
            'Government troops against local militants who had pledged loyalty to Islamic State',
            'A mainly Muslim lakeside city on a tropical island, in a mostly Catholic country',
            'It began with a failed raid to arrest a militant leader, and lasted five months'
        ],
        battle: "A raid to capture the militant leader Isnilon Hapilon on 23 May 2017 set off a takeover of the city. The army, trained for jungle warfare, fought house to house for five months with air and artillery support. Hapilon and Omar Maute were killed on 16 October. More than 900 militants, 165 soldiers and at least 45 civilians died, and the city centre was left in ruins.",
        conflict: "Muslim separatists have fought the Philippine state on Mindanao since around 1970. By the 2010s some smaller groups had pledged allegiance to Islamic State. The fighting drove out almost all of the city's people and put Mindanao under martial law until the end of 2019. That year a new self-governing Bangsamoro region was set up under an earlier peace deal.",
        images: ['assets/battles/Marawi1.jpg', 'assets/battles/Marawi2.jpg'],
        imageCredits: [
            'Photo: Oliver Marquez, Philippine News Agency / Public domain — air strikes on Marawi, 4 July 2017 — image modified (cropped)',
            'Photo: Mark Jhomel / Wikimedia Commons / CC BY-SA 4.0 — a building set ablaze by air strikes, Marawi, June 2017'
        ],
        sources: [
            { title: 'Siege of Marawi (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Siege_of_Marawi' },
            { title: 'What happened in Marawi? (Al Jazeera)', url: 'https://www.aljazeera.com/news/2017/10/29/what-happened-in-marawi' },
            { title: 'Fighting in Cities: Insights from the Battle of Marawi (Canadian Army Journal)', url: 'https://www.canada.ca/en/army/services/canadian-army-journal/articles/2025/21-2-bajo-insights-from-the-battle-of-marawi.html' }
        ]
    },
    {
        id: 16,
        name: 'US invasion of Grenada',
        aka: 'Operation Urgent Fury',
        years: '1983',
        dates: '25 October – 2 November 1983',
        area: [[12.24, -61.64], [12.18, -61.58], [12.02, -61.66], [11.98, -61.80], [12.07, -61.78], [12.19, -61.73]],
        zone: ['Grenada'],
        sides: {
            a: { label: 'United States and Caribbean allies', countries: ['United States', 'Barbados', 'Jamaica'], groups: ['Eastern Caribbean states'] },
            b: { label: 'Grenada and Cuba', countries: ['Grenada', 'Cuba'], groups: [] }
        },
        backers: { a: [], b: [] },
        equipment: [
            { id: 36, side: 'a' }, { id: 158, side: 'a' }, { id: 116, side: 'a' }, { id: 176, side: 'a' }
        ],
        clues: [
            'US Rangers, Marines and paratroopers against a small revolutionary army and armed Cuban workers',
            'A green volcanic island with an unfinished airport on its south-western tip',
            'About 600 American medical students were flown out'
        ],
        battle: "Six days after Prime Minister Maurice Bishop was executed in a power struggle, US Rangers parachuted onto the unfinished Point Salines airfield while Marines took Pearls airport. Most resistance ended within days. 19 Americans, 45 Grenadian troops and 25 Cubans were killed, along with at least 24 civilians, 18 of them in a mental hospital bombed by mistake.",
        conflict: "Bishop's left-wing movement took power in 1979 and grew close to Cuba, which worried Washington. The US said it acted to protect its citizens and at the request of Caribbean states. The UN General Assembly condemned the invasion by 108 votes to 9. Elections were held in December 1984, and 25 October is now a national holiday, Thanksgiving Day.",
        images: ['assets/battles/Grenada1.jpg', 'assets/battles/Grenada2.jpg'],
        imageCredits: [
            'Photo: MSgt David Goldie, US Department of Defense / Public domain — a US Army Cobra fires its cannon, 25 October 1983 — image modified (cropped)',
            'Photo: SPC Douglas Ide, US Department of Defense / Public domain — Black Hawks landing at Point Salines, 25 October 1983 — image modified (cropped)'
        ],
        sources: [
            { title: 'United States invasion of Grenada (Wikipedia)', url: 'https://en.wikipedia.org/wiki/United_States_invasion_of_Grenada' },
            { title: 'Operation Urgent Fury (US Joint History Office)', url: 'https://www.jcs.mil/Portals/36/Documents/History/Monographs/Urgent_Fury.pdf' }
        ]
    },
    {
        id: 17,
        name: 'Battle of Vukovar',
        aka: 'Croatian War of Independence',
        years: '1991',
        dates: '25 August – 18 November 1991',
        area: [[45.41, 18.93], [45.41, 19.00], [45.36, 19.03], [45.31, 19.08], [45.29, 18.96]],
        zone: ['Croatia'],
        sides: {
            a: { label: 'Croatia', countries: ['Croatia'], groups: [] },
            b: { label: "Yugoslav People's Army and Serb paramilitaries", countries: [], groups: [] }
        },
        backers: { a: [], b: ['Serbia'] },
        backerNote: { b: 'then part of Yugoslavia' },
        equipment: [
            { id: 368, side: 'b' }
        ],
        clues: [
            'About 1,800 defenders, many of them volunteers, against a far larger federal army and paramilitaries',
            'A baroque town on a great river that is now an international border',
            'A shell-torn water tower became its symbol'
        ],
        battle: "Lightly armed defenders held the town for 87 days against tanks, aircraft and up to 12,000 shells and rockets a day. When it fell on 18 November 1991 most of it was in ruins. Two days later more than 200 people were taken from its hospital. The UN war crimes tribunal found that at least 194 of them were murdered near Ovčara, and convicted two Yugoslav army officers.",
        conflict: "Croatia declared independence from Yugoslavia in June 1991. Croatian Serbs, backed by the Yugoslav army and Serbia, took control of about a third of the country. Croatia recaptured most of that land in 1995. Vukovar was handed back peacefully in January 1998, after a period of UN administration.",
        images: ['assets/battles/Vukovar1.jpg', 'assets/battles/Vukovar2.jpg'],
        imageCredits: [
            'Photo: Pudelek (Marcin Szala) / Wikimedia Commons / CC BY-SA 3.0 — a ruined building in Vukovar, 2012 — image modified (cropped)',
            'Photo: anjči / Flickr / CC BY 2.0 — the Vukovar water tower, 2010 — image modified (cropped)'
        ],
        sources: [
            { title: 'Battle of Vukovar (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Battle_of_Vukovar' },
            { title: 'Vukovar and the Ovčara crimes (UN Residual Mechanism for Criminal Tribunals)', url: 'https://www.irmct.org/en/node/9331' }
        ]
    },
    {
        id: 18,
        name: 'Siege of Kobani',
        aka: 'Kobanî, or Ayn al-Arab',
        years: '2014–2015',
        dates: '13 September 2014 – 27 January 2015',
        area: [[36.897, 38.28], [36.897, 38.43], [36.83, 38.45], [36.81, 38.35], [36.83, 38.26]],
        zone: ['Syria', 'Iraq'],
        sides: {
            a: { label: 'Kurdish-led forces and US-led coalition', countries: ['United States', 'Jordan', 'Saudi Arabia', 'United Arab Emirates'], groups: ['YPG and YPJ', 'Iraqi Kurdish peshmerga', 'Free Syrian Army units'] },
            b: { label: 'Islamic State', countries: [], groups: [] }
        },
        backers: { a: [], b: [] },
        equipment: [
            { id: 320, side: 'a' }, { id: 223, side: 'a' }, { id: 18, side: 'a' }, { id: 116, side: 'a' }, { id: 301, side: 'a' }
        ],
        clues: [
            'Kurdish men and women, with coalition aircraft overhead, against Islamic State',
            'A town pressed right up against a closed border, on dry farmland east of a major river',
            "Journalists and a neighbouring army's tank crews watched the fighting from the hills across the border"
        ],
        battle: "Islamic State overran the villages around Kobani in September 2014 and by November held more than half of the town. Kurdish fighters, joined by some Syrian rebels and by Iraqi peshmerga, held on with the help of more than 700 air strikes. They retook the town by 27 January 2015. Monitors counted about 1,000 militants and more than 300 Kurdish fighters killed.",
        conflict: "Islamic State seized large parts of Syria and Iraq in 2014. Kobani was one of its first big defeats, and it began the partnership between the US and Syria's Kurds. Hundreds of thousands of people fled into Turkey. The group lost its last territory in Syria in March 2019.",
        images: ['assets/battles/Kobani1.jpg', 'assets/battles/Kobani2.jpg'],
        imageCredits: [
            'Photo: Voice of America / Public domain — YPG fighters in Kobani, about the end of January 2015 — image modified (cropped)',
            'Photo: Voice of America (Scott Bobb) / Public domain — a coalition air strike on Kobani, 22 October 2014'
        ],
        sources: [
            { title: 'Siege of Kobanî (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Siege_of_Kobanî' },
            { title: 'The Siege of Kobani (Air & Space Forces Magazine)', url: 'https://www.airandspaceforces.com/article/the-siege-of-kobani/' },
            { title: 'Coalition statement on Kobani (DVIDS)', url: 'https://www.dvidshub.net/news/153227' }
        ]
    },
    {
        id: 19,
        name: 'Battle of Misrata',
        aka: 'Libyan civil war',
        years: '2011',
        dates: '18 February – 15 May 2011',
        area: [[32.43, 15.00], [32.40, 15.23], [32.33, 15.23], [32.28, 15.12], [32.30, 15.00]],
        zone: ['Libya'],
        sides: {
            a: { label: 'Rebels and NATO-led air forces', countries: ['United States', 'United Kingdom', 'France'], groups: ['Libyan rebels'] },
            b: { label: 'Gaddafi government forces', countries: ['Libya'], groups: [] }
        },
        backers: { a: [], b: [] },
        equipment: [
            { id: 16, side: 'b' }, { id: 368, side: 'b' }, { id: 167, side: 'b' }, { id: 301, side: 'a' }, { id: 126, side: 'a' }
        ],
        clues: [
            "Rebel townspeople, later helped by NATO aircraft, against a long-ruling leader's tanks and snipers",
            "A Mediterranean port, its country's third-largest city, cut off on every side but the sea",
            'Residents blocked the main street with lorries full of sand to cut off snipers in the tall buildings'
        ],
        battle: "Misrata rose against Muammar Gaddafi in February 2011 and was soon surrounded, with its port the only way in or out. Tanks and snipers fought for Tripoli Street, and rocket and mortar fire hit residential areas. NATO aircraft struck armour around the city. The rebels cleared the centre in late April and took the airport on 11 May. Well over 1,000 people were killed.",
        conflict: "Protests against Gaddafi's 42-year rule became a civil war in February 2011. The UN Security Council authorised action to protect civilians, and air strikes began on 19 March. Tripoli fell in August and Gaddafi was captured and killed on 20 October. Rival armed groups then fought over the country, with a second civil war from 2014 to 2020.",
        images: ['assets/battles/Misrata1.jpg', 'assets/battles/Misrata2.jpg'],
        imageCredits: [
            'Photo: joepyrek / Flickr / CC BY-SA 2.0 — a destroyed T-72 outside Misrata, August 2012 — image modified (cropped)',
            'Photo: joepyrek / Flickr / CC BY-SA 2.0 — a wrecked tank outside Misrata, August 2012 — image modified (resized)'
        ],
        sources: [
            { title: 'Battle of Misrata (2011) (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Battle_of_Misrata_(2011)' },
            { title: 'Battle scars in rebel-held Misurata (Al Jazeera)', url: 'https://www.aljazeera.com/news/2011/5/23/battle-scars-rebel-held-misurata' },
            { title: 'The fight for Tripoli Street (Associated Press, via NBC News)', url: 'https://www.nbcnews.com/news/amp/wbna42903849' }
        ]
    },
    {
        id: 20,
        name: 'Battle of Tskhinvali',
        aka: 'Russo-Georgian War',
        years: '2008',
        dates: '7–11 August 2008',
        area: [[42.30, 43.92], [42.30, 44.02], [42.18, 44.02], [42.18, 43.90]],
        zone: ['Georgia'],
        sides: {
            a: { label: 'Georgia', countries: ['Georgia'], groups: [] },
            b: { label: 'Russia and South Ossetian forces', countries: ['Russia'], groups: ['South Ossetian forces'] }
        },
        backers: { a: [], b: [] },
        equipment: [
            { id: 16, side: 'a' }, { id: 167, side: 'a' }, { id: 374, side: 'b' }
        ],
        clues: [
            "A small country's army against separatists and the much larger neighbour that backed them",
            'A town in the southern foothills of a great mountain range, linked to the north by a road tunnel',
            'The fighting began on the night before the Beijing Olympics opened'
        ],
        battle: "After days of clashes, Georgian forces shelled Tskhinvali, the main town of breakaway South Ossetia, on the night of 7–8 August 2008 and entered it the next day. Russia sent troops through the Roki Tunnel and launched air strikes. Georgian forces pulled back by 11 August. Early Russian claims of up to 2,000 civilian dead were not borne out; later counts were far lower.",
        conflict: "South Ossetia broke from Georgian control in a war in 1991–92. Each side blames the other for the 2008 war. An EU-commissioned inquiry found that the Georgian shelling began the large-scale fighting, after a long build-up of provocations, and that much of Russia's response went beyond reasonable defence. Russia then recognised South Ossetia as independent; most countries regard it as part of Georgia.",
        images: ['assets/battles/Tskhinvali1.jpg', 'assets/battles/Tskhinvali2.jpg'],
        imageCredits: [
            'Photo: Giorgi Abdaladze, Administration of the President of Georgia / CC BY-SA 4.0 — Georgian soldiers during the war, 9 August 2008',
            'Photo: OSinform / Wikimedia Commons / CC BY-SA 3.0 — a burnt-out block of flats in Tskhinvali, 18 August 2008'
        ],
        sources: [
            { title: 'Battle of Tskhinvali (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Battle_of_Tskhinvali' },
            { title: 'EU report on the 2008 war (RFE/RL)', url: 'https://www.rferl.org/a/1840447.html' },
            { title: 'EU report on the Georgia conflict (RTÉ)', url: 'https://www.rte.ie/news/2009/0930/122395-georgia/' },
            { title: 'Up in Flames (Human Rights Watch)', url: 'https://www.hrw.org/report/2009/01/23/flames/humanitarian-law-violations-and-civilian-victims-conflict-over-south' }
        ]
    }
];

// Quotes for the Battle Report: one is picked at random and shown after the guess.
// Each wording was checked against the official text or two independent sources (December 2026).
// "by" says when a quote is reported or translated. "source" is a note for us, not shown in the game.
window.battleQuotes = {
    1: [ // US invasion of Panama
        { text: "As President, I have no higher obligation than to safeguard the lives of American citizens.",
          by: "President George H. W. Bush, announcing the invasion, 20 December 1989",
          source: "Bush Presidential Library public papers; American Rhetoric transcript" },
        { text: "General Noriega's reckless threats and attacks upon Americans in Panama created an imminent danger to the 35,000 American citizens in Panama.",
          by: "President George H. W. Bush, announcing the invasion, 20 December 1989",
          source: "Address transcript (psywarrior.com copy); quoted in American Journal of International Law" }
    ],
    2: [ // Battle of Mogadishu
        { text: "Master Sergeant Gordon returned to the wreckage, recovering a rifle with the last five rounds of ammunition and gave it to the pilot with the words, 'good luck.'",
          by: "Medal of Honor citation for Gary Gordon, killed defending a crashed helicopter's crew",
          source: "US Army Medal of Honor full-text citations, army.mil/medalofhonor/citations27.html; PBS American Valor" },
        { text: "Sergeant First Class Shughart continued his protective fire until he depleted his ammunition and was fatally wounded.",
          by: "Medal of Honor citation for Randall Shughart, who defended the same crew",
          source: "US Army Medal of Honor full-text citations, army.mil/medalofhonor/citations27.html" },
        { text: "We went because only the United States could help stop one of the great human tragedies of this time.",
          by: "President Bill Clinton, addressing the nation four days after the battle, 7 October 1993",
          source: "American Presidency Project, Address to the Nation on Somalia" }
    ],
    3: [ // Second Battle of Fallujah
        { text: "Staff Sergeant Bellavia ultimately cleared an entire enemy-filled house, destroyed four insurgents, and badly wounded a fifth.",
          by: "Medal of Honor citation for David Bellavia, for the night of 10 November 2004",
          source: "army.mil/medalofhonor/bellavia; Cornell military history blog" }
    ],
    4: [ // Operation Anaconda
        { text: "An unqualified and absolute success.",
          by: "General Tommy Franks, the US commander, 18 March 2002. Afghan commanders said many fighters had got away",
          source: "PBS NewsHour; VOA; RFE/RL (18 March 2002)" },
        { text: "He fearlessly charged an enemy bunker, up a steep incline in thigh-deep snow and into hostile fire, directly engaging the enemy.",
          by: "Medal of Honor citation for John Chapman, killed on the peak of Takur Ghar, 4 March 2002",
          source: "Citation as reproduced by Task & Purpose and Wikipedia (John A. Chapman)" }
    ],
    5: [ // Battle of Kyiv
        { text: "The fight is here; I need ammunition, not a ride.",
          by: "President Zelensky, turning down a US offer to evacuate him (reported by AP, citing a US official)",
          source: "AP via CBS News; Kyiv Independent (Zelensky later confirmed it)" },
        { text: "We're all here defending our independence, our country, and it will stay this way.",
          by: "President Zelensky, filmed with his ministers outside his office in Kyiv, 25 February 2022 (translation)",
          source: "AFP translation (Jakarta Post); Business Insider (close variant)" }
    ],
    6: [ // Battle of Goose Green
        { text: "It was time for personal leadership and action.",
          by: "Victoria Cross citation for Lt Col H. Jones, killed leading 2 Para's attack, 28 May 1982",
          source: "London Gazette, 8 October 1982, as transcribed by victoriacross.org.uk; Western Morning News; Veterans Foundation" },
        { text: "This was an action of the utmost gallantry by a Commanding Officer whose dashing leadership and courage throughout the battle were an inspiration to all about him.",
          by: "Victoria Cross citation for Lt Col H. Jones",
          source: "victoriacross.org.uk; Wikipedia (H. Jones), both transcribing the Gazette" }
    ],
    7: [ // Siege of Sarajevo
        { text: "A campaign of sniping and shelling attacks on the civilian population of Sarajevo.",
          by: "The UN war crimes tribunal, on the charge it convicted General Stanislav Galić of, 5 December 2003",
          source: "ICTY judgement summary, icty.org/en/sid/8148; UN News, 5 December 2003" }
    ],
    8: [ // Battle of Baghdad
        { text: "Watching them, one cannot help but think of the fall of the Berlin Wall and the collapse of the Iron Curtain.",
          by: "US Defense Secretary Donald Rumsfeld, as Iraqis pulled down Saddam's statues, 9 April 2003",
          source: "CNN transcript of the Pentagon briefing, 9 April 2003; Scoop (US Defense Department news story)" },
        { text: "There are no American troops in Baghdad.",
          by: "Iraqi Information Minister Mohammed Saeed al-Sahhaf, as US tanks reached the city (as reported; the wording varies)",
          source: "Reuters coverage, April 2003; The Spectator" }
    ],
    9: [ // Battle of Mosul
        { text: "The hour has come and the moment of great victory is near.",
          by: "Iraqi Prime Minister Haider al-Abadi, launching the offensive on state TV, 17 October 2016 (translation)",
          source: "Reuters via Yahoo News; Rudaw live blog, 17 October 2016" },
        { text: "I announce from here the end and the failure and the collapse of the terrorist state of falsehood.",
          by: "Haider al-Abadi, declaring victory in Mosul, 10 July 2017 (translation)",
          source: "Al Jazeera; CBC (10 July 2017)" }
    ],
    10: [ // Siege of Mariupol
        { text: "…has fulfilled its combat mission.",
          by: "Ukraine's General Staff, on the Mariupol garrison, as it ordered the Azovstal defenders to save their lives, 17 May 2022",
          source: "Ukrinform; NBC News; Ukrainska Pravda (17 May 2022)" },
        { text: "In my meeting with President Putin, I therefore stressed the imperative of enabling humanitarian access and evacuations from besieged areas, including first and foremost, Mariupol.",
          by: "UN Secretary-General António Guterres, to the Security Council, 5 May 2022",
          source: "UN News, 5 May 2022 (news.un.org/en/story/2022/05/1117652); UN press release" }
    ],
    11: [ // Battle of Cuito Cuanavale
        { text: "The decisive defeat of the racist army in Cuito Cuanavale was a victory for all Africa.",
          by: "Nelson Mandela, speaking in Cuba, 26 July 1991 (both sides claim the battle)",
          source: "Democracy Now! transcript; The Conversation" }
    ],
    12: [ // Battle of Khafji
        { text: "The mere fact that they launched these attacks indicates they still have a lot of fight left in them.",
          by: "General Norman Schwarzkopf, the coalition commander, as the battle began",
          source: "Air & Space Forces Magazine, February 1998 (article and PDF)" }
    ],
    13: [ // First Battle of Grozny
        { text: "It would be possible to resolve all questions in two hours with one parachute regiment.",
          by: "Russian Defence Minister Pavel Grachev, a month before the assault (translation; versions vary)",
          source: "The Moscow Times (two articles, wording varies)" }
    ],
    14: [ // Battle of Tiger Hill
        { text: "Grenadier Yogendra Singh Yadav displayed the most conspicuous courage, indomitable gallantry, grit and determination under extreme adverse circumstances.",
          by: "Param Vir Chakra citation for Yogendra Singh Yadav, aged 19, who climbed the cliff at Tiger Hill",
          source: "Indian Army citation via Wikipedia; Indian Defence Review" }
    ],
    15: [ // Siege of Marawi
        { text: "Ladies and gentlemen, I hereby declare Marawi City liberated from the terrorist influence.",
          by: "President Rodrigo Duterte, in the city, 17 October 2017",
          source: "ABS-CBN; Philstar (17 October 2017)" }
    ],
    16: [ // US invasion of Grenada
        { text: "First, and of overriding importance, to protect innocent lives, including up to a thousand Americans, whose personal safety is, of course, my paramount concern.",
          by: "President Ronald Reagan, giving his reasons for the invasion, 25 October 1983",
          source: "American Presidency Project, remarks of 25 October 1983" }
    ],
    17: [ // Battle of Vukovar
        { text: "The picture of Vukovar at the 22nd hour of the 87th day will remain forever in the memory of the witnesses of this time.",
          by: "Radio reporter Siniša Glavašević, in his last report, 18 November 1991 (translation). He was killed at Ovčara",
          source: "Index.hr (Croatian text); Wikipedia (translation)" }
    ],
    18: [ // Siege of Kobani
        { text: "Kurdish ground forces, supported by our air component, were successful in retaking the town of Kobani, which again shows the emptiness of Daesh's claims of invincibility.",
          by: "Lieutenant General James Terry, the US-led coalition's commander, January 2015",
          source: "DVIDS 153227; Washington Times, 31 January 2015" }
    ],
    19: [ // Battle of Misrata
        { text: "The city of Misrata is enduring a mediaeval siege, as Qadhafi tries to strangle its population into submission.",
          by: "Barack Obama, David Cameron and Nicolas Sarkozy, in a joint article, April 2011",
          source: "GOV.UK; White House archive (spelling varies)" }
    ],
    20: [ // Battle of Tskhinvali
        { text: "The shelling of Tskhinvali by the Georgian armed forces during the night of 7 to 8 August 2008 marked the beginning of the large-scale armed conflict in Georgia, yet it was only the culminating point of a long period of increasing tensions, provocations and incidents.",
          by: "The EU-commissioned inquiry into the war, September 2009",
          source: "RFE/RL; RTÉ, 30 September 2009" }
    ]
};
