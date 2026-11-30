export function PlasmaProjectHeader({title,introduction}:{title:string;introduction:string}) {
 return <section className="case-hero section-shell plasma-project-header"><div className="plasma-header-copy"><p className="eyebrow">Reacting flow and industrial collaboration</p><h1>{title}</h1><p className="plasma-introduction">{introduction}</p><div className="plasma-ownership"><p className="eyebrow">My contribution</p><ul><li>Led CFD framework development and selection of turbulence and finite-rate chemistry models.</li><li>Performed numerical checks and compared predictions with reactor measurements.</li><li>Assessed heat transfer, flow organization and NO formation and destruction to interpret quench performance.</li><li>Translated the simulation evidence into design implications with industrial and experimental collaborators.</li></ul></div></div><aside className="plasma-project-facts" aria-label="Industrial partner responsibilities tools and skills"><table><tbody><tr><th scope="row">Industrial partner</th><td><strong>NitroCapt AB</strong></td></tr><tr><th scope="row">Project context</th><td>Collaborative research at Chalmers University of Technology, with experimental collaboration at Maastricht University.</td></tr><tr><th scope="row">My responsibility</th><td>CFD lead<ul><li>CFD framework and model selection</li><li>Numerical assessment and experimental comparison</li><li>Reactor and quench-design interpretation</li></ul></td></tr><tr><th scope="row">Tools</th><td>ANSYS Fluent<br/>PyFluent, PyAEDT and ANSYS HFSS for the separate coupling extension.</td></tr><tr><th scope="row">Skills</th><td>Fluid flow and heat transfer; LES; finite-rate chemistry; numerical verification; experimental comparison; workflow automation.</td></tr></tbody></table></aside></section>;
}
export const plasmaEngineeringOutcomes = [
  [
    "Connected reactor behaviour to engineering performance",
    "Used three-dimensional flow, heat transfer and finite-rate chemistry to explain how reactor conditions influence NO production and specific energy consumption."
  ],
  [
    "Established the baseline before assessing design changes",
    "Examined swirl stabilization and intrinsic radial cooling to distinguish the effects of forced quenching from the reactor's existing cooling mechanisms."
  ],
  [
    "Identified where quenching could preserve product",
    "Located regions of NO formation and decomposition, providing a physical basis for assessing quench placement."
  ],
  [
    "Assessed the flow consequences of quench injection",
    "Investigated how impinging jets reorganize the reactor flow and suppress downstream thermal decomposition under the studied conditions."
  ],
  [
    "Quantified the cooling achieved by the studied configurations",
    "Demonstrated downstream cooling from approximately 3500 K to below 800 K in the reported forced-quench study."
  ],
  [
    "Engineering outcome and industrial benefit",
    "Provided NitroCapt AB with evidence to guide quench design toward greater NO production and lower energy use per unit of product. The studied configurations predicted approximately 6-10% higher NO yield and 6-8% lower specific energy consumption, supporting design screening before further prototype testing."
  ],
  [
    "Assessed predictions against experimental evidence",
    "Compared available gas-temperature, wall-temperature and product measurements with simulations to assess model credibility and identify discrepancies requiring interpretation."
  ],
  [
    "Produced traceable technical reporting",
    "Documented modelling assumptions, numerical methods, experimental comparisons and design findings in peer-reviewed publications, connecting the reported performance to its supporting evidence."
  ],
  [
    "Communicated design implications to collaborators",
    "Explained how flow structure, cooling and chemical reaction compete, translating simulation findings into discussions about quench design with industrial and experimental collaborators."
  ],
  [
    "Extended the workflow through multiphysics automation",
    "Implemented automated two-way HFSS-Fluent exchange using Python, PyAEDT and PyFluent. Ongoing improvements focus on whole-domain material transfer and returned-heating verification, separately from the published reactor findings."
  ]
];
