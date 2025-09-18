/* ==========================================================================
   Stairville Katalog
   - newProducts: Liste für die Startseite ("Neue Produkte")
   - categories : Hauptkategorien mit Unterkategorien und Artikeln
   - CategoryKeys: Reihenfolge der Hauptkategorien
   ========================================================================== */

const catalog = {
  brand: "Stairville",

  /* --- Neue Produkte (Startseite) --------------------------------------- */
  newProducts: [
    {
      id: "n1",
      name: "Revue LED 200 FC",
      slug: "revue-led-200-fc",
      shortTagline: "200W RGBWW",
      heroImage: "content/stairville/licht/597961/1.jpg",
      features: ["RGBWW", "Master/Slave", "Barndoors"]
    },
    {
      id: "n2",
      name: "Revue LED 200 TW",
      slug: "revue-led-200-tw",
      shortTagline: "200W WW/CW",
      heroImage: "content/stairville/licht/597959/1.jpg",
      features: ["200 W LED", "DMX/Art-Net", "Prisma"]
    },
    {
      id: "n3",
      name: "Revue LED 200 WW",
      slug: "drevue-led-200-ww",
      shortTagline: "200W WW",
      heroImage: "content/stairville/licht/597959/1.jpg",
      features: ["24/48 Kanäle", "Chases", "Speicher"]
    },
    {
      id: "n4",
      name: "Big Par 24x12W HEX",
      slug: "big-par-rgbawuv",
      shortTagline: "Big PAR 264W RGBAWUV",
      heroImage: "content/stairville/licht/451376/1.jpg",
      features: ["2×1 m", "500 kg/m²", "Anti-Rutsch"]
    },
    {
      id: "n5",
      name: "Molton B1 Schwarz 3×6 m",
      slug: "molton-b1-300g-3x6-schwarz",
      shortTagline: "Flammschutz B1",
      heroImage: "content/stairville/licht/467325/1.jpg",
      features: ["300 g/m²", "B1", "Ösen optional"]
    },
    {
      id: "n6",
      name: "DMX Kabel 3-pol 5 m",
      slug: "dmx-kabel-3pol-5m",
      shortTagline: "Touring-tauglich",
      heroImage: "content/stairville/licht/467325/1.jpg",
      features: ["3-pol", "5 m", "robuster Mantel"]
    }
  ],

  /* --- Hauptkategorien -------------------------------------------------- */
  categories: {
    licht: {
      key: "licht",
      label: "Licht",
      description: "Scheinwerfer, Bars, Effekte",
      subcategories: {
       par: {
          key: "par",
          label: "LED PAR",
          products: [
  
            {
		id: "467325",
		name: "CX-30 RGB WW",
		slug: "CX-30-RGBWW",
		category: "licht",
		subcategory: "par",
		shortTagline: "LED Par Scheinwerfer",
		images: [
		"content/stairville/licht/467325/1.jpg",
		"content/stairville/licht/467325/2.jpg",
		"content/stairville/licht/467325/3.jpg",
		"content/stairville/licht/467325/5.jpg",
		"content/stairville/licht/467325/4.jpg"
			],
		features: ["200 W LED", "DMX/Art-Net", "Prisma"],
		badges: [],
		description: "Der MH-200 Spot ist ein vielseitiger Moving Head für Bühnen und Clubs...",
		downloads: [
		{ label: "Bedienungsanleitung (PDF)", url: "docs/mh200-manual.pdf" },
		{ label: "DMX Chart", url: "docs/mh200-dmx.pdf" }
		],
			videoUrl: "https://www.youtube.com/embed/xyz123",
			url: "https://www.thomann.de/de/stairville_led_par_xyz.htm"
            },
   {
		id: "597961",
		name: "Revue LED 200 FC",
		slug: "revue-led-200-fc",
		category: "licht",
		subcategory: "par",
		shortTagline: "LED Par Scheinwerfer",
		images: [
		"content/stairville/licht/597961/1.jpg",
		"content/stairville/licht/597961/2.jpg",
		"content/stairville/licht/597961/3.jpg",
		"content/stairville/licht/597961/4.jpg"
			],
		features: ["LED - 200 Watt COB RGBWW", "Abstrahlwinkel - 50°", "DMX - 3 Pin", "Power - TR1"],
		badges: [],
		description: "Sehr gleichmäßige Beleuchtung für Künstler, Aussteller, Messestände und vieles mehr. Der Abstrahlwinkel von 50° ermöglicht eine sehr großflächige und gleichmäßige Helligkeit. ",
		downloads: [
		{ label: "Bedienungsanleitung (PDF)", url: "docs/mh200-manual.pdf" },
		{ label: "DMX Chart (PDF)", url: "docs/mh200-dmx.pdf" },
		{ label: "Measurements (PDF)", url: "docs/mh200-dmx.pdf" },
		{ label: "RoHS Certificate (PDF)", url: "docs/mh200-dmx.pdf" },
		{ label: "CE Certificate (PDF)", url: "docs/mh200-dmx.pdf" }
		],
			url: "https://www.thomann.de/de/stairville_revue_led_200_fc.htm"
            },
			{
		id: "467325",
		name: "CX-30 RGB WW",
		slug: "CX-30-RGBWW",
		category: "licht",
		subcategory: "bar",
		shortTagline: "Kraftvoller Moving Head",
		images: [
		"content/stairville/licht/467325/1.jpg",
		"content/stairville/licht/467325/2.jpg",
		"content/stairville/licht/467325/3.jpg",
		"content/stairville/licht/467325/5.jpg",
		"content/stairville/licht/467325/4.jpg"
			],
		features: ["200 W LED", "DMX/Art-Net", "Prisma"],
		badges: [],
		description: "Der MH-200 Spot ist ein vielseitiger Moving Head für Bühnen und Clubs...",
		downloads: [
		{ label: "Bedienungsanleitung (PDF)", url: "docs/mh200-manual.pdf" },
		{ label: "DMX Chart", url: "docs/mh200-dmx.pdf" }
		],
			videoUrl: "https://www.youtube.com/embed/xyz123",
			url: "https://www.thomann.de/de/stairville_led_par_xyz.htm"
            },
			{
		id: "467325",
		name: "CX-30 RGB WW",
		slug: "CX-30-RGBWW",
		category: "licht",
		subcategory: "bar",
		shortTagline: "Kraftvoller Moving Head",
		images: [
		"content/stairville/licht/467325/1.jpg",
		"content/stairville/licht/467325/2.jpg",
		"content/stairville/licht/467325/3.jpg",
		"content/stairville/licht/467325/5.jpg",
		"content/stairville/licht/467325/4.jpg"
			],
		features: ["200 W LED", "DMX/Art-Net", "Prisma"],
		badges: [],
		description: "Der MH-200 Spot ist ein vielseitiger Moving Head für Bühnen und Clubs...",
		downloads: [
		{ label: "Bedienungsanleitung (PDF)", url: "docs/mh200-manual.pdf" },
		{ label: "DMX Chart", url: "docs/mh200-dmx.pdf" }
		],
			videoUrl: "https://www.youtube.com/embed/xyz123",
			url: "https://www.thomann.de/de/stairville_led_par_xyz.htm"
            },
			{
		id: "467325",
		name: "CX-30 RGB WW",
		slug: "CX-30-RGBWW",
		category: "licht",
		subcategory: "bar",
		shortTagline: "Kraftvoller Moving Head",
		images: [
		"content/stairville/licht/467325/1.jpg",
		"content/stairville/licht/467325/2.jpg",
		"content/stairville/licht/467325/3.jpg",
		"content/stairville/licht/467325/5.jpg",
		"content/stairville/licht/467325/4.jpg"
			],
		features: ["200 W LED", "DMX/Art-Net", "Prisma"],
		badges: [],
		description: "Der MH-200 Spot ist ein vielseitiger Moving Head für Bühnen und Clubs...",
		downloads: [
		{ label: "Bedienungsanleitung (PDF)", url: "docs/mh200-manual.pdf" },
		{ label: "DMX Chart", url: "docs/mh200-dmx.pdf" }
		],
			videoUrl: "https://www.youtube.com/embed/xyz123",
			url: "https://www.thomann.de/de/stairville_led_par_xyz.htm"
            },
			
			
          ]
        },
        bar: {
          key: "bar",
          label: "Bar / Effekte",
          products: [
            {
              id: "l3",
              name: "LED Bar 8×10 W Pixel",
              slug: "led-bar-8x10-pixel",
              shortTagline: "Pixel-Effekte inklusive",
              heroImage: "content/stairville/licht/led-bar-8x10-pixel/hero.jpg",
              features: ["8 Zonen", "Master/Slave", "Rigging-Clamps"]
            },
            {
             id: "l1",
		name: "MH-200 Spot",
		slug: "mh-200-spot",
		category: "licht",
		subcategory: "bar",
		shortTagline: "Kraftvoller Moving Head",
		images: [
		"content/stairville/licht/mh-200-spot/1.jpg",
		"content/stairville/licht/mh-200-spot/2.jpg",
		"content/stairville/licht/mh-200-spot/3.jpg"
			],
		features: ["200 W LED", "DMX/Art-Net", "Prisma"],
		badges: ["Neu"],
		description: "Der MH-200 Spot ist ein vielseitiger Moving Head für Bühnen und Clubs...",
		downloads: [
		{ label: "Bedienungsanleitung (PDF)", url: "docs/mh200-manual.pdf" },
		{ label: "DMX Chart", url: "docs/mh200-dmx.pdf" }
		],
			videoUrl: "https://www.youtube.com/embed/xyz123"
            },
            {
              id: "l4",
              name: "Strobe 300 W",
              slug: "strobe-300w",
              shortTagline: "Helle Akzente",
              heroImage: "content/stairville/licht/strobe-300w/hero.jpg",
              features: ["DMX", "Burst-Mode", "Dim-Curve"]
            }
          ]
        },
        outdoor: {
          key: "outdoor",
          label: "Outdoor",
          products: [
            {
              id: "l5",
              name: "Flood IP65 150 W",
              slug: "flood-ip65-150w",
              shortTagline: "Outdoor-geeignet",
              heroImage: "content/stairville/licht/flood-ip65-150w/hero.jpg",
              features: ["IP65", "Wide Beam", "PowerCON"]
            }
          ]
        },
        battery: {
          key: "battery",
          label: "Battery",
          products: []
        },
	
	laser: {
          key: "laser",
          label: "Laser",
          products: []
        }
      }
    },
	
	

    controller: {
      key: "controller",
      label: "Controller",
      description: "DMX-Pulte & Schnittstellen",
      subcategories: {
        software: { key: "software", label: "Software", products: [] },
        hardware: {
          key: "hardware",
          label: "Hardware",
          products: [
            {
              id: "c1",
              name: "DMX Console 24/48",
              slug: "dmx-console-24-48",
              shortTagline: "Hands-on Kontrolle",
              heroImage:
                "content/stairville/controller/dmx-console-24-48/hero.jpg",
              features: ["24/48 Kanäle", "Chases", "Speicher"],
              badges: ["Bestseller"]
            },
            {
              id: "c2",
              name: "DMX Interface USB Mk2",
              slug: "dmx-interface-usb-mk2",
              shortTagline: "Show-Control am Rechner",
              heroImage:
                "content/stairville/controller/dmx-interface-usb-mk2/hero.jpg",
              features: ["USB", "DMX In/Out", "Artnet-Ready"]
            },
            {
              id: "c3",
              name: "Wireless DMX Hub 8",
              slug: "wireless-dmx-hub-8",
              shortTagline: "Funk-Flexibilität",
              heroImage:
                "content/stairville/controller/wireless-dmx-hub-8/hero.jpg",
              features: ["8 Ports", "2,4 GHz", "Antenne abnehmbar"]
            },
            {
              id: "c4",
              name: "MIDI2DMX Bridge",
              slug: "midi2dmx-bridge",
              shortTagline: "MIDI-Steuerung für DMX",
              heroImage:
                "content/stairville/controller/midi2dmx-bridge/hero.jpg",
              features: ["TRS/USB-MIDI", "Mapping", "Clock"]
            },
            {
              id: "c5",
              name: "Pixel Controller PX-16",
              slug: "pixel-controller-px-16",
              shortTagline: "LED-Pixel im Griff",
              heroImage:
                "content/stairville/controller/pixel-controller-px-16/hero.jpg",
              features: ["16 Ausgänge", "sACN/Art-Net", "Web-UI"],
              badges: ["Neu"]
            }
          ]
        }
      }
    },

    buehne: {
      key: "buehne",
      label: "Bühne",
      description: "Stage-Module, Truss & Zubehör",
      subcategories: {
        "buehnenplaner": {
          key: "buehnenplaner",
          label: "Bühnenplaner",
          products: []
        },
        "tour-stage": {
          key: "tour-stage",
          label: "Tour Stage",
          products: [
            {
              id: "b1",
              name: "StageDeck S1 2×1 m",
              slug: "stagedeck-s1-2x1",
              shortTagline: "Robustes Podest, Anti-Rutsch",
              heroImage:
                "content/stairville/buehne/stagedeck-s1-2x1/hero.jpg",
              features: ["2×1 m", "500 kg/m²", "Anti-Rutsch"],
              badges: ["Neu"]
            },
            {
              id: "b4",
              name: "Treppenmodul STP-3",
              slug: "treppenmodul-stp-3",
              shortTagline: "Variabel & stabil",
              heroImage:
                "content/stairville/buehne/treppenmodul-stp-3/hero.jpg",
              features: ["3 Stufen", "rutschfest", "höhenverstellbar"]
            }
          ]
        },
        "buehnenzubehoer": {
          key: "buehnenzubehoer",
          label: "Bühnenzubehör",
          products: [
            {
              id: "b2",
              name: "Truss T100 3-Punkt 2 m",
              slug: "truss-t100-3p-2m",
              shortTagline: "Leicht & belastbar",
              heroImage:
                "content/stairville/buehne/truss-t100-3p-2m/hero.jpg",
              features: ["3-Punkt", "2 m", "Quick-Connect"],
              badges: ["Bestseller"]
            },
            {
              id: "b3",
              name: "Geländer G1 1 m",
              slug: "gelaender-g1-1m",
              shortTagline: "Sicherheitsgeländer",
              heroImage:
                "content/stairville/buehne/gelaender-g1-1m/hero.jpg",
              features: ["1 m", "kompatibel StageDeck", "Werkzeuglos"]
            },
            {
              id: "b5",
              name: "Case für Decks C4",
              slug: "case-decks-c4",
              shortTagline: "Transport & Schutz",
              heroImage:
                "content/stairville/buehne/case-decks-c4/hero.jpg",
              features: ["bis 4 Decks", "Rollen", "Butterfly-Verschluss"]
            }
          ]
        }
      }
    },

    molton: {
      key: "molton",
      label: "Molton",
      description: "Vorhänge, Backdrops & Rollenware",
      subcategories: {
        konfektioniert: {
          key: "konfektioniert",
          label: "Konfektioniert",
          products: [
            {
              id: "m1",
              name: "Molton B1 Schwarz 300 g 3×6 m",
              slug: "molton-b1-300g-3x6-schwarz",
              shortTagline: "Flammschutz B1",
              heroImage:
                "content/stairville/molton/molton-b1-300g-3x6-schwarz/hero.jpg",
              features: ["300 g/m²", "B1 zertifiziert", "Ösen optional"],
              badges: ["Bestseller"]
            },
            {
              id: "m2",
              name: "Molton B1 Weiß 300 g 3×6 m",
              slug: "molton-b1-300g-3x6-weiss",
              shortTagline: "Brillante Projektion",
              heroImage:
                "content/stairville/molton/molton-b1-300g-3x6-weiss/hero.jpg",
              features: ["300 g/m²", "B1", "Lichtreflexion optimiert"]
            },
            {
              id: "m5",
              name: "Bühnenhorizont 6×4 m Schwarz",
              slug: "buehnenhorizont-6x4-schwarz",
              shortTagline: "Große Fläche, matt",
              heroImage:
                "content/stairville/molton/buehnenhorizont-6x4-schwarz/hero.jpg",
              features: ["6×4 m", "B1", "Saum + Ösen"]
            },
            {
              id: "m4",
              name: "Akustik-Molton 320 g 3×3 m",
              slug: "akustik-molton-320g-3x3",
              shortTagline: "Absorbiert Reflektionen",
              heroImage:
                "content/stairville/molton/akustik-molton-320g-3x3/hero.jpg",
              features: ["320 g/m²", "dichte Webung", "Ösenleisten"],
              badges: ["Neu"]
            }
          ]
        },
        unkonvektioniert: {
          key: "unkonvektioniert",
          label: "Unkonvektioniert",
          products: [
            {
              id: "m3",
              name: "Molton Rolle 60 m Schwarz",
              slug: "molton-rolle-60m-schwarz",
              shortTagline: "Rollenware für Set-Bau",
              heroImage:
                "content/stairville/molton/molton-rolle-60m-schwarz/hero.jpg",
              features: ["60 m", "300 g/m²", "B1"]
            }
          ]
        },
        moltonzubehoer: {
          key: "moltonzubehoer",
          label: "Moltonzubehör",
          products: []
        }
      }
    },

    zubehoer: {
      key: "zubehoer",
      label: "Zubehör",
      description: "Kabel, Klemmen & Cases",
      subcategories: {
        kabel: {
          key: "kabel",
          label: "Kabel",
          products: [
            {
              id: "z3",
              name: "DMX Kabel 3-pol 5 m",
              slug: "dmx-kabel-3pol-5m",
              shortTagline: "Touring-tauglich",
              heroImage:
                "content/stairville/zubehoer/dmx-kabel-3pol-5m/hero.jpg",
              features: ["3-pol", "5 m", "robuster Mantel"],
              badges: ["Bestseller"]
            },
            {
              id: "z4",
              name: "PowerCON Netzleitung 5 m",
              slug: "powercon-leitung-5m",
              shortTagline: "Eingang blau (A)",
              heroImage:
                "content/stairville/zubehoer/powercon-leitung-5m/hero.jpg",
              features: ["5 m", "H07RN-F", "PowerCON A"]
            }
          ]
        },
        stromverteiler: {
          key: "stromverteiler",
          label: "Stromverteiler",
          products: [
            {
              id: "z1",
              name: "G-Clamp 50 mm",
              slug: "g-clamp-50",
              shortTagline: "Für 50 mm Truss",
              heroImage: "content/stairville/zubehoer/g-clamp-50/hero.jpg",
              features: ["50 mm", "max 50 kg", "Stahl"]
            },
            {
              id: "z2",
              name: "Safety 3 mm 60 cm",
              slug: "safety-3mm-60cm",
              shortTagline: "Sekundärsicherung",
              heroImage:
                "content/stairville/zubehoer/safety-3mm-60cm/hero.jpg",
              features: ["3 mm", "60 cm", "Karabiner"]
            },
            {
              id: "z5",
              name: "Case Schaumstoff Set S",
              slug: "case-schaumstoff-set-s",
              shortTagline: "Anpassbarer Schutz",
              heroImage:
                "content/stairville/zubehoer/case-schaumstoff-set-s/hero.jpg",
              features: ["Pick&Pluck", "2 Lagen", "universell"]
            }
          ]
        }
      }
    }
  }
};

/* Reihenfolge der Hauptkategorien (für Navigation, Tiles, Dropdown) */
const CategoryKeys = ["licht", "controller", "buehne", "molton", "zubehoer"];
