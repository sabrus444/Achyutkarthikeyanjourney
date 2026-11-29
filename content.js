/* =====================================================================
   ACHYUT'S PORTFOLIO — EDIT THIS FILE TO UPDATE THE WEBSITE
   ---------------------------------------------------------------------
   HOW IT'S ORGANIZED
   • sections  → big topics in the left timeline (Robotics now; add more later,
                 e.g. "Tennis" or "Academics", by copying the whole block).
   • phases    → the school stages inside a section (Elementary, Middle, High).
   • items     → the steps of the journey inside a phase. Each item becomes
                 a card that opens when clicked. Add as many as you like.

   EVERYDAY UPDATES
   • Change any text between the quotes "like this".
   • nextStep: what you wanted to do next after that season
     (shown as "What I want to do next", at the end of the card).
   • story: a short "story of the season" shown in a box at the top of the card.
   • responsibility: one or two sentences on what you were responsible for
     that season. It shows under your role and on the closed card.
   • Photo: put the image in the "photos" folder, then add inside photos: [ ]
       { src: "photos/my-robot.jpg", caption: "What this shows" },
   • Video: same as a photo, with an .mp4 file, e.g.
       { src: "photos/my-video.mp4", caption: "What it shows" },
   • Award: inside awards: [ ] add
       { name: "Award name", event: "Event name", year: "2026" },
     No awards for a step? Write  awards: false  to hide the awards line.
   • New step: copy one whole item { ... }, paste it into the right phase,
     and give it a new id (letters, numbers and dashes only).
   • "How I designed it": fill in design: { ... }. Delete that line for a
     year with no design story. For a year designed with sketches instead of
     CAD, add  cad: false  inside design: { } (see Season 1).
   • Keep the commas between items. Save, then re-upload the site.
   ===================================================================== */

window.SITE = {
  name: "Achyut Karthikeyan",
  headline: "From Duplo blocks to robots that solve real problems.",
  intro: "I started stacking Duplo at age 3. Every year since, the builds got smaller in parts and bigger in ideas: LEGO, FLL, VEX, FRC, and finally Ball Boy, a robot I designed for my own tennis practice.",
  heroPhoto: "",
  leadership: "Team captain, Coach, Lead programmer",   // shown in the summary row at the top
  contactEmail: "",
  next: "Add what's next: the next season, a new build, or what you want to study.",

  sections: [
    {
      id: "robotics",
      title: "Robotics",
      phases: [

        /* ---------------- ELEMENTARY ---------------- */
        {
          id: "elementary", title: "Elementary school", years: "Age 3 – Grade 5",
          intro: "Where the curiosity started: blocks, bricks and a first robotics team.",
          items: [
            {
              id: "duplo", type: "duplo", stage: "Duplo", era: "Age 3",
              title: "Where it started: Duplo",
              roles: ["Builder"], game: "",
              built: "Towers, houses, trains and anything else I could imagine, usually taller than I was.",
              enjoyed: "Making something new out of the same pile of blocks every single day.",
              learned: ["A wide base keeps a tower standing", "When something falls, rebuild it better"],
              photos: [], awards: false
            },
            {
              id: "lego", type: "lego", stage: "LEGO", era: "Add grades",
              title: "LEGO: smaller bricks, bigger ideas",
              roles: ["Designer", "Builder"], game: "",
              built: "Sets at first, then my own creations: vehicles, machines and builds with gears and moving parts.",
              enjoyed: "Putting the instructions away and inventing my own designs.",
              learned: ["How gears change speed and strength", "Planning a build before starting", "Patience with big projects"],
              photos: [], awards: false
            },
            {
              id: "fll", type: "fll", stage: "FLL", era: "Add grade",
              title: "My first robotics team: FIRST LEGO League",
              roles: ["Team member"], game: "Add season / challenge name",
              built: "My first competition robot, built from LEGO with a team, to complete missions on the challenge table.",
              enjoyed: "The moment something I helped build ran its missions on the table at competition.",
              learned: ["Motors, sensors and how robots are programmed", "My first lines of robot code", "Working as part of a team"],
              photos: [], awards: false
            }
          ]
        },

        /* ---------------- MIDDLE ---------------- */
        {
          id: "middle", title: "Middle school", years: "Grades 6 – 8",
          intro: "Three VEX V5 Robotics Competition seasons: from building the hardware to leading the team.",
          items: [
            {
              id: "vex-ms-1", type: "vex", stage: "VEX V5", era: "2021 - 2022", team: "95070H", club: "Redwood Robotics",
              title: "First year in VEX: learning the basics",
              roles: ["Builder"], game: "Tipping Point",
              responsibility: "I was responsible for building the robot's drivetrain, designing and building several iterations in different configurations.",
              built: "The drivetrain for our Tipping Point robot, rebuilt through several iterations as I learned the basic VEX mechanisms. Tipping Point was a game where robots score rings, move mobile goals into their zone and balance on a platform at the end of the match.",
              enjoyed: "Rebuilding and learning how to build a drivetrain. I took the drivetrain apart and rebuilt it more than 10 times before it became a decent version.",
              nextStep: "Learn CAD and build straight from the model, not by trial and error. Move into programming, because a strong autonomous routine gives an edge in tournaments.",
              learned: ["Basic VEX mechanisms", "Drivetrain design and configurations", "Iterative design: build, test, rebuild", "Basics of coding robot movement", "CAD saves time over trial and error", "Learning from top teams' designs"],
                            photos: [
                { src: "photos/tipping-point-robot.jpg", caption: "Our Tipping Point robot at the championship" },
                { src: "photos/tipping-point-clamp-front.jpg", caption: "Close-up of the goal clamp mechanism" },
                { src: "photos/tipping-point-clamp-piston.jpg", caption: "The pneumatic piston that drives the clamp" }
              ],
              awards: [
                { name: "Qualified for the National Championship", event: "VEX V5 Robotics Competition", year: "2021 - 2022" },
                { name: "Qualified for the VEX Worlds Championship", event: "VEX V5 Robotics Competition", year: "2021 - 2022" }
              ]
            },
            {
              id: "vex-ms-2", type: "vex", stage: "VEX V5", era: "2022 - 2023", team: "95070G", club: "Redwood Robotics",
              title: "Taking over the code",
              roles: ["Lead programmer"], game: "Spin Up",
              story: "Going into Spin Up, I didn't expect to qualify: 90% of our team had only one year of experience. With no field to practice on, my dad and I built half a field at home, and I tested, failed and fixed my autons until they were reliable. Following a checklist and cutting mistakes paid off. My skills runs earned us the Excellence Award at the VRC Wolfpack Robotics Tournament, a spot at States, and finally Worlds. That season taught me the word that defines robotics for me: perseverance.",
              responsibility: "I programmed the robot: the driver controls and the autonomous routines. At Worlds, my programming skills run scored 62 points, helping our team rank #73 in the world in Skills.",
              built: "The driver and autonomous code for our Spin Up robot. When the standard VEX movement functions weren't precise enough, I learned PID control, how it shapes motor power and performance, and why motors must stay cool for the code to perform.",
              enjoyed: "Testing, failing and improving my autons on our home-built field until I trusted them in competition.",
              nextStep: "Become team captain. As a spotter at Worlds, I saw how the best teams win through coaching, game strategy and alliance selection, and I wanted to bring that to our team.",
              learned: ["Perseverance", "PID control for precise movement", "Managing motor power and heat", "Using sensors in autonomous routines", "GitHub for our team's code", "Helping teammates test the robot with my code"],
              design: { tool: "CAD", how: "I modeled the drivetrain in CAD before building it: six motors geared to omni wheels on each side. Putting my Tipping Point lesson into practice, we built straight from the model instead of rebuilding by trial and error.", images: [
                { src: "photos/spin-up-cad-drivetrain.jpg", caption: "CAD model of our Spin Up drivetrain" }
              ] },
              photos: [
                { src: "photos/spin-up-auton.mp4", poster: "photos/spin-up-auton-poster.jpg", caption: "Testing the autonomous routine on the half field I built at home" },
                { src: "photos/spin-up-auton-field.mp4", poster: "photos/spin-up-auton-field-poster.jpg", caption: "Testing the autonomous routine on a competition field" },
                { src: "photos/spin-up-worlds-skills.jpg", caption: "Worlds Skills rankings: 95070G at #73 with 188 points" }
              ], awards: [
                { name: "Excellence Award", event: "VRC Wolfpack Robotics Tournament, Florin High School", year: "2022 - 2023" },
                { name: "Qualified for the State Championship", event: "VEX V5 Robotics Competition", year: "2022 - 2023" },
                { name: "Qualified for the VEX Worlds Championship", event: "VEX V5 Robotics Competition", year: "2022 - 2023" },
                { name: "Ranked #21 in the Science Division", event: "VEX Worlds Championship", year: "2022 - 2023" },
                { name: "World #73 in Skills (188 points: Programming 62, Driver 126)", event: "VEX Worlds Championship", year: "2022 - 2023" }
              ]
            },
            {
              id: "vex-ms-3", type: "vex", stage: "VEX V5", era: "2023 - 2024", team: "95070C", club: "Redwood Robotics",
              title: "Leading the team",
              roles: ["Team captain", "Coach", "Lead programmer"], game: "Over Under",
              story: "I thought being captain would be fun, but it taught me much more: how to form a team, communicate with every member, and patiently teach our rookies so they stayed engaged. It was my last year of middle school VEX, so I set our biggest goal yet: the Excellence Award at the World Championship. It goes to one team that excels in matches and skills, keeps an outstanding engineering notebook, and works as one united team in the judges' interview.",
              responsibility: "As team captain and coach, I made sure everything was documented meticulously and that everyone on the team followed the engineering design process. I also coached our drive team in matches and led the programming.",
              built: "Our robot for Over Under, a game where robots score triballs into goals and elevate on a bar at the end of the match. I led the team through the season while still writing the robot's code.",
              enjoyed: "Helping teammates find their strengths and seeing the whole team improve.",
              learned: ["How to form a team", "Communicating with every team member", "Patiently teaching rookies so they stay engaged", "Picking alliance partners by studying their game style and strategy", "Setting a big goal and working toward it as a team"],
              design: { tool: "Autodesk Inventor", how: "I designed our first Over Under robot in Autodesk Inventor before we built it. In June 2023 I CADed the drivetrain, the flatapult launcher and the intake, then built the robot from the model. Later I ran CAD training for our rookies so builders could follow the model for future iterations.", images: [
                { src: "photos/over-under-cad-robot.jpg", caption: "Full robot CAD: drivetrain, launcher and intake" },
                { src: "photos/over-under-cad-drivetrain.jpg", caption: "Drivetrain CAD" }
              ] },
              photos: [
                { src: "photos/over-under-robot-v1.jpg", caption: "Our first Over Under robot (July 2023)" },
                { src: "photos/over-under-blocker.jpg", caption: "The improved blocker (December 2023)" },
                { src: "photos/over-under-robot-final.jpg", caption: "Our final robot, painted blue (March 2024)" }
              ], awards: []
            }
          ]
        },

        /* ---------------- HIGH ---------------- */
        {
          id: "high", title: "High school", years: "Grade 9 – now",
          intro: "Full-size robots, back to VEX, and a robot of my own: Ball Boy.",
          items: [
            {
              id: "frc", type: "frc", stage: "FRC", era: "Freshman year",
              title: "Going full size with FRC",
              roles: ["Team member"], game: "Add season / game name",
              built: "Worked on a full-size FRC robot with a private robotics club.",
              enjoyed: "Working at a much bigger scale, with real machining and a large team.",
              learned: ["How big engineering teams split up the work", "Larger motors, metal parts and safety", "The full engineering design process"],
              design: { tool: "CAD tool used", how: "Describe your part in designing the FRC robot.", images: [] },
              photos: [], awards: []
            },
            {
              id: "vex-hs", type: "vex", stage: "VEX V5", era: "Sophomore year",
              title: "Back to VEX, with everything I'd learned",
              roles: ["Add role"], game: "Add this season's VEX game",
              built: "Rejoined VEX through my high school program, bringing ideas from FRC and middle school.",
              enjoyed: "Using what I'd learned to make smarter design choices from the start.",
              learned: ["Add what you're learning this season"],
              design: { tool: "CAD tool used", how: "Describe how you designed this robot: first sketches, the CAD model, what you changed after testing, and why.", images: [] },
              photos: [], awards: []
            },
            {
              id: "ball-boy", type: "capstone", stage: "Ball Boy", era: "Add year",
              title: "Ball Boy: a robot that collects tennis balls",
              roles: ["Inventor", "Designer", "Programmer"], game: "",
              tagline: "A robot that collects tennis balls so players can keep playing.",
              problem: "After tennis practice there are dozens of balls scattered across the court, and picking them up by hand takes forever. I wanted a robot to do it for me.",
              built: "Describe how Ball Boy works: how it drives, how it picks up balls, and where it stores them.",
              result: "Describe how well it works: how many balls it collects, how fast, and what you'd improve.",
              enjoyed: "Solving a problem from my own life with everything I'd learned.",
              learned: ["Add what building Ball Boy taught you"],
              design: { tool: "CAD tool used", how: "Describe how you designed Ball Boy in CAD: early sketches, versions you tried, and the design changes that made it work.", images: [] },
              lineage: [
                { from: "LEGO", what: "Gears and mechanisms for the pickup", link: "lego" },
                { from: "VEX hardware", what: "A strong drivetrain and intake design", link: "vex-ms-1" },
                { from: "VEX programming", what: "Controls and automation", link: "vex-ms-2" },
                { from: "Team captain", what: "Planning the project from idea to finish", link: "vex-ms-3" },
                { from: "FRC", what: "The full engineering design process", link: "frc" }
              ],
              product: {
                vision: "Describe the dream: Ball Boy as a product that any player, coach or club can buy.",
                who: ["Tennis players who practice alone", "Coaches running drills", "Tennis clubs and schools"],
                roadmap: [
                  { step: "Working prototype", status: "done" },
                  { step: "Testing on real courts with players and coaches", status: "now" },
                  { step: "Improved version: lighter, faster, cheaper to build", status: "next" },
                  { step: "Pilot with a local tennis club", status: "next" },
                  { step: "Launch Ball Boy as a product", status: "next" }
                ]
              },
              photos: [], awards: []
            }
          ]
        }
      ]
    }
  ]
};
