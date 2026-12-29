import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Svaka oblast prava je jedan .md fajl u src/content/oblasti/ i dobija svoju stranicu
// na /oblasti/<ime-fajla>/. Svaka stranica cilja jednu pretragu, npr. "advokat za radno pravo Beograd".
// Za koga je neki deo teksta: privredna društva i preduzetnici, ili fizička lica.
const za = z.enum(['privreda', 'gradjani']);

const oblasti = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/oblasti' }),
	schema: z.object({
		naziv: z.string(), // "Radno pravo"
		naslov: z.string(), // H1 na stranici
		seoNaslov: z.string().max(70), // <title>, ono što Google prikaže kao naslov
		opis: z.string().max(170), // meta description, tekst ispod naslova u Google-u
		kratko: z.string(), // jedna rečenica za karticu na početnoj
		grupa: z.enum(['osnovna', 'dodatna']),
		redosled: z.number(),
		// Kada se stavka tiče samo jedne grupe, piše se kao { tekst: ..., za: privreda | gradjani }.
		// Takva stavka se krije kada posetilac dođe sa kartice za drugu grupu (?za=... u adresi).
		usluge: z.array(z.union([z.string(), z.object({ tekst: z.string(), za: za })])).min(1),
		// Deo "Na šta treba obratiti pažnju": kratki rizici, bez gotovih rešenja. Postepeno zamenjuje faq (Česta pitanja).
		rizici: z.array(z.object({ naslov: z.string(), tekst: z.string(), za: za.optional() })).default([]),
		faq: z.array(z.object({ pitanje: z.string(), odgovor: z.string(), za: za.optional() })).default([]),
	}),
});

export const collections = { oblasti };
