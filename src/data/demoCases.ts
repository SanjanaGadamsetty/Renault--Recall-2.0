export type ToolName =
  | 'get_vehicle_details()'
  | 'search_previous_complaints()'
  | 'search_maintenance_records()'
  | 'search_repair_details()';

export type ToolStatus = 'Waiting' | 'Running' | 'Completed';

export interface ToolExecutionItem {
  id: string;
  name: ToolName;
  label: string;
  description: string;
  status: ToolStatus;
  outputPreview?: string;
}

export interface VehicleDetails {
  vehicleId: string;
  model: string;
  modelYear: string;
  variant: string;
  powertrain: string;
  odometerKm: string;
  registrationRegion: string;
  warrantyStatus: string;
}

export interface ComplaintRecord {
  date: string;
  ticketRef: string;
  summary: string;
  severity: string;
  status: string;
}

export interface MaintenanceRecord {
  date: string;
  odometerKm: string;
  serviceType: string;
  details: string;
  technicianNote: string;
}

export interface RepairRecord {
  date: string;
  workOrder: string;
  actionTaken: string;
  partsReplaced: string;
  outcome: string;
}

export interface DemoVehicleCase {
  id: string;
  buttonTitle: string;
  vehicleLabel: string;
  vehicleId: string;
  defaultComplaint: string;
  shortTagline: string;
  imageSrc: string;
  imageAlt: string;
  vehicleDetails: VehicleDetails;
  toolOutputs: Record<ToolName, string>;
  previousComplaints: ComplaintRecord[];
  maintenanceHistory: MaintenanceRecord[];
  previousRepairs: RepairRecord[];
  relevantFindings: string[];
  aiInvestigationSummary: string;
  aiSummaryPoints: { label: string; text: string }[];
  technicianReviewAreas: string[];
}

export const INITIAL_TOOLS: ToolExecutionItem[] = [
  {
    id: 'tool-vehicle',
    name: 'get_vehicle_details()',
    label: 'Fetching Vehicle Information',
    description: 'Retrieves vehicle specification, powertrain configuration, and odometer baseline.',
    status: 'Waiting',
  },
  {
    id: 'tool-complaints',
    name: 'search_previous_complaints()',
    label: 'Checking Previous Complaints',
    description: 'Queries prior customer-reported symptoms and ticket outcomes across service visits.',
    status: 'Waiting',
  },
  {
    id: 'tool-maintenance',
    name: 'search_maintenance_records()',
    label: 'Reviewing Maintenance History',
    description: 'Checks periodic inspection logs, filter servicing, and preventive intervals.',
    status: 'Waiting',
  },
  {
    id: 'tool-repairs',
    name: 'search_repair_details()',
    label: 'Retrieving Repair History',
    description: 'Cross-references work orders, component inspections, and replacement records.',
    status: 'Waiting',
  },
];

function currentMonthIso(dayOfMonth: number): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const safeDay = String(Math.min(dayOfMonth, Math.max(1, now.getDate()))).padStart(2, '0');
  return `${year}-${month}-${safeDay}`;
}

export const SYNTHETIC_DEMO_CASES: DemoVehicleCase[] = [
  {
    id: 'demo-duster',
    buttonTitle: 'Renault Duster',
    vehicleLabel: 'Renault Duster',
    vehicleId: 'RN-DUS-1001',
    defaultComplaint: 'Engine knocking noise during acceleration.',
    shortTagline: 'Prior engine vibration · Mounting inspected · Resolved',
    imageSrc: '/src/assets/images/real_renault_duster_1797379944770.jpg',
    imageAlt: 'Renault Duster SUV in burnt orange with Renault diamond grille emblem',
    vehicleDetails: {
      vehicleId: 'RN-DUS-1001',
      model: 'Renault Duster',
      modelYear: '2021',
      variant: 'RXZ 1.3L Turbo Petrol MT',
      powertrain: '1.3L H5Ht Direct-Injection Turbo',
      odometerKm: '48,420 km',
      registrationRegion: 'Service Fleet · Zone A',
      warrantyStatus: 'Extended Service Plan (Active)',
    },
    toolOutputs: {
      'get_vehicle_details()': 'Matched vehicle profile RN-DUS-1001 · Renault Duster (2021 · 48,420 km)',
      'search_previous_complaints()': '1 prior complaint found: "Engine vibration." (Outcome: Resolved.)',
      'search_maintenance_records()': '2 scheduled maintenance entries retrieved (40,000 km & 48,000 km)',
      'search_repair_details()': '1 prior repair record: "Engine mounting inspected." — Outcome: Resolved.',
    },
    previousComplaints: [
      {
        date: currentMonthIso(4),
        ticketRef: 'SYN-CMP-4012',
        summary: 'Engine vibration.',
        severity: 'Moderate',
        status: 'Resolved.',
      },
    ],
    maintenanceHistory: [
      {
        date: currentMonthIso(8),
        odometerKm: '48,110 km',
        serviceType: '48,000 km Inspection',
        details: 'Engine oil and filter renewed; spark plug gap and air intake duct checked.',
        technicianNote: 'No abnormal idle misfire logged at scheduled visit.',
      },
      {
        date: '2026-06-20',
        odometerKm: '40,110 km',
        serviceType: '40,000 km Periodic Service',
        details: 'Standard fluid top-up, drive belt visual check, and ECU fault scan.',
        technicianNote: 'All baseline parameters within tolerance.',
      },
    ],
    previousRepairs: [
      {
        date: currentMonthIso(6),
        workOrder: 'SYN-WO-7741',
        actionTaken: 'Engine mounting inspected.',
        partsReplaced: 'None (mounting brackets torqued & verified)',
        outcome: 'Resolved.',
      },
    ],
    relevantFindings: [
      `Prior complaint of "Engine vibration." (${currentMonthIso(4)}) led to work order SYN-WO-7741 where the engine mounting was inspected and marked Resolved.`,
      'No prior engine knock sensor replacement, fuel injector cleaning, or combustion detonation repair appears in the repair history.',
      'Current complaint ("Engine knocking noise during acceleration.") introduces an acoustic load-dependent symptom distinct from earlier idle/chassis vibration, though mount compliance under torque remains relevant.',
    ],
    aiInvestigationSummary:
      'Based on service records for RN-DUS-1001 (Renault Duster), the vehicle previously exhibited "Engine vibration." earlier this month, which was addressed via an engine mounting inspection with an outcome recorded as "Resolved." Because the current complaint specifically cites an "Engine knocking noise during acceleration." and no prior fuel-ignition, knock-sensor, or turbo-boost corrective repairs are documented, the symptom may represent either combustion knock under load or progressive torque-mount degradation under acceleration forces.',
    aiSummaryPoints: [
      {
        label: 'Previous Complaints',
        text: 'One prior complaint of "Engine vibration." was logged earlier this month and marked Resolved; the current complaint reports "Engine knocking noise during acceleration."',
      },
      {
        label: 'Maintenance History',
        text: '40,000 km periodic service and 48,000 km inspection completed with oil, filter, spark plug gap, and air intake checks and no idle misfire noted.',
      },
      {
        label: 'Repair History',
        text: 'Engine mounting brackets were inspected and torqued under work order WO-7741, with no prior knock-sensor, injector, or turbo-boost repair recorded.',
      },
      {
        label: 'Recommended Check',
        text: 'Inspect engine torque mounts under load and run an OBD-II scan for knock sensor activity and fuel trim during acceleration.',
      },
    ],
    technicianReviewAreas: [
      'Inspect engine and transmission torque mounts under load to confirm prior mount inspection remains structurally sound.',
      'Perform live OBD-II / CLIP diagnostic scan for knock sensor activity, ignition timing retard, and fuel trim anomalies during acceleration.',
      'Verify fuel octane quality, spark plug electrode condition, and carbon buildup on direct-injection intake valves.',
      'Road-test under controlled 2nd/3rd gear acceleration to isolate mechanical mount resonance vs. combustion detonation.',
    ],
  },
  {
    id: 'demo-kwid',
    buttonTitle: 'Renault Kwid',
    vehicleLabel: 'Renault Kwid',
    vehicleId: 'RN-KWD-1002',
    defaultComplaint: 'AC cooling is insufficient.',
    shortTagline: 'Prior low AC cooling · Filter cleaned · No compressor replacement',
    imageSrc: '/src/assets/images/real_renault_kwid_1797379945115.jpg',
    imageAlt: 'Renault Kwid compact hatchback in silver with Renault diamond grille emblem',
    vehicleDetails: {
      vehicleId: 'RN-KWD-1002',
      model: 'Renault Kwid',
      modelYear: '2022',
      variant: 'Climber 1.0L AMT',
      powertrain: '1.0L B4D SCe Petrol',
      odometerKm: '31,890 km',
      registrationRegion: 'Service Fleet · Zone B',
      warrantyStatus: 'Standard Warranty (Active)',
    },
    toolOutputs: {
      'get_vehicle_details()': 'Matched vehicle profile RN-KWD-1002 · Renault Kwid (2022 · 31,890 km)',
      'search_previous_complaints()': '1 prior complaint found: "Low AC cooling performance."',
      'search_maintenance_records()': 'Maintenance entry found: "AC filter inspected and cleaned."',
      'search_repair_details()': 'Repair ledger check: "No compressor replacement recorded."',
    },
    previousComplaints: [
      {
        date: currentMonthIso(3),
        ticketRef: 'SYN-CMP-5190',
        summary: 'Low AC cooling performance.',
        severity: 'Moderate',
        status: 'Closed after routine filter service',
      },
    ],
    maintenanceHistory: [
      {
        date: currentMonthIso(5),
        odometerKm: '31,400 km',
        serviceType: 'HVAC Preventive Inspection',
        details: 'AC filter inspected and cleaned.',
        technicianNote: 'Airflow improved post-cleaning; refrigerant pressure test not logged.',
      },
      {
        date: '2026-05-18',
        odometerKm: '25,120 km',
        serviceType: '25,000 km Periodic Service',
        details: 'Engine oil, oil filter, and cabin air intake inspection completed.',
        technicianNote: 'Routine periodic maintenance completed on schedule.',
      },
    ],
    previousRepairs: [
      {
        date: currentMonthIso(5),
        workOrder: 'SYN-WO-8104',
        actionTaken: 'No compressor replacement recorded.',
        partsReplaced: 'None (only cabin AC filter cleaning logged under maintenance)',
        outcome: 'Monitoring / No major HVAC component swap',
      },
    ],
    relevantFindings: [
      `Recurring thermal comfort issue: a prior complaint of "Low AC cooling performance." (${currentMonthIso(3)}) closely mirrors the current complaint ("AC cooling is insufficient.").`,
      'The previous service visit addressed airflow superficially ("AC filter inspected and cleaned.") without recording refrigerant evacuation, leak dye testing, or condenser evaluation.',
      'Repair history explicitly confirms "No compressor replacement recorded.", meaning core mechanical cooling components have not yet been replaced or pressure-verified.',
    ],
    aiInvestigationSummary:
      'Service history for RN-KWD-1002 (Renault Kwid) indicates a recurring HVAC performance pattern. Following an earlier complaint of "Low AC cooling performance." this month, maintenance records show only that the "AC filter inspected and cleaned." and repair logs confirm "No compressor replacement recorded." The recurrence of insufficient cooling suggests that cabin filter cleaning provided only temporary or partial relief, pointing toward an unresolved refrigerant circuit, compressor clutch, or condenser heat-rejection issue.',
    aiSummaryPoints: [
      {
        label: 'Previous Complaints',
        text: 'One prior complaint of "Low AC cooling performance." was logged earlier this month, matching the recurring "AC cooling is insufficient." issue.',
      },
      {
        label: 'Maintenance History',
        text: '25,000 km periodic service and an HVAC preventive inspection are recorded, where the cabin AC filter was cleaned without a refrigerant pressure test.',
      },
      {
        label: 'Repair History',
        text: 'Work order WO-8104 confirms no AC compressor replacement or major refrigerant circuit repair has been performed.',
      },
      {
        label: 'Recommended Check',
        text: 'Measure high- and low-side manifold pressures, check compressor clutch engagement, and inspect condenser fins.',
      },
    ],
    technicianReviewAreas: [
      'Measure high-side and low-side refrigerant manifold pressures to verify R134a / R1234yf charge level and check for micro-leaks.',
      'Inspect AC compressor clutch engagement, pulley bearing play, and compressor discharge temperature.',
      'Check condenser fin cleanliness, cooling fan operation at idle, and expansion valve / evaporator core temperature delta.',
      'Inspect cabin air filter again for rapid re-clogging and verify blend-door actuator calibration.',
    ],
  },
  {
    id: 'kiger-1003',
    buttonTitle: 'Renault Kiger',
    vehicleLabel: 'Renault Kiger',
    vehicleId: 'RN-KGR-1003',
    defaultComplaint: 'Front suspension clunking noise over speed bumps.',
    shortTagline: 'Prior steering rattle · Alignment checked · No strut swap',
    imageSrc: '/src/assets/images/real_renault_kiger_1797379945765.jpg',
    imageAlt: 'Renault Kiger subcompact SUV in radiant blue with Renault diamond grille emblem',
    vehicleDetails: {
      vehicleId: 'RN-KGR-1003',
      model: 'Renault Kiger',
      modelYear: '2023',
      variant: 'RXZ 1.0L Turbo CVT',
      powertrain: '1.0L HRA0 Turbo Petrol',
      odometerKm: '35,640 km',
      registrationRegion: 'Service Fleet · Zone C',
      warrantyStatus: 'Standard Warranty (Active)',
    },
    toolOutputs: {
      'get_vehicle_details()': 'Matched vehicle profile RN-KGR-1003 · Renault Kiger (2023 · 35,640 km)',
      'search_previous_complaints()': '1 prior complaint found: "Steering rattle on uneven roads."',
      'search_maintenance_records()': '2 maintenance records retrieved (30,000 km & 35,000 km alignment)',
      'search_repair_details()': 'Repair ledger check: "No strut or stabilizer link replacement recorded."',
    },
    previousComplaints: [
      {
        date: currentMonthIso(2),
        ticketRef: 'SYN-CMP-6044',
        summary: 'Steering rattle on uneven roads.',
        severity: 'Moderate',
        status: 'Adjusted steering column clamp',
      },
    ],
    maintenanceHistory: [
      {
        date: currentMonthIso(7),
        odometerKm: '35,120 km',
        serviceType: '35,000 km Alignment & Suspension Check',
        details: 'Wheel alignment corrected; lower arm bushes visually inspected.',
        technicianNote: 'Minor toe deviation corrected; no fluid weep observed on front struts.',
      },
      {
        date: '2026-07-11',
        odometerKm: '30,040 km',
        serviceType: '30,000 km Periodic Service',
        details: 'Engine oil, oil filter, and brake pad thickness inspection completed.',
        technicianNote: 'Front brake pads at 65% remaining life.',
      },
    ],
    previousRepairs: [
      {
        date: currentMonthIso(7),
        workOrder: 'SYN-WO-8820',
        actionTaken: 'No strut or stabilizer link replacement recorded.',
        partsReplaced: 'None (fastener torque re-check only)',
        outcome: 'Monitoring / Test drive passed on smooth tarmac',
      },
    ],
    relevantFindings: [
      `Earlier this month (${currentMonthIso(2)}), a complaint of "Steering rattle on uneven roads." was logged and addressed via steering column clamp adjustment.`,
      `On ${currentMonthIso(7)}, alignment and visual lower-arm inspection were recorded, with no strut mount or stabilizer link replacement performed.`,
      'Current complaint ("Front suspension clunking noise over speed bumps.") points to vertical suspension travel components not isolated during smooth-road testing.',
    ],
    aiInvestigationSummary:
      'Service history for RN-KGR-1003 (Renault Kiger) shows a recent steering rattle complaint earlier this month followed by wheel alignment and visual bushing checks, with no strut, top-mount, or stabilizer link replacements recorded. Because clunking over speed bumps stresses vertical damper mounts and sway-bar links more severely than uneven-road steering rattle, further physical clearance inspection under suspension articulation is recommended.',
    aiSummaryPoints: [
      {
        label: 'Previous Complaints',
        text: 'One prior complaint of "Steering rattle on uneven roads." was logged earlier this month before the current "Front suspension clunking noise over speed bumps."',
      },
      {
        label: 'Maintenance History',
        text: '30,000 km periodic service and a 35,000 km alignment and suspension check corrected toe alignment with no strut fluid weep observed.',
      },
      {
        label: 'Repair History',
        text: 'Work order WO-8820 performed only a fastener torque re-check, with no front strut or stabilizer link replacement recorded.',
      },
      {
        label: 'Recommended Check',
        text: 'Inspect front stabilizer bar end links, strut top-mount bearings, and lower control arm ball joints under vertical travel.',
      },
    ],
    technicianReviewAreas: [
      'Inspect front stabilizer bar end links and sway-bar D-bushes for radial play under load.',
      'Check front strut top mount bearings and shock absorber rebound damping on speed-bump test.',
      'Verify lower control arm ball joints and subframe mounting bolt torque specifications.',
      'Re-confirm steering intermediate shaft U-joint clearance during full lock articulation.',
    ],
  },
  {
    id: 'triber-1004',
    buttonTitle: 'Renault Triber',
    vehicleLabel: 'Renault Triber',
    vehicleId: 'RN-TRB-1004',
    defaultComplaint: 'Delayed gear shift and slight shudder in traffic.',
    shortTagline: 'Prior acceleration hesitation · AMT calibrated · Clutch check advised',
    imageSrc: '/src/assets/images/real_renault_triber_1797379946013.jpg',
    imageAlt: 'Renault Triber 7-seater MPV in electric blue with Renault diamond grille emblem',
    vehicleDetails: {
      vehicleId: 'RN-TRB-1004',
      model: 'Renault Triber',
      modelYear: '2022',
      variant: 'RXZ Easy-R AMT',
      powertrain: '1.0L Energy Dual VVT Petrol',
      odometerKm: '41,280 km',
      registrationRegion: 'Service Fleet · Zone D',
      warrantyStatus: 'Extended Service Plan (Active)',
    },
    toolOutputs: {
      'get_vehicle_details()': 'Matched vehicle profile RN-TRB-1004 · Renault Triber (2022 · 41,280 km)',
      'search_previous_complaints()': '1 prior complaint found: "Hesitation during low-speed acceleration."',
      'search_maintenance_records()': '2 maintenance records retrieved (30,000 km & 40,000 km AMT check)',
      'search_repair_details()': '1 prior repair record: "AMT clutch actuator calibrated."',
    },
    previousComplaints: [
      {
        date: currentMonthIso(4),
        ticketRef: 'SYN-CMP-6319',
        summary: 'Hesitation during low-speed acceleration.',
        severity: 'Moderate',
        status: 'Throttle body cleaned; ECU reset',
      },
    ],
    maintenanceHistory: [
      {
        date: currentMonthIso(9),
        odometerKm: '40,890 km',
        serviceType: '40,000 km AMT & Fluid Inspection',
        details: 'AMT actuator fluid level verified and battery terminals cleaned.',
        technicianNote: 'Battery resting voltage nominal at 12.6V; actuator prime cycle normal.',
      },
      {
        date: '2026-06-05',
        odometerKm: '30,190 km',
        serviceType: '30,000 km Periodic Service',
        details: 'Engine oil, air filter, and spark plugs replaced per schedule.',
        technicianNote: 'Routine maintenance completed with no fault codes.',
      },
    ],
    previousRepairs: [
      {
        date: currentMonthIso(9),
        workOrder: 'SYN-WO-9015',
        actionTaken: 'AMT clutch actuator calibrated.',
        partsReplaced: 'None (kiss-point relearn performed via diagnostic tool)',
        outcome: 'Completed; clutch wear check advised if shudder returns',
      },
    ],
    relevantFindings: [
      `Earlier this month (${currentMonthIso(4)}), the vehicle reported "Hesitation during low-speed acceleration." addressed with throttle cleaning and ECU reset.`,
      `On ${currentMonthIso(9)}, AMT clutch actuator kiss-point calibration was performed without replacing clutch disc or pressure plate components.`,
      'The current complaint ("Delayed gear shift and slight shudder in traffic.") indicates recurring driveline engagement judder under heat-soaked stop-and-go conditions.',
    ],
    aiInvestigationSummary:
      'Service records for RN-TRB-1004 (Renault Triber) reveal an earlier low-speed acceleration hesitation this month followed by an AMT clutch actuator kiss-point calibration, without mechanical clutch replacement. Recurrence of delayed shifts and traffic shudder suggests thermal clutch friction wear or actuator pressure drop rather than throttle-body airflow alone.',
    aiSummaryPoints: [
      {
        label: 'Previous Complaints',
        text: 'One prior complaint of "Hesitation during low-speed acceleration." was logged earlier this month before the current "Delayed gear shift and slight shudder in traffic."',
      },
      {
        label: 'Maintenance History',
        text: '30,000 km periodic service and a 40,000 km AMT and fluid inspection confirmed nominal 12.6 V battery voltage and normal actuator priming.',
      },
      {
        label: 'Repair History',
        text: 'Work order WO-9015 calibrated the AMT clutch actuator kiss-point without replacing the clutch disc or release bearing.',
      },
      {
        label: 'Recommended Check',
        text: 'Read TCU clutch-slip counters, test actuator hydraulic pressure, and evaluate clutch disc wear under stop-and-go load.',
      },
    ],
    technicianReviewAreas: [
      'Read AMT transmission control unit (TCU) stored fault codes and clutch slip counter values.',
      'Measure clutch actuator hydraulic pressure build-up and inspect accumulator charge.',
      'Evaluate clutch disc and release bearing wear under hot stop-and-go engagement cycles.',
      'Verify transmission mount integrity and engine idle stability during creep mode.',
    ],
  },
];

export function findDemoCaseByVehicleId(vehicleId: string): DemoVehicleCase | undefined {
  const normalized = vehicleId.trim().toUpperCase();
  return SYNTHETIC_DEMO_CASES.find((item) => item.vehicleId.toUpperCase() === normalized);
}

export interface InvestigationHistoryEntry {
  id: string;
  vehicleId: string;
  vehicleModel: string;
  customerComplaint: string;
  investigationSummary: string;
  date: string;
}

interface ProblemTemplate {
  complaint: string;
  buildSummary: (vehicleId: string, model: string, woRef: string) => string;
}

const OTHER_CAR_PROBLEMS: ProblemTemplate[] = [
  {
    complaint: 'Brake squeal and pedal vibration under moderate stopping.',
    buildSummary: (vehicleId, model, woRef) =>
      `Brake inspection for ${vehicleId} (${model}) under ${woRef} found glazed front pads and 0.04 mm rotor runout; rotors skimmed, pads chamfered, and caliper pins lubricated.`,
  },
  {
    complaint: 'ABS warning indicator illuminating intermittently on wet roads.',
    buildSummary: (vehicleId, model, woRef) =>
      `Diagnostic scan on ${vehicleId} (${model}) under ${woRef} logged an intermittent rear wheel-speed sensor signal; sensor face cleaned, tone ring inspected, and harness connector reseated.`,
  },
  {
    complaint: 'Spongy brake pedal feel during stop-and-go city traffic.',
    buildSummary: (vehicleId, model, woRef) =>
      `Hydraulic brake circuit service on ${vehicleId} (${model}) under ${woRef} detected moisture-contaminated DOT 4 fluid; complete brake fluid flush and four-corner bleed restored firm pedal travel.`,
  },
  {
    complaint: 'Battery voltage drop causing slow morning engine cranking.',
    buildSummary: (vehicleId, model, woRef) =>
      `Charging and battery load test for ${vehicleId} (${model}) under ${woRef} measured weak cold-cranking reserve and sulfated terminals; battery terminals cleaned, recharged, and resting voltage verified at 12.6 V.`,
  },
  {
    complaint: 'Headlamp brightness flickering briefly at low engine idle.',
    buildSummary: (vehicleId, model, woRef) =>
      `Electrical audit on ${vehicleId} (${model}) under ${woRef} traced voltage ripple to a loose alternator ground strap; ground contact resurfaced and alternator regulator output stabilized at 14.1 V.`,
  },
  {
    complaint: 'Parasitic battery drain after vehicle parked for 48 hours.',
    buildSummary: (vehicleId, model, woRef) =>
      `Standby draw test on ${vehicleId} (${model}) under ${woRef} isolated a 180 mA quiescent draw from the cabin courtesy module; relay replaced and sleep-mode current dropped below 25 mA.`,
  },
  {
    complaint: 'Coolant temperature gauge fluctuating in slow-moving traffic.',
    buildSummary: (vehicleId, model, woRef) =>
      `Cooling system pressure check on ${vehicleId} (${model}) under ${woRef} revealed a sluggish thermostat valve opening late at 96 C; thermostat housing serviced and coolant bled with no leaks.`,
  },
  {
    complaint: 'Radiator cooling fan running continuously after short drives.',
    buildSummary: (vehicleId, model, woRef) =>
      `Thermal sensor diagnosis for ${vehicleId} (${model}) under ${woRef} found erratic resistance readings from the coolant temperature sensor; sensor connector cleaned and fan relay cycling restored to normal.`,
  },
  {
    complaint: 'Cabin air conditioning blowing warm air at traffic stops.',
    buildSummary: (vehicleId, model, woRef) =>
      `HVAC manifold test on ${vehicleId} (${model}) under ${woRef} showed elevated high-side pressure from debris-restricted condenser fins; condenser exterior flushed and refrigerant charge verified at specification.`,
  },
  {
    complaint: 'Musty odor and weak airflow from dashboard AC vents.',
    buildSummary: (vehicleId, model, woRef) =>
      `Climate control inspection on ${vehicleId} (${model}) under ${woRef} identified a clogged cabin filter and blocked evaporator drain tube; drain cleared, evaporator treated, and filter replaced.`,
  },
  {
    complaint: 'Vehicle pulling slightly to the left on straight highway roads.',
    buildSummary: (vehicleId, model, woRef) =>
      `Four-wheel alignment check on ${vehicleId} (${model}) under ${woRef} detected front camber and toe drift along with uneven tire pressure; tires cross-rotated, pressures equalized, and alignment set to factory spec.`,
  },
  {
    complaint: 'Front strut knocking noise over sharp road expansion joints.',
    buildSummary: (vehicleId, model, woRef) =>
      `Front suspension inspection on ${vehicleId} (${model}) under ${woRef} traced the knock to worn stabilizer bar end-link boots; stabilizer link fasteners torqued and damper mounts verified free of play.`,
  },
  {
    complaint: 'Wheel bearing humming noise increasing above 60 km/h.',
    buildSummary: (vehicleId, model, woRef) =>
      `Road-test and chassis ear check on ${vehicleId} (${model}) under ${woRef} isolated early bearing roughness on the front-right hub; hub bearing assembly serviced and axle nut torqued to specification.`,
  },
  {
    complaint: 'Steering wheel shudder felt during moderate cornering.',
    buildSummary: (vehicleId, model, woRef) =>
      `Steering rack and tie-rod inspection on ${vehicleId} (${model}) under ${woRef} identified slight outer tie-rod end wear and front wheel imbalance; wheels balanced and steering rack preload checked.`,
  },
  {
    complaint: 'Slight clutch chatter during first-gear launch on inclines.',
    buildSummary: (vehicleId, model, woRef) =>
      `Driveline evaluation on ${vehicleId} (${model}) under ${woRef} inspected clutch release travel and hydraulic line bleed; air pocket purged from slave cylinder and smooth take-up confirmed.`,
  },
  {
    complaint: 'Stiff gear engagement when shifting between second and third gear.',
    buildSummary: (vehicleId, model, woRef) =>
      `Transmission linkage check on ${vehicleId} (${model}) under ${woRef} found dry shifter selector cables and aged gearbox oil; selector bushings lubricated and transaxle fluid level corrected.`,
  },
  {
    complaint: 'Check engine warning light triggered by oxygen sensor fault.',
    buildSummary: (vehicleId, model, woRef) =>
      `OBD-II scan on ${vehicleId} (${model}) under ${woRef} retrieved P0134 upstream oxygen sensor slow-response code; sensor wiring inspected, carbon soot cleared, and closed-loop fuel trim verified.`,
  },
  {
    complaint: 'Rough engine idle and minor misfire on cold morning startup.',
    buildSummary: (vehicleId, model, woRef) =>
      `Ignition and fuel inspection on ${vehicleId} (${model}) under ${woRef} found fouled spark plug electrodes and minor intake throttle carbon; throttle body cleaned and ignition coil dwell tested normal.`,
  },
  {
    complaint: 'Drop in highway fuel economy with mild exhaust soot.',
    buildSummary: (vehicleId, model, woRef) =>
      `Air-fuel diagnostics on ${vehicleId} (${model}) under ${woRef} revealed a restricted engine air filter and skewed MAF sensor reading; air element renewed and intake sensor cleaned.`,
  },
  {
    complaint: 'Metallic exhaust heat-shield rattle around 2,000 rpm.',
    buildSummary: (vehicleId, model, woRef) =>
      `Underbody acoustic check on ${vehicleId} (${model}) under ${woRef} located a loose mid-pipe exhaust heat-shield clamp; stainless retaining clamp replaced and exhaust hanger rubbers inspected.`,
  },
  {
    complaint: 'Tire pressure monitoring warning persisting after reinflation.',
    buildSummary: (vehicleId, model, woRef) =>
      `TPMS diagnostic check on ${vehicleId} (${model}) under ${woRef} recalibrated wheel sensor IDs and corrected cold tire pressures to 33 PSI across all four corners.`,
  },
  {
    complaint: 'Reverse parking sensor false chime with clear space behind.',
    buildSummary: (vehicleId, model, woRef) =>
      `Bumper ultrasonic sensor test on ${vehicleId} (${model}) under ${woRef} found moisture ingress at the rear-center sensor seal; harness dried, sensor seal treated, and obstacle detection verified.`,
  },
  {
    complaint: 'Driver-side power window moving sluggishly during upward travel.',
    buildSummary: (vehicleId, model, woRef) =>
      `Door trim inspection on ${vehicleId} (${model}) under ${woRef} identified hardened window run-channel rubber increasing glass drag; channels cleaned, silicone-lubricated, and regulator current verified.`,
  },
  {
    complaint: 'Remote central locking failing intermittently at short range.',
    buildSummary: (vehicleId, model, woRef) =>
      `Key-fob RF reception check on ${vehicleId} (${model}) under ${woRef} measured weak CR2032 fob cell voltage under load; transmitter battery replaced and door actuator lock cycles verified.`,
  },
];

function buildMonthlyDate(year: number, monthIndex: number, dayOfMonth: number, currentYear: number, currentMonth: number, currentDate: number): string {
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const maxAllowedDay =
    year === currentYear && monthIndex === currentMonth
      ? Math.max(1, Math.min(daysInMonth, currentDate))
      : daysInMonth;
  const safeDay = Math.min(dayOfMonth, maxAllowedDay);
  const yyyy = String(year);
  const mm = String(monthIndex + 1).padStart(2, '0');
  const dd = String(safeDay).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function buildComprehensiveHistory(): InvestigationHistoryEntry[] {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const currentDate = now.getDate();
  const minYear = Math.min(2020, currentYear - 5);

  const entries: InvestigationHistoryEntry[] = [];

  SYNTHETIC_DEMO_CASES.forEach((vehicle, vehicleIdx) => {
    for (let year = currentYear; year >= minYear; year--) {
      for (let month = 11; month >= 0; month--) {
        const isCurrentMonth = year === currentYear && month === currentMonth;

        // Days within the month (capped safely to today if current month)
        const baseDays = isCurrentMonth
          ? [14, 11, 8, 5, 2]
          : [26, 21, 15, 9, 4];

        // Ensure current month always includes the vehicle's primary case investigation first
        if (isCurrentMonth) {
          entries.push({
            id: `hist-${vehicle.vehicleId}-${year}-${month + 1}-primary`,
            vehicleId: vehicle.vehicleId,
            vehicleModel: vehicle.vehicleLabel,
            customerComplaint: vehicle.defaultComplaint,
            investigationSummary: vehicle.aiInvestigationSummary,
            date: buildMonthlyDate(year, month, 15, currentYear, currentMonth, currentDate),
          });
        }

        const usedIndices = new Set<number>();
        const startOffset =
          (vehicleIdx * 7 + (year - minYear) * 11 + month * 5) % OTHER_CAR_PROBLEMS.length;

        for (let slot = 0; slot < 5; slot++) {
          let templateIdx = (startOffset + slot * 4) % OTHER_CAR_PROBLEMS.length;
          while (usedIndices.has(templateIdx)) {
            templateIdx = (templateIdx + 1) % OTHER_CAR_PROBLEMS.length;
          }
          usedIndices.add(templateIdx);

          const template = OTHER_CAR_PROBLEMS[templateIdx];
          const woNumber =
            3100 +
            vehicleIdx * 1700 +
            (year - minYear) * 190 +
            month * 13 +
            slot * 3;
          const woRef = `WO-${woNumber}`;

          entries.push({
            id: `hist-${vehicle.vehicleId}-${year}-${month + 1}-${slot + 1}`,
            vehicleId: vehicle.vehicleId,
            vehicleModel: vehicle.vehicleLabel,
            customerComplaint: template.complaint,
            investigationSummary: template.buildSummary(
              vehicle.vehicleId,
              vehicle.vehicleLabel,
              woRef
            ),
            date: buildMonthlyDate(
              year,
              month,
              baseDays[slot],
              currentYear,
              currentMonth,
              currentDate
            ),
          });
        }
      }
    }
  });

  return entries;
}

export const INITIAL_INVESTIGATION_HISTORY: InvestigationHistoryEntry[] =
  buildComprehensiveHistory();


