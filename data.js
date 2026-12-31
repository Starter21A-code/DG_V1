window.equipmentData = [
    // === MAIN BATTLE TANKS ===
    {
        id: 1,
        name: "M1 Abrams",
        type: "Main Battle Tank",
        origin: "United States",
        coords: [39.8283, -98.5795],
        images: [
            "assets/m1_abrams_1765118350420.jpg",
            "assets/m1_abrams_bravo.jpg",
            "assets/M1_Abrams_Charlie.jpg"
        ],
        imageCredits: [
            "Photo: Spc. Matthew Marcellus / U.S. Army / Public Domain",
            "Photo: Unknown author / U.S. Army Heritage and Education Center / Public Domain",
            "Photo: Sgt. James Dunn / Wikimedia Commons / Public Domain"
        ],
        specs: { speed: "67 km/h", armament: "120mm M256", operationalRange: "426 km" },
        inService: 1980,
        users: ["United States", "Australia", "Egypt", "Iraq", "Kuwait", "Saudi Arabia", "Morocco", "Poland", "Taiwan", "Ukraine"],
        status: "Active",
        fact: "The M1 Abrams is powered by a 1,500 hp gas turbine engine, giving it exceptional acceleration and allowing it to run on multiple fuel types including jet fuel, diesel, and gasoline.",
        recognitionFeatures: {
            wheels: "7 road wheels per side with significant gap between 1st and 2nd wheel. Drive sprocket at rear (distinctive high mount).",
            hull: "Flat, very long glacis plate. Central driver's hatch. Rear engine deck has large grilles for gas turbine exhaust.",
            armament: "120mm M256 smoothbore gun with large bore evacuator. Coaxial 7.62mm MG.",
            turret: "Large, wide, and angular turret. Bustle rack at rear. Commander's Independent Thermal Viewer (CITV) box on left side (M1A2)."
        }
    },
    {
        id: 2,
        name: "Leopard 2A7",
        type: "Main Battle Tank",
        origin: "Germany",
        coords: [51.1657, 10.4515],
        images: [
            "assets/leopard2_17655118389229.jpg",
            "assets/Leopard_2A7_bravo.jpg",
            "assets/Leopard_2A7_Charlie.jpg"
        ],
        imageCredits: [
            "Photo: Fric.matej / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Boevaya mashina / Wikimedia Commons / CC BY-SA 4.0 — image modified (symbols removed)",
            "Photo: Senior Master Sgt. Richard Ebensberger / U.S. Air Force / Public Domain — image modified (background aircraft removed)"
        ],
        specs: { speed: "70 km/h", armament: "120mm L/55", operationalRange: "450 km" },
        inService: 2014,
        users: ["Germany", "Hungary", "Qatar"],
        status: "Active",
        fact: "The Leopard 2A7 features modular composite armor that can be quickly reconfigured for different threat environments, making it one of the most adaptable main battle tanks in service.",
        recognitionFeatures: {
            wheels: "7 road wheels per side. Torsion bar suspension. Idler at front, sprocket at rear.",
            hull: "Flat glacis plate. Distinctive ventilation grille at right rear for APU. Driver's hatch on front right.",
            armament: "120mm L/55 smoothbore gun - noticeably longer than L/44. Bore evacuator on barrel.",
            turret: "Arrow-shaped (wedge) appliqué armor on turret front. Boxy bustle with cooling system at rear."
        }
    },
    {
        id: 3,
        name: "Al-Khalid (VT-1A)",
        type: "Main Battle Tank",
        origin: "Pakistan / China",
        coords: [30.3753, 69.3451],
        images: [
            "assets/VT_1A.jpg",
            "assets/Al_Khalid_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Shadman Samee / Wikimedia Commons / CC BY-SA 2.0",
            "Photo: Cepasial / Wikimedia Commons / CC BY-SA 4.0"
        ],
        specs: { speed: "72 km/h", armament: "125mm Smoothbore", operationalRange: "500 km" },
        inService: 2001,
        users: ["Pakistan", "Bangladesh", "Morocco", "Myanmar"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6 rubber-tired road wheels. Wavy-shaped side skirts often covering upper tracks. Drive sprocket at rear.",
            hull: "Low profile with ERA blocks on glacis. Driver positioned centrally with single hatch. V-shaped splash guard on glacis.",
            armament: "125mm smoothbore gun with thermal sleeve. 12.7mm anti-aircraft MG mounted on commander's cupola.",
            turret: "Boxy, welded turret with modular composite/ERA armor on front. Smoke grenade dischargers on sides. Storage basket at rear."
        },
        fact: "The Al-Khalid is a joint Pakistan-China development based on the Chinese Type 90-II. Also known as MBT-2000 and VT-1A, it features a powerful 1,200hp engine and an autoloader capable of firing 8 rounds per minute from its 125mm gun."
    },
    {
        id: 4,
        name: "Challenger 2",
        type: "Main Battle Tank",
        origin: "United Kingdom",
        coords: [55.3781, -3.4360],
        images: [
            "assets/challenger2_1765118411349.jpg",
            "assets/Challenger_2_Bravo.jpg",
            "assets/Challenger_2_Charlie.jpg"
        ],
        imageCredits: [
            "Photo: Graeme Main/MOD / Wikimedia Commons / OGL v1.0",
            "Photo: KyūMaruOtami / Wikimedia Commons / CC BY 4.0",
            "Photo: Cpl Rigg/MOD / Wikimedia Commons / OGL v1.0"
        ],
        specs: { speed: "59 km/h", armament: "120mm L30A1", operationalRange: "550 km" },
        inService: 1998,
        users: ["United Kingdom", "Oman", "Ukraine"],
        status: "Active",
        fact: "Ukrainian crews have praised the Challenger 2's accuracy, likening its rifled 120mm gun to a 'sniper rifle among tanks' due to its exceptional precision compared to smoothbore-equipped tanks.",
        recognitionFeatures: {
            wheels: "6 road wheels per side, evenly spaced with prominent rubber rims. Track-return rollers are largely hidden behind the side skirts.",
            hull: "Flat glacis plate with Dorchester composite armor blocks. Driver's hatch on the hull centreline. Distinctive angular appliqué armor panels.",
            armament: "Unique L30A1 120mm rifled gun - one of the few modern MBTs (with India\'s Arjun) still using a rifled barrel. Prominent thermal sleeve. Coaxial 7.62mm chain gun.",
            turret: "Angular wedge-shaped Dorchester armor with distinctive 'arrowhead' profile. Large stowage bins at rear."
        }
    },

    {
        id: 6,
        name: "T-14 Armata",
        type: "Main Battle Tank",
        origin: "Russia",
        coords: [55.7558, 37.6173],
        images: [
            "assets/T_14.jpg",
            "assets/T14_bravo.jpg",
            "assets/T14_Charlie.jpg"
        ],
        imageCredits: [
            "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Boevaya mashina / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0 — image modified (symbols removed)"
        ],
        specs: { speed: "75–80 km/h (claimed)", armament: "125mm 2A82-1M", operationalRange: "500 km" },
        inService: 2024,
        inServiceEstimated: true,
        users: ["Russia"],
        status: "Limited / Pre-series",
        recognitionFeatures: {
            wheels: "7 road wheels per side (unlike 6 on T-72/T-90). Drive sprocket at rear. Idler at front.",
            hull: "Crew capsule at front (3 hatches in line). Unmanned turret. Malachit ERA blocks on sides.",
            armament: "125mm 2A82-1M smoothbore gun (no bore evacuator). Remote 7.62mm MG on turret roof.",
            turret: "Unmanned, angular stealthy design. Active Protection System (Afghanit) sensors and launchers visible."
        },
        fact: "The T-14 Armata houses all three crew members in a protected compartment in the front of the hull, a significant departure from traditional tank architecture designed to enhance crew survivability by separating the personnel from the ammunition and the main gun system."

    },
    {
        id: 7,
        name: "Merkava Mk.4",
        type: "Main Battle Tank",
        origin: "Israel",
        coords: [31.0461, 34.8516],
        images: [
            "assets/merkava4_1765118431134.jpg",
            "assets/Merkava_Mk4_bravo.jpg",
            "assets/Merkava_Mk4_Charlie.jpg"
        ],
        imageCredits: [
            "Photo: MathKnight and Zachi Evenor / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: IDF Spokesperson's Unit / Wikimedia Commons / CC BY-SA 3.0",
            "Photo: IDF Spokesperson's Unit / Wikimedia Commons / CC BY-SA 3.0"
        ],
        specs: { speed: "64 km/h", armament: "120mm MG253", operationalRange: "500 km" },
        inService: 2004,
        users: ["Israel"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6 road wheels with visible coil springs. Drive sprocket at front (unique for MBTs).",
            hull: "Front-mounted engine (exhaust on right side). Rear clamshell doors for infantry/ammo access. Flat, angled glacis.",
            armament: "120mm smoothbore gun with thermal sleeve. 12.7mm M2 heavy MG often on mantlet. Internal 60mm mortar.",
            turret: "Large, saucer/disc-like shape. Distinctive 'ball and chain' curtain on rear bustle overhang."
        },
        fact: "Unlike any other MBT, the Merkava places its engine at the front — deliberately using it as extra armour to protect the crew. The rear clamshell hatch means the tank can even evacuate casualties mid-battle, a design philosophy born from Israel's early and painful tank losses."

    },
    {
        id: 8,
        name: "Type 99A (ZTZ-99)",
        type: "Main Battle Tank",
        origin: "China",
        coords: [35.8617, 104.1954],
        images: [
            "assets/type99a_tank.jpg",
            "assets/Type_99a_bravo.jpg",
            "assets/Type_99a_Charlie.jpg"
        ],
        imageCredits: [
            "Photo: Tyg728 / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Max Smith / Wikimedia Commons / Public Domain",
            "Photo: Tyg728 / Wikimedia Commons / CC BY-SA 4.0 — image modified (cropped, symbols removed)"
        ],
        specs: { speed: "76 km/h (estimated)", armament: "125mm ZPT-98", operationalRange: "600 km (estimated)" },
        inService: 2011,
        users: ["China"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6 road wheels per side. Driver sprocket at rear, idler at front.",
            hull: "Arrow-shaped ERA/composite armor on front. Rear engine deck is raised (unlike Type 96).",
            armament: "125mm ZPT-98 smoothbore gun (50 caliber). 12.7mm QJC-88 heavy MG on roof.",
            turret: "Large, angular welded turret with heavy ERA coverage (arrow-shaped). Large bustle rack. Laser dazzler system (JD-3) on roof."
        },
        fact: "The Type 99A can fire laser-guided anti-tank missiles directly through its 125mm barrel, reportedly hitting targets at over 5 km — well beyond the range of conventional tank ammunition. It can even use this to engage low-flying helicopters, something most tanks simply cannot do."

    },
    {
        id: 9,
        name: "K2 Black Panther",
        type: "Main Battle Tank",
        origin: "South Korea",
        coords: [35.9078, 127.7669],
        images: [
            "assets/k2_black_panther.jpg",
            "assets/K2_black_panther_bravo.jpg",
            "assets/K2_Black_Panther_Charlie.jpg"
        ],
        imageCredits: [
            "Photo: Staff Sgt. Matthew Foster / U.S. National Guard / Public Domain",
            "Photo: Simta / Wikimedia Commons / CC BY-SA 3.0 — image modified (symbols removed)",
            "Photo: Staff Sgt. Jason Cochran / U.S. Air Force / Public Domain"
        ],
        specs: { speed: "70 km/h", armament: "120mm L/55", operationalRange: "450 km" },
        inService: 2014,
        users: ["South Korea", "Poland"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6 road wheels per side with rubber tires. Advanced In-arm Suspension Unit (ISU) allows distinctive 'kneeling' capability.",
            hull: "Driver positioned front-center. Heavy composite armor.",
            armament: "Long 120mm L/55 smoothbore gun with thermal sleeve. Bustle-mounted autoloader eliminates need for loader's hatch.",
            turret: "Flat, angular turret with MAWS radar plates on frontal cheeks. Large bustle rack at rear."
        },
        fact: "The K2's hydropneumatic suspension can actively raise, lower, and tilt the entire hull — allowing the tank to 'bow' its nose to fire uphill or adopt a low hull-down position that would be physically impossible for a conventional tank."
    },

    {
        id: 120,
        name: "Chonma-2",
        type: "Main Battle Tank",
        origin: "North Korea",
        coords: [39.0194, 125.7381],
        images: [
            "assets/Chonma_2.png",
            "assets/Chonma_2_Bravo.png"
        ],
        imageCredits: [
            "Photo: Арт123ПК / Wikimedia Commons / CC BY-SA 4.0 — image modified (background removed)",
            "Photo: Арт123ПК / Wikimedia Commons / CC BY-SA 4.0 — image modified (background removed)"
        ],
        specs: { speed: "65 km/h (estimated)", armament: "125mm smoothbore", operationalRange: "500 km (estimated)" },
        inService: 2020,
        inServiceEstimated: true,
        users: ["North Korea"],
        status: "Active",
        fact: "Officially named 'Cheonma-2', this tank represents a significant leap in North Korean armor design, reportedly featuring composite armor, active protection systems (APS), and external similarities to modern tanks like the M1A2 Abrams and T-14 Armata.",
        recognitionFeatures: {
            wheels: "7 road wheels per side (distinct from older 6-wheel designs).",
            hull: "Modern composite armor with ERA blocks. Driver likely centrally positioned.",
            armament: "125mm main gun with muzzle reference system. Bulsae-3 anti-tank missiles on turret side.",
            turret: "Angular welded turret with slat armor at rear. Active Protection System sensors visible."
        }
    },
    {
        id: 113,
        name: "M109 Paladin",
        type: "Artillery",
        origin: "United States",
        coords: [39.8283, -98.5795],
        images: [
            "assets/M109.jpg",
            "assets/M109_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Staff Sgt. Richard Wrigley / U.S. Army / Public Domain",
            "Photo: SPEC. 5 Vince Werner / U.S. Government / Public Domain"
        ],
        specs: { speed: "56 km/h", armament: "155mm M284", maximumRange: "30 km" },
        inService: 1963,
        users: ["United States", "Austria", "Bahrain", "Brazil", "Chile", "Egypt", "Greece", "Indonesia", "Iran", "Iraq", "Israel", "Jordan", "Kuwait", "Latvia", "Lebanon", "Morocco", "Pakistan", "Peru", "Portugal", "Saudi Arabia", "South Korea", "Spain", "Switzerland", "Taiwan", "Thailand", "United Arab Emirates", "Ukraine"],
        status: "Active",
        fact: "The M109 is one of the most widely produced self-propelled artillery systems in the world, with over 10,000 units built. First introduced in 1963 for the Vietnam War, it has been continuously upgraded through variants (A1-A7), with the latest M109A7 featuring enhanced armor and automation. Its 155mm howitzer can fire GPS-guided Excalibur rounds up to 40km away.",
        recognitionFeatures: {
            wheels: "Tracked, with seven small road wheels per side, the drive sprocket at the front and no return rollers.",
            hull: "Low, flat-sided aluminium hull with the driver's hatch front left and the engine at the front right. The big turret sits well to the rear.",
            armament: "Long 155mm barrel with a fume extractor and a double-baffle muzzle brake. On the road it rests in a travel lock on the front glacis.",
            turret: "Very large, box-shaped rear turret with vertical sides and a big rear bustle door, and a cupola with a .50 cal machine gun on the right of the roof."
        }
    },
    {
        id: 124,
        name: "2S35 Koalitsiya-SV",
        type: "Artillery",
        origin: "Russia",
        coords: [55.7558, 37.6173],
        images: [
            "assets/2s35.jpg",
            "assets/2S35_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Vitaly V. Kuzmin / vitalykuzmin.net / CC BY-SA 3.0",
            "Photo: Vitaly V. Kuzmin / vitalykuzmin.net / CC BY-SA 4.0"
        ],
        specs: { speed: "60 km/h", armament: "152mm 2A88", maximumRange: "70 km (claimed)" },
        inService: 2023,
        users: ["Russia"],
        status: "Active",
        fact: "The 2S35 Koalitsiya-SV features a revolutionary unmanned turret with the crew housed in an armored capsule. Its 152mm gun is claimed to fire up to 16 rounds per minute and reach targets at 70 km, well beyond the standard range of most Western howitzers. An early design considered twin barrels but this was abandoned.",
        recognitionFeatures: {
            wheels: "Tracked T-90-based chassis with six or seven large road wheels and side skirts.",
            hull: "Long tank-style hull, with the crew in an armoured capsule at the front of the hull rather than in the turret.",
            armament: "Very long 152mm 2A88 barrel with a multi-baffle muzzle brake.",
            turret: "Huge, slab-sided, uncrewed turret that is taller and longer than the Msta's, with a remote 12.7mm Kord weapon station on top."
        }
    },
    {
        id: 125,
        name: "2S7 Pion",
        type: "Artillery",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        images: [
            "assets/2s7.jpg",
            "assets/2S7_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Nickel nitride / Wikimedia Commons / CC0 1.0",
            "Photo: Boevaya mashina / Wikimedia Commons / CC BY-SA 4.0"
        ],
        specs: { speed: "50 km/h", armament: "203mm 2A44", maximumRange: "47.5 km" },
        inService: 1976,
        users: ["Russia", "Ukraine", "Azerbaijan", "Georgia", "North Korea", "Angola"],
        status: "Active",
        fact: "The 2S7 Pion is the world's most powerful self-propelled gun, firing 110kg shells from its massive 203mm cannon. It can deliver tactical nuclear strikes and has an audible alarm that sounds for 5 seconds before firing to warn nearby personnel of the immense concussive blast.",
        recognitionFeatures: {
            wheels: "Tracked, with seven road wheels per side on a long, low chassis.",
            hull: "Very long, open-backed chassis with an armoured crew cab at the front and a large hydraulic recoil spade that lowers at the rear.",
            armament: "Enormous 203mm gun with no muzzle brake, mounted completely in the open at the rear of the vehicle.",
            turret: "No turret: the gun sits on an exposed mount, and the crew serve it from platforms beside the gun."
        }
    },
    {
        id: 11,
        name: "Zulfiqar-3",
        type: "Main Battle Tank",
        origin: "Iran",
        coords: [32.4279, 53.6880],
        images: [
            "assets/zulfiqar_3.jpg",
            "assets/Zulfiqar_3_bravo.jpg"
        ],
        imageCredits: [
            "Photo: M-ATF / military.ir / CC BY-SA 3.0 Unported — image modified (symbols removed)",
            "Photo: M-ATF / military.ir / CC BY-SA 3.0 Unported — image modified (symbols removed)"
        ],
        specs: { speed: "70 km/h (claimed)", armament: "125mm smoothbore", operationalRange: "450 km (claimed)" },
        inService: 2016,
        inServiceEstimated: true,
        users: ["Iran"],
        status: "Active",
        recognitionFeatures: {
            wheels: "7 road wheels per side (unlike 6 on earlier Zulfiqars). Skirts cover upper track.",
            hull: "Boxy hull resembling US Abrams. Driver's hatch front-center. Sloped glacis.",
            armament: "125mm 2A46M smoothbore gun (auto-loaded). 12.7mm DShK MG on commander's hatch.",
            turret: "Angular, welded turret resembling Abrams. Large bustle rack. Meteorological mast often visible."
        },
        fact: "Iran developed the Zulfiqar using design cues from American M60 Pattons — inherited from the Shah's pre-revolution army — and Soviet T-72s, making it one of the few tanks in the world built by blending the hardware of Cold War rivals."

    },
    {
        id: 12,
        name: "Arjun Mk 1A",
        type: "Main Battle Tank",
        origin: "India",
        coords: [20.5937, 78.9629],
        images: [
            "assets/arjun_mk2.jpg",
            "assets/Arjun_Mk2_Bravo.jpg",
            "assets/Arjun_Mk2_Charlie.jpg"
        ],
        imageCredits: [
            "Photo: Anirvan Shukla / Wikimedia Commons / CC BY-SA 3.0",
            "Photo: Anirvan Shukla / Wikimedia Commons / CC BY-SA 3.0",
            "Photo: DRDO / Wikimedia Commons / GODL-India — image modified (symbols removed)"
        ],
        specs: { speed: "58 km/h", armament: "120mm rifled gun", operationalRange: "450 km" },
        inService: 2028,
        notInService: "Not yet in service (expected 2028 or later)",
        inServiceEstimated: true,
        users: ["India"],
        status: "Ordered - Deliveries Delayed",
        recognitionFeatures: {
            wheels: "7 road wheels per side (distinctive count). Hydropneumatic suspension. Large side skirts covering upper tracks.",
            hull: "Heavy Kanchan composite armor with wedge-shaped reactive armor blocks on glacis. Driver's hatch on right.",
            armament: "120mm rifled gun with thermal sleeve and fume extractor. Resembles British 120mm guns but on a larger turret.",
            turret: "Boxy composite turret with arrow-shaped add-on armor modules on front. Prominent RCWS (Remote Controlled Weapon Station) on roof."
        },
        fact: "Despite taking over 30 years from initial concept to service — one of the longest MBT development timelines in history — the Arjun reportedly outperformed the Russian T-90S in Indian Army desert trials in 2010, vindicating decades of domestic investment."
    },
    {
        id: 151,
        name: "BM Oplot",
        type: "Main Battle Tank",
        origin: "Ukraine",
        coords: [50.4501, 30.5234],
        images: [
            "assets/T84_Oplot.jpg",
            "assets/T84_Oplot_Bravo.jpg",
            "assets/T84_Oplot_Charlie.jpg"
        ],
        imageCredits: [
            "Photo: VoidWanderer / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: VoidWanderer / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: 7th Army Training Command / Wikimedia Commons / Public Domain — image modified (symbols removed)"
        ],
        specs: { speed: "70 km/h", armament: "125mm KBA-3", operationalRange: "540 km" },
        inService: 1999,
        users: ["Ukraine", "Thailand"],
        status: "Active",
        fact: "The T-84 Oplot is Ukraine's most advanced domestically-produced tank, evolved from the Soviet T-80. It features the Varta optronic countermeasures system with laser warning sensors and an infrared jammer that can deceive incoming anti-tank guided missiles. Thailand operates 49 Oplots alongside Chinese VT-4 tanks.",
        recognitionFeatures: {
            wheels: "6 dual rubber-tyred road wheels per side. Torsion bar suspension with hydraulic shock absorbers on 1st, 2nd, and 6th stations. Drive sprocket at rear.",
            hull: "Low Soviet-style profile with well-sloped glacis. Modular Duplet ERA blocks on front and sides. Driver centrally positioned with hatch opening to right. Large hinged rubber side skirts.",
            armament: "125mm KBA-3 smoothbore gun with thermal sleeve. 12.7mm anti-aircraft MG on commander's cupola. Coaxial 7.62mm MG.",
            turret: "All-welded turret (unlike cast T-80UD turret). Hexagonal shape when viewed from above. Duplet ERA panels on front and sides. Commander's cupola on right, gunner's hatch on left."
        }
    },
    {
        id: 13,
        name: "Leclerc",
        type: "Main Battle Tank",
        origin: "France",
        coords: [46.2276, 2.2137],
        images: [
            "assets/leclerc.jpg",
            "assets/Leclerc_bravo.jpg",
            "assets/Leclerc_Charlie.jpg"
        ],
        imageCredits: [
            "Photo: Daniel Steger / OpenPhoto.net / CC BY-SA 2.5",
            "Photo: David Monniaux / Wikimedia Commons / CC BY-SA 2.0 France",
            "Photo: Staff Sgt. Kathleen Polanco / U.S. Army / Public Domain — image modified (symbols removed)"
        ],
        specs: { speed: "71 km/h", armament: "120mm CN120-26", operationalRange: "550 km" },
        inService: 1992,
        users: ["France", "United Arab Emirates", "Jordan"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6 road wheels per side. Hydropneumatic suspension system. Drive sprocket at rear, idler at front. Side skirts often cover upper track.",
            hull: "Compact hull length (approx 6.9m). Driver positioned at front-left. Modular composite armor on glacis.",
            armament: "120mm CN 120-26 smoothbore gun (52 caliber) - notably longer than typical L/44 guns. Thermal sleeve and compressed air fume extractor.",
            turret: "Distinctive low-profile turret with modular armor. Autoloader bustle at rear separates crew from ammo."
        },
        fact: "The Leclerc was one of the first Western main battle tanks with an automatic loader (Sweden's turretless Strv 103 had one in 1967), which cut its crew to three and lets it fire up to 12 rounds a minute. It was also among the first tanks with an integrated battlefield management system, showing crews the real-time positions of friendly and enemy forces."
    },
    {
        id: 155,
        name: "C1 Ariete",
        type: "Main Battle Tank",
        origin: "Italy",
        coords: [41.9028, 12.4964],
        images: [
            "assets/C1_Ariete.jpg",
            "assets/C1_Ariete_Bravo.jpg",
            "assets/C1_Ariete_Charlie.jpg"
        ],
        imageCredits: [
            "Photo: Italian Army / esercito.difesa.it / CC BY 2.5",
            "Photo: Kaminski / Wikimedia Commons / CC BY-SA 3.0",
            "Photo: 7th Army Training Command / Wikimedia Commons / CC BY 2.0 — image modified (symbols removed)"
        ],
        specs: { speed: "65 km/h", armament: "120mm OTO Melara L/44", operationalRange: "600 km" },
        inService: 1995,
        users: ["Italy"],
        status: "Active",
        fact: "The C1 Ariete is the first main battle tank designed in Italy for the Italian Army (the earlier OTO Melara OF-40 was built only for export), with 200 built by OTO Melara and IVECO. It shares the TURMS fire control system with the B1 Centauro tank destroyer and was designed specifically for the Italian Army's needs in the European theatre.",
        recognitionFeatures: {
            wheels: "7 road wheels per side with pronounced gaps. Torsion bar suspension. Drive sprocket at rear, idler at front. Rubber side skirts.",
            hull: "Welded steel hull with composite armor on front. Driver's hatch on front-left. Sloped glacis plate. Exhaust on rear left side.",
            armament: "120mm OTO Melara L/44 smoothbore gun with thermal sleeve and bore evacuator. Coaxial 7.62mm MG. Commander's 7.62mm MG on roof.",
            turret: "Angular welded turret with composite armor inserts. Distinctive flat turret roof. Smoke grenade launchers on turret sides. Large bustle rack at rear."
        }
    },
    {
        id: 14,
        name: "Type 10",
        type: "Main Battle Tank",
        origin: "Japan",
        coords: [36.2048, 138.2529],
        images: [
            "assets/type_10.jpg",
            "assets/Type10_bravo.jpg",
            "assets/Type10_Charlie.jpg"
        ],
        imageCredits: [
            "Photo: TGoto / Wikimedia Commons / Public Domain",
            "Photo: Los688 / Wikimedia Commons / CC0 1.0",
            "Photo: Japan Ground Self-Defense Force / Wikimedia Commons / CC BY-SA 3.0"
        ],
        specs: { speed: "70 km/h", armament: "120mm L/44", operationalRange: "500 km" },
        inService: 2012,
        users: ["Japan"],
        users: ["Japan"],
        status: "Active",
        recognitionFeatures: {
            wheels: "5 large road wheels per side (distinctive count). Hydropneumatic active suspension (variable ride height).",
            hull: "Modular ceramic/composite armor. Rubber side skirts. Headlights recessed in front armor.",
            armament: "120mm L/44 smoothbore gun with thermal sleeve. 12.7mm M2 MG on roof.",
            turret: "Wedge-shaped modular armor on front/sides. Boxy bustle with autoloader. Smoke dischargers embedded under armor."
        },
        fact: "Japan's Type 10 was engineered to fit the country's civilian road network and bridge weight limits, making it one of the lightest modern MBTs at around 44 tonnes. Its digital C4I system also lets an entire armoured unit share real-time targeting data."

    },
    {
        id: 15,
        name: "Olifant",
        type: "Main Battle Tank",
        origin: "South Africa",
        coords: [-30.5595, 22.9375],
        images: [
            "assets/Olifant.png",
            "assets/Olifant_bravo.jpg",
            "assets/Olifant_Charlie.jpg"
        ],
        imageCredits: [
            "Photo: Spore1200 / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Danie van der Merwe / Flickr / CC BY 2.0",
            "Photo: Bob Adams / Wikimedia Commons / CC BY-SA 2.0 — image modified (background vehicle removed)"
        ],
        specs: { speed: "58 km/h", armament: "105mm rifled gun", operationalRange: "350 km" },
        inService: 1976,
        users: ["South Africa"],
        status: "Active",
        fact: "The Olifant (Afrikaans for 'Elephant') is South Africa's main battle tank, developed from the British Centurion and upgraded over decades to remain competitive with modern armor.",
        recognitionFeatures: {
            wheels: "6 road wheels per side (Centurion lineage). Side skirts often have 'saw-tooth' bottom edge.",
            hull: "Boxy hull with driver's hatch on right. V-shaped 'bush basher' bar often on lower front glacis.",
            armament: "105mm rifled GT3B gun (L7 derivative) with thermal sleeve and fume extractor. Coaxial 7.62mm MG.",
            turret: "Boxy, welded turret with large bustle rack at rear. Distinctive wedge-shaped additional armor on front."
        }

    },
    {
        id: 16,
        name: "T-72",
        type: "Main Battle Tank",
        origin: "Soviet Union",
        coords: [56.3269, 44.0059],
        images: [
            "assets/T72.jpg",
            "assets/T72_Bravo.jpg",
            "assets/T72_Charlie.jpg"
        ],
        imageCredits: [
            "Photo: Turkmen / Wikimedia Commons / CC BY 4.0 — image modified (symbols removed)",
            "Photo: Vitaly V. Kuzmin / vitalykuzmin.net / CC BY-SA 4.0",
            "Photo: Sgt. Kalie Jones / U.S. Army / Public Domain"
        ],
        specs: { speed: "60 km/h", armament: "125mm 2A46M", operationalRange: "500 km" },
        inService: 1973,
        users: ["Russia", "India", "Iraq", "Poland", "Ukraine", "Belarus", "Algeria", "Angola", "Armenia", "Azerbaijan", "Bulgaria", "Croatia", "Ethiopia", "Georgia", "Hungary", "Iran", "Kazakhstan", "Kyrgyzstan", "Laos", "Malaysia", "Mongolia", "Morocco", "Myanmar", "Nicaragua", "Nigeria", "Serbia", "Slovakia", "South Sudan", "Sudan", "Tajikistan", "Turkmenistan", "Uganda", "Uzbekistan", "Venezuela", "Yemen"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6 large die-cast road wheels (starfish pattern). Distinctly larger than T-64/T-80 wheels.",
            hull: "Low markings. V-shaped splash guard on glacis. Exhaust port on left side (above last wheel).",
            armament: "125mm 2A46 smoothbore gun with thermal sleeve and bore evacuator. IR searchlight to right of gun.",
            turret: "Low, rounded cast turret ('Frying Pan'). External fuel drums often mounted at rear."
        },
        fact: "The T-72 is one of the most widely produced tanks in history, with over 25,000 units built and service in 40+ countries."

    },
    {
        id: 115,
        name: "BMPT Terminator",
        type: "Tank Support Vehicle",
        origin: "Russia",
        coords: [56.8389, 60.6057],
        images: [
            "assets/BMPT.jpg",
            "assets/BMPT_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Vitaly V. Kuzmin / vitalykuzmin.net / CC BY-SA 4.0",
            "Photo: VoidWanderer / Wikimedia Commons / CC BY-SA 4.0"
        ],
        specs: { speed: "60 km/h", armament: "2x 30mm 2A42, 4x 9M120 Ataka", operationalRange: "550 km" },
        inService: 2018,
        users: ["Russia", "Kazakhstan", "Algeria"],
        status: "Active",
        fact: "The BMPT 'Terminator' was developed from combat experiences in Afghanistan and Chechnya, where tanks proved vulnerable in urban environments. Built on the T-72 chassis, it features dual 30mm autocannons, four Ataka missile launchers, and a crew of 5 to provide dedicated protection to tanks against infantry threats.",
        recognitionFeatures: {
            wheels: "Tracked T-72/T-90 tank chassis, with six road wheels per side and side skirts.",
            hull: "Tank hull covered in Kontakt-5 or Relikt ERA blocks, with slat armour around the rear.",
            armament: "Twin 30mm 2A42 autocannons side by side, plus four Ataka ATGM tubes in armoured boxes on each side of the turret. Early versions also had two hull-mounted grenade launchers.",
            turret: "Low, uncrewed turret whose armoured missile pods stick out on either side, making the vehicle look wide and bristling."
        }
    },
    {
        id: 118,
        name: "Altay",
        type: "Main Battle Tank",
        origin: "Turkey",
        coords: [39.9334, 32.8597],
        images: [
            "assets/Altay_Tank.jpg",
            "assets/Altay_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Emir GEÇIR / Wikimedia Commons / CC0 1.0",
            "Photo: CeeGee / Wikimedia Commons / CC BY-SA 4.0"
        ],
        specs: { speed: "65 km/h", armament: "120mm L/55", operationalRange: "450 km" },
        inService: 2025,
        users: ["Turkey"],
        status: "Active",
        status: "Active",
        recognitionFeatures: {
            wheels: "7 rubber-tired road wheels. Passive in-arm suspension units (not the K2's active hydropneumatic system). Drive sprocket at rear with idler at front.",
            hull: "Heavy modular composite armor with noticeable Roketsan ERA packages on glacis. Driver on right.",
            armament: "120mm L/55 smoothbore gun (MKE production) with thermal sleeve. 7.62mm coaxial MG.",
            turret: "Distinctive angular turret with AKKOR Active Protection System radars on corners. Remote weapon station options on roof."
        },
        fact: "The Altay is Turkey's first domestically developed main battle tank, named after General Fahrettin Altay. Mass production began in 2025, with the design based on technology transfer from South Korea's K2 Black Panther. It features the AKKOR Active Protection System providing 360-degree defense against anti-tank missiles and a 1,500 hp engine giving it exceptional mobility."
    },
    {
        id: 119,
        name: "MT-LB",
        type: "Multi-Purpose Tracked Vehicle",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        image: "assets/MTLB.jpg",
        specs: { speed: "61 km/h", armament: "7.62mm PKT MG", operationalRange: "500 km" },
        inService: 1970,
        users: ["Russia", "Ukraine", "Bulgaria", "Finland", "Belarus", "Kazakhstan", "Angola", "Armenia", "Azerbaijan", "Bangladesh", "Democratic Republic of the Congo", "Eritrea", "Georgia", "Iraq", "Moldova", "Myanmar", "Nigeria", "North Korea", "North Macedonia", "Syria", "Uruguay", "Vietnam"],
        status: "Active",
        fact: "The MT-LB (Multi-purpose Towing Vehicle Light Armoured) is a highly versatile Soviet-era tracked vehicle that entered service in 1970. Fully amphibious and capable of carrying 11 passengers plus a 2-person crew, it has served as an artillery tractor, armored personnel carrier, command vehicle, and platform for numerous weapon systems. Its combination of reliability, low silhouette, and adaptability has made it one of the most widely used tracked vehicles globally.",
        imageCredit: "Photo: DON S. Montgomery / U.S. Navy / Public Domain",
        recognitionFeatures: {
            wheels: "Tracked, with six small road wheels per side and no return rollers. The wide tracks give it low ground pressure for snow and swamp.",
            hull: "Very low, flat, boat-shaped hull with the crew cab at the front, the engine behind it and two large rear doors. It is amphibious.",
            armament: "Usually just a small 7.62mm PKT machine gun in a tiny cone-shaped turret at the front right.",
            turret: "Minimal: a small one-man machine-gun turret on the front right of the cab roof."
        }
    },

    // === FIGHTER AIRCRAFT ===
    {
        id: 17,
        name: "F-35 Lightning II",
        type: "Fighter Aircraft",
        origin: "United States",
        coords: [38.8814, -77.0365],
        images: [
            "assets/f35.jpg",
            "assets/F35_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Noah Wulf / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: U.S. Air Force / Public Domain"
        ],
        specs: { speed: "Mach 1.6", armament: "AIM-120, GBU-31", combatRadius: "1,240 km" },
        inService: 2015,
        users: ["United States", "United Kingdom", "Italy", "Netherlands", "Australia", "Norway", "Japan", "Israel", "South Korea", "Denmark", "Belgium", "Poland"],
        status: "Active",
        recognitionFeatures: {
            wings: "Mid-mounted, trapezoidal wings. Smaller span than F-22.",
            engine: "Single turbofan engine. Conventional round exhaust nozzle.",
            fuselage: "Blended wing-body stealth design. Thicker/heavier appearance than F-22.",
            tail: "Twin outward-canted vertical stabilizers. Horizontal stabilators."
        },
        fact: "The F-35 comes in three versions: the conventional-runway F-35A, the F-35B and the carrier-based F-35C. The F-35B is the one the UK flies from its carriers; a shaft-driven lift fan behind its cockpit and a swivelling exhaust nozzle let it make short take-offs and vertical landings. Israel was the first country to use the F-35 in combat, in 2018."
    },
    {
        id: 122,
        name: "Mitsubishi F-2",
        type: "Fighter Aircraft",
        origin: "Japan",
        coords: [36.2048, 138.2529],
        images: [
            "assets/Mitsubishi_F2.jpg",
            "assets/Mitsubishi_F2_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Marine Cpl. Ashleigh Bryant / U.S. Air Force / Public Domain",
            "Photo: Jerry Gunner / Wikimedia Commons / CC BY-SA 2.0"
        ],
        specs: { speed: "Mach 2.0", armament: "20mm JM61A2, ASM-2", combatRadius: "833 km" },
        inService: 2000,
        users: ["Japan"],
        status: "Active",
        fact: "The Mitsubishi F-2, nicknamed 'Viper Zero', was the first operational military aircraft in the world to feature an AESA (Active Electronically Scanned Array) radar - beating even the F-22 Raptor. Based on the F-16 but 25% larger, it was developed specifically for Japan's anti-ship strike mission.",
        recognitionFeatures: {
            wings: "Larger, wider wings than F-16 (25% more area). Mid-mounted with extended leading edge.",
            engine: "Single F110-GE-129 turbofan. Oval air intake under fuselage like F-16.",
            fuselage: "Longer, wider nose than F-16 (houses AESA radar). Three-piece canopy instead of one-piece.",
            tail: "Single vertical stabilizer. Two ventral fins. Similar to F-16 but slightly larger."
        }
    },
    {
        id: 123,
        name: "F-15J Eagle",
        type: "Fighter Aircraft",
        origin: "Japan",
        coords: [36.2048, 138.2529],
        images: [
            "assets/F15j.jpg",
            "assets/F15j_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Balon Greyjoy / Wikimedia Commons / CC0 1.0",
            "Photo: Balon Greyjoy / Wikimedia Commons / CC0 1.0"
        ],
        specs: { speed: "Mach 2.5", armament: "20mm M61 Vulcan, AAM-4", ferryRange: "4,600 km" },
        inService: 1981,
        users: ["Japan"],
        status: "Active",
        fact: "Japan was long the largest export operator of the F-15 Eagle, with over 200 F-15J/DJs built under license by Mitsubishi. JASDF fighters have scrambled more than 1,000 times in a single year to intercept Chinese and Russian aircraft approaching Japanese airspace.",
        recognitionFeatures: {
            wings: "High-mounted, swept wings with distinctive large area. Twin vertical stabilizers.",
            engine: "Twin F100 turbofans with large rectangular intakes on fuselage sides.",
            fuselage: "Large, wide fuselage with tandem cockpit. Broad flat underside.",
            tail: "Twin outward-canted vertical stabilizers. All-moving horizontal stabilators."
        }
    },
    {
        id: 18,
        name: "F-16 Fighting Falcon",
        type: "Fighter Aircraft",
        origin: "United States",
        coords: [33.9425, -118.4081],
        images: [
            "assets/F16.jpg",
            "assets/F16_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Staff Sgt. Cherie A. Thurlby / U.S. Air Force / Public Domain",
            "Photo: Łukasz Golowanow / Konflikty.pl / Attribution"
        ],
        specs: { speed: "Mach 2+", armament: "M61A1 Vulcan 20mm", combatRadius: "550 km" },
        inService: 1978,
        users: ["United States", "Israel", "Turkey", "South Korea", "Belgium", "Poland", "Taiwan", "Ukraine", "Egypt", "Greece", "Pakistan", "United Arab Emirates", "Jordan", "Chile", "Singapore", "Thailand", "Romania", "Indonesia", "Portugal"],
        status: "Active",
        fact: "The F-16 Fighting Falcon is the world's most common fixed-wing military aircraft, with over 4,600 built and operated by 25+ nations. Its frameless bubble canopy provides exceptional visibility.",
        recognitionFeatures: {
            wings: "Mid-mounted, cropped delta wings. Strakes (leading edge extensions) run from wing root to nose.",
            engine: "Single large turbofan engine. Distinctive oval air intake under the fuselage.",
            fuselage: "Single engine configuration. Bubble canopy offers 360-degree visibility.",
            tail: "Single vertical stabilizer. Two ventral fins under the tail section."
        }
    },
    {
        id: 19,
        name: "A-10 Thunderbolt II",
        type: "Attack Aircraft",
        origin: "United States",
        coords: [32.8998, -105.9603],
        images: [
            "assets/A10_Thunderbolt_2.jpg",
            "assets/A10_Thunderbolt2_bravo.jpg"
        ],
        imageCredits: [
            "Photo: Master Sgt. William Greer / U.S. Air Force / Public Domain",
            "Photo: Senior Airman Audree Campbell / U.S. Air Force / Public Domain"
        ],
        specs: { speed: "706 km/h", armament: "GAU-8/A Avenger 30mm", combatRadius: "460 km" },
        inService: 1977,
        users: ["United States"],
        status: "Active",
        fact: "The A-10 'Warthog' is built around its devastating 30mm GAU-8/A Avenger rotary cannon, which fires 3,900 rounds per minute and can destroy tanks from miles away. The aircraft is famously durable and can fly with one engine, one tail, one elevator and half of a wing missing.",
        recognitionFeatures: {
            wings: "Low-mounted, straight leading/trailing edges. Hoerner tips. Large surface area.",
            engine: "Two TF34 turbofans mounted high on rear fuselage nacelles. Shielded by twin tails.",
            fuselage: "Robust, straight design. Cockpit forward of wings. GAU-8 cannon protrudes from nose.",
            tail: "Twin vertical stabilizers on payload-shielding horizontal stabilizer."
        }
    },
    {
        id: 20,
        name: "JAS 39 Gripen D",
        type: "Fighter Aircraft",
        origin: "Sweden",
        coords: [60.1282, 18.6435],
        image: "assets/gripen_1765118486549.jpg",
        specs: { speed: "Mach 2", armament: "IRIS-T, AIM-120, RBS-15", combatRadius: "800 km" },
        inService: 2003,
        users: ["Sweden", "Czech Republic", "Hungary", "South Africa", "Thailand"],
        status: "Active",
        recognitionFeatures: {
            wings: "Delta wing configuration. Large all-moving canards mounted on air intakes.",
            engine: "Single Volvo RM12 turbofan engine. Round exhaust nozzle.",
            fuselage: "Sleek, unstable aerodynamic design. Tandem two-seat cockpit. Pitot tube on nose.",
            tail: "Vertical stabilizer only (no horizontal tail). Delta wing provides lift/control."
        },
        fact: "The JAS 39 Gripen D is the two-seat tandem variant of the Gripen C, developed for operational training and specialist missions while retaining full combat capability. Unlike the single-seat C-model, the D forgoes the internal 27mm Mauser BK-27 cannon to accommodate the rear cockpit. The Czech Republic and Hungary lease their Gripen C/Ds from Sweden — a unique arrangement in modern NATO alliance history.",
        imageCredit: "Photo: Milan Nykodym / Wikimedia Commons / CC BY-SA 2.0"
    },
    {
        id: 21,
        name: "F-22 Raptor",
        type: "Fighter Aircraft",
        origin: "United States",
        coords: [33.7490, -84.3880],
        images: [
            "assets/f22_raptor.jpg",
            "assets/F22_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Airwolfhound / Wikimedia Commons / CC BY-SA 2.0",
            "Photo: Master Sgt. Andy Dunaway / U.S. Air Force / Public Domain — image modified (symbol removed)"
        ],
        specs: { speed: "Mach 2.25 (estimated)", armament: "AIM-120, AIM-9, GBU-32", combatRadius: "1,090 km (estimated)" },
        inService: 2005,
        users: ["United States"],
        status: "Active",
        fact: "The F-22 Raptor is the world's first fifth-generation fighter aircraft, combining stealth, supercruise, maneuverability, and advanced avionics. It can cruise at supersonic speeds without afterburners and is widely regarded as the most capable air superiority fighter ever built.",
        recognitionFeatures: {
            wings: "High-mounted, diamond-shaped (clipped delta) wings.",
            engine: "Twin turbofans. Distinctive 2D rectangular thrust-vectoring nozzles.",
            fuselage: "Sleek, blended wing-body design. Flat bottom fuselage.",
            tail: "Twin outward-canted vertical stabilizers. All-moving horizontal stabilators."
        }
    },
    {
        id: 22,
        name: "Su-57 Felon",
        type: "Fighter Aircraft",
        origin: "Russia",
        coords: [56.3269, 44.0059],
        image: "assets/su57_felon.jpg",
        specs: { speed: "Mach 2", armament: "R-77M, Kh-59MK2", combatRadius: "1,250 km (estimated)" },
        inService: 2020,
        users: ["Russia"],
        status: "Active - Limited Production",
        recognitionFeatures: {
            wings: "Trapezoidal wings with LEVCONs (Leading Edge Vortex Controllers). Large surface area.",
            engine: "Two widely separated engines. Wide, flattened fuselage between engines.",
            fuselage: "Flattened, blended wing-body stealth design. Side storage bays.",
            tail: "Twin all-moving canted vertical stabilizers. 'Stinger' tail cone for countermeasures."
        },
        imageCredit: "Photo: Anna Zvereva / Flickr / CC BY-SA 2.0",
        fact: "The Su-57 is Russia's first stealth fighter. It first flew on 29 January 2010 and carries its main weapons inside internal bays to keep its radar signature low. 'Felon' is its NATO reporting name, not a Russian name. The first production aircraft crashed before delivery in December 2019, so deliveries to the Russian Air Force did not begin until 2020."
    },
    {
        id: 303,
        name: "Su-35",
        type: "Fighter Aircraft",
        origin: "Russia",
        coords: [55.7558, 37.6173],
        images: [
            "assets/SU35.jpg",
            "assets/SU35_Bravo.jpg"
        ],
        specs: { speed: "Mach 2.25", armament: "30mm GSh-30-1 cannon, 8,000 kg payload", operationalRange: "3,600 km" },
        inService: 2014,
        users: ["Russia", "China", "Algeria", "Ethiopia"],
        status: "Active",
        fact: "The Su-35 (NATO reporting name 'Flanker-E') is an advanced 4.5-generation Russian multirole fighter. As a deep modernization of the Su-27, it features highly advanced avionics and potent thrust-vectoring engines for super-maneuverability.",
        recognitionFeatures: {
            wings: "Mid-mounted swept-back wings. Notably lacks the canards found on some other advanced Flanker variants like the Su-30SM/Su-33.",
            engine: "Twin Saturn AL-41F1S thrust-vectoring turbofans. The exhaust nozzles often droop at different angles when parked.",
            fuselage: "Long blended wing-body with a sleek downward slope nose. Completely lacks the prominent nose pitot tube found on almost all original Su-27 variants.",
            tail: "Twin outward-canted vertical stabilizers. Long, thick 'stinger' extension between the engine exhausts housing rear-facing radar/electronics for defense."
        },
        imageCredits: [
            "Photo: Aleksandr Markin / Wikimedia Commons / CC BY-SA 2.0",
            "Photo: Mike Freer - Touchdown-aviation / Wikimedia Commons / GFDL 1.2"
        ]
    },
    {
        id: 312,
        name: "Su-34 Fullback",
        type: "Strike Aircraft",
        origin: "Russia",
        coords: [55.0084, 82.9357],
        images: [
            "assets/SU34.jpg",
            "assets/SU34_Bravo.jpg"
        ],
        specs: { speed: "Mach 1.8", armament: "30mm GSh-30-1 cannon, KAB-500/1500, Kh-29/59", combatRadius: "1,100 km" },
        inService: 2014,
        users: ["Russia"],
        status: "Active",
        fact: "The Su-34 'Fullback' is a heavily armored tactical bomber developed from the Su-27 Flanker airframe, built around a titanium 'bathtub' cockpit that shields the crew from small-arms fire and shrapnel. Unlike every other Flanker derivative, its two crew sit side-by-side rather than in tandem, giving it the flattened, wide nose that is its single most obvious recognition feature. It has served as Russia's primary strike aircraft over Ukraine since 2022, delivering glide bombs from stand-off range.",
        recognitionFeatures: {
            wings: "Mid-mounted swept wings shared with the Flanker family, but fitted with small triangular canards at the wing-root/intake juncture — a feature the single-seat Su-35 lacks entirely.",
            engine: "Twin AL-31FM1 turbofans with plain, fixed round exhaust nozzles — unlike the Su-35's angular thrust-vectoring nozzles, which droop at different angles when parked.",
            fuselage: "Distinctive flattened, wide 'platypus' nose housing a side-by-side two-seat cockpit for pilot and navigator — instantly distinguishes it from the sleek, needle-nosed, single-seat Su-35.",
            tail: "Twin outward-canted vertical stabilizers with a stinger tail boom similar to other Flankers, though shorter and less pronounced than the Su-35's."
        },
        imageCredits: [
            "Photo: Oleg V. Belyakov - AirTeamImages / Wikimedia Commons / CC BY-SA 3.0",
            "Photo: Alex Beltyukov / Wikimedia Commons / CC BY-SA 3.0"
        ]
    },
    {
        id: 23,
        name: "IRIAF F-14 Tomcat",
        type: "Fighter Aircraft",
        origin: "United States",
        coords: [36.8206, -76.0333],
        image: "assets/IRIAF F_14.jpg",
        specs: { speed: "Mach 2.34", armament: "AIM-54 Phoenix", combatRadius: "930 km (estimated)" },
        inService: 1976,
        users: ["Iran"],
        status: "Active - Very Limited",
        fact: "Iran is the only nation outside the United States to have operated the F-14 Tomcat. The Shah ordered 80 aircraft in 1974 (79 were delivered before the revolution) for $2 billion - the largest single U.S. arms sale at the time. After the 1979 Islamic Revolution, despite decades of US embargoes, Iran has kept them flying through reverse-engineering and black-market parts, making their F-14s over 45 years old yet still operational.",
        recognitionFeatures: {
            wings: "Variable-sweep wings. High-mounted on the fuselage. Automatically sweep back in flight.",
            engine: "Twin engines in widely spaced nacelles. Rectangular air intakes with ramps.",
            fuselage: "Large, flat 'pancake' lifting body between engine nacelles. Tandem cockpit.",
            tail: "Twin outward-canted vertical stabilizers. All-moving horizontal stabilators."
        },
        imageCredit: "Photo: Mohammad Shaltouki / Nasim Online / CC BY 4.0"
    },
    {
        id: 24,
        name: "MiG-29 Fulcrum",
        type: "Fighter Aircraft",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        image: "assets/MiG_29.jpg",
        specs: { speed: "Mach 2.25", armament: "R-73, R-27", combatRadius: "700-900 km" },
        inService: 1983,
        users: ["Russia", "India", "North Korea", "Iran", "Poland", "Ukraine", "Algeria", "Egypt", "Serbia", "Bangladesh", "Belarus", "Azerbaijan", "Peru", "Myanmar"],
        status: "Active",
        recognitionFeatures: {
            wings: "Mid-mounted swept wings with large leading-edge root extensions (LERX).",
            engine: "Two widely spaced turbofans fed by wedge-shaped air intakes under the fuselage.",
            fuselage: "Blended wing-body design. Distinctive high-mounted bubble cockpit.",
            tail: "Twin outward-canted vertical stabilizers. Deeply notched tailpipes."
        },
        imageCredit: "Photo: Julian Herzog / Wikimedia Commons / CC BY 4.0",
        fact: "When the MiG-29 is on the ground, doors close its main engine intakes and the engines breathe through louvres on top of the wing roots instead. This stops the engines swallowing stones and debris, so it can fly from rough, poorly maintained airfields. It entered Soviet service in 1983 and was widely exported, flying with more than 25 air forces."
    },
    {
        id: 25,
        name: "Su-25 Frogfoot",
        type: "Attack Aircraft",
        origin: "Soviet Union",
        coords: [44.6861, 37.6496],
        image: "assets/SU_25.jpg",
        specs: { speed: "975 km/h", armament: "30mm GSh-30-2, Rockets", combatRadius: "750 km" },
        inService: 1981,
        users: ["Russia", "Ukraine", "North Korea", "Iraq", "Bulgaria"],
        status: "Active",
        fact: "The Su-25 'Frogfoot' is a heavily armored ground-attack aircraft, often compared to the US A-10 Thunderbolt II for its durability and role. Russian crews nicknamed it 'Grach' (Rook).",
        recognitionFeatures: {
            wings: "High-mounted, back-tapered with straight trailing edges and square tips. Pods often mounted at wingtips.",
            engine: "Two turbojets mounted in long nacelles alongside the lower fuselage. Semicircular air intakes.",
            fuselage: "Long, slender body with a rounded nose and stepped canopy. Tapers to the rear.",
            tail: "Swept-back fin with a square tip. Mid-mounted horizontal stabilizers with unequal taper."
        },
        imageCredit: "Photo: Fedor Leukhin / Wikimedia Commons / CC BY-SA 2.0"
    },
    {
        id: 26,
        name: "J-20 Mighty Dragon",
        type: "Fighter Aircraft",
        origin: "China",
        coords: [30.5728, 104.0668],
        image: "assets/J_20_Mighty_Dragon.jpg",
        specs: { speed: "Mach 2.0 (estimated)", armament: "PL-15, PL-10", combatRadius: "2,000 km (estimated)" },
        inService: 2017,
        users: ["China"],
        status: "Active",
        imageCredit: "Photo: N509FZ / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wings: "High-mounted delta wings. Large all-moving canards forward of the main wings.",
            engine: "Twin engines side-by-side. Serrated nozzles for stealth (operational variants).",
            fuselage: "Long, blended fuselage with chined nose. DSI (Bump) air intakes on sides.",
            tail: "Twin outward-canted all-moving vertical stabilizers. Ventral fins under engines."
        },
        fact: "The J-20 made its first flight on 11 January 2011, while US Defence Secretary Robert Gates was visiting Beijing; the timing was widely seen as a deliberate signal. China's first stealth fighter, it is unusual for a stealth design in having canard foreplanes ahead of its main delta wings. It entered PLA Air Force service in 2017."
    },
    {
        id: 313,
        name: "Chengdu J-10",
        type: "Fighter Aircraft",
        origin: "China",
        coords: [30.5728, 104.0668],
        images: [
            "assets/Chengdu_J10.jpg",
            "assets/Chengdu_J10_Bravo.jpg"
        ],
        specs: { speed: "Mach 1.8", armament: "23mm twin-barrel cannon, PL-10, PL-15", combatRadius: "1,240 km (estimated)" },
        inService: 2004,
        users: ["China", "Pakistan", "Uzbekistan"],
        status: "Active",
        fact: "The Chengdu J-10 'Vigorous Dragon' is China's first indigenously designed 4th-generation multirole fighter, pairing a canard-delta layout similar to the Eurofighter Typhoon and Rafale with fly-by-wire controls for high agility. More than 600 have been built across several variants, with the radar- and engine-upgraded J-10C now the PLAAF's primary single-engine fighter. Pakistan became its first export customer in 2022, and PAF J-10Cs saw combat during the May 2025 India-Pakistan clashes.",
        recognitionFeatures: {
            wings: "Cropped-delta wings with large all-moving canards mounted high on the intake sides — a canard-delta layout shared with the Eurofighter Typhoon and Rafale, but on a single-engine airframe.",
            engine: "Single engine fed by a distinctive rectangular ventral intake under the fuselage — unlike the twin side-by-side intakes of the stealthy J-20.",
            fuselage: "Slender, area-ruled fuselage with a sharply pointed nose and a bubble canopy set high for visibility.",
            tail: "Single vertical stabilizer with a small ventral fin. No stealth shaping, unlike the faceted, twin-tailed J-20."
        },
        imageCredits: [
            "Photo: Russian Ministry of Defence / Wikimedia Commons / CC BY-SA 4.0 — image modified (cropped, symbol removed)",
            "Photo: Republic of China Ministry of National Defense / Wikimedia Commons / Government Website Open Information Announcement"
        ]
    },
    {
        id: 150,
        name: "JF-17 Thunder",
        type: "Fighter Aircraft",
        origin: "China / Pakistan",
        coords: [33.6844, 73.0479],
        images: [
            "assets/JF17.jpg",
            "assets/JF17_Bravo.jpg"
        ],
        specs: { speed: "Mach 1.6", armament: "PL-15, SD-10, C-802AK", combatRadius: "900 km (estimated)" },
        inService: 2007,
        users: ["Pakistan", "Myanmar", "Nigeria", "Azerbaijan"],
        status: "Active",
        fact: "The JF-17 Thunder (or FC-1 Xiaolong) is a lightweight multi-role combat aircraft developed jointly by Pakistan and China. Designed as a cost-effective replacement for aging fleets, it features modern avionics, a glass cockpit, and the ability to deploy long-range air-to-air missiles like the PL-15.",
        recognitionFeatures: {
            wings: "Mid-mounted cropped delta wings with Leading Edge Root Extensions (LERX).",
            engine: "Single turbofan engine. Distinctive bifurcated DSI (diverterless supersonic inlet) 'hump' intakes on fuselage sides.",
            fuselage: "Slender fuselage with a pointed radome. Bubble canopy.",
            tail: "Large single vertical stabilizer with a dorsal spine extending to the mid-fuselage."
        },
        imageCredits: [
            "Photo: Shimin Gu / Wikimedia Commons / GFDL 1.2 — image modified (flag removed)",
            "Photo: Ibex73 / Wikimedia Commons / CC BY-SA 4.0"
        ]
    },
    {
        id: 27,
        name: "Rafale",
        type: "Fighter Aircraft",
        origin: "France",
        coords: [48.8566, 2.3522],
        image: "assets/Rafale.jpg",
        specs: { speed: "Mach 1.8", armament: "MICA, Meteor, SCALP", combatRadius: "1,050–1,850 km (mission dependent)" },
        inService: 2001,
        users: ["France", "Egypt", "Qatar", "India", "Greece", "Croatia", "Indonesia"],
        status: "Active",
        recognitionFeatures: {
            wings: "Delta wing design with close-coupled canards. Large degree of wing-body blending.",
            engine: "Two engines with semicircular intakes positioned low on the fuselage side, beneath the wings.",
            fuselage: "Pointed nose with a refueling probe (prominent on many variants). Blended body design.",
            tail: "Single large vertical stabilizer. No horizontal tail surfaces (delta configuration)."
        },
        imageCredit: "Photo: Tim Felce (Airwolfhound) / Wikimedia Commons / CC BY-SA 2.0",
        fact: "'Rafale' is French for 'gust of wind', and in a military sense 'burst of fire'. France built it alone after leaving the multinational programme that became the Eurofighter Typhoon in 1985. Dassault calls it 'omnirole': one Rafale can fly air-defence, ground-attack, reconnaissance and nuclear-strike missions, including from the carrier Charles de Gaulle."
    },
    {
        id: 28,
        name: "Eurofighter Typhoon",
        type: "Fighter Aircraft",
        origin: "Germany / United Kingdom / Italy / Spain",
        coords: [52.5200, 13.4050],
        images: [
            "assets/Eurofighter_Typhoon.jpg",
            "assets/Eurofighter_Typhoon_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Markus Zinner (Bundesheer) / Wikimedia Commons / CC BY-SA 3.0",
            "Photo: Chris Lofting / Wikimedia Commons / GFDL 1.2"
        ],
        specs: { speed: "Mach 2.0", armament: "AMRAAM, ASRAAM, Meteor", combatRadius: "1,390 km" },
        inService: 2003,
        users: ["Germany", "United Kingdom", "Italy", "Spain", "Saudi Arabia", "Kuwait", "Qatar", "Oman", "Austria"],
        status: "Active",
        fact: "The Eurofighter Typhoon is a highly agile aircraft, designed to be effectively unstable in flight to maximize maneuverability. It is flown by computers that make thousands of adjustments per second to keep it stable.",
        recognitionFeatures: {
            wings: "Delta wing configuration with no tailplanes. Canards mounted below cockpit.",
            engine: "Twin Eurojet EJ200 turbofans mounted side-by-side. Rectangular intakes under fuselage.",
            fuselage: "Single vertical stabilizer. Cockpit placed well forward. Canards on nose.",
            tail: "Large single vertical fin. No horizontal tail surfaces (delta wing design)."
        }
    },
    {
        id: 143,
        name: "F/A-18 Hornet",
        type: "Fighter Aircraft",
        origin: "United States",
        coords: [38.2527, -85.7585],
        images: [
            "assets/FA18.jpg",
            "assets/FA18_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: LCPL John Mcgarity / U.S. Marine Corps / Public Domain",
            "Photo: Photographer's Mate 3rd Class Jonathan Chandler / U.S. Navy / Public Domain — image modified (symbol removed)"
        ],
        specs: { speed: "Mach 1.8", armament: "AIM-9, AIM-120, AGM-84", combatRadius: "740 km" },
        inService: 1983,
        users: ["United States", "Canada", "Finland", "Kuwait", "Malaysia", "Spain", "Switzerland"],
        status: "Active",
        fact: "The F/A-18 Hornet's 'F/A' designation stands for Fighter/Attack, making it one of the first true multi-role combat aircraft. Its digital fly-by-wire system is so advanced that the aircraft can automatically prevent pilots from exceeding structural limits, and its twin engines provide such reliability that it became the first fighter trusted for single-engine-out carrier landings.",
        recognitionFeatures: {
            wings: "Mid-mounted swept wings with prominent LERX (Leading Edge Root Extensions). Folding wingtips for carrier storage. Square wingtips with missile rails.",
            engine: "Twin F404 turbofans with oval-shaped air intakes under the wings. Exhausts extend past the tail.",
            fuselage: "Barrel-shaped with solid pointed nose. Bubble canopy. Widest at air intakes, tapering rearward.",
            tail: "Twin outward-canted vertical stabilizers (distinctive). Swept horizontal stabilators mounted at fuselage end."
        }
    },

    {
        id: 30,
        name: "B-2 Spirit",
        type: "Strategic Bomber",
        origin: "United States",
        coords: [38.3090, -93.7144],
        images: [
            "assets/B_2_Spirit.jpg",
            "assets/B2_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: U.S. Air Force photo by Master Sgt. Roy Santana / Public Domain",
            "Photo: Royal Air Force / Wikimedia Commons / OGL v1.0"
        ],
        specs: { speed: "Mach 0.95", armament: "Nuclear/Conventional", range: "11,100 km" },
        inService: 1997,
        users: ["United States"],
        status: "Active",
        fact: "The B-2 Spirit is the only operational aircraft that can carry large air-to-surface standoff weapons in a stealth configuration.",
        recognitionFeatures: {
            wings: "Flying wing design. Swept leading edge (33°). Distinctive W-shaped 'saw-tooth' trailing edge.",
            engine: "Four turbofans buried deep within the wing structure. S-duct air intakes on upper surface.",
            fuselage: "Blended wing-body with no distinct fuselage. Cockpit creates a small hump in the center.",
            tail: "No vertical stabilizers (Tailless). Yaw control provided by drag rudders on wingtips."
        }
    },
    {
        id: 31,
        name: "B-52 Stratofortress",
        type: "Strategic Bomber",
        origin: "United States",
        coords: [46.9102, -98.6832],
        images: [
            "assets/B_52.jpg",
            "assets/B52_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: U.S. Air Force photo/Senior Airman Carlin Leslie / Public Domain",
            "Photo: Pseudopanax at English Wikipedia / Public Domain"
        ],
        specs: { speed: "Mach 0.86", armament: "70,000 lbs ordnance", range: "14,200 km" },
        inService: 1955,
        users: ["United States"],
        status: "Active",
        fact: "An interesting fact about the B-52 Stratofortress is that it was designed for a nuclear war that never happened, yet it has served in more conflicts than any other US bomber.",
        recognitionFeatures: {
            wings: "High-mounted, swept wings with significant droop when on the ground. Wingtip landing gear.",
            engine: "Eight turbofan engines mounted in pairs on four underwing pylons.",
            fuselage: "Long, slab-sided fuselage. Cockpit windows wrap around the nose.",
            tail: "Large single vertical stabilizer. Horizontal stabilizers mounted low on the fuselage."
        },
        imageCredit: "Photo: U.S. Air Force photo/Senior Airman Carlin Leslie / Public Domain"
    },
    {
        id: 320,
        name: "B-1 Lancer",
        type: "Strategic Bomber",
        origin: "United States",
        coords: [32.8998, -97.4415],
        images: [
            "assets/B1_Lancer.jpg",
            "assets/B1_Lancer_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Balon Greyjoy / Wikimedia Commons / CC0 1.0",
            "Photo: Balon Greyjoy / Wikimedia Commons / CC0 1.0"
        ],
        specs: { speed: "Mach 1.25", armament: "75,000 lbs ordnance", range: "9,400 km" },
        inService: 1986,
        users: ["United States"],
        status: "Active",
        fact: "The B-1 Lancer, nicknamed the 'Bone' (from 'B-One'), carries the largest conventional payload of any U. S. Air Force bomber at 75,000 pounds and holds nearly 50 world records for speed, payload, range, and time of climb in its class. Its variable-sweep wing design allows it to adjust wing configuration for both high-speed penetration and efficient cruising.",
        recognitionFeatures: {
            wings: "Variable-sweep 'swing-wings'. Triangular gloves blend wings into fuselage.",
            engine: "Four turbofans mounted in pairs under the fixed wing root gloves.",
            fuselage: "Long, blended wing-body design with a pointed nose and slender profile.",
            tail: "Large swept vertical stabilizer with cruciform horizontal stabilizer mounted mid-way."
        }
    },
    {
        id: 121,
        name: "B-21 Raider",
        type: "Strategic Bomber",
        origin: "United States",
        coords: [34.6037, -118.0848],
        images: [
            "assets/B21.jpg",
            "assets/B21_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: U.S. Air Force / Public Domain",
            "Photo: U.S. Air Force / Public Domain"
        ],
        specs: { speed: "Subsonic (unconfirmed)", armament: "Nuclear/Conventional", range: "Intercontinental (exact figure undisclosed)" },
        inService: 2027,
        notInService: "Not yet in service (expected 2027)",
        users: ["United States"],
        status: "In Development",
        fact: "The B-21 Raider is America's sixth-generation stealth bomber, first flown in November 2023 and expected to enter service in 2027. Named after the Doolittle Raiders of WWII, it features next-generation stealth technology, an optionally crewed design, and an open systems architecture for easy upgrades. With an estimated 100 aircraft planned, it will eventually replace both the B-1 Lancer and B-2 Spirit, forming the backbone of America's strategic bomber force.",
        recognitionFeatures: {
            wings: "Flying wing design. Swept leading edge. Simpler V-shaped trailing edge (no saw-tooth).",
            engine: "Buried engines with flush, scalloped inlets that sit lower than on the B-2.",
            fuselage: "Seamless blended wing-body. Lighter gray coating ('white bat') compared to B-2's gunmetal.",
            tail: "No vertical stabilizers (Tailless). Advanced stealth shaping eliminates need for traditional tail surfaces."
        }
    },
    {
        id: 32,
        name: "AH-64 Apache",
        type: "Attack Helicopter",
        origin: "United States",
        coords: [33.3484, -111.7892],
        images: [
            "assets/Apache.jpg",
            "assets/AH64 Apache_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: PigiusMax / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Tech. Sgt. Andy Dunaway / U.S. Army / Public Domain"
        ],
        specs: { speed: "293 km/h", armament: "30mm M230, Hellfire", range: "480 km" },
        inService: 1986,
        users: ["United States", "Egypt", "Greece", "India", "Indonesia", "Israel", "Japan", "Kuwait", "Netherlands", "Qatar", "Saudi Arabia", "Singapore", "South Korea", "United Arab Emirates", "United Kingdom", "Australia", "Morocco", "Poland", "Taiwan"],
        status: "Active",
        fact: "The AH-64 Apache's 30mm M230 chain gun is linked to the crew member's helmet, meaning the gun aims wherever the operator looks.",
        recognitionFeatures: {
            rotors: "4-blade main rotor. 4-blade 'scissor' tail rotor.",
            engine: "Twin turboshafts mounted high on either side of the rotor shaft.",
            fuselage: "Narrow, tandem cockpit. Cheek fairings for avionics/ammo.",
            tail: "Vertical stabilizer with tail rotor. Horizontal stabilator at base."
        },
        imageCredit: "Photo: PigiusMax / Wikimedia Commons / CC BY-SA 4.0"
    },
    {
        id: 33,
        name: "Mi-24 Hind",
        type: "Attack Helicopter",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        image: "assets/MI_24.jpg",
        specs: { speed: "335 km/h", armament: "12.7mm Gatling, ATGMs", range: "450 km" },
        inService: 1972,
        users: ["Russia", "Afghanistan", "Algeria", "Angola", "Armenia", "Azerbaijan", "Belarus", "Bulgaria", "Chad", "Cuba", "Egypt", "Eritrea", "Ethiopia", "Georgia", "India", "Indonesia", "Iraq", "Kazakhstan", "Kyrgyzstan", "Libya", "Mali", "Mozambique", "Myanmar", "Nigeria", "North Korea", "Pakistan", "Peru", "Poland", "Serbia", "Sri Lanka", "Sudan", "Tajikistan", "Turkmenistan", "Uganda", "Ukraine", "Uzbekistan", "Venezuela"],
        status: "Active",
        fact: "The Mi-24 'Hind' is a unique hybrid gunship that combines attack helicopter firepower with a cabin for up to eight troops. More than 2,600 have been built, and it has served with over 50 countries, making it one of the most widely used attack helicopters in history.",
        recognitionFeatures: {
            rotors: "5-blade main rotor. 3-blade tail rotor.",
            engine: "Two turboshaft engines mounted high above the fuselage. Two large round intakes.",
            fuselage: "Tandem 'double bubble' cockpit. Troop compartment behind cockpit.",
            tail: "Large vertical fin. Three-bladed tail rotor (usually on left)."
        },
        imageCredit: "Photo: Łukasz Golowanow & Maciek Hypś / Konflikty.pl"
    },
    {
        id: 34,
        name: "MiG-31 Foxhound",
        type: "Fighter Aircraft",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        image: "assets/MiG_31.jpg",
        specs: { speed: "Mach 2.8", armament: "R-33/R-37M AAMs", combatRadius: "1,450 km" },
        inService: 1981,
        users: ["Russia"],
        status: "Active",
        fact: "The MiG-31 Foxhound is a supersonic interceptor designed to defend Russia's vast airspace. Capable of Mach 2.8 at altitude and equipped with the powerful Zaslon radar, four MiG-31s can patrol an 800x900 km area using datalink coordination. It now launches the Kinzhal hypersonic missile.",
        recognitionFeatures: {
            wings: "High-mounted swept wings with small wing fences.",
            engine: "Two massive Soloviev D-30F6 turbofans. Large rectangular side intakes.",
            fuselage: "Box-like, rectangular fuselage layout tailored for high-speed interception.",
            tail: "Twin vertical fins with slight outward cant. Two ventral fins under the tail."
        },
        imageCredit: "Photo: Dmitriy Pichugin / Wikimedia Commons / GNU FDL"
    },
    {
        id: 35,
        name: "Su-30MKI",
        type: "Fighter Aircraft",
        origin: "Russia",
        coords: [55.7558, 37.6173],
        image: "assets/Sukhoi_Su_30.jpg",
        specs: { speed: "Mach 2.0", armament: "R-77/R-27/Brahmos", range: "3,000 km" },
        inService: 2002,
        users: ["India"],
        status: "Active",
        fact: "The Su-30MKI is India's premier air superiority fighter, featuring thrust-vectoring engines and canards for exceptional maneuverability. It can carry the BrahMos supersonic cruise missile and serves as the backbone of the Indian Air Force with over 260 aircraft in service.",
        recognitionFeatures: {
            wings: "Swept wings with large LERX. Distinctive canards forward of the main wings.",
            engine: "Two widely spaced engines with thrust-vectoring nozzles. 'Stinger' between engines.",
            fuselage: "High, blended wing-body design. Retractable refueling probe near cockpit.",
            tail: "Twin vertical stabilizers. Horizontal stabilators attached to tail booms."
        },
        imageCredit: "Photo: Chris Lofting / Wikimedia Commons / GNU FDL"
    },
    {
        id: 36,
        name: "UH-60 Black Hawk",
        type: "Transport Helicopter",
        origin: "United States",
        coords: [41.2524, -73.1184],
        image: "assets/Black_Hawk.jpg",
        specs: { speed: "294 km/h", armament: "M240/M134 MGs", range: "590 km (combat range)" },
        inService: 1979,
        users: ["United States", "South Korea", "Colombia", "Turkey", "Australia", "Austria", "Brazil", "Chile", "China", "Croatia", "Egypt", "Israel", "Japan", "Jordan", "Mexico", "Morocco", "Poland", "Saudi Arabia", "Sweden", "Taiwan", "Thailand", "United Arab Emirates", "Ukraine"],
        status: "Active",
        fact: "The UH-60 is named after Black Hawk, a Sauk war leader, in keeping with the US Army's tradition of naming helicopters after Native American nations and leaders. More than 5,000 have been built since 1979, and it became famous through the 1993 Battle of Mogadishu, retold in 'Black Hawk Down'.",
        recognitionFeatures: {
            rotors: "4-blade main rotor. 4-blade tail rotor (canted).",
            engine: "Twin turboshafts. Exhausts typically angled upwards/outwards.",
            fuselage: "Low profile, troop transport cabin. Sliding side doors.",
            tail: "Horizontal stabilizer on tail boom. Tail rotor on vertical fin."
        },
        imageCredit: "Photo: Jakub Hałun / Wikimedia Commons / CC BY-SA 4.0"
    },
    {
        id: 37,
        name: "CH-47 Chinook",
        type: "Transport Helicopter",
        origin: "United States",
        coords: [39.8653, -75.2936],
        image: "assets/Chinook.jpg",
        specs: { speed: "315 km/h", armament: "7.62mm MGs", range: "741 km" },
        inService: 1962,
        users: ["United States", "United Kingdom", "Japan", "India", "Australia", "Canada", "Netherlands", "Spain", "Italy", "Greece", "Egypt", "Saudi Arabia", "Singapore", "South Korea", "Turkey", "United Arab Emirates", "Morocco", "Iran", "Taiwan"],
        status: "Active",
        fact: "The Chinook is capable of floating on water for short periods and can even perform water landings to deploy special forces boats.",
        recognitionFeatures: {
            rotors: "Twin tandem 3-blade main rotors. No tail rotor.",
            engine: "Twin turboshafts mounted in pods on the rear fuselage.",
            fuselage: "Box-like transport body. Sponsons along the sides.",
            tail: "Large rear pylon supporting the aft rotor. Loading ramp."
        },
        imageCredit: "Photo: Cpl Lee Goddard RAF/MOD / OGL v1.0"
    },
    {
        id: 321,
        name: "V-22 Osprey",
        type: "Transport Tiltrotor",
        origin: "United States",
        coords: [33.9425, -118.4081],
        images: [
            "assets/V22_Osprey.jpg",
            "assets/V22_Osprey_Bravo.jpg"
        ],
        specs: { speed: "509 km/h", armament: "7.62mm/12.7mm MGs", combatRadius: "722 km" },
        inService: 2007,
        users: ["United States", "Japan"],
        status: "Active",
        fact: "The V-22 Osprey is the world's first production tiltrotor aircraft, combining the vertical takeoff and landing (VTOL) capabilities of a helicopter with the speed and range of a turboprop airplane. Its nacelles rotate 90 degrees to transition between helicopter and airplane modes.",
        recognitionFeatures: {
            rotors: "Two large 3-bladed proprotors on titling nacelles at wingtips.",
            engine: "Rolls-Royce T406 turboshafts housed in tilting nacelles.",
            fuselage: "Box-like transport fuselage with a rear loading ramp. Sponsons on lower sides.",
            tail: "Short horizontal stabilizer with twin vertical fins (H-tail configuration)."
        },
        imageCredits: [
            "Photo: Julian Herzog / Wikimedia Commons / CC BY 4.0",
            "Photo: Julian Herzog / Wikimedia Commons / CC BY 4.0"
        ]
    },
    {
        id: 144,
        name: "SA 330 Puma",
        type: "Transport Helicopter",
        origin: "France",
        coords: [48.8566, 2.3522],
        images: [
            "assets/Puma_Heli.jpg",
            "assets/Puma_Heli_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Sgt Jack Pritchard / Royal Air Force / OGL v1.0",
            "Photo: Aldo Bidini / Wikimedia Commons / GFDL 1.2"
        ],
        specs: { speed: "257 km/h", armament: "7.62mm MGs (optional)", range: "580 km" },
        inService: 1968,
        users: ["France", "Romania", "Brazil", "Chile", "Ecuador", "Gabon", "Kenya", "Kuwait", "Lebanon", "Malawi", "Morocco", "Pakistan", "Ukraine"],
        status: "Active",
        fact: "The SA 330 Puma was designed in France by Sud Aviation and built jointly with the UK's Westland, becoming one of the first major European helicopter collaborations. It has been operated by over 40 air forces worldwide and spawned numerous variants including the Romanian IAR 330 and South Africa's Atlas Oryx. The RAF's upgraded Puma HC Mk 2, retired in 2025, had glass cockpit displays and could operate in temperatures from -40°C to +50°C.",
        recognitionFeatures: {
            rotors: "4-blade main rotor with distinctive square-tipped blades. 5-blade tail rotor.",
            engine: "Twin Turbomeca Turmo turboshafts mounted above cabin. Large air intakes on either side.",
            fuselage: "Boat-shaped hull with rounded nose. Large sliding cabin doors. Sponsons for fuel/gear.",
            tail: "Swept-back tail boom ending in large vertical fin. Horizontal stabilizer mounted low."
        }
    },
    {
        id: 302,
        name: "Mi-17",
        type: "Transport Helicopter",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        images: [
            "assets/Mi_17.jpg",
            "assets/Mi_17_Bravo.jpg"
        ],
        specs: { speed: "280 km/h", armament: "S-8 Rockets, PKT MGs", range: "800 km" },
        inService: 1981,
        users: ["Russia", "India", "China", "Iran", "Afghanistan", "Algeria", "Bangladesh", "Colombia", "Egypt", "Indonesia", "Iraq", "Kazakhstan", "Mexico", "Pakistan", "Peru", "Ukraine", "Venezuela", "Vietnam"],
        status: "Active",
        fact: "The Mi-17 (NATO reporting name 'Hip') is one of the most prolific helicopters in the world, serving in over 80 countries. It is an improved derivative of the ubiquitous Mi-8, featuring more powerful engines designed to ensure performance at high altitudes and in hot weather.",
        recognitionFeatures: {
            rotors: "Five-bladed main rotor. Three-bladed tail rotor mounted on the LEFT side of the tail boom (unlike the Mi-8 where it is on the right).",
            engine: "Twin turboshafts mounted on top of the cabin. Often features distinctive mushroom-shaped dust deflectors on air intakes.",
            fuselage: "Bulky, rounded transport fuselage with large clamshell rear doors. External fuel tanks mounted on lower sides.",
            tail: "Long straight tail boom ending in a swept-back vertical stabilizer. Most notably, the tail rotor is on the left side."
        },
        imageCredits: [
            "Photo: Provided by User / Wikimedia Commons",
            "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0"
        ]
    },
    {
        id: 116,
        name: "C-130 Hercules",
        type: "Transport Aircraft",
        origin: "United States",
        coords: [33.9425, -118.4081],
        images: [
            "assets/C130.jpg",
            "assets/C130_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Tech. Sgt. Howard Blair / U.S. Air Force / Public Domain — image modified (symbols removed)",
            "Photo: MarcelX42 / Wikimedia Commons / CC BY-SA 4.0"
        ],
        specs: { speed: "592 km/h", armament: "Cargo/Troops", range: "3,800 km" },
        inService: 1956,
        users: ["United States", "Australia", "Canada", "Algeria", "Argentina", "Brazil", "Denmark", "Egypt", "France", "Germany", "Greece", "India", "Indonesia", "Israel", "Italy", "Japan", "Norway", "Pakistan", "Saudi Arabia", "South Korea", "Sweden", "Turkey"],
        status: "Active",
        fact: "The C-130 Hercules is one of the longest continuously produced military aircraft in history, serving since 1956. Designed for tactical airlift operations, it can operate from unprepared runways and is used by over 60 nations worldwide. The versatile airframe has spawned more than 40 variants, including gunships (AC-130), aerial refuelers (KC-130), and search and rescue configurations.",
        recognitionFeatures: {
            wings: "High-mounted, straight wings with blunt tips. Four turboprops.",
            engine: "Four turboprops mounted under the wings. Distinctive external fuel tanks (often) between engines.",
            fuselage: "Wide, cylindrical fuselage with a distinct 'snout' nose (weather radar). Ramp at rear.",
            tail: "Conventional tail with a very tall, distinctively shaped vertical stabilizer."
        }
    },
    {
        id: 129,
        name: "C-17 Globemaster III",
        type: "Transport Aircraft",
        origin: "United States",
        coords: [32.8986, -80.0405],
        images: [
            "assets/C17.jpg",
            "assets/C17_Bravo.jpg"
        ],
        specs: { speed: "830 km/h", armament: "Cargo/Troops", range: "4,480 km (with 72 t payload)" },
        inService: 1995,
        users: ["United States", "United Kingdom", "Australia", "Canada", "India", "Qatar", "United Arab Emirates", "Kuwait"],
        status: "Active",
        fact: "The C-17 Globemaster III is capable of rapid strategic delivery of troops and all types of cargo to main operating bases or directly to forward bases in the deployment area. It can perform tactical airlift and airdrop missions and can transport litters and ambulatory patients during aeromedical evacuations.",
        recognitionFeatures: {
            wings: "High-mounted, swept wings with distinctive winglets at the tips.",
            engine: "Four turbofans mounted on pylons under the wings.",
            fuselage: "Large, wide fuselage with a high-mounted cockpit and rear loading ramp.",
            tail: "T-tail configuration with swept vertical and horizontal stabilizers."
        },
        imageCredits: [
            "Photo: Airman 1st Class Christian Silvera / U.S. Air Force / Public Domain",
            "Photo: MarcelX42 / Wikimedia Commons / CC BY-SA 4.0"
        ]
    },

    // === NAVAL VESSELS ===
    {
        id: 38,
        name: "USS Gerald R. Ford",
        type: "Naval Vessel",
        origin: "United States",
        coords: [36.9466, -76.3130],
        image: "assets/uss_ford_carrier.jpg",
        specs: { speed: "30+ knots", armament: "75+ Aircraft", endurance: "Unlimited (Nuclear)" },
        inService: 2017,
        users: ["United States"],
        status: "Active",
        imageCredit: "Photo: Mass Communication Specialist 2nd Class Ridge Leoni / U.S. Navy / Public Domain",
        fact: "USS Gerald R. Ford is the first new US carrier design in about 40 years. It replaced the steam catapults and hydraulic arresting wires of the Nimitz class with electromagnetic catapults (EMALS) and an Advanced Arresting Gear. It is named after the 38th US President, who served on the aircraft carrier USS Monterey in the Second World War, and was commissioned in 2017.",
        recognitionFeatures: {
            size: "Supercarrier about 333 m long, with a full-length flight deck and an angled landing area.",
            masts: "Single tall, enclosed mast on top of the island, carrying the flat-faced radar panels.",
            armament: "Point-defence only: RAM and ESSM launchers and Phalanx CIWS on sponsons around the deck edge.",
            superstructure: "The island is smaller and set much further aft than on the Nimitz class, freeing deck space near the bow.",
            hull: "Huge flared hull with four deck-edge lifts reduced to three, electromagnetic catapults and a flat, uncluttered flight deck."
        }
    },
    {
        id: 39,
        name: "Type 055 Destroyer",
        type: "Naval Vessel",
        origin: "China",
        coords: [31.2304, 121.4737],
        image: "assets/Type_055_Destroyer.jpg",
        specs: { speed: "30+ knots", armament: "112 VLS cells", endurance: "9,300 km (estimated)" },
        inService: 2020,
        users: ["China"],
        status: "Active",
        imageCredit: "Photo: Japan Ministry of Defense / Wikimedia Commons / CC BY 4.0",
        fact: "China calls the Type 055 a destroyer, but NATO and the US Department of Defense classify it as a cruiser (the 'Renhai class'). At over 12,000 tonnes and with 112 vertical missile launch cells, it is bigger and more heavily armed than most cruisers in service. The first ship, Nanchang, was commissioned in January 2020.",
        recognitionFeatures: {
            size: "Very large destroyer, about 180 m long and roughly cruiser-sized at around 12,000+ t.",
            masts: "Integrated, enclosed pyramid-style mast, with large flat AESA radar arrays on the main superstructure and the mast.",
            armament: "130mm gun on the bow, VLS cells forward and amidships (112 in total) set flush into the deck, a 30mm CIWS and an HHQ-10 launcher.",
            superstructure: "One long, smooth, stealthy superstructure block with sloping sides and almost no visible clutter.",
            hull: "Clean, sharply flared hull with a long forecastle and a helicopter deck and hangar aft."
        }
    },
    {
        id: 40,
        name: "Kirov-class Battlecruiser",
        type: "Naval Vessel",
        origin: "Soviet Union",
        coords: [69.0833, 33.4167],
        image: "assets/Kirov_Class_Battlecruiser.jpg",
        specs: { speed: "32 knots", armament: "P-700 Granit missiles", endurance: "Unlimited (Nuclear)" },
        inService: 1980,
        users: ["Russia"],
        status: "Active",
        imageCredit: "Photo: PHC (NAC) John Kristoffersen / U.S. Navy / Public Domain",
        fact: "The nuclear-powered Kirov class are the largest surface warships built since the Second World War, other than aircraft carriers, which is why the West calls them 'battlecruisers'. Four were built. Pyotr Velikiy has been the only one active for years, while Admiral Nakhimov went back to sea for trials in 2026 after a refit that began in 1999.",
        recognitionFeatures: {
            size: "Very large warship of about 252 m and 28,000 t full load. Only aircraft carriers are bigger.",
            masts: "Large pyramid-shaped tower mast topped by the big Top Pair radar, plus a separate aft mast.",
            armament: "The foredeck is covered in hatches for 20 P-700 Granit anti-ship missiles and 12 S-300F launchers (no visible missile tubes). Guns and point-defence systems are mounted aft and amidships.",
            superstructure: "Long, tall superstructure stepped up from bow to stern.",
            hull: "Long, cruiser-style hull with a raised forecastle and a helicopter hangar under the quarterdeck."
        }
    },
    {
        id: 41,
        name: "Queen Elizabeth-class Carrier",
        type: "Naval Vessel",
        origin: "United Kingdom",
        coords: [50.8036, -1.0644],
        image: "assets/QE.jpg",
        specs: { speed: "25 knots", armament: "Up to 40 aircraft (F-35B + helicopters)", endurance: "18,500 km" },
        inService: 2017,
        users: ["United Kingdom"],
        status: "Active",
        imageCredit: "Photo: Aircrew/MOD / Wikimedia Commons / OGL v1.0",
        fact: "At about 65,000 tonnes, HMS Queen Elizabeth and HMS Prince of Wales are the largest warships ever built for the Royal Navy. Their twin islands split the work: the forward island steers the ship, while the aft island controls flying. There are no catapults: F-35B jets launch from the bow ski-jump and land vertically.",
        recognitionFeatures: {
            size: "Aircraft carrier about 284 m long, with a flight deck that ends in a ski-jump ramp at the bow.",
            masts: "Radar mounted on the islands: the Artisan 3D radar on the forward island and a large rotating long-range radar on the aft island.",
            armament: "Minimal: Phalanx CIWS mounts and small guns only.",
            superstructure: "The class's signature feature: two separate islands on the starboard side, the forward one for navigating the ship and the aft one for controlling flying.",
            hull: "Large flared hull with two big deck-edge aircraft lifts on the starboard side and no catapults or arrester wires."
        }
    },
    {
        id: 304,
        name: "Nimitz-class Aircraft Carrier",
        type: "Naval Vessel",
        origin: "United States",
        coords: [36.9458, -76.3264],
        images: [
            "assets/Nimitz.jpg",
            "assets/Nimitz_Bravo.jpg"
        ],
        specs: { speed: "30+ knots", armament: "Sea Sparrow, RAM, CIWS", endurance: "Unlimited (nuclear powered)" },
        inService: 1975,
        users: ["United States"],
        status: "Active",
        fact: "Ten massive nuclear-powered Nimitz-class carriers were built; the lead ship, USS Nimitz, is due to retire in 2027. Acting as sovereign, floating air bases, they can each embark up to about 90 aircraft, although a typical air wing is around 60–65. Powered by two nuclear reactors, a Nimitz-class carrier can theoretically steam for over 20 years without needing to refuel.",
        recognitionFeatures: {
            size: "Massive, flat continuous flight deck angled off-axis. Approx 332 meters (1,092 ft) long.",
            masts: "Large, tall communications and sensor mast rising prominently above the island superstructure.",
            armament: "Defensive systems (like CIWS and missile launchers) are mounted on sponsons extending sideways just below the flight deck level.",
            superstructure: "Relatively compact single 'island' structure situated far to the starboard (right) side of the deck.",
            hull: "Deep draft with a bulbous bow. The hull aggressively flares outwards to support the enormous flight deck above."
        },
        imageCredits: [
            "Photo: U.S. Navy / Mass Communication Specialist 2nd Class Angel Contreras / Public Domain",
            "Photo: U.S. Navy / Public Domain"
        ]
    },
    {
        id: 305,
        name: "Type 212 Submarine",
        type: "Naval Vessel",
        origin: "Germany / Italy",
        coords: [54.3233, 10.1228],
        image: "assets/Type_212.jpg",
        specs: { speed: "20 knots (submerged)", armament: "6x 533mm torpedo tubes", endurance: "Up to 3 weeks submerged" },
        inService: 2005,
        users: ["Germany", "Italy"],
        status: "Active",
        fact: "The Type 212 is a highly advanced non-nuclear submarine utilizing an air-independent propulsion (AIP) system powered by hydrogen fuel cells. This allows it to stay submerged for up to three weeks with an extremely low acoustic and thermal signature.",
        recognitionFeatures: {
            size: "Relatively compact diesel-electric attack submarine. Roughly 56 meters (184 ft) in length.",
            masts: "Retractable telescopic masts housing periscopes, radar, and communications equipment inside the sail.",
            armament: "Six forward-facing 533mm torpedo tubes internally housed. No visible external deck guns or missile silos.",
            superstructure: "Streamlined, gently swept sail (conning tower) located forward of midships, with diving planes mounted directly on the sail.",
            hull: "Smooth teardrop-shaped hull made of non-magnetic steel. Distinctive X-shaped tail planes for high maneuverability."
        },
        imageCredit: "Photo: Stahlkocher / Wikimedia Commons / CC BY-SA 3.0"
    },
    {
        id: 42,
        name: "Delta IV SSBN",
        type: "Naval Vessel",
        origin: "Soviet Union",
        coords: [69.0833, 33.4167],
        image: "assets/Delta_IV.jpg",
        specs: { speed: "24 knots", armament: "16 R-29RMU Sineva SLBMs", endurance: "Unlimited (Nuclear)" },
        inService: 1984,
        users: ["Russia"],
        status: "Active",
        fact: "The Delta IV (Project 667BDRM Delfin) is a strategic nuclear deterrent submarine built between 1981-1992, featuring a double-hulled design and able to surface through Arctic ice to launch its missiles.",
        imageCredit: "Photo: Tyson Bumgarner / Director of National Intelligence / Public Domain",
        recognitionFeatures: {
            size: "Large ballistic-missile submarine about 167 m long.",
            masts: "Periscopes and masts retract into a conventional sail positioned forward.",
            armament: "16 Sineva/Layner SLBMs in tall tubes inside a raised 'hump' casing behind the sail, plus torpedo tubes in the bow.",
            superstructure: "The tall, flat-topped missile compartment hump behind the sail is the Delta class's most distinctive feature.",
            hull: "Long double hull with diving planes on the sail and a cruciform tail with a single propeller."
        }
    },
    {
        id: 43,
        name: "QBZ-95",
        type: "Assault Rifle",
        origin: "China",
        coords: [39.9042, 116.4074],
        images: [
            "assets/QBZ_95.jpg",
            "assets/QBZ95_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Wikimedia Commons / CC BY-SA 3.0",
            "Photo: Tyg728 / Wikimedia Commons / CC BY-SA 4.0"
        ],
        specs: { speed: "650 rounds/min", armament: "5.8x42mm", effectiveRange: "400 m" },
        inService: 1997,
        users: ["China"],
        status: "Active",
        fact: "The QBZ-95 is a bullpup assault rifle that entered service with China's armed forces in 1997, chambered in the unique 5.8x42mm cartridge.",
        recognitionFeatures: {
            configuration: "Bullpup: the magazine sits behind the pistol grip, making the rifle very short.",
            handguard: "Smooth, one-piece polymer body with no rails on early models. The front is rounded, with a slender barrel and a three-prong flash hider.",
            optics: "Large integrated carry handle on top, holding the rear sight and an optics mount.",
            magazine: "Proprietary curved polymer 30-round magazine for the 5.8mm round."
        }
    },
    {
        id: 114,
        name: "QBZ-191",
        type: "Assault Rifle",
        origin: "China",
        coords: [29.4316, 106.9123],
        image: "assets/QBZ191.jpg",
        specs: { speed: "750 rounds/min", armament: "5.8x42mm DBP191", effectiveRange: "400 m" },
        inService: 2019,
        users: ["China"],
        status: "Active",
        fact: "The QBZ-191 is China's newest service rifle, formally unveiled at the 70th Anniversary National Day parade in 2019. It features a gas-operated short-stroke piston system, full-length Picatinny rail, and aluminum alloy receivers. With a rate of fire of 750 rounds per minute, it's intended to replace the QBZ-95 in the People's Liberation Army.",
        imageCredit: "Photo: Dan3031949 / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            configuration: "Conventional (not bullpup) layout, unlike the QBZ-95 it replaces. It looks broadly AR-like.",
            handguard: "Long aluminium handguard with a full-length top Picatinny rail and side accessory slots.",
            optics: "Usually fitted with a 3× or 1–6× optic on the flat-top rail. No carry handle.",
            magazine: "Curved 30-round 5.8mm magazine just in front of the grip, with a six-position telescoping stock."
        }
    },
    {
        id: 322,
        name: "ASMI",
        type: "Submachine Gun",
        origin: "India",
        coords: [28.6139, 77.2090],
        image: "assets/ASMI.jpg",
        specs: { speed: "600 rounds/min", armament: "9x19mm", effectiveRange: "100 m" },
        inService: 2024,
        users: ["India"],
        status: "Active",
        fact: "The ASMI is India's first domestically designed modern submachine gun, developed by DRDO and Lt. Colonel Prasad Bansod in 2020 and inducted into the Indian Army in October 2024. Weighing under 2 kg with aircraft-grade aluminum and carbon fiber construction, it features a 33-round Glock magazine, 600 rpm rate of fire, and a side-folding stock. At approximately $600 per unit, it offers an affordable alternative to imported weapons like the MP5.",
        imageCredit: "Photo: DRDO / Government of India / GODL-India",
        recognitionFeatures: {
            configuration: "Compact machine pistol / SMG with the magazine inside the pistol grip, Uzi-style.",
            handguard: "Short aluminium upper receiver with a short top rail; the barrel barely protrudes.",
            optics: "Top Picatinny rail for a red dot. Basic flip-up iron sights.",
            magazine: "33-round magazine in the grip, with a side-folding skeleton stock."
        }
    },
    {
        id: 139,
        name: "L7A2 GPMG",
        type: "Small Arms",
        origin: "United Kingdom",
        coords: [51.5074, -0.1278],
        images: [
            "assets/GPMG.jpg",
            "assets/GPMG_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Graeme Main/UK Ministry of Defence / OGL v3.0",
            "Photo: Cpl Si Longworth RLC (Phot)/MOD / OGL v2.0"
        ],
        specs: { speed: "650–1,000 rounds/min", armament: "7.62x51mm NATO", effectiveRange: "1,800 m" },
        inService: 1963,
        users: ["United Kingdom"],
        status: "Active",
        fact: "The L7A2 GPMG is the British designation for the Belgian FN MAG (Mitrailleuse d'Appui Général). Serving with the British Armed Forces since the 1960s, it can fire 750 rounds per minute and has an effective range of 800m in light role or 1,800m in sustained fire role when mounted on a tripod. The FN MAG family is used by over 80 countries worldwide, making it one of the most widely used machine guns in the world.",
        recognitionFeatures: {
            configuration: "Belt-fed general-purpose machine gun with a bipod near the muzzle and a solid fixed butt.",
            handguard: "No handguard: exposed barrel with a carrying handle and a conical flash hider, and a gas regulator under the barrel.",
            optics: "Folding leaf rear sight on the top cover. Modern versions carry a rail for an optic.",
            magazine: "Belt fed from the left from a 50-round box or a loose belt. Empty cases eject downwards."
        }
    },
    {
        id: 141,
        name: "M240",
        type: "Small Arms",
        origin: "United States",
        coords: [39.8283, -98.5795],
        image: "assets/M240.jpg",
        specs: { speed: "650–950 rounds/min", armament: "7.62x51mm NATO", effectiveRange: "1,800 m" },
        inService: 1977,
        users: ["United States", "Indonesia", "Poland", "Spain", "Georgia", "Philippines", "Ukraine", "Iraq"],
        status: "Active",
        fact: "The M240 is the U.S. military designation for the FN MAG (the same platform as the British L7A2 GPMG). Adopted by the U.S. Army in 1977, it fires 650-950 rounds per minute depending on gas regulator setting. All U.S. military branches use variants of the M240, mounted on vehicles, aircraft, and used by infantry. Its effective range is 800m with a bipod or 1,800m when tripod-mounted.",
        imageCredit: "Photo: PEO Soldier / U.S. Army / Public Domain",
        recognitionFeatures: {
            configuration: "Belt-fed medium machine gun, the US version of the FN MAG, usually seen on a bipod or vehicle mount.",
            handguard: "Heat shield over the barrel, a carrying handle and a prominent gas tube under the barrel. The M240B has a long rail-equipped feed tray cover.",
            optics: "Top cover rail for optics, and a folding leaf rear sight.",
            magazine: "Belt fed from the left, often from a soft 100-round pouch hung on the side."
        }
    },
    {
        id: 145,
        name: "PKM",
        type: "Small Arms",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        images: [
            "assets/PKM.jpg",
            "assets/PKM_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: MoserB / Wikimedia Commons / Public Domain",
            "Photo: U.S. Air Force photo by Staff Sgt. Vanessa Valentine / Public Domain"
        ],
        specs: { speed: "650 rounds/min", armament: "7.62x54mmR", effectiveRange: "1,000 m" },
        inService: 1969,
        users: ["Russia", "Ukraine", "Poland", "Hungary", "Vietnam", "Afghanistan", "Iraq", "Syria", "Algeria", "Armenia", "Azerbaijan", "Bangladesh", "Belarus", "Bosnia and Herzegovina", "Bulgaria", "Cambodia", "Cape Verde", "Central African Republic", "Chad", "China", "Côte d'Ivoire", "Croatia", "Cuba", "Czech Republic", "Democratic Republic of the Congo", "Egypt", "Eritrea", "Ethiopia", "Fiji", "Finland", "Georgia", "Guinea", "Guinea-Bissau", "India", "Indonesia", "Iran", "Israel", "Kazakhstan", "Kyrgyzstan", "Laos", "Latvia", "Libya", "Mali", "Moldova", "Mongolia", "Montenegro", "Mozambique", "North Korea", "North Macedonia", "Philippines", "Romania", "Rwanda", "São Tomé and Príncipe", "Serbia", "Sierra Leone", "Slovenia", "Sri Lanka", "Sudan", "Tajikistan", "Turkey", "Turkmenistan", "Uganda", "Uzbekistan", "Zambia", "Zimbabwe"],
        status: "Active",
        fact: "The PKM is widely considered one of the best general-purpose machine guns ever made due to its extreme reliability, light weight (7.5kg vs M240's 12.5kg), and powerful rimmed cartridge. Designed by Mikhail Kalashnikov, it uses a non-disintegrating belt and ejects cases to the left.",
        recognitionFeatures: {
            configuration: "Belt-fed Kalashnikov-pattern machine gun with a skeletonised wooden or polymer butt that has a hole in it.",
            handguard: "Long fluted barrel with a slotted conical flash hider and a carrying handle. The bipod is mounted on the gas block.",
            optics: "Simple iron sights and a side rail for Soviet optics.",
            magazine: "Feeds from the right from a 100- or 200-round box hung under the gun. Cases eject to the left."
        }
    },
    {
        id: 146,
        name: "Uzi",
        type: "Submachine Gun",
        origin: "Israel",
        coords: [31.0461, 34.8516],
        image: "assets/Uzi.jpg",
        imageCredit: "Photo: Uziel Galishto / Wikimedia Commons / CC BY-SA 3.0",
        specs: { speed: "600 rounds/min", armament: "9x19mm Parabellum", effectiveRange: "200 m" },
        inService: 1954,
        users: ["Israel", "Germany", "Belgium", "Iran", "Thailand", "India", "Indonesia", "Philippines", "South Korea", "Brazil", "Croatia"],
        status: "Active",
        fact: "Designed by Major Uziel Gal, the Uzi was one of the first weapons to use a telescoping bolt design, allowing the magazine to be housed in the pistol grip for a shorter, more compact weapon. Its legendary reliability and simplicity made it the most widely used submachine gun in the world from the 1960s to the 1980s.",
        recognitionFeatures: {
            configuration: "Compact, boxy submachine gun with the magazine inside the pistol grip.",
            handguard: "Rectangular stamped-steel receiver with a ribbed top cover and a short barrel held by a front nut.",
            optics: "Basic iron sights protected by 'ears' at front and rear.",
            magazine: "Long straight 25- or 32-round stick magazine in the grip. Wooden fixed stock or a folding metal stock."
        }
    },
    {
        id: 147,
        name: "QCW-05",
        type: "Submachine Gun",
        origin: "China",
        coords: [29.4316, 106.9123],
        image: "assets/QCW05.jpg",
        imageCredit: "Photo: Tyg728 / Wikimedia Commons / CC BY-SA 4.0",
        specs: { speed: "900 rounds/min", armament: "5.8x21mm DCV05", effectiveRange: "200 m" },
        inService: 2005,
        users: ["China"],
        status: "Active",
        fact: "The QCW-05 (Type 05) is a bullpup submachine gun developed for the PLA, designed specifically to use the DCV05 5.8mm subsonic cartridge for suppressed operation. Its unique bullpup layout and large screw-on suppressor make it extremely compact yet quiet.",
        recognitionFeatures: {
            configuration: "Bullpup submachine gun with the magazine behind the grip, giving a very short body.",
            handguard: "Smooth polymer shell with an integral carry handle on top.",
            optics: "Sights built into the carry handle, often with a red dot.",
            magazine: "Distinctive 50-round four-row magazine. A large screw-on suppressor is often fitted."
        }
    },
    {
        id: 148,
        name: "M2 Browning",
        type: "Small Arms",
        origin: "United States",
        coords: [39.8283, -98.5795],
        images: [
            "assets/M2_Browning.jpg",
            "assets/M2_Browning_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Rama / Wikimedia Commons / CC BY-SA 2.0",
            "Photo: Crescent moon / Wikimedia Commons / CC BY 3.0"
        ],
        specs: { speed: "450-600 rounds/min", armament: ".50 BMG (12.7x99mm)", effectiveRange: "1,830 m" },
        inService: 1933,
        users: ["United States", "United Kingdom", "France", "Australia", "Canada", "Afghanistan", "Argentina", "Austria", "Azerbaijan", "Bahrain", "Bangladesh", "Belgium", "Benin", "Bolivia", "Bosnia and Herzegovina", "Brazil", "Bulgaria", "Burkina Faso", "Burundi", "Cameroon", "Central African Republic", "Chad", "Chile", "Colombia", "Côte d'Ivoire", "Croatia", "Cyprus", "Czech Republic", "Democratic Republic of the Congo", "Denmark", "Djibouti", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Estonia", "Ethiopia", "Finland", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Guatemala", "Honduras", "India", "Indonesia", "Iran", "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kuwait", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Lithuania", "Luxembourg", "Madagascar", "Malaysia", "Mauritania", "Mauritius", "Mexico", "Morocco", "Myanmar", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "Norway", "Oman", "Pakistan", "Palau", "Panama", "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Rwanda", "Saudi Arabia", "Senegal", "Serbia", "Singapore", "Slovenia", "Somalia", "South Africa", "South Korea", "Spain", "Sri Lanka", "Sweden", "Switzerland", "Syria", "Taiwan", "Thailand", "Togo", "Tonga", "Tunisia", "Turkey", "Ukraine", "United Arab Emirates", "Uruguay", "Venezuela", "Vietnam", "Yemen", "Zimbabwe"],
        status: "Active",
        fact: "The 'Ma Deuce' is one of the longest-serving weapons in history, having been in continuous service since 1933. Designed by John Browning, its .50 BMG round was developed to penetrate armored vehicles and aircraft. It is so effective and reliable that it remains the standard heavy machine gun for NATO and over 100 countries nearly a century after its design.",
        recognitionFeatures: {
            configuration: "Heavy, boxy, belt-fed machine gun, almost always on a tripod or vehicle mount. It has spade grips, not a stock.",
            handguard: "Thick perforated barrel jacket around the heavy barrel, with a carrying handle on the barrel.",
            optics: "Leaf rear sight on the receiver and a front sight post at the front of the receiver.",
            magazine: "Feeds from either side from a metal belt box. The rear has two wooden spade grips and a butterfly trigger."
        }
    },
    {
        id: 323,
        name: "NLAW",
        type: "Anti-Tank Missile",
        origin: "United Kingdom / Sweden",
        coords: [51.5074, -0.1278],
        images: [
            "assets/NLAW.jpg",
            "assets/NLAW_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: MKF1 / Wikimedia Commons / Public Domain",
            "Photo: Cpl Danny Houghton / UK Ministry of Defence / OGL v3.0"
        ],
        specs: { speed: "200 m/s", armament: "150mm HEAT", maximumRange: "1,000 m" },
        inService: 2009,
        users: ["United Kingdom", "Sweden", "Finland", "Ukraine", "Malaysia", "Indonesia", "Switzerland"],
        status: "Active",
        fact: "The NLAW (Next generation Light Anti-tank Weapon) is a shoulder-fired, fire-and-forget anti-tank missile jointly developed by the UK and Sweden. Weighing just 12.5 kg, it features an innovative overfly top-attack mode that flies 1 meter above the target and strikes the vulnerable top armor. With soft-launch capability allowing firing from confined spaces, it can be operated by a single soldier and gained fame for its effectiveness against Russian armor in Ukraine.",
        recognitionFeatures: {
            design: "Single-use, shoulder-fired, short anti-tank weapon in a sealed launch tube, typically olive green.",
            tube: "Short, fat tube with a flared rear end and a large front cap, and a forward grip underneath.",
            sight: "Simple optical sight on the left side."
        }
    },
    {
        id: 324,
        name: "Taurus KEPD-350",
        type: "Cruise Missile",
        origin: "Germany / Sweden",
        coords: [48.7758, 9.1829],
        images: [
            "assets/Taurus.jpg",
            "assets/Taurus_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Boevaya mashina / Wikimedia Commons / CC BY-SA 3.0 Unported",
            "Photo: Alf van Beem / Wikimedia Commons / CC0 1.0"
        ],
        specs: { speed: "Mach 0.95", armament: "481 kg MEPHISTO", maximumRange: "500+ km" },
        inService: 2006,
        users: ["Germany", "Spain", "South Korea"],
        status: "Active",
        fact: "The Taurus KEPD-350 is a sophisticated air-launched cruise missile jointly developed by Germany and Sweden for deep strike missions against heavily fortified targets. Its 481 kg MEPHISTO warhead features a two-stage tandem penetrator with intelligent fusing technology capable of counting layers and detecting voids to maximize effectiveness against bunkers and hardened facilities. With a range exceeding 500 km and advanced navigation combining GPS, terrain reference, and image-based systems, it can operate independently without GPS support.",
        recognitionFeatures: {
            body: "Large, flat-bottomed, wedge-shaped stealthy body with a broad, chisel-shaped nose.",
            wings: "Long, thin wings that unfold from under the body after launch, and four small tail fins.",
            seeker: "Infrared imaging seeker behind a window in the nose.",
            propulsion: "Turbofan engine fed by a ventral air intake that opens after launch."
        }
    },
    {
        id: 325,
        name: "Storm Shadow / SCALP",
        type: "Cruise Missile",
        origin: "United Kingdom / France",
        coords: [51.5074, -0.1278],
        image: "assets/Storm_Shadow.jpg",
        specs: { speed: "Mach 0.8-0.95", armament: "450 kg BROACH", maximumRange: "550 km (estimated)" },
        inService: 2003,
        users: ["United Kingdom", "France", "Italy", "Greece", "Saudi Arabia", "United Arab Emirates", "Egypt", "India", "Qatar", "Ukraine", "Croatia"],
        status: "Active",
        fact: "The Storm Shadow (UK) / SCALP (France) is a long-range air-launched cruise missile jointly developed by France and the United Kingdom. Its 450 kg BROACH (Bomb Royal Ordnance Augmented Charge) warhead is specifically designed to penetrate hardened bunkers and underground facilities. With a range reported at around 550 km (officially \"over 250 km\") and advanced guidance combining GPS, INS, TERPROM terrain-reference navigation, and infrared terminal seeker, it can strike high-value targets with precision with low observability. The missile has been combat-proven in Libya, Syria, and Ukraine.",
        imageCredit: "Photo: Rept0n1x / Wikimedia Commons / CC BY-SA 3.0",
        recognitionFeatures: {
            body: "Long, angular stealth body with a flat underside and a pointed, faceted nose.",
            wings: "Shoulder-mounted pop-out wings with a moderate sweep, and cruciform tail fins.",
            seeker: "Imaging infrared seeker under a nose cap that is jettisoned during the terminal phase.",
            propulsion: "Turbojet engine fed by a ventral intake under the rear fuselage."
        }
    },
    {
        id: 126,
        name: "Tomahawk",
        type: "Cruise Missile",
        origin: "United States",
        coords: [38.8814, -77.0365],
        images: [
            "assets/Tomahawk.jpg",
            "assets/Tomahawk_Bravo.jpeg"
        ],
        imageCredits: [
            "Photo: Cliff / Flickr / CC BY 2.0 — image modified (symbol removed)",
            "Photo: PH1 Morris / U.S. Navy / Public Domain"
        ],
        specs: { speed: "Mach 0.75", armament: "450 kg HE", maximumRange: "1,600 km" },
        inService: 1983,
        users: ["United States", "United Kingdom", "Australia", "Japan", "Netherlands"],
        status: "Active",
        fact: "The BGM-109 Tomahawk is the most combat-proven cruise missile in history with over 2,000 fired in conflicts from the Gulf War to Syria. It flies at low altitude using terrain-following guidance to evade radar, and the Block IV variant can loiter over targets and be retargeted in flight via satellite datalink. Its wings fold inside the body for storage and deploy after launch, which is why it appears wingless in some images.",
        recognitionFeatures: {
            body: "Long, cylindrical, slender missile body with a rounded nose.",
            wings: "Thin, straight wings that pop out from the mid-body, and four small cruciform tail fins.",
            seeker: "GPS/terrain-matching guidance; the DSMAC sensor window is visible under the nose.",
            propulsion: "Turbofan with a ventral air scoop that pops out after launch, and a booster rocket for the launch."
        }
    },
    {
        id: 127,
        name: "Brimstone",
        type: "Air-to-Ground Missile",
        origin: "United Kingdom",
        coords: [51.5074, -0.1278],
        images: [
            "assets/Brimstone.jpg",
            "assets/Brimstone_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Sergeant Laura Bibby / MOD / OGL v1.0",
            "Photo: Hugh Llewelyn / Flickr / CC BY-SA 2.0"
        ],
        specs: { speed: "Mach 1.3", armament: "6.3 kg HEAT", maximumRange: "60 km" },
        inService: 2005,
        users: ["United Kingdom", "Saudi Arabia", "Germany", "Ukraine"],
        status: "Active",
        fact: "The Brimstone uses advanced millimetric wave radar that can distinguish a tank from a tree, and when fired in salvos, its smart targeting ensures missiles hit different targets in sequence. Its dual-mode laser/radar guidance allows 'fire and forget' or precise human-controlled strikes with minimal collateral damage.",
        recognitionFeatures: {
            body: "Slim missile body with a rounded nose dome, similar to a Hellfire but longer.",
            wings: "Four small cruciform control fins at the tail and short strakes along the body.",
            seeker: "Millimetre-wave radar plus semi-active laser seeker inside the rounded nose.",
            propulsion: "Solid rocket motor. It is usually carried in triple-rail launchers."
        }
    },
    {
        id: 326,
        name: "RS-24 Yars",
        type: "Intercontinental Ballistic Missile",
        origin: "Russia",
        coords: [55.7558, 37.6173],
        image: "assets/RS_24.jpg",
        specs: { speed: "Mach 20+ (estimated)", armament: "3-4 MIRV warheads (150–250 kt)", maximumRange: "11,000 km (estimated)" },
        inService: 2010,
        users: ["Russia"],
        status: "Active",
        fact: "The RS-24 Yars (NATO: SS-29) is Russia's primary road-mobile intercontinental ballistic missile and the backbone of its strategic nuclear forces. Entering service in 2010, it can carry 3-4 independently targetable thermonuclear warheads (MIRV) with yields of about 150-250 kilotons each. The three-stage solid-fuel missile is estimated to reach speeds above Mach 20 and features advanced countermeasures including decoys and maneuverable warheads designed to penetrate missile defense systems. Deployable from both mobile TEL launchers and hardened silos, the Yars provides Russia with a survivable second-strike capability, with an estimated 150 or more systems operational.",
        imageCredit: "Photo: Dmitry Fomin / Wikimedia Commons / CC BY 2.0",
        recognitionFeatures: {
            body: "Huge three-stage ICBM, carried inside a long launch canister on a 16-wheeled MZKT-79221 truck.",
            wings: "No wings or fins: a smooth cylindrical canister.",
            seeker: "Inertial and GLONASS navigation. It carries MIRV warheads under a nose shroud.",
            propulsion: "Solid-fuel rocket motors, cold-launched out of the canister after it is raised vertically."
        }
    },
    {
        id: 44,
        name: "KS-1 (L403A1)",
        type: "Assault Rifle",
        origin: "United States",
        coords: [39.8283, -98.5795],
        image: "assets/KS_1.jpg",
        specs: { speed: "N/A", armament: "5.56x45mm NATO", effectiveRange: "600 m" },
        inService: 2023,
        users: ["United Kingdom", "South Korea"],
        status: "Active",
        fact: "The KS-1, designated L403A1 by the UK, was selected in 2023 under Project Hunter. Manufactured by Knight's Armament Company, it features a 13.7-inch barrel, ambidextrous controls, and comes with a Vortex 1-10x LPVO, Aimpoint red dot, and KAC suppressor as standard.",
        imageCredit: "Photo: Corporal Rebecca Brown / UK Ministry of Defence / OGL v3.0",
        recognitionFeatures: {
            configuration: "AR-15/M4-style carbine by Knight's Armament.",
            handguard: "Long free-floating Knight's URX 6 M-LOK handguard with a continuous top rail.",
            optics: "Flat-top rail carrying an optic, usually a variable-power LPVO, plus an infrared laser.",
            magazine: "30-round STANAG magazine. Often fitted with a KAC suppressor, which gives it a long, thick muzzle."
        }
    },
    {
        id: 327,
        name: "T91",
        type: "Assault Rifle",
        origin: "Taiwan",
        coords: [23.6978, 120.9605],
        images: [
            "assets/T91.jpg",
            "assets/T91_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Zcdrrn / Wikimedia Commons / CC BY-SA 3.0 Unported",
            "Photo: SP Lee / Wikimedia Commons / CC BY-SA 4.0 International"
        ],
        specs: { speed: "800–850 rounds/min", armament: "5.56x45mm NATO", effectiveRange: "600 m" },
        inService: 2003,
        users: ["Taiwan", "Bosnia and Herzegovina", "Jordan", "Kuwait", "United Arab Emirates", "India", "Haiti", "Gambia"],
        status: "Active",
        fact: "The T91 is Taiwan's indigenous assault rifle, developed by the 205th Armory and entering service in 2003 to replace the older T65 series. Chambered in 5.56×45mm NATO, it features a short-stroke gas piston system, folding stock, and a 4-position fire selector (safe, semi-auto, 3-round burst, full-auto). With a cyclic rate of 800-850 rpm and effective range of 600 meters, it uses standard STANAG magazines and M16A2-style sights with Picatinny rail compatibility. Taiwan ordered over 100,000 units and has successfully exported the T91 to multiple nations including Jordan (20,000), Kuwait (18,000), and the UAE (10,000).",
        recognitionFeatures: {
            configuration: "Conventional M16-style layout with a telescoping stock.",
            handguard: "Ribbed round handguard on early models, rails on later T91s, and a distinctive short-stroke piston gas block.",
            optics: "Flat-top upper receiver with a rail and a removable carry handle or optic.",
            magazine: "Standard 30-round STANAG magazine."
        }
    },
    {
        id: 328,
        name: "FARA 83",
        type: "Assault Rifle",
        origin: "Argentina",
        coords: [-38.4161, -63.6167],
        image: "assets/Fara83.jpg",
        specs: { speed: "700–800 rounds/min", armament: "5.56x45mm NATO", effectiveRange: "500 m" },
        inService: 1984,
        users: ["Argentina"],
        status: "Active - Limited Use",
        fact: "The FARA 83 (Fusil Automático República Argentina 1983) is an Argentine assault rifle designed by Enrique Chichizola in 1981 and manufactured by FMAP-DM from 1984 to 1990. Chambered in 5.56×45mm NATO, it features a gas-operated rotating bolt system, folding buttstock, integral muzzle brake, and tritium night sights. With a cyclic rate of 750 rpm and effective range of 600 meters, it uses proprietary 30-round Beretta AR70 magazines. Originally intended to replace the FN FAL as Argentina's standard rifle, economic difficulties limited production to only approximately 1,193 units by 1990, relegating it to secondary status while the FN FAL remained the primary service rifle.",
        imageCredit: "Photo: Gelpgim22 (Sergio Moises Panto Pitrau) / Wikimedia Commons / CC BY-SA 4.0 International",
        recognitionFeatures: {
            configuration: "Conventional rifle with a side-folding tubular stock.",
            handguard: "Black polymer handguard. The receiver shows Galil and Beretta AR70 influences.",
            optics: "Simple iron sights.",
            magazine: "Curved 30-round box magazine."
        }
    },
    {
        id: 128,
        name: "Pindad SS1",
        type: "Assault Rifle",
        origin: "Indonesia",
        coords: [-0.7893, 113.9213],
        images: [
            "assets/Pindad_SS1.jpg",
            "assets/Pindad_SS1_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Pindad / Public Domain (Indonesia)",
            "Photo: Cpl. Danny Gonzalez / U.S. Marine Corps / Public Domain"
        ],
        specs: { speed: "600–650 rounds/min", armament: "5.56x45mm NATO", effectiveRange: "450 m" },
        inService: 1991,
        users: ["Indonesia", "Cambodia", "Laos", "Mali", "Nigeria", "United Arab Emirates"],
        status: "Active",
        fact: "The Pindad SS1 (Senapan Serbu 1 - 'Assault Rifle 1') is Indonesia's standard service rifle, manufactured by state-owned PT Pindad and adopted in 1991. Based on a licensed and modified version of the Belgian FN FNC, it is chambered in 5.56×45mm NATO with a gas-operated rotating bolt action. Featuring a folding stock, 449mm barrel, and cyclic rate of 700-760 rpm, it uses STANAG-compatible 20 or 30-round magazines with an effective range of 450 meters. The SS1 serves all branches of the Indonesian Armed Forces (TNI) including elite units like Kopassus and Kopaska, as well as the Indonesian National Police. Multiple variants exist including compact carbines (SS1-V5), optical sight versions (SS1-V4), and a specialized 7.62×45mm variant for law enforcement.",
        recognitionFeatures: {
            configuration: "Conventional rifle based on the FN FNC, with a side-folding skeleton stock.",
            handguard: "Ribbed polymer handguard and an FNC-style gas block and front sight.",
            optics: "Iron sights. Some later variants have rails.",
            magazine: "Curved 30-round STANAG magazine."
        }
    },
    {
        id: 329,
        name: "EF88 Austeyr",
        type: "Assault Rifle",
        origin: "Australia",
        coords: [-25.2744, 133.7751],
        images: [
            "assets/EF88.jpg",
            "assets/EF88_Bravo.png"
        ],
        imageCredits: [
            "Photo: Mass Communication Specialist 3rd Class Dylan Lavin / U.S. Navy / Public Domain",
            "Photo: KarmaKangaroo / Wikimedia Commons / CC0 1.0 Universal Public Domain"
        ],
        specs: { speed: "680–750 rounds/min", armament: "5.56×45mm NATO", effectiveRange: "600 m" },
        inService: 2016,
        users: ["Australia"],
        status: "Active",
        fact: "The EF88 Austeyr is Australia's current standard service rifle, manufactured by Thales Australia at the Lithgow Arms factory and entering service in 2016 to replace the F88 Austeyr. An enhanced bullpup assault rifle chambered in 5.56×45mm NATO, it features a gas-operated short-stroke piston system with a 20-inch barrel and cyclic rate of 680-850 rpm. Using standard 30-round STANAG magazines, it delivers accurate fire out to 600 meters with advanced optics. The EF88 incorporates significant improvements over its predecessor including enhanced ergonomics, STANAG 4694 NATO rails for mounting accessories, a fixed barrel, modified gas system, and compatibility with various sights (ACOG, thermal imaging, enhanced day sights) and attachments like the ML40AUS grenade launcher. Over 30,000 rifles were delivered to the Australian Defence Force between 2016-2021.",
        recognitionFeatures: {
            configuration: "Bullpup derived from the Steyr AUG, with the magazine behind the grip.",
            handguard: "Integrated full-length top rail and a folding forward grip. Its fluted heavy barrel distinguishes it from the older F88.",
            optics: "Rail-mounted optic, usually an Elcan or a 1.5× scope with a red dot.",
            magazine: "Clear or smoked translucent polymer 30-round magazine; you can see how many rounds are left through it."
        }
    },
    {
        id: 130,
        name: "Howa Type 89",
        type: "Assault Rifle",
        origin: "Japan",
        coords: [36.2048, 138.2529],
        images: [
            "assets/Type89.jpg",
            "assets/Type89_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Crescent moon / Japanese Wikipedia / CC BY 3.0 Unported",
            "Photo: 36th Infantry Regiment, 3rd Division, JGSDF / CC BY 4.0 International"
        ],
        specs: { speed: "750 rounds/min", armament: "5.56×45mm NATO", effectiveRange: "500 m" },
        inService: 1989,
        users: ["Japan"],
        status: "Active",
        fact: "The Howa Type 89 is Japan's standard service rifle, developed by Howa Machinery Co. and adopted by the Japan Self-Defense Forces in 1989 to replace the Type 64 battle rifle. Chambered in 5.56×45mm NATO, it's based on the Armalite AR-18 design with a gas-operated rotating bolt system. Featuring a 420mm barrel and cyclic rate of 750 rpm, it uses STANAG-compatible 20 or 30-round magazines with an effective range of 500 meters. The Type 89 offers three fire modes: semi-automatic, full-automatic, and a distinctive three-round burst. It includes an integrated removable bipod and can fire Type 06 rifle grenades. The primary variant, Type 89-F, features a folding stock for paratroopers and vehicle crews. Due to Japan's strict arms export ban, the Type 89 has never been sold internationally and is exclusively used by Japanese forces including JGSDF, Coast Guard Special Security Team, and Special Assault Team.",
        recognitionFeatures: {
            configuration: "Conventional rifle with a fixed or side-folding stock (the Type 89-F).",
            handguard: "Ribbed polymer handguard, with a light integral bipod often folded under it.",
            optics: "Iron sights and an aperture rear sight on a squared-off receiver.",
            magazine: "30-round STANAG-type magazine. The selector includes a three-round burst setting."
        }
    },
    {
        id: 131,
        name: "Howa Type 20",
        type: "Assault Rifle",
        origin: "Japan",
        coords: [36.2048, 138.2529],
        image: "assets/Type20.jpg",
        specs: { speed: "650–850 rounds/min", armament: "5.56×45mm NATO", effectiveRange: "500 m" },
        inService: 2020,
        users: ["Japan"],
        status: "Active",
        fact: "The Howa Type 20 is Japan's newest service rifle. The Type 20 incorporates cutting-edge features including fully ambidextrous controls (safety, magazine release, swappable charging handle), a five-position adjustable telescopic stock, full-length Picatinny rail, and M-LOK compatible handguard for accessories. Designed with enhanced water resistance for amphibious operations and built from corrosion-resistant materials, it's compatible with the Beretta GLX-160 grenade launcher. Initial deliveries went to the Amphibious Rapid Deployment Brigade in 2021, with continued deployment across JGSDF, JASDF security units, and JMSDF.",
        imageCredit: "Photo: Hunini / Wikimedia Commons / CC BY-SA 4.0 International",
        recognitionFeatures: {
            configuration: "Modern conventional rifle with a five-position telescoping stock and ambidextrous controls.",
            handguard: "Long M-LOK handguard with a full-length top rail.",
            optics: "Flat-top rail for an optic, with folding backup sights.",
            magazine: "30-round STANAG magazine."
        }
    },

    // === AIR DEFENSE SYSTEMS ===
    {
        id: 45,
        name: "M27 IAR",
        type: "Assault Rifle",
        origin: "Germany / United States",
        coords: [39.8283, -98.5795],
        image: "assets/M27.jpg",
        specs: { speed: "700–900 rounds/min", armament: "5.56x45mm NATO", effectiveRange: "550 m" },
        inService: 2010,
        users: ["United States"],
        status: "Active",
        fact: "The M27 IAR replaced the M249 SAW in U.S. Marine Corps infantry squads. Based on the HK416, it offers superior accuracy and reliability while weighing 3kg less than the M249, though it uses standard 30-round magazines instead of belt-fed ammunition.",
        imageCredit: "Photo: Sgt. Patrick Katz / U.S. Marine Corps / Public Domain",
        recognitionFeatures: {
            configuration: "HK416-based automatic rifle, similar to an M4 but with a heavier barrel.",
            handguard: "Free-floating quad-rail handguard, usually fitted with a folding bipod or grip-pod.",
            optics: "Typically a Squad Day Optic or ACOG on the flat-top rail.",
            magazine: "30-round STANAG magazine, not belt fed, unlike the M249 it replaced."
        }
    },

    // === AIR DEFENSE SYSTEMS ===
    {
        id: 46,
        name: "S-400 Triumf",
        type: "Air Defense System",
        origin: "Russia",
        coords: [55.7558, 37.6173],
        image: "assets/s400_1765118527696.jpg",
        specs: { speed: "Static", armament: "40N6 Missiles", engagementRange: "400 km (claimed)" },
        inService: 2007,
        users: ["Russia", "China", "Turkey", "India", "Belarus", "Algeria"],
        status: "Active",
        imageCredit: "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0",
        fact: "The S-400 (NATO name SA-21 Growler) can fire several missile types from the same launchers, from shorter-range missiles up to the very long-range 40N6, giving one battery layered coverage. Turkey's purchase of the system led the United States to remove it from the F-35 programme in 2019.",
        recognitionFeatures: {
            wheels: "Launchers are towed by BAZ-6402 or mounted on 8×8 MAZ-543M trucks.",
            hull: "Long, flat semi-trailer carrying the launch tubes, with a cab at the front. The radars are on separate trucks.",
            armament: "Four large cylindrical launch tubes that are raised vertically to fire.",
            turret: "No turret: the tubes rise from a hinged frame. The 92N6E 'Grave Stone' radar is a large tilted flat panel on a mast."
        }
    },
    {
        id: 117,
        name: "2S6M1 Tunguska",
        type: "Air Defense System",
        origin: "Russia",
        coords: [54.3142, 48.4033],
        images: [
            "assets/2S6M1_Tunguska.jpg",
            "assets/Tunguska_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Boevaya mashina / Wikimedia Commons / CC BY-SA 3.0 Germany",
            "Photo: Doomych / Wikimedia Commons / Public Domain"
        ],
        specs: { speed: "65 km/h", armament: "2x 30mm 2A38M, 8x 9M311-M1 SAM", engagementRange: "10 km" },
        inService: 2003,
        users: ["Russia", "India", "Ukraine", "Belarus", "Morocco", "Myanmar"],
        status: "Active",
        fact: "The 2S6M1 Tunguska (NATO: SA-19 'Grison'), an upgrade of the 2S6 that entered service in 1982, is a unique tracked mobile air defense system combining both guns and missiles. It features twin 30mm autocannons firing 5,000 rounds per minute alongside 8 surface-to-air missiles with 10km range, designed to protect armored units from low-flying aircraft, helicopters, and cruise missiles in all weather conditions.",
        recognitionFeatures: {
            wheels: "Tracked GM-352 chassis with six road wheels per side.",
            hull: "Boxy, flat-sided hull with the engine at the rear.",
            armament: "Two twin-barrel 30mm cannons on either side of the turret, plus four missile tubes on each side.",
            turret: "Large, square turret with a rotating search radar on the back and a tracking radar dish on the front."
        }
    },
    {
        id: 47,
        name: "Patriot PAC-3",
        type: "Air Defense System",
        origin: "United States",
        coords: [32.7767, -96.7970],
        image: "assets/Patriot.jpg",
        specs: { speed: "Mach 5 (interceptor)", armament: "MIM-104F", engagementRange: "70 km" },
        inService: 2001,
        users: ["United States", "Germany", "Japan", "Saudi Arabia", "Netherlands", "Spain", "Greece", "Poland", "Romania", "Sweden", "Ukraine", "Qatar", "United Arab Emirates", "Kuwait", "Jordan", "Egypt", "South Korea", "Taiwan"],
        status: "Active",
        imageCredit: "Photo: Floevaya mashina / Wikimedia Commons / CC BY-SA 3.0 Germany",
        fact: "Patriot's name is often explained as a backronym for 'Phased Array Tracking Radar to Intercept On Target'. Patriot was first used in combat against Iraqi Scud missiles in the 1991 Gulf War. The later PAC-3 missile destroys its target by hitting it directly ('hit-to-kill') rather than exploding nearby, and four PAC-3 missiles fit in the space of one older PAC-2.",
        recognitionFeatures: {
            wheels: "Launchers on M901/M903 semi-trailers towed by HEMTT trucks.",
            hull: "Flat semi-trailer with a large launcher box on a hydraulic frame.",
            armament: "Box-shaped launch canisters: four large PAC-2 canisters, or packs of four PAC-3 missiles each.",
            turret: "No turret. The AN/MPQ-65 radar is a separate truck-mounted flat panel."
        }
    },
    {
        id: 48,
        name: "Iron Dome",
        type: "Air Defense System",
        origin: "Israel",
        coords: [32.0853, 34.7818],
        image: "assets/IronDome.jpg",
        specs: { speed: "Static", armament: "Tamir interceptors", engagementRange: "70 km" },
        inService: 2011,
        users: ["Israel", "United States"],
        status: "Active",
        imageCredit: "Photo: Israel Defense Forces / Flickr / CC BY 2.0",
        fact: "Iron Dome's radar and computer predict where each incoming rocket will land, and only fire an interceptor at those heading for populated areas or important sites; the rest are allowed to fall in open ground. It was declared operational in March 2011 and made its first interception, of a rocket fired from Gaza, on 7 April 2011.",
        recognitionFeatures: {
            wheels: "Towed launcher on a trailer.",
            hull: "Flat trailer with stabilising legs.",
            armament: "Rectangular box holding 20 Tamir interceptors, raised to a steep angle.",
            turret: "No turret. The ELM-2084 radar is a separate flat panel."
        }
    },
    {
        id: 306,
        name: "SAMP/T",
        type: "Air Defense System",
        origin: "France / Italy",
        coords: [48.8566, 2.3522],
        images: [
            "assets/SampT.jpg",
            "assets/SAMPT_Bravo.jpg"
        ],
        specs: { speed: "Mach 4.5 (Interceptor)", armament: "8x Aster 30 missiles", engagementRange: "120 km" },
        inService: 2011,
        users: ["France", "Italy", "Singapore", "Ukraine"],
        status: "Active",
        fact: "The SAMP/T is an advanced European anti-aircraft and anti-missile system developed by Eurosam. Utilizing the hit-to-kill Aster 30 missile, it is specifically designed to intercept highly maneuverable threats, including supersonic cruise missiles and tactical ballistic missiles.",
        recognitionFeatures: {
            wheels: "Eight large wheels (8x8 configuration), ensuring it can rapidly redeploy over varied terrain.",
            hull: "Mounted on 8x8 heavy tactical trucks (Renault Kerax in France or Astra in Italy). Features a large, boxy command/launch cabin behind the cab.",
            armament: "Vertical launch system (VLS) module holding 8 circular missile canisters mounted on the rear of a heavy truck chassis.",
            turret: "No turret. Only light splinter protection for the crew cab; the system relies on mobility rather than armour."
        },
        imageCredits: [
            "Photo: Kevin.B / Wikimedia Commons / CC BY-SA 4.0 — image modified (cropped)",
            "Photo: Kevin.B / Wikimedia Commons / CC BY-SA 4.0 — image modified (cropped)"
        ]
    },
    {
        id: 307,
        name: "AMX-10 RC",
        type: "Tank Destroyer",
        origin: "France",
        coords: [48.8566, 2.3522],
        image: "assets/AMX10_RC_01.jpg",
        images: [
            "assets/AMX10_RC_01.jpg",
            "assets/AMX10_RC_02.jpg"
        ],
        specs: { speed: "85 km/h", armament: "105mm F2 BK MECA", operationalRange: "800 km" },
        inService: 1981,
        users: ["France", "Morocco", "Qatar", "Ukraine", "Cameroon"],
        status: "Active",
        fact: "Although it carries a 105mm gun capable of defeating light armor, the AMX-10 RC is classified as a wheeled reconnaissance vehicle, not a tank. Its hydropneumatic suspension allows the driver to adjust ride height on the fly, and the original version is amphibious, propelled through water by two rear-mounted waterjets. France supplied it to Ukraine in 2023, marking one of the first Western 'tank-like' vehicles sent to the conflict.",
        recognitionFeatures: {
            wheels: "6 large road wheels (6x6) in a distinctive 3-axle layout. Tires are notably tall and wide. No tracks whatsoever — a key recognition point vs. similar-looking tracked vehicles.",
            hull: "Low-profile, boxy welded steel hull. Slopes sharply at the front glacis. Driver's hatch on front-left. Rear hull drops off steeply to housing for two waterjets.",
            armament: "Long 105mm F2 rifled gun with a prominent thermal sleeve and muzzle brake. Notably longer barrel than most IFVs. Coaxial 7.62mm NF1 machine gun on the left of the main gun.",
            turret: "Large, angular two-man turret (commander + gunner) that takes up over half the vehicle's length when viewed from above. Periscopic sights and a rangefinder box are prominent on the turret roof."
        },
        imageCredits: [
            "Photo: АрміяInform / Ministry of Defense of Ukraine / CC BY 4.0",
            "Photo: Officier communication du 4e RCh / Wikimedia Commons / CC BY-SA 4.0"
        ]
    },
    {
        id: 308,
        name: "Type 16 MCV",
        type: "Tank Destroyer",
        origin: "Japan",
        coords: [36.2048, 138.2529],
        images: [
            "assets/Type16_MCV.jpg",
            "assets/Type16_MCV_Bravo.jpg"
        ],
        specs: { speed: "100 km/h", armament: "105mm L/52 rifled gun", operationalRange: "400 km" },
        inService: 2016,
        users: ["Japan"],
        status: "Active",
        fact: "The Type 16 MCV (Maneuver Combat Vehicle) was developed by Mitsubishi Heavy Industries specifically for Japan's strategic geography — its 8x8 wheeled configuration allows it to be rapidly airlifted by C-2 transport aircraft to Japan's remote outer islands, such as the Nansei island chain near Taiwan. Despite weighing 26 tonnes and carrying a 105mm gun capable of penetrating most light-to-medium armor, the JGSDF officially classifies it as a 'fire support vehicle' rather than a tank.",
        recognitionFeatures: {
            wheels: "8 large road wheels (8x8) in a four-axle layout. Distinctive wide low-profile tires. All four axles are clearly visible with pronounced wheel arches.",
            hull: "Very sleek, angular, low-profile hull with a heavily sloped front glacis. Noticeably more aerodynamic and futuristic in appearance than comparable Western wheeled AFVs. Driver's hatch on front-left.",
            armament: "Long 105mm L/52 rifled gun. Prominent bore evacuator midway along the barrel. 12.7mm M2 Browning on the commander's cupola. No muzzle brake (unlike the AMX-10 RC or Centauro).",
            turret: "Low, highly angular two-man turret with sharp faceted surfaces. Laser warning receivers and a commander's panoramic sight on the turret roof. The turret has a distinctly modern, almost stealth-faceted appearance."
        },
        imageCredits: [
            "Photo: Hunini / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: JGSDF / Wikimedia Commons / CC BY 2.0"
        ]
    },
    {
        id: 49,
        name: "Bavar-373",
        type: "Air Defense System",
        origin: "Iran",
        coords: [35.6892, 51.3890],
        image: "assets/Bavar_373.jpg",
        specs: { speed: "Static", armament: "Sayyad-4 missiles", engagementRange: "300 km (claimed)" },
        inService: 2019,
        users: ["Iran"],
        status: "Active",
        imageCredit: "Photo: M. Hasan Zarifmanesh / Fars Media Corporation / CC BY 4.0 — image modified (background removed)",
        fact: "'Bavar' means 'belief' in Persian, and 373 is the abjad numeral value of the phrase 'O Messenger of Allah'. Iran developed the system after Russia blocked delivery of the S-300 to Iran in 2010, and declared it operational in August 2019, calling it a home-grown rival to the S-300.",
        recognitionFeatures: {
            wheels: "Launchers on 6×6 or 8×8 trucks.",
            hull: "Truck with a flat bed and a cab at the front.",
            armament: "Four box-shaped square launch canisters, raised vertically.",
            turret: "No turret. The Meraj-4 radar sits on a separate truck."
        }
    },
    {
        id: 50,
        name: "HQ-9",
        type: "Air Defense System",
        origin: "China",
        coords: [39.9042, 116.4074],
        images: [
            "assets/HQ_9.jpg",
            "assets/HQ9_Bravo.jpg"
        ],
        specs: { speed: "Static", armament: "HQ-9 missiles", engagementRange: "200 km (estimated)" },
        inService: 2001,
        users: ["China", "Pakistan", "Azerbaijan", "Egypt", "Morocco", "Turkmenistan", "Uzbekistan"],
        status: "Active",
        imageCredits: [
            "Photo: Tyg728 / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Jian Kang / Wikimedia Commons / CC BY 3.0"
        ],
        fact: "'HQ' stands for Hongqi ('Red Banner'). The HQ-9 is China's main long-range surface-to-air missile system and was influenced by the Russian S-300. It is exported as the FD-2000, and a naval version (HHQ-9) arms China's Type 052C, Type 052D and Type 055 warships.",
        recognitionFeatures: {
            wheels: "Launchers on 8×8 Taian TA5380 trucks.",
            hull: "Long truck with an armoured cab.",
            armament: "Four large cylindrical tubes, raised vertically.",
            turret: "No turret. The HT-233 radar is a separate truck-mounted phased array."
        }
    },
    {
        id: 51,
        name: "Pantsir-S1 (SA-22)",
        type: "Air Defense System",
        origin: "Russia",
        coords: [54.1931, 37.6172],
        image: "assets/Pantsir_S1.jpg",
        specs: { speed: "90 km/h", armament: "12x Missiles, 2x 30mm Guns", engagementRange: "20 km" },
        inService: 2012,
        users: ["Russia", "United Arab Emirates", "Iraq", "Algeria", "Serbia", "Libya", "Ethiopia"],
        status: "Active",
        fact: "The Pantsir-S1 (NATO: SA-22 Greyhound) combines missiles and autocannons to engage aircraft, UAVs, and precision munitions.",
        imageCredit: "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wheels: "8×8 KAMAZ-6560 truck chassis (some on tracks).",
            hull: "Truck with an armoured cab and a combat module mounted on the rear.",
            armament: "Two 30mm 2A38M cannons and twelve missile tubes mounted in pairs on either side of the turret.",
            turret: "Square, boxy turret with a rotating search radar on top and a tracking radar on the front."
        }
    },
    {
        id: 52,
        name: "Strela-10 (SA-13)",
        type: "Air Defense System",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        image: "assets/SA_13.jpg",
        specs: { speed: "61.5 km/h", armament: "4x SAMs ready", engagementRange: "5 km" },
        inService: 1976,
        users: ["Russia", "Ukraine", "Angola", "Vietnam", "India", "Cuba", "Serbia", "Armenia", "Azerbaijan", "Belarus", "Croatia", "Czech Republic", "Georgia", "Kazakhstan", "North Korea"],
        status: "Active",
        fact: "The 9K35 Strela-10 (NATO: SA-13 Gopher) is a highly mobile short-range SAM system built on an amphibious MT-LB chassis. It carries 4 ready-to-fire missiles plus 8 reloads, with missiles reaching Mach 2 to engage low-altitude threats.",
        imageCredit: "Photo: Srđan Popović / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wheels: "Tracked MT-LB chassis with six road wheels per side and no return rollers.",
            hull: "Low, flat-sided amphibious hull.",
            armament: "Four box-shaped missile tubes, two on each side of the turret.",
            turret: "Small rotating mount with two missile boxes on each side and the operator's glazed sight in the middle. There is no large radar dish, unlike the Tor or Buk."
        }
    },
    {
        id: 53,
        name: "Tor (SA-15)",
        type: "Air Defense System",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        image: "assets/TOR_M1_SA_15.jpg",
        specs: { speed: "65 km/h", armament: "8x SAMs ready", engagementRange: "15 km" },
        inService: 1991,
        users: ["Russia", "Armenia", "Belarus", "China", "Cyprus", "Egypt", "Greece", "Iran", "Ukraine", "Libya", "Algeria"],
        status: "Active",
        fact: "The Tor-M1 (SA-15 Gauntlet) is an advanced mobile SAM system that can detect up to 48 targets, track 10, and engage 2 simultaneously. Its 8 vertical-launch missiles can reach Mach 2 and the system has a reaction time of just 5-8 seconds.",
        imageCredit: "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wheels: "Tracked GM-355 chassis with six road wheels per side.",
            hull: "High, flat-sided hull with the engine at the rear.",
            armament: "Eight vertically launched missiles stored inside the turret.",
            turret: "Large, boxy turret with a rotating search radar on top and a large flat tracking radar on the front."
        }
    },
    {
        id: 54,
        name: "Buk (SA-11/SA-17)",
        type: "Air Defense System",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        image: "assets/Buk_SA_17.jpg",
        specs: { speed: "65 km/h", armament: "4x SAMs ready", engagementRange: "45 km" },
        inService: 1980,
        users: ["Russia", "Kazakhstan", "Venezuela", "Belarus", "Ukraine", "Egypt", "Georgia", "India", "North Korea", "Azerbaijan", "Armenia", "Algeria", "Iran", "Cyprus"],
        status: "Active",
        fact: "The Buk missile system (NATO: SA-11 Gadfly; SA-17 Grizzly for the Buk-M2) is a tracked medium-range SAM system designed to engage aircraft, cruise missiles, and UAVs. Its 9M317 missiles reach Mach 4 with a 45 km range, and the target acquisition radar can detect targets up to 85 km away.",
        imageCredit: "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wheels: "Tracked GM-569 chassis with six road wheels per side.",
            hull: "Large hull with the cab at the front.",
            armament: "Four large missiles on a rotating launcher rail, angled upwards.",
            turret: "Rotating launcher platform with a large radar dish at the front."
        }
    },
    {
        id: 153,
        name: "THAAD",
        type: "Air Defense System",
        origin: "United States",
        coords: [31.9686, -106.2514],
        images: [
            "assets/Thaad.jpg",
            "assets/Thaad_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Lt. Amy Forsythe / U.S. Navy / Public Domain",
            "Photo: Ralph Scott / U.S. Missile Defense Agency / Public Domain"
        ],
        specs: { speed: "Static", armament: "THAAD Interceptors", engagementRange: "200 km" },
        inService: 2008,
        users: ["United States", "United Arab Emirates", "Saudi Arabia"],
        status: "Active",
        fact: "THAAD (Terminal High Altitude Area Defense) is a mobile anti-ballistic missile system using 'hit-to-kill' technology to intercept short, medium, and intermediate-range ballistic missiles during their terminal flight phase. Each battery contains 48 interceptors that travel at Mach 8.2 and can engage targets at altitudes up to 150 km - both inside and outside Earth's atmosphere. The UAE became the first foreign operator, achieving the world's first operational intercept of a hostile ballistic missile by THAAD in January 2022.",
        recognitionFeatures: {
            wheels: "Launchers on Oshkosh M1120 HEMTT trucks with eight large wheels.",
            hull: "Long truck with a flat bed and an armoured cab.",
            armament: "Large box holding eight interceptors, raised to a steep angle.",
            turret: "No turret. The AN/TPY-2 radar is a very large separate flat panel."
        }
    },

    // === ARTILLERY ===
    {
        id: 55,
        name: "CAESAR",
        type: "Artillery",
        origin: "France",
        coords: [48.8566, 2.3522],
        image: "assets/caesar_1765118550941.jpg",
        specs: { speed: "100 km/h", armament: "155mm L/52", maximumRange: "42 km" },
        inService: 2008,
        users: ["France", "Ukraine", "Indonesia", "Morocco", "Saudi Arabia", "Thailand", "Estonia", "Armenia"],
        status: "Active",
        imageCredit: "Photo: Markus Rauchenberger / U.S. Army / Public Domain",
        fact: "CAESAR stands for 'CAmion Équipé d'un Système d'ARtillerie', French for 'truck equipped with an artillery system'. Putting a 155mm gun on a lorry instead of a tank chassis makes it light enough to airlift and quick to set up, fire and drive away before enemy counter-battery fire arrives. France sent it to Afghanistan in 2009, and it has seen heavy use in Ukraine.",
        recognitionFeatures: {
            wheels: "6×6 Renault Sherpa truck (8×8 on export and later versions).",
            hull: "Truck with an armoured cab at the front.",
            armament: "Long 155mm gun mounted on the rear, with a large spade that drops at the back to brace it for firing.",
            turret: "No turret: the gun is exposed on the back of the truck."
        }
    },
    {
        id: 149,
        name: "RCH-155",
        type: "Artillery",
        origin: "Germany",
        coords: [48.1351, 11.5820],
        images: [
            "assets/RCH155.jpg",
            "assets/RCH155_Bravo.jpg"
        ],
        specs: { speed: "100 km/h", armament: "155mm L/52", maximumRange: "54 km" },
        inService: 2025,
        users: ["Ukraine", "Qatar"],
        status: "Active",
        fact: "The RCH-155 is designed to fire while on the move (up to about 30 km/h on suitable ground), crewed by just two soldiers, which allows unprecedented 'shoot-and-scoot' tactics.",
        imageCredits: [
            "Photo: KNDS / KMW",
            "Photo: Boevaya mashina / Wikimedia Commons / CC BY-SA 3.0"
        ],
        recognitionFeatures: {
            wheels: "8×8 Boxer chassis, with the drive module and the gun module combined.",
            hull: "Boxer driver module with an angled front.",
            armament: "Long 155mm L/52 gun.",
            turret: "Uncrewed turret based on the PzH 2000 armament."
        }
    },

    {
        id: 56,
        name: "M270 MLRS",
        type: "Artillery",
        origin: "United States",
        coords: [38.2527, -85.7585],
        image: "assets/M270_MLRS.jpg",
        specs: { speed: "64 km/h", armament: "227mm rockets", maximumRange: "300 km" },
        inService: 1983,
        users: ["United States", "United Kingdom", "Germany", "France", "Japan", "Italy", "Greece", "Turkey", "Egypt", "Saudi Arabia", "Bahrain", "Finland", "South Korea", "Ukraine"],
        status: "Active",
        imageCredit: "Photo: SSG Richard Hart / U.S. Department of Defense / Public Domain",
        fact: "The M270 was first used in combat in the 1991 Gulf War, where its M26 rockets scattered hundreds of small bomblets over a wide area. This earned it the nickname 'Steel Rain'. One launcher fires twelve rockets from two six-round pods, or ATACMS ballistic missiles, which Ukraine has used to strike targets in Crimea.",
        recognitionFeatures: {
            wheels: "Tracked Bradley chassis with six road wheels per side.",
            hull: "Armoured crew cab at the front.",
            armament: "Two large rocket launch pods (six rockets each) on a rotating launcher at the rear.",
            turret: "Launcher box that rotates and elevates."
        }
    },
    {
        id: 300,
        name: "K239 Chunmoo",
        type: "Artillery",
        origin: "South Korea",
        coords: [35.9078, 127.7669],
        images: [
            "assets/K239.jpg",
            "assets/K239_Bravo.jpg"
        ],
        specs: { speed: "80 km/h", armament: "239mm Guided Rockets", maximumRange: "80-290 km" },
        inService: 2015,
        users: ["South Korea", "Poland", "United Arab Emirates", "Saudi Arabia"],
        status: "Active",
        fact: "The K239 Chunmoo is a highly mobile, multi-caliber rocket artillery system developed by South Korea. Designed for rapid 'shoot-and-scoot' tactics, it can fire various unguided and guided rockets, including 239mm guided rockets with an 80km range and heavier tactical missiles reaching up to 290km. Poland has procured a localized version called Homar-K.",
        imageCredits: [
            "Photo: ROK Ministry of National Defense / Wikimedia Commons / KOGL Type 1",
            "Photo: ROK Ministry of National Defense / Wikimedia Commons / KOGL Type 1"
        ],
        recognitionFeatures: {
            wheels: "8×8 Hanwha (formerly Doosan DST) K239L truck chassis.",
            hull: "Armoured cab at the front.",
            armament: "Two large rocket pods on a rotating launcher.",
            turret: "Launcher box that rotates and elevates."
        }
    },
    {
        id: 57,
        name: "M142 HIMARS",
        type: "Artillery",
        origin: "United States",
        coords: [35.4676, -97.5164],
        image: "assets/HIMARS.jpg",
        specs: { speed: "94 km/h", armament: "GMLRS rockets", maximumRange: "92 km" },
        inService: 2005,
        users: ["United States", "Ukraine", "Poland", "Romania", "Jordan", "Singapore", "United Arab Emirates", "Australia", "Estonia", "Taiwan"],
        status: "Active",
        fact: "Unlike older, less accurate artillery, HIMARS uses GPS-guided munitions (GMLRS rockets) with \"sniper-like\" precision, capable of hitting a specific building or target from up to 57 miles (92 km) away.",
        imageCredit: "Photo: U.S. Army / Public Domain",
        recognitionFeatures: {
            wheels: "6×6 FMTV truck chassis.",
            hull: "Armoured cab at the front.",
            armament: "One rocket pod (six GMLRS) on a rotating launcher.",
            turret: "Launcher box that rotates and elevates."
        }
    },
    {
        id: 156,
        name: "BM-30 Smerch",
        type: "Artillery",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        images: [
            "assets/9a52_BM30.jpg",
            "assets/9a52_BM30_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: One half 3544 / Wikimedia Commons / Public Domain",
            "Photo: Vitaly V. Kuzmin / vitalykuzmin.net / CC BY-SA 4.0"
        ],
        specs: { speed: "60 km/h", armament: "300mm rockets", maximumRange: "90 km" },
        inService: 1989,
        users: ["Russia", "Ukraine", "Belarus", "Algeria", "Kuwait", "India", "Syria", "United Arab Emirates", "Azerbaijan", "Kazakhstan", "Turkmenistan", "Armenia", "Libya", "Venezuela"],
        status: "Active",
        fact: "The BM-30 Smerch (Russian for 'Tornado') is one of the world's most powerful multiple rocket launcher systems. Each 9A52 launch vehicle carries 12 x 300mm rockets that can deliver 280kg warheads to ranges up to 90km. A single salvo from one launcher can devastate an area of 67 hectares, making it one of the most destructive conventional artillery systems ever built.",
        recognitionFeatures: {
            wheels: "8×8 MAZ-543M truck chassis.",
            hull: "Cab at the front.",
            armament: "Twelve 300mm launch tubes in a large box on the rear.",
            turret: "Rotating launcher with hydraulic stabilising jacks."
        }
    },
    {
        id: 58,
        name: "2S19 Msta",
        type: "Artillery",
        origin: "Soviet Union",
        coords: [56.3269, 44.0059],
        image: "assets/2S19_MSTA.jpg",
        specs: { speed: "60 km/h", armament: "152mm 2A64", maximumRange: "29 km" },
        inService: 1989,
        users: ["Russia", "Ukraine", "Azerbaijan", "Georgia", "Venezuela", "Ethiopia"],
        status: "Active",
        imageCredit: "Photo: Dmitriy Fomin / Flickr / CC BY 2.0",
        fact: "The 2S19 is named after the Msta River in north-west Russia. It entered Soviet service in 1989, combining a T-80 tank hull with T-72 engine parts. Its 152mm gun has an automatic loading system, and it became Russia's main self-propelled howitzer.",
        recognitionFeatures: {
            wheels: "Tracked T-80 chassis with six road wheels per side.",
            hull: "Large hull with the engine at the rear.",
            armament: "Long 152mm gun with a muzzle brake and a fume extractor.",
            turret: "Very large, box-shaped turret with a machine-gun station on the roof."
        }
    },
    {
        id: 59,
        name: "Tornado-S",
        type: "Artillery",
        origin: "Russia",
        coords: [55.7558, 37.6173],
        image: "assets/Tornado_S.png",
        specs: { speed: "90 km/h", armament: "300mm rockets", maximumRange: "120 km (claimed)" },
        inService: 2014,
        users: ["Russia"],
        status: "Active",
        fact: "The Tornado-S is an upgraded successor to the BM-30 Smerch. It adds GLONASS satellite navigation and can fire guided rockets for precision strikes. (The separate Tornado-G replaces the smaller BM-21 Grad.)",
        imageCredit: "Photo: Ministry of Defence of the Russian Federation / Mil.ru / CC BY 4.0",
        recognitionFeatures: {
            wheels: "8×8 MAZ-543M truck chassis.",
            hull: "Cab at the front.",
            armament: "Twelve 300mm launch tubes in a large launch box.",
            turret: "Rotating launcher with hydraulic stabilising jacks."
        }
    },
    {
        id: 60,
        name: "TOS-1A Solntsepek",
        type: "Artillery",
        origin: "Russia",
        coords: [55.5587, 37.0514],
        image: "assets/TOS_1a.jpg",
        specs: { speed: "60 km/h", armament: "220mm Thermobaric", maximumRange: "6–10 km" },
        inService: 2001,
        users: ["Russia", "Azerbaijan", "Iraq", "Kazakhstan", "Saudi Arabia", "Syria", "Algeria", "Armenia", "Tajikistan"],
        status: "Active",
        fact: "The TOS-1A uses thermobaric rockets that create a powerful blast and overpressure wave that consumes oxygen, capable of destroying bunkers and fortifications.",
        imageCredit: "Photo: Boevaya mashina / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wheels: "Tracked T-72 chassis with six road wheels per side.",
            hull: "Tank hull with the turret replaced by a launcher.",
            armament: "Large box of 24 launch tubes for 220mm thermobaric rockets.",
            turret: "Rotating launcher box that rotates and elevates."
        }
    },
    {
        id: 61,
        name: "K9 Thunder",
        type: "Artillery",
        origin: "South Korea",
        coords: [37.5665, 126.9780],
        image: "assets/K9_Thunder.jpg",
        specs: { speed: "67 km/h", armament: "155mm L/52", maximumRange: "40 km" },
        inService: 1999,
        users: ["South Korea", "Turkey", "Poland", "India", "Norway", "Australia", "Egypt", "Estonia", "Finland"],
        status: "Active",
        imageCredit: "Photo: Defense Citizen Network / Wikimedia Commons / CC BY-SA 2.0 Korea",
        fact: "The K9 is the world's best-selling self-propelled howitzer of recent decades, used by armies including Poland, Finland, Norway, Estonia, India, Australia and Egypt. Several countries assemble it locally, such as Turkey (as the T-155 Fırtına) and India (as the K9 Vajra-T).",
        recognitionFeatures: {
            wheels: "Tracked chassis with six road wheels per side.",
            hull: "Hull with the engine at the front.",
            armament: "Long 155mm L/52 gun with a muzzle brake.",
            turret: "Large, box-shaped turret with an angular front."
        }
    },
    {
        id: 62,
        name: "Koksan (M-1989)",
        type: "Artillery",
        origin: "North Korea",
        coords: [39.0392, 125.7625],
        image: "assets/M1989.jpg",
        specs: { speed: "40 km/h", armament: "170mm M-1978", maximumRange: "60 km (estimated)" },
        inService: 1978,
        users: ["North Korea", "Iran", "Russia"],
        status: "Active",
        imageCredit: "Photo: Stefan Krasowski / Flickr / CC BY 2.0",
        fact: "The 'Koksan' name comes from the North Korean town where Western intelligence first observed the gun. Its 170mm gun is one of the biggest field artillery pieces in service, and its range puts the South Korean capital, Seoul, within reach from just north of the DMZ. The vehicle has no room for its gun crew, who travel in a separate vehicle.",
        recognitionFeatures: {
            wheels: "Tracked chassis. The M-1989 uses a lengthened artillery-tractor chassis; the original M-1978 used a Type 59 tank chassis.",
            hull: "Long, low hull with no room for the gun crew, who travel in a separate vehicle.",
            armament: "Extremely long 170mm gun, one of the longest artillery barrels in service.",
            turret: "No turret: the gun sits on an open mount with very limited traverse."
        }
    },
    {
        id: 63,
        name: "OTR-21 Tochka (SS-21)",
        type: "Tactical Ballistic Missile",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        image: "assets/SS_21.jpg",
        specs: { speed: "Mach 5.3", armament: "Various warheads", maximumRange: "120 km" },
        inService: 1976,
        users: ["Russia", "Ukraine", "Kazakhstan", "Armenia", "Azerbaijan", "Bulgaria", "North Korea", "Syria"],
        status: "Active",
        fact: "The OTR-21 Tochka (NATO: SS-21 Scarab) is a road-mobile tactical ballistic missile that can carry nuclear, chemical, or conventional warheads and has seen extensive combat use in multiple conflicts.",
        imageCredit: "Photo: Vladislav Falshivomonetchik / Wikimedia Commons / CC BY-SA 3.0",
        recognitionFeatures: {
            body: "Short ballistic missile carried on a six-wheeled, amphibious BAZ-5921 boat-like truck, with the missile hidden under hinged covers.",
            wings: "Distinctive lattice ('grid') fins at the tail.",
            seeker: "Inertial guidance under a conical nose.",
            propulsion: "Single-stage solid-fuel motor, launched from a vertical rail."
        }
    },
    {
        id: 109,
        name: "L118 Light Gun",
        type: "Artillery",
        origin: "United Kingdom",
        coords: [51.5074, -0.1278],
        images: [
            "assets/L118.jpg",
            "assets/L118_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Richard Watt/MOD / Wikimedia Commons / OGL v1.0",
            "Photo: Marinha do Brasil / Flickr / CC BY-SA 2.0"
        ],
        specs: { speed: "N/A (Towed)", armament: "105mm L118", maximumRange: "17.2 km" },
        inService: 1974,
        users: ["United Kingdom", "United States", "Brazil", "Spain", "United Arab Emirates", "New Zealand", "Ireland", "Portugal", "Thailand", "Ukraine", "Kenya", "Morocco", "Oman", "Bahrain", "Botswana", "Malawi", "Nepal"],
        status: "Active",
        fact: "The L118 Light Gun is a highly mobile 105mm towed howitzer that can be deployed by helicopter or parachute. Its crew can bring it into action in just 30 seconds and fire 6-8 rounds per minute. The US Army uses the M119, a licence-built version of its sister gun, the L119.",
        recognitionFeatures: {
            wheels: "Two wheels; it is towed.",
            hull: "Distinctive curved, bow-shaped trail used to brace the gun.",
            armament: "105mm gun with a double-baffle muzzle brake.",
            turret: "No turret: towed gun."
        }
    },
    {
        id: 110,
        name: "M777 Howitzer",
        type: "Artillery",
        origin: "United States / United Kingdom",
        coords: [54.1135, -3.2254],
        images: [
            "assets/M777_howitzer.jpg",
            "assets/M777_howitzer_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Sgt Jose F. Guillen / U.S. Marine Corps / Public Domain",
            "Photo: mark6mauno / Flickr / CC BY 2.0"
        ],
        specs: { speed: "N/A (Towed)", armament: "155mm L/39", maximumRange: "30 km" },
        inService: 2005,
        users: ["United States", "Australia", "Canada", "India", "Saudi Arabia", "Ukraine"],
        status: "Active",
        fact: "The M777 is an ultra-lightweight 155mm howitzer made with titanium and aluminum alloys, weighing just 4.2 tons—about 42% lighter than the M198 it replaced. It can fire precision Excalibur rounds up to 40km away with GPS guidance.",
        recognitionFeatures: {
            wheels: "Two wheels; it is towed.",
            hull: "Very low, angular titanium frame with two long trail legs and two front stabiliser legs.",
            armament: "Long 155mm gun with a two-chamber muzzle brake.",
            turret: "No turret: towed gun."
        }
    },
    {
        id: 111,
        name: "2A18 D-30 Howitzer",
        type: "Artillery",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        images: [
            "assets/howitzer_2A18_D_30.jpg",
            "assets/D_30_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: D'oh Boy (Mark Holloway) / Flickr / CC BY 2.0",
            "Photo: Richard Allen / Flickr / CC BY 2.0"
        ],
        specs: { speed: "N/A (Towed)", armament: "122mm D-30", maximumRange: "15.3 km" },
        inService: 1960,
        users: ["Russia", "China", "Iraq", "Iran", "Syria", "North Korea", "Egypt", "India", "Afghanistan", "Algeria", "Angola", "Armenia", "Azerbaijan", "Bangladesh", "Belarus", "Bosnia and Herzegovina", "Burundi", "Cambodia", "Croatia", "Cuba", "Democratic Republic of the Congo", "Djibouti", "Eritrea", "Ethiopia", "Finland", "Georgia", "Ghana", "Guinea-Bissau", "Kazakhstan", "Kyrgyzstan", "Laos", "Lebanon", "Libya", "Madagascar", "Mauritania", "Mongolia", "Montenegro", "Mozambique", "Myanmar", "Nicaragua", "Niger", "Nigeria", "Oman", "Pakistan", "Peru", "Republic of the Congo", "Rwanda", "Serbia", "South Sudan", "Sudan", "Tajikistan", "Tanzania", "Turkmenistan", "Ukraine", "Uzbekistan", "Vietnam", "Zambia", "Zimbabwe"],
        status: "Active",
        fact: "The D-30's distinctive three-leg carriage allows the gun to traverse a full 360 degrees, enabling rapid engagement of targets in any direction. Despite being designed in the 1960s, it remains in widespread service across 60+ countries and has been used in nearly every major conflict since the Cold War.",
        recognitionFeatures: {
            wheels: "Two wheels; it is towed muzzle-first.",
            hull: "Distinctive three-leg trail that lets the gun traverse 360°.",
            armament: "122mm gun with a large muzzle brake.",
            turret: "No turret: towed gun."
        }
    },
    {
        id: 112,
        name: "PCL-09 Self-Propelled Howitzer",
        type: "Artillery",
        origin: "China",
        coords: [35.8617, 104.1954],
        image: "assets/PCL_09.png",
        specs: { speed: "85 km/h", armament: "122mm PL-96", maximumRange: "22 km" },
        inService: 2009,
        users: ["China"],
        status: "Active",
        fact: "The PCL-09 is a truck-mounted 122mm howitzer with exceptional mobility, reaching 85 km/h on roads. It provides rapid-deployment fire support for China's motorized infantry and can extend its range to 27km using rocket-assisted projectiles.",
        imageCredit: "Photo: 中国新闻社 (China News Service) / YouTube / CC BY 3.0",
        recognitionFeatures: {
            wheels: "6×6 Shaanxi truck chassis.",
            hull: "Armoured cab at the front.",
            armament: "122mm gun on the back of the truck.",
            turret: "No turret: the gun is on an open mount."
        }
    },
    {
        id: 330,
        name: "PLZ-05",
        type: "Artillery",
        origin: "China",
        coords: [35.8617, 104.1954],
        images: [
            "assets/PLZ_05.jpg",
            "assets/PLZ_05_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Tyg728 / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Ministry of Defence of the Russian Federation / Mil.ru / CC BY 4.0"
        ],
        specs: { speed: "56 km/h", armament: "155mm L/52", maximumRange: "50 km" },
        inService: 2008,
        users: ["China"],
        status: "Active",
        fact: "The PLZ-05 is China's most advanced 155mm self-propelled howitzer, featuring an automatic loading system capable of 8-10 rounds per minute. With a 52-caliber barrel, it can fire rocket-assisted rounds up to 50km and specialized projectiles beyond 100km. Weighing 35 tonnes and powered by an 800hp diesel engine, it serves as the backbone of PLA artillery units.",
        recognitionFeatures: {
            wheels: "Tracked chassis with six road wheels per side, the drive sprocket at the front and return rollers.",
            hull: "Hull with the engine at the front.",
            armament: "Long 155mm gun with a muzzle brake.",
            turret: "Large, angular turret."
        }
    },
    {
        id: 331,
        name: "Raad-2",
        type: "Artillery",
        origin: "Iran",
        coords: [32.4279, 53.6880],
        image: "assets/Raad_2.jpg",
        specs: { speed: "70 km/h", armament: "155mm HM44", maximumRange: "30 km (claimed)" },
        inService: 1997,
        users: ["Iran"],
        status: "Active",
        fact: "The Raad-2 is an Iranian domestically-produced 155mm self-propelled howitzer based on a heavily modified chassis. It features the HM44 howitzer with a claimed 30 km firing range and represents Iran's efforts to develop indigenous artillery systems despite international sanctions.",
        imageCredit: "Photo: Sonia Sevilla / Wikimedia Commons / CC0 1.0 — image modified (symbols removed)",
        recognitionFeatures: {
            wheels: "Tracked chassis; Wikipedia describes T-72-derived running gear with a hull resembling the BMP-1, recognisable by the cooling-fan cover on the hull.",
            hull: "Low tracked hull carrying a large rear turret.",
            armament: "155mm/39-calibre gun that closely resembles the M109A1 gun, with a double-baffle muzzle brake and a fume extractor.",
            turret: "Large, box-shaped turret laid out like an M109A1 turret."
        }
    },
    {
        id: 332,
        name: "Archer Artillery System",
        type: "Artillery",
        origin: "Sweden",
        coords: [59.3293, 18.0686],
        images: [
            "assets/Archer.jpg",
            "assets/Archer_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Stridsvagn122 / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Staff Sgt. Bryan Myhr / U.S. Air National Guard / Public Domain"
        ],
        specs: { speed: "70 km/h", armament: "155mm L/52", maximumRange: "40 km (60 km with Excalibur)" },
        inService: 2016,
        users: ["Sweden", "United Kingdom", "Ukraine"],
        status: "Active",
        fact: "The Archer is a Swedish 155mm fully-automated self-propelled howitzer mounted on a Volvo 6×6 all-terrain vehicle. It can fire 20 rounds in 2.5 minutes, has a deployment time under 30 seconds, and can fire Excalibur precision rounds up to 60km. Its crew of 3 operates from an armored cabin, and the system can even be controlled by a single operator.",
        recognitionFeatures: {
            wheels: "6×6 Volvo A30 articulated dump-truck chassis (RMMV HX2 on later versions).",
            hull: "Armoured cab at the front.",
            armament: "155mm L/52 gun, which lowers to lie flat along the back of the vehicle when travelling.",
            turret: "Uncrewed gun module with an automatic loader."
        }
    },

    // === COMBAT DRONES ===
    {
        id: 64,
        name: "Bayraktar TB2",
        type: "Combat Drone",
        origin: "Turkey",
        coords: [38.9637, 35.2433],
        images: [
            "assets/bayraktar_1765118506987.jpg",
            "assets/bayraktar_1765118506987_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Bayhaluk / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: אלי / Wikimedia Commons / CC BY-SA 4.0"
        ],
        specs: { speed: "220 km/h", armament: "MAM-L, MAM-C", operationalRange: "150 km" },
        inService: 2014,
        users: ["Turkey", "Ukraine", "Azerbaijan", "Libya", "Poland", "Qatar", "Morocco", "Ethiopia", "Pakistan", "Nigeria", "Iraq", "Kuwait", "Japan", "Romania", "Croatia", "United Arab Emirates", "Bangladesh", "Turkmenistan", "Kyrgyzstan", "Somalia", "Mali", "Niger", "Togo", "Kenya", "Albania", "Kosovo"],
        status: "Active",
        fact: "The TB2 was designed by Baykar, a company led by engineer Selçuk Bayraktar. Its successes against Armenian forces in 2020 and Russian columns in early 2022 made it famous: Ukrainians even wrote a popular song about it. As a relatively cheap armed drone, it has been exported to more than 30 countries.",
        recognitionFeatures: {
            wings: "Long, thin, straight high-aspect-ratio wings that blend into the fuselage.",
            engine: "Single piston engine driving a two-bladed rear pusher propeller.",
            fuselage: "Slim fuselage with a camera turret under the nose and a fixed tricycle undercarriage.",
            tail: "Inverted-V tail (the two fins point downwards) mounted at the rear of the fuselage."
        }
    },
    {
        id: 65,
        name: "MQ-1C Gray Eagle",
        type: "Combat Drone",
        origin: "United States",
        coords: [31.3278, -110.3607],
        image: "assets/MQ_1C.jpg",
        specs: { speed: "310 km/h", armament: "AGM-114 Hellfire", operationalRange: "400 km (estimated)" },
        inService: 2009,
        users: ["United States"],
        status: "Active",
        fact: "The MQ-1C Gray Eagle can stay airborne for up to 25 hours and is powered by a heavy-fuel engine that can burn diesel or jet fuel.",
        imageCredit: "Photo Courtesy of U.S. Army / Public Domain — image modified (symbols removed)",
        recognitionFeatures: {
            wings: "Long, straight wings mounted in the middle of the fuselage.",
            engine: "Heavy-fuel piston engine driving a rear pusher propeller.",
            fuselage: "Long fuselage with a bulbous satellite-dish nose and a sensor ball underneath.",
            tail: "Inverted-V tail plus a downward vertical fin under the tail."
        }
    },
    {
        id: 66,
        name: "MQ-9 Reaper",
        type: "Combat Drone",
        origin: "United States",
        coords: [36.5860, -121.8556],
        image: "assets/MQ_9_Reaper.jpg",
        specs: { speed: "482 km/h", armament: "Hellfire, GBU-12", operationalRange: "1,850 km" },
        inService: 2007,
        users: ["United States", "United Kingdom", "France", "Italy", "Belgium", "Canada", "Denmark", "Germany", "India", "Japan", "Morocco", "Netherlands", "Poland", "Spain", "Taiwan"],
        status: "Active",
        imageCredit: "Photo: Lt. Col. Leslie Pratt / U.S. Air Force / Public Domain",
        fact: "The MQ-9 was designed from the start as a 'hunter-killer' drone, unlike the earlier MQ-1 Predator, which began as an unarmed reconnaissance drone. It is much larger and faster, with a 20 m wingspan and a turboprop engine. Crews fly it by satellite link from bases that can be thousands of miles away.",
        recognitionFeatures: {
            wings: "Very long (20 m), straight, thin wings.",
            engine: "Turboprop engine driving a rear pusher propeller (four-bladed on the ER version).",
            fuselage: "Long fuselage with a bulbous satellite-dish nose and a sensor ball underneath.",
            tail: "V-tail (upward) plus a single downward vertical fin under the tail."
        }
    },
    {
        id: 67,
        name: "Shahed-136",
        type: "Combat Drone",
        origin: "Iran",
        coords: [35.6892, 51.3890],
        image: "assets/Shahed_136.png",
        specs: { speed: "185 km/h", armament: "40kg warhead", operationalRange: "2,000–2,500 km (estimated)" },
        inService: 2021,
        users: ["Iran", "Russia"],
        status: "Active",
        imageCredit: "Photo: trimental / Sketchfab / CC BY 4.0",
        fact: "Russia uses the Iranian-designed Shahed-136 under the name Geran-2. It is a cheap, triangle-shaped one-way attack drone, launched in salvoes from racks on the back of a truck. Its small piston engine makes a distinctive buzz that Ukrainians compare to a moped.",
        recognitionFeatures: {
            wings: "Cropped delta wing forming a large triangle, with tall vertical winglet fins at the wingtips.",
            engine: "Small piston engine driving a rear pusher propeller; it sounds like a moped.",
            fuselage: "Short central fuselage blended into the wing, with the warhead in the nose.",
            tail: "No tailplane: steering is by the wingtip fins."
        }
    },
    {
        id: 68,
        name: "Wing Loong II",
        type: "Combat Drone",
        origin: "China",
        coords: [39.9042, 116.4074],
        image: "assets/Wing_Loong2.jpg",
        specs: { speed: "370 km/h", armament: "BA-7, YZ-212", endurance: "32 hours" },
        inService: 2017,
        users: ["China", "United Arab Emirates", "Saudi Arabia", "Pakistan", "Algeria", "Bangladesh", "Egypt", "Libya", "Morocco", "Nigeria", "Somalia"],
        status: "Active",
        imageCredit: "Photo: Mztourist / Wikimedia Commons / CC BY-SA 4.0",
        fact: "The Wing Loong II is a Chinese armed drone, often compared to the US MQ-9 Reaper but much cheaper. It has been sold to countries in the Middle East and Africa that could not buy American drones, and the UAE used it for airstrikes in the Libyan civil war. The Chinese military version, the GJ-2, has no wingtip winglets.",
        recognitionFeatures: {
            wings: "Long, straight wings with upturned winglets on export versions. The Chinese GJ-2 has none.",
            engine: "Turboprop engine driving a rear pusher propeller.",
            fuselage: "Long fuselage with a bulbous nose and a sensor ball underneath.",
            tail: "V-tail plus a downward vertical fin under the tail."
        }
    },
    {
        id: 69,
        name: "Eleron-3SW",
        type: "Reconnaissance Drone",
        origin: "Russia",
        coords: [55.7558, 37.6173],
        image: "assets/Eleron_3SW.jpg",
        specs: { speed: "130 km/h", armament: "Unarmed (EO/IR)", operationalRange: "25 km" },
        inService: 2012,
        users: ["Russia"],
        status: "Active",
        fact: "The Eleron-3SW is a compact tactical reconnaissance UAV weighing only 5.3 kg, launched via catapult and recovered by parachute. It can operate for up to 100 minutes and carries modular payloads including thermal imaging cameras and radio jammers.",
        imageCredit: "Photo: Ministry of Defence of the Russian Federation / Mil.ru / CC BY 4.0",
        recognitionFeatures: {
            wings: "Small blended wing body with no separate fuselage, about 1.5 m across.",
            engine: "Electric motor driving a rear pusher propeller.",
            fuselage: "No distinct fuselage: the body is blended into the wing.",
            tail: "No tailplane."
        }
    },
    {
        id: 70,
        name: "Orlan-10",
        type: "Reconnaissance Drone",
        origin: "Russia",
        coords: [59.9343, 30.3351],
        image: "assets/Orlan_10.jpg",
        specs: { speed: "150 km/h", armament: "Unarmed (ISR)", operationalRange: "110 km (datalink radius)" },
        inService: 2010,
        users: ["Russia", "Kazakhstan", "Myanmar", "Syria", "Uzbekistan", "Kyrgyzstan", "Armenia", "Belarus", "Venezuela"],
        status: "Active",
        fact: "The Orlan-10 is Russia's most widely-used reconnaissance drone with exceptional 16-hour endurance. Launched by catapult and recovered by parachute, it has been extensively deployed in Ukraine and Syria for intelligence gathering and artillery spotting.",
        imageCredit: "Photo: Mike1979 Russia / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wings: "High-mounted straight wings, about 3.1 m span.",
            engine: "Small piston engine with a two-bladed propeller in the nose.",
            fuselage: "Short, slim composite fuselage, catapult-launched and recovered by parachute, so it has no landing gear.",
            tail: "Conventional tail."
        }
    },
    {
        id: 177,
        name: "RQ-7B Shadow",
        type: "Reconnaissance Drone",
        origin: "United States",
        coords: [39.4143, -77.4105], // AAI Corporation, Hunt Valley, Maryland
        image: "assets/RQ7.jpg",
        specs: { speed: "204 km/h", armament: "Unarmed (EO/IR/Laser)", operationalRange: "109.5 km" },
        inService: 2002,
        users: ["Turkey", "Italy", "Sweden"],
        status: "Active - Limited Use (retired by US Army 2024)",
        fact: "The RQ-7B Shadow was the US Army's primary tactical UAV until it was retired in 2024, providing brigade-level intelligence, surveillance, and reconnaissance (ISR). It carries electro-optical and infrared cameras with a laser designator and can relay live video to ground troops in real time. It is launched from a trailer-mounted catapult and recovered using an arresting wire system — one of the few UAVs designed for short-field arrested landings.",
        recognitionFeatures: {
            wings: "High-wing monoplane with twin tail booms extending from a straight, unswept wing. Winglets on outer wing tips.",
            engine: "Single pusher propeller engine mounted at the rear of the central pod nacelle.",
            fuselage: "Short central pod/nacelle housing sensors with a bulbous nose. No undercarriage — launches via catapult.",
            tail: "Twin tail booms with a rectangular horizontal stabilizer connecting both booms. Small vertical fins at each boom tip."
        },
        imageCredit: "Photo: Staff Sgt. Malcolm Cohens-Ashley, 40th Public Affairs Detachment / U.S. Army / Public Domain"
    },
    {
        id: 71,
        name: "Ghost Bat (MQ-28)",
        type: "Combat Drone",
        origin: "Australia",
        coords: [-25.2744, 133.7751],
        image: "assets/Ghost_Bat.jpg",
        specs: { speed: "Mach 0.9", armament: "Modular Bay", operationalRange: "3700 km (claimed)" },
        inService: 2028,
        notInService: "Not yet in service (expected 2028)",
        inServiceEstimated: true,
        users: ["Australia"],
        status: "Prototype / Trials",
        fact: "The MQ-28 Ghost Bat is Australia's first domestically-designed combat aircraft in over 50 years. Operating as a 'loyal wingman' with AI capabilities, it can fly autonomously at high subsonic speeds, carry 500kg of modular payloads, and fired its first AMRAAM missile in December 2025; it is due to enter service around 2028.",
        imageCredit: "Photo: HoHo3143 / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wings: "Swept, stealthy wings.",
            engine: "Single turbofan engine buried inside the fuselage.",
            fuselage: "Sleek, fighter-like stealth fuselage with a sharp chined edge, and a modular nose that can be swapped for different sensors.",
            tail: "Canted twin tails (V-tail) angled outwards."
        }
    },

    // === ASSAULT RIFLES ===
    {
        id: 72,
        name: "M4A1 Carbine",
        type: "Assault Rifle",
        origin: "United States",
        coords: [41.4925, -72.8231],
        image: "assets/m4a1_carbine.jpg",
        specs: { speed: "700–970 rounds/min", armament: "5.56x45mm NATO", effectiveRange: "500 m" },
        inService: 1994,
        users: ["United States", "Argentina", "Australia", "Brazil", "Colombia", "Croatia", "Czech Republic", "Egypt", "France", "Georgia", "Greece", "India", "Indonesia", "Iraq", "Israel", "Italy", "Japan", "Jordan", "Kenya", "Kuwait", "Lebanon", "Malaysia", "Morocco", "New Zealand", "Oman", "Philippines", "Poland", "Saudi Arabia", "Thailand", "Ukraine", "United Kingdom"],
        status: "Active",
        imageCredit: "Photo: PEO Soldier / Derivative: MathKnight / Wikimedia Commons / Public Domain",
        fact: "The original M4 fired three-round bursts. The M4A1 fires fully automatic and has a heavier barrel that copes better with sustained fire. Originally issued mainly to special forces, it became the US Army's standard carbine in the 2010s.",
        recognitionFeatures: {
            configuration: "Short AR-15-type carbine with a collapsible stock, and the magazine forward of the grip.",
            handguard: "Short handguard, either the round ribbed original or a rail system (RIS/RAS), and an 'M4 cut' notch in the barrel just ahead of the handguard.",
            optics: "Flat-top upper receiver, usually carrying an ACOG, an EOTech or an Aimpoint red dot.",
            magazine: "Slightly curved 30-round STANAG magazine."
        }
    },
    {
        id: 73,
        name: "AK-74M",
        type: "Assault Rifle",
        origin: "Soviet Union",
        coords: [56.8431, 60.6454],
        images: [
            "assets/ak74m_rifle.jpg",
            "assets/AK74M_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Vitaly Kuzmin / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Pkm-betta / Wikimedia Commons / CC0 1.0"
        ],
        specs: { speed: "650 rounds/min", armament: "5.45x39mm", effectiveRange: "500 m" },
        inService: 1991,
        users: ["Russia", "Belarus", "Kazakhstan", "Armenia", "Azerbaijan", "Georgia", "Kyrgyzstan", "Tajikistan", "Turkmenistan", "Uzbekistan", "Ukraine", "Moldova", "Cuba", "Egypt", "Mongolia", "Pakistan", "Myanmar"],
        status: "Active",
        fact: "The AK-74 introduced the small, fast 5.45×39mm round, whose bullet has a hollow cavity in its nose. This makes it yaw quickly when it hits a target. The AK-74M, adopted in 1991, added a side-folding polymer stock and a side rail for optics.",
        recognitionFeatures: {
            configuration: "Kalashnikov layout with a side-folding solid polymer stock, which sets the M apart from earlier models.",
            handguard: "Black polymer furniture and a large two-chamber muzzle brake with a flat front face.",
            optics: "Side rail on the left of the receiver for a scope.",
            magazine: "Curved 30-round 5.45mm magazine, less sharply curved than an AK-47 magazine, usually black or plum polymer."
        }
    },
    {
        id: 74,
        name: "AK-203",
        type: "Assault Rifle",
        origin: "Russia / India",
        coords: [55.7558, 37.6173],
        image: "assets/AK_203.png",
        specs: { speed: "700 rounds/min", armament: "7.62x39mm", effectiveRange: "500 m" },
        inService: 2023,
        users: ["Russia", "India"],
        status: "Active",
        fact: "The AK-203 is the latest Kalashnikov variant chambered in 7.62x39mm. India is producing 601,427 rifles, named 'Sher', at its Korwa facility through a joint venture with Russia, replacing the INSAS rifle as the Indian armed forces' standard weapon.",
        imageCredit: "Photo: Japan Ground Self-Defense Force / Wikimedia Commons / CC BY 4.0 — image modified (flag removed)",
        recognitionFeatures: {
            configuration: "Modern Kalashnikov with a folding, telescoping stock.",
            handguard: "Black polymer handguard with lower Picatinny rails, and a slanted muzzle device.",
            optics: "Full-length Picatinny rail on a hinged top cover.",
            magazine: "Steeply curved 30-round 7.62×39mm magazine."
        }
    },
    {
        id: 75,
        name: "AK-47",
        type: "Assault Rifle",
        origin: "Soviet Union",
        coords: [56.8431, 60.6454],
        image: "assets/AK47.jpg",
        specs: { speed: "600 rounds/min", armament: "7.62x39mm", effectiveRange: "350 m" },
        inService: 1949,
        users: ["Russia", "Algeria", "Angola", "Bangladesh", "China", "Cuba", "Egypt", "Ethiopia", "India", "Iran", "Iraq", "Mozambique", "North Korea", "Pakistan", "Vietnam", "Afghanistan", "Albania", "Armenia", "Azerbaijan", "Belarus", "Benin", "Bosnia and Herzegovina", "Botswana", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cape Verde", "Central African Republic", "Chad", "Chile", "Comoros", "Democratic Republic of the Congo", "Djibouti", "Equatorial Guinea", "Eritrea", "Finland", "Gabon", "Georgia", "Greece", "Guinea", "Guinea-Bissau", "Guyana", "Hungary", "Indonesia", "Israel", "Kazakhstan", "Kyrgyzstan", "Laos", "Lesotho", "Liberia", "Libya", "Madagascar", "Mali", "Malta", "Moldova", "Mongolia", "Morocco", "Namibia", "Nicaragua", "North Macedonia", "Peru", "Qatar", "Republic of the Congo", "Romania", "São Tomé and Príncipe", "Serbia", "Seychelles", "Sierra Leone", "Somalia", "Sudan", "Suriname", "Syria", "Tajikistan", "Tanzania", "Thailand", "Togo", "Turkey", "Turkmenistan", "Ukraine", "United Arab Emirates", "United States", "Uzbekistan", "Yemen", "Zambia", "Zimbabwe"],
        status: "Active",
        fact: "Mikhail Kalashnikov began designing weapons while recovering from wounds suffered in 1941. He later said he would rather have invented something to help farmers, like a lawnmower.",
        imageCredit: "Photo: spaxspore (Kirk Smith) / DeviantArt / CC BY 3.0",
        recognitionFeatures: {
            configuration: "Classic Kalashnikov silhouette with a wooden fixed stock and a gas tube above the barrel.",
            handguard: "Wooden handguard and upper gas-tube cover. The muzzle is plain with no slant compensator, and the receiver is milled with a long rectangular lightening cut.",
            optics: "Simple iron sights: a front post inside a hooded ring and a tangent rear sight.",
            magazine: "Steeply curved 30-round 'banana' magazine with a ribbed steel body."
        }
    },
    {
        id: 76,
        name: "Steyr AUG",
        type: "Assault Rifle",
        origin: "Austria",
        coords: [47.5162, 14.5501],
        image: "assets/Steyr_AUG.jpg",
        specs: { speed: "680–750 rounds/min", armament: "5.56x45mm NATO", effectiveRange: "300 m" },
        inService: 1978,
        users: ["Austria", "Australia", "Ireland", "Malaysia", "Saudi Arabia", "Argentina", "Indonesia", "Italy", "Luxembourg", "Morocco", "Oman", "Pakistan", "Philippines", "Poland", "Tunisia", "Ukraine", "Uruguay"],
        status: "Active",
        fact: "The Steyr AUG is one of the most successful bullpup rifles ever designed. First adopted by Austria in 1978, it features a modular design allowing quick barrel changes and has been adopted by over 40 countries. Australia's modified version, the F88 Austeyr, is their standard service rifle.",
        imageCredit: "Photo: MoserB / Wikimedia Commons / Public Domain",
        recognitionFeatures: {
            configuration: "Bullpup with the magazine behind the grip and a large, sweeping, enclosed trigger guard.",
            handguard: "Smooth green or black polymer body with a vertical folding forward grip.",
            optics: "Integral 1.5× optical sight built into the carry handle.",
            magazine: "Translucent polymer 30-round magazine."
        }
    },
    {
        id: 77,
        name: "Type 88 (North Korea)",
        type: "Assault Rifle",
        origin: "North Korea",
        coords: [39.0392, 125.7625],
        image: "assets/Type_88.jpg",
        specs: { speed: "N/A", armament: "5.45x39mm", effectiveRange: "440 m (estimated)" },
        inService: 1988,
        users: ["North Korea", "Zambia"],
        status: "Active",
        imageCredit: "Photo: Nomansland511 / Wikimedia Commons / CC BY-SA 3.0",
        fact: "North Korea's Type 88 is its own version of the Soviet AK-74, firing 5.45mm ammunition. Its most distinctive feature is a large helical magazine, reported to hold 100–150 rounds, that sits on top of the receiver. Guards around Kim Jong Un have been seen carrying it.",
        recognitionFeatures: {
            configuration: "AK-74-style rifle, often with a top-folding stock.",
            handguard: "Wooden or polymer furniture and an AK-74-style muzzle brake.",
            optics: "Basic iron sights.",
            magazine: "Often seen with a distinctive helical magazine of 100–150 rounds mounted on top of the receiver, a uniquely North Korean feature. It also takes standard curved AK-74-type magazines."
        }
    },
    {
        id: 78,
        name: "KH-2002 Khaybar",
        type: "Assault Rifle",
        origin: "Iran",
        coords: [32.4279, 53.6880],
        image: "assets/KH-2002.jpg",
        specs: { speed: "800–850 rounds/min", armament: "5.56x45mm NATO", effectiveRange: "450 m (claimed)" },
        inService: 2004,
        users: ["Iran"],
        status: "Active - Limited Use",
        imageCredit: "Photo: Hossein Falemi / Fars Media Corporation / CC BY 4.0 — image modified (symbols removed)",
        fact: "The Khaybar is an Iranian bullpup rifle, made by converting the DIO S-5.56, Iran's unlicensed copy of the Chinese Norinco CQ, itself a copy of the American M16. Moving the action behind the trigger makes the rifle much shorter without shortening the barrel.",
        recognitionFeatures: {
            configuration: "Bullpup conversion of the Iranian-built M16 (S-5.56), with the magazine behind the grip.",
            handguard: "Bulky angular polymer body. The trigger guard extends into a full-length hand guard.",
            optics: "Integral carry handle with sights. Rail-equipped versions also exist.",
            magazine: "30-round STANAG magazine."
        }
    },
    {
        id: 79,
        name: "FN SCAR",
        type: "Assault Rifle",
        origin: "Belgium",
        coords: [50.6698, 5.6179],
        image: "assets/FN_SCAR.png",
        specs: { speed: "550–650 rounds/min", armament: "5.56x45mm / 7.62x51mm", effectiveRange: "600 m" },
        inService: 2009,
        users: ["Belgium", "United States", "France", "Germany", "Japan", "South Korea"],
        status: "Active",
        fact: "The SCAR (Special Operations Forces Combat Assault Rifle) was designed specifically for US Special Operations Command and features a modular design that allows barrels to be swapped in minutes.",
        imageCredit: "Photo: Sgt. Patrik Orcutt / U.S. Government / Public Domain",
        recognitionFeatures: {
            configuration: "Modular rifle with a side-folding, telescoping polymer stock.",
            handguard: "Squared-off aluminium upper receiver with a full-length top rail, and polymer lower and side rails.",
            optics: "Folding iron sights with an optic on the monolithic top rail.",
            magazine: "STANAG magazine on the SCAR-L; shorter 20-round 7.62mm magazine on the SCAR-H. Often finished in tan."
        }
    },
    {
        id: 80,
        name: "FAMAS",
        type: "Assault Rifle",
        origin: "France",
        coords: [45.4397, 4.3872],
        image: "assets/FAMAS.jpg",
        specs: { speed: "900–1,100 rounds/min", armament: "5.56x45mm", effectiveRange: "300 m" },
        inService: 1978,
        users: ["France", "United Arab Emirates", "Senegal", "Indonesia", "Djibouti", "Gabon", "Lebanon", "Côte d'Ivoire", "Ukraine"],
        status: "Active - Being Replaced",
        fact: "Known as 'Le Clairon' (The Bugle) due to its distinctive shape, the FAMAS is a bullpup rifle that was the standard French service rifle from 1978 until the HK416F began replacing it in 2017.",
        imageCredit: "Photo: U.S. Marine Corps photo by Staff Sgt. Akeel Austin / Public Domain",
        recognitionFeatures: {
            configuration: "Bullpup with the magazine behind the grip.",
            handguard: "Very distinctive full-length carry handle running along the top, which earned it the nickname 'Le Clairon' (the bugle).",
            optics: "Sights are built into the carry handle. No top rail on the F1.",
            magazine: "Straight 25-round magazine on the F1; 30-round STANAG on the G2. There is a folding bipod at the front."
        }
    },
    {
        id: 81,
        name: "IWI Tavor",
        type: "Assault Rifle",
        origin: "Israel",
        coords: [32.0853, 34.7818],
        image: "assets/IWI_Tavor.jpg",
        specs: { speed: "750–950 rounds/min", armament: "5.56x45mm", effectiveRange: "550 m" },
        inService: 2001,
        users: ["Israel", "India", "Thailand", "Vietnam", "Ukraine", "Azerbaijan", "Brazil", "Colombia", "Georgia", "Mexico", "Philippines", "Portugal", "Turkey", "Kenya", "Nigeria"],
        status: "Active",
        fact: "The Tavor is a bullpup rifle that was selected as the standard infantry weapon of the IDF, replacing the M16/M4 family, and has been exported to over 25 countries.",
        imageCredit: "Photo: Zajje / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            configuration: "Bullpup. The X95 version has a compact, enclosed polymer body.",
            handguard: "Smooth polymer body, often with a trigger guard that wraps round the whole hand.",
            optics: "Top rail, usually carrying a Meprolight red dot.",
            magazine: "30-round STANAG magazine behind the grip."
        }
    },
    {
        id: 82,
        name: "SA80 (L85)",
        type: "Assault Rifle",
        origin: "United Kingdom",
        coords: [51.5074, -0.1278],
        images: [
            "assets/SA80.jpg",
            "assets/SA80_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Mike Weston ABIPP/MOD / OGL v1.0",
            "Photo: Steve Dock/MOD / OGL v1.0"
        ],
        specs: { speed: "610–775 rounds/min", armament: "5.56x45mm", effectiveRange: "400 m" },
        inService: 1985,
        users: ["United Kingdom", "Jamaica", "Ukraine", "Nepal", "Bolivia", "Mozambique", "Papua New Guinea", "Sierra Leone", "Zimbabwe"],
        status: "Active",
        fact: "The SA80 (L85) is the standard issue service rifle of the British Armed Forces. After initial reliability issues, it was significantly upgraded by Heckler & Koch into the highly reliable A2 and A3 variants.",
        recognitionFeatures: {
            configuration: "Bullpup. The A3 version is finished in Flat Dark Earth.",
            handguard: "Rail handguard: a Daniel Defense rail on the A2/A3. The A3 is finished in Flat Dark Earth.",
            optics: "SUSAT scope on older models, or ACOG/ELCAN on later ones, on a top rail.",
            magazine: "30-round STANAG magazine behind the grip. The cocking handle is on the right."
        }
    },
    {
        id: 83,
        name: "HK G36",
        type: "Assault Rifle",
        origin: "Germany",
        coords: [51.2993, 8.4168],
        image: "assets/G36.jpg",
        specs: { speed: "750 rounds/min", armament: "5.56x45mm", effectiveRange: "600 m" },
        inService: 1997,
        users: ["Germany", "Spain", "Saudi Arabia", "Lithuania", "Latvia", "Portugal", "Mexico", "Malaysia", "Philippines"],
        status: "Active - Being Replaced (Germany)",
        imageCredit: "Photo: KASP / Wikimedia Commons / CC BY-SA 4.0",
        fact: "In 2012 reports said the German Army's G36 lost accuracy when it overheated in long firefights in Afghanistan. The dispute made national news, though a 2014 government review blamed the ammunition rather than the rifle's design. Germany eventually picked the HK416-based G95A1 to replace it.",
        recognitionFeatures: {
            configuration: "Conventional layout with a side-folding skeleton stock.",
            handguard: "Smooth, rounded black polymer handguard.",
            optics: "Tall integral carry handle on top, containing a dual 3.5× scope and red-dot optic.",
            magazine: "Translucent 30-round magazines with studs on the side, which let several be clipped together."
        }
    },
    {
        id: 333,
        name: "HK416",
        type: "Assault Rifle",
        origin: "Germany",
        coords: [51.2993, 8.4168],
        images: [
            "assets/HK416.jpg",
            "assets/HK416_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Dybdal / Wikimedia Commons / CC BY-SA 2.0",
            "Photo: Armée Française - Opérations militaires / defense.gouv.fr / Etalab-2.0"
        ],
        specs: { speed: "850 rounds/min", armament: "5.56x45mm NATO", effectiveRange: "600 m" },
        inService: 2004,
        users: ["United States", "France", "Norway", "Germany", "Australia", "Netherlands", "Albania", "Brazil", "Estonia", "Hungary", "Indonesia", "Ireland", "Italy", "Japan", "Jordan", "Lithuania", "Luxembourg", "Malaysia", "Montenegro", "Philippines", "Poland", "Portugal", "Serbia", "Singapore", "Slovakia", "South Korea", "Spain", "Turkey", "Ukraine"],
        status: "Active",
        fact: "The HK416 is an improved variant of the M4 carbine developed by Heckler & Koch as a more reliable alternative. Used by elite units including US Delta Force and SEAL Team Six, it gained fame as the weapon used in Operation Neptune Spear. France adopted it to replace the FAMAS, and the US Marines use a variant designated M27 IAR.",
        recognitionFeatures: {
            configuration: "AR-15 layout with a gas-piston system and a telescoping stock.",
            handguard: "Free-floating rail handguard, either quad rail or M-LOK, with a slightly thicker barrel profile than the M4.",
            optics: "Flat-top rail with flip-up sights and an optic.",
            magazine: "30-round STANAG magazine; HK steel magazines are common."
        }
    },
    {
        id: 84,
        name: "FX-05 Xiuhcoatl",
        type: "Assault Rifle",
        origin: "Mexico",
        coords: [19.4326, -99.1332],
        images: [
            "assets/FX_05.jpg",
            "assets/FX05_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Shdowcrwler / Wikimedia Commons / CC BY-SA 3.0",
            "Photo: Brian Armstrong / Wikimedia Commons / CC BY-SA 3.0"
        ],
        specs: { speed: "720–850 rounds/min", armament: "5.56x45mm", effectiveRange: "600 m" },
        inService: 2008,
        users: ["Mexico"],
        status: "Active",
        fact: "The FX-05 'Xiuhcoatl' (Fire Serpent) is an indigenous Mexican rifle designed to replace the G3. It features a design that resembles the G36 but uses a distinct internal mechanism.",
        recognitionFeatures: {
            configuration: "Conventional rifle with a side-folding, adjustable stock, resembling the G36.",
            handguard: "Black polymer handguard and receiver with lower and side accessory rails.",
            optics: "Integral carry handle with optic and red dot, like the G36.",
            magazine: "Translucent 30-round magazine."
        }
    },
    {
        id: 334,
        name: "Vektor LM5 (R5)",
        type: "Assault Rifle",
        origin: "South Africa",
        coords: [-25.7479, 28.2293],
        image: "assets/Vektor_LM5.jpg",
        specs: { speed: "600–750 rounds/min", armament: "5.56x45mm NATO", effectiveRange: "500 m" },
        inService: 1980,
        users: ["South Africa", "Burundi", "Rwanda", "Malawi", "Lesotho", "Eswatini", "Republic of the Congo", "Haiti"],
        status: "Active",
        fact: "The Vektor R5 is a South African carbine based on the Israeli Galil, adapted for local conditions. The LM5 is the semi-automatic civilian version. It served as the standard issue carbine for the South African Defence Force and remains in active service, with a 2016 modernization contract extending its lifespan to at least 2020.",
        imageCredit: "Photo: Craig Lee courtesy of gunsite.co.za / CC BY-SA 3.0",
        recognitionFeatures: {
            configuration: "Galil-derived carbine with a side-folding stock.",
            handguard: "Longer, ribbed polymer handguard than the Galil's.",
            optics: "Galil-style flip-up rear sight with night-sight posts.",
            magazine: "Curved 35-round magazine."
        }
    },

    // === ARMOURED PERSONNEL CARRIERS ===
    {
        id: 85,
        name: "Humvee (HMMWV)",
        type: "Light Utility Vehicle",
        origin: "United States",
        coords: [39.8283, -98.5795],
        image: "assets/HUMVEE.jpg",
        specs: { speed: "113 km/h", armament: "Various MGs/Launchers", operationalRange: "400 km" },
        inService: 1985,
        users: ["United States", "Afghanistan", "Iraq", "Jordan", "Kuwait", "Kenya", "Honduras", "Canada", "Colombia", "Egypt", "Greece", "Mexico", "Morocco", "Philippines", "Poland", "Saudi Arabia", "Taiwan", "Ukraine"],
        status: "Active",
        fact: "The iconic Humvee (High Mobility Multipurpose Wheeled Vehicle) replaced multiple older vehicles when it entered service in 1985. With over 50 countries using it, the versatile 4x4 can be armed with weapons from M249 SAWs to TOW missiles and serves in roles from troop transport to ambulance.",
        imageCredit: "Photo: Tobias Nordhausen / Wikimedia Commons / CC BY 2.0",
        recognitionFeatures: {
            wheels: "4×4 with large off-road tyres set at the extreme corners and very wide track. Portal hubs give it high ground clearance.",
            hull: "Very wide, low, boxy body with a flat bonnet, a slatted front grille and four doors. Up-armoured versions have thick armoured doors and small windows.",
            armament: "Usually a roof ring mount carrying an M2 .50 cal, a Mk 19 grenade launcher or an M240, often behind a gunner's shield.",
            turret: "No turret. The weapon sits on a ring mount behind a gunner's shield or in a small armoured cupola."
        }
    },
    {
        id: 86,
        name: "Foxhound",
        type: "MRAP Vehicle",
        origin: "United Kingdom",
        coords: [51.5074, -0.1278],
        image: "assets/Foxhound.jpg",
        specs: { speed: "110 km/h", armament: "Optional 7.62mm MGs", operationalRange: "600 km" },
        inService: 2012,
        users: ["United Kingdom"],
        status: "Active",
        fact: "The Foxhound LPPV features a V-shaped hull for mine blast protection and modular design allowing the engine to be swapped in just 20-30 minutes. Deployed to Afghanistan and Bosnia, it can carry 6 personnel and reach speeds of 110 km/h while providing MRAP-level protection.",
        imageCredit: "Photo: Airwolfhound / Wikimedia Commons / CC BY-SA 2.0",
        recognitionFeatures: {
            wheels: "4×4 with its wheels pushed right out to the corners, well clear of the crew capsule.",
            hull: "Compact, pod-like V-shaped crew capsule. The engine and drivetrain are a separate front module that can be swapped in the field.",
            armament: "Lightly armed: an optional roof-mounted 7.62mm GPMG.",
            turret: "No turret."
        }
    },
    {
        id: 87,
        name: "Jackal",
        type: "Patrol Vehicle",
        origin: "United Kingdom",
        coords: [51.5074, -0.1278],
        image: "assets/Jackal.jpg",
        specs: { speed: "130 km/h", armament: "HMG/GMG/GPMG", operationalRange: "800 km" },
        inService: 2007,
        users: ["United Kingdom"],
        status: "Active",
        fact: "The Jackal MWMIK (Mobility Weapon-Mounted Installation Kit) is a high-speed reconnaissance vehicle designed by Supacat for rapid assault and fire support. With a top speed of 130 km/h and 800 km range, it made its combat debut in Afghanistan in 2008, replacing the Land Rover WMIK.",
        imageCredit: "Photo: Supacat / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wheels: "4×4 with large exposed wheels and adjustable air suspension.",
            hull: "Open-topped with no roof or doors, just a roll cage and stowage bins strapped all over it.",
            armament: "Heavy weapon (HMG or GMG) on a ring mount over the rear, plus a GPMG at the front for the commander.",
            turret: "No turret: open weapon mounts."
        }
    },
    {
        id: 88,
        name: "Oshkosh M-ATV",
        type: "MRAP Vehicle",
        origin: "United States",
        coords: [39.8283, -98.5795],
        image: "assets/Oshkosh.jpg",
        specs: { speed: "105 km/h", armament: "M2/M240/Mk19", operationalRange: "510 km" },
        inService: 2009,
        users: ["United States", "United Arab Emirates", "Saudi Arabia", "Croatia", "Ukraine", "Portugal", "Uruguay", "Bahrain", "Iraq", "Morocco", "Poland", "Uzbekistan"],
        status: "Active",
        fact: "The Oshkosh M-ATV combines exceptional mobility with MRAP protection. Featuring a 370hp turbodiesel and advanced TAK-4 suspension with 16 inches of wheel travel, it can maintain 65 mph even with flat tires and traverse terrain impossible for traditional MRAPs.",
        imageCredit: "Photo: PEOSoldier / U.S. Army / Public Domain",
        recognitionFeatures: {
            wheels: "4×4 on large tyres with Oshkosh TAK-4 independent suspension, giving it a high, stance-forward look.",
            hull: "Tall V-shaped armoured cab with large thick armoured windows and four heavy doors, and a short open cargo bed at the rear.",
            armament: "Roof turret or remote weapon station carrying an M2, M240 or Mk 19.",
            turret: "O-GPK gunner's turret with transparent armour panels, or a CROWS remote station."
        }
    },
    {
        id: 89,
        name: "Bushmaster PMV",
        type: "APC",
        origin: "Australia",
        coords: [-36.7570, 144.2786],
        image: "assets/Bushmaster.jpg",
        specs: { speed: "100 km/h", armament: "7.62mm/12.7mm RWS", operationalRange: "800 km" },
        inService: 2004,
        users: ["Australia", "Netherlands", "United Kingdom", "Japan", "Ukraine", "Indonesia", "Jamaica", "Fiji", "New Zealand", "Spain", "United Arab Emirates", "Libya"],
        status: "Active",
        fact: "The Australian-designed Bushmaster Protected Mobility Vehicle is world-renowned for its V-shaped hull, which deflects blast energy away from the crew, saving countless lives in Iraq and Afghanistan.",
        imageCredit: "Photo: Ministerie van Defensie / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wheels: "4×4 on large single tyres.",
            hull: "Tall, box-like hull with a V-shaped underside, a wide sloped windscreen with two large panes, and a big rear door.",
            armament: "Roof-mounted weapon: a 7.62mm or 12.7mm machine gun, or a remote weapon station.",
            turret: "No turret. The weapon is on a roof ring or a remote weapon station."
        }
    },
    {
        id: 90,
        name: "BAE ACV",
        type: "APC",
        origin: "United States / Italy",
        coords: [39.8283, -98.5795],
        images: [
            "assets/BAE_ACV.jpg",
            "assets/BAE_ACV_Bravo.jpg"
        ],
        specs: { speed: "105 km/h", armament: "12.7mm/40mm RWS (30mm on ACV-30)", operationalRange: "520 km" },
        inService: 2020,
        users: ["United States"],
        status: "Active",
        fact: "The BAE ACV family replaces the ageing AAV7 in US Marine Corps service. Capable of swimming at 6 knots and carrying 13 Marines, the personnel version carries a 12.7mm or 40mm remote weapon station, while the later ACV-30 adds an unmanned turret with a 30mm Bushmaster cannon. On land it can reach 65 mph.",
        imageCredits: [
            "Photo: Kaitlin Kelly / U.S. Marine Corps / Public Domain",
            "Photo: Amphibious Combat Vehicle 180619-M-Z7999-203.jpg / Wikimedia Commons / Public Domain"
        ],
        recognitionFeatures: {
            wheels: "8×8, amphibious, derived from the Iveco SuperAV.",
            hull: "Boat-shaped hull with a sharply angled bow for swimming, tall flat sides and a large rear ramp.",
            armament: "12.7mm or 40mm remote weapon station; the ACV-30 carries an unmanned 30mm turret.",
            turret: "Small remote weapon station on the roof, or a 30mm turret on the ACV-30."
        }
    },
    // Chinese APCs

    {
        id: 91,
        name: "ZBD-04",
        type: "IFV",
        origin: "China",
        coords: [35.8617, 104.1954],
        image: "assets/ZBD_04.jpg",
        specs: { speed: "65 km/h", armament: "100mm gun + 30mm cannon", operationalRange: "500 km" },
        inService: 2004,
        users: ["China"],
        status: "Active",
        fact: "The ZBD-04 pairs a 100mm low-pressure gun, which can fire anti-tank missiles, with a 30mm autocannon in the same turret, a layout borrowed from the Russian BMP-3.",
        imageCredit: "Photo: Dam / Flickr / CC BY 2.0",
        recognitionFeatures: {
            wheels: "Tracked, amphibious, with six road wheels per side.",
            hull: "Boxy, flat hull with a trim vane folded on the front glacis for swimming.",
            armament: "100mm low-pressure gun/missile launcher with a coaxial 30mm cannon, in the same layout as the Russian BMP-3.",
            turret: "Turret resembling the BMP-3's, mounted towards the front."
        }
    },
    {
        id: 92,
        name: "ZBL-08",
        type: "IFV",
        origin: "China",
        coords: [35.8617, 104.1954],
        image: "assets/ZBL_08.jpg",
        specs: { speed: "100 km/h", armament: "30mm cannon", operationalRange: "800 km" },
        inService: 2008,
        users: ["China", "Venezuela", "Gabon", "Nigeria", "Thailand"],
        status: "Active",
        fact: "The ZBL-08 is the 8x8 wheeled infantry fighting vehicle that forms the backbone of China's rapid deployment forces, with more than 6,000 of the Type 08 family produced.",
        imageCredit: "Photo: Mil.ru / Ministry of Defence of the Russian Federation / CC BY 4.0",
        recognitionFeatures: {
            wheels: "8×8 with even axle spacing.",
            hull: "Flat-sided hull with a steeply sloped front, the driver at the front left and the engine beside him.",
            armament: "30mm cannon, often with HJ-73C anti-tank missiles on the turret side.",
            turret: "Small, low, two-man turret mounted roughly in the centre."
        }
    },
    {
        id: 93,
        name: "ZSD 89",
        type: "APC",
        origin: "China",
        coords: [35.8617, 104.1954],
        image: "assets/ZSD_89.jpg",
        specs: { speed: "65 km/h", armament: "12.7mm QJC-88 HMG", operationalRange: "500 km" },
        inService: 1990,
        users: ["China", "Ethiopia", "Nigeria", "Sri Lanka", "Zimbabwe", "Myanmar"],
        status: "Active",
        imageCredit: "Photo: Chamal Pathirana / Wikimedia Commons / CC BY-SA 3.0",
        fact: "The Type 89 (ZSD-89) was developed from the earlier Type 85 armoured personnel carrier and was first shown publicly in 1999. About 1,000 were built for the People's Liberation Army, and it is fully amphibious, driven through the water by its tracks.",
        recognitionFeatures: {
            wheels: "Tracked, with five road wheels per side.",
            hull: "Low, flat, boxy amphibious hull with a sloped front, the engine at the front right and a rear troop door.",
            armament: "12.7mm heavy machine gun on a roof mount, usually behind a shield.",
            turret: "No turret: an open cupola mount."
        }
    },

    // US IFVs
    {
        id: 94,
        name: "M2 Bradley",
        type: "IFV",
        origin: "United States",
        coords: [39.8283, -98.5795],
        image: "assets/Bradley_Fighting_Vehicle.jpg",
        specs: { speed: "66 km/h", armament: "25mm Bushmaster, TOW", operationalRange: "480 km" },
        inService: 1981,
        users: ["United States", "Saudi Arabia", "Croatia", "Lebanon", "Ukraine"],
        status: "Active",
        fact: "Early M2 Bradleys could swim at 7.2 km/h behind an inflatable flotation screen, but the extra armour added from the M2A2 onwards made today's Bradleys too heavy to float.",
        imageCredit: "Photo: Sgt. Timothy Kingston / U.S. Army / Public Domain",
        recognitionFeatures: {
            wheels: "Tracked, with six road wheels per side and return rollers. Thick side skirts cover the upper suspension.",
            hull: "Tall, slab-sided, boxy hull, often covered in BUSK appliqué armour or ERA tiles, with a large rear ramp.",
            armament: "25mm M242 Bushmaster cannon plus a twin TOW missile launcher box on the left side of the turret.",
            turret: "Two-man turret offset to the right, with the folding TOW box on its left side."
        }
    },
    {
        id: 95,
        name: "Stryker ICV",
        type: "APC",
        origin: "Canada / United States",
        coords: [47.1158, -122.5695],
        image: "assets/Stryker.jpg",
        specs: { speed: "100 km/h", armament: "M2 .50 Cal OR MK19", operationalRange: "500 km" },
        inService: 2002,
        users: ["United States", "Thailand", "North Macedonia", "Ukraine", "Bulgaria", "Argentina"],
        status: "Active",
        fact: "The Stryker family of vehicles is named after two U.S. soldiers who posthumously received the Medal of Honor: PFC Stuart S. Stryker (WWII) and SP4 Robert F. Stryker (Vietnam).",
        imageCredit: "Photo: U.S. Army / Public Domain",
        recognitionFeatures: {
            wheels: "8×8 with even axle spacing.",
            hull: "Tall, flat, slab-sided hull, often fitted with slat cage armour, with a large rear ramp.",
            armament: "M2 .50 cal or Mk 19 on a remote weapon station. Later variants carry a 30mm cannon (XM1296 Dragoon).",
            turret: "Small remote weapon station; no crewed turret."
        }
    },
    {
        id: 96,
        name: "Boxer",
        type: "APC",
        origin: "Germany / Netherlands",
        coords: [51.1657, 10.4515],
        image: "assets/Boxer.jpg",
        specs: { speed: "105 km/h", armament: "12.7mm RWS to 30mm turret (by module)", operationalRange: "1000 km" },
        inService: 2011,
        users: ["Germany", "Netherlands", "Lithuania", "Australia", "United Kingdom", "Qatar", "Ukraine"],
        status: "Active",
        fact: "The Boxer features a modular design with interchangeable mission modules, allowing it to serve in roles from infantry transport to battlefield ambulance, reconnaissance, or command vehicle.",
        imageCredit: "Photo: Boevaya mashina / Wikimedia Commons / CC BY-SA 4.0 — image modified (symbols removed)",
        recognitionFeatures: {
            wheels: "8×8, very large and heavy.",
            hull: "Very tall, boxy hull made of two parts: a drive module and an interchangeable mission module that slots on top.",
            armament: "Ranges from a remote weapon station to a 30mm turret (the Puma/RT-60 turret) depending on the module.",
            turret: "Remote weapon station or a large turret on the mission module."
        }
    },
    {
        id: 154,
        name: "B1 Centauro",
        type: "Tank Destroyer",
        origin: "Italy",
        coords: [41.9028, 12.4964],
        images: [
            "assets/B1_Centauro.jpg",
            "assets/B1_Centauro_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Italian Army / esercito.difesa.it / CC BY 2.5",
            "Photo: Mario Antonio Pena Zapatería / Flickr / CC BY-SA 2.0"
        ],
        specs: { speed: "108 km/h", armament: "105mm OTO Melara", operationalRange: "800 km" },
        inService: 1991,
        users: ["Italy", "Spain", "Jordan", "Oman", "Ukraine", "Brazil"],
        status: "Active",
        fact: "The B1 Centauro is a wheeled 8x8 tank destroyer developed by IVECO and OTO Melara for the Italian Army. Its 105mm rifled gun is compatible with standard NATO ammunition and features the same TURMS fire control system used on the Ariete MBT. With a top speed of 105 km/h and 800km range, it offers exceptional strategic mobility - Italy produced 400 units while Spain operates 88 as the VRC-105.",
        recognitionFeatures: {
            wheels: "8×8 with the axles widely spaced.",
            hull: "Low, flat hull with a sloped front.",
            armament: "Long 105mm rifled gun with a fume extractor and a muzzle brake, often mistaken for a tank's gun.",
            turret: "Large, tank-like turret mounted towards the rear."
        }
    },
    {
        id: 152,
        name: "VBCI",
        type: "IFV",
        origin: "France",
        coords: [48.8049, 2.1204],
        images: [
            "assets/VBCI.jpg",
            "assets/VBCI_Bravo.jpg"
        ],
        specs: { speed: "100 km/h", armament: "25mm autocannon, 7.62mm MG", range: "750 km" },
        inService: 2008,
        users: ["France"],
        status: "Active",
        fact: "The VBCI (Véhicule Blindé de Combat d'Infanterie) is a French wheeled infantry fighting vehicle designed to replace the tracked AMX-10P. It features a modular aluminum hull with add-on titanium armor and provides high mobility and protection for infantry squads.",
        recognitionFeatures: {
            wheels: "8x8 configuration. Large tires with central tire inflation system.",
            hull: "Boxy, aluminum alloy hull with add-on armored modules. Driver front left, engine front right.",
            armament: "One 25mm M811 autocannon and a coaxial 7.62mm machine gun.",
            turret: "One-man Dragar turret located centrally on the hull."
        },
        imageCredits: [
            "Photo: Selvejp / Wikimedia Commons / CC BY-SA 3.0",
            "Photo: Kevin.B / Wikimedia Commons / CC BY-SA 4.0"
        ]
    },
    {
        id: 335,
        name: "Borsuk",
        type: "IFV",
        origin: "Poland",
        coords: [52.2297, 21.0122],
        images: [
            "assets/Borsuk.jpg",
            "assets/Borsuk_Bravo.jpg"
        ],
        specs: { speed: "65 km/h", armament: "30mm Mk44S, 2x Spike-LR", operationalRange: "550 km" },
        inService: 2025,
        users: ["Poland"],
        status: "Active",
        fact: "The Borsuk is a fully amphibious modern IFV featuring a remote-controlled ZSSW-30 turret and composite rubber tracks, designed to replace Poland's Soviet-era BWP-1 fleet.",
        recognitionFeatures: {
            wheels: "6 road wheels with composite rubber tracks.",
            hull: "High freeboard for buoyancy. Swim vanes/wave deflector on bow.",
            armament: "30mm Mk44S Bushmaster II in unmanned ZSSW-30 turret. Spike-LR ATGM launcher on right side.",
            turret: "Unmanned ZSSW-30 turret with panoramic commander's sight on top."
        },
        imageCredits: [
            "Photo: U.S. Army National Guard photo by Staff Sgt. Matthew A. Foster / Public Domain",
            "Photo: Michal Derela / Wikimedia Commons / CC BY-SA 4.0"
        ]
    },
    {
        id: 336,
        name: "K808 White Tiger",
        type: "APC",
        origin: "South Korea",
        coords: [37.5665, 126.9780],
        images: [
            "assets/K808.jpg",
            "assets/K808_Bravo.jpg"
        ],
        specs: { speed: "100 km/h", armament: "12.7mm HMG or 40mm AGL", operationalRange: "700 km" },
        inService: 2018,
        users: ["South Korea"],
        status: "Active",
        fact: "The K808 White Tiger is an 8x8 amphibious wheeled armored personnel carrier developed by Hyundai Rotem. It features run-flat tires, a central tire inflation system, and water jets for crossing rivers, replacing older tracked vehicles in the ROK Army.",
        recognitionFeatures: {
            wheels: "8x8 configuration with run-flat tires.",
            hull: "Welded steel armor. Driver front left, engine front right.",
            armament: "Typically a shielded .50 caliber machine gun or 40mm grenade launcher.",
            turret: "Usually a protected gunner station or RCWS."
        },
        imageCredits: [
            "Photo: U.S. Army Reserve Spc. Jason Palacios / Public Domain — image modified (flag removed)",
            "Photo: ROK Ministry of National Defense / Wikimedia Commons / KOGL Type 1"
        ]
    },
    {
        id: 337,
        name: "Patria AMV",
        type: "APC",
        origin: "Finland",
        coords: [60.1699, 24.9384],
        image: "assets/Patria_AMV.jpg",
        specs: { speed: "100 km/h", armament: "Modular (up to 105mm/120mm)", operationalRange: "800 km" },
        inService: 2004,
        users: ["Finland", "Poland", "Slovenia", "Croatia", "South Africa", "United Arab Emirates", "Slovakia", "Sweden"],
        status: "Active",
        fact: "The Patria AMV (Armored Modular Vehicle) is a multi-role 8x8 military vehicle known for its modular design, allowing it to be fitted with various weapon systems ranging from machine guns to 120mm cannons.",
        recognitionFeatures: {
            wheels: "8x8 configuration with independent hydropneumatic suspension.",
            hull: "High ground clearance and all-welded steel hull. Driver front-left, engine front-right, large rear ramp for troops.",
            armament: "Varies by version, from remote weapon stations to medium-calibre turrets or heavy cannon systems.",
            turret: "Modular roof that accepts different turrets or a remote weapon station."
        },
        imageCredit: "Photo: Ex13 / Wikimedia Commons / CC BY-SA 3.0"
    },
    {
        id: 97,
        name: "Puma",
        type: "IFV",
        origin: "Germany",
        coords: [51.1657, 10.4515],
        image: "assets/Puma.jpg",
        specs: { speed: "70 km/h", armament: "30mm MK30-2", operationalRange: "600 km" },
        inService: 2015,
        users: ["Germany"],
        status: "Active",
        fact: "The Puma is one of the world's best-protected IFVs, featuring modular armor that can be up-armored for combat or removed for air transport.",
        imageCredit: "Photo: Boevaya mashina / Wikimedia Commons / CC BY-SA 4.0 — image modified (symbols removed)",
        recognitionFeatures: {
            wheels: "Tracked, with six road wheels per side under thick armour skirts.",
            hull: "Very boxy, flat-sided hull with heavy modular armour panels and a high, flat roof.",
            armament: "30mm MK30-2 cannon, with a Spike-LR missile launcher box on the turret side.",
            turret: "Small, low, uncrewed remote turret with a box-shaped missile launcher beside it."
        }
    },
    {
        id: 338,
        name: "CV90",
        type: "IFV",
        origin: "Sweden",
        coords: [60.1282, 18.6435],
        images: [
            "assets/CV90.jpg",
            "assets/CV90_Bravo.jpeg"
        ],
        imageCredits: [
            "Photo: BAE Systems / Public Domain",
            "Photo: Andrii Nikolaienko / Pexels / CC0 1.0"
        ],
        specs: { speed: "70 km/h", armament: "30mm/35mm/40mm cannon", operationalRange: "320 km (off-road), up to 900 km (road)" },
        inService: 1994,
        users: ["Sweden", "Norway", "Finland", "Denmark", "Netherlands", "Estonia", "Switzerland", "Slovakia", "Ukraine"],
        status: "Active",
        fact: "The CV90 (Combat Vehicle 90) is a highly successful Swedish infantry fighting vehicle family developed by BAE Systems Hägglunds. While originally built in Sweden, production is now decentralized with assembly in Czech Republic and planned manufacturing in Lithuania. The platform is extremely modular, with variants mounting 30mm, 35mm, or 40mm autocannons, and even 105mm/120mm guns for light tank configurations. Over 1,300 have been produced and it serves in 10 countries.",
        recognitionFeatures: {
            wheels: "Tracked, with seven road wheels per side.",
            hull: "Angular hull with a sharply wedge-shaped front, and a rear door for troops.",
            armament: "30mm, 35mm or 40mm cannon depending on the user.",
            turret: "Angular, faceted two-man turret mounted centrally, with a low silhouette."
        }
    },
    {
        id: 98,
        name: "AJAX",
        type: "Reconnaissance Vehicle",
        origin: "United Kingdom",
        coords: [55.3781, -3.4360],
        images: [
            "assets/AJAX.jpg",
            "assets/Ajax_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Richard Watt / MOD / OGL v1.0",
            "Photo: Airwolfhound / Flickr / CC BY-SA 2.0"
        ],
        specs: { speed: "70 km/h", armament: "40mm CTAS40", operationalRange: "500 km" },
        inService: 2025,
        users: ["United Kingdom"],
        status: "Limited Service - Troubled (IOC withdrawn 2026)",
        fact: "The AJAX features advanced digital architecture with 360-degree situational awareness systems, replacing the British Army's aging Combat Vehicle Reconnaissance (Tracked) fleet.",
        recognitionFeatures: {
            wheels: "Tracked, with seven road wheels per side; noticeably large and heavy.",
            hull: "Very tall, slab-sided ASCOD-derived hull, much bigger than the CVR(T) it replaces.",
            armament: "40mm CT40 cased telescoped cannon.",
            turret: "Large, angular two-man turret with sensor heads on top."
        }
    },
    {
        id: 314,
        name: "FV510 Warrior",
        type: "IFV",
        origin: "United Kingdom",
        coords: [55.3781, -3.4360],
        images: [
            "assets/FV510_Warrior.jpg",
            "assets/FV510_Warrior_Bravo.jpg"
        ],
        specs: { speed: "75 km/h", armament: "30mm L21A1 RARDEN cannon", operationalRange: "660 km" },
        inService: 1987,
        users: ["United Kingdom", "Kuwait"],
        status: "Active - Being Withdrawn",
        fact: "The FV510 Warrior has been the backbone of British mechanized infantry since 1987, carrying a section of troops into battle alongside the Challenger 2 tanks it escorts. A planned mid-life upgrade (WCSP) was cancelled in 2021 after major cost overruns, and the Army is now retiring Warrior in favour of the wheeled Boxer for the mechanized infantry role. It saw extensive combat in the Gulf War, Kosovo, Iraq and Afghanistan.",
        recognitionFeatures: {
            hull: "Long, low, boxy tracked hull typical of late-Cold-War IFV design, with sloped glacis plate and a rear-mounted troop compartment with two roof hatches for dismounts.",
            turret: "Compact, low-set two-man turret positioned centrally on the hull — noticeably plainer and more angular than the AJAX's modern faceted turret.",
            armament: "Distinctively long, slender 30mm RARDEN cannon barrel with a thin profile, unlike the thicker autocannons on most contemporary IFVs.",
            wheels: "Six road wheels per side with a tracked chassis; drive sprocket at front, idler at rear."
        },
        imageCredits: [
            "Photo: davric / Wikimedia Commons / Public Domain",
            "Photo: Cpl Si Longworth RLC (Phot) / UK MOD / OGL v1.0"
        ]
    },
    {
        id: 99,
        name: "Namer",
        type: "APC",
        origin: "Israel",
        coords: [31.0461, 34.8516],
        image: "assets/NAMER.jpg",
        specs: { speed: "60 km/h", armament: "12.7mm MG", operationalRange: "500 km" },
        inService: 2008,
        users: ["Israel"],
        status: "Active",
        fact: "The Namer (Hebrew for 'leopard') is based on the Merkava tank chassis and is one of the world's most heavily armored APCs. Weighing 60 tons with advanced armor protection, it can carry 9 troops plus 3 crew and was specifically designed for urban combat operations.",
        imageCredit: "Photo: Ishaiabigail / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wheels: "Tracked Merkava IV chassis with six large road wheels per side and heavy side skirts.",
            hull: "Very heavily armoured, tall Merkava-style hull with the engine at the front and a large rear ramp.",
            armament: "12.7mm or 7.62mm machine gun on a remote weapon station. Later versions carry a 30mm turret.",
            turret: "Remote weapon station on the roof, often with the Trophy active-protection radar panels on the sides."
        }
    },
    {
        id: 309,
        name: "Eitan",
        type: "APC",
        origin: "Israel",
        coords: [31.0461, 34.8516],
        images: [
            "assets/Eytan.jpg",
            "assets/Eytan_Bravo.jpg"
        ],
        specs: { speed: "90 km/h", armament: "12.7mm Samson RCWS", operationalRange: "1,000 km" },
        inService: 2023,
        users: ["Israel"],
        status: "Active",
        fact: "The Eitan (Hebrew for 'strong' or 'steadfast') is the IDF's first domestically developed wheeled APC, designed to replace the ageing M113 fleet. Its 8x8 platform was purpose-built to be cheaper to operate and faster to deploy than tracked alternatives, while still incorporating the Iron Fist Light Decoupled active protection system — the same family used on the Namer. It saw its combat debut in Gaza just months after entering service with the Nahal Brigade in May 2023, making it one of the most rapidly combat-tested new AFVs in recent history.",
        recognitionFeatures: {
            wheels: "8 large high-profile wheels (8x8) in a four-axle layout. Pronounced, heavily armoured wheel arches that flare outward significantly — a very distinctive silhouette compared to other 8x8 APCs.",
            hull: "Extremely tall and boxy hull with a near-vertical front plate. Much higher profile than the Stryker or Boxer. Multi-layered NERA composite armour with visible add-on plates. Rear ramp for troop exit.",
            armament: "Samson Remote Controlled Weapon Station (RCWS) on the roof, typically mounting a 12.7mm M2 Browning. The RCWS has no crew inside — it is operated remotely from within the vehicle.",
            turret: "No traditional turret — the roof-mounted Samson RCWS is unmanned and relatively low-profile. Iron Fist active protection system launchers are visible on the hull corners."
        },
        imageCredits: [
            "Photo: Zachi Evenor / Wikimedia Commons / CC BY 2.0",
            "Photo: MoserB / Wikimedia Commons / CC0 1.0"
        ]
    },

    // Russian APCs
    {
        id: 100,
        name: "BTR-82A",
        type: "APC",
        origin: "Russia",
        coords: [61.5240, 105.3188],
        image: "assets/BTR_82a.jpg",
        specs: { speed: "80 km/h", armament: "30mm 2A72", operationalRange: "600 km" },
        inService: 2013,
        users: ["Russia", "Kazakhstan", "Belarus"],
        status: "Active",
        fact: "The BTR-82A features an upgraded 30mm autocannon and advanced fire control system, making it significantly more lethal than previous BTR variants.",
        imageCredit: "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wheels: "8×8, boat-shaped and amphibious.",
            hull: "Boat-shaped hull with sloped sides and side doors between the second and third axles.",
            armament: "30mm 2A72 cannon with a coaxial 7.62mm PKTM.",
            turret: "Small, cone-shaped turret at the front of the vehicle."
        }
    },
    {
        id: 101,
        name: "BMP-2",
        type: "IFV",
        origin: "Soviet Union",
        coords: [61.5240, 105.3188],
        image: "assets/BMP_2.jpg",
        specs: { speed: "65 km/h", armament: "30mm 2A42", operationalRange: "600 km" },
        inService: 1980,
        users: ["Russia", "India", "Finland", "Iran", "Algeria", "Armenia", "Azerbaijan", "Belarus", "Czech Republic", "Kazakhstan", "Kuwait", "Slovakia", "Sri Lanka", "Ukraine", "Vietnam", "Yemen"],
        status: "Active",
        fact: "The BMP-2 replaced the 73mm gun of the BMP-1 with a versatile 30mm autocannon capable of high-elevation fire against helicopters and low-flying aircraft.",
        imageCredit: "Photo: Falshuivomonetchik / Wikimedia Commons / Public Domain",
        recognitionFeatures: {
            wheels: "Tracked, with six road wheels per side and return rollers.",
            hull: "Very low, flat hull with a steep, ribbed front glacis, and two rear doors.",
            armament: "Long, thin 30mm 2A42 cannon, with a Konkurs or Fagot ATGM launcher on the turret roof.",
            turret: "Low, cone-shaped, two-man turret."
        }
    },
    {
        id: 102,
        name: "BMP-3",
        type: "IFV",
        origin: "Soviet Union",
        coords: [61.5240, 105.3188],
        image: "assets/BMP_3.jpg",
        specs: { speed: "72 km/h", armament: "100mm gun", operationalRange: "600 km" },
        inService: 1987,
        users: ["Russia", "United Arab Emirates", "Kuwait", "South Korea", "Azerbaijan", "Cyprus", "Indonesia", "Iraq", "Turkmenistan", "Venezuela"],
        status: "Active",
        fact: "The BMP-3 is unique among IFVs with its 100mm gun that can fire both conventional rounds and anti-tank guided missiles.",
        imageCredit: "Photo: Vovvan / Wikimedia Commons / CC BY 3.0",
        recognitionFeatures: {
            wheels: "Tracked, with six road wheels per side.",
            hull: "Flat, boxy hull with the engine at the rear, and a trim vane on the front for swimming.",
            armament: "100mm low-pressure gun with a coaxial 30mm cannon and a 7.62mm machine gun. Two bow machine guns sit in the front corners of the hull.",
            turret: "Turret mounted near the front."
        }
    },
    {
        id: 103,
        name: "BTR-90",
        type: "APC",
        origin: "Russia",
        coords: [61.5240, 105.3188],
        image: "assets/BTR_90.jpg",
        specs: { speed: "100 km/h", armament: "30mm 2A42", operationalRange: "800 km" },
        inService: 2008,
        users: ["Russia"],
        status: "Limited Service",
        fact: "Despite being one of the most advanced Russian APCs, the BTR-90 was produced in limited numbers due to high costs.",
        imageCredit: "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wheels: "8×8, larger and longer than the BTR-80.",
            hull: "Boat-shaped hull with a steep front and side doors.",
            armament: "30mm 2A42 cannon plus a Konkurs ATGM launcher (the BMP-2 turret).",
            turret: "BMP-2-style cone-shaped turret."
        }
    },
    {
        id: 179,
        name: "Otokar Tulpar",
        type: "IFV",
        origin: "Turkey",
        coords: [40.7303, 29.9880], // Otokar facility, Sakarya
        image: "assets/TULPAR.jpg",
        specs: { speed: "70 km/h", armament: "30mm cannon / ATGM", operationalRange: "600 km" },
        inService: 2015,
        notInService: "Not in service (first shown 2013)",
        inServiceEstimated: true,
        users: ["Turkey"],
        status: "Prototype / Trials",
        recognitionFeatures: {
            wheels: "7 road wheels per side, typically with rubber tracks to reduce noise and ground vibration.",
            hull: "High-profile, well-sloped modular hull specifically designed for high survivability against IEDs and mines.",
            armament: "Modular Mizrak-30 unmanned turret housing a 30mm cannon and coaxial 7.62mm machine gun.",
            turret: "Mizrak-30 unmanned remote-controlled turret, heavily integrated with optics and often flanked by L-UMTAS ATGM launchers."
        },
        fact: "Named after the mythical winged horse 'Tulpar' from Central Asian and Turkic mythology, this IFV was developed parallel to the Turkish Altay main battle tank. It is heavily focused on modularity, allowing the same chassis to be adapted into a light tank, APC, or air defense vehicle.",
        imageCredit: "Photo: Swadim / Wikimedia Commons / CC BY-SA 4.0 — image modified (flag removed)"
    },

    // Iranian APCs
    {
        id: 104,
        name: "Rakhsh",
        type: "APC",
        origin: "Iran",
        coords: [32.4279, 53.6880],
        image: "assets/Rakhsh.jpg",
        specs: { speed: "80 km/h", armament: "12.7mm MG", operationalRange: "700 km (claimed)" },
        inService: 2011,
        users: ["Iran", "Sudan"],
        status: "Active",
        fact: "Named after the mythical horse of Persian hero Rostam, the Rakhsh is Iran's first domestically produced wheeled APC.",
        imageCredit: "Photo: Amin Ahouei / Tasnim News Agency / CC BY 4.0",
        recognitionFeatures: {
            wheels: "4×4 with large single tyres.",
            hull: "Boxy, angular armoured hull with a sharply sloped front and small vision blocks.",
            armament: "12.7mm or 7.62mm machine gun on a roof mount.",
            turret: "No turret: a roof hatch with a machine-gun mount."
        }
    },
    {
        id: 105,
        name: "Boragh",
        type: "APC",
        origin: "Iran",
        coords: [32.4279, 53.6880],
        image: "assets/Boragh.jpg",
        specs: { speed: "65 km/h", armament: "12.7mm MG", operationalRange: "550 km (claimed)" },
        inService: 2000,
        users: ["Iran", "Sudan"],
        status: "Active",
        fact: "The Boragh is based on the Chinese Type 86, a licence-built Soviet BMP-1, but features significant Iranian modifications including improved armor and NBC protection.",
        imageCredit: "Photo: M.ATF / military.ir / CC BY-SA 3.0",
        recognitionFeatures: {
            wheels: "Tracked, with six road wheels per side and return rollers.",
            hull: "BMP-1-style low hull with a long, sloped, ribbed front glacis and a raised rear troop compartment.",
            armament: "12.7mm machine gun on the roof in place of the BMP-1's 73mm turret.",
            turret: "No turret on the APC version: a roof weapon mount."
        }
    },


    // === ARMOURED BRIDGING SYSTEMS ===
    // Chinese Bridging
    {
        id: 106,
        name: "ZBD-05",
        type: "IFV",
        origin: "China",
        coords: [35.8617, 104.1954],
        image: "assets/Type_05.jpg",
        specs: { speed: "65 km/h", armament: "30mm cannon", operationalRange: "500 km" },
        inService: 2005,
        users: ["China", "Venezuela", "Thailand"],
        status: "Active",
        fact: "It is one of the fastest-swimming armoured vehicles in service, planing at about 30 km/h on water.",
        imageCredit: "Photo: Mil.ru / Ministry of Defence of the Russian Federation / CC BY 4.0",
        recognitionFeatures: {
            wheels: "Tracked, with six road wheels per side that retract when it swims at high speed.",
            hull: "Flat-bottomed, boat-like planing hull with a large folding bow plane at the front and flaps at the rear.",
            armament: "30mm cannon with a coaxial 7.62mm machine gun on the ZBD-05. The ZTD-05 tank variant carries a 105mm gun.",
            turret: "Small, low turret towards the front."
        }
    },


    // Russian Bridging
    {
        id: 107,
        name: "MTU-72",
        type: "Armoured Vehicle Launched Bridge",
        origin: "Soviet Union",
        coords: [61.5240, 105.3188],
        image: "assets/MTU_72.jpg",
        specs: { speed: "60 km/h", armament: "None", operationalRange: "450 km" },
        inService: 1974,
        users: ["Russia", "Ukraine", "Syria"],
        status: "Active",
        fact: "Based on the T-72 tank chassis, the MTU-72 can lay a 20-meter bridge in approximately 3 minutes under combat conditions.",
        imageCredit: "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wheels: "Tracked T-72 chassis with six road wheels per side.",
            hull: "T-72 tank hull with the turret replaced by a bridge-launching mechanism.",
            armament: "Unarmed.",
            turret: "No turret. A long two-section bridge lies folded on top of the hull and extends forward over the bow to span a gap."
        }
    },
    {
        id: 108,
        name: "TMM-6",
        type: "Wheeled Vehicle-Launched Bridge",
        origin: "Russia",
        coords: [61.5240, 105.3188],
        image: "assets/TMM_6.jpg",
        specs: { speed: "70 km/h", armament: "None", operationalRange: "1,100 km" },
        inService: 2000,
        users: ["Russia", "Azerbaijan", "Syria", "Vietnam"],
        status: "Active",
        fact: "The TMM-6 is a versatile truck-mounted scissor bridge system that can be transported long distances on roads and deployed to create river crossings.",
        imageCredit: "Photo: VoidWanderer / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wheels: "8×8 MZKT-7930 heavy truck, according to Wikipedia.",
            hull: "Large truck with an unarmoured cab at the front.",
            armament: "Unarmed.",
            turret: "No turret. A folded scissor-bridge section is carried on the back and unfolds into a 17 m span."
        }
    },

    {
        id: 339,
        name: "BMR-3M",
        type: "Mine-Clearing Vehicle",
        origin: "Russia",
        coords: [55.7558, 37.6173],
        image: "assets/BMR_3M.jpg",
        specs: { speed: "50 km/h", armament: "12.7mm MG", operationalRange: "500 km" },
        inService: 2010,
        users: ["Russia"],
        status: "Active",
        fact: "The BMR-3M 'Vepr' is an advanced mine-clearing vehicle based on the T-90 tank chassis. Using its KMT-7 mine trawl with solid steel wheels and electromagnetic attachments, it can clear paths through minefields at 5-12 km/h while protected by heavy armor and ERA.",
        imageCredit: "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wheels: "Tracked T-90 chassis with six road wheels per side.",
            hull: "Tank hull without a turret, with a raised armoured crew compartment and a plough or mine-roller frame at the front.",
            armament: "12.7mm heavy machine gun on the roof.",
            turret: "No turret. Large KMT-7 mine rollers or a plough are mounted on the front."
        }
    },
    {
        id: 340,
        name: "GMZ-3",
        type: "Minelayer",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        image: "assets/GMZ_3.jpg",
        specs: { speed: "60 km/h", armament: "7.62mm PKT MG", operationalRange: "500 km" },
        inService: 1984,
        users: ["Russia", "Belarus", "Kazakhstan", "Moldova", "Turkmenistan", "Ukraine", "Uzbekistan"],
        status: "Active",
        fact: "The GMZ-3 tracked minelayer can carry 208 anti-tank mines and rapidly deploy them at up to 16 km/h on the surface or 6 km/h when burying them up to 120mm deep. It automatically lays mines at 5 or 10 meter intervals using a plough assembly.",
        imageCredit: "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wheels: "Tracked GM chassis (shared with the 2S3 Akatsiya), with six road wheels per side.",
            hull: "Long, flat hull with a mine plough and conveyor at the rear that buries the mines.",
            armament: "Small machine-gun mount on the roof.",
            turret: "No turret."
        }
    },
    {
        id: 341,
        name: "Trojan AVRE",
        type: "Combat Engineer Vehicle",
        origin: "United Kingdom",
        coords: [51.5074, -0.1278],
        images: [
            "assets/Trojan_AVRE.jpg",
            "assets/Trojan_AVRE_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Alan Wilson / Flickr / CC BY-SA 2.0",
            "Photo: MoD/Crown Copyright / OGL v1.0"
        ],
        specs: { speed: "59 km/h", armament: "7.62mm L94A1", operationalRange: "450 km" },
        inService: 2007,
        users: ["United Kingdom"],
        status: "Active",
        fact: "The Trojan AVRE (Armoured Vehicle Royal Engineers) is built on the Challenger 2 tank chassis and carries the Python mine-clearing system, which fires a rocket-propelled explosive hose across minefields to clear a 7-meter wide, 230-meter long path. It was first deployed to Afghanistan in 2009 and only 33 units were built.",
        recognitionFeatures: {
            wheels: "6 road wheels per side (Challenger 2 chassis). Hydropneumatic suspension. Gap between 2nd and 3rd wheel.",
            hull: "Challenger 2 tank hull with full armor protection. Large front-mounted dozer blade. Fascine cradle on hull sides.",
            armament: "7.62mm L94A1 machine gun in Remote Weapon Station. Can tow Python mine-clearing trailer.",
            turret: "No turret - replaced by large hydraulic excavator arm with 6.5-tonne lift capacity. Arm stows rearward when traveling."
        }
    },

    // === ELECTRONIC WARFARE ===
    {
        id: 342,
        name: "Krasukha-2",
        type: "Electronic Warfare System",
        origin: "Russia",
        coords: [55.7558, 37.6173],
        image: "assets/Krasukha_2.jpg",
        specs: { speed: "80 km/h", armament: "None (Jammer)", operationalRange: "250 km (claimed)" },
        inService: 2014,
        users: ["Russia", "Algeria", "Iran"],
        status: "Active",
        fact: "The Krasukha-2 is designed to jam AWACS aircraft and other airborne radars, reportedly blinding enemy reconnaissance up to 250 km away.",
        imageCredit: "Photo: Vitaly V. Kuzmin / Creative Commons Attribution-Share Alike 3.0 Unported",
        recognitionFeatures: {
            wheels: "8×8 BAZ-6910 heavy-duty truck chassis (some sources say BAZ-6909).",
            hull: "Large, high-sided truck with a long box-shaped equipment body behind the cab.",
            armament: "Unarmed: a radar jammer.",
            turret: "No turret. A large jamming antenna array sits on the back of the truck and folds down when travelling."
        }
    },
    {
        id: 343,
        name: "R-145BM \"Chaika\"",
        type: "Command and Communication Vehicle",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        image: "assets/R_145BM.jpg",
        specs: { speed: "80 km/h", armament: "None (Unarmed)", operationalRange: "500 km" },
        inService: 1964,
        users: ["Russia", "Ukraine", "Kazakhstan", "Belarus"],
        status: "Active",
        fact: "The R-145BM 'Chaika' (Seagull) is a mobile command post built on the BTR-60 chassis, equipped with advanced radio communications for battlefield coordination.",
        imageCredit: "Photo: VargaA / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            wheels: "8×8 BTR-60-based chassis.",
            hull: "BTR-60 boat-shaped hull with sloped sides and a pointed bow.",
            armament: "Unarmed.",
            turret: "No turret. Several whip antennas and a telescopic mast antenna are mounted on the roof."
        }
    },
    {
        id: 344,
        name: "CZ Bren 2",
        type: "Assault Rifle",
        origin: "Czech Republic",
        coords: [49.2004, 15.4730],
        images: [
            "assets/CZ_BREN.jpg",
            "assets/CZ_Bren_2_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Land68 / Wikimedia Commons / CC0 1.0",
            "Photo: Land08 / Wikimedia Commons / CC0 1.0"
        ],
        specs: { speed: "850 rounds/min", armament: "5.56x45mm NATO / 7.62x39mm", effectiveRange: "500 m" },
        inService: 2016,
        users: ["Czech Republic", "Hungary", "France", "Ukraine", "Egypt", "Indonesia", "Slovakia", "Brazil", "Philippines", "Poland", "Portugal", "Mexico", "Argentina", "Vietnam", "Kenya", "Ghana", "Moldova"],
        status: "Active",
        fact: "The CZ Bren 2 is a highly modular assault rifle featuring a multi-caliber system that allows users to quickly switch between 5.56x45mm NATO and 7.62x39mm by simply changing the barrel, bolt, and magazine well. It's used by Czech forces and French GIGN special forces.",
        recognitionFeatures: {
            configuration: "Conventional modular rifle with an adjustable side-folding stock.",
            handguard: "Slim aluminium handguard with a top rail and M-LOK slots, and a non-reciprocating side charging handle.",
            optics: "Monolithic top rail with folding iron sights.",
            magazine: "Translucent 30-round magazine (5.56mm) or a 7.62×39mm magazine."
        }
    },
    {
        id: 345,
        name: "Daewoo K2",
        type: "Assault Rifle",
        origin: "South Korea",
        coords: [37.5665, 126.9780],
        images: [
            "assets/Daewoo_K2.jpg",
            "assets/Daewoo_K2_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Republic of Korea Armed Forces / Wikimedia Commons / CC BY-SA 2.0",
            "Photo: Sholgunlee / Wikimedia Commons / CC BY 3.0"
        ],
        specs: { speed: "700–900 rounds/min", armament: "5.56x45mm NATO", effectiveRange: "500 m" },
        inService: 1985,
        users: ["South Korea", "Indonesia", "Iraq", "Cambodia", "Peru", "Philippines", "Nigeria", "Ecuador", "Fiji", "Lebanon", "Mexico", "Nepal", "Senegal", "Thailand"],
        status: "Active",
        fact: "The Daewoo K2 is a hybrid design combining the robustness of the AK-47's gas piston system with the ergonomics of the M16. Adopted in 1985 to replace the M16A1, it has served as South Korea's standard-issue rifle for over 40 years and features a unique 3-round burst mode alongside semi and full-auto.",
        recognitionFeatures: {
            configuration: "Hybrid layout combining an M16-like receiver with an AK-like gas piston, and a side-folding polymer stock.",
            handguard: "Ribbed polymer handguard and an M16-style front sight post.",
            optics: "Iron sights. The K2C1 adds rails.",
            magazine: "30-round STANAG magazine."
        }
    },
    {
        id: 346,
        name: "Sako TRG M10",
        type: "Sniper Rifle",
        origin: "Finland",
        coords: [60.9929, 24.4646],
        image: "assets/Sako_TRG_M10.jpg",
        specs: { speed: "N/A", armament: ".338 Lapua Magnum / .300 Win Mag / 7.62x51mm", effectiveRange: "1500 m" },
        inService: 2011,
        users: ["Finland", "Canada", "Estonia", "Poland", "Sweden"],
        status: "Active",
        fact: "The Sako TRG M10 is a highly modular multi-caliber sniper rifle that allows operators to switch between .338 Lapua Magnum, .300 Winchester Magnum, and 7.62x51mm NATO by simply swapping bolts, barrels, and magazines in the field. Selected as Canada's Multi-Calibre Sniper Weapon in 2022, it delivers sub-MOA accuracy.",
        imageCredit: "Photo: Ivan 6 / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            configuration: "Bolt-action sniper rifle with a folding, fully adjustable stock.",
            handguard: "Aluminium chassis with a long rail and side M-LOK attachment points.",
            optics: "Large variable-power scope on a full-length rail, often with a clip-on thermal imager.",
            magazine: "Detachable box magazine. Caliber can be changed by swapping the barrel."
        }
    },
    {
        id: 347,
        name: "SVD Dragunov",
        type: "Sniper Rifle",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        image: "assets/Dragunov.jpg",
        specs: { speed: "N/A", armament: "7.62x54mmR", effectiveRange: "800 m" },
        inService: 1963,
        users: ["Russia", "China", "India", "Iraq", "Syria", "Ukraine", "Vietnam", "Afghanistan", "Albania", "Algeria", "Austria", "Azerbaijan", "Bangladesh", "Belarus", "Bolivia", "Bulgaria", "Central African Republic", "Costa Rica", "Côte d'Ivoire", "Czech Republic", "Egypt", "Finland", "Georgia", "Hungary", "Iran", "Kazakhstan", "Kyrgyzstan", "Latvia", "Lesotho", "Libya", "Mali", "Moldova", "Nicaragua", "Niger", "North Korea", "Pakistan", "Philippines", "Poland", "Senegal", "Serbia", "Slovakia", "Sudan", "Tajikistan", "Turkey", "Turkmenistan", "Uzbekistan", "Venezuela", "Zimbabwe"],
        status: "Active",
        fact: "The SVD Dragunov is the world's most widely distributed designated marksman rifle. It was designed by Yevgeny Dragunov and adopted by the Soviet Army in 1963. Unlike traditional sniper rifles, it's semi-automatic and intended to provide squad-level precision fire out to 800 meters, making it one of the most successful military firearms ever created.",
        imageCredit: "Photo: Hokos / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            configuration: "Long, slim semi-automatic rifle with a skeletonised wooden or polymer stock that has a large thumbhole.",
            handguard: "Ribbed wooden or polymer handguard and a long slotted flash hider.",
            optics: "PSO-1 4× scope mounted on the left of the receiver.",
            magazine: "10-round box magazine."
        }
    },
    {
        id: 348,
        name: "McMillan TAC-50",
        type: "Sniper Rifle",
        origin: "United States",
        coords: [33.4484, -112.0740],
        image: "assets/MCMILLAN_TAC_50.png",
        specs: { speed: "N/A", armament: ".50 BMG", effectiveRange: "1800 m" },
        inService: 2000,
        users: ["Canada", "United States", "France", "Israel", "Turkey", "Ukraine", "Georgia", "Jordan", "South Africa"],
        status: "Active",
        fact: "Canadian Joint Task Force 2 snipers using the TAC-50 hold three of the longest confirmed sniper kills, including the Guinness World Record of 3,540 metres (2.2 miles), set in Iraq in 2017. Designated C15 by Canada and Mk 15 by US Navy SEALs, it guarantees 0.5 MOA accuracy.",
        imageCredit: "Photo: Hoxton41 / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            configuration: "Long bolt-action .50 cal sniper rifle with a fibreglass stock.",
            handguard: "Free-floating fluted heavy barrel with a large double-port muzzle brake.",
            optics: "Large variable-power scope on a rail.",
            magazine: "5-round detachable magazine. A bipod and a monopod under the butt are standard."
        }
    },
    {
        id: 349,
        name: "L115A3 (AWM)",
        type: "Sniper Rifle",
        origin: "United Kingdom",
        coords: [52.6297, -1.1325],
        image: "assets/L115A3.jpg",
        specs: { speed: "N/A", armament: ".338 Lapua Magnum", effectiveRange: "1500 m" },
        inService: 2008,
        users: ["United Kingdom"],
        status: "Active",
        fact: "The L115A3, manufactured by Accuracy International, held the world record for longest confirmed sniper kill from 2009 to 2017. British Corporal Craig Harrison engaged two Taliban fighters at 2,475 meters (1.54 miles) in Afghanistan - more than 900 meters beyond the rifle's effective range. The system includes Schmidt & Bender optics and a folding stock.",
        imageCredit: "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            configuration: "Bolt-action sniper rifle with a folding stock and a 'thumbhole' Accuracy International chassis.",
            handguard: "Olive-green or black aluminium chassis with a muzzle brake and an optional suppressor.",
            optics: "Schmidt & Bender 5–25× scope, often with a night-sight mount.",
            magazine: "5-round magazine. A bipod is standard."
        }
    },
    {
        id: 350,
        name: "FGM-148 Javelin",
        type: "Anti-Tank Missile",
        origin: "United States",
        coords: [33.4484, -112.0740],
        image: "assets/FGM_148_Javelin.jpg",
        specs: { speed: "140 m/s", armament: "Tandem HEAT Warhead", maximumRange: "4000 m" },
        inService: 1996,
        users: ["United States", "Ukraine", "United Kingdom", "France", "Australia", "Estonia", "Poland", "Albania", "Bahrain", "Croatia", "Czech Republic", "Egypt", "Georgia", "Indonesia", "Ireland", "Jordan", "Lithuania", "New Zealand", "Norway", "Oman", "Qatar", "Saudi Arabia", "Taiwan", "Turkey", "Tunisia", "United Arab Emirates"],
        status: "Active",
        fact: "The FGM-148 Javelin is a revolutionary 'fire-and-forget' anti-tank missile using automatic infrared guidance. Its unique top-attack mode makes it fly 150 meters up before diving down onto the vulnerable top armor of tanks. The soft-launch system allows safe firing from inside buildings. Over 50,000 missiles have been produced, with thousands supplied to Ukraine.",
        imageCredit: "Photo: U.S. Army Alaska / Wikimedia Commons / CC BY 2.0",
        recognitionFeatures: {
            design: "Two parts: a reusable Command Launch Unit (CLU) sight with large binocular eyepieces, attached to a disposable launch tube.",
            tube: "Long olive or tan tube with large end caps.",
            sight: "Bulky CLU thermal sight, mounted on the left of the tube, with a thick hood."
        }
    },
    {
        id: 301,
        name: "RPG-7",
        type: "Anti-Tank Weapon",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        image: "assets/RPG.jpg",
        specs: { speed: "115 m/s", armament: "HEAT / Tandem HEAT", maximumRange: "500 m" },
        inService: 1961,
        users: ["Russia", "China", "Iran", "North Korea", "Albania", "Algeria", "Angola", "Armenia", "Azerbaijan", "Bangladesh", "Belarus", "Benin", "Botswana", "Bulgaria", "Burkina Faso", "Cambodia", "Cape Verde", "Central African Republic", "Chad", "Croatia", "Cuba", "Cyprus", "Czech Republic", "Democratic Republic of the Congo", "Djibouti", "Egypt", "Eritrea", "Estonia", "Ethiopia", "Fiji", "Georgia", "Ghana", "Guinea", "Guyana", "Honduras", "Hungary", "Indonesia", "Iraq", "Israel", "Jordan", "Kazakhstan", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Madagascar", "Malaysia", "Mali", "Malta", "Mauritania", "Moldova", "Mongolia", "Morocco", "Mozambique", "Myanmar", "Nicaragua", "Niger", "Nigeria", "North Macedonia", "Pakistan", "Papua New Guinea", "Philippines", "Poland", "Republic of the Congo", "Romania", "Rwanda", "São Tomé and Príncipe", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Somalia", "South Africa", "South Sudan", "Sri Lanka", "Sudan", "Suriname", "Syria", "Tajikistan", "Togo", "Turkey", "Turkmenistan", "Ukraine", "Uzbekistan", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"],
        status: "Active",
        fact: "The RPG-7 is the most widely produced and utilized anti-tank weapon in military history. Simple, cheap, and reliable, it has been used in almost every global conflict since the 1960s. Its iconic shape comes from the reusable launch tube and the over-caliber warheads inserted into the front.",
        imageCredit: "Photo: Michal Maňas / Wikimedia Commons / CC BY 2.5",
        recognitionFeatures: {
            design: "Reusable shoulder-fired rocket launcher with a long, thin tube and a large, pointed warhead sticking out of the front.",
            tube: "Steel tube with a wooden heat guard in the middle, and a conical venturi at the rear.",
            sight: "PGO-7 optical sight on the left, or simple iron sights."
        }
    },
    {
        id: 351,
        name: "EA-18G Growler",
        type: "Electronic Warfare Aircraft",
        origin: "United States",
        coords: [47.9065, -122.2826],
        image: "assets/EA_18G.jpg",
        specs: { speed: "Mach 1.8", armament: "AGM-88 HARM, AIM-120", combatRadius: "722 km" },
        inService: 2009,
        users: ["United States", "Australia"],
        status: "Active",
        fact: "The EA-18G Growler is the world's most advanced airborne electronic warfare aircraft, replacing the legendary EA-6B Prowler. Based on the F/A-18F Super Hornet, it disrupts enemy radar and communications using powerful jamming systems including the Next Generation Jammer. Operated by a crew of two, it's the only aircraft of its kind outside the U.S. to serve with Australia's RAAF.",
        recognitionFeatures: {
            wings: "Mid-mounted, swept wings with leading edge root extensions (LEX). Wingtip jamming pods.",
            engine: "Twin turbofan engines. Rectangular air intakes under the wings.",
            fuselage: "Two-seat cockpit (tandem). Enlarged dorsal spine for electronics.",
            tail: "Twin outward-canted vertical stabilizers. All-moving horizontal stabilators."
        },
        imageCredit: "Photo: Senior Airman John Linzmeier / U.S. Air Force / Public Domain"
    },
    {
        id: 352,
        name: "C-5M Super Galaxy",
        type: "Strategic Heavy-Lift Aircraft",
        origin: "United States",
        coords: [33.4484, -112.0740],
        images: [
            "assets/C_5M_Super_Galaxy.jpg",
            "assets/C5_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Kevin Clark / U.S. Air Force / Public Domain",
            "Photo: U.S. Air Force photo by Airman 1st Class Renee Nicole Finona / Public Domain"
        ],
        specs: { speed: "Mach 0.77", armament: "None (Transport)", ferryRange: "12,960 km" },
        inService: 2014,
        users: ["United States"],
        status: "Active",
        fact: "The C-5M Super Galaxy is the largest aircraft in the U.S. Air Force and one of the world's largest military transports. It can carry 129,274 kg (285,000 lbs) of cargo - including two M1 Abrams tanks or six Apache helicopters. With four upgraded GE engines producing 50,000+ lbs of thrust each, it features a unique 'kneeling' landing gear system and both front and rear cargo doors for simultaneous loading. The modernization extends its service life to at least 2045.",
        recognitionFeatures: {
            wings: "High-mounted, swept-back wings (25-degree sweep). Anhedral (droop) visible when on ground.",
            engine: "Four large high-bypass turbofans mounted on pylons under the wings.",
            fuselage: "Massive, bulbous fuselage. Cockpit sits high above the 'visor' nose cargo door.",
            tail: "Large T-tail configuration. Horizontal stabilizer mounted at the top of the vertical fin."
        }
    },
    {
        id: 353,
        name: "A-50 (Mainstay)",
        type: "Airborne Early Warning Aircraft",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        images: [
            "assets/A_50_Mainstay.jpg",
            "assets/A50_Mainstay_bravo.jpg"
        ],
        imageCredits: [
            "Photo: Alexxx1979 / Wikimedia Commons / CC BY-SA 3.0",
            "Photo: Michael Sender / jetphotos.net / CC BY-SA 3.0 — image modified (symbols removed)"
        ],
        specs: { speed: "800 km/h", armament: "None (AWACS)", range: "7,500 km" },
        inService: 1985,
        users: ["Russia", "India"],
        status: "Active",
        fact: "The A-50 'Mainstay' features a distinctive 9-meter rotodome housing the Liana/Vega-M radar system, capable of detecting air targets up to 650 km away and tracking up to 150 targets simultaneously. Based on the Il-76 transport, it can guide 10 fighter aircraft for intercept missions. Russia's A-50 fleet has been significantly reduced during the Ukraine conflict, with multiple aircraft reportedly lost.",
        recognitionFeatures: {
            wings: "High-mounted, swept-back wings with four turbofan engines mounted on pylons beneath them.",
            engine: "4 x Soloviev D-30KP turbofans. Distinctive glass navigator station in the nose (from Il-76 base).",
            fuselage: "Large, 9-meter diameter rotodome ('mushroom') radar mounted on struts above the rear fuselage.",
            tail: "T-tail configuration with a gun turret at the base of the rudder (though often unarmed in A-50)."
        }
    },
    {
        id: 354,
        name: "Boeing E-3 Sentry",
        type: "Airborne Early Warning Aircraft",
        origin: "United States",
        coords: [47.4979, -122.2188],
        image: "assets/Boeing_E3_Sentry.jpg",
        specs: { speed: "854 km/h", armament: "None (AWACS)", range: "7,400 km" },
        inService: 1977,
        users: ["United States", "France", "Saudi Arabia", "Chile"],
        status: "Active",
        fact: "The E-3 Sentry features a distinctive 30-foot (9.1m) diameter rotating radar dome mounted above the fuselage that completes a full rotation every 10 seconds. Based on the Boeing 707, it can detect low-flying targets at 400 km and track air and sea targets simultaneously. The USAF operates 31 aircraft and plans to replace them with the E-7 Wedgetail starting in 2027. NATO's fleet will operate until 2035.",
        recognitionFeatures: {
            wings: "Low-mounted, swept-back wings (Boeing 707 airframe). 35-degree sweep.",
            engine: "Four turbofan engines mounted on pylons beneath the wings.",
            fuselage: "Commercial airliner profile (707-320B). Massive 30ft rotating radome mounted on struts above rear fuselage.",
            tail: "Conventional single vertical stabilizer. HF radio antenna probe often visible on fin tip."
        },
        imageCredit: "Photo: Airwolfhound / Wikimedia Commons / CC BY-SA 2.0"
    },
    {
        id: 355,
        name: "KJ-2000",
        type: "Airborne Early Warning Aircraft",
        origin: "China",
        coords: [34.3416, 108.9398],
        image: "assets/KJ2000.jpg",
        specs: { speed: "850 km/h (estimated)", armament: "None (AWACS)", range: "5,500 km (estimated)" },
        inService: 2007,
        users: ["China"],
        status: "Active",
        fact: "The KJ-2000 'Mainring' features a unique fixed disc-shaped radome with three phased-array radar antennas arranged in a triangle, each providing 120-degree coverage for complete 360-degree surveillance. Unlike rotating radomes, this fixed design is more reliable. Based on the Russian Il-76, it was developed after the US blocked an Israeli-Russian AWACS deal. Only about 4-5 are believed to have been built, due to limited Il-76 availability. Expected to be replaced by Y-20-based KJ-3000 after 2030.",
        recognitionFeatures: {
            wings: "High-mounted, swept wings (Il-76 airframe). Four turbofans.",
            engine: "Four turbofan engines mounted on pylons. Distinctive cigar shape.",
            fuselage: "Large transport body. Glass nose. Fixed non-rotating disc radome on top.",
            tail: "T-tail configuration. Gunner position at base of tail (often removed)."
        },
        imageCredit: "Photo: Danny Yu / Wikimedia Commons / CC BY-SA 4.0"
    },
    {
        id: 356,
        name: "E-2 Hawkeye",
        type: "Airborne Early Warning Aircraft",
        origin: "United States",
        coords: [40.7128, -73.2060],
        images: [
            "assets/E2_Hawkeye.jpg",
            "assets/E2_Hawkeye_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Balon Greyjoy / Wikimedia Commons / CC0 1.0",
            "Photo: Photographer's Mate Airman Ronald A. Dallatorre / U.S. Navy / Public Domain"
        ],
        specs: { speed: "650 km/h", armament: "None (AEW)", ferryRange: "2708 km" },
        inService: 1964,
        users: ["United States", "France", "Japan", "Egypt", "Taiwan", "Mexico"],
        status: "Active",
        fact: "The E-2 Hawkeye is affectionately called 'The Hummer' by Navy crews due to the distinctive humming sound its twin turboprop engines make, which sets it apart from the jet aircraft on a carrier. It is the only carrier-capable AEW aircraft in the world and has been continuously upgraded since 1964, with the latest E-2D Advanced Hawkeye featuring a new radar capable of tracking up to 2,000 targets simultaneously.",
        recognitionFeatures: {
            wings: "High-mounted, straight wings with Sto-Wing folding system. Wings fold rearward for carrier storage.",
            engine: "Two Allison T56 turboprop engines mounted under wings. Eight-bladed propellers on E-2D variant.",
            fuselage: "Distinctive 24-foot diameter rotating circular radome mounted above fuselage on pylons. Cockpit sits higher than main fuselage.",
            tail: "Unique four-fin tail configuration with dihedral horizontal stabilizers. Vertical fins both above and below stabilizers. Tail hook for carrier landings."
        }
    },
    {
        id: 357,
        name: "USS Zumwalt",
        type: "Naval Vessel",
        origin: "United States",
        coords: [43.9147, -69.9644],
        image: "assets/USS_Zumwalt.jpg",
        specs: { speed: "33.5 knots", armament: "80 Mk 57 VLS cells (CPS hypersonic launchers being integrated)", endurance: "N/A" },
        inService: 2016,
        users: ["United States"],
        status: "Active (in modernisation)",
        fact: "The USS Zumwalt (DDG-1000) is one of the most technologically advanced surface combatants ever built, featuring a distinctive angular stealth design with a wave-piercing tumblehome hull. Its all-electric Integrated Power System generates 78 MW of power. Originally equipped with 155mm Advanced Gun Systems, it has been refitted to carry 12 Conventional Prompt Strike hypersonic missiles in place of the guns, with the first test firing at sea planned for 2027. Named after Admiral Elmo Zumwalt, only three ships of this class were built due to costs exceeding $4 billion per vessel.",
        imageCredit: "Photo: Petty Officer 3rd Class Emiline L. M. Senn / U.S. Navy / Public Domain",
        recognitionFeatures: {
            size: "Very large destroyer of about 186 m and 15,000+ t, bigger than most cruisers.",
            masts: "No conventional mast. The sensors are built flush into the faceted deckhouse.",
            armament: "Peripheral VLS cells around the deck edges. The bow now carries hypersonic missile tubes in place of the original twin 155mm gun turrets.",
            superstructure: "One tall, pyramid-shaped, angular deckhouse with inward-sloping faceted sides, designed for stealth.",
            hull: "Wave-piercing tumblehome hull whose sides slope inwards above the waterline, with a sharp inverted-looking bow."
        }
    },
    {
        id: 140,
        name: "Zubr-class LCAC",
        type: "Naval Vessel",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        image: "assets/Zubr_class_LCAC.jpg",
        specs: { speed: "63 knots", armament: "2x AK-630, 140mm Rockets", endurance: "560 km" },
        inService: 1986,
        users: ["Russia", "Greece", "China"],
        status: "Active",
        fact: "The Zubr-class (NATO: Pomornik) is the world's largest military hovercraft, capable of carrying 3 main battle tanks or 10 armored vehicles plus 140 troops at speeds up to 63 knots (117 km/h). Its unique air cushion design allows it to operate over water, ice, sand, and marshland. Armed with two 30mm AK-630 CIWS and 140mm rocket launchers, it can defend itself while delivering amphibious forces. Greece bought four, but retired most of them and had just one left in service by 2026.",
        imageCredit: "Photo: Petty Officer 1st Class John Bellino / U.S. Navy / Public Domain",
        recognitionFeatures: {
            size: "World's largest military hovercraft, about 57 m long and 25 m wide.",
            masts: "Short mast on the central superstructure, plus radar and sensor fits on the cabins.",
            armament: "Two retractable 22-tube 140mm rocket launchers on the bow and AK-630 30mm gatling turrets.",
            superstructure: "Three huge 'pylon' towers on the rear deck, each carrying a ducted four-bladed propeller, with large lift-fan intakes along the sides.",
            hull: "Raft-like hull riding on a thick black rubber skirt, with a central vehicle deck and bow and stern ramps."
        }
    },
    {
        id: 358,
        name: "Glock 17",
        type: "Pistol",
        origin: "Austria",
        coords: [47.5162, 14.5501],
        images: [
            "assets/Glock17.jpg",
            "assets/Glock17_bravo.jpg"
        ],
        imageCredits: [
            "Photo: Ken Lunde / lundestudio.com / CC BY-SA 3.0",
            "Photo: Vitaly V. Kuzmin / vitalykuzmin.net / CC BY-SA 4.0"
        ],
        specs: { speed: "N/A", armament: "9x19mm Parabellum", effectiveRange: "50 m" },
        inService: 1982,
        users: ["Austria", "United States", "United Kingdom", "France", "Norway", "Sweden", "Netherlands", "Finland", "Switzerland", "Portugal", "Iraq", "Latvia"],
        status: "Active",
        fact: "The Glock 17 revolutionized firearm design as the first commercially successful polymer-framed pistol. Its 'Safe Action' trigger system and 17-round magazine capacity set new industry standards. Used by law enforcement in 48+ countries and 65% of US police agencies, it's known for extreme reliability - able to fire after being buried in sand, submerged in water, or frozen in ice.",
        recognitionFeatures: {
            configuration: "Full-size polymer-frame, striker-fired pistol with a boxy, square slide.",
            handguard: "Squared slide with serrations, and a flat 'Safe Action' trigger with a central blade.",
            optics: "Fixed U-notch rear sight and dot front sight.",
            magazine: "17-round double-stack magazine in a thick, square grip."
        }
    },
    {
        id: 359,
        name: "Makarov PM",
        type: "Pistol",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        images: [
            "assets/Makarov_PM.jpg",
            "assets/Makarov_PM_bravo.jpg"
        ],
        imageCredits: [
            "Photo: Andrey Mironov / artmiro.ru / CC BY-SA 3.0",
            "Photo: skhakirov / Flickr / CC BY-SA 2.0"
        ],
        specs: { speed: "N/A", armament: "9x18mm Makarov", effectiveRange: "50 m" },
        inService: 1951,
        users: ["Russia", "Ukraine", "Bulgaria", "China", "Vietnam", "Belarus", "Kazakhstan", "Georgia", "Armenia", "Cuba", "Mongolia", "Afghanistan", "Albania", "Algeria", "Angola", "Azerbaijan", "Eritrea", "Ethiopia", "Iraq", "Kyrgyzstan", "Laos", "Libya", "Malta", "Moldova", "Mozambique", "Nicaragua", "North Macedonia", "Sierra Leone", "Somalia", "Syria", "Tajikistan", "Turkmenistan", "Uzbekistan", "Zimbabwe"],
        status: "Active",
        fact: "The Makarov PM was the standard Soviet military sidearm for over 50 years. Its 9x18mm cartridge was specifically designed to be the most powerful round possible in a simple blowback pistol. Despite being officially replaced by the PYa in 2003, millions remain in service across former Soviet states. The design is so simple and reliable that it can function in extreme cold (-50°C) without lubricant.",
        recognitionFeatures: {
            configuration: "Small, slim, double-action pistol with an all-metal frame and rounded edges.",
            handguard: "Smooth, rounded slide with fine rear serrations, and an exposed hammer.",
            optics: "Simple fixed iron sights.",
            magazine: "8-round single-stack magazine with a heel release, and plastic grips with a star."
        }
    },
    {
        id: 360,
        name: "SIG Sauer P320",
        type: "Pistol",
        origin: "United States",
        coords: [42.9956, -71.4548],
        images: [
            "assets/Sig_Sauer_P320.jpg",
            "assets/SIG_Sauer_P320_bravo.jpg"
        ],
        imageCredits: [
            "Photo: Digitallymade / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Tony Webster / Flickr / CC BY 2.0"
        ],
        specs: { speed: "N/A", armament: "9x19mm Parabellum", effectiveRange: "50 m" },
        inService: 2017,
        users: ["United States", "Australia", "Canada", "Denmark", "Switzerland", "Spain", "Thailand"],
        status: "Active",
        fact: "The SIG Sauer P320 won the U.S. Army's Modular Handgun System competition in 2017, replacing the M9 Beretta after 32 years. Designated M17 (full-size) and M18 (compact), its revolutionary modular design allows the serialized stainless steel chassis to be swapped between different grip modules and calibers. It's now the standard sidearm for all U.S. military branches.",
        recognitionFeatures: {
            configuration: "Modular striker-fired pistol, issued in coyote tan as the M17/M18.",
            handguard: "Squared slide with front and rear serrations, and a rail on the frame.",
            optics: "The slide is cut for an optic, and military versions carry a red dot.",
            magazine: "17-round magazine or an extended 21-round one."
        }
    },
    {
        id: 361,
        name: "QSZ-92",
        type: "Pistol",
        origin: "China",
        coords: [39.9042, 116.4074],
        image: "assets/QSZ_92.jpg",
        specs: { speed: "N/A", armament: "9x19mm / 5.8x21mm", effectiveRange: "50 m" },
        inService: 1998,
        users: ["China", "Bangladesh", "Cambodia", "Hong Kong", "Iraq", "South Sudan"],
        status: "Active",
        fact: "The QSZ-92 (Type 92) is China's standard military sidearm, featuring a unique rotating barrel locking system. Available in 5.8mm (20-round magazine) for officers and 9mm (15-round) for special forces. Development began in 1992, and it was first publicly seen during the 1999 Macau handover. The polymer frame design makes it one of China's most modern indigenous pistols.",
        imageCredit: "Photo: Dan3031949 / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            configuration: "Polymer-frame, hammer-fired pistol.",
            handguard: "Slim, angular slide on a polymer frame with an accessory rail.",
            optics: "Fixed three-dot sights.",
            magazine: "15-round (9mm) or 20-round (5.8mm) double-stack magazine."
        }
    },
    {
        id: 362,
        name: "A-29 Super Tucano",
        type: "Light Attack Aircraft",
        origin: "Brazil",
        coords: [-23.5505, -46.6333],
        images: [
            "assets/Super_Tucano.jpg",
            "assets/Super_Tucano_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Philippine Air Force / Public Domain",
            "Photo: Johnson Barros / Flickr / CC BY 2.0 — image modified (cropped, symbols removed)"
        ],
        specs: { speed: "590 km/h", armament: "2x 12.7mm MGs, 1,550kg ordnance", combatRadius: "550 km" },
        inService: 2003,
        users: ["Brazil", "United States", "Colombia", "Philippines", "Indonesia", "Nigeria", "Portugal", "Lebanon", "Dominican Republic", "Chile", "Ecuador", "Ghana", "Honduras", "Mali", "Mauritania", "Paraguay", "Uruguay", "Angola", "Burkina Faso", "Panama", "Turkmenistan"],
        status: "Active",
        fact: "The A-29 Super Tucano is a turboprop light attack and counter-insurgency aircraft that has become one of the world's most successful COIN platforms, operated by 22+ air forces. Its 6+ hour endurance, armored cockpit, and ability to carry precision munitions make it ideal for asymmetric warfare. The US Air Force operates it for training foreign allies, and it has seen extensive combat in Afghanistan, Colombia, and Nigeria.",
        recognitionFeatures: {
            wings: "Low-mounted, straight leading edge with tapered trailing edge. Wingtips have missile rails.",
            engine: "Single turboprop engine mounted in the nose with a prominent exhaust on the right side.",
            fuselage: "Tandem two-seat cockpit with a long, sloping nose. Retractable tricycle landing gear.",
            tail: "Conventional tail configuration with a curved dorsal fin leading to the vertical stabilizer."
        }
    },
    {
        id: 363,
        name: "Beretta 92",
        type: "Pistol",
        origin: "Italy",
        coords: [45.5416, 10.2118],
        image: "assets/Beretta_92.jpg",
        specs: { speed: "N/A", armament: "9x19mm Parabellum", effectiveRange: "50 m" },
        inService: 1976,
        users: ["United States", "Italy", "France", "Brazil", "Egypt", "Iraq", "South Korea", "Turkey", "Albania", "Algeria", "Argentina", "Canada", "Colombia", "Côte d'Ivoire", "Georgia", "India", "Indonesia", "Japan", "Jordan", "Kuwait", "Libya", "Luxembourg", "Malaysia", "Malta", "Mexico", "Monaco", "Morocco", "Nigeria", "Pakistan", "Peru", "Philippines", "Portugal", "Russia", "Slovenia", "South Africa", "Sudan", "Syria", "Thailand", "United Kingdom"],
        status: "Active",
        fact: "The Beretta 92 served as the U.S. military's standard sidearm for 32 years (1985-2017), designated as the M9. It replaced the iconic M1911 and was itself replaced by the SIG Sauer P320. Over 600,000 M9 pistols were delivered to the U.S. military. The 92FS variant is still widely used by police and military forces in 30+ countries worldwide.",
        imageCredit: "Photo: U.S. Bureau of Alcohol, Tobacco, Firearms and Explosives / Public Domain — image modified (markings removed)",
        recognitionFeatures: {
            configuration: "All-metal, double-action pistol.",
            handguard: "Open-top slide that exposes much of the barrel, a distinctive Beretta feature.",
            optics: "Fixed three-dot sights.",
            magazine: "15-round magazine. The hammer is exposed."
        }
    },
    {
        id: 132,
        name: "Ka-52 Alligator",
        type: "Attack Helicopter",
        origin: "Russia",
        coords: [55.7558, 37.6173],
        images: [
            "assets/Ka-52_Alligator.jpg",
            "assets/Ka_52_Alligator_bravo.jpg"
        ],
        imageCredits: [
            "Photo: Alex Beltyukov / airliners.net / CC BY-SA 3.0",
            "Photo: Roman Dergunov / Wikimedia Commons / CC BY-SA 4.0"
        ],
        specs: { speed: "315 km/h", armament: "30mm cannon, Vikhr ATGMs, rockets", range: "545 km" },
        inService: 2011,
        users: ["Russia", "Egypt"],
        status: "Active",
        fact: "The Ka-52 'Alligator' features Kamov's distinctive coaxial contra-rotating rotors, eliminating the need for a tail rotor and providing exceptional maneuverability. Its side-by-side crew seating is unusual for attack helicopters. It can carry up to 12 Vikhr anti-tank missiles with 8-10km range. The Ka-52K naval variant is designed for Russia's Mistral-class carriers. It has seen extensive combat in Syria and Ukraine.",
        recognitionFeatures: {
            rotors: "Unique stacked (coaxial) contra-rotating 3-blade rotors. No tail rotor.",
            engine: "Twin engines located high on the fuselage near the rotor mast.",
            fuselage: "Side-by-side cockpit (unique for attack helicopters). Broad, blunt nose.",
            tail: "Large vertical fin with rudder and small horizontal stabilizers. No tail rotor."
        }
    },
    {
        id: 364,
        name: "AH-1Z Viper",
        type: "Attack Helicopter",
        origin: "United States",
        coords: [33.6829, -117.2115],
        images: [
            "assets/AH1Z.jpg",
            "assets/AH1Z_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Acroterion / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Lance Cpl. Christopher O'Quin / U.S. Marine Corps / Public Domain"
        ],
        specs: { speed: "296 km/h (cruise)", armament: "20mm M197 cannon, AGM-114 Hellfire, AIM-9 Sidewinder", combatRadius: "231 km" },
        inService: 2010,
        users: ["United States", "Bahrain", "Czech Republic"],
        status: "Active",
        fact: "The AH-1Z 'Zulu Cobra' is the latest evolution of the legendary AH-1 Cobra lineage that dates back to the Vietnam War. It features a revolutionary four-bladed, bearingless composite rotor system that reduces its acoustic signature so effectively it's often undetected until overhead. The Viper shares 85% parts commonality with the UH-1Y Venom utility helicopter, dramatically reducing maintenance costs for the Marine Corps.",
        recognitionFeatures: {
            rotors: "Four-blade hingeless, bearingless composite main rotor. Four-blade tail rotor. Semi-automatic folding for shipboard storage.",
            engine: "Twin GE T700-GE-401C turboshafts mounted above the cabin. Exhaust with IR suppression system (HIRSS).",
            fuselage: "Narrow, tandem-seat configuration (gunner front, pilot rear). Stub wings with 6 hardpoints for weapons.",
            tail: "Conventional tail boom with port-side tail rotor. Horizontal stabilizer on tail."
        }
    },
    {
        id: 157,
        name: "Leonardo M-346 Master",
        type: "Trainer Aircraft",
        origin: "Italy",
        coords: [45.4642, 9.1900],
        images: [
            "assets/M346.jpg",
            "assets/M346_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Gian Marco Anzellotti / Wikimedia Commons / CC BY 2.0",
            "Photo: Steve Lynes / Wikimedia Commons / CC BY 2.0"
        ],
        specs: { speed: "Mach 0.95", armament: "Up to 3,000 kg (training weapons, gun pods, missiles)", range: "1,925 km" },
        inService: 2012,
        users: ["Italy", "Israel", "Poland", "Singapore", "Greece", "Qatar", "Turkmenistan"],
        status: "Active",
        fact: "The M-346 Master is one of the world's most advanced lead-in fighter trainers (LIFT), designed to simulate 4th and 5th generation fighters. Its unique 'Embedded Tactical Training System' allows student pilots to train against virtual threats displayed on cockpit screens, reducing the need for expensive live-fly aggressor aircraft. The Israeli version, designated 'Lavi', can be rapidly converted into a light combat aircraft.",
        recognitionFeatures: {
            wings: "Mid-mounted, swept-back wings with prominent leading-edge root extensions (LERX). Slightly negative dihedral.",
            engine: "Twin Honeywell F124 turbofans. Rectangular air intakes on fuselage sides below the cockpit.",
            fuselage: "Tandem two-seat cockpit with large bubble canopy. Sleek, aerodynamic design resembling a small fighter.",
            tail: "Single vertical stabilizer. All-moving horizontal stabilators mounted low at rear."
        }
    },
    {
        id: 158,
        name: "AC-130",
        type: "Gunship",
        origin: "United States",
        coords: [29.3852, -98.5808],
        images: [
            "assets/AC130.jpg",
            "assets/AC130_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: MSgt Christopher Boitz / U.S. Air Force / Public Domain",
            "Photo: SrA Julianne Showalter / U.S. Air Force / Public Domain"
        ],
        specs: { speed: "671 km/h", armament: "30mm GAU-23, 105mm M102 howitzer, GBU-39 SDB, AGM-176 Griffin", range: "4,828 km" },
        inService: 2017,
        users: ["United States"],
        status: "Active",
        fact: "The AC-130 is essentially a flying artillery battery, capable of loitering over battlefields for hours while providing devastating close air support. It performs 'pylon turns' - orbiting a fixed point on the ground - allowing all side-mounted weapons to concentrate fire on a single target. The AC-130U Spooky once set a record for the longest sustained C-130 flight at 36 hours with seven in-air refuelings.",
        recognitionFeatures: {
            wings: "High-mounted, straight wings with anhedral droop. Four-engine turboprop configuration.",
            engine: "Four Rolls-Royce AE 2100D3 turboprops with six-bladed propellers.",
            fuselage: "C-130 airframe with distinctive side-mounted weapons visible. Sensor pods and antennas on underside.",
            tail: "Large conventional vertical stabilizer with dorsal fin. Low-mounted horizontal tailplane."
        }
    },
    {
        id: 159,
        name: "SR-25",
        type: "Sniper Rifle",
        origin: "United States",
        coords: [28.5831, -80.8197],
        image: "assets/SR25.jpg",
        specs: { speed: "N/A", armament: "7.62x51mm NATO", effectiveRange: "800 m" },
        inService: 1990,
        users: ["United States", "Israel", "Australia", "Philippines"],
        status: "Active",
        fact: "The SR-25 (Stoner Rifle-25) was designed by Eugene Stoner, the father of the AR-15, and combines the inherent accuracy of a bolt-action rifle with the rapid follow-up shot capability of a semi-automatic. It shares 60% parts commonality with the AR-15 and has served as the basis for the U.S. Navy Mk 11 and U.S. Army M110 Semi-Automatic Sniper Systems.",
        imageCredit: "Photo: Zachi Evenor / Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            configuration: "AR-10-style semi-automatic sniper rifle, similar to a scaled-up M16.",
            handguard: "Free-floating rail handguard over a heavy barrel.",
            optics: "Variable-power scope on the flat-top rail. A bipod is often fitted.",
            magazine: "20-round 7.62mm magazine."
        }
    },
    {
        id: 133,
        name: "MP5",
        type: "Submachine Gun",
        origin: "West Germany",
        coords: [48.7758, 9.1829],
        image: "assets/MP5.jpg",
        specs: { speed: "800 rounds/min", armament: "9x19mm Parabellum", effectiveRange: "200 m" },
        inService: 1966,
        users: ["Germany", "United States", "United Kingdom", "France", "Japan", "Australia", "Italy", "Norway", "Afghanistan", "Albania", "Algeria", "Argentina", "Azerbaijan", "Bahrain", "Bangladesh", "Belarus", "Belgium", "Bosnia and Herzegovina", "Brazil", "Brunei", "Bulgaria", "Cameroon", "Canada", "Chile", "China", "Costa Rica", "Côte d'Ivoire", "Croatia", "Cuba", "Cyprus", "Czech Republic", "Democratic Republic of the Congo", "Denmark", "Ecuador", "Egypt", "Estonia", "Fiji", "Finland", "Georgia", "Ghana", "Honduras", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Jamaica", "Jordan", "Kazakhstan", "Kenya", "Kuwait", "Latvia", "Lebanon", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Malaysia", "Malta", "Mauritius", "Mexico", "Montenegro", "Morocco", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "Pakistan", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia", "Saudi Arabia", "Serbia", "Singapore", "Slovakia", "Slovenia", "South Africa", "South Korea", "Spain", "Sudan", "Sweden", "Switzerland", "Thailand", "Turkey", "Ukraine", "United Arab Emirates", "Uruguay", "Vatican City", "Vietnam", "Zambia"],
        status: "Active",
        fact: "The Heckler & Koch MP5 is arguably the most iconic submachine gun in history, used by over 40 nations' military and police forces. Its roller-delayed blowback system provides exceptional accuracy for an SMG. The British SAS made it world-famous during the 1980 Iranian Embassy siege. It remains the gold standard for counter-terrorism units worldwide, including the FBI, Navy SEALs, and GSG-9.",
        imageCredit: "Photo: Tony Hisgett / Flickr / CC BY 2.0",
        recognitionFeatures: {
            configuration: "Compact submachine gun with a steeply curved magazine and a fixed or retractable stock.",
            handguard: "Slim polymer handguard or tactical light handguard, and a cocking handle in a tube above the handguard.",
            optics: "Drum-style rotary rear sight and a hooded front sight.",
            magazine: "Distinctive curved 30-round 9mm magazine."
        }
    },
    {
        id: 134,
        name: "Mirage 2000D",
        type: "Strike Aircraft",
        origin: "France",
        coords: [48.8566, 2.3522],
        images: [
            "assets/Mirage_2000D.jpg",
            "assets/Mirage_2000_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Rob Schleiffert / Flickr / CC BY-SA 2.0",
            "Photo: Aaron Allmon / U.S. Air Force / Public Domain"
        ],
        specs: { speed: "Mach 1.4", armament: "SCALP EG, GBU-12, MICA", combatRadius: "1,480 km" },
        inService: 1995,
        users: ["France"],
        status: "Active",
        fact: "The Mirage 2000D is a two-seat strike variant developed from the Mirage 2000N nuclear bomber. It has been the workhorse of the French Air Force, extensively deployed in the Balkans, Afghanistan, Libya, Mali, and Syria. A mid-life upgrade program is keeping 55 aircraft operational until at least 2035, integrating modern weapons like SCALP cruise missiles and precision-guided bombs.",
        recognitionFeatures: {
            wings: "Low-mounted delta wing with clipped tips. No separate horizontal tail.",
            engine: "Single SNECMA M53 turbofan. Semi-circular air intakes with shock cones.",
            fuselage: "Sleek area-ruled fuselage. Two-seat tandem cockpit.",
            tail: "Large single vertical stabilizer. No horizontal stabilizers (delta design)."
        }
    },
    {
        id: 135,
        name: "Type 96 (ZTZ-96)",
        type: "Main Battle Tank",
        origin: "China",
        coords: [35.8617, 104.1954],
        images: [
            "assets/Type_96_ZTZ_96.jpg",
            "assets/Type_96_Bravo.jpg",
            "assets/Type_96_Charlie.jpg"
        ],
        imageCredits: [
            "Photo: Boevaya mashina / Wikimedia Commons / CC BY-SA 3.0",
            "Photo: Vitaly V. Kuzmin / vitalykuzmin.net / CC BY-SA 4.0",
            "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 3.0 — image modified (cropped, symbols removed)"
        ],
        specs: { speed: "65 km/h", armament: "125mm smoothbore", operationalRange: "400 km" },
        inService: 1997,
        users: ["China", "Sudan", "Tanzania"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6 rubber-tired road wheels. Torsion bar suspension. Drive sprocket at rear.",
            hull: "Glacis plate steeply sloped. FY-4 ERA blocks often on front. Driver on left.",
            armament: "125mm smoothbore gun with fume extractor. 12.7mm AA machine gun on turret roof.",
            turret: "Welded turret with modular/ERA armor (arrow-shaped on Type 96A). Storage racks on sides/rear."
        },
        fact: "The Type 96 is the backbone of China's armored forces with over 2,000 units in service. It was the first PLA tank to mount a 125mm gun with autoloader, derived from Soviet/Russian designs. The tank regularly competes in Russia's Tank Biathlon where it has proven competitive in gunnery. The latest Type 96B variant features a 1,000+ hp engine and advanced ERA armor."
    },
    {
        id: 180,
        name: "K1",
        type: "Main Battle Tank",
        origin: "South Korea",
        coords: [37.5665, 126.9780],
        images: [
            "assets/K1.jpg",
            "assets/K1_Bravo.jpg"
        ],
        specs: { speed: "65 km/h", armament: "105mm M68A1", operationalRange: "500 km" },
        inService: 1987,
        users: ["South Korea"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6 road wheels per side. Hydropneumatic suspension system.",
            hull: "Low profile design, bearing a strong resemblance to the American M1 Abrams.",
            armament: "105mm rifled main gun, characteristic of the original K1 models.",
            turret: "Angular, Abrams-like turret with composite armor."
        },
        fact: "The K1 MBT was developed for the Republic of Korea Army with assistance from General Dynamics, heavily basing its design on the American M1 Abrams. Its hydropneumatic suspension lets it 'kneel' and tilt its hull, which is useful in Korea's hilly terrain.",
        imageCredits: [
            "Photo: SGT CHRISTOPHER KAUFMANN, USA / U.S. Army / Public Domain",
            "Photo: TSGT James E. Lotz, U.S. Air Force / Public Domain"
        ]
    },
    {
        id: 181,
        name: "Type 90",
        type: "Main Battle Tank",
        origin: "Japan",
        coords: [35.6762, 139.6503],
        images: [
            "assets/Type90.jpg",
            "assets/Type90_Bravo.jpg"
        ],
        specs: { speed: "70 km/h", armament: "120mm L44 smoothbore", operationalRange: "350 km" },
        inService: 1990,
        users: ["Japan"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6 road wheels per side. Hydropneumatic and torsion bar hybrid suspension.",
            hull: "Flat and boxed hull typical of late Cold War MBT designs, distinct angular glacis.",
            armament: "120mm smoothbore gun with a prominent fume extractor.",
            turret: "Noticeably boxy and vertical-faced composite armor on the turret front and sides, resembling the Leopard 2A4."
        },
        fact: "The Type 90 was developed to replace all Type 61 and a portion of Type 74 tanks in the Japan Ground Self-Defense Force. At the time of its introduction, it was one of the most expensive main battle tanks in the world. It features an automatic loader, which reduces the crew size to three.",
        imageCredits: [
            "Photo: User:Megapixie / Public Domain",
            "Photo: i_yudai / Flickr / CC BY 2.0"
        ]
    },
    {
        id: 182,
        name: "T-90",
        type: "Main Battle Tank",
        origin: "Russia",
        coords: [55.7558, 37.6173],
        images: [
            "assets/T90.jpg",
            "assets/T90_Bravo.jpg",
            "assets/T90_Charlie.jpg"
        ],
        specs: { speed: "60 km/h", armament: "125mm 2A46M smoothbore", operationalRange: "550 km" },
        inService: 1992,
        users: ["Russia", "India", "Algeria", "Syria", "Armenia", "Azerbaijan", "Iraq", "Myanmar", "Turkmenistan", "Uganda", "Vietnam"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6 road wheels per side, resembling the T-72 system.",
            hull: "Low-profile hull equipped with Kontakt-5 or Relikt explosive reactive armor blocks.",
            armament: "125mm main gun capable of firing ATGMs, with distinctive 'red eyes' (Shtora electro-optical jammers) flanking the gun on many models.",
            turret: "Cast or welded turret covered heavily with ERA blocks, giving it an angular, cluttered appearance compared to western tanks."
        },
        fact: "The T-90 is a third-generation Russian main battle tank that essentially combines the reliable chassis of the T-72 with the advanced turret and combat systems of the T-80. It frequently features the 'Shtora-1' active protection system, renowned for its red-glowing infrared dazzlers designed to spoof incoming wire-guided missiles.",
        imageCredits: [
            "Photo: Vyacheslav Argenberg / Wikimedia Commons / CC BY 4.0",
            "Photo: Vyacheslav Argenberg / Wikimedia Commons / CC BY 4.0",
            "Photo: Aleksey Kitaev / Wikimedia Commons / CC BY-SA 3.0"
        ]
    },
    {
        id: 136,
        name: "AKM",
        type: "Assault Rifle",
        origin: "Soviet Union",
        coords: [56.8431, 53.2044],
        images: [
            "assets/AKM.jpg",
            "assets/AKM_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Levvuori / Wikimedia Commons / Public Domain",
            "Photo: Vitaly V. Kuzmin / vitalykuzmin.net / CC BY-SA 4.0"
        ],
        specs: { speed: "600 rounds/min", armament: "7.62x39mm", effectiveRange: "300 m" },
        inService: 1959,
        users: ["Russia", "China", "Egypt", "Iraq", "Vietnam", "North Korea", "Cuba", "Syria", "Afghanistan", "Albania", "Algeria", "Angola", "Armenia", "Azerbaijan", "Bangladesh", "Belarus", "Benin", "Bosnia and Herzegovina", "Bulgaria", "Cambodia", "Cape Verde", "Central African Republic", "Chad", "Chile", "Comoros", "Republic of the Congo", "Democratic Republic of the Congo", "Djibouti", "El Salvador", "Equatorial Guinea", "Eritrea", "Ethiopia", "Finland", "France", "Gabon", "Georgia", "Ghana", "Guinea", "Guinea-Bissau", "Guyana", "Hungary", "India", "Indonesia", "Iran", "Israel", "Côte d'Ivoire", "Kazakhstan", "Kenya", "Kuwait", "Kyrgyzstan", "Laos", "Lesotho", "Liberia", "Libya", "Madagascar", "Mali", "Malta", "Moldova", "Mongolia", "Morocco", "Mozambique", "Nicaragua", "Niger", "Nigeria", "North Macedonia", "Pakistan", "Panama", "Peru", "Philippines", "Poland", "Qatar", "Romania", "São Tomé and Príncipe", "Seychelles", "Sierra Leone", "Slovenia", "Somalia", "South Sudan", "Sudan", "Suriname", "Sweden", "Tajikistan", "Tanzania", "Togo", "Turkey", "Turkmenistan", "Uganda", "Ukraine", "United Arab Emirates", "Uzbekistan", "Venezuela", "Yemen", "Zambia", "Zimbabwe"],
        status: "Active",
        fact: "The AKM (Avtomat Kalashnikova Modernizirovanniy) is the modernized version of the legendary AK-47, featuring a stamped steel receiver instead of milled, reducing weight by 1kg. It became the most widely produced variant of the Kalashnikov series and is often mistakenly called an AK-47. The slanted muzzle brake was added to reduce muzzle climb during automatic fire.",
        recognitionFeatures: {
            configuration: "Kalashnikov layout with a wooden fixed stock or underfolding metal stock.",
            handguard: "Laminated wood, and a slanted muzzle compensator that is the easiest way to tell it from an AK-47.",
            optics: "Simple iron sights, with a stamped receiver and a dimple above the magazine well.",
            magazine: "Curved 30-round steel or polymer magazine."
        }
    },
    {
        id: 137,
        name: "M16",
        type: "Assault Rifle",
        origin: "United States",
        coords: [38.8814, -77.0365],
        images: [
            "assets/M16.jpg",
            "assets/M16_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Staff Sgt. Candace Mundt / U.S. Army / Public Domain",
            "Photo: Master Sgt. Matt Hecht / U.S. Air National Guard / Public Domain"
        ],
        specs: { speed: "700–950 rounds/min", armament: "5.56x45mm NATO", effectiveRange: "550 m" },
        inService: 1964,
        users: ["United States", "Canada", "Israel", "South Korea", "Philippines", "Thailand", "Afghanistan", "Albania", "Antigua and Barbuda", "Argentina", "Azerbaijan", "Bahrain", "Bangladesh", "Barbados", "Belize", "Bolivia", "Bosnia and Herzegovina", "Brazil", "Brunei", "Cambodia", "Cameroon", "Central African Republic", "Chile", "Colombia", "Costa Rica", "Côte d'Ivoire", "Cyprus", "Czech Republic", "Democratic Republic of the Congo", "Denmark", "Djibouti", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Estonia", "Fiji", "France", "Gabon", "Georgia", "Ghana", "Greece", "Grenada", "Guatemala", "Haiti", "Honduras", "Hungary", "India", "Indonesia", "Iraq", "Italy", "Jamaica", "Japan", "Jordan", "Kenya", "Kuwait", "Latvia", "Lebanon", "Lesotho", "Liberia", "Lithuania", "Malaysia", "Mauritius", "Mexico", "Monaco", "Mongolia", "Morocco", "Myanmar", "Nepal", "Netherlands", "Nicaragua", "Nigeria", "North Korea", "Oman", "Pakistan", "Panama", "Papua New Guinea", "Peru", "Portugal", "Qatar", "Romania", "Senegal", "Serbia", "Sierra Leone", "Singapore", "Somalia", "South Africa", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Syria", "Taiwan", "Timor-Leste", "Tunisia", "Turkey", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "Uruguay", "Vietnam", "Yemen"],
        status: "Active",
        fact: "The M16, designed by Eugene Stoner, revolutionized infantry warfare with its lightweight design and smaller 5.56mm cartridge, allowing soldiers to carry more ammunition. It served as the standard US rifle from the Vietnam War until the 2010s, when the M4 carbine replaced it, seeing action in Vietnam, Iraq and Afghanistan. Early reliability issues in Vietnam were resolved with the M16A1, and it spawned the iconic M4 carbine. The M16 family has been used by over 80 nations worldwide.",
        recognitionFeatures: {
            configuration: "Long AR-15 rifle with a fixed full-length stock.",
            handguard: "Round ribbed handguard and a triangular front sight post on the barrel.",
            optics: "Carry handle on the A1/A2. The A4 has a flat-top rail.",
            magazine: "20- or 30-round STANAG magazine."
        }
    },
    {
        id: 138,
        name: "Benelli M4",
        type: "Combat Shotgun",
        origin: "Italy",
        coords: [43.6158, 13.5189],
        images: [
            "assets/Benelli_M4.jpg",
            "assets/Benelli_M4_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Richard Watt / UK Ministry of Defence / OGL v3.0",
            "Photo: Lance Cpl. Drake Nickels / U.S. Marine Corps / Public Domain"
        ],
        specs: { speed: "N/A", armament: "12 gauge", effectiveRange: "50 m" },
        inService: 1999,
        users: ["United States", "United Kingdom", "Italy", "Portugal", "Serbia", "Slovakia", "Slovenia", "Spain", "Australia", "Belgium", "France", "Denmark", "Ireland", "Malaysia", "Georgia", "Ukraine"],
        status: "Active",
        fact: "The Benelli M4 (designated M1014 by the USMC and L128A1 by the British) was the first gas-operated shotgun adopted for widespread U.S. military service. Its proprietary ARGO gas system uses two self-cleaning stainless steel pistons, allowing it to reliably cycle any ammunition from light loads to 3-inch magnums without adjustment. It can fire over 25,000 rounds without major part replacement.",
        recognitionFeatures: {
            configuration: "Semi-automatic 12-gauge shotgun with a collapsible stock.",
            handguard: "Thick polymer fore-end around a tubular magazine under the barrel.",
            optics: "Ghost-ring rear sight and a Picatinny rail for a red dot.",
            magazine: "Tubular magazine for 7+1 shells."
        }
    },

    // === ANTI-TANK WEAPONS ===
    {
        id: 365,
        name: "9M133 Kornet-EM",
        type: "Anti-Tank Missile",
        origin: "Russia",
        coords: [55.7558, 37.6173],
        image: "assets/Kornet_EM.jpg",
        specs: { speed: "N/A", armament: "ATGM", maximumRange: "8 km (AT) / 10 km (HE)" },
        inService: 2012,
        users: ["Russia", "Bahrain", "Algeria", "Saudi Arabia", "Iran", "Serbia"],
        status: "Active",
        fact: "The Kornet-EM is an advanced Russian anti-tank guided missile with a maximum range of 10km, featuring laser beam-riding guidance and automatic target tracking. It can penetrate 1,300mm of armor after reactive armor and is also effective against helicopters and UAVs. Used extensively in modern conflicts, it represents one of the most lethal ATGMs in service today.",
        imageCredit: "Photo: Wikimedia Commons / CC BY-SA 4.0",
        recognitionFeatures: {
            design: "Tripod-mounted anti-tank missile system, often seen in pairs on vehicle mounts (Kornet-EM).",
            tube: "Long, thick, sealed missile tube carried on top of the launcher.",
            sight: "Box-shaped thermal and optical guidance unit for laser beam-riding guidance, mounted under or beside the tube."
        }
    },
    {
        id: 142,
        name: "Sigma 155 (Ro'em)",
        type: "Artillery",
        origin: "Israel",
        coords: [31.0461, 34.8516],
        images: [
            "assets/Sigma155.jpg",
            "assets/Sigma155_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: IDF Spokesperson's Unit / CC BY-SA 3.0",
            "Photo: IDF Spokesperson's Unit / CC BY-SA 3.0"
        ],
        specs: { speed: "N/A", armament: "155mm L/52", maximumRange: "40 km" },
        inService: 2025,
        users: ["Israel"],
        status: "Active",
        fact: "The Sigma 155, designated 'Ro'em' (thunderous) in Israel, is a wheeled 155mm self-propelled howitzer manufactured by Elbit Systems. Mounted on an Oshkosh 10x10 truck, it features a fully automated remote-controlled turret that allows a crew of just 3 to operate from inside an armored cabin. It can fire 8-10 rounds per minute, carry 40 rounds onboard, and transition from travel to fire mode in one minute. First operational firing by IDF gunners occurred in June 2024, replacing older M109 howitzers.",
        recognitionFeatures: {
            wheels: "10×10 Oshkosh truck chassis.",
            hull: "Armoured crew cab at the front.",
            armament: "155mm L/52 gun with a muzzle brake.",
            turret: "Uncrewed, fully automated turret on the back of the truck."
        }
    },
    {
        id: 160,
        name: "ZALA Lancet-3",
        type: "Loitering Munition",
        origin: "Russia",
        coords: [56.8519, 60.6122],
        image: "assets/Lancet.jpg",
        specs: { speed: "110 km/h (300 km/h dive)", armament: "3kg HE Warhead", maximumRange: "40 km (claimed)" },
        inService: 2020,
        users: ["Russia"],
        status: "Active",
        fact: "The ZALA Lancet-3 is a Russian loitering munition developed by ZALA Aero Group, a subsidiary of Kalashnikov Concern. Weighing just 12kg, it can loiter over battlefields for 40 minutes before diving at up to 300 km/h onto targets. Often paired with the Orlan-10 reconnaissance drone for target acquisition, it has proven devastatingly effective against artillery, air defense systems, and armored vehicles. Upgraded variants carry heavier 5kg warheads or thermobaric payloads.",
        imageCredit: "Photo: Mztourist / Wikimedia Commons / CC BY 4.0",
        recognitionFeatures: {
            wings: "Two sets of X-shaped wings, one at the front and one at the rear of the body.",
            engine: "Electric motor driving a rear pusher propeller.",
            fuselage: "Long, thin, tube-shaped body with a camera in the nose.",
            tail: "The rear X-wing set acts as the tail."
        }
    },
    {
        id: 161,
        name: "Aérospatiale Gazelle",
        type: "Light Helicopter",
        origin: "France",
        coords: [48.8566, 2.3522],
        images: [
            "assets/Gazelle.jpg",
            "assets/Gazelle_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Aircaft @ Gloucestershire Airport By James / Flickr / CC BY-SA 2.0",
            "Photo: Airwolfhound / Wikimedia Commons / CC BY-SA 4.0"
        ],
        specs: { speed: "310 km/h", armament: "HOT ATGMs / 20mm Cannon", range: "670 km (max)" },
        inService: 1973,
        users: ["France", "Egypt", "Kuwait", "Morocco", "Serbia", "Lebanon", "Qatar", "Cyprus", "Iraq", "Bosnia and Herzegovina", "Cameroon", "Rwanda", "Tunisia", "Malawi", "Burundi", "Angola", "Niger"],
        status: "Active",
        fact: "The Aérospatiale Gazelle was the first helicopter to feature a fenestron (enclosed fan-in-fin tail rotor) instead of a conventional tail rotor, making it quieter and safer on the ground. Around 1,700 were built between 1967 and 1996. British Gazelles saw action in the Falklands War, and HOT-armed French and Kuwaiti Gazelles attacked Iraqi armour during the 1991 Gulf War.",
        recognitionFeatures: {
            rotors: "Three-blade main rotor. Distinctive fenestron (enclosed fan-in-fin) tail rotor - no exposed tail rotor blades.",
            engine: "Single Turbomeca Astazou turboshaft mounted above the cabin, with its exhaust behind the rotor mast.",
            fuselage: "Sleek, streamlined cabin with large bubble canopy. Skid landing gear. Seats up to 5 (2 crew + 3 passengers).",
            tail: "Long, slender tail boom with prominent fenestron shroud at end. Small horizontal stabilizer on tail boom."
        }
    },
    {
        id: 176,
        name: "MH-6 Little Bird",
        type: "Light Helicopter",
        origin: "United States",
        coords: [36.5748, -76.0278], // Naval Station Norfolk / SOCOM base
        images: [
            "assets/MH6.jpg",
            "assets/MH6_Bravo.jpg"
        ],
        specs: { speed: "282 km/h", armament: "M134 Minigun / Hydra 70 rockets", range: "430 km" },
        inService: 1980,
        users: ["United States"],
        status: "Active",
        fact: "The MH-6 Little Bird is operated exclusively by the 160th Special Operations Aviation Regiment ('Night Stalkers'), the US Army's elite special operations aviation unit. So small it can land on a city rooftop or a ship's deck, it famously carried Delta Force operators on the external bench seats during the 1993 Battle of Mogadishu, as depicted in 'Black Hawk Down'.",
        recognitionFeatures: {
            rotors: "Five-blade main rotor. Conventional small tail rotor on right side. Very compact rotor disc.",
            engine: "Single Rolls-Royce 250-C30 turboshaft. Engine exhaust exits on the left side above and behind the cabin.",
            fuselage: "Tiny egg-shaped bubble canopy cabin seating 2 pilots side by side. Skid landing gear. External bench seats ('Little Bird benches') on each side can carry up to 3 operators per side.",
            tail: "Long, slender tail boom. Small fixed horizontal stabilizer with end plates near the tail rotor."
        },
        imageCredits: [
            "Photo: USASOC / U.S. Army / Public Domain",
            "Photo: Air Force Staff Sgt. Alexander Cook / U.S. Air Force / Public Domain"
        ]
    },
    {
        id: 162,
        name: "L129A1 Sharpshooter",
        type: "Sharpshooter Rifle",
        origin: "United States",
        coords: [41.6111, -90.5207],
        images: [
            "assets/L129A1.jpg",
            "assets/L129A1_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Stuart Hill/MOD / Open Government Licence version 1.0 (OGL v1.0)",
            "Photo: Stuart Hill/MOD / Open Government Licence v3.0"
        ],
        specs: { speed: "N/A", armament: "7.62x51mm NATO", effectiveRange: "800 m" },
        inService: 2009,
        users: ["United Kingdom"],
        status: "Active",
        fact: "The L129A1 is a 7.62mm Sharpshooter rifle procured by the British Army to engage targets beyond the effective range of the 5.56mm SA80. Manufactured by Lewis Machine & Tool (LMT) in the US as the LM308MWS, it was selected over the HK417 and FN SCAR-H for its superior accuracy. It features a monolithic upper receiver and a quick-change barrel system.",
        recognitionFeatures: {
            configuration: "AR-10-type semi-automatic sharpshooter rifle with a 16-inch barrel.",
            handguard: "Free-floating rail handguard with a bipod.",
            optics: "ACOG 6×48 sight with a red dot on top.",
            magazine: "20-round 7.62mm magazine."
        }
    },
    {
        id: 163,
        name: "Tupolev Tu-160 'Blackjack'",
        type: "Strategic Bomber",
        origin: "Soviet Union",
        coords: [51.4880, 46.2120],
        images: [
            "assets/TU160.jpg",
            "assets/TU160_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Alex Beltyukov / Wikimedia Commons / CC BY-SA 3.0",
            "Photo: Igor Bubin / Wikimedia Commons / CC BY-SA 3.0"
        ],
        specs: { speed: "2,220 km/h (Mach 2.05)", armament: "Kh-55 / Kh-101 Cruise Missiles", ferryRange: "12,300 km" },
        inService: 1987,
        users: ["Russia"],
        status: "Active",
        fact: "The Tupolev Tu-160 (NATO: Blackjack) is the largest and heaviest supersonic combat aircraft ever built, and the fastest bomber in service. Known to its pilots as the 'White Swan' due to its anti-flash white paint and graceful design, it features variable-sweep wings and can carry up to 40,000 kg of ordnance in two internal bays. It holds 44 world records for speed and altitude.",
        recognitionFeatures: {
            wings: "Variable-sweep wings (swing-wing). Long, tapered with blunt tips when extended. Swept back 65° for high speed.",
            engine: "Four large turbofan engines in two pods under the fixed wing roots. Rectangular intakes.",
            fuselage: "Massive, long tube-like fuselage with a pointed, slightly upturned nose. Blended wing-body design.",
            tail: "Large, swept-back vertical fin with a small bullet fairing. Cruciform tail with swept horizontal stabilizers mounted high on the fin."
        }
    },
    {
        id: 164,
        name: "Tupolev Tu-95 'Bear'",
        type: "Strategic Bomber",
        origin: "Soviet Union",
        coords: [51.4880, 46.2120],
        images: [
            "assets/TU95.jpg",
            "assets/TU95_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: RAF/MOD / Open Government Licence v2.0",
            "Photo: Ministry of Defence of the Russian Federation / Mil.ru / CC BY 4.0"
        ],
        specs: { speed: "925 km/h", armament: "Kh-55 / Kh-101 Cruise Missiles", ferryRange: "15,000 km" },
        inService: 1956,
        users: ["Russia"],
        status: "Active",
        fact: "The Tupolev Tu-95 (NATO: Bear) is a large, four-engine turboprop-powered strategic bomber and missile platform. First flown in 1952, it is the only propeller-driven strategic bomber still in operational use today. Its distinctive swept wings and contra-rotating propellers make it one of the loudest military aircraft in existence. It is expected to serve until at least 2040.",
        recognitionFeatures: {
            wings: "Swept-back wings (35° angle). High aspect ratio, mounted mid-fuselage. Four engine nacelles mounted on wings.",
            engine: "Four Kuznetsov NK-12 turboprops. Distinctive contra-rotating propellers (two props per engine spinning in opposite directions).",
            fuselage: "Long, slender tube-like fuselage. Pointed nose (often with refueling probe). Tail often features a gunner compartment.",
            tail: "Swept-back vertical fin. Swept-back horizontal stabilizers mounted on the fuselage tail cone."
        }
    },

    {
        id: 366,
        name: "WZ523",
        type: "APC",
        origin: "China",
        coords: [39.9042, 116.4074],
        images: [
            "assets/WZ523.jpg",
            "assets/WZ523_Bravo.jpg"
        ],
        specs: { speed: "85 km/h", armament: "12.7mm Heavy MG", operationalRange: "600 km" },
        inService: 1984,
        users: ["China", "Namibia", "Niger", "Gabon", "Ghana", "Chad", "Ethiopia", "Sudan"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6x6 wheeled configuration. Torsion bar suspension. Large gap between 2nd and 3rd wheel.",
            hull: "Boxy, boat-shaped hull with trim vane on front glacis for amphibious ops. Engine in center.",
            armament: "Typically a roof-mounted 12.7mm heavy machine gun (Type 54). Some variants have a small turret.",
            turret: "Small turret or cupola for MG. 2 observation ports on hull sides."
        },
        fact: "The WZ523 is fully amphibious, propelled by two waterjets at the rear. It was developed alongside the WZ551 but uses a truck chassis (Hanyang HY472) making it cheaper but less mobile off-road.",
        imageCredits: [
            "Namibian Army WZ523 APC",
            "Photo: Government of Ghana / Wikimedia Commons / CC0 1.0"
        ]
    },
    {
        id: 165,
        name: "Panzerhaubitze 2000",
        type: "Artillery",
        origin: "Germany",
        coords: [51.1657, 10.4515],
        images: [
            "assets/Panzerhaubitz_2000.jpg",
            "assets/Panzerhaubitz_2000_Bravo.jpg"
        ],
        imageCredits: [
            "Photo: Gerben van Es/Ministerie van Defensie / CC BY-SA 4.0",
            "Photo: A. Piladis, KAM / GFDL"
        ],
        specs: { speed: "67 km/h", armament: "155mm L52", maximumRange: "40 km" },
        inService: 1998,
        users: ["Germany", "Italy", "Netherlands", "Greece", "Lithuania", "Croatia", "Hungary", "Qatar", "Ukraine"],
        status: "Active",
        recognitionFeatures: {
            wheels: "7 road wheels per side with track return rollers. Drive sprocket at front.",
            hull: "Heavy, boxy hull. Driver's hatch on front right. Very noticeable travel lock for main gun on front glacis.",
            armament: "Distinctive 155mm L52 barrel with slotted muzzle brake and prominent bore evacuator.",
            turret: "Massive rear-mounted turret with sloped, wedge-like front and sides. Phased array radar for muzzle velocity measurement often visible above main gun."
        },
        fact: "The Panzerhaubitze 2000 (PzH 2000) is one of the most powerful conventional artillery systems deployed. It is capable of Multiple Rounds Simultaneous Impact (MRSI), automatically adjusting elevation between shots so up to five shells land on the target at the exact same moment. Dutch PzH 2000s saw extensive action in Afghanistan, proving highly effective in combat."
    },
    {
        id: 166,
        name: "M113 Armored Personnel Carrier",
        type: "APC",
        origin: "United States",
        coords: [38.8814, -77.0365],
        images: [
            "assets/M113.jpg",
            "assets/M113_Bravo.jpg"
        ],
        specs: { speed: "67 km/h", armament: "12.7mm M2 Browning", operationalRange: "480 km" },
        inService: 1960,
        users: ["United States", "Israel", "Australia", "Turkey", "Egypt", "Taiwan", "Greece", "South Korea", "Ukraine", "Afghanistan", "Argentina", "Bahrain", "Benin", "Bolivia", "Bosnia and Herzegovina", "Brazil", "Cambodia", "Canada", "Chile", "Colombia", "Cyprus", "Denmark", "Ecuador", "Germany", "Guatemala", "Indonesia", "Iran", "Iraq", "Jordan", "Kuwait", "Lebanon", "Lithuania", "Morocco", "North Macedonia", "Norway", "Pakistan", "Peru", "Philippines", "Poland", "Portugal", "Saudi Arabia", "Singapore", "Spain", "Sudan", "Switzerland", "Thailand", "Tunisia", "Uruguay", "Vietnam", "Yemen"],
        status: "Active",
        recognitionFeatures: {
            wheels: "5 road wheels per side. Drive sprocket at front, idler at rear. No track return rollers.",
            hull: "Distinctive boxy, rectangular aluminum hull. Flat, slightly sloped front glacis with trim vane. Large fold-down rear ramp.",
            armament: "Typically a single .50 cal (12.7mm) M2 Browning heavy machine gun exposed on roof.",
            turret: "No enclosed turret on base models. Commander's cupola features gun mount and vision blocks."
        },
        fact: "The M113 is one of the most widely used armored vehicles in history, with over 80,000 produced worldwide. Its lightweight aluminum hull makes it air-transportable and capable of amphibious operations. It earned the nickname 'Green Dragon' by the Viet Cong during the Vietnam War due to its ability to break through heavy jungle.",
        imageCredits: [
            "Photo: U.S. Army photo by Sgt. Spencer Rhodes / Public Domain",
            "Photo: 208th Kaišiadorys infantry company KASP (MoD Lithuania) / GFDL"
        ]
    },
    {
        id: 167,
        name: "BM-21 Grad",
        type: "Artillery",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        images: [
            "assets/BM21.jpg",
            "assets/BM21_Bravo.jpg"
        ],
        specs: { speed: "75 km/h", armament: "122mm 40-barrel MLRS", maximumRange: "20–40 km" },
        inService: 1963,
        users: ["Russia", "Ukraine", "Syria", "Egypt", "India", "Vietnam", "Afghanistan", "Algeria", "Angola", "Armenia", "Azerbaijan", "Bangladesh", "Belarus", "Bosnia and Herzegovina", "Botswana", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon", "Chad", "China", "Côte d'Ivoire", "Croatia", "Cuba", "Cyprus", "Democratic Republic of the Congo", "Ecuador", "Eritrea", "Ethiopia", "Finland", "Georgia", "Ghana", "Greece", "Iran", "Iraq", "Kazakhstan", "Kyrgyzstan", "Lebanon", "Mali", "Mauritania", "Mexico", "Mongolia", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nicaragua", "Nigeria", "North Korea", "North Macedonia", "Pakistan", "Peru", "Poland", "Republic of the Congo", "Romania", "Rwanda", "Senegal", "Slovakia", "Somalia", "South Sudan", "Sri Lanka", "Sudan", "Tajikistan", "Tanzania", "Thailand", "Togo", "Turkey", "Turkmenistan", "Uganda", "United Arab Emirates", "Uzbekistan", "Venezuela", "Zambia", "Zimbabwe"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Mounted on 6x6 truck chassis (typically Ural-375D or Ural-4320).",
            hull: "Standard military truck cab, engine at front. Launchers mounted on rear bed.",
            armament: "Massive rectangular bank of 40 launch tubes (4 rows of 10 tubes).",
            turret: "No turret. The entire tube bank swivels and elevates for launching."
        },
        fact: "The BM-21 'Grad' (Russian for Hail) is the world's most widely used multiple rocket launcher. A single battalion of 18 launchers can deliver 720 rockets in 20 seconds, devastating an area of several square kilometers. It serves as the benchmark for modern MLRS systems.",
        imageCredits: [
            "Photo: Robert Wray / CC BY-SA 3.0",
            "Photo: Maksym Kozlenko / CC BY-SA 4.0"
        ]
    },
    {
        id: 168,
        name: "Flakpanzer Gepard",
        type: "Air Defense System",
        origin: "West Germany",
        coords: [51.1657, 10.4515],
        images: [
            "assets/Gepard_1a2.jpg",
            "assets/Gepard_1a2_Bravo.jpg"
        ],
        specs: { speed: "65 km/h", armament: "2x 35mm Oerlikon KDA", effectiveRange: "5.5 km" },
        inService: 1976,
        users: ["Brazil", "Romania", "Ukraine"],
        status: "Active",
        recognitionFeatures: {
            wheels: "7 road wheels per side with track return rollers. Leopard 1 chassis.",
            hull: "Standard Leopard 1 tank hull design with exhaust grilles on rear sides.",
            armament: "Two very long 35mm autocannons mounted externally on the turret sides.",
            turret: "Large, boxy turret housing crew. Tracking radar dish on front, spinning surveillance radar on rear roof."
        },
        fact: "The Flakpanzer Gepard is an all-weather, self-propelled anti-aircraft gun based on the Leopard 1 tank chassis. Designed during the Cold War to protect armored columns from attack helicopters and low-flying jets, it gained massive modern prominence in Ukraine where it proved highly effective at shooting down loitering munitions and cruise missiles using minimal and inexpensive 35mm ammunition.",
        imageCredits: [
            "Photo: Hans-Hermann Bühling / CC BY-SA 3.0 Unported — image modified (symbol removed)",
            "Photo: Hans-Hermann Bühling / CC BY-SA 2.0 Germany — image modified (symbol removed)"
        ]
    },
    {
        id: 178,
        name: "FIM-92 Stinger",
        type: "Air Defense System",
        origin: "United States",
        coords: [39.8283, -98.5795],
        images: [
            "assets/FIM92_Stinger.jpg",
            "assets/FIM92_Stinger_Bravo.png"
        ],
        specs: { speed: "Mach 2.2", armament: "3 kg HE warhead", engagementRange: "4.8 km" },
        inService: 1981,
        users: ["United States", "Ukraine", "Taiwan", "Australia", "Denmark", "Egypt", "Finland", "France", "Germany", "Greece", "India", "Israel", "Italy", "Japan", "South Korea", "Netherlands", "Norway", "Pakistan", "Qatar", "Saudi Arabia", "Turkey", "United Kingdom"],
        status: "Active",
        recognitionFeatures: {
            design: "Shoulder-fired MANPADS with a distinctive box-like IFF antenna (the 'hockey puck' or folding grid) often attached to the launcher tube/gripstock.",
            tube: "Long cylindrical launch tube with a flared front end and a prominent gripstock assembly housing the battery/coolant unit (BCU) pointing downwards.",
            sight: "Optical sight assembly mounted on the left side of the launch tube."
        },
        fact: "The FIM-92 Stinger is a Man-Portable Air-Defense System (MANPADS) that relies on an infrared seeker to track and engage aircraft. It famously shifted the balance of power during the Soviet-Afghan War in the 1980s when supplied to the Mujahideen, and remains heavily used today, particularly in Ukraine.",
        imageCredits: [
            "Photo: STAFF SGT. George / Public Domain",
            "Photo: Maryu / Wikimedia Commons / CC BY-SA 3.0"
        ]
    },
    {
        id: 169,
        name: "Type 075 LHD",
        type: "Naval Vessel",
        origin: "China",
        coords: [31.2304, 121.4737],
        images: ["assets/Type_075_LHD.jpg", "assets/Type_075_LHD_Bravo.jpg"],
        specs: {
            speed: "23 knots (estimated)",
            armament: "2x H/PJ-14 30mm CIWS, 2x HHQ-10 SAM",
            operationalRange: "6,000 nautical miles (estimated)"
        },
        inService: 2021,
        users: ["China"],
        status: "Active",
        recognitionFeatures: {
            size: "Massive amphibious assault ship (~250m long, ~36m beam). Broad, flat silhouette sits very low in the water compared to aircraft carriers, with no pronounced raised bow.",
            masts: "Two enclosed mast towers with large flat-panel AESA radar arrays on all four faces. Forward mast is taller and positioned just ahead of the island; a smaller secondary mast sits aft.",
            armament: "Two H/PJ-11 11-barrel 30mm CIWS mounts (fore and aft of the island) and two HHQ-10 short-range SAM launchers on deck-edge sponsons. No large gun turrets or VLS cells.",
            superstructure: "Compact, boxy island superstructure set well to the starboard side and positioned aft of amidships — leaving the forward two-thirds of the flight deck completely clear.",
            hull: "Full-length flat flight deck with no ski-jump ramp. Squared-off transom stern with a large floodable well-deck gate for launching landing craft. Raked plumb bow with a slight knuckle at the waterline."
        },
        fact: "China's first domestically produced Landing Helicopter Dock, the Type 075 carries around 30 helicopters, has six deck landing spots and can land a full marine battalion by air and sea. Four were commissioned in just a few years, a pace that surprised Western naval analysts.",
        imageCredits: [
            { author: "迪圖春秋", source: "Wikimedia Commons", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Hainan_(31)_moored_at_China_Merchants_Wharf.jpg" },
            { author: "星海军事", source: "Wikimedia Commons", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Type_075.jpg" }
        ]
    },
    {
        id: 170,
        name: "Ohio-class SSBN",
        type: "Naval Vessel",
        origin: "United States",
        coords: [47.7423, -122.7275], // Naval Base Kitsap (Bangor)
        images: ["assets/Ohio_Class_SSBN.jpg"],
        specs: {
            speed: "20+ knots (submerged)",
            armament: "20x Trident II D5 SLBMs, 4x 533mm torpedo tubes",
            operationalRange: "Unlimited (nuclear)"
        },
        inService: 1981,
        users: ["United States"],
        status: "Active",
        recognitionFeatures: {
            size: "Extremely large nuclear submarine (170m length, 13m beam) with a long continuous flat 'turtleback' behind the sail.",
            masts: "Retractable sensor/periscope masts housed within the sail; rarely visible when surfaced for transit.",
            armament: "No visible surface armament. Two rows of 10 large missile hatches run flush along the turtleback behind the sail.",
            superstructure: "Relatively small, streamlined sail positioned far forward on the hull, featuring traditional sail-mounted diving planes.",
            hull: "Long cylindrical pressure hull with a rounded blunt bow and a single seven-bladed propeller at the tapered stern."
        },
        fact: "The largest submarines ever built for the U.S. Navy, the Ohio-class carries roughly half of all active U.S. strategic thermonuclear warheads. Because their nuclear reactors provide near-unlimited endurance, their patrol lengths are constrained only by the amount of food they can carry for the 155-man crew.",
        imageCredits: [
            { author: "U.S. Navy", source: "Wikimedia Commons", license: "Public Domain", url: "https://commons.wikimedia.org/wiki/File:USS_Maryland_(SSBN_738).jpg" }
        ]
    },
    {
        id: 171,
        name: "Astute-class Submarine",
        type: "Naval Vessel",
        origin: "United Kingdom",
        coords: [56.0664, -4.8197], // HMNB Clyde (Faslane)
        images: ["assets/Astute.jpg", "assets/Astute_Bravo.jpg"],
        specs: {
            speed: "30 knots (submerged) (estimated)",
            armament: "6x 533mm torpedo tubes (Spearfish, Tomahawk Block IV)",
            operationalRange: "Unlimited (nuclear)"
        },
        inService: 2010,
        users: ["United Kingdom"],
        status: "Active",
        recognitionFeatures: {
            size: "Large nuclear fleet submarine (97m length, 11m beam). Sleek profile that appears significantly more angled and angular than older cylindrical submarines.",
            masts: "Features two non-hull-penetrating optronic masts instead of traditional periscopes, housed within the sail.",
            armament: "Hidden internally. Six torpedo tubes located in the bow section.",
            superstructure: "Distinctively angled, stepped sail (fin) positioned forward of amidships. The sail flares out at the base where it meets the hull, giving it a unique chined appearance.",
            hull: "Stealthy, angular hull completely covered in over 39,000 anechoic acoustic tiles. The bow slopes down sharply, and the stern ends in a pump-jet propulsor rather than an exposed propeller."
        },
        fact: "The Astute-class is the largest and most advanced attack submarine ever built for the Royal Navy. Its Rolls-Royce PWR2 nuclear reactor never needs to be refueled over the submarine's 25-year lifespan, and it can manufacture its own oxygen and fresh water from the ocean, meaning it only needs to surface to resupply food.",
        imageCredits: [
            { author: "LA(Phot) Paul Halliwell/MOD", source: "Defence Imagery", license: "OGL v1.0", url: "https://commons.wikimedia.org/wiki/File:Royal_Navy_Submarine_HMS_Astute_Returns_to_HMNB_Clyde_MOD_45153736.jpg" },
            { author: "LA(Phot) Will Haigh", source: "Wikimedia Commons", license: "OGL v1.0", url: "https://commons.wikimedia.org/wiki/File:HMS_Ambush.jpg" }
        ]
    },
    {
        id: 172,
        name: "Arleigh Burke-class Destroyer",
        type: "Naval Vessel",
        origin: "United States",
        coords: [36.9389, -76.3242], // Naval Station Norfolk
        images: ["assets/Burke.jpg", "assets/Burke_Bravo.jpg"],
        specs: {
            speed: "30+ knots",
            armament: "90-96x Mk 41 VLS cells, 1x 5-inch Mk 45 gun, CIWS",
            operationalRange: "4,400 nautical miles"
        },
        inService: 1991,
        users: ["United States"],
        status: "Active",
        recognitionFeatures: {
            size: "Medium-to-large surface combatant (154m length, 18m beam). Broad-shouldered hull designed for stability rather than just speed.",
            masts: "Considerably angled, swept-back tripod mainmast. To reduce its radar signature, the mast is enclosed rather than leaving the lattice framework exposed.",
            armament: "Prominent 5-inch Mk 45 deck gun on the bow. Flush Mk 41 VLS cells built into the deck forward of the bridge and aft of the superstructure.",
            superstructure: "Stealth-influenced 'faceted' superstructure built with raked, angled surfaces rather than vertical bulkheads. Mounts four large, flat octagonal SPY-1 radar arrays.",
            hull: "Steel hull and superstructure (rather than aluminum) with angled sides. Has a raised bow that flares outward vigorously, and a flight deck at the stern."
        },
        fact: "The Arleigh Burke-class is the longest-running destroyer production program in U.S. Navy history. They are built around the Aegis Combat System, first fielded on the Ticonderoga-class cruisers, and were designed to defeat massed Soviet anti-ship missile raids during the Cold War.",
        imageCredits: [
            { author: "U.S. Navy photo by Journalist 2nd Class Patrick Reilly", source: "Navy.mil", license: "Public Domain", url: "http://www.navy.mil/view_image.asp?id=5114" },
            { author: "MC2 James R. Evans/U.S. Navy", source: "Wikimedia Commons", license: "Public Domain", url: "https://commons.wikimedia.org/wiki/File:Flickr_-_Official_U.S._Navy_Imagery_-_The_Arleigh_Burke-class_guided-missile_destroyer_USS_Momsen_(DDG_92)_arrives_alongside_the_Nimitz-class_aircraft_carrier_USS_Carl_Vinson_(CVN_70).jpg" }
        ]
    },
    {
        id: 173,
        name: "Type 052D Destroyer",
        type: "Naval Vessel",
        origin: "China",
        coords: [18.2255, 109.5212], // Yulin Naval Base, Hainan
        images: ["assets/Type052D.jpg", "assets/Type052D_Bravo.jpg"],
        specs: {
            speed: "30 knots",
            armament: "64x universal VLS cells, 1x 130mm gun, CIWS",
            operationalRange: "4,500 nautical miles (estimated)"
        },
        inService: 2014,
        users: ["China"],
        status: "Active",
        recognitionFeatures: {
            size: "Medium-to-large guided missile destroyer (157-161m length, 17-18m beam). Sleek profile compared to older Chinese combatants.",
            masts: "Large enclosed, radar-absorbent mainmast sitting directly above the bridge. A shorter, secondary structural mast sits further aft near the funnel.",
            armament: "A very large, stealthy-cupola 130mm main gun dominates the bow. Type 730/1130 CIWS is mounted atop the bridge, and an HHQ-10 missile CIWS is mounted atop the aft hangar.",
            superstructure: "Stealthy, angled forward superstructure housing four flat-panel Type 346A active electronically scanned array (AESA) radars, similar to the US Aegis system.",
            hull: "Flush deck design transitioning to a lowered helicopter flight deck at the aft extreme. No stepped forecastle."
        },
        fact: "Nicknamed the 'Chinese Aegis', the Type 052D is a modern, mass-produced multi-role surface combatant. It's the first Chinese destroyer to adopt a universal, canister-based Vertical Launch System (VLS) instead of dedicated launch systems for different missile types.",
        imageCredits: [
            { author: "Bestalex", source: "Wikimedia Commons", license: "CC BY-SA 4.0", modified: "image modified (flags removed)", url: "https://commons.wikimedia.org/wiki/File:Type-052D_destroyer_Jiaozuo_%E7%84%A6%E4%BD%9C_(163)_during_a_visit_to_Saint_Petersburg,_Russia_(July_26,_2024).jpg" },
            { author: "日本防衛省・統合幕僚監部", source: "Wikimedia Commons", license: "CC BY 4.0", url: "https://www.mod.go.jp/js/Press/press2019/press_pdf/p20190726_03.pdf" }
        ]
    },
    {
        id: 174,
        name: "Slava-class Cruiser",
        type: "Naval Vessel",
        origin: "Soviet Union",
        coords: [69.0689, 33.4162], // Severomorsk Naval Base
        images: ["assets/Slava.jpg", "assets/Slava_Bravo.jpg"],
        specs: {
            speed: "32 knots",
            armament: "16x P-1000 Vulkan ASMs, 64x S-300F SAMs, Twin 130mm gun",
            operationalRange: "6,800 nautical miles"
        },
        inService: 1982,
        users: ["Russia"],
        status: "Active",
        recognitionFeatures: {
            size: "Large guided missile cruiser (186m length, 21m beam). Characterized by a very long, heavily customized forward deck.",
            masts: "Features a massive pyramidal forward mast overloaded with raked sensor arrays and EW antennas, and a secondary mast midships.",
            armament: "Twin 130mm gun turret on the bow. The most striking feature is the eight massive twin-tube launch canisters (16 total) for P-1000 Vulkan anti-ship missiles flanking the forward superstructure.",
            superstructure: "Blocky, tiered forward superstructure. A large standalone structure aft houses the massive spherical 'Top Dome' radar (for S-300F missile guidance).",
            hull: "Long stepped hull with a noticeably raised forecastle (front deck). Features a helicopter flight deck at the very rear, below the level of the main deck."
        },
        fact: "The Slava-class (Project 1164 Atlant) was designed as a highly-armed, conventionally powered, and less expensive alternative to the massive Kirov-class nuclear battlecruisers. The lead ship of the class, Moskva, served as the flagship of the Russian Black Sea Fleet until it was sunk by Ukrainian Neptune missiles in April 2022.",
        imageCredits: [
            { author: "George Chernilevsky", source: "Wikimedia Commons", license: "Public Domain", url: "https://commons.wikimedia.org/wiki/File:Project_1164_Moskva_2009_G1.jpg" },
            { author: "LPHOT SEELEY/MOD", source: "Defence Imagery", license: "OGL v1.0", url: "https://commons.wikimedia.org/wiki/File:Russian_cruiser_Marshal_Ustinov_MOD_45164875.jpg" }
        ]
    },
    {
        id: 175,
        name: "Visby-class Corvette",
        type: "Naval Vessel",
        origin: "Sweden",
        coords: [56.1033, 15.5866], // Karlskrona Naval Base
        images: ["assets/Visby.jpg", "assets/Visby_Bravo.jpg"],
        specs: {
            speed: "35+ knots",
            armament: "1x 57mm Bofors gun, 8x RBS15 ASMs, 4x 400mm torpedoes",
            operationalRange: "2,500 nautical miles"
        },
        inService: 2009,
        users: ["Sweden"],
        status: "Active",
        recognitionFeatures: {
            size: "Small-to-medium coastal corvette (73m length, 10m beam). Extreme geometric stealth profile with almost no exposed equipment.",
            masts: "A single, highly integrated enclosed pyramidal 'stealth mast' housing all radar and communication systems. No exposed lattice wiring or spinning arrays.",
            armament: "The 57mm Bofors main gun rests inside a stealthy, multi-faceted cupola whose barrel can literally fold away and hide inside the turret when not firing to reduce radar signature. Anti-ship missiles and torpedoes are hidden entirely within the hull.",
            superstructure: "A single, sloping continuous block that blends seamlessly into the hull. Features heavily raked, flat surfaces designed to deflect radar waves.",
            hull: "Extremely angular, multi-faceted hull with a pointed bow and a flat, flush flight deck at the stern. Exhaust is expelled underwater at the stern rather than through traditional funnels."
        },
        fact: "The Visby class was one of the first warships designed from the keel up for stealth. Its hull is constructed almost entirely from a carbon-fiber-reinforced plastic sandwich, making it almost non-magnetic, highly shock-resistant, and roughly 50% lighter than equivalent steel.",
        imageCredits: [
            { author: "Mark Harkin", source: "Wikimedia Commons", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:K31_HSwMS_Visby_(8643086211).jpg" },
            { author: "Einarspetz", source: "Wikimedia Commons", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Helsingb_(2).JPG" }
        ]
    },
    {
        id: 200,
        name: "ZTL-11",
        type: "Tank Destroyer",
        origin: "China",
        coords: [35.8617, 104.1954],
        image: "assets/ZTL11.jpg",
        specs: { speed: "100 km/h", armament: "105mm ZPL-98A rifled gun", operationalRange: "800 km" },
        inService: 2011,
        inServiceEstimated: true,
        users: ["China", "Nigeria"],
        status: "Active",
        recognitionFeatures: {
            wheels: "8x8, with four large, evenly spaced wheels per side.",
            hull: "Boat-shaped amphibious Type 08 hull with a wide, flat front and a trim vane folded on the nose.",
            armament: "Long 105mm rifled gun, often with a muzzle cover, plus a coaxial machine gun and a 12.7mm machine gun on the roof.",
            turret: "Large, angular turret set towards the rear of the hull, with clusters of smoke-grenade launchers on each side."
        },
        fact: "The ZTL-11 is the assault-gun version of China's Type 08 8x8 family, and its turret is based on the Type 05 amphibious light tank. Its 105mm gun can fire laser-guided anti-tank missiles as well as shells. Around 1,250 serve with China's army and marines, and Nigeria operates the export version, the ST1.",
        imageCredit: "Photo: Tyg728 / Wikimedia Commons / CC BY-SA 4.0 — image modified (cropped, symbols removed)"
    },
    {
        id: 201,
        name: "LAV VI",
        type: "IFV",
        origin: "Canada",
        coords: [45.4215, -75.6972],
        image: "assets/Lav6.jpg",
        specs: { speed: "100 km/h", armament: "25mm M242 Bushmaster", operationalRange: "600 km" },
        inService: 2016,
        users: ["Canada", "Saudi Arabia", "Ukraine"],
        status: "Active",
        recognitionFeatures: {
            wheels: "8x8 wheeled chassis with noticeable wheel hubs. Upgraded, heavy-duty suspension.",
            hull: "Double-V hull (DVH) for improved mine protection. Noticeably bulkier and higher profile than earlier LAVs due to heavy add-on armor.",
            armament: "25mm Bushmaster chain gun mounted in a two-man turret.",
            turret: "Sloped, angular turret with thermal sights, laser warning receivers, and smoke grenade dischargers."
        },
        fact: "The LAV VI (LAV 6) is a heavily upgraded version of the LAV III, developed in response to Canadian military experiences in Afghanistan. Its Double-V Hull (DVH) provides significantly improved protection against improvised explosive devices (IEDs) and landmines.",
        imageCredit: "Photo: Amqui / Wikimedia Commons / CC BY-SA 4.0 — image modified (number plate blurred)"
    },
    {
        id: 202,
        name: "GQL-111",
        type: "Combat Engineer Vehicle",
        origin: "China",
        coords: [35.8617, 104.1954],
        image: "assets/GQL111.jpg",
        specs: { speed: "90 km/h (estimated)", armament: "None", operationalRange: "800 km (estimated)" },
        inService: 2005,
        users: ["China"],
        status: "Active",
        recognitionFeatures: {
            wheels: "8x8 heavy truck chassis, typically with large off-road tires.",
            hull: "Standard forward cab configuration with a massive folding bridge payload carried on the rear flatbed.",
            armament: "None. A hydraulic scissors mechanism at the rear unfolds the bridge section.",
            turret: "No turret. The foldable bridge span rests flat and extends over the cab during transport."
        },
        fact: "The GQL-111 is a Chinese truck-mounted scissors-type heavy mechanized bridge system designed to quickly span rivers and anti-tank ditches. A single vehicle lays one bridge segment within minutes, and multiple segments can be connected for wider crossings.",
        imageCredit: "Photo: Bryan L. Castro / Wikimedia Commons / CC BY-SA 4.0"
    },
    {
        id: 203,
        name: "Pilatus PC-21",
        type: "Trainer Aircraft",
        origin: "Switzerland",
        coords: [46.8182, 8.2275],
        image: "assets/PC_21.jpg",
        specs: { speed: "685 km/h (370 kn)", armament: "Optional: up to 1,150 kg on 5 hardpoints (gun pods, rockets, light bombs)", range: "1,330 km" },
        inService: 2008,
        users: ["Switzerland", "Singapore", "United Arab Emirates", "Qatar", "Saudi Arabia", "Australia", "Spain", "France", "Jordan", "Canada", "United Kingdom"],
        status: "Active",
        recognitionFeatures: {
            wings: "Low-mounted, gently swept monoplane wings with distinctive downturned winglets at the tips. Clean, fighter-like planform.",
            engine: "Single Pratt & Whitney Canada PT6A-68B turboprop driving an unmistakable 5-blade scimitar-shaped graphite propeller behind a large pointed spinner.",
            fuselage: "Tandem stepped cockpit — the rear instructor seat is raised noticeably above the front student seat — under a large one-piece bubble canopy. Sharply pointed nose.",
            tail: "Single swept vertical stabiliser with a small ventral fin beneath the rear fuselage; low-set tailplane."
        },
        fact: "Despite being a propeller aircraft, the PC-21 is so advanced it lets air forces shift a large slice of fast-jet training off expensive fighters and onto the turboprop. Its glass cockpit can simulate radar, weapons, and even mid-air refuelling on the displays, and an automatic power-management system gives it near-jet handling — it can sustain +8/-4 g and out-accelerate some early jet trainers. Switzerland, France, and the RAAF all run their entire advanced pilot pipelines on it.",
        imageCredit: "Photo: Daniel Baumgartner / Wikimedia Commons / CC BY-SA 2.5 — image modified (background removed)"
    },
    {
        id: 204,
        name: "SAR 21 MMS",
        type: "Assault Rifle",
        origin: "Singapore",
        coords: [1.3521, 103.8198],
        image: "assets/SAR_21_MMS.jpg",
        specs: { speed: "450–650 rounds/min", armament: "5.56x45mm NATO", effectiveRange: "460 m" },
        inService: 1999,
        users: ["Singapore", "Brunei", "Botswana", "Indonesia", "Morocco", "Peru", "Thailand", "Sri Lanka"],
        status: "Active",
        recognitionFeatures: {
            configuration: "Compact bullpup layout — magazine and action sit well behind the trigger/pistol grip, packing a full-length barrel into a short overall length.",
            handguard: "Distinctive smooth, rounded one-piece polymer shell, usually black, with an integral vertical fore-grip moulded beneath the handguard.",
            optics: "The MMS (Multi-Mission System) variant carries a full-length Picatinny top rail for modular optics, replacing the standard SAR 21's fixed integrated 1.5x scope.",
            magazine: "Standard translucent STANAG-pattern 30-round magazine inserted at the rear, behind the pistol grip."
        },
        fact: "Because a bullpup puts the chamber right beside the firer's cheek, ST Kinetics built an internal Kevlar cheek-plate into the SAR 21's receiver — a safety feature designed to shield the shooter's face if a cartridge ruptures. It was Singapore's first indigenously designed service rifle, replacing the licence-built M16S1 in 1999, and the standard model was unusual for shipping with an integrated optical scope as standard rather than iron sights.",
        imageCredit: "Photo: Mztourist / Wikimedia Commons / CC BY-SA 4.0"
    },
    {
        id: 205,
        name: "Naval Strike Missile (NSM)",
        type: "Anti-Ship Missile",
        origin: "Norway",
        coords: [59.9139, 10.7522],
        images: [
            "assets/NSM.jpg",
            "assets/NSM_Bravo.jpg"
        ],
        specs: { speed: "High subsonic (Mach 0.93)", armament: "125 kg HE blast-fragmentation", maximumRange: "185+ km" },
        inService: 2012,
        users: ["Norway", "Poland", "United States", "Australia", "Netherlands", "United Kingdom"],
        status: "Active",
        recognitionFeatures: {
            body: "Slender, faceted composite airframe with a chined, trapezoidal cross-section designed to minimise radar signature — a clearly stealthy shape rather than a simple tube.",
            wings: "Pop-out mid-body wings and rear tail fins that deploy after launch; these fold flush inside the storage/launch canister.",
            seeker: "Blunt, faceted nose housing a passive imaging infrared (IIR) seeker — it carries no emitting radar, making it hard to detect or jam.",
            propulsion: "Turbojet sustainer for the cruise phase with a jettisonable solid-rocket booster at the tail for launch."
        },
        fact: "Unlike most anti-ship missiles, the NSM uses a passive imaging-infrared seeker with onboard target recognition instead of an active radar — so it emits nothing to warn or jam, and can autonomously pick a specific aim point on a chosen ship. Fully sea-skimming, it can also fly terrain-following profiles over land and weave through littoral/island clutter, throwing random evasive manoeuvres in the terminal dive. Its air-launched derivative, the Joint Strike Missile (JSM), is the only anti-ship missile designed to fit inside the F-35's internal weapons bay.",
        imageCredits: [
            "Photo: Peterdx / Wikimedia Commons / Public Domain",
            "Photo: Peterdx / Wikimedia Commons / Public Domain"
        ]
    },
    {
        id: 206,
        name: "NORA B-52 M15",
        type: "Artillery",
        origin: "Serbia",
        coords: [44.7866, 20.4489],
        images: [
            "assets/NORA_B52.jpg",
            "assets/NORA_B52_Bravo.jpg"
        ],
        specs: { speed: "90 km/h", armament: "155mm L/52 gun-howitzer", maximumRange: "41 km (54+ km rocket-assisted)" },
        inService: 2015,
        users: ["Serbia", "Bangladesh", "Myanmar", "Cyprus", "Kenya", "Azerbaijan"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Mounted on a high-mobility 8×8 wheeled truck chassis with large off-road tyres — a wheeled gun-truck, not a tracked vehicle. Hydraulic stabiliser spades drop at the rear to brace the platform before firing.",
            hull: "Forward boxy armoured crew cab sitting over the engine, with a long flat load bed behind carrying the fully-enclosed gun module and ammunition stowage.",
            armament: "Very long 155mm/52-calibre ordnance with a large multi-baffle muzzle brake; in travel order the barrel is clamped high and pointing rearward over the back axles.",
            turret: "Distinctive of the M15: a large, fully-armoured and climate-controlled automated gun module at the rear with an onboard autoloader, so the crew operates the howitzer without ever leaving cover."
        },
        fact: "Built by Yugoimport SDPR, the NORA B-52 series is described by Serbia as one of the most successful products of its defence industry. The M15 is its top-end fully-automated variant: an onboard autoloader and armoured rear gun module let a small crew fight entirely from under cover, and it can unlimber, fire and 'shoot-and-scoot' away in about 60 seconds to escape counter-battery fire. The 52-calibre barrel reaches roughly 41 km with extended-range rounds and over 54 km with rocket-assisted projectiles, and can fire a multiple-rounds-simultaneous-impact (MRSI) burst so several shells from one vehicle strike the target at the same moment.",
        imageCredits: [
            "Photo: Serbian Ministry of Defence / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Srđan Popović / Wikimedia Commons / CC BY-SA 4.0"
        ]
    },
    {
        id: 207,
        name: "Zastava M21 C",
        type: "Assault Rifle",
        origin: "Serbia",
        coords: [44.0165, 20.9114],
        image: "assets/Zastava_M21_C.jpg",
        specs: { speed: "680 rounds/min", armament: "5.56x45mm NATO", effectiveRange: "450 m (600 m with optics)" },
        inService: 2004,
        users: ["Serbia", "Azerbaijan", "Bosnia and Herzegovina", "Cameroon", "Iraq", "Lebanon", "North Macedonia", "Peru"],
        status: "Active",
        recognitionFeatures: {
            configuration: "Modernised Kalashnikov-pattern layout — long-stroke gas piston above the barrel, pistol grip, magazine ahead of the trigger. The 'C' is the compact carbine: a shortened barrel and a side-folding skeleton stock for a much smaller package than the standard M21.",
            handguard: "Ribbed polymer fore-end over a short barrel, with a sloped AK-style gas block and front sight base, and the gas tube running above the barrel.",
            optics: "Flat-top receiver with an integral Picatinny rail for optics (plus folding back-up iron sights) — a Western-style mounting that replaces the AK's traditional rear-sight notch.",
            magazine: "Curved 30-round 5.56mm magazine in Zastava's own proprietary waffle-ribbed pattern; it is NOT interchangeable with STANAG/M16 magazines."
        },
        fact: "The Zastava M21 was Serbia's first standard-issue rifle chambered in 5.56×45mm NATO, replacing the 7.62×39mm M70 (a Yugoslav AK derivative) as part of Serbia's shift toward NATO-standard ammunition. It keeps the rugged Kalashnikov long-stroke gas-piston action but adds a flat-top optics rail and modern furniture. The 'C' carbine variant pairs a shortened barrel with a side-folding skeleton stock, making it the compact version intended for vehicle crews, paratroopers and special units.",
        imageCredit: "Photo: Slatibarfast / Wikimedia Commons / CC BY-SA 3.0 Unported"
    },
    {
        id: 208,
        name: "Zuzana 2",
        type: "Artillery",
        origin: "Slovakia",
        coords: [48.1486, 17.1077],
        image: "assets/Zuzana_2.jpg",
        specs: { speed: "90 km/h", armament: "155mm L/52 gun-howitzer", maximumRange: "41 km" },
        inService: 2021,
        users: ["Slovakia", "Ukraine", "Cyprus"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Carried on a high-mobility Tatra 8×8 wheeled chassis with large off-road tyres and a central rear stabiliser — a wheeled gun system rather than a tracked one.",
            hull: "Forward boxy armoured crew cab over the engine, with the large rotating turret assembly mounted on the rear of the chassis.",
            armament: "Long 155mm/52-calibre ordnance with a muzzle brake, carried in an open external cradle that sits in the gap between the two halves of the turret rather than inside an enclosed mantlet.",
            turret: "Unmistakable split twin-box turret — two separate armoured compartments with the gun cradle and autoloader exposed in the gap between them. This distinctive layout is the signature of the Slovak Zuzana/DANA family."
        },
        fact: "The Zuzana 2 is a Slovak 155mm/52-calibre NATO-standard self-propelled howitzer built by Konštrukta Defence, developed from the earlier 45-calibre Zuzana and the Soviet-era DANA. Its hallmark is the unusual split turret with the gun and autoloader mounted externally in the gap between two crew/equipment boxes. Fully automated loading lets it fire around 5–6 rounds a minute and 'shoot-and-scoot' before counter-battery fire arrives, reaching roughly 41 km with extended-range ammunition. Slovakia supplied Zuzana 2 systems to Ukraine, where they have been used in combat.",
        imageCredit: "Photo: Pfc. Jacob Bradford / U.S. Army / Public Domain"
    },
    {
        id: 209,
        name: "VHS",
        type: "Assault Rifle",
        origin: "Croatia",
        coords: [45.8150, 15.9819],
        image: "assets/VHS_2.jpg",
        specs: { speed: "750–860 rounds/min", armament: "5.56x45mm NATO", effectiveRange: "500 m" },
        inService: 2009,
        users: ["Croatia", "Albania", "Bosnia and Herzegovina", "Cameroon", "Iraq", "Togo"],
        status: "Active",
        recognitionFeatures: {
            configuration: "Compact bullpup layout — the magazine and action sit behind the trigger/pistol grip, packing a full-length barrel into a short overall length. Smooth, rounded one-piece polymer shell with clean lines, often likened to the French FAMAS.",
            handguard: "Integral polymer fore-end moulded into the one-piece shell with a forward finger-stop, giving a clean, slab-sided profile with few external attachments.",
            optics: "The long 'D' variant carries a raised carry-handle with an integrated optical sight built into it; the short 'K' carbine omits it for a low-profile receiver.",
            magazine: "Standard translucent STANAG-pattern 30-round magazine — interchangeable with NATO/M16 magazines, unlike several other national service rifles."
        },
        fact: "The VHS is a Croatian bullpup assault rifle made by HS Produkt — the same company behind the HS2000 pistol, sold worldwide as the Springfield Armory XD. Croatia's indigenous standard service rifle, it comes in a long 'D' version with an integrated carry-handle optic and a short 'K' carbine. Its smooth, rounded polymer shell gives it a strong family resemblance to the French FAMAS, and unlike many national designs it feeds from common STANAG magazines. The improved second-generation VHS-2 later refined the design with ambidextrous controls and added rails.",
        imageCredit: "Photo: U.S. Army Europe Images / Flickr / CC BY 2.0"
    },
    {
        id: 210,
        name: "NIMR Ajban",
        type: "Patrol Vehicle",
        origin: "United Arab Emirates",
        coords: [24.4539, 54.3773],
        image: "assets/Nimr_ajban.jpg",
        specs: { speed: "110 km/h", armament: "7.62mm / 12.7mm machine gun (roof mount)", operationalRange: "700 km" },
        inService: 2013,
        users: ["United Arab Emirates", "Jordan", "Lebanon", "Algeria"],
        status: "Active",
        recognitionFeatures: {
            wheels: "4×4 layout on four large off-road run-flat tyres with deep tread and pronounced ground clearance; squared, angular wheel arches cut into the bodywork.",
            hull: "Highly faceted, slab-sided monocoque protected hull — a sharply sloped, angular bonnet with a row of horizontal louvre vents, a near-vertical faceted radiator grille and flat windscreen, sitting on a blast-protected V-hull on the armoured variants.",
            armament: "Light-vehicle armament only — a roof ring mount or remote weapon station for a pintle-mounted 7.62mm or 12.7mm machine gun; the patrol/internal-security variant is frequently fielded unarmed.",
            turret: "No turret — a circular open roof hatch/weapon ring (or low-profile RWS) above the crew compartment rather than an enclosed gun turret."
        },
        fact: "The NIMR Ajban is a 4×4 light protected patrol and tactical vehicle built by NIMR Automotive, the Abu Dhabi-based vehicle arm of the UAE's EDGE Group — making it one of the few armoured vehicles in service designed and produced in the Gulf rather than the usual US/European/Russian suppliers. The Ajban 440A is the protected internal-security member of a modular family that shares a common chassis across patrol, command, ambulance and weapons-carrier roles. Built around a V-shaped hull for mine and IED protection, run-flat tyres and a gross weight of around 10–12.5 tonnes, it forms the backbone of UAE land forces and has been exported across the Middle East and North Africa.",
        imageCredit: "Photo: AboJasam909 / Wikimedia Commons / CC0 1.0 Public Domain"
    },
    {
        id: 315,
        name: "GAZ Tigr",
        type: "Patrol Vehicle",
        origin: "Russia",
        coords: [55.7558, 37.6173],
        images: [
            "assets/Gaz_tigr.jpg",
            "assets/Gaz_tigr_bravo.jpg"
        ],
        specs: { speed: "140 km/h", armament: "12.7mm Kord / 7.62mm PKP / 30mm AGS-17 (roof mount)", operationalRange: "1,000 km" },
        inService: 2005,
        users: ["Russia", "Belarus", "Armenia", "Kazakhstan", "Uruguay", "Algeria", "Chad", "Kyrgyzstan", "Mongolia", "Nicaragua", "Tajikistan", "Uzbekistan"],
        status: "Active",
        recognitionFeatures: {
            wheels: "4×4 on four very large, widely spaced off-road tyres with chunky tread and central tyre inflation; tall ground clearance and big, squared-off wheel arches give it a high, planted stance.",
            hull: "Boxy, slab-sided armoured body like an oversized Humvee — a long, flat, gently sloping bonnet with a raised centre bulge, a two-pane flat upright windscreen, small square side windows with firing ports, and a tubular bull-bar wrapped around the twin-slatted grille and round headlights.",
            armament: "Light-vehicle armament only — a roof ring or shielded pintle mount carrying a 12.7mm Kord or 7.62mm PKP machine gun, or a 30mm AGS-17 grenade launcher; specialist variants carry a remote weapon station or a pop-up Kornet anti-tank missile launcher.",
            turret: "No turret — a circular roof hatch with an open, box-shielded gun mount; roof-mounted smoke-grenade dischargers and a spotlight are often visible on the flat roof edges."
        },
        fact: "The GAZ Tigr (GAZ-2330) is Russia's answer to the Humvee — a 4×4 light armoured multi-role vehicle built at the Arzamas Machine-Building Plant, with pilot production starting in 2004 and Russian Army service from 2006. Its design traces back to a late-1990s GAZ project for a UAE customer, an early prototype that later fed into the UAE's own NIMR vehicle family. Around 7 tonnes in armoured form, it can hit 140 km/h on the road and cover about 1,000 km on a tank of fuel, and it has been built in dozens of variants, from police patrol and command vehicles to the Kornet-D tank hunter and the improved Tigr-M with a domestic YaMZ diesel engine.",
        imageCredits: [
            "Photo: Srđan Popović / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Srđan Popović / Wikimedia Commons / CC BY-SA 4.0 — image modified (cropped)"
        ]
    },
    {
        id: 316,
        name: "Dongfeng EQ2050 (Mengshi)",
        type: "Light Utility Vehicle",
        origin: "China",
        coords: [35.8617, 104.1954],
        images: [
            "assets/Dongfeng_EQ2050.jpg",
            "assets/Dongfeng_EQ2050_Bravo.jpg"
        ],
        specs: { speed: "130 km/h", armament: "12.7mm HMG / HJ-8 or HJ-9 ATGM (variant dependent)", operationalRange: "600 km" },
        inService: 2007,
        users: ["China", "Bangladesh", "Belarus", "Cambodia", "Cuba", "Gabon", "Laos", "Mali", "Venezuela", "Vietnam", "Zimbabwe"],
        status: "Active",
        recognitionFeatures: {
            wheels: "4×4 on four large, widely spaced off-road tyres with independent suspension. It is wide and low like a Humvee, with big wheel arches pushed out to the corners.",
            hull: "Wide, low Humvee-style body with a broad, flat bonnet that has a raised louvred vent panel. The front is distinctive: a mesh grille with the Dongfeng badge and the characters 猛士, rectangular headlight clusters in square dark housings on either side, a tubular bull-bar, and a winch bumper below. Variants range from open-top with a folding windscreen frame to fully enclosed hardtops.",
            armament: "Light-vehicle armament only: a roof or pintle mount for a 12.7mm heavy machine gun or grenade launcher. Anti-tank variants carry HJ-8 or HJ-9 'Red Arrow' missile launchers in the rear bay, and many are fielded unarmed as troop or command carriers.",
            turret: "No turret. Armed versions use an open roof ring or rear-bed weapon mount instead."
        },
        fact: "The Dongfeng EQ2050, nicknamed 'Mengshi' (猛士, 'Brave Warrior'), is China's answer to the Humvee. It was built by Dongfeng Motor in Shiyan, Hubei, and drew so heavily on the AM General Hummer H1 that early vehicles used imported H1 parts alongside a Dongfeng-Cummins diesel engine. Entering PLA service in the late 2000s, it became the army's standard light tactical vehicle in roles ranging from troop carrier and command car to anti-tank missile and rocket-launcher platforms. A civilian 'Mengshi' SUV was later sold in China, and the original design has gradually given way to the newer, more indigenous Mengshi CSK family.",
        imageCredits: [
            "Photo: Boris van Hoytema / Wikimedia Commons / CC BY 2.0 — image modified (cropped)",
            "Photo: Shadman Samee / Wikimedia Commons / CC BY-SA 2.0 — image modified (cropped)"
        ]
    },
    {
        id: 317,
        name: "VAB",
        type: "APC",
        origin: "France",
        coords: [46.2276, 2.2137],
        images: [
            "assets/vab.jpg",
            "assets/vab_bravo.jpg"
        ],
        specs: { speed: "110 km/h", armament: "12.7mm M2 / 7.62mm machine gun (roof mount)", operationalRange: "1,200 km" },
        inService: 1979,
        users: ["France", "Morocco", "Lebanon", "United Arab Emirates", "Cyprus", "Côte d'Ivoire", "Ukraine", "Kuwait", "Oman", "Saudi Arabia", "Indonesia", "Gabon", "Tunisia", "Chad", "Central African Republic", "Benin", "Brunei"],
        status: "Active",
        recognitionFeatures: {
            wheels: "4×4 (some variants 6×6) on four large, evenly spaced road wheels with a long gap between the axles. Wheel arches are cut squarely into the slab hull sides, and there are no side skirts.",
            hull: "Tall, boxy, flat-sided hull with a sharply pointed, boat-like wedge nose for swimming. A large two-pane windscreen for the driver and commander sits high at the front and is protected by armoured shutters that hinge up like visors. The engine sits behind the cab, and there are big twin doors at the rear.",
            armament: "Light armament only: a roof-mounted cupola or ring with a 12.7mm M2 heavy machine gun or a 7.62mm machine gun, often with a small gun shield. Later VAB Mk3s and upgraded vehicles may carry a remote weapon station instead.",
            turret: "No turret on the troop-carrier version, just a raised roof hatch and weapon cupola just behind the windscreen. Specialist variants have mounted 20mm turrets, mortars or missile launchers."
        },
        fact: "The VAB (Véhicule de l'Avant Blindé, 'front armoured vehicle') has been the workhorse of the French Army since 1979, with around 5,000 built by Renault, now Arquus, in more than 30 versions. These include ambulances, command posts, mortar carriers, anti-tank missile launchers and electronic-warfare vehicles. It is fully amphibious, driven through the water by two rear waterjets, and has served on nearly every French operation from Lebanon and the Balkans to Afghanistan and the Sahel. France donated retired VABs to Ukraine from 2022, where they have been fitted with anti-drone cages and jammers, a sign of how far the 1970s design has had to adapt to modern warfare.",
        imageCredits: [
            "Photo: ArmyInform / Ministry of Defence of Ukraine / CC BY 4.0 — image modified (cropped)",
            "Photo: General Staff of the Armed Forces of Ukraine / Wikimedia Commons / CC BY 4.0 — image modified (cropped)"
        ]
    },
    {
        id: 211,
        name: "Milkor MGL",
        type: "Grenade Launcher",
        origin: "South Africa",
        coords: [-25.7479, 28.2293],
        image: "assets/MGL.jpg",
        specs: { speed: "N/A", armament: "40×46mm grenade (6-round cylinder)", effectiveRange: "400 m" },
        inService: 1983,
        users: ["South Africa", "United States", "India", "Azerbaijan", "Bangladesh", "Brazil", "Czech Republic", "Denmark", "Georgia", "Japan", "Malaysia", "Pakistan", "Philippines", "Rwanda", "South Korea", "Sri Lanka", "Taiwan", "Thailand", "Turkey", "Ukraine", "Vietnam"],
        status: "Active",
        recognitionFeatures: {
            configuration: "Unmistakable oversized-revolver layout — a fat rotating six-shot cylinder sits between the pistol grip and a short barrel, with a folding or collapsible skeleton shoulder stock. It looks like a giant revolver rather than a rifle.",
            handguard: "A forward pistol/fore-grip ahead of the cylinder for the support hand; there is very little conventional handguard, as the large spring-wound cylinder dominates the centre of the weapon.",
            optics: "Almost always wears a non-magnifying reflex/red-dot sight on a top rail or arm (early models used an Armson OEG collimator), mounted high to clear the cylinder, with a ladder-type quadrant backup for indirect fire.",
            magazine: "Feeds from a spring-driven six-round revolving cylinder rather than a box magazine — the cylinder is wound under spring tension to index each 40mm round, and is reloaded by swinging the barrel/frame open like a break-action revolver."
        },
        fact: "The Milkor MGL (Multiple Grenade Launcher) is a South African 40mm six-shot revolver-type grenade launcher developed by Milkor in the early 1980s and adopted by the South African Defence Force in 1983. Its spring-driven cylinder lets a single soldier put six 40mm grenades downrange in under three seconds — a huge jump in firepower over single-shot launchers like the underbarrel M203. It became one of South Africa's most successful arms exports, now used by 50+ countries; the US Marine Corps adopted a licensed, lighter version as the M32. The example pictured is a unit trialled in Sweden.",
        imageCredit: "Photo: Armémuseum / Wikimedia Commons / CC BY 4.0 — image modified (cropped)"
    },
    {
        id: 212,
        name: "Piorun",
        type: "Air Defense System",
        origin: "Poland",
        coords: [52.2297, 21.0122],
        image: "assets/Piorun.jpg",
        specs: { speed: "~660 m/s (Mach 1.9)", armament: "Single IR/UV-guided missile (~1.8 kg warhead)", engagementRange: "6.5 km" },
        inService: 2019,
        users: ["Poland", "Ukraine", "Norway", "Estonia", "Belgium", "Georgia", "Latvia", "Lithuania", "Moldova", "Sweden", "United States"],
        status: "Active",
        recognitionFeatures: {
            design: "Shoulder-fired MANPADS in the classic Soviet-derived layout it grew out of — a slim launch tube carried on the shoulder with a separate gripstock/trigger unit clipped underneath. Often seen fitted to a lightweight pintle or the twin-rail 'Poprad'/tripod mounts.",
            tube: "Plain cylindrical launch/transport tube, noticeably more slender than the Stinger's, with a forward end cap. Houses a single missile using a dual-band infrared/ultraviolet seeker and a proximity fuze, which lets it kill small targets like drones and cruise missiles.",
            sight: "Simple optical day sight on the side of the tube, plus a clip-on thermal/night-sight module and an IFF unit on the gripstock for 24-hour engagement."
        },
        fact: "The Piorun ('Thunderbolt') is a Polish man-portable air-defence system built by Mesko, part of the state PGZ group. It is an extensively upgraded descendant of the Grom — itself derived from the Soviet 9K38 Igla — but with a far more sensitive dual-band IR/UV seeker, a proximity fuze and better resistance to flares and jamming, letting it engage low, fast and small targets including UAVs and cruise missiles out to about 6.5 km. It earned a fearsome reputation in Ukraine, where Polish-supplied Piorun teams downed large numbers of aircraft, helicopters, drones and missiles, making it one of the most sought-after MANPADS of the war.",
        imageCredit: "Photo: Forsvarsmateriell / Norwegian Defence Materiel Agency / Public Domain — image modified (background removed)"
    },
    {
        id: 213,
        name: "Rooikat",
        type: "Tank Destroyer",
        origin: "South Africa",
        coords: [-25.7461, 28.1881],
        images: [
            "assets/Rooikat.jpg",
            "assets/Rooikat_Bravo.jpg"
        ],
        specs: { speed: "120 km/h", armament: "76mm GT-4 high-velocity gun", operationalRange: "1,000 km" },
        inService: 1990,
        users: ["South Africa"],
        status: "Active",
        recognitionFeatures: {
            wheels: "8×8 — four axles of large road wheels giving an unusually long wheelbase for an armoured car. All-wheel drive on big run-flat tyres, no tracks. The lengthy 8-wheel layout is a key recognition point versus 6×6 gun-cars like the AMX-10 RC or Centauro.",
            hull: "Long, low, sharply sloped welded-steel hull with a pointed glacis and the engine mounted at the rear. Tall ride height and generous ground clearance for the African bush; driver sits front-centre.",
            armament: "Long 76mm GT-4 high-velocity gun (derived from the OTO Melara 76mm naval gun) with a slim barrel and fume extractor — noticeably thinner and longer than a 105mm tube. Coaxial 7.62mm machine gun, with a second 7.62mm on the roof.",
            turret: "Large, flat, angular three-man turret set well back over the rear axles, carrying stowage baskets and banks of smoke-grenade launchers on the cheeks."
        },
        fact: "The Rooikat ('red cat', Afrikaans for the caracal lynx) is a South African 8×8 armoured reconnaissance and fire-support vehicle built by Reumech OMC (later Denel Land Systems) and in service since 1990. Born from the South African Army's long-range bush-war experience, it pairs exceptional strategic mobility — around 1,000 km of range and 120 km/h on roads — with a hard-hitting 76mm high-velocity gun adapted from a naval mount, able to knock out light armour and even main battle tanks at long range. Despite its size it is fast and agile, and it remains one of the heaviest-armed wheeled reconnaissance vehicles ever fielded.",
        imageCredits: [
            "Photo: Bob Adams / Flickr / CC BY-SA 2.0",
            "Photo: Bob Adams / Flickr / CC BY-SA 2.0 — image modified (cropped)"
        ]
    },
    {
        id: 214,
        name: "Pizarro",
        type: "IFV",
        origin: "Spain / Austria",
        coords: [40.4168, -3.7038],
        images: [
            "assets/Pizarro.jpg",
            "assets/Pizarro_Bravo.jpg"
        ],
        specs: { speed: "72 km/h", armament: "30mm Mauser MK 30-2 autocannon", operationalRange: "500 km" },
        inService: 2002,
        users: ["Spain"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Fully tracked — seven road wheels per side with the drive sprocket at the front, idler at the rear and return rollers along the top. No road wheels: a key recognition point versus wheeled IFVs like the VBCI or Boxer.",
            hull: "Compact, angular welded hull with a sharply sloped glacis. Driver sits front-left alongside the front-mounted powerpack, with a power-operated rear ramp for the eight-man dismount squad.",
            armament: "Two-man turret mounting a 30mm Mauser MK 30-2 autocannon with a slim exposed barrel, plus a coaxial 7.62mm machine gun. Lighter-calibre than a tank gun — a clear IFV cue.",
            turret: "Low, faceted two-man turret set centrally on the hull with banks of smoke-grenade launchers on the sides; the Spanish Pizarro and Austrian Ulan share this same turret on the ASCOD chassis."
        },
        fact: "The Pizarro is the Spanish Army's tracked infantry fighting vehicle, the national variant of the ASCOD platform — an acronym for 'Austrian-Spanish Cooperation Development', the joint programme between Steyr-Daimler-Puch and Santa Bárbara Sistemas. Spain calls it the Pizarro (after the conquistador Francisco Pizarro) while Austria fields the near-identical version as the 'Ulan'. The ASCOD design proved so sound that it was later chosen as the basis for the British Army's Ajax reconnaissance vehicle, giving this Austro-Spanish hull a third major national user.",
        imageCredits: [
            "Photo: Outisnn / Wikimedia Commons / Free use with attribution — image modified (cropped)",
            "Photo: Oscar in the middle / Flickr / CC BY-SA 2.0 — image modified (symbols removed)"
        ]
    },
    {
        id: 215,
        name: "ASTROS II",
        type: "Artillery",
        origin: "Brazil",
        coords: [-23.1896, -45.8841],
        images: [
            "assets/ASTROS2.jpg",
            "assets/ASTROS2_Bravo.jpg"
        ],
        specs: { speed: "100 km/h", armament: "Modular 127–300mm rockets / AV-TM 300 missile", maximumRange: "Up to 300 km" },
        inService: 1983,
        users: ["Brazil", "Saudi Arabia", "Malaysia", "Indonesia", "Qatar", "Angola", "Iraq"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Carried on a high-mobility 6×6 all-terrain truck chassis (the Avibras/Tectran AV-VBT) with large off-road tyres — a wheeled rocket system, not a tracked one.",
            hull: "Forward armoured truck cab over the engine with the rotating launcher module on the rear bed. Each launcher is paired with an identical-looking 6×6 ammunition-resupply vehicle that reloads it.",
            armament: "Modular boxed launcher that swaps complete rocket pods by calibre — e.g. 32 × 127mm (SS-30), 16 × 180mm (SS-40) or 4 × 300mm (SS-80) rockets, up to the AV-TM 300 cruise missile. The interchangeable pod is the signature feature.",
            turret: "No turret — the boxed launcher pod itself traverses and elevates to fire, after which the empty container is lifted off and exchanged for a fresh one."
        },
        fact: "ASTROS II (the name stands for 'Artillery SAturation ROcket System') is a Brazilian wheeled multiple-rocket-launcher family built by Avibras and in service since the 1980s. Its defining trick is modularity: the same 6×6 launcher fires completely different munitions just by swapping the boxed rocket pod — from 32 small 127mm rockets up to four heavy 300mm rockets, or even the AV-TM 300 cruise missile, which turns it into a long-range precision strike system reaching about 300 km. It became one of Brazil's biggest defence exports, with Saudi Arabia a major customer that fielded it during the 1991 Gulf War.",
        imageCredits: [
            "Photo: André Gustavo Stumpf / Flickr / CC BY 2.0 — image modified (cropped)",
            "Photo: TECH. SGT. H. H. Deffner / U.S. DoD / Public Domain — image modified (cropped)"
        ]
    },
    {
        id: 216,
        name: "M249 SAW",
        type: "Small Arms",
        origin: "United States",
        coords: [39.8283, -98.5795],
        images: [
            "assets/M249_Para_ACOG.jpg",
            "assets/M249_Para_ACOG_Bravo.jpg"
        ],
        specs: { speed: "850 rounds/min", armament: "5.56×45mm NATO", effectiveRange: "800 m" },
        inService: 1984,
        users: ["United States", "Argentina", "Colombia", "Czech Republic", "Georgia", "Hungary", "Iraq", "Lebanon", "Malaysia", "Nepal", "Pakistan", "Philippines", "Thailand", "Ukraine"],
        status: "Active",
        recognitionFeatures: {
            configuration: "Belt-fed light machine gun / squad automatic weapon with a long fluted quick-change barrel, a carry handle on top, a folding bipod under the muzzle and an open-bolt gas-piston action. This Para variant has a shortened barrel and a sliding tubular collapsible stock.",
            handguard: "Short, stubby handguard; directly beneath the receiver hangs the boxy ammunition feed (a hard plastic box or soft pouch holding the linked belt), with the folding bipod legs clamped to the gas tube ahead of it.",
            optics: "Flat-top feed-tray cover with a Picatinny rail — here mounting an ACOG (Advanced Combat Optical Gunsight) 4× scope, with back-up iron sights including a folding rear aperture.",
            magazine: "Normally fed from a 200-round disintegrating M27-linked belt carried in a box or soft pouch under the receiver; uniquely it can also accept STANAG rifle magazines through a secondary magazine well as an emergency backup."
        },
        fact: "The M249 SAW (Squad Automatic Weapon) is the US-built version of the Belgian FN Minimi, manufactured by FN's American plant and adopted in 1984 to give every infantry fire-team its own belt-fed automatic. Its party trick is dual feed — it normally runs a 200-round linked belt but can also load standard STANAG rifle magazines if the belt runs dry. As the Minimi it has become the Western world's standard light machine gun, serving with 75+ countries. The variant shown is the compact M249 Para with a short barrel, collapsible stock and an ACOG optic.",
        imageCredits: [
            "Photo Courtesy of PEO Soldier / U.S. Army / Public Domain",
            "Photo Courtesy of PEO Soldier / U.S. Army / Public Domain"
        ]
    },
    {
        id: 217,
        name: "Carl-Gustaf M4",
        type: "Anti-Tank Weapon",
        origin: "Sweden",
        coords: [59.3268, 14.5241],
        image: "assets/CarlGustaf_M4.jpg",
        specs: { speed: "N/A", armament: "84mm recoilless (HEAT, HE, smoke, illum)", effectiveRange: "500 m (1,000+ m guided)" },
        inService: 2017,
        users: ["Sweden", "United States", "United Kingdom", "India", "Estonia", "Denmark", "Hungary", "Lithuania", "Malaysia", "Norway", "Poland", "Slovakia", "Slovenia"],
        status: "Active",
        recognitionFeatures: {
            design: "Reloadable shoulder-fired 84mm recoilless rifle — a long tube fired off the shoulder, with a hinged breech at the rear that swings open to load a fresh round, so the launcher is reused (unlike single-shot rockets such as the AT4 or NLAW). This M4 is the lightweight carbon-fibre-jacketed version with a folding forward grip and an adjustable shoulder rest.",
            tube: "Rifled 84mm barrel ending in a flared venturi/blast cone at the rear that vents propellant gas backwards to cancel recoil — producing the weapon's characteristic dangerous rearward backblast. A carry handle and forward pistol grip sit along the tube.",
            sight: "Folding iron sights as backup, but normally fitted with an optical or programmable red-dot/intelligent fire-control sight; the M4 adds an electronic round counter and compatibility with smart, time-fuzed airburst ammunition."
        },
        fact: "The Carl-Gustaf is a Swedish 84mm man-portable recoilless rifle made by Saab Bofors Dynamics and named after the Carl Gustaf state arms factory where it was first built. In service since 1948, it is one of the longest-serving weapons in the world, kept relevant by a huge family of interchangeable rounds — anti-tank HEAT, high-explosive, anti-structure, smoke, illumination and guided/airburst projectiles. Unlike single-shot disposable launchers, it is reloadable, which is why armies keep buying it; over 40 countries field it, and the US Army adopted it as the M3 MAAWS. The M4 shown here is the 2014 lightweight update, dropping to around 7 kg with a carbon-fibre barrel jacket and digital sight compatibility.",
        imageCredit: "Photo: Kaitsevägi (Estonian Defence Forces) / Wikimedia Commons / CC0 1.0 Public Domain"
    },
    {
        id: 218,
        name: "Galil ACE",
        type: "Assault Rifle",
        origin: "Israel",
        coords: [32.0853, 34.7818],
        image: "assets/Galil_Ace_N.jpg",
        specs: { speed: "620–880 rounds/min", armament: "5.56×45mm NATO", effectiveRange: "500 m" },
        inService: 2008,
        users: ["Colombia", "Chile", "Vietnam", "Mexico", "Peru", "Philippines", "India", "Ukraine", "Thailand", "Guatemala", "Honduras", "El Salvador"],
        status: "Active",
        recognitionFeatures: {
            configuration: "Modernised Kalashnikov-pattern rifle — long-stroke gas piston and rotating bolt inherited from the original IMI Galil (itself an AK derivative), but rebuilt with polymer furniture, ambidextrous controls and a side-folding skeleton stock. Cleaner, more angular lines than a classic AK.",
            handguard: "Polymer handguard wrapping a low-profile gas block, fitted with Picatinny (and, on the newer 'N' models, M-LOK) accessory rails along the sides and bottom.",
            optics: "Full-length flat-top Picatinny rail running along the top of the receiver and over the gas tube for optics, with fold-down back-up iron sights — a Western-style mounting that replaces the AK's rear notch.",
            magazine: "Curved 30-round box magazine; the 5.56mm ACE feeds from STANAG/M16-compatible magazines, while the 7.62×39mm versions keep AK-pattern mags."
        },
        fact: "The Galil ACE is Israel Weapon Industries' modernised version of the IMI Galil — the rifle Israel developed after the 1967 Six-Day War, when its FAL rifles jammed in the desert sand, and adopted in 1972. The ACE keeps that rugged long-stroke AK action but adds polymer furniture, full-length rails and far better ergonomics, in 5.56mm, 7.62×39mm and 7.62×51mm models. It became a major export success: Colombia (which license-produces it through Indumil), Chile and Vietnam all adopted the ACE as their standard service rifle, spreading an Israeli design across South America and South-East Asia.",
        imageCredit: "Photo: IWI – Israel Weapon Industries / Wikimedia Commons / CC BY 4.0"
    },
    {
        id: 219,
        name: "M10 Booker",
        type: "Light Tank",
        origin: "United States",
        coords: [39.8283, -98.5795],
        images: [
            "assets/M10.jpg",
            "assets/M10_Bravo.jpg",
            "assets/M10_Charlie.jpg"
        ],
        specs: { speed: "64 km/h", armament: "105mm M35 rifled gun", operationalRange: "560 km" },
        inService: 2024,
        notInService: "Not in service (cancelled 2025)",
        users: ["United States"],
        status: "Cancelled",
        recognitionFeatures: {
            wheels: "Fully tracked on six road wheels per side, on a chassis derived from General Dynamics' Griffin/ASCOD lineage with the drive sprocket at the front. Tracked, not wheeled — unlike fire-support gun-trucks such as the Centauro or AMX-10 RC.",
            hull: "Compact, angular welded hull, noticeably lower and lighter than an Abrams at around 40 tonnes, with the driver front-left. Looks like a scaled-down main battle tank rather than a full MBT.",
            armament: "105mm M35 rifled gun (a low-recoil development of the classic M68) with a fume extractor, plus a coaxial 7.62mm and a roof-mounted .50-cal M2. Smaller-calibre than the 120mm guns of modern MBTs.",
            turret: "Conventional manned three-man turret with a rear bustle rack, sized for direct infantry fire support rather than tank-versus-tank duelling."
        },
        fact: "The M10 Booker is the US Army's new tracked armoured fire-support vehicle, built by General Dynamics under the 'Mobile Protected Firepower' programme and delivered for testing from 2024. Although widely called a light tank, the Army insists it is an 'assault gun' meant to give infantry brigade combat teams their own protected direct-fire punch rather than to fight other tanks. It rides on a hull from GDLS's Griffin II demonstrator — part of the same ASCOD family as the Spanish Pizarro and British Ajax — and is named after two soldiers: Private Robert D. Booker, a Medal of Honor recipient killed in WWII, and Staff Sergeant Stevon A. Booker, killed during the 2003 advance on Baghdad. In a striking reversal, the US Army cancelled the programme in 2025 — issuing a 'termination for convenience' after only about two dozen vehicles had been built. The supposedly light tank had ballooned to roughly 40 tonnes, too heavy to airdrop or move easily by air as originally intended, leaving it without a clear role barely a year after deliveries began.",
        imageCredits: [
            "Photo: U.S. Army / Public Domain",
            "Photo: Bernardo Fuller / U.S. Army (DVIDS) / Public Domain — image modified (cropped, symbols removed)",
            "Photo: Christopher Kaufmann / U.S. Army / Public Domain"
        ]
    },
    {
        id: 220,
        name: "T-80B",
        type: "Main Battle Tank",
        origin: "Soviet Union",
        coords: [59.9343, 30.3351],
        images: [
            "assets/T80B.jpg",
            "assets/T80B_Bravo.jpg",
            "assets/T80B_Charlie.jpg"
        ],
        specs: { speed: "70 km/h", armament: "125mm 2A46 smoothbore", operationalRange: "335 km" },
        inService: 1978,
        users: ["Russia", "Ukraine"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Six road wheels per side on torsion-bar suspension with the drive sprocket at the rear. The flat, dished road wheels and the rubber side-skirts hiding the upper track run are the quickest way to tell a T-80 apart from the externally similar T-72 and T-64.",
            hull: "Low, flat hull from the T-64 lineage with a sharply sloped glacis, often clad in brick-type Kontakt-1 explosive reactive armour on the B variant. Driver sits front-centre.",
            armament: "125mm 2A46 smoothbore gun fed by a carousel autoloader, so the crew is just three with no loader. The B variant added the ability to fire the 9K112 Kobra (AT-8 Songster) guided missile through the barrel; an infrared searchlight sits to the right of the gun.",
            turret: "Rounded cast turret almost identical to the T-64/T-72 family — the real giveaway is the large gas-turbine exhaust grille at the rear of the hull rather than a diesel's. Stowage and a snorkel are usually strapped to the turret rear."
        },
        fact: "The T-80 was the first tank in the world to enter service powered solely by a gas-turbine engine, giving it sports-car acceleration and earning it the nickname the 'flying tank'. The T-80B of 1978 was a major upgrade with thicker composite armour, a new fire-control system and the ability to launch the Kobra guided missile from its main gun. That turbine made it blisteringly fast but extremely thirsty — a thirst that, together with heavy losses during the disastrous 1995 assault on Grozny, gave it a mixed reputation. Designed at the Kirov plant in Leningrad (now St Petersburg), it remains in service with Russia, Ukraine and Belarus, and has been used by both sides in the war in Ukraine.",
        imageCredits: [
            "Photo: Vitaly V. Kuzmin / vitalykuzmin.net / CC BY-SA 4.0 — image modified (cropped, symbols removed)",
            "Photo: Vitaly V. Kuzmin / vitalykuzmin.net / CC BY-SA 4.0 — image modified (cropped)",
            "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0"
        ]
    },
    {
        id: 221,
        name: "FN P90",
        type: "Submachine Gun",
        origin: "Belgium",
        coords: [50.6641, 5.6366],
        images: [
            "assets/FN_P90.jpg",
            "assets/FN_P90_Bravo.jpg"
        ],
        specs: { speed: "900 rounds/min", armament: "5.7×28mm", effectiveRange: "200 m" },
        inService: 1990,
        users: ["Belgium", "United States", "France", "Saudi Arabia", "Argentina", "Austria", "Brazil", "Canada", "Cyprus", "Czech Republic", "Dominican Republic", "El Salvador", "Greece", "Guatemala", "India", "Indonesia", "Ireland", "Italy", "Jordan", "Lebanon", "Libya", "Luxembourg", "Malaysia", "Mauritania", "Mexico", "Netherlands", "Pakistan", "Papua New Guinea", "Peru", "Philippines", "Poland", "Portugal", "Romania", "Singapore", "Slovakia", "Spain", "Suriname", "Taiwan", "Thailand", "Trinidad and Tobago", "Turkey", "Ukraine", "Venezuela"],
        status: "Active",
        recognitionFeatures: {
            configuration: "Compact bullpup personal-defence weapon with a smooth, futuristic one-piece polymer shell and a fully ambidextrous layout. The trigger sits well forward with the action behind it, and spent cases eject straight down through the grip — giving it an unmistakable sci-fi silhouette.",
            handguard: "No separate handguard — a front finger-guard and thumbhole grip are moulded directly into the continuous polymer body, with a lower hand-stop to keep the support hand clear of the muzzle.",
            optics: "Integral low-magnification reflex sight built into the top housing, with moulded back-up iron sights alongside (later 'TR' versions swap in a Picatinny top rail for other optics).",
            magazine: "Unmistakable horizontal 50-round magazine lying flat along the top of the weapon — the cartridges sit sideways and are rotated 90° by a feed ramp as they chamber. The translucent polymer body lets you see the rounds, making it one of the most instantly recognisable magazines in firearms."
        },
        fact: "The FN P90 is a Belgian personal-defence weapon introduced by FN Herstal around 1990 and built around an all-new cartridge, the small high-velocity 5.7×28mm, designed to defeat body armour at close range. Its hallmarks are a fully ambidextrous bullpup layout and a unique 50-round magazine that lies flat on top and twists each round 90° as it feeds. Adopted by special-forces, police and protection units in some 40 countries — including the US Secret Service — its futuristic looks also made it a screen icon (famously the weapon of 'Stargate SG-1'). The 5.7mm round it pioneered later spawned the matching FN Five-seveN pistol.",
        imageCredits: [
            "Photo: FN Herstal / Flickr / CC BY-SA 2.0 — image modified (cropped)",
            "Photo: FN Herstal / Flickr / CC BY-SA 2.0 — image modified (cropped)"
        ]
    },
    {
        id: 222,
        name: "Lynx KF41",
        type: "IFV",
        origin: "Germany / Hungary",
        coords: [51.1657, 10.4515],
        images: [
            "assets/KF41_LYNX.jpg",
            "assets/KF41_LYNX_Bravo.jpg"
        ],
        specs: { speed: "70 km/h", armament: "35mm Wotan autocannon / Spike LR2", operationalRange: "500 km" },
        inService: 2022,
        users: ["Hungary", "Ukraine"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Fully tracked — six road wheels per side with the drive sprocket at the front. A large, modern tracked IFV (up to ~50 tonnes), not a wheeled vehicle.",
            hull: "Tall, boxy, sharply angular welded hull with flat slab sides and a big rear power-operated ramp for the dismount squad. Built around a modular 'KF41' drive module so the rear pod can be reconfigured between IFV, command, recovery and other roles.",
            armament: "Rheinmetall Lance 2.0 turret mounting a 35mm Wotan autocannon and a coaxial 7.62mm, with twin Spike LR2 anti-tank missile launchers on the turret side; add-on armour and the StrikeShield active protection system are often fitted.",
            turret: "Distinctive faceted two-man Lance turret set well back on the hull, with prominent boxy ATGM launchers and sensor clusters and an angular, stealthy shape."
        },
        fact: "The Lynx KF41 is a tracked infantry fighting vehicle designed by the German firm Rheinmetall and first shown in 2018. Its defining idea is modularity: a common tracked 'drive module' carries a swappable rear mission pod, so the same base vehicle can be built as an IFV, command post, recovery or repair vehicle. Hungary became its launch customer with an order for 218, and — crucially for its nationality — set up local production at a new Rheinmetall plant in Zalaegerszeg, making the Lynx a joint German-designed, Hungarian-built vehicle. Armed with a 35mm autocannon and Spike missiles, it was also a finalist in the US Army's competition to replace the Bradley.",
        imageCredits: [
            "Photo: Rheinmetall Defence / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Lukas1325 / Wikimedia Commons / CC BY-SA 4.0"
        ]
    },
    {
        id: 223,
        name: "F-15E Strike Eagle",
        type: "Fighter Aircraft",
        origin: "United States",
        coords: [38.8814, -77.0365],
        images: [
            "assets/F15E.jpg",
            "assets/F15E_Bravo.jpg"
        ],
        specs: { speed: "Mach 2.5", armament: "20mm M61, AIM-120, JDAM/Paveway", combatRadius: "1,270 km" },
        inService: 1989,
        users: ["United States", "Israel", "Saudi Arabia", "South Korea", "Singapore", "Qatar"],
        status: "Active",
        recognitionFeatures: {
            wings: "Large, high-mounted cropped-delta wings shared across the whole F-15 family — almost identical in planform to the F-15J. The giveaway is below the wing roots: the F-15E carries bulky Conformal Fuel Tanks (CFTs) moulded onto the fuselage sides, which the air-superiority F-15J does NOT have.",
            engine: "Two afterburning turbofans (F100, or F110 on some export jets) with twin square intakes and twin nozzles — the same twin-engine layout as the F-15J, so the engines are not the way to tell them apart.",
            fuselage: "The clearest difference from the single-seat F-15J: a longer tandem TWO-seat cockpit, adding a back-seat Weapon Systems Officer who runs the air-to-ground sensors and weapons. As a dual-role strike jet it usually wears dark 'Strike Eagle' grey and carries targeting pods and bombs that the pure-interceptor F-15J never does.",
            tail: "Twin canted vertical stabilizers and twin ventral fins, identical in shape to the F-15J — so the tail is NOT a useful discriminator. To separate them, look for the F-15E's second seat and conformal tanks."
        },
        fact: "The F-15E Strike Eagle is the dual-role derivative of the F-15 air-superiority fighter, turning the world's premier dogfighter into a jet that can also haul a heavy bomb load deep into defended airspace and still win an air battle on the way home. Where Japan's F-15J is a licence-built single-seat pure interceptor based on the F-15C, the E adds a second crew member (a Weapon Systems Officer), a strengthened airframe and conformal fuel tanks for the strike mission. In US service since 1989, the Strike Eagle has been widely exported in specialised forms — Israel's F-15I Ra'am, Saudi Arabia's F-15SA, South Korea's F-15K Slam Eagle, Singapore's F-15SG and Qatar's F-15QA — making it one of the most capable and enduring strike fighters in the world.",
        imageCredits: [
            "Photo: SSgt Thomas Trower / U.S. Air Force / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Gerry Metzler / Flickr / CC BY-SA 2.0"
        ]
    },
    {
        id: 224,
        name: "PSRL-1",
        type: "Anti-Tank Weapon",
        origin: "United States",
        coords: [38.8814, -77.0365],
        image: "assets/PSRL1.jpg",
        specs: { speed: "N/A", armament: "40mm RPG-7 rockets (HEAT/HE/thermobaric)", effectiveRange: "Up to 800 m (round-dependent)" },
        inService: 2017,
        users: ["Ukraine", "United States", "Peru", "Turkey"],
        status: "Active",
        recognitionFeatures: {
            design: "Shoulder-fired, reusable rocket launcher that is a near-direct copy of the Soviet RPG-7 — same long tube with a central pistol grip and trigger, a conical blast venturi at the rear and an over-calibre warhead protruding from the front. The American PSRL-1 is told apart from a genuine RPG-7 by its modern furniture: polymer grips, a Picatinny-railed handguard and rail-mounted optics in place of the RPG-7's bare wooden/steel heat shield and leaf sight.",
            tube: "Standard 40mm-bore launch tube with the characteristic mid-tube flare and rear venturi. It fires the full family of RPG-7 rounds (HEAT, tandem-HEAT, thermobaric, fragmentation), so its ammunition is interchangeable with the millions of RPG-7 rockets already in circulation worldwide.",
            sight: "Usually carries a modern optic on a Picatinny rail — a red-dot or magnified sight — plus back-up irons, rather than the RPG-7's classic flip-up leaf sight or PGO-7 optical sight."
        },
        fact: "The PSRL-1 (Precision Shoulder-fired Rocket Launcher, also designated GS-777) is an American-made modernised clone of the Soviet RPG-7, built by AirTronic USA. It deliberately keeps full compatibility with cheap, ubiquitous RPG-7 ammunition while upgrading the launcher itself with stronger steel, Picatinny rails and modern optics for better accuracy and service life. It is best known for being supplied to Ukraine, where National Guard and army units field it — a curious case of the United States manufacturing and exporting its own improved version of one of the most iconic Russian weapons ever made.",
        imageCredit: "Photo: National Guard of Ukraine / ngu.gov.ua / CC BY 4.0 — image modified (background weapon removed)"
    },
    {
        id: 225,
        name: "9K720 Iskander (SS-26 Stone)",
        type: "Tactical Ballistic Missile",
        origin: "Russia",
        coords: [55.7558, 37.6173],
        images: [
            "assets/9K720_Iskander_SS26_Stone.jpg",
            "assets/9K720_Iskander_SS26_Stone_Bravo.jpg"
        ],
        specs: { speed: "Mach 6-7", armament: "Conventional or nuclear warhead (~700 kg)", maximumRange: "500 km (claimed)" },
        inService: 2006,
        users: ["Russia", "Armenia", "Algeria", "Belarus"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Carried on a large 8×8 MZKT/BAZ heavy off-road wheeled chassis (the 9P78-1 transporter-erector-launcher) with eight big tyres — a wheeled mobile launcher, not a tracked one.",
            hull: "Forward armoured crew cab over the engine and a long flat rear deck carrying two missiles under a hinged cover. The matching reload vehicle looks almost identical but mounts a crane instead of launch rails.",
            armament: "Two 9M723 quasi-ballistic missiles side by side. They manoeuvre throughout flight and throw evasive moves in the terminal dive, making them far harder to intercept than a classic ballistic missile.",
            turret: "No turret — the signature feature is the hydraulic erector arm that raises the two missiles to near-vertical at the rear of the vehicle just before launch; in travel they lie flat under the deck cover."
        },
        fact: "The 9K720 Iskander (NATO: SS-26 Stone) is a Russian road-mobile short-range ballistic missile system that replaced the older Tochka and Oka. Each 8×8 launcher carries two 9M723 missiles that fly a depressed, manoeuvring trajectory rather than a simple arc and pull evasive moves on the way down, making them notoriously hard to shoot down. Range is around 500 km (capped by the now-defunct INF treaty) with conventional or nuclear warheads, while the Iskander-K variant swaps the ballistic missiles for cruise missiles. It has been used extensively for deep strikes in the war in Ukraine, and in 2023 Russia stationed nuclear-capable Iskanders in Belarus.",
        imageCredits: [
            "Photo: Dmitriy Fomin / Flickr / CC BY 2.0",
            "Photo: Russian Ministry of Defence / Mil.ru / CC BY 4.0 — image modified (cropped)"
        ]
    },
    {
        id: 226,
        name: "Walther PDP Compact",
        type: "Pistol",
        origin: "Germany",
        coords: [48.4011, 9.9876],
        image: "assets/Walther_PDP.jpg",
        specs: { speed: "N/A", armament: "9x19mm Parabellum", effectiveRange: "50 m" },
        inService: 2021,
        users: ["Germany", "United States"],
        status: "Active",
        fact: "The Walther PDP (Performance Duty Pistol) is a German striker-fired 9mm pistol launched by Carl Walther in 2021 as the successor to the popular PPQ. Its headline feature is that it is optics-ready straight from the factory — the slide is milled for a direct-mount micro red-dot under a cover plate — at a time when red-dot duty pistols were becoming the new standard. It also brought Walther's aggressive 'SuperTerrain' slide serrations, a refined Performance Duty Trigger and a deeply sculpted grip. Sold in Full-Size, Compact and subcompact forms, the Compact 4-inch shown here mates a shorter grip with a 4-inch barrel, and the line has become a strong seller on the US commercial and law-enforcement market.",
        imageCredit: "Photo: Fdik / Wikimedia Commons / CC0 1.0 Public Domain — image modified (background removed)",
        recognitionFeatures: {
            configuration: "Compact polymer striker-fired pistol, cut for an optic.",
            handguard: "Squared slide with deep 'SuperTerrain' serrations.",
            optics: "Comes ready for a red dot, mounted on top of the slide.",
            magazine: "15-round magazine."
        }
    },
    {
        id: 227,
        name: "TPz Fuchs 2 NBC",
        type: "NBC Reconnaissance Vehicle",
        origin: "Germany",
        coords: [51.1657, 10.4515],
        image: "assets/FUCHS2_NBC.jpg",
        specs: { speed: "105 km/h", armament: "7.62mm MG (self-defence)", operationalRange: "800 km" },
        inService: 2007,
        users: ["Algeria", "Kuwait", "United Kingdom", "United Arab Emirates"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6×6 wheeled chassis on large off-road run-flat tyres. Fully amphibious, swimming via two propellers at the rear — a wheeled vehicle, not tracked.",
            hull: "Boxy, slab-sided, sharply sloped armoured hull (the classic 'Fox' shape) with the engine front-right and a large rear crew/equipment compartment. The NBC version carries distinctive retractable sampling-probe arms on the rear sides that take soil and air samples on the move, plus dispensers that drop marking flags behind contaminated ground.",
            armament: "Lightly armed for self-defence only — typically a single roof-mounted 7.62mm machine gun and smoke-grenade launchers. Its mission is detection and reconnaissance, not fighting.",
            turret: "No turret — a low, hatch-covered roof carries sensor masts and antennas, with the CBRN suite (mass spectrometer, chemical agent detectors and radiation sensors) housed inside the hull instead of a gun turret."
        },
        fact: "The TPz Fuchs ('Fox') is a German 6×6 amphibious armoured transport vehicle built by Rheinmetall, and the NBC reconnaissance variant is effectively a mobile chemical laboratory on wheels. It drives straight through contaminated ground while its onboard mass spectrometer, chemical detectors and sampling probes identify nuclear, biological and chemical hazards and automatically drop marker flags so following troops can route around the danger. US troops used German-supplied Fuchs NBC vehicles to hunt for Iraqi chemical weapons in the 1991 Gulf War, and the US Army later adopted it as the M93 Fox. The Fuchs 2 is the modernised version with improved protection and payload, and CBRN-recon Fuchs serve with armies across Europe and the Gulf — including the UAE vehicle pictured here.",
        imageCredit: "Photo: UndateableOne / Wikimedia Commons / CC BY-SA 4.0 — image modified (cropped)"
    },
    {
        id: 228,
        name: "Mowag Piranha IIIC",
        type: "IFV",
        origin: "Switzerland",
        coords: [47.6499, 9.1745],
        images: [
            "assets/Mowag_Piranha_IIIC.jpg",
            "assets/MOWAG_Piranha_IIIC_Bravo.jpg"
        ],
        specs: { speed: "100 km/h", armament: "12.7mm–30mm (variant dependent)", operationalRange: "750 km" },
        inService: 2008,
        users: ["Belgium", "Spain", "Ireland", "Denmark", "Switzerland", "Romania"],
        status: "Active",
        recognitionFeatures: {
            wheels: "8×8 all-wheel drive on eight large run-flat tyres with generous ground clearance — a wheeled IFV, not tracked, and amphibious in many variants.",
            hull: "Boxy, sloped welded-steel hull with a pointed glacis, driver front-left and engine front-right, and a rear power door/ramp for the dismount squad. This is the hull shape that spawned a huge wheeled-vehicle family, including the US Army Stryker and the Canadian LAV.",
            armament: "On this DF30 variant, an Elbit ORCWS-30 unmanned remote weapon station carrying a 30mm autocannon and a coaxial 7.62mm — the gun is mounted externally with no crew inside the turret.",
            turret: "A low-profile unmanned remote turret (ORCWS-30) rather than a manned one, sitting low on the roof with the gun and sight pods exposed and smoke-grenade launchers on the hull."
        },
        fact: "The Mowag Piranha is a Swiss 8×8 wheeled armoured vehicle family and one of the most successful — and most copied — AFV designs ever built: its hull is the direct ancestor of the US Army's Stryker and Canada's LAV series. The Piranha IIIC is a third-generation member, and Belgium's DF30 version mounts an Israeli Elbit ORCWS-30 unmanned turret with a 30mm cannon. Modular, amphibious and fielded by around twenty countries, the line is still designed and built by General Dynamics' Mowag plant in Kreuzlingen, Switzerland.",
        imageCredits: [
            "Photo: Fabien Tremoulinas / Wikimedia Commons / CC0 1.0 Public Domain",
            "Photo: Outisnn / Wikimedia Commons / CC BY-SA 3.0 Unported — image modified (cropped, symbols removed)"
        ]
    },
    {
        id: 229,
        name: "Pinaka MLRS",
        type: "Artillery",
        origin: "India",
        coords: [28.6139, 77.2090],
        image: "assets/Pinaka_MLRS.jpg",
        specs: { speed: "80 km/h", armament: "214mm rockets (12-tube)", maximumRange: "75 km" },
        inService: 2000,
        users: ["India", "Armenia"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Mounted on a high-mobility 8×8 Tatra all-terrain truck chassis with large off-road tyres — a wheeled rocket system, not a tracked one.",
            hull: "Forward armoured truck cab over the engine, with the rotating launcher assembly carrying two pods of rockets on the rear bed; a matching reload vehicle accompanies each launcher.",
            armament: "Two pods of six 214mm rockets each (12 total), ripple-fired in about 44 seconds. Warheads range from high-explosive to anti-armour and anti-personnel submunitions, and the enhanced and guided versions reach 60–90 km.",
            turret: "No turret — the boxed twin launcher traverses and elevates to fire, then is reloaded with fresh rocket pods."
        },
        fact: "Pinaka is an Indian multiple rocket launcher developed by the DRDO and named after the bow of the Hindu god Shiva. It first proved itself during the 1999 Kargil War, and each Tatra-mounted launcher fires twelve 214mm rockets in roughly 44 seconds — a battery of six can blanket a one-kilometre square. Successive versions have stretched its reach from about 38 km on the original Mark I to 75 km and beyond with the Enhanced and guided variants. In 2022 it became a notable export success when Armenia placed the first foreign order for the system.",
        imageCredit: "Photo: Government of India / Press Information Bureau / GODL-India"
    },
    {
        id: 230,
        name: "Black Hornet",
        type: "Reconnaissance Drone",
        origin: "Norway",
        coords: [59.9139, 10.7522],
        images: [
            "assets/Black_Hornet.jpg",
            "assets/Black_Hornet_Bravo.jpg"
        ],
        specs: { speed: "21 km/h", armament: "Unarmed (EO/IR cameras)", operationalRange: "2 km" },
        inService: 2012,
        users: ["United Kingdom", "United States", "Norway", "France", "Australia", "Algeria", "Denmark", "Germany", "India", "Indonesia", "Ireland", "Malaysia", "Morocco", "Netherlands", "New Zealand", "Poland", "South Africa", "Spain", "Switzerland", "Turkey", "Ukraine", "Vietnam"],
        status: "Active",
        fact: "The Black Hornet is a nano-helicopter reconnaissance drone — palm-sized and weighing about 33 grams, small enough to sit in the palm of a hand or a soldier's pocket. Developed by Prox Dynamics in Norway (now part of Teledyne FLIR), it gives an individual soldier their own personal spy in the sky: it flies near-silently for around 25 minutes out to about 2km, streaming live day or thermal video so troops can peek over a ridge or into a building without exposing themselves. First fielded by the British Army around 2013, the Personal Reconnaissance System is now used by more than 40 armed forces around the world.",
        imageCredits: [
            "Photo: Corporal Daniel Wiepen / MOD / OGL v1.0 — image modified (cropped)",
            "Photo: Henrysz / Wikimedia Commons / CC BY 4.0"
        ],
        recognitionFeatures: {
            rotors: "Tiny two-bladed main rotor and a small tail rotor.",
            engine: "Electric motor.",
            fuselage: "Tiny palm-sized fuselage with a camera pod under the nose.",
            tail: "Thin tail boom with a tail rotor at the end."
        }
    },
    {
        id: 231,
        name: "M1150 ABV",
        type: "Combat Engineer Vehicle",
        origin: "United States",
        coords: [39.8283, -98.5795],
        images: [
            "assets/ABV.jpg",
            "assets/ABV_Bravo.jpg"
        ],
        specs: { speed: "70 km/h", armament: "2x MICLIC line charges, mine plough, 12.7mm RWS", operationalRange: "400 km" },
        inService: 2009,
        users: ["United States", "Ukraine", "Australia"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Fully tracked — built on the M1 Abrams main battle tank chassis with seven road wheels per side, so it has an Abrams' size, speed and heavy armour but no big tank gun.",
            hull: "Abrams hull fronted by a large hydraulic full-width mine plough (or roller) that digs up and shoulders buried mines aside, plus a lane-marking system that drops markers to show the cleared path behind it.",
            armament: "Not a gun tank — it carries two rear-mounted MICLIC (Mine-Clearing Line Charge) launchers: rockets that drag a long explosive-filled hose across a minefield and detonate it to blast a clear lane. Self-defence is a remote-operated .50-cal machine gun.",
            turret: "No main-gun turret — a low remote weapon station and the boxy MICLIC launch racks sit where an Abrams turret would be, giving it an unmistakable gunless silhouette on an Abrams body."
        },
        fact: "The M1150 Assault Breacher Vehicle, nicknamed the 'Shredder', is a US combat-engineer vehicle built on the M1 Abrams tank chassis and used by the US Army (and formerly the Marine Corps). Its job is to punch a safe lane through minefields and obstacles under fire: a full-width mine plough rips up buried mines while two rear-mounted line charges fire rockets that drag explosive-filled hoses across the ground and detonate them to clear a path in seconds. Riding on the Abrams hull gives it the protection and pace to lead an armoured assault and breach defences that would stop other engineer vehicles cold.",
        imageCredits: [
            "Photo: Cpl. Alisha Grezlik / U.S. Army / Public Domain",
            "Photo: Spc. Tyler Kingsbury / U.S. Army / Public Domain — image modified (cropped)"
        ]
    },
    {
        id: 232,
        name: "IMR-3M",
        type: "Combat Engineer Vehicle",
        origin: "Russia",
        coords: [55.7558, 37.6173],
        images: [
            "assets/IMR3M.jpg",
            "assets/IMR3M_Bravo.jpg"
        ],
        specs: { speed: "60 km/h", armament: "7.62mm MG (self-defence)", operationalRange: "500 km" },
        inService: 2000,
        users: ["Russia"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Fully tracked — built on the T-90 main battle tank chassis (the earlier IMR-2 used the T-72), with six road wheels per side. It has a tank's protection and mobility but no tank gun.",
            hull: "Tank hull fitted with a large hydraulic dozer/excavator blade across the front for shifting earth, rubble and obstacles, and full NBC protection so it can keep working in chemically or radioactively contaminated ground.",
            armament: "Not a fighting vehicle — its 'weapons' are engineering tools: a rotating telescopic manipulator arm tipped with a gripper and scarifier for tearing apart and clearing debris, plus mounts for KMT mine ploughs or rollers. Self-defence is a single roof machine gun.",
            turret: "No gun turret — a rotating telescopic working arm/crane and the operator's cabin sit on the hull. Folded arm plus the front dozer blade give it an unmistakable non-combat silhouette."
        },
        fact: "The IMR-3M (Russian: Инженерная Машина Разграждения, 'engineering obstacle-clearing vehicle') is a Russian armoured combat-engineer vehicle built on the T-90 tank chassis, designed to clear rubble and obstacles and cut passages for advancing forces. It pairs a heavy front dozer blade with a rotating telescopic manipulator arm tipped with a gripper and scarifier, and — crucially — carries full nuclear, biological and chemical protection so it can keep working in contaminated battlefields where ordinary engineering plant could not. The tank base lets it do all of this under armour while keeping pace with the units it supports.",
        imageCredits: [
            "Photo: Vitaly V. Kuzmin / vitalykuzmin.net / CC BY-SA 4.0",
            "Photo: Vitaly V. Kuzmin / vitalykuzmin.net / CC BY-SA 4.0 — image modified (cropped, symbol removed)"
        ]
    },
    {
        id: 310,
        name: "Terrier",
        type: "Combat Engineer Vehicle",
        origin: "United Kingdom",
        coords: [55.3781, -3.4360],
        images: [
            "assets/Terrier.jpg",
            "assets/Terrier_Bravo.jpg"
        ],
        specs: { speed: "70 km/h", armament: "7.62mm GPMG, 360° smoke grenade launchers", operationalRange: "600 km" },
        inService: 2013,
        users: ["United Kingdom"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Fully tracked with hydropneumatic suspension — a purpose-built ~31.5-tonne engineer chassis (not a converted tank hull), compact and light enough to be air-transported by A400M or C-17.",
            hull: "Dominated by engineering plant rather than a fighting hull: a large clamshell front bucket/dozer for earth-moving and obstacle clearance, plus a side-mounted telescopic excavator arm that folds back along the hull for travel. Fitted with modular mine-protection armour.",
            armament: "Not a combat vehicle — armed only for self-defence with a single 7.62mm general-purpose machine gun, backed by electric smoke grenade launchers giving 360° concealment. Its real 'weapons' are the front bucket and digger arm.",
            turret: "No gun turret — just the operator's armoured cab, a small weapon mount and the folded excavator arm on top of the hull. It can even be driven and operated by remote control from up to 1,000 m away."
        },
        fact: "The Terrier is the British Army's armoured digger — a roughly 31.5-tonne combat engineer vehicle built by BAE Systems to replace the Cold War-era FV180 Combat Engineer Tractor. Operated by the Royal Engineers, it digs trenches and fighting positions, clears rubble and obstacles, and prepares routes for advancing forces using a clamshell front bucket and a side-mounted telescopic excavator arm. Fully digitised with 360° day-and-night cameras, it can be run by its two-person crew or driven by remote control from up to a kilometre away — letting it work through minefields and other hazards without exposing the operators. Around 60 were delivered to the British Army from 2013, and it is both fast (up to 70 km/h) and light enough to be flown into theatre by A400M or C-17.",
        imageCredits: [
            "Photo: Andrew Linnett / MOD / OGL v1.0",
            "Photo: Sergeant Ben Beale / MOD / OGL v3.0 — image modified (cropped)"
        ]
    },
    {
        id: 311,
        name: "Fahd",
        type: "APC",
        origin: "Egypt",
        coords: [26.8206, 30.8025],
        images: [
            "assets/Fahd.jpg",
            "assets/Fahd_Bravo.jpg"
        ],
        specs: { speed: "100 km/h", armament: "Up to 3x 7.62mm machine guns", operationalRange: "700 km" },
        inService: 1986,
        users: ["Egypt", "Algeria", "Kuwait", "Oman", "Sudan", "Mali", "Burundi", "Burkina Faso", "Democratic Republic of the Congo"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Wheeled 4x4 — built on a militarised Mercedes-Benz LAP 1117/32 truck chassis, so it rides high on four large road wheels with a distinctly commercial-truck stance rather than tracks.",
            hull: "Tall, slab-sided all-welded steel box body with a sharply sloped nose, strongly resembling the German Fuchs. Four firing ports with vision blocks run down each side of the troop compartment, and the engine sits up front behind a louvred grille.",
            armament: "No autocannon in the base APC — just up to three pintle-mounted 7.62mm machine guns (one over the commander, two by the roof hatches). Turreted variants (Fahd-240/280) add a 23mm or 30mm cannon.",
            turret: "Base model has no rotating turret — only open or shielded machine-gun mounts on the roof, giving it a clean, boxy, turretless outline."
        },
        fact: "The Fahd is Egypt's home-built 4x4 wheeled armoured personnel carrier, produced by the Kader Factory for Developed Industries and in service since 1986. To keep it affordable and easy to maintain, it is built on a militarised Mercedes-Benz LAP 1117/32 truck chassis clothed in an all-welded steel box body — a layout designed by Germany's Thyssen Henschel that gives it a strong family resemblance to the German Fuchs. A two-man crew carries up to ten infantry, who can fire from four ports along each side, while up to three 7.62mm machine guns provide covering fire. Egypt fields roughly 1,400 of them as the backbone of its mechanised infantry, and the type has been widely exported across Africa and the Middle East, with turreted and autocannon-armed variants developed over the years.",
        imageCredits: [
            "Photo: ctsnow / Flickr / CC BY 2.0 — image modified (cropped, flag removed)",
            "Photo: Gigi Ibrahim / Flickr / CC BY 2.0 — image modified (cropped)"
        ]
    },
    {
        id: 233,
        name: "GCZ-112",
        type: "Combat Engineer Vehicle",
        origin: "China",
        coords: [39.9042, 116.4074],
        images: [
            "assets/GCZ112.jpg",
            "assets/GCZ112_Bravo.jpg"
        ],
        specs: { speed: "45 km/h (estimated)", armament: "Unarmed (dozer blade / ripper)", operationalRange: "400 km (estimated)" },
        inService: 2010,
        inServiceEstimated: true,
        users: ["China"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Fully tracked armoured bulldozer running on a wide tractor-style track unit for soft ground — a low, heavy earthmoving machine rather than a tank with road wheels.",
            hull: "Compact armoured operator's cab perched over the engine, with a very large hydraulic dozer blade filling the entire front and (typical of engineering dozers) a rear ripper tine for breaking up hard ground.",
            armament: "Unarmed — it is a combat engineering bulldozer. Its 'tools' are the front dozer blade for cutting routes, filling craters and clearing obstacles, plus the rear ripper; light armour shields the operator from splinters and small-arms fire.",
            turret: "No turret of any kind — just the boxy armoured cab and the dominant front blade, an unmistakable military-bulldozer silhouette."
        },
        fact: "The GCZ-112 is a Chinese armoured combat-engineering bulldozer used by the People's Liberation Army to cut routes, fill craters, clear obstacles and prepare positions under fire. Its protected cab lets the operator keep working close to the front line where an ordinary unarmoured bulldozer could not. It is a regular competitor in the 'Safe Route' engineering event of the International Army Games, where Chinese crews drive it through obstacle- and route-clearing tasks alongside teams from countries such as Kazakhstan and Belarus.",
        imageCredits: [
            "Photo: Russian Ministry of Defence / Mil.ru / CC BY 4.0 — image modified (symbols removed)",
            "Photo: Russian Ministry of Defence / Mil.ru / CC BY 4.0 — image modified (symbols removed)"
        ]
    },
    {
        id: 234,
        name: "Matador",
        type: "APC",
        origin: "South Africa / Azerbaijan",
        coords: [-25.7479, 28.2293],
        image: "assets/Matador.jpg",
        specs: { speed: "100 km/h", armament: "12.7mm RWS / 7.62mm MG", operationalRange: "700 km" },
        inService: 2007,
        inServiceEstimated: true,
        users: ["Azerbaijan", "Jordan", "Gabon"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6×6 on six very large run-flat tyres with high ground clearance — a tall, mine-protected wheeled APC, not a tracked vehicle.",
            hull: "Tall, angular monocoque hull with a sharply V-shaped underbelly to deflect mine and IED blasts, a steeply sloped armoured nose and small armoured windows. Bigger and longer than its 4×4 sibling, the Marauder, so it can carry a full dismount section.",
            armament: "Built around protection and troop capacity rather than firepower — typically just a roof ring-mount or remote weapon station for a 7.62mm or 12.7mm machine gun.",
            turret: "Usually no large turret — an open commander's cupola or a low remote weapon station sits on the roof above the troop compartment."
        },
        fact: "The Matador is a 6×6 mine-protected armoured personnel carrier designed by South Africa's Paramount Group — the larger sibling of the 4×4 Marauder — built around a V-shaped hull to shield a full infantry section from mines and IEDs. It is strongly tied to Azerbaijan, which produces it under licence through AZAD Systems Co., a joint venture with Paramount, so the very same vehicle rolls off lines in both South Africa and Azerbaijan. Light enough to be air-transportable yet heavily protected, it has been exported to several Middle Eastern and Central Asian armies.",
        imageCredit: "Photo: Gulustan / Wikimedia Commons / CC BY-SA 3.0 Unported"
    },
    {
        id: 235,
        name: "Marder 1",
        type: "IFV",
        origin: "West Germany",
        coords: [51.1657, 10.4515],
        image: "assets/Marder_1A5.jpg",
        specs: { speed: "75 km/h", armament: "20mm Rh202 autocannon / MILAN ATGM", operationalRange: "520 km" },
        inService: 1971,
        users: ["Germany", "Chile", "Indonesia", "Jordan", "Ukraine"],
        status: "Active",
        recognitionFeatures: {
            hull: "Long, boxy tracked hull with a distinctive low, flat rear deck housing two rear-firing 7.62mm machine guns in remote mounts either side of the ramp — a feature unique among modern IFVs.",
            turret: "Compact, low-profile two-man turret set well forward on the hull, giving the vehicle a nose-heavy silhouette.",
            armament: "20mm Rheinmetall Rh202 autocannon as primary armament, with a MILAN anti-tank guided missile launcher often fitted on the turret roof.",
            wheels: "Six road wheels per side with a tracked running gear; the hull sits noticeably high off the ground for an IFV of its era."
        },
        fact: "The Marder entered West German service in 1971 as one of the first true purpose-built infantry fighting vehicles, designed to keep pace with the Leopard tanks it escorts while carrying its squad into the fight under armour. The 1A5 upgrade added spall liners and improved mine protection learned from peacekeeping deployments. Despite being over five decades old, it remains front-line equipment — Germany has donated dozens to Ukraine, where it continues to see active combat use today.",
        imageCredit: "Photo: Boevaya mashina / Wikimedia Commons / CC BY-SA 4.0"
    },
    {
        id: 236,
        name: "KF-21 Boramae",
        type: "Fighter Aircraft",
        origin: "South Korea",
        coords: [36.3504, 127.3845],
        images: [
            "assets/KF21_Boramae.jpg",
            "assets/KF21_Boramae_Bravo.jpg"
        ],
        specs: { speed: "Mach 1.8", armament: "20mm M61 Vulcan / IRIS-T / Meteor BVRAAM", combatRadius: "1,000 km (estimated)" },
        inService: 2026,
        inServiceEstimated: false,
        users: ["South Korea"],
        status: "Active",
        recognitionFeatures: {
            wings: "Trapezoidal wings with clipped tips, blended smoothly into the fuselage for reduced radar signature, though it carries weapons on external pylons unlike a true stealth design.",
            engine: "Twin engines fed by two separate side-mounted intakes set well back from a sharply chined nose, distinct from the F-35's single ventral intake.",
            fuselage: "Broad, flat-sided fuselage with a chined, faceted nose section and twin canted vertical tails, broadly resembling a smaller F-22 or F-35 but with two engines instead of one.",
            tail: "Twin outward-canted (angled) vertical tail fins mounted well apart, a shaping cue shared with stealthier designs like the F-22 and F-35."
        },
        fact: "The KF-21 Boramae (\"Young Hawk\") is South Korea's first domestically developed fighter jet, built by Korea Aerospace Industries with Indonesia as a development partner. Designed as a 4.5-generation fighter with some stealth shaping but external weapons carriage, it bridges the gap between older fighters and full fifth-generation jets like the F-35. It entered low-rate production and began joining South Korean Air Force squadrons in the mid-2020s, marking Korea's entry into the small club of nations producing their own advanced combat aircraft.",
        imageCredits: [
            "Photo: ROK Ministry of National Defense / Korea Open Government License Type 1 — image modified (cropped, symbols removed)",
            "Photo: Peppsi Wings / Wikimedia Commons / CC BY 3.0 Unported — image modified (symbols removed)"
        ]
    },
    {
        id: 318,
        name: "KAI FA-50 Fighting Eagle",
        type: "Fighter Aircraft",
        origin: "South Korea",
        coords: [35.9078, 127.7669],
        images: [
            "assets/FA_50.jpg",
            "assets/FA_50_Bravo.jpg"
        ],
        specs: { speed: "Mach 1.5", armament: "20mm A-50 rotary cannon / AIM-9 Sidewinder / AGM-65 Maverick / JDAM", combatRadius: "444 km" },
        inService: 2013,
        users: ["South Korea", "Philippines", "Poland", "Malaysia"],
        status: "Active",
        recognitionFeatures: {
            wings: "Mid-mounted, moderately swept trapezoidal wings with leading-edge root extensions (LERX) running forward alongside the cockpit, and missile rails on the wingtips. The overall look is like a scaled-down F-16.",
            engine: "Single afterburning turbofan with one round exhaust nozzle, fed by two small intakes on the fuselage sides tucked under the wing-root extensions. The F-16, by contrast, has one large intake under the nose.",
            fuselage: "Small, slender fuselage with a long, sharply pointed nose and a two-seat canopy, with the rear seat raised above the front, and a spine running back to the tail.",
            tail: "Single swept vertical fin with all-moving horizontal tailplanes set low at the rear, either side of the exhaust nozzle."
        },
        fact: "The FA-50 Fighting Eagle is the light-combat version of the T-50 Golden Eagle supersonic trainer, developed by Korea Aerospace Industries with help from Lockheed Martin. That shared heritage is why it looks so much like a shrunken F-16. Every FA-50 is built by KAI at Sacheon, South Korea. Philippine FA-50PHs flew combat sorties during the 2017 Battle of Marawi, and after Russia's invasion of Ukraine, Poland ordered 48 FA-50s in 2022 to fill the gap left by its retiring MiG-29s and Su-22s. That order made the FA-50 one of the fastest-selling combat jets of the 2020s, offering near-F-16 handling at a fraction of the price.",
        imageCredits: [
            "Photo: Republic of Korea Armed Forces / Wikimedia Commons / CC BY-SA 2.0 — image modified (cropped, symbols removed)",
            "Photo: Republic of Korea Air Force, Korea Aerospace Industries / Wikimedia Commons / CC BY 2.0 — image modified (cropped)"
        ]
    },
    {
        id: 319,
        name: "TAI T129 ATAK",
        type: "Attack Helicopter",
        origin: "Turkey",
        coords: [39.9334, 32.8597],
        images: [
            "assets/T129.jpg",
            "assets/T129_Bravo.jpg"
        ],
        specs: { speed: "281 km/h", armament: "20mm three-barrel cannon / UMTAS ATGM / Cirit rockets / Stinger", operationalRange: "537 km" },
        inService: 2014,
        users: ["Turkey", "Philippines", "Nigeria", "Iraq", "Somalia"],
        status: "Active",
        recognitionFeatures: {
            rotors: "Five-blade main rotor on a short mast above the cabin, and a small two-blade tail rotor mounted high on the tail fin.",
            engine: "Twin turboshaft engines in pods on either side of the rotor mast, with large, prominent rear-facing exhausts. The pods sit fairly far back, behind the cockpit.",
            fuselage: "Very slim, narrow attack-helicopter body with stepped tandem cockpits: the gunner sits in front and the pilot sits higher behind, under flat-panel glazing. There is a three-barrel 20mm cannon in a chin turret under the nose, a sensor ball on the nose, short stub wings with weapon pylons, and fixed tailwheel landing gear.",
            tail: "Long, thin tail boom ending in a swept vertical fin with the tail rotor at the top, small horizontal stabilisers, and a small tailwheel underneath."
        },
        fact: "The T129 ATAK is Turkey's attack helicopter, built by Turkish Aerospace (TAI) at Ankara. It is based on the Italian AgustaWestland A129 Mangusta but heavily redesigned with Turkish avionics, a five-blade rotor, more powerful engines and Turkish-made weapons such as UMTAS anti-tank missiles and Cirit laser-guided rockets. It entered Turkish service in 2014 and has flown extensive counter-insurgency missions, with exports following to the Philippines and Nigeria. Its American-made LHTEC CTS800 engines became a political problem when US export licences stalled a large sale to Pakistan, and that experience pushed Turkey to develop its own TEI TS1400 engine for future helicopters.",
        imageCredits: [
            "Photo: wiltshirespotter / Wikimedia Commons / CC BY-SA 2.0 — image modified (flags removed)",
            "Photo: DND Philippines / Wikimedia Commons / Public Domain — image modified (cropped)"
        ]
    },
    {
        id: 237,
        name: "HAL Tejas",
        type: "Fighter Aircraft",
        origin: "India",
        coords: [28.6139, 77.2090],
        images: [
            "assets/HAL_Teja.jpg",
            "assets/HAL_Teja_Bravo.jpg"
        ],
        specs: { speed: "Mach 1.8", armament: "23mm GSh-23 cannon / Astra BVRAAM / R-73", combatRadius: "500 km (estimated)" },
        inService: 2016,
        users: ["India"],
        status: "Active",
        recognitionFeatures: {
            wings: "Sharply swept tailless-delta wing blending directly into the fuselage with no clear break, giving a compact, close-coupled silhouette overall smaller than most contemporary fighters.",
            engine: "Single afterburning turbofan fed by two fixed-geometry intakes mounted low on the fuselage sides beneath the wing root, smaller than the intakes on twin-engine fighters like the KF-21 or Su-30 but not a single ventral duct.",
            fuselage: "Small, compact single-engine airframe with a short nose and a bubble canopy set well forward, giving it a stubby profile next to larger twin-engine fighters.",
            tail: "Single vertical tail fin only, with no horizontal stabilisers at the rear — a hallmark of the tailless-delta layout shared with aircraft like the Mirage 2000 and Eurofighter Typhoon."
        },
        fact: "The HAL Tejas is India's indigenously developed lightweight multirole fighter, designed by the state-owned Hindustan Aeronautics Limited to replace its ageing MiG-21 fleet. Development stretched over three decades from program launch to squadron service, reflecting the difficulty of building a first indigenous fighter from scratch. Small, agile and built around a tailless-delta configuration, it now anchors India's push toward self-reliant defence production, with a more powerful Mk.1A variant and a twin-engine Tejas Mk.2 in development.",
        imageCredits: [
            "Photo: Indian Ministry of Defence / Government Open Data License – India (GODL) — image modified (symbols removed)",
            "Photo: Rahuldevnath / Wikimedia Commons / CC BY 3.0 Unported — image modified (symbols removed)"
        ]
    },
    {
        id: 238,
        name: "De Zeven Provinciën-class Frigate",
        type: "Naval Vessel",
        origin: "Netherlands",
        coords: [52.9590, 4.7850], // Den Helder Naval Base
        images: [
            "assets/De_Zeven_Provincien.jpg",
            "assets/De_Zeven_Provincien_Bravo.jpg"
        ],
        specs: { speed: "30 knots", armament: "127mm gun, 40-cell Mk 41 VLS (SM-2, ESSM), 8x Harpoon ASMs", operationalRange: "4,000 nautical miles" },
        inService: 2002,
        users: ["Netherlands"],
        status: "Active",
        recognitionFeatures: {
            size: "Large frigate (144m length, 19m beam, around 6,000 tonnes), close to a destroyer in size.",
            masts: "Tall, angular enclosed foremast with flat APAR radar panels near the top and rounded domes on either side. A large, flat, black SMART-L radar stands separately towards the stern.",
            armament: "Single 127mm gun in a rounded turret on the foredeck, with vertical launch cells set into the deck behind it. Harpoon missiles sit in angled canisters amidships.",
            superstructure: "Smooth, slab-sided blocks that slope inwards to reduce radar reflections, with a gap amidships between the bridge block and the hangar block.",
            hull: "Long hull with a sharply raked bow and sides that run up flush into the superstructure. Helicopter hangar and flight deck at the stern."
        },
        fact: "The De Zeven Provinciën class is a group of four air-defence and command frigates built in the Netherlands. They pair two Dutch-made Thales radars: the long-range SMART-L, which watches for distant aircraft and missiles, and APAR, which tracks targets and guides the ship's own missiles towards them. In March 2025 one of the class, HNLMS De Ruyter, became the first Dutch warship to launch a Tomahawk cruise missile, in a test off the coast of Virginia.",
        imageCredits: [
            "Photo: Ein Dahmer / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Commander, U.S. Naval Forces Europe-Africa/U.S. 6th Fleet / Wikimedia Commons / Public Domain — image modified (cropped)"
        ]
    },
    {
        id: 239,
        name: "Iver Huitfeldt-class Frigate",
        type: "Naval Vessel",
        origin: "Denmark",
        coords: [55.3299, 11.1386], // Korsør Naval Base
        images: [
            "assets/Iver_Huitfeldt.jpg",
            "assets/Iver_Huitfeldt_Bravo.jpg"
        ],
        specs: { speed: "28 knots", armament: "2x 76mm guns, 32-cell Mk 41 VLS (SM-2), ESSM, Harpoon ASMs", operationalRange: "9,000 nautical miles" },
        inService: 2012,
        users: ["Denmark"],
        status: "Active",
        recognitionFeatures: {
            size: "Large frigate (139m length, 20m beam, around 6,600 tonnes), close to a destroyer in size.",
            masts: "Tall, angular enclosed foremast with flat APAR radar panels near the top and rounded domes at its base. A second, slimmer mast stands amidships, with a large, flat, black SMART-L radar behind it above the hangar.",
            armament: "Two gun turrets stepped one above the other in front of the bridge. Missiles are carried amidships, hidden behind high hull sides, and a 35mm Millennium close-in gun sits aft on the hangar roof.",
            superstructure: "Slab-sided blocks that slope inwards, level with the hull sides. A large boat bay opens in the side below the rear radar.",
            hull: "Long hull with a raked bow and high, flush sides amidships, dropping to a long, low flight deck at the stern."
        },
        fact: "The Iver Huitfeldt class is a group of three Danish air-defence frigates, built cheaply by reusing the hull design of the earlier Absalon class and weapons from retired ships. Many of their weapons come in swappable StanFlex modules that slot into the deck. They carry the same SMART-L and APAR radars as the Dutch De Zeven Provinciën class, so the two are easy to confuse. In March 2024, Iver Huitfeldt shot down four Houthi drones in the Red Sea, but the deployment also exposed serious faults in her weapon systems.",
        imageCredits: [
            "Photo: Mark König / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Cavernia / Wikimedia Commons / CC BY-SA 4.0"
        ]
    },
    {
        id: 240,
        name: "TR-85M1 Bizonul",
        type: "Main Battle Tank",
        origin: "Romania",
        coords: [44.4268, 26.1025],
        images: [
            "assets/TR-85M1.jpg",
            "assets/TR-85M1_Bravo.jpg",
            "assets/TR-85M1_Charlie.jpg"
        ],
        specs: { speed: "60 km/h", armament: "100mm A308 rifled gun", operationalRange: "400 km" },
        inService: 1997,
        users: ["Romania"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6 road wheels per side, where the similar-looking T-55 has 5. Metal side skirts may be fitted over the upper track.",
            hull: "Low hull with a flat, sloped front plate, often carrying spare track links. Longer than the T-55 hull.",
            armament: "Slim 100mm rifled gun with a box-shaped thermal sight mounted directly above its base. A 12.7mm machine gun sits on the roof.",
            turret: "Rounded, T-55-style turret with wedge-shaped armour blocks on either side of the gun, and clusters of smoke grenade launchers along the sides."
        },
        fact: "Bizonul means 'The Bison'. The TR-85 grew out of Romania's effort to build its own tanks instead of relying on the Soviet Union. It looks like a T-55, but has a longer hull, an extra pair of road wheels and a Romanian engine similar in concept to the Leopard 1's. The M1 upgrade, carried out with mostly French partners between 1997 and 2009, brought 54 tanks closer to NATO standards with new sights, armour and electronics.",
        imageCredits: [
            "Photo: Sgt. William A. Tanner, U.S. Army / Wikimedia Commons / Public Domain",
            "Photo: 7th Army Joint Multinational Training Command / Wikimedia Commons / CC BY 2.0",
            "Photo: MApN / Wikimedia Commons / CC BY-SA 3.0 — image modified (symbols removed)"
        ]
    },
    {
        id: 241,
        name: "2S22 Bohdana",
        type: "Artillery",
        origin: "Ukraine",
        coords: [50.4501, 30.5234],
        images: [
            "assets/Bohdana.jpg",
            "assets/Bohdana_Bravo.jpg"
        ],
        specs: { speed: "80 km/h", armament: "155mm L/52", maximumRange: "42 km" },
        inService: 2022,
        users: ["Ukraine"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Truck-mounted. Current versions have 8 large wheels on a Tatra chassis, with two axles at the front and two at the rear. Early ones have 6 wheels on a KrAZ or MAZ truck.",
            hull: "Tall, angular armoured crew cab with small windows and two doors per side, followed by a low, flat deck with storage boxes.",
            armament: "Very long 155mm barrel with a large, blocky muzzle brake. It rests over the cab when travelling.",
            turret: "No turret. The gun sits on an open mount at the very back of the truck, with a spade that lowers to the ground for firing."
        },
        fact: "The Bohdana is Ukraine's first home-built howitzer to fire NATO-standard 155mm shells. When Russia invaded in February 2022 there was only one prototype, and its makers say they were ordered to destroy it to stop it being captured. It was saved, sent to the front, and that June helped drive Russian forces off Snake Island, about 35 km off the coast. By 2025, its manufacturer said it could build 30 a month.",
        imageCredits: [
            "Photo: Krzysztof Popławski / Wikimedia Commons / CC BY 4.0",
            "Photo: Сергій Воронков (ArmyInform) / Wikimedia Commons / CC BY 4.0"
        ]
    },
    {
        id: 242,
        name: "BTR-4 Bucephalus",
        type: "APC",
        origin: "Ukraine",
        coords: [50.4501, 30.5234],
        images: [
            "assets/BTR-4.jpg",
            "assets/BTR-4_Bravo.jpg"
        ],
        specs: { speed: "110 km/h", armament: "30mm autocannon, 7.62mm MG, anti-tank missiles", operationalRange: "690 km" },
        inService: 2009,
        users: ["Ukraine", "Iraq", "Myanmar", "Indonesia", "Nigeria"],
        status: "Active",
        recognitionFeatures: {
            wheels: "8 large wheels (8x8), 4 per side, fairly evenly spaced, with wedge-shaped panels between them.",
            hull: "Long, angular hull with a sloping, flat-fronted nose. Two big windscreens with fold-up armoured covers and a side door at each front corner, like a truck cab. Grilles on the side show the engine is in the middle.",
            armament: "Thin 30mm cannon, often with a missile launcher and smoke grenade launchers beside it.",
            turret: "Small, angular remote-controlled turret set behind the middle of the roof, sometimes surrounded by a metal cage."
        },
        fact: "Named after Alexander the Great's horse, the BTR-4 broke with the layout of the Soviet BTR-60, 70 and 80. The engine moved from the back to the middle, so troops can leave through rear doors instead of climbing out of the sides. Iraq ordered 420 in 2009, but quality problems disrupted the deal, and some of the vehicles built for it went to Ukrainian forces instead.",
        imageCredits: [
            "Photo: Sgt. Alexander Rector, U.S. Army / Wikimedia Commons / Public Domain",
            "Photo: Artemis Dread / Wikimedia Commons / CC BY-SA 4.0"
        ]
    },
    {
        id: 243,
        name: "F-CK-1 Ching-kuo",
        type: "Fighter Aircraft",
        origin: "Taiwan",
        coords: [23.6978, 120.9605],
        images: [
            "assets/F-CK-1.jpg",
            "assets/F-CK-1_Bravo.jpg"
        ],
        specs: { speed: "Mach 1.8", armament: "20mm M61A1, Sky Sword I/II missiles", operationalRange: "1,100 km" },
        inService: 1992,
        users: ["Taiwan"],
        status: "Active",
        recognitionFeatures: {
            wings: "Mid-mounted, swept wings that blend smoothly into the body, with missile rails at the tips. Long extensions run forward alongside the cockpit, like the F-16's.",
            engine: "Two small engines side by side. Oval air intakes sit on each side of the body, under the wing extensions, where the F-16 has one large intake under the nose.",
            fuselage: "Small and slender, with a long pointed nose and a bubble canopy. Comes in single-seat and two-seat versions.",
            tail: "Single tall, swept tail fin, with tailplanes that angle slightly downwards."
        },
        fact: "Taiwan built the Ching-kuo, also called the Indigenous Defense Fighter, after the United States refused to sell it the F-16 and F-20 under pressure from China. American companies still helped: General Dynamics, the maker of the F-16, worked on the airframe, which is why the two look alike. It is named after former president Chiang Ching-kuo. Around 130 were built, and Taiwan did get F-16s in the 1990s. Its top speed is about Mach 1.8.",
        imageCredits: [
            "Photo: RudolphChen / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: 王常松 Chang-Song Wang / Wikimedia Commons / CC BY-SA 2.5"
        ]
    },
    {
        id: 244,
        name: "CM-32 Clouded Leopard",
        type: "APC",
        origin: "Taiwan",
        coords: [23.6978, 120.9605],
        images: [
            "assets/CM-32.jpg",
            "assets/CM-32_Bravo.jpg"
        ],
        specs: { speed: "120 km/h", armament: "40mm grenade launcher and 7.62mm MG, or 30mm cannon (CM-34)", operationalRange: "800 km" },
        inService: 2007,
        users: ["Taiwan"],
        status: "Active",
        recognitionFeatures: {
            wheels: "8 large wheels (8x8), 4 per side, in two pairs with a slightly wider gap in the middle.",
            hull: "Tall, slab-sided hull covered in bolted-on armour panels, with a long sloping front that ends in a sharp, wedge-shaped nose. Often painted in blocky, pixel-style camouflage.",
            armament: "Early versions carry a 40mm grenade launcher and machine gun. The later CM-34 has a 30mm cannon.",
            turret: "Either a tall, black remote-controlled weapon mount, or on the CM-34 a low, angular crewed turret with smoke launchers on its sides."
        },
        fact: "Named after the Formosan clouded leopard, a wild cat from Taiwan that is now thought to be extinct, this vehicle grew out of an earlier six-wheeled design made with the Irish company Timoney. Its V-shaped hull is designed to survive a 12 kg mine blast under any wheel. The newer CM-34 swaps the grenade launcher for a 30mm cannon.",
        imageCredits: [
            "Photo: 玄史生 / Wikimedia Commons / CC0",
            "Photo: Makoto Lin / Office of the President, Taiwan / Wikimedia Commons / CC BY 2.0"
        ]
    },
    {
        id: 245,
        name: "IA 58 Pucará",
        type: "Light Attack Aircraft",
        origin: "Argentina",
        coords: [-38.4161, -63.6167],
        images: [
            "assets/Pucara.jpg",
            "assets/Pucara_Bravo.jpg"
        ],
        specs: { speed: "500 km/h", armament: "2x 20mm cannons, 4x 7.62mm MGs, bombs and rockets", combatRadius: "350 km" },
        inService: 1975,
        users: ["Argentina"],
        status: "Active - Limited Use",
        recognitionFeatures: {
            wings: "Low-mounted, long and straight, with blunt tips.",
            engine: "Two slim turboprop engines on the wings, each with a three-bladed propeller. The propellers spin just behind the cockpit.",
            fuselage: "Slender body with a drooping, pointed nose and a large bubble canopy over two seats, one behind the other. Machine gun slots on the sides below the canopy. Stands on tall landing gear.",
            tail: "T-shaped tail, with the tailplane on top of a tall fin."
        },
        fact: "Named after the stone hill forts of the Andes, the Pucará was built to fly from short, rough airstrips. Argentina based about two dozen on the Falkland Islands in 1982, where they shot down a British Scout helicopter, Argentina's only confirmed air-to-air victory of the war. It was retired from attack duties in 2019, and an upgraded version called the Pucará Fénix was developed for border surveillance.",
        imageCredits: [
            "Photo: Sergio Godoy / Wikimedia Commons / CC BY 3.0 — image modified (cropped)",
            "Photo: Lux Valens / Wikimedia Commons / CC BY-SA 3.0"
        ]
    },
    {
        id: 246,
        name: "FP-5 Flamingo",
        type: "Cruise Missile",
        origin: "Ukraine",
        coords: [50.4501, 30.5234],
        image: "assets/FP5_Flamingo.jpg",
        specs: { speed: "950 km/h", armament: "1,150 kg warhead (claimed)", maximumRange: "3,000 km (claimed)" },
        inService: 2025,
        users: ["Ukraine"],
        status: "Active",
        recognitionFeatures: {
            body: "Very large, fat cigar-shaped fuselage (around 12–14 m long) with a smooth, rounded nose and a long thin probe sticking out of the tip. Far bulkier than a Tomahawk or Storm Shadow, it weighs about 6 tonnes at launch.",
            wings: "One pair of long, straight, fixed wings set well back on the fuselage, under the engine pod, spanning about 6 m. They do not fold. Four small control fins in an X shape sit at the very tail.",
            seeker: "No imaging or radar seeker in the nose. It navigates by satellite (GPS/GNSS) with an anti-jamming antenna and an inertial backup, flying to pre-set coordinates.",
            propulsion: "The giveaway: a large jet engine pod (an AI-25TL turbofan, the same type that powers the L-39 jet trainer) sits on top of the rear fuselage, giving it a V-1 'flying bomb' look. A solid-fuel rocket booster gets it off the ground at launch."
        },
        fact: "The FP-5 Flamingo is a Ukrainian ground-launched cruise missile built by Fire Point, a defence start-up founded after Russia's 2022 invasion. Revealed in August 2025, it is claimed to carry a 1,150 kg warhead over 3,000 km, about twice the range of a Tomahawk Block V, although these figures come from the manufacturer and have not been independently confirmed. It keeps costs low with a simple design: a composite airframe, a repurposed Soviet-era jet trainer engine and satellite guidance instead of terrain-matching cameras. Fire Point says each one costs under US$600,000. Its first reported combat use was against an FSB outpost in Crimea on 30 August 2025, and it was reportedly used in the November 2026 strikes on the Kerch Strait Bridge.",
        imageCredit: "Photo: Krzysztof Popławski / Wikimedia Commons / CC BY 4.0"
    },
    // === ADDED V3.0 ===
    {
        id: 367,
        name: "MiG-21 Fishbed",
        type: "Fighter Aircraft",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        images: [
            "assets/MiG21_Fishbed.jpg",
            "assets/MiG21_Fishbed_Bravo.jpg"
        ],
        specs: {
            speed: "Mach 2.05",
            armament: "23mm GSh-23L, R-60 / R-3S missiles",
            combatRadius: "370 km"
        },
        inService: 1959,
        users: [
            "Libya",
            "Mali",
            "Mozambique",
            "North Korea"
        ],
        status: "Active",
        recognitionFeatures: {
            wings: "Small, sharply swept delta wing (57° leading edge) set at mid-fuselage height, with short fences on the upper surface. A 'tailed delta': it also has separate swept tailplanes.",
            engine: "Single turbojet. The giveaway is the round air intake in the very nose with a movable cone (shock cone) sitting in the middle of it, and a single exhaust nozzle at the tail.",
            fuselage: "Long, slim, tube-like body with a small canopy blending into a spine along the back (a bigger 'hump' on later versions). A long pitot boom sticks out from the top of the nose.",
            tail: "One large, broad swept fin, swept tailplanes set low on the rear fuselage, and a small ventral fin underneath. Usually seen with a big centreline drop tank."
        },
        fact: "The MiG-21 is the most-produced supersonic jet in history: about 11,500 were built between 1959 and 1986, mostly in the Soviet Union but also under licence in India and Czechoslovakia, and China's copy, the J-7, added thousands more. Around 60 countries have flown it. Its delta wing and nose intake made it a fast-climbing interceptor, but it lost speed quickly in turns and its small fuel tanks gave it a short range. By the 2020s operators were retiring it fast: Croatia flew Europe's last MiG-21s until 2024, and India retired its final MiG-21 Bisons in September 2025, after a long run of crashes had earned the type the nickname 'flying coffin'.",
        imageCredits: [
            "Photo: Gojanovic123456789 / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Mihai Zamfirescu (mapn.ro) / Wikimedia Commons / CC BY-SA 3.0"
        ]
    },
    {
        id: 368,
        name: "T-54/T-55",
        type: "Main Battle Tank",
        origin: "Soviet Union",
        coords: [57.9194, 59.965],
        images: [
            "assets/T55.jpg",
            "assets/T55_Bravo.jpg",
            "assets/T55_Charlie.jpg"
        ],
        specs: {
            speed: "50 km/h",
            armament: "100mm D-10T rifled gun",
            operationalRange: "500 km"
        },
        inService: 1948,
        users: [
            "Algeria",
            "Angola",
            "Armenia",
            "Azerbaijan",
            "Cambodia",
            "Central African Republic",
            "Chad",
            "Republic of the Congo",
            "Democratic Republic of the Congo",
            "Cuba",
            "Egypt",
            "Equatorial Guinea",
            "Eritrea",
            "Ethiopia",
            "Georgia",
            "Guinea",
            "Iran",
            "Iraq",
            "Côte d'Ivoire",
            "Laos",
            "Lebanon",
            "Libya",
            "Mali",
            "Mauritania",
            "Mongolia",
            "Mozambique",
            "Myanmar",
            "Namibia",
            "Nicaragua",
            "Nigeria",
            "North Korea",
            "Pakistan",
            "Peru",
            "Russia",
            "Rwanda",
            "Sri Lanka",
            "Somalia",
            "South Sudan",
            "Sudan",
            "Syria",
            "Tanzania",
            "Togo",
            "Uganda",
            "Ukraine",
            "Uruguay",
            "Uzbekistan",
            "Vietnam",
            "Yemen",
            "Zambia",
            "Zimbabwe"
        ],
        status: "Active",
        recognitionFeatures: {
            wheels: "Five large road wheels each side with no return rollers above them, and a clear gap between the first and second wheel. Drive sprocket at the rear. The T-62 looks similar but has wider gaps between its rear wheels.",
            hull: "Low, flat hull with a steep, smooth front plate and long track guards. Spare fuel drums are often strapped to the rear deck.",
            armament: "Long 100 mm D-10T rifled gun with a bore evacuator (a bulge) near the muzzle, a 7.62 mm coaxial machine gun, and often a 12.7 mm DShK on the loader's hatch. Later tanks have an infrared searchlight beside the gun.",
            turret: "Low, smooth, dome-shaped cast turret placed well forward, like an upturned bowl. Much rounder than the angular turrets of modern tanks."
        },
        fact: "The T-54 and its improved version, the T-55, make up the most-produced tank family in history, with an estimated 96,500 to 100,000 built, including China's Type 59 copies and tanks made in Poland and Czechoslovakia. The T-55 arrived in 1958 with protection against nuclear fallout and room for more ammunition. Designed for a war in Europe, it instead fought in almost every conflict of the late 20th century, from the Middle East and Vietnam to Angola and the Gulf War, and dozens of armies still use it. In 2023 Russia pulled old T-54s and T-55s out of storage to send to the war in Ukraine.",
        imageCredits: [
            "Photo: John Harwood / Wikimedia Commons / CC BY 2.0",
            "Photo: Roko Poljak / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Chamal Pathirana / Wikimedia Commons / CC BY-SA 3.0 — image modified (symbols removed)"
        ]
    },
    {
        id: 369,
        name: "Mi-28 Havoc",
        type: "Attack Helicopter",
        origin: "Russia",
        coords: [47.2357, 39.7015],
        images: [
            "assets/Mi28_Havoc.jpg",
            "assets/Mi28_Havoc_Bravo.jpg"
        ],
        specs: {
            speed: "320 km/h",
            armament: "30mm 2A42 cannon, Ataka ATGMs, rockets",
            range: "435 km"
        },
        inService: 2009,
        users: [
            "Russia",
            "Algeria",
            "Iraq",
            "Uganda",
            "Iran"
        ],
        status: "Active",
        recognitionFeatures: {
            rotors: "Five-blade main rotor. On the Mi-28N/NM a round radar dome sits on top of the rotor mast. The tail rotor is unusual: four blades set in an 'X' (scissor) shape instead of evenly spaced.",
            engine: "Two turboshaft engines in separate pods high on either side of the fuselage, with their exhausts bent downwards and outwards to reduce the heat signature.",
            fuselage: "Classic gunship shape: stepped tandem cockpits with flat armoured glass, gunner in front and pilot behind and higher. A 30 mm cannon on a turret under the nose, and short stub wings with two weapons pylons each.",
            tail: "Long, slim tail boom ending in a swept fin, with the scissor tail rotor on the right-hand side. Fixed wheeled undercarriage with a tailwheel."
        },
        fact: "The Mi-28 was designed as the Soviet answer to the American AH-64 Apache and first flew in 1982, but it lost the Soviet army's competition to the Kamov Ka-50 and only entered Russian service in 2009, as the night-capable Mi-28N 'Night Hunter'. Its two cockpits are armoured and the crew sit in energy-absorbing seats, and a small compartment in the fuselage can carry two or three people to rescue a downed crew. It has seen heavy combat in Syria and Ukraine, and the upgraded Mi-28NM can fire the long-range LMUR missile. In early 2026 Iran began receiving export Mi-28NEs.",
        imageCredits: [
            "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Anna Zvereva / Wikimedia Commons / CC BY-SA 2.0"
        ]
    },
    {
        id: 370,
        name: "DF-17",
        type: "Medium-Range Ballistic Missile",
        origin: "China",
        coords: [39.9042, 116.4074],
        image: "assets/DF17.jpg",
        specs: {
            speed: "Mach 5–10 (glide vehicle)",
            armament: "DF-ZF hypersonic glide vehicle",
            maximumRange: "1,800–2,500 km"
        },
        inService: 2019,
        users: [
            "China"
        ],
        status: "Active",
        recognitionFeatures: {
            wheels: "Carried on a large 10×10 wheeled transporter-erector-launcher with a flat-fronted, boxy armoured cab.",
            hull: "Long, flat launcher bed with equipment lockers running along the sides beneath the missile.",
            armament: "A single missile with a very unusual tip: instead of a pointed cone it ends in a flat, wedge-shaped glider (the DF-ZF) with a sharp nose and angled fins, sitting on top of a plain cylindrical rocket booster.",
            turret: "No turret. The missile lies flat for travel and is raised upright by the launcher to fire."
        },
        fact: "The DF-17 was first shown in public at China's National Day parade in October 2019, and a 2020 US Air Force study called it the first missile with a hypersonic glide vehicle to be operationally deployed. Instead of flying a predictable ballistic arc, its rocket booster (taken from the DF-16) releases the DF-ZF glider, which skims through the upper atmosphere at Mach 5–10 and can manoeuvre on the way down, making it far harder to track and shoot down. With a range of about 1,800–2,500 km, analysts expect it would be aimed at targets such as US bases on Okinawa. Chinese commentators say it carries a conventional warhead, but US intelligence believes it could also be nuclear-armed.",
        imageCredit: "Photo: 颐园居 / Wikimedia Commons / CC BY-SA 4.0 — image modified (symbols removed)"
    },
    {
        id: 371,
        name: "IRIS-T SLM",
        type: "Air Defense System",
        origin: "Germany",
        coords: [47.7667, 9.1667],
        image: "assets/IRIS_T_SLM.jpg",
        specs: {
            speed: "Mach 3 (interceptor)",
            armament: "8 IRIS-T SL missiles per launcher",
            engagementRange: "40 km"
        },
        inService: 2022,
        users: [
            "Germany",
            "Ukraine",
            "Egypt",
            "Estonia"
        ],
        status: "Active",
        recognitionFeatures: {
            wheels: "Mounted on a MAN military truck (8×8 on most launchers, a 6×6 on lighter ones) with a large, square cab.",
            hull: "Flat rear bed with a tall equipment box behind the cab and the launcher frame at the very back.",
            armament: "Eight square canisters in two rows of four, raised almost vertical to fire. The missiles launch straight up and then turn towards their target.",
            turret: "No turret. The canister pack is raised on a hydraulic arm at the rear. The radar (usually a Hensoldt TRML-4D) and the command post ride on separate trucks."
        },
        fact: "IRIS-T SLM is a German medium-range air defence system made by Diehl Defence. Its missile is a surface-launched version of the IRIS-T air-to-air missile with a larger rocket motor and a nose cone that drops away after launch. Ukraine received the first operational system in October 2022, two years before Germany's own air force, and Ukrainian officials have reported very high interception rates against Russian cruise missiles and drones. A fire unit combines a radar, a command post and three launchers with eight missiles each, and the system is part of the European Sky Shield Initiative, with orders from several more European countries.",
        imageCredit: "Photo: Boevaya mashina / Wikimedia Commons / CC BY-SA 4.0 — image modified (symbols removed)"
    },
    {
        id: 372,
        name: "INS Vikrant",
        type: "Naval Vessel",
        origin: "India",
        coords: [9.9312, 76.2673],
        images: [
            "assets/INS_Vikrant.jpg",
            "assets/INS_Vikrant_Bravo.jpg"
        ],
        specs: {
            speed: "28 knots",
            armament: "Air wing of 30 aircraft (MiG-29K + helicopters)",
            operationalRange: "7,500 nautical miles"
        },
        inService: 2022,
        users: [
            "India"
        ],
        status: "Active",
        recognitionFeatures: {
            size: "Medium-sized aircraft carrier: 262 m long and about 45,000 tonnes, far smaller than a US supercarrier.",
            masts: "A single compact island on the right-hand (starboard) side, topped by a tall mast carrying radars, with a large radome beside it.",
            armament: "Flies MiG-29K jets and helicopters. Barak 8 missile launchers and AK-630 guns for self-defence. No catapults: jets take off from a ski-jump and land on arrester wires.",
            superstructure: "The island sits roughly midway along the deck, well behind the bow ramp. The flight deck has an angled landing strip.",
            hull: "The giveaway is the sharply upswept ski-jump ramp at the bow. The flight deck overhangs a plain grey hull."
        },
        fact: "INS Vikrant (R11) is the first aircraft carrier designed and built in India. It was built by Cochin Shipyard in Kochi and commissioned on 2 September 2022, taking the name of India's first carrier, a former British ship that served from 1961 to 1997. Like INS Vikramaditya, it launches jets from a ski-jump instead of catapults, flying MiG-29K fighters while India waits for the Rafale M jets it ordered from France in 2025. India says about 76% of the ship's material and equipment was made in India, putting it among the few countries able to build their own carriers.",
        imageCredits: [
            "Photo: Indian Navy / Wikimedia Commons / GODL-India",
            "Photo: Cochin Shipyard Limited / Wikimedia Commons / GODL-India"
        ]
    },
    {
        id: 373,
        name: "Xi'an Y-20 Kunpeng",
        type: "Transport Aircraft",
        origin: "China",
        coords: [34.3416, 108.9398],
        images: [
            "assets/Y20_Kunpeng.jpg",
            "assets/Y20_Kunpeng_Bravo.jpg"
        ],
        specs: {
            speed: "920 km/h",
            armament: "Cargo/Troops",
            range: "4,000 km (with 66 t payload)"
        },
        inService: 2016,
        users: [
            "China"
        ],
        status: "Active",
        recognitionFeatures: {
            wings: "High-mounted swept wing with drooping tips (anhedral), carrying four engines in pods under the wing.",
            engine: "Four turbofans. Early aircraft use Russian D-30KP-2 engines; newer ones have China's own WS-20, in fatter, rounder nacelles.",
            fuselage: "Very wide, fat body with a rounded nose and the cockpit windows set high. Large landing-gear bulges low on each side and a loading ramp under the upswept rear.",
            tail: "T-tail: a tall swept fin with the tailplane on top, much like the American C-17. Unlike the C-17, it has no winglets on its wingtips."
        },
        fact: "The Y-20, nicknamed Kunpeng after a giant bird of Chinese myth, is China's first home-grown heavy military transport. It first flew in 2013 and entered PLA Air Force service in 2016. It can lift about 66 tonnes, and Chinese state media say it can carry two Type 15 light tanks. Its shape is often compared to the American C-17. Early aircraft flew on Russian D-30 engines until China's own WS-20 was ready, and the family now includes the YY-20A, which refuels other aircraft in flight. Around 100 have been built, and Chinese fans call it 'Chubby Girl' (Pang Niu) because of its fat fuselage.",
        imageCredits: [
            "Photo: Alert5 / Wikimedia Commons / CC BY-SA 4.0 — image modified (symbols removed)",
            "Photo: Ministry of Defence of the Russian Federation / Wikimedia Commons / CC BY 4.0"
        ]
    },
    {
        id: 374,
        name: "BMP-1",
        type: "IFV",
        origin: "Soviet Union",
        coords: [55.441, 65.3411],
        images: [
            "assets/BMP1.jpg",
            "assets/BMP1_Bravo.jpg"
        ],
        specs: { speed: "65 km/h", armament: "73mm 2A28 Grom", operationalRange: "600 km" },
        inService: 1966,
        users: ["Russia", "Ukraine", "Poland", "Greece", "Bulgaria", "Belarus", "Kazakhstan", "Kyrgyzstan", "Azerbaijan", "Mongolia", "Cuba", "Vietnam", "India", "Iran", "Syria", "Libya", "Ethiopia", "Sudan", "Myanmar", "Cambodia", "Sri Lanka"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Tracked, with six road wheels and three return rollers per side. Drive sprocket at the front.",
            hull: "Very low hull with a sharply pointed, ribbed nose. Four roof hatches over the troop compartment and two rear doors, which double as fuel tanks.",
            armament: "Short, stubby 73mm low-pressure gun, with a rail for a Malyutka (AT-3 Sagger) anti-tank missile above it.",
            turret: "Small, low, cone-shaped one-man turret in the middle of the hull."
        },
        fact: "The BMP-1 was the first mass-produced infantry fighting vehicle: its troops could fight from inside through firing ports rather than just ride to battle. More than 20,000 were built in the Soviet Union alone.",
        imageCredits: [
            "Photo: Kalabaha1969 / Wikimedia Commons / CC0",
            "Photo: Łukasz Golowanow, Konflikty.pl / Wikimedia Commons / Attribution"
        ]
    },
    {
        id: 375,
        name: "BTR-80",
        type: "APC",
        origin: "Soviet Union",
        coords: [55.3949, 43.8408],
        images: [
            "assets/BTR80_v2.jpg",
            "assets/BTR80_Bravo.jpg"
        ],
        specs: { speed: "80 km/h", armament: "14.5mm KPVT heavy MG", operationalRange: "600 km" },
        inService: 1986,
        users: ["Russia", "Afghanistan", "Algeria", "Angola", "Armenia", "Azerbaijan", "Bangladesh", "Belarus", "Burundi", "Chad", "Colombia", "Djibouti", "Georgia", "Hungary", "Indonesia", "Iraq", "Côte d'Ivoire", "Kazakhstan", "Kyrgyzstan", "Moldova", "Mongolia", "Myanmar", "Nicaragua", "North Korea", "North Macedonia", "Pakistan", "Serbia", "Sri Lanka", "Sudan", "Syria", "Tajikistan", "Turkmenistan", "Uganda", "Ukraine", "Uzbekistan", "Venezuela", "Yemen"],
        status: "Active",
        recognitionFeatures: {
            wheels: "8x8, with a slightly wider gap between the second and third wheels.",
            hull: "Long, boat-shaped hull with a sloping nose. A two-part side door sits between the second and third wheels, which the older BTR-70 does not have.",
            armament: "14.5mm KPVT heavy machine gun with a coaxial 7.62mm PKT. The newer BTR-82A has a 30mm cannon instead.",
            turret: "Small, cone-shaped one-man turret, with six smoke-grenade launchers across its rear."
        },
        fact: "The BTR-80 swims using a single waterjet at the rear, and its central tyre-inflation system lets it keep driving with punctured tyres. It is the base for the BTR-82A, which looks almost the same but carries a 30mm cannon.",
        imageCredits: [
            "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0 — image modified (cropped, background vehicle and markings removed)",
            "Photo: Wikimedia Commons / Public Domain"
        ]
    },
    {
        id: 376,
        name: "K21",
        type: "IFV",
        origin: "South Korea",
        coords: [35.228, 128.6811],
        images: [
            "assets/K21.jpg",
            "assets/K21_Bravo.jpg"
        ],
        specs: { speed: "70 km/h", armament: "40mm K40 autocannon", operationalRange: "500 km" },
        inService: 2009,
        users: ["South Korea"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Tracked, with six rubber-tyred road wheels per side. Drive sprocket at the front.",
            hull: "Low, angular hull with a sloped front and flat sides. Flotation bags are stowed along the sides for crossing rivers.",
            armament: "40mm cannon, one of the largest on any IFV, with a coaxial 7.62mm machine gun.",
            turret: "Two-man turret with flat, slab-sided armour and sensor heads on the roof."
        },
        fact: "The K21 swims rivers by inflating flotation bags along its sides, and its 40mm gun is one of the biggest fitted to an infantry fighting vehicle. Its hull is aluminium, with glass-fibre and ceramic composite armour to keep the weight down.",
        imageCredits: [
            "Photo: Republic of Korea Armed Forces / Wikimedia Commons / CC BY-SA 2.0",
            "Photo: Spc. Joe Cantu / U.S. Army / Public Domain"
        ]
    },
    {
        id: 377,
        name: "AMPV",
        type: "APC",
        origin: "United States",
        coords: [39.9626, -76.7277],
        images: [
            "assets/AMPV.jpg",
            "assets/AMPV_Bravo.jpg"
        ],
        specs: { speed: "61 km/h", armament: "12.7mm M2 heavy MG", operationalRange: "362 km" },
        inService: 2023,
        users: ["United States"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Tracked, using the M2 Bradley's running gear: six road wheels per side.",
            hull: "Tall, boxy, turretless Bradley hull with a high, flat roof and a large rear ramp. Much bigger than the M113 it replaces.",
            armament: "Usually a single 12.7mm machine gun on a small open-top mount. Medical versions are unarmed.",
            turret: "Most have no turret. A newer version adds a remote turret with a 30mm cannon."
        },
        fact: "The AMPV replaces the Vietnam-era M113 in US armoured brigades. It is a turretless Bradley that comes in five versions: general purpose, mission command, mortar carrier, medical evacuation and medical treatment.",
        imageCredits: [
            "Photo: Spc. Michelle Lessard-Terry / U.S. Army / Public Domain",
            "Photo: Maj. Carson Petry / U.S. Army / Public Domain"
        ]
    },
    {
        id: 378,
        name: "FV432",
        type: "APC",
        origin: "United Kingdom",
        coords: [52.7009, -2.5156],
        images: [
            "assets/FV432.jpg",
            "assets/FV432_Bravo.jpg"
        ],
        specs: { speed: "52 km/h", armament: "7.62mm L7 GPMG", operationalRange: "580 km" },
        inService: 1963,
        users: ["United Kingdom", "Ukraine", "Mozambique"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Tracked, with five road wheels per side.",
            hull: "Tall, flat-sided steel box with a sloped nose, a large circular roof hatch over the troop compartment and one big rear door. Upgraded Bulldogs carry extra slab armour.",
            armament: "Usually a single 7.62mm GPMG at the commander's cupola.",
            turret: "No turret on most. A few were fitted with a 30mm Rarden cannon turret."
        },
        fact: "The FV432 has served the British Army since 1963. Upgraded Mark 3 versions, named Bulldog, went to Iraq from 2007 with extra armour, and the UK has since sent some to Ukraine.",
        imageCredits: [
            "Photo: Kaitseliit / Wikimedia Commons / CC BY 2.0",
            "Photo: Simon Q / Wikimedia Commons / CC BY 2.0"
        ]
    },
    {
        id: 379,
        name: "Ratel",
        type: "IFV",
        origin: "South Africa",
        coords: [-26.2125, 28.2626],
        images: [
            "assets/Ratel.jpg",
            "assets/Ratel_Bravo_v2.jpg"
        ],
        specs: { speed: "105 km/h", armament: "20mm cannon (Ratel 20) / 90mm gun (Ratel 90)", operationalRange: "1,000 km" },
        inService: 1976,
        users: ["South Africa", "Cameroon", "Central African Republic", "Djibouti", "Ghana", "Jordan", "Libya", "Morocco", "Rwanda", "Senegal", "Yemen", "Zambia"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6x6, with three large wheels per side.",
            hull: "Long, tall, slab-sided hull. The driver sits at the very front behind large bulletproof windows, and there are firing ports along the sides.",
            armament: "Depends on the version: a 20mm cannon (Ratel 20), a 60mm mortar (Ratel 60) or a 90mm gun (Ratel 90).",
            turret: "Two-man turret set behind the driver's cab."
        },
        fact: "Ratel is Afrikaans for the honey badger. It was the first wheeled infantry fighting vehicle to enter service anywhere, and its long range suited South Africa's Border War in the vast bush of Angola and Namibia.",
        imageCredits: [
            "Photo: Bob Adams / Wikimedia Commons / CC BY-SA 2.0",
            "Photo: Freedom's Falcon / Wikimedia Commons / CC BY-SA 4.0 — image modified (cropped, flag removed)"
        ]
    },
    {
        id: 380,
        name: "BMD-4M",
        type: "IFV",
        origin: "Russia",
        coords: [55.441, 65.3411],
        images: [
            "assets/BMD4M.jpg",
            "assets/BMD4M_Bravo.jpg"
        ],
        specs: { speed: "70 km/h", armament: "100mm 2A70 + 30mm 2A72", operationalRange: "500 km" },
        inService: 2016,
        users: ["Russia"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Tracked, with five small road wheels and four return rollers per side. Adjustable suspension lowers the hull.",
            hull: "Small, low, flat hull with a pointed, boat-shaped nose. Much smaller than a BMP.",
            armament: "100mm gun that can also fire anti-tank missiles, a 30mm cannon beside it and a 7.62mm machine gun.",
            turret: "Bakhcha-U turret, the same as the much larger BMP-3's, with a 30mm cannon mounted alongside the 100mm gun."
        },
        fact: "The BMD-4M is light enough to be dropped by parachute from transport aircraft such as the Il-76, yet it carries the same heavy turret as the BMP-3. Deliveries to Russia's airborne troops began in 2015, and it officially entered service in 2016.",
        imageCredits: [
            "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Dmitriy Fomin / Wikimedia Commons / CC BY 2.0 — image modified (symbols removed)"
        ]
    },
    {
        id: 381,
        name: "Dardo",
        type: "IFV",
        origin: "Italy",
        coords: [44.1025, 9.8241],
        images: [
            "assets/Dardo.jpg",
            "assets/Dardo_Bravo.jpg"
        ],
        specs: { speed: "70 km/h", armament: "25mm Oerlikon KBA", operationalRange: "600 km" },
        inService: 1998,
        users: ["Italy"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Tracked, with six rubber-lined road wheels and three return rollers per side, partly hidden by side skirts.",
            hull: "Angular hull with a sloped glacis, side skirts and a rear ramp.",
            armament: "25mm cannon with a coaxial 7.62mm machine gun. A TOW anti-tank missile launcher can be fitted on each side of the turret.",
            turret: "Two-man Hitfist turret on the roof."
        },
        fact: "Only 200 Dardos were built, against a planned 500, after cuts to Italy's defence budget. They serve with the Bersaglieri regiments and have been used in Iraq and Afghanistan.",
        imageCredits: [
            "Photo: Spc. Uriel Ramirez / U.S. Army / Public Domain — image modified (symbols removed)",
            "Photo: Italian Army / esercito.difesa.it / CC BY 2.5"
        ]
    },
    {
        id: 382,
        name: "VBTP-MR Guarani",
        type: "APC",
        origin: "Brazil",
        coords: [-19.4658, -44.2467],
        images: [
            "assets/Guarani.jpg",
            "assets/Guarani_Bravo.jpg"
        ],
        specs: { speed: "110 km/h", armament: "12.7mm M2 (REMAX) or 30mm (UT-30BR)", operationalRange: "600 km" },
        inService: 2014,
        users: ["Brazil", "Ghana", "Lebanon", "Philippines"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6x6, with three large, evenly spaced wheels per side.",
            hull: "Tall, boxy, amphibious hull with a sharp wedge-shaped nose and a trim vane folded on the front.",
            armament: "Usually a 12.7mm machine gun in a remote weapon station. Some have a 30mm cannon turret.",
            turret: "Small remote weapon station on the roof, or the larger UT-30BR turret on the IFV version."
        },
        fact: "The Guarani is built by Iveco at Sete Lagoas in Brazil to replace the Brazilian Army's old EE-11 Urutu. Brazil's contract covers 2,044 vehicles, to be delivered between 2012 and 2030.",
        imageCredits: [
            "Photo: Exército Brasileiro / Wikimedia Commons / CC BY 2.0 — image modified (symbols removed)",
            "Photo: Ministério da Defesa / Wikimedia Commons / CC BY 2.0 — image modified (symbols removed)"
        ]
    },
    {
        id: 383,
        name: "Type 89 IFV",
        type: "IFV",
        origin: "Japan",
        coords: [35.5714, 139.3734],
        images: [
            "assets/Type89_IFV.jpg",
            "assets/Type89_IFV_Bravo.jpg"
        ],
        specs: { speed: "70 km/h", armament: "35mm Oerlikon KDE", operationalRange: "400 km" },
        inService: 1989,
        users: ["Japan"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Tracked, with six road wheels and three return rollers per side. Idler at the rear.",
            hull: "Long, low, flat-sided hull with a sloped front.",
            armament: "35mm cannon and coaxial 7.62mm machine gun, plus a Type 79 Jyu-MAT anti-tank missile launcher on each side of the turret.",
            turret: "Large, boxy two-man turret, with the boxy missile launchers mounted on its sides."
        },
        fact: "Only 68 Type 89s were built between 1989 and 2004, and most serve with the 11th Infantry Regiment of the 7th Division in Hokkaido, Japan's only armoured division.",
        imageCredits: [
            "Photo: Toshinori baba / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Los688 / Wikimedia Commons / CC0"
        ]
    },
    {
        id: 384,
        name: "T-15 Armata",
        type: "IFV",
        origin: "Russia",
        coords: [57.9194, 59.965],
        images: [
            "assets/T15.jpg",
            "assets/T15_Bravo.jpg"
        ],
        specs: { speed: "70 km/h", armament: "30mm 2A42 + 4 Kornet ATGMs", operationalRange: "550 km" },
        inService: 2015,
        notInService: "Not in service (first shown 2015)",
        inServiceEstimated: true,
        users: ["Russia"],
        status: "Prototype / Trials",
        recognitionFeatures: {
            wheels: "Tracked, with seven large road wheels per side: the same running gear as the T-14 tank.",
            hull: "Huge, long, tall hull with the engine at the front, so troops leave by a rear ramp. Covered in slab-sided armour panels.",
            armament: "30mm cannon, a 7.62mm machine gun and four Kornet anti-tank missiles in two pairs.",
            turret: "Unmanned, remote-controlled Bumerang-BM turret, with the missile launchers on either side."
        },
        fact: "At nearly 50 tonnes, the T-15 is one of the heaviest infantry fighting vehicles ever built, and heavier than most tanks. It was first shown in the 2015 Victory Day parade, but only a small number have been built and it has not entered regular service.",
        imageCredits: [
            "Photo: Nickel nitride / Wikimedia Commons / CC0 — image modified (symbols removed)",
            "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0 — image modified (symbols removed)"
        ]
    },
    {
        id: 385,
        name: "WZ551 (Type 92)",
        type: "IFV",
        origin: "China",
        coords: [29.563, 106.5516],
        images: [
            "assets/WZ551.jpg",
            "assets/WZ551_Bravo.jpg"
        ],
        specs: { speed: "85 km/h", armament: "25mm ZPT-90 cannon", operationalRange: "800 km" },
        inService: 1990,
        users: ["China", "Algeria", "Angola", "Argentina", "Bosnia and Herzegovina", "Burkina Faso", "Burundi", "Cameroon", "Chad", "Djibouti", "Equatorial Guinea", "Ethiopia", "Gabon", "Guinea", "Indonesia", "Iran", "Côte d'Ivoire", "Kenya", "Laos", "Mali", "Mauritania", "Mozambique", "Myanmar", "Nepal", "Niger", "Oman", "Papua New Guinea", "Pakistan", "Senegal", "Sri Lanka", "Sudan", "Tanzania", "Venezuela", "Zambia", "Zimbabwe"],
        status: "Active",
        recognitionFeatures: {
            wheels: "6x6, with three large wheels per side.",
            hull: "Boxy, boat-shaped amphibious hull with a sloped front and a trim vane, and waterjets at the rear.",
            armament: "25mm cannon with a coaxial 7.62mm machine gun on the IFV. APC versions carry a 12.7mm machine gun.",
            turret: "Small one-man turret on the roof."
        },
        fact: "The WZ551 looks so much like France's VAB that it is often mistaken for one, although it is larger inside. Its family includes the ZSL-92 IFV and the PTL-02 100mm wheeled tank destroyer.",
        imageCredits: [
            "Photo: Chamal Pathirana / Wikimedia Commons / CC BY-SA 3.0",
            "Photo: Negi / Wikimedia Commons / CC BY-SA 3.0 — image modified (symbols removed)"
        ]
    },
    {
        id: 386,
        name: "AIFV (YPR-765)",
        type: "IFV",
        origin: "United States",
        coords: [37.3382, -121.8863],
        images: [
            "assets/AIFV.jpg",
            "assets/AIFV_Bravo.jpg"
        ],
        specs: { speed: "61 km/h", armament: "25mm Oerlikon KBA", operationalRange: "490 km" },
        inService: 1977,
        users: ["Bahrain", "Chile", "Egypt", "Jordan", "Lebanon", "Morocco", "Malaysia", "Philippines", "Turkey", "United Arab Emirates", "Ukraine"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Tracked, with five road wheels per side, like the M113 it was developed from.",
            hull: "M113-style aluminium box with sloped upper sides, firing ports with vision blocks and a rear ramp.",
            armament: "25mm cannon with a coaxial 7.62mm machine gun. Some versions carry only a 12.7mm machine gun.",
            turret: "Small one-man turret on the right of the hull, behind the engine."
        },
        fact: "FMC developed the AIFV from the M113, but the US Army chose the Bradley instead. The Netherlands bought it as the YPR-765, and Belgium and Turkey built it under licence.",
        imageCredits: [
            "Photo: U.S. Naval Forces Central Command / Wikimedia Commons / Public Domain — image modified (symbols removed)",
            "Photo: Alf van Beem / Wikimedia Commons / CC0 — image modified (symbols removed)"
        ]
    },
    {
        id: 387,
        name: "M88 Recovery Vehicle",
        type: "Armoured Recovery Vehicle",
        origin: "United States",
        coords: [39.9626, -76.7277],
        images: [
            "assets/M88.jpg",
            "assets/M88_Bravo.jpg"
        ],
        specs: { speed: "48 km/h (M88A2)", armament: "12.7mm M2 heavy MG", operationalRange: "322 km (M88A2)" },
        inService: 1961,
        users: ["United States", "Australia", "Austria", "Bahrain", "Brazil", "Egypt", "Greece", "Iraq", "Israel", "Jordan", "Kuwait", "Lebanon", "Morocco", "Pakistan", "Poland", "Portugal", "Saudi Arabia", "Spain", "Sudan", "Taiwan", "Thailand", "Tunisia", "Turkey", "Ukraine"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Tracked, with six road wheels per side. The M88A2 has armoured skirts over the top of the tracks.",
            hull: "Tall, slab-sided box hull with a raised crew cab at the front and a large dozer spade across the bow.",
            armament: "A single 12.7mm machine gun on the commander's cupola.",
            turret: "No turret. A long A-frame crane boom lies folded along the top of the hull and swings up over the front to lift engines or turrets."
        },
        fact: "The M88 has recovered US tanks since 1961. The current M88A2 Hercules entered service in 1997 because two older M88A1s were needed to tow a single M1 Abrams; its winch can pull 70 tons on a single line and its crane can lift 35 tons.",
        imageCredits: [
            "Photo: U.S. Army / Miriam Schraml / Public Domain — image modified (cropped, background vehicle removed)",
            "Photo: U.S. Army / Spc. Francisco Torres / Public Domain — image modified (cropped)"
        ]
    },
    {
        id: 388,
        name: "BREM-1",
        type: "Armoured Recovery Vehicle",
        origin: "Soviet Union",
        coords: [57.9194, 59.965],
        images: [
            "assets/BREM1.jpg",
            "assets/BREM1_Bravo.jpg"
        ],
        specs: { speed: "60 km/h", armament: "12.7mm NSVT heavy MG", operationalRange: "700 km" },
        inService: 1975,
        users: ["Russia", "Ukraine", "Belarus", "Armenia", "Azerbaijan", "Iraq", "Iran", "Syria"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Tracked, with six large road wheels and three small return rollers per side: the T-72's running gear.",
            hull: "T-72 tank hull with the turret removed, a large dozer blade across the front and a cargo platform with big stowage boxes on the rear deck.",
            armament: "A 12.7mm machine gun on the commander's cupola.",
            turret: "No turret. A hydraulic crane is folded along the left side of the hull."
        },
        fact: "The BREM-1 is a T-72 tank converted into a recovery vehicle. Its crane can lift 12 tonnes, enough to lift out a tank's engine in the field, and its winch can pull up to 100 tonnes with pulleys, so it can drag stuck or knocked-out tanks clear, even under fire.",
        imageCredits: [
            "Photo: Andshel / Wikimedia Commons / CC BY-SA 3.0 — image modified (cropped, bystander removed)",
            "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0 — image modified (cropped)"
        ]
    },
    {
        id: 389,
        name: "UR-77 Meteorit",
        type: "Mine-Clearing Vehicle",
        origin: "Soviet Union",
        coords: [49.9935, 36.2304],
        images: [
            "assets/UR77.jpg",
            "assets/UR77_Bravo.jpg"
        ],
        specs: { speed: "60 km/h", armament: "2 rocket-propelled mine-clearing line charges", operationalRange: "500 km" },
        inService: 1978,
        users: ["Russia", "Ukraine", "Azerbaijan", "Syria"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Tracked, with seven road wheels per side and the drive sprocket at the front: the 2S1 Gvozdika howitzer's chassis.",
            hull: "Low, flat, boat-shaped hull with the engine and driver at the front, and a hinged armoured box on the rear deck.",
            armament: "A large twin-rail rocket launcher that tilts up out of the rear box to fire explosive hoses across a minefield.",
            turret: "No turret. When ready to fire, the launcher rears up at a steep angle, topped by a large round cover."
        },
        fact: "The UR-77 fires a rocket that drags an explosive hose across a minefield; when it detonates, it clears a lane about 6 metres wide and up to 90 metres long. In Syria and Ukraine its line charges have also been used to flatten buildings and trench lines.",
        imageCredits: [
            "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0 — image modified (cropped)",
            "Photo: Aleksandr Vasilevich / Wikimedia Commons / CC BY 4.0 — image modified (cropped)"
        ]
    },
    {
        id: 390,
        name: "Biber",
        type: "Armoured Vehicle Launched Bridge",
        origin: "West Germany",
        coords: [54.3233, 10.1228],
        images: [
            "assets/Biber.jpg",
            "assets/Biber_Bravo.jpg"
        ],
        specs: { speed: "62 km/h", armament: "None (smoke grenade launchers only)", operationalRange: "450 km" },
        inService: 1975,
        users: ["Germany", "Ukraine", "Italy", "Denmark", "Chile", "Poland"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Tracked, with seven road wheels per side: the Leopard 1 tank's running gear.",
            hull: "Turretless Leopard 1 hull with a support blade across the front for the bridge to rest on.",
            armament: "Unarmed apart from smoke grenade launchers.",
            turret: "No turret. Two 11-metre bridge halves are stacked flat on top of each other above the hull."
        },
        fact: "Unlike scissor bridges that unfold upwards, the Biber slides its two 11-metre halves out horizontally and joins them into a 22-metre bridge, which keeps it low and hard to spot. It can span a 20-metre gap in two to three minutes without the crew leaving the vehicle. Germany has sent Bibers to Ukraine.",
        imageCredits: [
            "Photo: Marco Dorow / Wikimedia Commons / Public Domain — image modified (symbols removed)",
            "Photo: Bundeswehr-Fotos / Wikimedia Commons / CC BY 2.0 — image modified (cropped, symbols removed)"
        ]
    },
    {
        id: 391,
        name: "Kodiak",
        type: "Combat Engineer Vehicle",
        origin: "Switzerland / Germany",
        coords: [46.758, 7.628],
        images: [
            "assets/Kodiak.jpg",
            "assets/Kodiak_Bravo.jpg"
        ],
        specs: { speed: "68 km/h", armament: "Remote weapon station (machine gun or 40mm grenade launcher)", operationalRange: "500 km" },
        inService: 2009,
        users: ["Switzerland", "Netherlands", "Sweden", "Singapore", "Germany"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Tracked, with seven road wheels per side: the Leopard 2 tank's running gear.",
            hull: "Leopard 2 hull with a new boxy superstructure, split crew cabs at the front corners and a wide dozer blade or mine plough on the bow.",
            armament: "Usually a remote weapon station with a machine gun, plus smoke grenade launchers.",
            turret: "No turret. A long excavator arm with two joints sits in the middle of the front, between the crew cabs."
        },
        fact: "The Kodiak was developed for the Swiss Army from surplus Leopard 2 tanks. Its excavator arm can move up to 200 cubic metres of earth an hour, and the bucket can be swapped for other tools, such as a large grab, to clear obstacles while the crew stays under armour.",
        imageCredits: [
            "Photo: Rheinmetall Defence / Wikimedia Commons / CC BY-SA 4.0 — image modified (cropped, name lettering removed)",
            "Photo: Rheinmetall Defence / Wikimedia Commons / CC BY-SA 4.0 — image modified (cropped)"
        ]
    },
    {
        id: 392,
        name: "S-300 (SA-10 / SA-20)",
        type: "Air Defense System",
        origin: "Soviet Union",
        coords: [55.7558, 37.6173],
        images: [
            "assets/S300.jpg",
            "assets/S300_Bravo.jpg"
        ],
        specs: { speed: "Mach 6 (48N6 missile)", armament: "48N6 / 5V55 missiles, 4 per launcher", engagementRange: "Up to 195 km (S-300PMU-2)" },
        inService: 1978,
        users: ["Russia", "Ukraine", "Belarus", "China", "Algeria", "Armenia", "Azerbaijan", "Bulgaria", "Egypt", "Iran", "Kazakhstan", "Venezuela", "Vietnam"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Wheeled: either a big 8x8 truck (S-300PS) or a tractor unit pulling a semi-trailer (S-300PMU-2).",
            hull: "Long launcher vehicle with a large cab at the front and the missile tubes on a hinged frame behind it.",
            armament: "Four large, smooth missile tubes. They lie flat for travel and are raised to stand straight up for launch.",
            turret: "No turret. The search and fire-control radars ride on separate vehicles."
        },
        fact: "First fielded in 1978, the S-300 is one of the most widely used long-range air defence systems in the world. Its missiles launch straight up out of their tubes and then turn towards the target, so the launcher never needs to rotate. Both Russia and Ukraine operate it, and the newer S-400 was developed from it.",
        imageCredits: [
            "Photo: Andrey Korchagin / Wikimedia Commons / CC BY-SA 2.0 — image modified (cropped, another vehicle and lettering removed)",
            "Photo: George Chernilevsky / Wikimedia Commons / CC BY-SA 3.0 — image modified (cropped)"
        ]
    },
    {
        id: 393,
        name: "NASAMS",
        type: "Air Defense System",
        origin: "Norway / United States",
        coords: [59.6689, 9.6502],
        images: [
            "assets/NASAMS.jpg",
            "assets/NASAMS_Launcher.jpg"
        ],
        specs: { speed: "Mach 4 (AMRAAM)", armament: "AIM-120 AMRAAM, AMRAAM-ER and AIM-9X, 6 per launcher", engagementRange: "25 km (AMRAAM); further with AMRAAM-ER" },
        inService: 1994,
        users: ["Norway", "United States", "Australia", "Chile", "Denmark", "Finland", "Hungary", "Indonesia", "Lithuania", "Netherlands", "Oman", "Qatar", "Spain", "Ukraine"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Usually a towed trailer or a truck-mounted launcher; some versions sit on light 4x4 vehicles.",
            hull: "Low launcher platform that is levelled on stabiliser legs before firing.",
            armament: "Six box-shaped missile canisters in two rows of three, tilted up at an angle to fire.",
            turret: "No turret. The radar and the fire control centre are on separate vehicles."
        },
        fact: "NASAMS fires the same AMRAAM missiles that fighter jets carry, so an air force can share one stock of missiles between its aircraft and its ground launchers. It helps guard the airspace over Washington, D.C., and Ukraine has used it to shoot down Russian cruise missiles and drones.",
        imageCredits: [
            "Photo: Soldatnytt / Wikimedia Commons / CC BY 2.0 — image modified (cropped)",
            "Photo: Outisnn / Wikimedia Commons / CC BY-SA 3.0 — image modified (cropped to the launcher, lettering removed)"
        ]
    },
    {
        id: 394,
        name: "Zoopark-1",
        type: "Counter-Battery Radar",
        origin: "Soviet Union",
        coords: [54.1931, 37.6177],
        images: [
            "assets/Zoopark.jpg",
            "assets/Zoopark_Bravo.jpg"
        ],
        specs: { speed: "61 km/h (MT-LBu chassis)", armament: "None (radar)", maximumRange: "Detects shells up to 30 km away, rockets up to 50 km" },
        inService: 1989,
        users: ["Russia"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Tracked, with seven road wheels per side: the MT-LBu armoured tractor chassis.",
            hull: "Long, low, flat-sided armoured box hull with a wide grille across the roof.",
            armament: "Unarmed.",
            turret: "No turret. A large flat radar panel at the rear folds down for travel and swings up almost vertical to work, behind a boxy equipment housing."
        },
        fact: "Zoopark tracks incoming shells, mortar bombs and rockets and works out where they were fired from, so Russian guns can fire back within minutes. That makes it a top target: Ukrainian forces have destroyed more than a dozen Zoopark radars during the war.",
        imageCredits: [
            "Photo: Egor Zhuravlev / Wikimedia Commons / CC BY-SA 2.0 — image modified (cropped, signs removed)",
            "Photo: Yevgeny Kel / Wikimedia Commons / CC BY 4.0 — image modified (number and sign removed)"
        ]
    },
    {
        id: 395,
        name: "KC-135 Stratotanker",
        type: "Tanker Aircraft",
        origin: "United States",
        coords: [47.4979, -122.2188],
        images: [
            "assets/KC135.jpg",
            "assets/KC135_Bravo.jpg"
        ],
        specs: { speed: "933 km/h", armament: "None (flying-boom refuelling)", range: "2,400 km (carrying 68 t of fuel to give away)" },
        inService: 1957,
        users: ["United States", "Turkey", "Chile"],
        status: "Active",
        recognitionFeatures: {
            wings: "Swept, low-mounted wings with four engines hung in separate pods underneath.",
            engine: "Four engines; the KC-135R has large, round CFM56 turbofans.",
            fuselage: "Slim airliner-style fuselage with very few windows, and a long refuelling boom folded under the tail.",
            tail: "Tall swept fin, often with a thin radio probe sticking forward from its tip."
        },
        fact: "The KC-135 has been refuelling aircraft in mid-air since 1957, and around 375 still serve with the US Air Force, so many are now over 60 years old. A boom operator lying at the back of the plane steers a telescopic boom into a socket on the receiving aircraft.",
        imageCredits: [
            "Photo: Airwolfhound / Wikimedia Commons / CC BY-SA 2.0 — image modified (cropped, flag and registration removed)",
            "Photo: Ronnie Macdonald / Wikimedia Commons / CC BY 2.0 — image modified (cropped, markings removed)"
        ]
    },
    {
        id: 396,
        name: "Kilo-class submarine",
        type: "Naval Vessel",
        origin: "Soviet Union",
        coords: [59.9175, 30.2775],
        images: [
            "assets/Kilo.jpg",
            "assets/Kilo_Bravo.jpg"
        ],
        specs: { speed: "20 knots (submerged)", armament: "6x 533mm torpedo tubes; Kalibr cruise missiles (Improved Kilo)", endurance: "45 days" },
        inService: 1980,
        users: ["Russia", "China", "India", "Iran", "Algeria", "Vietnam", "Myanmar", "Poland"],
        status: "Active",
        recognitionFeatures: {
            size: "Medium-sized diesel-electric attack submarine, about 73 m long.",
            masts: "Periscopes and masts that retract into the top of the sail.",
            armament: "Six torpedo tubes in the bow. Improved Kilos can also fire Kalibr cruise missiles through them.",
            superstructure: "Tall, long, flat-topped sail set forward of the middle of the hull.",
            hull: "Fat, rounded hull with a broad, blunt bow and a long flat deck."
        },
        fact: "About 75 Kilos have been built since 1980, making it one of the most widely exported submarines. Russia's Improved Kilos have fired Kalibr cruise missiles at targets in Syria and Ukraine, and in September 2023 a Ukrainian Storm Shadow strike badly damaged the Rostov-on-Don in dry dock in Sevastopol.",
        imageCredits: [
            "Photo: LA(Phot) Guy Pool / UK Ministry of Defence / OGL v1.0 — image modified (cropped)",
            "Photo: Łukasz Golowanow / Wikimedia Commons / Attribution — image modified (cropped, flag and markings removed)"
        ]
    },
    {
        id: 397,
        name: "Scud-B (R-17 Elbrus)",
        type: "Tactical Ballistic Missile",
        origin: "Soviet Union",
        coords: [57.05, 54],
        images: [
            "assets/Scud.jpg",
            "assets/Scud_Bravo.jpg"
        ],
        specs: { speed: "Mach 5", armament: "High-explosive, cluster, chemical or nuclear warhead", maximumRange: "300 km" },
        inService: 1962,
        users: ["North Korea", "Armenia", "Egypt", "Turkmenistan", "Vietnam"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Carried on a large 8x8 MAZ-543 truck with the cab split into two halves either side of the missile's nose.",
            hull: "Long launcher truck with the missile lying along its back on a hinged frame.",
            armament: "One long, slim, pointed missile with four small fins at the base. It is raised to stand upright before launch.",
            turret: "No turret. The erector arm lifts the missile from horizontal to vertical."
        },
        fact: "Scud is the NATO name for a family of Soviet ballistic missiles, and the Scud-B was copied or adapted by North Korea, Iraq and Iran. In the 1991 Gulf War Iraq fired 88 Scud-type missiles: 46 at Saudi Arabia and 42 at Israel, and coalition aircraft spent weeks hunting the hidden launchers.",
        imageCredits: [
            "Photo: U.S. Navy / Petty Officer 1st Class Stephen Batiz / Public Domain",
            "Photo: Davric / Wikimedia Commons / Public Domain — image modified (cropped, flags and markings removed)"
        ]
    },
    {
        id: 398,
        name: "Kalibr (3M-14)",
        type: "Cruise Missile",
        origin: "Russia",
        coords: [56.8389, 60.6057],
        images: [
            "assets/Kalibr.jpg",
            "assets/Kalibr_Bravo.jpg"
        ],
        specs: { speed: "Mach 0.8", armament: "400–500 kg warhead", maximumRange: "1,500–2,500 km (estimated)" },
        inService: 1994,
        users: ["Russia", "India", "China", "Vietnam", "Algeria"],
        status: "Active",
        recognitionFeatures: {
            body: "Long, slim, round body with a blunt rounded nose and evenly spaced bands around it.",
            wings: "Two thin, straight wings that flip out from the middle of the body, plus small folding tail fins.",
            seeker: "Smooth radome nose cone, often a different colour from the body.",
            propulsion: "Small turbojet engine at the rear; a rocket booster on the back gets it out of its launch tube."
        },
        fact: "Kalibr can be launched from warships, submarines and even shipping containers. Russia first used the land-attack version in combat in October 2015, when ships in the Caspian Sea fired 26 missiles at targets in Syria, and it has fired many more at Ukraine since 2022.",
        imageCredits: [
            "Photo: Vitaly V. Kuzmin / Wikimedia Commons / CC BY-SA 4.0 — image modified (cropped, another missile and lettering removed)",
            "Photo: Allocer / Wikimedia Commons / CC BY-SA 3.0 — 1:10 scale model; image modified (cropped, lettering removed)"
        ]
    },
    {
        id: 399,
        name: "Harpoon",
        type: "Anti-Ship Missile",
        origin: "United States",
        coords: [38.627, -90.1994],
        images: [
            "assets/Harpoon_Display.jpg",
            "assets/Harpoon_Side.jpg"
        ],
        specs: { speed: "864 km/h (high subsonic)", armament: "221 kg HE warhead", maximumRange: "Over 120 km (ship-launched)" },
        inService: 1977,
        users: ["United States", "United Kingdom", "Australia", "Belgium", "Brazil", "Canada", "Chile", "Denmark", "Egypt", "Germany", "Greece", "India", "Indonesia", "Iran", "Israel", "Japan", "Malaysia", "Mexico", "Morocco", "Netherlands", "Pakistan", "Poland", "Portugal", "Qatar", "Saudi Arabia", "Singapore", "South Korea", "Spain", "Taiwan", "Thailand", "Turkey", "United Arab Emirates", "Ukraine"],
        status: "Active",
        recognitionFeatures: {
            body: "Straight, slim cylinder with a rounded nose; ship and submarine versions have a rocket booster on the back.",
            wings: "Four swept wings in an X shape around the middle, and four smaller control fins at the tail.",
            seeker: "Active radar seeker under a smooth, rounded nose.",
            propulsion: "Small turbojet with an air intake under the body; it skims just above the waves."
        },
        fact: "The Harpoon is the most widely used Western anti-ship missile, with more than 7,500 built. It flies just above the sea to stay under enemy radar, and in June 2022 Ukraine said it sank the Russian navy tug Spasatel Vasily Bekh, weeks after Denmark and the Netherlands sent it Harpoons.",
        imageCredits: [
            "Photo: Hunini / Wikimedia Commons / CC BY-SA 4.0 — image modified (cropped, lettering removed)",
            "Photo: Boevaya mashina / Wikimedia Commons / CC BY-SA 3.0 DE — image modified (cropped, lettering and sign text removed)"
        ]
    },
    {
        id: 400,
        name: "Exocet",
        type: "Anti-Ship Missile",
        origin: "France",
        coords: [47.081, 2.3988],
        images: ["assets/Exocet_Studio.jpg", "assets/Exocet_Display.jpg"],
        specs: { speed: "Mach 0.93 (high subsonic)", armament: "165 kg HE warhead", maximumRange: "40 km (original MM38) to around 200 km (MM40 Block 3)" },
        inService: 1975,
        users: ["France", "Argentina", "Venezuela", "Georgia", "Belgium", "Brazil", "Brunei", "Bulgaria", "Cameroon", "Chile", "Colombia", "Cyprus", "Ecuador", "Egypt", "Germany", "Greece", "India", "Indonesia", "Iraq", "Kuwait", "Libya", "Malaysia", "Morocco", "Oman", "Pakistan", "Peru", "Qatar", "South Africa", "South Korea", "Thailand", "Tunisia", "Turkey", "United Arab Emirates", "United Kingdom", "Uruguay"],
        status: "Active",
        recognitionFeatures: {
            body: "Smooth cylinder with a pointed, rounded nose. White or grey.",
            wings: "Four swept triangular wings around the middle, with four small fins in line behind them.",
            seeker: "Active radar under the nose cone; no glass window or camera.",
            propulsion: "Solid rocket motor; only the newer MM40 Block 3 has a small jet engine with air intakes."
        },
        fact: "Exocet is French for flying fish, a good name for a missile that skims just above the waves. It became famous in the 1982 Falklands War, when an Exocet fired from an Argentine Super Étendard jet struck the destroyer HMS Sheffield, which later sank. It can be launched from ships, aircraft, submarines and the shore.",
        imageCredits: [
            "Photo: David Monniaux, cut out by Rama / Wikimedia Commons / CC BY-SA 3.0 — image modified (background removed, cropped, lettering removed)",
            "Photo: Tim Sheerman-Chase / Wikimedia Commons / CC BY 4.0 — image modified (cropped, lettering removed)"
        ]
    },
    {
        id: 401,
        name: "T-64",
        type: "Main Battle Tank",
        origin: "Soviet Union",
        coords: [49.97, 36.29],
        images: ["assets/T64.jpg", "assets/T64_Bravo.jpg"],
        specs: { speed: "60 km/h", armament: "125mm 2A46 smoothbore", operationalRange: "500 km" },
        inService: 1966,
        users: ["Ukraine", "Russia", "Uzbekistan", "Democratic Republic of the Congo"],
        status: "Active",
        recognitionFeatures: {
            wheels: "Six small, thin road wheels with gaps between them. Clearly smaller than T-72 wheels.",
            hull: "Low and compact, often covered in explosive reactive armour bricks. Exhaust at the rear.",
            armament: "125mm smoothbore gun with a thermal sleeve. Remote-controlled machine gun on the commander's hatch.",
            turret: "Low, rounded turret. The infrared searchlight sits to the left of the gun on most versions (to the right on a T-72)."
        },
        fact: "The T-64 was the tank that introduced the layout Soviet designers used for decades: composite armour, a 125mm gun and an autoloader, which cut the crew to three. It was built in Kharkiv, now in Ukraine, and unlike most Soviet tanks it was never exported while the Soviet Union existed. Around 13,000 were made, and upgraded versions were the most common tank in Ukraine's army in 2022.",
        imageCredits: [
            "Photo: Vitaly V. Kuzmin / vitalykuzmin.net / CC BY-SA 4.0 — image modified (cropped)",
            "Photo: Vitalii Strutynskyi / Wikimedia Commons / CC BY-SA 2.0 — image modified (cropped)"
        ]
    },
    {
        id: 402,
        name: "Type 45 Destroyer",
        type: "Naval Vessel",
        origin: "United Kingdom",
        coords: [55.862, -4.315],
        images: ["assets/Type45.jpg", "assets/Type45_Bravo.jpg"],
        specs: { speed: "30+ knots", armament: "48x Sylver VLS cells (Aster 15/30), 4.5-inch gun, 2x Phalanx CIWS", operationalRange: "7,000+ nautical miles" },
        inService: 2009,
        users: ["United Kingdom"],
        status: "Active",
        recognitionFeatures: {
            size: "Large destroyer (152m long, 21m wide), tall for its length.",
            masts: "Very tall, tapering pyramid mast topped by a white ball, which holds the SAMPSON radar.",
            armament: "Single 4.5-inch gun on the bow with missile cells set flush in the deck behind it.",
            superstructure: "Smooth, slab-sided and angled to reduce its radar signature. A second large, flat black radar turns further back.",
            hull: "Clean, sloping sides with a flight deck and hangar at the stern."
        },
        fact: "The Royal Navy's six Type 45s were built to defend a fleet against air attack. Their ball-topped mast holds a radar said to be able to track an object the size of a cricket ball moving at three times the speed of sound. In April 2024 HMS Diamond shot down a Houthi ballistic missile over the Gulf of Aden, the first time the Royal Navy had destroyed an enemy missile in combat since the 1991 Gulf War.",
        imageCredits: [
            "Photo: PO(Phot) P Punter / Royal Navy/MOD / OGL v1.0 — image modified (cropped)",
            "Photo: LA(Phot) Dean Nixon / Royal Navy/MOD / OGL v1.0 — image modified (cropped)"
        ]
    },
    {
        id: 403,
        name: "Eurocopter Tiger",
        type: "Attack Helicopter",
        origin: "France / Germany",
        coords: [43.4393, 5.2214],
        images: ["assets/Tiger.jpg", "assets/Tiger_Bravo.jpg"],
        specs: { speed: "290 km/h (315 km/h without mast sight)", armament: "30mm GIAT cannon (most versions), rockets, anti-tank missiles", range: "740 km" },
        inService: 2003,
        users: ["France", "Germany", "Spain", "Australia"],
        status: "Active",
        recognitionFeatures: {
            rotors: "Four-blade main rotor. Three-blade tail rotor. Some have a ball-shaped sight on top of the rotor mast.",
            engine: "Two MTR390 turboshafts side by side behind the rotor mast.",
            fuselage: "Very narrow, with two stepped cockpits and flat-paned windows. Short stub wings carry the weapons.",
            tail: "Tail fin with a horizontal tailplane that has a small fin at each end. Fixed tail wheel."
        },
        fact: "The Tiger was the first all-composite helicopter developed in Europe, with a body made mostly of carbon fibre and Kevlar. France and Germany designed it to stop Soviet tanks, but it first saw combat in Afghanistan in 2009. Unusually, the pilot sits in front and the gunner behind.",
        imageCredits: [
            "Photo: André Gerwing / Wikimedia Commons / CC BY-SA 4.0",
            "Photo: Uwe Brodrecht / Flickr / CC BY-SA 2.0 — image modified (cropped, symbols removed)"
        ]
    },
    {
        id: 404,
        name: "P-8 Poseidon",
        type: "Maritime Patrol Aircraft",
        origin: "United States",
        coords: [47.493, -122.205],
        images: ["assets/P8_Poseidon.jpg", "assets/P8_Poseidon_Bravo.jpg"],
        specs: { speed: "907 km/h", armament: "Torpedoes, Harpoon missiles, 129 sonobuoys", combatRadius: "2,222 km (with 4 hours on station)" },
        inService: 2013,
        users: ["United States", "India", "Australia", "United Kingdom", "Norway", "New Zealand", "South Korea", "Germany"],
        status: "Active",
        recognitionFeatures: {
            wings: "Low, swept wings with raked-back tips instead of the upturned winglets seen on airliners.",
            engine: "Two turbofans under the wings, with slightly flattened intakes.",
            fuselage: "Airliner shape with only a few windows, small aerials along the top and a weapons bay behind the wing.",
            tail: "Single tall fin with a fillet at its base. Tailplanes mounted on the fuselage."
        },
        fact: "The P-8 is a submarine hunter built from the Boeing 737 airliner. It drops floating listening devices called sonobuoys, up to 129 of them, and can attack what it finds with torpedoes carried in an internal weapons bay. P-8s also took part in the search for the missing airliner MH370 in 2014.",
        imageCredits: [
            "Photo: Alan Wilson / Flickr / CC BY-SA 2.0 — image modified (cropped)",
            "Photo: MC3 Daniel J. Meshel / U.S. Navy / Public Domain — image modified (cropped, lettering removed)"
        ]
    },
    {
        id: 405,
        name: "Tupolev Tu-22M3 'Backfire'",
        type: "Strategic Bomber",
        origin: "Soviet Union",
        coords: [55.8556, 49.1367],
        images: ["assets/Tu22M3.jpg", "assets/Tu22M3_Bravo.jpg"],
        specs: { speed: "Mach 1.88 (about 2,000 km/h)", armament: "Kh-22 / Kh-32 missiles, up to 24,000 kg of bombs", combatRadius: "About 2,400 km" },
        inService: 1983,
        users: ["Russia", "Ukraine"],
        status: "Active",
        recognitionFeatures: {
            wings: "Low swing wings: the outer panels sweep back for high speed, while the wide inner section stays fixed.",
            engine: "Two very large afterburning turbofans side by side in the tail, fed by big box-shaped intakes beside the cockpit.",
            fuselage: "Long, thin pointed nose widening into a slab-sided body.",
            tail: "Single large swept fin with a long fillet running forward along its base."
        },
        fact: "The Backfire was designed to dash in at supersonic speed and fire huge Kh-22 missiles at American aircraft carriers. Despite the name it is a completely different aircraft from the older Tu-22. Nearly 500 Tu-22Ms of all versions were built in Kazan, and Russia has used the Tu-22M3 in Chechnya, Syria and Ukraine.",
        imageCredits: [
            "Photo: Alan Wilson / Flickr / CC BY-SA 2.0 — image modified (cropped, symbols and lettering removed)",
            "Photo: Alex Beltyukov / Wikimedia Commons / CC BY-SA 3.0 — image modified (cropped)"
        ]
    },
    {
        id: 406,
        name: "AW101 Merlin",
        type: "Naval Helicopter",
        origin: "United Kingdom / Italy",
        coords: [50.94, -2.658],
        images: ["assets/Merlin.jpg", "assets/Merlin_Bravo.jpg"],
        specs: { speed: "309 km/h", armament: "Sting Ray torpedoes, depth charges, machine guns", range: "Up to 1,389 km" },
        inService: 2000,
        users: ["United Kingdom", "Italy", "Denmark", "Portugal", "Norway", "Japan", "Canada", "Poland", "Algeria", "Saudi Arabia", "Indonesia", "Nigeria", "Turkmenistan"],
        status: "Active",
        recognitionFeatures: {
            rotors: "Five-blade main rotor with paddle-shaped blade tips. Four-blade tail rotor.",
            engine: "Three turboshafts grouped around the rotor mast, a rare number for a helicopter.",
            fuselage: "Large rounded body with a big glazed cockpit and side pods for the main wheels. Naval versions have a round radar dome under the nose.",
            tail: "Tail boom ends in an angled fin with a single long tailplane on one side."
        },
        fact: "The Merlin was created by Britain and Italy to replace the Sea King, and it is one of very few helicopters with three engines, so it can keep flying safely if one fails far out at sea. The Royal Navy uses it to hunt submarines, lowering a sonar into the water on a cable while it hovers. Other versions carry troops or fly rescue missions.",
        imageCredits: [
            "Photo: PO(Phot) Russell-Stevenson / Royal Navy/MOD / OGL v1.0 — image modified (cropped)",
            "Photo: Airwolfhound / Flickr / CC BY-SA 2.0 — image modified (cropped)"
        ]
    },
    {
        id: 407,
        name: "L16 81mm Mortar",
        type: "Mortar",
        origin: "United Kingdom / Canada",
        coords: [52.3555, -1.1743],
        images: ["assets/L16_Mortar_Ground.jpg", "assets/L16_Mortar_Bravo.jpg"],
        specs: { speed: "N/A (carried in three loads)", armament: "81mm HE, smoke and illumination bombs", maximumRange: "5,650 m" },
        inService: 1965,
        users: ["United Kingdom", "Canada", "United States", "Australia", "Austria", "Belize", "Brazil", "Guyana", "India", "Japan", "Kenya", "Malawi", "Malaysia", "Netherlands", "New Zealand", "Nigeria", "Norway", "Oman", "Portugal", "Qatar", "Saudi Arabia", "United Arab Emirates", "Yemen"],
        status: "Active",
        recognitionFeatures: {
            wheels: "None. Carried by its crew or fired from inside an armoured vehicle.",
            hull: "Round metal baseplate that spreads the recoil into the ground.",
            armament: "Plain 81mm tube, with cooling fins around the lower half of the barrel. Bombs are dropped in from the muzzle.",
            turret: "No turret: the barrel rests on a K-shaped bipod with the sight clamped to its left."
        },
        fact: "The L16 was designed jointly by Britain and Canada, and American forces use their own version of it, the M252. It breaks down into three loads of about 11 kg each, so a crew can carry it into battle. At Goose Green in 1982, the mortar teams of 2 Para fired more than 1,000 rounds.",
        imageCredits: [
            "Photo: Hisamikabunomura / Wikimedia Commons / CC BY-SA 3.0 — image modified (cropped)",
            "Photo: Cpl Gary Kendall / British Army/MOD / OGL v1.0 — image modified (cropped, badges removed)"
        ]
    },
    {
        id: 408,
        name: "BrahMos",
        type: "Cruise Missile",
        origin: "India / Russia",
        coords: [17.385, 78.4867],
        images: ["assets/BrahMos_Display.jpg", "assets/BrahMos_Side.jpg"],
        specs: { speed: "Mach 2.8", armament: "200–300 kg warhead", maximumRange: "290 km (original and export versions)" },
        inService: 2007,
        users: ["India", "Philippines"],
        status: "Active",
        recognitionFeatures: {
            body: "Thick, smooth cylinder over 8m long. On land it travels in large tubes, usually three to a truck.",
            wings: "Small swept wings about halfway along, with matching tail fins behind.",
            seeker: "Radar seeker inside the cone at the centre of the air intake.",
            propulsion: "A rocket booster gets it up to speed, then a ramjet takes over, breathing through a round intake in the nose."
        },
        fact: "BrahMos is named after two rivers, the Brahmaputra in India and the Moskva in Russia. It flies at nearly three times the speed of sound, while most cruise missiles, including Tomahawk, fly slower than sound. It can be launched from trucks, ships and fighter jets, and India used it in combat against Pakistan in May 2025.",
        imageCredits: [
            "Photo: Anurag Singla / Wikimedia Commons / CC BY-SA 3.0 — image modified (cropped, flags and lettering removed)",
            "Photo: Allocer / Wikimedia Commons / CC BY-SA 3.0 — image modified (cropped, flags and lettering removed)"
        ]
    },
    {
        id: 409,
        name: "A400M Atlas",
        type: "Transport Aircraft",
        origin: "France / Germany / Spain / United Kingdom",
        coords: [37.418, -5.8931],
        images: ["assets/A400M.jpg", "assets/A400M_Bravo.jpg"],
        specs: { speed: "781 km/h (Mach 0.72)", armament: "Cargo/Troops (up to 37 tonnes)", range: "3,300 km (full load), 6,400 km (20 tonnes)" },
        inService: 2013,
        users: ["France", "Germany", "Spain", "United Kingdom", "Turkey", "Belgium", "Luxembourg", "Malaysia", "Indonesia", "Kazakhstan"],
        status: "Active",
        recognitionFeatures: {
            wings: "High-mounted and gently swept, unlike the straight wings of a C-130.",
            engine: "Four turboprops with large eight-blade, scimitar-shaped propellers.",
            fuselage: "Very deep, wide body with bulges along the sides for the twelve main wheels. Refuelling probe often fitted above the cockpit.",
            tail: "T-shaped tail, with the tailplane on top of a tall swept fin. Loading ramp underneath."
        },
        fact: "The two propellers on each wing of the A400M spin in opposite directions, which makes the aircraft more stable and efficient. Its engines are the most powerful turboprops made in the West. It can carry about twice as much as a C-130 Hercules, including armoured vehicles or a helicopter, and still land on rough airstrips. It is built by a group of European countries and assembled in Seville, Spain.",
        imageCredits: [
            "Photo: Kevin McGill / Flickr / CC BY-SA 2.0 — image modified (cropped)",
            "Photo: Kevin McGill / Flickr / CC BY-SA 2.0 — image modified (cropped)"
        ]
    }
];
