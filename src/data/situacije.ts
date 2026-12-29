// Situacije na koje posetilac klikne na početnoj i na stranama /privredna-drustva/ i /fizicka-lica/.
// Vode na stranu oblasti, koja tada na vrhu prikaže `naslov` i `uvod` te situacije umesto opšteg naslova.
// `za`: čiji se sadržaj prikazuje na strani oblasti ('sve' = i jedno i drugo).
type Situacija = { oblast: string; za: 'privreda' | 'gradjani' | 'sve'; naslov: string; uvod: string };

export const situacije = {
	osnivanje: { oblast: 'privredno-pravo', za: 'privreda', naslov: 'Osnivate privredno društvo', uvod: 'Pomažemo pri izboru pravne forme, pripremamo osnivački akt i vodimo registraciju u APR-u. Odnose među osnivačima najbolje je urediti na početku, dok nema nesuglasica.' },
	promene: { oblast: 'privredno-pravo', za: 'privreda', naslov: 'Menjate vlasnike, direktora ili sedište', uvod: 'Pripremamo potrebne odluke i ugovore i prijavljujemo promenu u APR-u. Uz promenu članova često treba uskladiti i osnivački akt i evidenciju stvarnih vlasnika.' },
	ugovor: { oblast: 'trgovinsko-pravo', za: 'sve', naslov: 'Treba vam ugovor ili pregled ugovora', uvod: 'Pripremamo ugovor prema vašoj situaciji ili pregledamo onaj koji vam je ponudila druga strana. Rizike je najlakše otkloniti pre potpisivanja.' },
	otkaz: { oblast: 'radno-pravo', za: 'gradjani', naslov: 'Dobili ste otkaz', uvod: 'Proveravamo da li je otkaz zakonit i šta možete da preduzmete. Rok za tužbu je 60 dana od dana kada vam je rešenje dostavljeno, pa nam se javite odmah po prijemu.' },
	zaposleni: { oblast: 'radno-pravo', za: 'privreda', naslov: 'Zapošljavate ili raskidate radni odnos', uvod: 'Pripremamo ugovore o radu, odluke i rešenja i vodimo vas kroz propisani postupak. Kod otkaza je postupak jednako važan kao i razlog.' },
	dug: { oblast: 'naplata-potrazivanja', za: 'sve', naslov: 'Neko vam duguje novac', uvod: 'Proveravamo čime možete da dokažete dug i da li je zastareo. Zatim predlažemo da li da krenete opomenom, pregovorima, izvršenjem ili tužbom.' },
	fakture: { oblast: 'naplata-potrazivanja', za: 'privreda', naslov: 'Klijent vam ne plaća fakture', uvod: 'Proveravamo dokumentaciju i biramo najkraći put do naplate: opomenu, pregovore, izvršenje ili tužbu. Potraživanja zastarevaju, pa ne treba dugo čekati.' },
	tuzba: { oblast: 'parnicni-postupci', za: 'sve', naslov: 'Stigla vam je tužba', uvod: 'Rok za odgovor na tužbu je po pravilu 30 dana od prijema. Javite nam se odmah, da bismo imali dovoljno vremena da pripremimo odgovor i dokaze.' },
	spor: { oblast: 'parnicni-postupci', za: 'privreda', naslov: 'Vodite ili očekujete sudski spor', uvod: 'Procenjujemo izglede, troškove i trajanje spora i proveravamo da li je dogovor moguć. Ako do postupka dođe, zastupamo vas pred sudom.' },
	dpo: { oblast: 'zastita-podataka-o-licnosti', za: 'privreda', naslov: 'Treba vam lice za zaštitu podataka', uvod: 'Proveravamo da li ste po zakonu dužni da odredite lice za zaštitu podataka o ličnosti. Te poslove možemo da obavljamo za vaše društvo.' },
	podaci: { oblast: 'zastita-podataka-o-licnosti', za: 'privreda', naslov: 'Obrađujete podatke klijenata ili zaposlenih', uvod: 'Utvrđujemo koje podatke obrađujete, po kom osnovu i sa kim ih delite, a zatim pripremamo dokumente koji su vam potrebni.' },
	kontrola: { oblast: 'poresko-pravo', za: 'privreda', naslov: 'Imate poresku kontrolu', uvod: 'Zastupamo vas pred Poreskom upravom i pripremamo primedbe na zapisnik i žalbe. Rokovi su kratki, pa nam se javite čim dobijete prvi dokument.' },
	strani: { oblast: 'strani-klijenti', za: 'privreda', naslov: 'Imate stranog osnivača ili posao sa inostranstvom', uvod: 'Pripremamo dvojezičnu dokumentaciju na srpskom i engleskom jeziku i pomažemo pri osnivanju, ugovorima i otvaranju računa u Srbiji.' },
	stan: { oblast: 'nepokretnosti', za: 'gradjani', naslov: 'Kupujete ili prodajete stan', uvod: 'Proveravamo vlasništvo i podatke u katastru i pripremamo ugovor za potvrdu kod javnog beležnika. Proveru treba završiti pre potpisivanja i pre bilo kakve uplate.' },
	zemljiste: { oblast: 'nepokretnosti', za: 'gradjani', naslov: 'Vaše zemljište je zauzeto za put', uvod: 'Vlasnik ima pravo na naknadu i kada eksproprijacija nije sprovedena. Proveravamo vlasništvo i katastarske podatke i utvrđujemo od koga naknada može da se traži.' },
	porez: { oblast: 'poresko-pravo', za: 'gradjani', naslov: 'Poreska uprava vam je utvrdila obavezu', uvod: 'Proveravamo da li je obaveza pravilno utvrđena i pripremamo žalbu. Rok za žalbu je kratak, pa nam se javite čim primite rešenje.' },
	steta: { oblast: 'naknada-stete', za: 'gradjani', naslov: 'Pretrpeli ste štetu', uvod: 'Procenjujemo na šta imate pravo i ko odgovara za štetu. Zatim pregovaramo sa osiguravačem ili odgovornim licem, a po potrebi pokrećemo spor.' },
	postupak: { oblast: 'krivicno-pravo', za: 'gradjani', naslov: 'Vodi se postupak protiv vas', uvod: 'Javite nam se pre nego što date izjavu. Objašnjavamo vam koja prava imate i branimo vas u postupku.' },
} satisfies Record<string, Situacija>;

export type SituacijaId = keyof typeof situacije;

/** Adresa strane oblasti za datu situaciju; `za` po potrebi menja podrazumevanu grupu. */
export const linkSituacije = (id: SituacijaId, za: Situacija['za'] = situacije[id].za) =>
	`/oblasti/${situacije[id].oblast}/?s=${id}&za=${za}`;
