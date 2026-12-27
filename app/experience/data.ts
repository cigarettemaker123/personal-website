// Wording and dates copied from the CV. The page sorts entries newest first.
export type Text = { style?: "bold" | "italic"; text: string };
export type Entry = { when: string; text: Text[] };
export type Section = { id: string; heading: string; entries: Entry[] };

export const sections: Section[] = [
  {
    id: "education",
    heading: "education",
    entries: [
      {
        when: "Sept 2024 - June 2026",
        text: [
          { style: "bold", text: "Bachelor of Arts in Art and Design, " },
          { text: "Western Oregon University, Monmouth, OR" },
        ],
      },
    ],
  },
  {
    id: "professional-experience",
    heading: "professional experience",
    entries: [
      {
        when: "2026",
        text: [
          { style: "bold", text: "Oregon State Fair Juror, " },
          { text: "Oregon State Fair Grounds, Salem, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Artist/Art Preparator/Installer/Curator, " },
          { style: "italic", text: "With a Degree of Uncertainty, " },
          { text: "Group Exhibition, Salem On The Edge, Salem, OR" },
        ],
      },
      {
        when: "2024-2026",
        text: [
          { style: "bold", text: "Art Department & Galleries Assistant, " },
          { style: "italic", text: "Student Exhibition Coordinator, " },
          { text: "Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Workshop Coordinator, " },
          { style: "italic", text: "Art Feels Good " },
          { text: "(bleach dyeing), Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Lead Curator, " },
          { style: "italic", text: "58th Annual Juried Student Art & Design Exhibition, " },
          { text: "Group Exhibition, Cannon Gallery of Art, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Lead Curator, " },
          { style: "italic", text: "58th Annual Juried Student Art & Design Exhibition, " },
          { text: "Group Exhibition, ITC Flux Gallery, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Art Handler/Installer/Curator, " },
          { style: "italic", text: "Artfest Regional 2026, " },
          { text: "Group Exhibition, Hamersly Library Gallery, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Art Preparator/Installer, " },
          { style: "italic", text: "Still, They Speak, " },
          { text: "Don Bailey & Joy Kloman, Duo Exhibition, Cannon Gallery of Art, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Art Installer/Assistant Curator, " },
          { style: "italic", text: "History of Graphic Design, " },
          { text: "Group Exhibition, Flux Gallery, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Artist/Art Handler/Preparator/Installer, " },
          { style: "italic", text: "Anything Can Be A Hoard If You Are A Dragon, " },
          { text: "Group Exhibition, Flux Gallery, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Workshop Assistant, " },
          { style: "italic", text: "Art Feels Good " },
          { text: "(spring crafts), Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Art Installer, " },
          { style: "italic", text: "Reflections From A Goldmind, " },
          { text: "Living Studios, Group Exhibition, Hamersly Library Gallery, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Art Preparator/Installer, " },
          { style: "italic", text: "Reflections, " },
          { text: "Paul Meuse & Seth Allen, Duo Exhibition, Hamersly Library Gallery, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Workshop Assistant, " },
          { style: "italic", text: "Art Feels Good " },
          { text: "(tiny art), Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Art Preparator/Installer, " },
          { style: "italic", text: "The Nature of Things: 2026 Faculty & Staff Biennial, " },
          { text: "Cannon Gallery of Art, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Art Preparator/Installer/Curatorial Assistant, " },
          { style: "italic", text: "Intentionally Illustrative, " },
          { text: "Group Exhibition, Flux Gallery, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Art Preparator/Installer, " },
          { style: "italic", text: "Kept & Questioned: Audubon’s Birds and Quadrupeds of North America, " },
          { text: "John James Audubon Prints, Hamersly Library Gallery, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Teacher’s Assistant, " },
          { text: "Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Art Preparator/Installer, " },
          { style: "italic", text: "The Space in Which to Place You, " },
          { text: "Group Exhibition, Silver Family Youth & Community Gallery, Portland Art Museum, Portland, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Workshop Assistant, " },
          { style: "italic", text: "Art Feels Good " },
          { text: "(messy art), Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Student Leader & Workshop Assistant, " },
          { style: "italic", text: "Creative Arts Day, " },
          { text: "Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Workshop Assistant, " },
          { style: "italic", text: "Art Feels Good " },
          { text: "(collage), Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Art Installer, " },
          { style: "italic", text: "Community Collage, " },
          { text: "Group Exhibition, Flux Gallery, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Workshop Assistant, " },
          { style: "italic", text: "Art Feels Good, " },
          { text: "Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Art Handler/Installer, " },
          { style: "italic", text: "Conversation of Body, " },
          { text: "LB Buchan, Cannon Gallery of Art, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Volunteer/Artist Check-In, " },
          { text: "Salem Art Fair & Festival, Salem Art Association Fundraiser, Bush Pasture Park, Salem, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Volunteer/Art Handler/Installer/Building Host, " },
          { text: "Visual Arts at the Oregon State Fair, Group Exhibition, Cascade Hall, Oregon State Fair & Exhibition Center, Salem, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Art Handler/Installer/Curatorial Assistant, " },
          { style: "italic", text: "57th Annual Student Exhibition, " },
          { text: "Group Exhibition, Flux Gallery & Cannon Gallery of Art, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Art Handler/Installer/Curatorial Assistant, " },
          { text: "Group Exhibition, " },
          { style: "italic", text: "Salon des Refusés, " },
          { text: "Flux Gallery, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Art Handler/Installer, " },
          { style: "italic", text: "Artfest Regional 2025, " },
          { text: "Group Exhibition, Hamersly Library Gallery, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Art Handler/Installer/Curator, " },
          { style: "italic", text: "Hodgepodge, " },
          { text: "Chloe Elmore, Werner University Center, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Art Preparator/Installer, " },
          { style: "italic", text: "Two Spirit: Dual Natures, Indigenous Drag Perspectives on Climate Change, " },
          { text: "First Monster of Salem Mandragora Screech Macpherson & MX Salem Gay Pride Alison Underlynd Macpherson, Creative Director Jessica Rehfield, Cannon Gallery of Art, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Art Installer, " },
          { style: "italic", text: "Go Figure, " },
          { text: "Group Exhibition, Flux Gallery, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Art Preparator, " },
          { style: "italic", text: "Patterns In Nature, " },
          { text: "Jen Bracy, Hamersly Library Gallery, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Art Handler/Installer, " },
          { style: "italic", text: "Essential Ice, " },
          { text: "April Waters & Henry Hughes, Cannon Gallery of Art, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2024",
        text: [
          { style: "bold", text: "Art Installer, " },
          { style: "italic", text: "Unknown Unknowns, " },
          { text: "Dan Tankersley, Hamersly Library Gallery, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2024",
        text: [
          { style: "bold", text: "Student Leader & Workshop Assistant, " },
          { style: "italic", text: "Creative Arts Day, " },
          { text: "Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2024",
        text: [
          { style: "bold", text: "Art Installer, " },
          { style: "italic", text: "James Kirk: Process, Figure, and Form, " },
          { text: "James Kirk, Cannon Gallery of Art, Western Oregon University, Monmouth, OR" },
        ],
      },
    ],
  },
  {
    id: "awards",
    heading: "awards, grants, scholarships, & fellowships",
    entries: [
      {
        when: "2026",
        text: [
          { style: "bold", text: "Juror’s First Place, " },
          { style: "italic", text: "58th Annual Juried Student Art & Design Exhibition, " },
          { text: "Cannon Gallery of Art, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Outstanding Student in Studio Coursework, " },
          { text: "Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { style: "bold", text: "Creative Arts Division Purchase Award, " },
          { text: "Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Art Faculty Recognition Award, " },
          { text: "Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Juror’s First Place, " },
          { style: "italic", text: "57th Annual Juried Student Art & Design Exhibition, " },
          { text: "Cannon Gallery of Art, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Juror’s Best In Show Award, " },
          { style: "italic", text: "57th Annual Juried Student Art & Design Exhibition, " },
          { text: "Cannon Gallery of Art, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Outstanding Student in Studio Art Coursework Award, " },
          { text: "Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { style: "bold", text: "Dan and Gale Cannon Painting Scholarship, " },
          { text: "Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2022",
        text: [
          { style: "bold", text: "Mount Hood Community College Regional High School Art Exhibit: Second Place in Technical Skill, " },
          { text: "Visual Arts Gallery, Gresham, OR" },
        ],
      },
      {
        when: "2020",
        text: [
          { style: "bold", text: "Scholastic Art And Writing Award: Gold Key, " },
          { text: "David Douglas High School, Portland, OR" },
        ],
      },
      {
        when: "2020",
        text: [
          { style: "bold", text: "Scholastic Art And Writing Award: Honorable Mention, " },
          { text: "David Douglas High School, Portland, OR" },
        ],
      },
    ],
  },
  {
    id: "exhibitions",
    heading: "exhibitions",
    entries: [
      {
        when: "2026",
        text: [
          { text: "Group Exhibition, " },
          { style: "italic", text: "With a Degree of Uncertainty, " },
          { text: "Salem On The Edge, Salem, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { text: "Group Exhibition, " },
          { style: "italic", text: "End of Beginnings, " },
          { text: "Werner University Center, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { text: "Group Exhibition, " },
          { style: "italic", text: "58th Annual Juried Student Art & Design Exhibition, " },
          { text: "Cannon Gallery of Art, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2026",
        text: [
          { text: "Group Exhibition, " },
          { style: "italic", text: "Anything Can Be A Hoard If You Are A Dragon, " },
          { text: "Flux Gallery, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { text: "Group Exhibition, " },
          { style: "italic", text: "Community Collage, " },
          { text: "Flux Gallery, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2025",
        text: [
          { text: "Group Exhibition, " },
          { style: "italic", text: "57th Annual Juried Student Art & Design Exhibition, " },
          { text: "Cannon Gallery of Art, Western Oregon University, Monmouth, OR" },
        ],
      },
      {
        when: "2022",
        text: [
          { text: "Group Exhibition, " },
          { style: "italic", text: "Mount Hood Community College Regional High School Art Exhibit, " },
          { text: "Visual Arts Gallery, Gresham, OR" },
        ],
      },
    ],
  },
  {
    id: "publications",
    heading: "publications",
    entries: [
      {
        when: "2026",
        text: [
          { text: "Anderson, Maren, “Pure Insights Vol.15.5” " },
          { style: "italic", text: "Pure Insights Undergraduate Research Journal, " },
          { text: "Spring 2026, Cover, " },
          { text: "Western " },
          { text: "Oregon University, Monmouth, OR" },
        ],
      },
    ],
  },
];
