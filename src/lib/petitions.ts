type Petition = {
	name: string;
	city: string;
	title: string;
	introduction: string[];
	provisions: { heading?: string; text: string }[];
	conclusion: string;
	policy: { title: string; url: string };
};

export const petitions: Petition[] = [
	{
		name: "san-antonio",
		city: "San Antonio",
		title: "Protect San Antonio from Data Centers; A Call for a Sustainable Data Center Development Policy",
		introduction: [
			"Roughly a quarter of Texas data center facilities are located in the San Antonio/Austin corridor. Concerningly, the average data center uses hundreds of millions of gallons of water annually to operate its cooling systems. As a city already experiencing drought conditions, San Antonio cannot afford the further strain data centers will place on the region’s limited water supply.",
			"Furthermore, San Antonio’s CyrusOne Data Center in Westover Hills has the potential to release approximately 94.77 tons of nitrogen oxides and 1.49 tons of particulate matter per year from its diesel generators. Nitrogen oxides contribute significantly to climate change and particulate matter can cause severe respiratory problems, putting the health of San Antonio residents at risk.",
			"All San Antonio residents deserve clean air and water and a say in how data centers operate near their homes. Sign this petition to urge the San Antonio City Council to implement a Sustainable Data Center Development Policy with the following provisions:",
		],
		provisions: [
			{
				text: "Publish quarterly, publicly accessible air quality reports disclosing generator usage and emission statistics.",
			},
			{
				text: "Limit generator testing to essential maintenance and emergency-readiness activities. Establish reasonable operating-hour caps consistent with federal standards.",
			},
			{
				text: "Provide opportunities for public comment on data center operations impacting environmental and community health. Mandate that developers address community concerns.",
			},
			{
				text: "Schedule regular inspections of data centers by the City of San Antonio Development Services Department in coordination with TCEQ to evaluate compliance with state and federal standards.",
			},
			{
				text: "Protect local water quality by assessing potential impacts of data center operations on nearby water sources. Implement measures to best reduce water consumption and contamination.",
			},
		],
		conclusion:
			"While data centers may support many of the digital services we use every day, they cannot come at the cost of clean air, water, and community health.",
		policy: {
			title: "Read the full Sustainable Data Center Development Policy",
			url: "https://docs.google.com/document/d/19xmeVNfqAKzgaHuqKqs1hcQKBiiGN8f3u29or2UzFyM/edit?usp=sharing",
		},
	},
	{
		name: "houston",
		city: "Houston",
		title: "Petition for Responsible Data Center Development in Houston",
		introduction: [
			"In 2025, Texas data centers were estimated to consume approximately 25 billion gallons of water in their cooling and electricity generation processes. The growing demand for data centers raises concerns about the long-term availability of water, particularly in a state already experiencing recurring droughts, extreme temperatures, and significant population growth.",
			"Alarmingly, 48 data centers already exist in the Houston area as of 2025. The massive amount of electricity these centers require has raised utility bills in certain areas of the United States, placing financial strain on local residents. The overconsumption of both water and electricity by new data centers has the potential to disrupt the health and wellbeing of Houston communities.",
			"Residents deserve full transparency from developers and the opportunity to express their concerns about the impacts of data centers on their everyday lives. Sign this petition to urge the Houston City Council to adopt a Responsible Data Center Development Policy which:",
		],
		provisions: [
			{
				heading: "Gives residents a voice.",
				text: "Makes proposed development plans, environmental assessments, and infrastructure agreements publicly available. Provides accessible opportunities for residents to express their concerns.",
			},
			{
				heading: "Protects local water supplies.",
				text: "Requires developers to disclose their expected water use, identify their water sources, and develop plans to reduce water consumption, especially during drought.",
			},
			{
				heading: "Promotes electricity reliability and affordability.",
				text: "Works with local utilities to assess electricity demand, disclose infrastructure costs, and prevent unnecessary financial burdens on residents.",
			},
			{
				heading: "Protects communities.",
				text: "Addresses potential air and noise pollution from data center operations and encourages the use of efficient cooling systems and energy-saving technologies.",
			},
			{
				heading: "Holds developers accountable.",
				text: "Require regular public reporting of water and electricity use, establish measurable environmental goals, and ensure operators address public concerns.",
			},
		],
		conclusion:
			"Houston has an opportunity to demonstrate that technological growth and environmental responsibility can co-exist. By establishing clear expectations for transparency, conservation, and community participation, the City can help ensure that future data center development does not harm the Houston residents.",
		policy: {
			title: "Read the full Responsible Data Center Development Policy",
			url: "https://docs.google.com/document/d/1j-_-yxRqIPqBDN0-Q7FtRbE15SnyDgoOSRYWHGbp6rM/edit?usp=sharing",
		},
	},
];
