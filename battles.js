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
            { id: 323, side: 'a' }, { id: 350, side: 'a' }, { id: 64, side: 'a' }, { id: 16, side: 'b' },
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
            { id: 245, side: 'b' }, { id: 37, side: 'b' }, { id: 144, side: 'b' }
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
            { id: 167, side: 'b' }, { id: 25, side: 'b' }, { id: 350, side: 'a' }, { id: 178, side: 'a' }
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
    ]
};
