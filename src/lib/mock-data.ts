export type Track = "Clinical" | "Prosthetics";

export type Opportunity = {
  id: string;
  title: string;
  provider: string;
  providerType: "Dental Clinic" | "Dental Center" | "Prosthetics Lab" | "CAD/CAM Lab";
  track: Track;
  specialty: string;
  city: string;
  seats: number;
  seatsTaken: number;
  hoursPerWeek: number;
  totalHours: number;
  durationWeeks: number;
  schedule: string;
  verified: boolean;
  postedAgo: string;
  summary: string;
};

export const opportunities: Opportunity[] = [
  {
    id: "opp-1",
    title: "General Dentistry Chairside Training",
    provider: "Smile Avenue Dental Clinic",
    providerType: "Dental Clinic",
    track: "Clinical",
    specialty: "General dentistry",
    city: "Cairo",
    seats: 3,
    seatsTaken: 1,
    hoursPerWeek: 12,
    totalHours: 180,
    durationWeeks: 15,
    schedule: "Sat, Mon, Wed — mornings",
    verified: true,
    postedAgo: "2 days ago",
    summary:
      "Assist in examination rooms, isolation and suction during restorations, instrument sterilization flow, and patient record updates under chairside supervision.",
  },
  {
    id: "opp-2",
    title: "Dental Prosthetics Lab Training (CAD/CAM)",
    provider: "Al-Nour Dental Lab",
    providerType: "CAD/CAM Lab",
    track: "Prosthetics",
    specialty: "Digital dentistry",
    city: "Giza",
    seats: 2,
    seatsTaken: 2,
    hoursPerWeek: 16,
    totalHours: 240,
    durationWeeks: 15,
    schedule: "Sun, Tue, Thu — full days",
    verified: true,
    postedAgo: "5 days ago",
    summary:
      "Hands-on zirconia design on CAD software, milling machine operation, sintering cycles, and finishing of crowns and bridges with a certified technician.",
  },
  {
    id: "opp-3",
    title: "Orthodontic Assistants Training",
    provider: "Focus Orthodontic Center",
    providerType: "Dental Center",
    track: "Clinical",
    specialty: "Orthodontics",
    city: "Alexandria",
    seats: 4,
    seatsTaken: 2,
    hoursPerWeek: 10,
    totalHours: 150,
    durationWeeks: 15,
    schedule: "Sat, Sun, Tue — afternoons",
    verified: true,
    postedAgo: "1 week ago",
    summary:
      "Bracket placement assistance, wire bending practice, aligner delivery support, and intraoral scanning exposure across adolescent and adult cases.",
  },
  {
    id: "opp-4",
    title: "Complete Denture Fabrication Training",
    provider: "Delta Prosthetics Lab",
    providerType: "Prosthetics Lab",
    track: "Prosthetics",
    specialty: "Removable prosthetics",
    city: "Mansoura",
    seats: 2,
    seatsTaken: 0,
    hoursPerWeek: 14,
    totalHours: 210,
    durationWeeks: 15,
    schedule: "Sat, Mon, Wed — full days",
    verified: true,
    postedAgo: "3 days ago",
    summary:
      "Full workflow from impression mounting and jaw relation records to teeth setting, flasking, processing, and denture adjustment under lab supervision.",
  },
  {
    id: "opp-5",
    title: "Oral Surgery Assistants Program",
    provider: "El-Eman Hospital Dental Unit",
    providerType: "Dental Center",
    track: "Clinical",
    specialty: "Oral surgery",
    city: "Cairo",
    seats: 2,
    seatsTaken: 1,
    hoursPerWeek: 18,
    totalHours: 270,
    durationWeeks: 15,
    schedule: "Sun, Tue, Thu, Fri — mornings",
    verified: true,
    postedAgo: "Yesterday",
    summary:
      "Sterile field assistance, extraction site preparation, suture handling practice, and post-operative patient instruction under surgical supervision.",
  },
  {
    id: "opp-6",
    title: "Digital Smile Design & CAD/CAM Intensive",
    provider: "Vertex Digital Dentistry",
    providerType: "CAD/CAM Lab",
    track: "Prosthetics",
    specialty: "Digital dentistry",
    city: "New Cairo",
    seats: 3,
    seatsTaken: 1,
    hoursPerWeek: 12,
    totalHours: 180,
    durationWeeks: 15,
    schedule: "Sat, Mon, Wed — afternoons",
    verified: true,
    postedAgo: "4 days ago",
    summary:
      "Photography-driven smile design, intraoral scanning workflows, virtual wax-up, and exporting files for milling and 3D printing.",
  },
  {
    id: "opp-7",
    title: "Pediatric Dentistry Training",
    provider: "Little Smiles Pediatric Clinic",
    providerType: "Dental Clinic",
    track: "Clinical",
    specialty: "Pediatric dentistry",
    city: "Giza",
    seats: 3,
    seatsTaken: 3,
    hoursPerWeek: 10,
    totalHours: 150,
    durationWeeks: 15,
    schedule: "Sun, Tue, Thu — mornings",
    verified: false,
    postedAgo: "1 week ago",
    summary:
      "Behavior guidance techniques, preventive fluoride and sealant application assistance, and paperwork for a child-friendly practice.",
  },
  {
    id: "opp-8",
    title: "Ceramic Veneers & Layering Workshop",
    provider: "ArtDent Lab",
    providerType: "Prosthetics Lab",
    track: "Prosthetics",
    specialty: "Fixed prosthetics",
    city: "Alexandria",
    seats: 2,
    seatsTaken: 1,
    hoursPerWeek: 15,
    totalHours: 225,
    durationWeeks: 15,
    schedule: "Sat, Sun, Tue — full days",
    verified: true,
    postedAgo: "6 days ago",
    summary:
      "Pressed and layered ceramic veneers, cut-back techniques, stain and glaze application, and matching natural dentition on models.",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  location: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "I sent forty applications on my own before this. Two weeks on DentTrain and I had a chair, a supervisor, and a logbook my university actually accepted.",
    name: "Nour A.",
    role: "5th-year dentistry student",
    location: "Cairo",
    initials: "NA",
  },
  {
    quote:
      "We used to lose a full day interviewing students who only wanted to watch. Now I post the tasks up front and pick from people who already know the drill.",
    name: "Dr. Karim M.",
    role: "Dentist & clinic owner",
    location: "Alexandria",
    initials: "KM",
  },
  {
    quote:
      "Peak season hit and my lab needed extra hands for zirconia cases. Two trainees handled finishing while I handled supervision. Everyone left with documented hours.",
    name: "Hala S.",
    role: "Prosthetics lab manager",
    location: "Giza",
    initials: "HS",
  },
];

export const stats = [
  { value: "480+", label: "verified training spots" },
  { value: "12k", label: "supervised hours logged" },
  { value: "340", label: "completion certificates" },
];

export const cities = ["All cities", "Cairo", "New Cairo", "Giza", "Alexandria", "Mansoura"];
export const tracks: Array<Track | "All tracks"> = ["All tracks", "Clinical", "Prosthetics"];
