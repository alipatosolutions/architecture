import type { ImageMetadata } from 'astro';

import houseExterior from '../assets/images/house-exterior.jpg';
import condoInterior from '../assets/images/condo-interior.jpg';
import asbuiltPlans from '../assets/images/asbuilt-plans.jpg';
import massingModel from '../assets/images/massing-model.jpg';
import villaModel from '../assets/images/villa-model.jpg';
import floorPlan from '../assets/images/floor-plan.jpg';
import blueprint from '../assets/images/blueprint.jpg';
import houseFraming from '../assets/images/house-framing.jpg';
import portlandDistrict from '../assets/images/portland-district.jpg';
import workResidenceDusk from '../assets/images/work-residence-dusk.jpg';
import workPoolHouse from '../assets/images/work-pool-house.jpg';
import workLivingRoom from '../assets/images/work-living-room.jpg';
import workKitchen from '../assets/images/work-kitchen.jpg';
import workOfficeFitout from '../assets/images/work-office-fitout.jpg';
import workLoftOffice from '../assets/images/work-loft-office.jpg';
import interiorLobby from '../assets/images/interior-lobby.jpg';
import testimonialCondo from '../assets/images/testimonial-condo.jpg';

/*
 * Mockup architectural studio data (fictional Western studio for demonstration).
 * Prices are illustrative starting figures; final quotes follow scope, requirements, and site conditions.
 */

export const company = {
	name: 'Alder Architectural Studio',
	short: 'ALDER.',
	email: 'hello@alderstudio.example',
	phone: '(503) 555-0148',
	street: '418 NW 11th Ave, Suite 300',
	district: 'Portland',
	area: 'Pearl District, Portland, OR',
	description:
		'Architectural design studio in Portland, Oregon. Custom house plans, apartment interiors, and as-built drawings, stamped and coordinated for city plan check. Packages from $2,200.',
};

export const images = {
	houseExterior,
	condoInterior,
	asbuiltPlans,
	massingModel,
	villaModel,
	floorPlan,
	blueprint,
	houseFraming,
	portlandDistrict,
	interiorLobby,
	testimonialCondo,
};

export const nav = [
	{ label: 'Work', href: '#work' },
	{ label: 'Services', href: '#services' },
	{ label: 'Interiors', href: '#interiors' },
	{ label: 'Packages', href: '#packages' },
	{ label: 'Process', href: '#process' },
];

export const primary = { label: 'Request a quote', href: '#quote' };

/** Nine core architectural and drafting services offered by the studio. */
export const services = [
	{ code: 'A-01', title: 'Architectural design and planning', line: 'Layouts, massing, and elevations for a new build' },
	{ code: 'A-02', title: 'CAD drafting and construction drawings', line: 'Coordinated sheets your general contractor builds from' },
	{ code: 'A-03', title: '3D architectural visualization', line: 'Review rooms, materials, and facades before framing starts' },
	{ code: 'A-04', title: 'Permit documentation', line: 'Drawings, code notes, and submittal forms in order' },
	{ code: 'A-05', title: 'Feasibility and site consultation', line: 'Walk through zoning setbacks, lot slope, and your brief' },
	{ code: 'A-06', title: 'Renovation and interior planning', line: 'Reworked layouts for homes and apartments you already own' },
	{ code: 'A-07', title: 'As-built measured drawings', line: 'Accurate plans surveyed from the building as it stands' },
	{ code: 'A-08', title: 'Commercial and tenant improvements', line: 'Studios, offices, and storefronts tailored to their use' },
	{ code: 'A-09', title: 'ADU and backyard pavilion designs', line: 'Compact guest houses, studios, and courtyard structures' },
];

export type Package = {
	id: string;
	sheet: string;
	title: string;
	short: string;
	for: string;
	price: string;
	image: ImageMetadata;
	alt: string;
	includes: string[];
	addons: string[];
	note?: string;
};

export const packages: Package[] = [
	{
		id: 'permit',
		sheet: 'P-01',
		title: 'Complete plans and building permit package',
		short: 'Building permit package',
		for: 'For a new custom home, addition, or ADU',
		price: '4,800',
		image: blueprint,
		alt: 'Architectural electrical layout blueprint showing detailed room plans and schedules',
		includes: [
			'Architectural floor plans & elevations',
			'Structural framing plans',
			'Plumbing & drainage layouts',
			'Electrical & lighting plans',
			'Material & finish schedules',
			'Project specifications',
			'City permit submittal forms',
		],
		addons: ['Structural engineering calc', 'Energy code compliance', 'Site grading & stormwater plan'],
		note: 'Every sheet coordinated and stamped by licensed professionals.',
	},
	{
		id: 'interior',
		sheet: 'P-02',
		title: 'Condo and interior package',
		short: 'Condo and interior package',
		for: 'For a loft, townhouse, or full-room remodel',
		price: '2,400',
		image: condoInterior,
		alt: 'Sunlit modern apartment living room with charcoal sofa, glass coffee table, and wide urban windows',
		includes: [
			'Interior concept & space planning',
			'Millwork & cabinetry shop drawings',
			'Architectural partition plans',
			'Electrical & lighting plans',
			'Plumbing plans, if needed',
			'Mechanical plans, if needed',
			'FF&E: furniture, fixtures, and equipment',
		],
		addons: [],
	},
	{
		id: 'asbuilt',
		sheet: 'P-03',
		title: 'As-built package',
		short: 'As-built package',
		for: 'For a remodel permit or occupancy sign-off on an existing building',
		price: '2,200',
		image: asbuiltPlans,
		alt: 'Close-up of printed architectural floor plan drawings with a drafting scale ruler and black technical pen',
		includes: [
			'On-site laser measurement',
			'Architectural as-built plans',
			'Structural as-built plans',
			'Plumbing as-built plans',
			'Electrical as-built plans',
			'Mechanical & HVAC, if needed',
		],
		addons: ['Code compliance audit', 'MEP commissioning review'],
	},
];

export const steps = [
	{
		title: 'Project brief and site address',
		text: 'Send us the property address, approximate square footage, and what you want built or documented. Listing photos or a survey help.',
	},
	{
		title: 'Site visit and laser measurements',
		text: 'We walk the lot, loft, or building in person. For renovations and as-built sets we capture exact dimensions on site.',
	},
	{
		title: 'Layouts, 3D views, and drawings',
		text: 'Floor plans and 3D exterior or interior views come first for sign-off, followed by the coordinated multi-trade drawing set.',
	},
	{
		title: 'Stamped, permit-ready plans',
		text: 'Licensed architects and engineers stamp the drawings, and we assemble the complete submittal package for city plan check.',
	},
];

export const faqs = [
	{
		q: 'How is the final price set?',
		a: 'Package prices are starting figures for straightforward scopes. Your final fixed-fee proposal reflects square footage, site complexity, and jurisdiction requirements, sent before any work begins.',
	},
	{
		q: 'Are the plans stamped for city plan check?',
		a: 'Yes. Every building permit package is coordinated and stamped by licensed architects and engineers, formatted for municipal submittal.',
	},
	{
		q: 'What is an as-built drawing set for?',
		a: 'It records an existing structure accurately as it stands today. Municipalities require as-built plans before reviewing remodels, tenant improvements, or occupancy sign-offs.',
	},
	{
		q: 'Do you design urban condos, lofts, and small retail spaces?',
		a: 'Yes. The condo and interior package covers apartments, townhouses, and kitchen remodels, and we regularly draw commercial tenant improvements and backyard ADUs.',
	},
	{
		q: 'Do you handle energy code and structural calculations?',
		a: 'Yes. Structural engineering calculations, energy compliance reports, and site stormwater plans can be added directly to any building permit package.',
	},
];

export const projectTypes = [
	'Building permit package',
	'Condo and interior package',
	'As-built package',
	'Feasibility and site consultation',
	'3D visualization',
	'Commercial tenant improvement or ADU',
	'Something else',
];

/*
 * Mockup portfolio entries representing Western residential, interior, and commercial work.
 */
export type Work = {
	id: string;
	title: string;
	kind: string;
	place: string;
	year: string;
	scope: string;
	image: ImageMetadata;
	alt: string;
	focus?: string;
	package: string;
};

export const works: Work[] = [
	{
		id: 'west-hills',
		title: 'Two-storey cedar residence',
		kind: 'Residential',
		place: 'West Hills, Portland',
		year: '2025',
		scope: 'Design, 3D views, permit plans',
		image: workResidenceDusk,
		alt: 'Contemporary two-storey cedar-and-glass residence at dusk with warm interior light, cantilevered eaves, and evergreen trees',
		focus: '50% 55%',
		package: 'Building permit package',
	},
	{
		id: 'pearl-loft',
		title: 'Corner penthouse loft',
		kind: 'Interior',
		place: 'Pearl District, Portland',
		year: '2025',
		scope: 'Interior design, FF&E',
		image: workLivingRoom,
		alt: 'Living room with exposed Douglas fir ceiling beams, travertine hearth, curved cream sofa, and corner glazing facing wooded hills',
		focus: '50% 55%',
		package: 'Condo and interior package',
	},
	{
		id: 'laurelhurst-kitchen',
		title: 'Kitchen & pantry remodel',
		kind: 'Renovation',
		place: 'Laurelhurst, Portland',
		year: '2024',
		scope: 'Layout, millwork shop drawings',
		image: workKitchen,
		alt: 'Modern craftsman kitchen with charcoal shaker cabinets, honed marble counters, white oak shelves, and a window onto a garden',
		focus: '50% 55%',
		package: 'Condo and interior package',
	},
	{
		id: 'bend-courtyard',
		title: 'High-desert pool house',
		kind: 'Residential',
		place: 'Bend, Oregon',
		year: '2024',
		scope: 'Design, structural and plumbing plans',
		image: workPoolHouse,
		alt: 'Low-slung modern residence in board-formed concrete and cedar above a rectangular lap pool framed by ponderosa pines',
		focus: '50% 50%',
		package: 'Building permit package',
	},
	{
		id: 'seattle-office',
		title: 'Creative agency suite',
		kind: 'Commercial',
		place: 'Ballard, Seattle',
		year: '2026',
		scope: 'Tenant improvement, electrical plans',
		image: workOfficeFitout,
		alt: 'Architectural office interior with white oak glass partitions, slatted timber ceiling, and a round stone conference table',
		focus: '50% 45%',
		package: 'Commercial tenant improvement or ADU',
	},
	{
		id: 'eastside-studio',
		title: 'Timber loft studio',
		kind: 'Commercial',
		place: 'Central Eastside, Portland',
		year: '2025',
		scope: 'Tenant improvement, lighting plan',
		image: workLoftOffice,
		alt: 'Adaptive-reuse heavy-timber and brick warehouse loft office with steel windows, solid walnut table, and sunlit concrete floor',
		focus: '48% 50%',
		package: 'Commercial tenant improvement or ADU',
	},
];

/** What the condo and interior work covers, sheet by sheet. */
export const interiorSheets = [
	{ code: 'I-01', title: 'Space planning', line: 'Every room laid out at true scale, with clearances and sightlines verified' },
	{ code: 'I-02', title: 'Materials and finishes', line: 'Flooring, stone, plaster, and timber curated together on one finish schedule' },
	{ code: 'I-03', title: 'Lighting and ceiling plans', line: 'Recessed, cove, and pendant fixtures coordinated with furniture layouts' },
	{ code: 'I-04', title: 'Built-ins and millwork drawings', line: 'Cabinets, shelves, and wall paneling detailed to the fraction for the millworker' },
	{ code: 'I-05', title: 'FF&E schedule', line: 'Furniture, plumbing fixtures, and hardware listed with dimensions and finishes' },
];

/*
 * Mockup client testimonials for demonstration purposes.
 */
export const testimonials = [
	{
		quote:
			'Our first set of drawings came back from city plan check twice. Alder’s permit set cleared review on the first pass, and our contractor framed it without weekly RFIs.',
		name: 'Daniel K.',
		role: 'Homeowner, Lake Oswego',
	},
	{
		quote:
			'We had a 680 sq ft loft and a long wish list. The 3D views let us verify where the desk, built-in wardrobe, and lighting landed before a single cabinet was fabricated.',
		name: 'Claire M.',
		role: 'Loft owner, Portland',
	},
	{
		quote:
			'Our brick storefront had no drawings on file from the original build. They laser-measured every bay, and we secured our occupancy permit with their as-built set.',
		name: 'Nathan R.',
		role: 'Retail owner, Vancouver, WA',
	},
];
