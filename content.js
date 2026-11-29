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
   • challenge: what you found hard and how you worked through it.
   • story: a short "story of the season" shown in a box at the top of the card.
   • responsibility: one or two sentences on what you were responsible for
     that season. It shows under your role and on the closed card.
   • Photo: put the image in the "photos" folder, then add inside photos: [ ]
       { src: "photos/my-robot.jpg", caption: "What this shows" },
   • Video: same as a photo, with an .mp4 file, e.g.
       { src: "photos/my-video.mp4", caption: "What it shows" },
   • News: inside news: [ ] add
       { title: "Headline", source: "Site", date: "Date", url: "https://..." },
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
              story: "I thought being captain would be fun, but it taught me much more: how to form a team, communicate with every member, and patiently teach our rookies so they stayed engaged. It was my last year of middle school VEX, so I set our biggest goal yet: the Excellence Award at the World Championship. It goes to one team that excels in matches and skills, keeps an outstanding engineering notebook, and works as one united team in the judges' interview. Our Excellence Award at the Gateway to the West Signature Event qualified us for Worlds, and at Worlds our team won the Design Award, which recognizes the engineering design process, and I accepted it on stage for my team.",
              responsibility: "As team captain and coach, I made sure everything was documented meticulously and that everyone on the team followed the engineering design process. I also coached our drive team in matches and led the programming: my autonomous programming skills run scored 163 points.",
              built: "Griffins Bot, our robot for Over Under, a game where robots score triballs into goals and elevate on a bar at the end of the match. I led the team through the season while still writing the robot's code.",
              enjoyed: "Helping teammates find their strengths and seeing the whole team improve.",
              learned: ["How to form a team", "Communicating with every team member", "Patiently teaching rookies so they stay engaged", "Picking alliance partners by studying their game style and strategy", "Setting a big goal and working toward it as a team"],
              design: { tool: "Autodesk Inventor", how: "I designed our first Over Under robot in Autodesk Inventor before we built it. In June 2023 I CADed the drivetrain, the flatapult launcher and the intake, then built the robot from the model. Later I ran CAD training for our rookies so builders could follow the model for future iterations.", images: [
                { src: "photos/over-under-cad-robot.jpg", caption: "Full robot CAD: drivetrain, launcher and intake" },
                { src: "photos/over-under-cad-drivetrain.jpg", caption: "Drivetrain CAD" }
              ] },
              deepDive: {
                title: "Deep dive: my drivetrain PID",
                tag: "Written and tuned by me",
                intro: "Without PID, our robot drove inaccurately and the motors overheated: they rushed to the target, overshot it and kept fluctuating afterward. I wrote distance, turn and swing PID controllers in C++ so the robot drives straight, stops exactly on target and keeps the motors cool.",
                sections: [
                  { h: "The three tuning factors", items: [
                    { b: "kp", t: "sets how fast the drivetrain reaches the target." },
                    { b: "ki", t: "removes the small steady-state error left at the end." },
                    { b: "kd", t: "damps the oscillations so the robot settles smoothly." },
                    { t: "I raised kp until the robot reached the target with one or two oscillations, added kd until it stopped with none, then added ki to remove the last bit of error." }
                  ] },
                  { h: "How the code works", items: [
                    { b: "dist_PID", t: "converts inches to motor degrees, averages all six drive motors and loops until the target is met." },
                    { b: "Heading PID", t: "runs alongside it, using the inertial sensor to stop the robot drifting off a straight line." },
                    { b: "Voltage limiter", t: "caps motor power. Without it, the motors would burn out within two autons." },
                    { b: "PID_dist_met", t: "ends the move when the robot has settled on target, or when it times out." }
                  ] }
                ],
                table: {
                  head: ["Test", "kp, ki, kd", "What happened", "Runs on target", "Next step"],
                  rows: [
                    { cells: ["1", "0.3, 0, 0", "Took too long to reach the target", "20%", "Increase kp"] },
                    { cells: ["2", "1.3, 0, 0", "Overshot and moved too quickly", "40%", "Decrease kp, add kd"] },
                    { cells: ["3", "1, 0, 3", "Still oscillated a bit", "70%", "Increase kd"] },
                    { cells: ["4", "1, 0, 5", "Reached the target without overshooting or fluctuating", "90%", "Goal met"], ok: true }
                  ]
                },
                code: [
                  { title: "PID output: calculating motor power", text: `
// calculating the power output of the motor with the PID logic
double PID_output_dist(double error, double preverror){
  double integral = 0;
  double pid_output = 0;

  if(fabs(error) < inches_to_degrees(start_integral_dist)){
    integral = integral + error;
  }

  if ((error > 0 && preverror < 0) || (error < 0 && preverror > 0)){
    integral = 0;
  }
  pid_output = drivekp_dist*error + driveki_dist*integral + drivekd_dist*(error - preverror);

  if(fabs(error) < inches_to_degrees(settling_error_dist)){
    settling_time_dist = settling_time_dist + 10;
  } else {
    settling_time_dist = 0;
  }

  running_time_dist += 10;

  return pid_output;
}

// Checking if the PID timed out in the first case and checking if the settling timed out in the second case
bool PID_dist_met(){
  if(running_time_dist >= dist_timeout){
    dt_flag = 1;
    return true;
  }
  if(settling_time_dist >= dist_settling_timeout){
    dt_flag = 2;
    return true;
  }
  return false;
}` },
                  { title: "Drive loop: distance PID with heading correction", text: `
while(PID_dist_met() == false){
  prev_dist_error = dist_error;
  averagedist_left = (leftMotorF.position(rotationUnits::deg) + leftMotorM.position(rotationUnits::deg) +
                      leftMotorB.position(rotationUnits::deg)) / 3;
  averagedist_right = (rightMotorF.position(rotationUnits::deg) + rightMotorM.position(rotationUnits::deg) +
                       rightMotorB.position(rotationUnits::deg)) / 3;
  driveaverage_dist = (averagedist_left + averagedist_right) / 2;
  dist_error = target_dist_degs - (driveaverage_dist - starting_average);

  prev_head_error = head_error;
  head_error = deg_sizer_180_to_180(target_heading - deg_sizer(inertial_deg.rotation()));

  output_head = motor_volt_limit(PID_output_head(head_error, prev_head_error), head_max_voltage);
  output_dist = motor_volt_limit(PID_output_dist(dist_error, prev_dist_error), dist_max_voltage);

  LeftDriveSmart.spin(forward, (output_dist + output_head), volt);
  RightDriveSmart.spin(forward, (output_dist - output_head), volt);

  task::sleep(10);
}` }
                ]
              },
              photos: [
                { src: "photos/over-under-worlds-design-award-full.jpg", caption: "Accepting the Design Award for our team at VEX Worlds 2024" },
                { src: "photos/over-under-gateway-excellence.jpg", caption: "With the Excellence Award from the Gateway to the West Signature Event, which qualified us for Worlds (2024)" },
                { src: "photos/over-under-robot-v1.jpg", caption: "Our first Over Under robot (July 2023)" },
                { src: "photos/over-under-blocker.jpg", caption: "The improved blocker (December 2023)" },
                { src: "photos/over-under-robot-final.jpg", caption: "Our final robot, painted blue (March 2024)" },
                { src: "photos/over-under-world-skills.jpg", caption: "World skills rankings: 95070C at #21 with 315 points (Programming 163)" }
              ], news: [
                { title: "Middle school students compete in inaugural 'Gateway to the West' robotics competition", source: "WTOV9", date: "February 1, 2024", note: "includes a photo of me at the event where we won the Excellence Award", url: "https://wtov9.com/news/local/middle-school-students-compete-in-inaugural-gateway-to-the-west-robotics-competition" }
              ],
              awards: [
                { name: "Design Award", event: "VEX Worlds Championship", year: "2023 - 2024" },
                { name: "Excellence Award: qualified us for Worlds", event: "Gateway to the West Signature Event, Wheeling, WV", year: "2023 - 2024" },
                { name: "Excellence Award", event: "VEX V5 Robotics Competition", year: "2023 - 2024" },
                { name: "Tournament Champions", event: "VEX V5 Robotics Competition", year: "2023 - 2024" },
                { name: "Tournament Finalists (2x)", event: "VEX V5 Robotics Competition", year: "2023 - 2024" },
                { name: "Robot Skills Champion", event: "VEX V5 Robotics Competition", year: "2023 - 2024" },
                { name: "World #21 in Skills (315 points: Programming 163, Driver 152)", event: "VEX V5 Robotics Competition world skills rankings", year: "2023 - 2024" },
                { name: "Qualified for Regionals and the VEX Worlds Championship", event: "VEX V5 Robotics Competition", year: "2023 - 2024" },
                { name: "Season match record: 90 wins, 32 losses, 1 tie", event: "VEX V5 Robotics Competition", year: "2023 - 2024" }
              ]
            }
          ]
        },

        /* ---------------- HIGH ---------------- */
        {
          id: "high", title: "High school", years: "Grade 9 – now",
          intro: "Full-size robots, back to VEX, and a robot of my own: Ball Boy.",
          items: [
            {
              id: "frc", type: "frc", stage: "FRC", era: "2024 - 2025", team: "6036", club: "Peninsula Robotics",
              title: "Going full size with FRC",
              roles: ["Rookie member", "Summer workshop instructor"], game: "Reefscape",
              responsibility: "I joined the team as a rookie and helped teach community kids coding and robot building at the club's summer workshop, which raised money for our 2025 season.",
              story: "After middle school VEX, I wanted to explore FRC to learn how autonomous routines and control systems work on full-size robots.",
              built: "My rookie season with Peninsula Robotics (FRC Team 6036), working on a full-size robot for Reefscape, the 2025 game where alliances score coral, harvest algae and climb the barge cages at the end of the match.",
              enjoyed: "Add what you enjoyed most in your rookie FRC season.",
              challenge: "Add what you found hard to understand as a rookie, and how you worked through it.",
              nextStep: "Add why you went back to VEX for sophomore year.",
              learned: ["Teaching younger students coding and robot building", "Add what you learned about autons on a full-size robot", "Add what you learned about FRC control systems"],
                            photos: [
                { src: "photos/frc-6036-reefscape-robot-full.jpg", caption: "Team 6036's Reefscape robot on the competition field (2025)" }
              ], links: [
                { title: "Peninsula Robotics: Our Journey (2025 season)", source: "team6036.com", note: "I'm in the 2025 team photo with our robot", url: "https://www.team6036.com/our-journey-1" },
                { title: "Team 6036 2025 results", source: "The Blue Alliance", note: "match results and videos", url: "https://www.thebluealliance.com/team/6036/2025" }
              ],
              awards: [
                { name: "Autonomous Award", event: "San Francisco Regional", year: "2025" },
                { name: "Competed at the Canadian Pacific, San Francisco and Central Valley Regionals, plus CalGames and Chezy Champs", event: "FIRST Robotics Competition", year: "2025" },
                { name: "Season record in official play: 29 wins, 14 losses", event: "FIRST Robotics Competition", year: "2025" }
              ]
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
