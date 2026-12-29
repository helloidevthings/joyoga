import Image from "next/image";
import Link from "next/link";
import { GoogleAnalytics } from '@next/third-parties/google'

const locations = {
  "Crunch Bearden": "https://www.crunch.com/locations/bearden",
  "Crunch Fountain City": "https://www.crunch.com/locations/fountain-city",
  "Climbing Roots, South Knox": "https://climbingroots.com/",
};

const classTypes = {
  hotVinyasa: {
    icon: "🌊",
    name: "Hot Vinyasa Flow",
    heat: "🔥 Heated · 90°",
    description: "A slow flow with longer holds to deepen each pose. Challenging and strengthening.",
  },
  hotPower: {
    icon: "💪",
    name: "Hot Power",
    heat: "🔥🔥 Heated · 100°",
    description: "A faster flow that adds complexity each round. High energy and fun!",
  },
  vinyasa: {
    icon: "🌿",
    name: "Vinyasa Flow",
    heat: "Not heated",
    description: "Linking breath to movement in a steady, creative flow. All levels welcome.",
  },
  climbers: {
    icon: "🧗",
    name: "Yoga for Climbers",
    heat: "Not heated",
    description: "Opens up the hips, shoulders, and forearms to help you recover and climb stronger.",
  },
  yin: {
    icon: "🌙",
    name: "Yin Yoga",
    heat: "Not heated",
    description: "Long, meditative holds in floor poses to release deep connective tissue. Calming and restorative.",
  },
};

const schedule = [
  { day: "Monday", classes: [{ time: "6:00pm", location: "Crunch Bearden", type: "hotVinyasa" }] },
  { day: "Tuesday", classes: [{ time: "6:30pm", location: "Crunch Fountain City", type: "hotPower" }] },
  { day: "Thursday", classes: [{ time: "6:00pm", location: "Climbing Roots, South Knox", type: "vinyasa" }] },
  {
    day: "Saturday",
    classes: [
      { time: "10:00am", location: "Climbing Roots, South Knox", type: "climbers" },
      { time: "12:00pm", location: "Crunch Bearden", type: "hotVinyasa" },
    ],
  },
];

// One-off classes Joyanna is covering this week. Clear this out when the week ends.
const subs = [
  { date: "Wednesday, Dec 30", time: "8:00pm", location: "Climbing Roots, South Knox", type: "yin" },
];

// This week's peak-posture preview. Reels can share one URL or each posture can link its own.
const peakPostures = {
  // Leave reelUrl empty ("") when there's no reel yet — cards render without a link.
  intro: "Here's the peak posture we're building toward in class this week.",
  reelUrl: "",
  postures: [
    { emoji: "🦗", name: "Baby Grasshopper" },
  ],
};

// Map the weekly schedule to schema.org Event data so AI answer engines and search
// results can cite accurate class times, types, and locations. Generated from the
// `schedule` data above, so it stays in sync automatically.
const DAY_SCHEMA = {
  Monday: "https://schema.org/Monday",
  Tuesday: "https://schema.org/Tuesday",
  Wednesday: "https://schema.org/Wednesday",
  Thursday: "https://schema.org/Thursday",
  Friday: "https://schema.org/Friday",
  Saturday: "https://schema.org/Saturday",
  Sunday: "https://schema.org/Sunday",
};

function to24Hour(time) {
  const match = time.match(/^(\d+):(\d+)(am|pm)$/i);
  if (!match) return undefined;
  let hours = parseInt(match[1], 10);
  const minutes = match[2];
  const period = match[3].toLowerCase();
  if (period === "pm" && hours !== 12) hours += 12;
  if (period === "am" && hours === 12) hours = 0;
  return `${String(hours).padStart(2, "0")}:${minutes}`;
}

const classEventsJsonLd = {
  "@context": "https://schema.org",
  "@graph": schedule.flatMap(({ day, classes }) =>
    classes.map(({ time, location, type }) => {
      const c = classTypes[type];
      return {
        "@type": "Event",
        name: `${c.name} with Joyanna`,
        description: c.description,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        eventSchedule: {
          "@type": "Schedule",
          byDay: DAY_SCHEMA[day],
          startTime: to24Hour(time),
          repeatFrequency: "P1W",
          scheduleTimezone: "America/New_York",
        },
        performer: { "@type": "Person", name: "Joyanna" },
        organizer: {
          "@type": "Person",
          name: "Joyanna",
          url: "https://joyogaflow.com",
        },
        location: {
          "@type": "Place",
          name: location,
          url: locations[location],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Knoxville",
            addressRegion: "Tennessee",
            addressCountry: "US",
          },
        },
      };
    })
  ),
};

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-inter)]">
      <GoogleAnalytics gaId="G-5ZJY5MZT6M" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(classEventsJsonLd) }}
      />
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-center w-full max-w-3xl mx-auto">

        <Image
          src="/joyanna-profile-pic.jpg"
          alt="Joyanna, yoga instructor in Knoxville, Tennessee"
          width={200}
          height={200}
          priority
          className="rounded-full"
        />
        <section className="justify-items-center text-center -mt-6">
          <h1 className="flex justify-center">
            <Image
              src="/joyanna-yoga-logo.svg"
              alt="Joyanna Yoga"
              width={300}
              height={126}
              priority
              className="w-[220px] md:w-[300px] h-auto"
            />
          </h1>
          <h2 className="text-2xl space-y-2 md:text-3xl lg:txt-4xl text-align-center mt-6">Yoga is a Moving Meditation</h2>
          <p>
            <span className="text-lg font-bold">Joyanna</span> is a yoga instructor based in Knoxville, Tennessee. Joyanna is passionate about helping others find their own joy through movement and mindfulness.
          </p>
        </section>
        <section className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center sm:justify-center w-full">
          {/* <h3 className="text-2xl">Connect with Me</h3> */}
          <a
            className="btn btn-primary w-full sm:w-auto md:w-[158px]"
            href="https://www.instagram.com/joyannayoga" target="_blank"
            rel="noopener noreferrer"
          >
          Instagram</a>
          <a
            className="btn btn-primary w-full sm:w-auto md:w-[158px]"
            href="https://open.spotify.com/user/31wikm4sn5jyzmi7w74zaf4aara4?si=e29518e8157e41de" target="_blank"
            rel="noopener noreferrer"
          >
          Playlists</a>
          <br />
          <hr />
        </section>
        <section className="w-full">
          <h3 className="text-3xl text-center">Class Schedule</h3>
          <p className="text-center mt-2 opacity-80">Fun, challenging, and open to all levels. 👏 Book through each location. Most offer drop-ins or free trials.</p>

          <ul className="flex flex-col gap-4 mt-6">
            {schedule.map(({ day, classes }) => (
              <li key={day} className="card bg-base-200 shadow-sm">
                <div className="card-body p-5 gap-3">
                  <h4 className="text-2xl font-bold">{day}</h4>
                  <ul className="flex flex-col divide-y divide-base-300">
                    {classes.map(({ time, location, type }) => {
                      const c = classTypes[type];
                      return (
                        <li key={time + location} className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0">
                          <p className="text-lg font-semibold">{time}</p>
                          <a
                            className="link link-hover"
                            href={locations[location]}
                            target="_blank"
                            rel="noopener noreferrer"
                          >📍 {location}</a>
                          <p className="mt-2 font-semibold">{c.icon} {c.name} <span className="font-normal opacity-70">· {c.heat}</span></p>
                          <p className="text-sm opacity-80">{c.description}</p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>
            ))}
          </ul>

          {subs.length > 0 && (
            <div className="mt-10">
              <h3 className="text-3xl text-center">This Week&apos;s Subs</h3>
              <p className="text-center mt-2 opacity-80">One-off classes I&apos;m covering this week. 🙌</p>
              <ul className="flex flex-col gap-4 mt-6">
                {subs.map(({ date, time, location, type }) => {
                  const c = classTypes[type];
                  return (
                    <li key={date + time + location} className="card bg-base-200 shadow-sm border border-primary/30">
                      <div className="card-body p-5 gap-3">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-2xl font-bold">{date}</h4>
                          <span className="badge badge-primary">Sub</span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <p className="text-lg font-semibold">{time}</p>
                          <a
                            className="link link-hover"
                            href={locations[location]}
                            target="_blank"
                            rel="noopener noreferrer"
                          >📍 {location}</a>
                          <p className="mt-2 font-semibold">{c.icon} {c.name} <span className="font-normal opacity-70">· {c.heat}</span></p>
                          <p className="text-sm opacity-80">{c.description}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <br />
          <hr />
          <br />
                  {/* <section>
        <h3 className="text-2xl">🍻 Saturday Class 4/18 and 4/25 • 10:30am at Pour Taproom!</h3>
        <h4 className="text-1xl font-bold">Every Saturday after March 21st!</h4>
          <p>Flow through a creative and challenging yoga class for 60mins.</p>
                        <ul>
            <li>🧘‍♀️ Bring a mat!</li>
            <li>🙏 $10 for the class</li>
            <li>🥂 10% off all beverages: Beer, wine, cocktails, THC Seltzers, N/A Beer and Kombucha, and a Mimosa Bar!</li>
          </ul>
          <br />
          <Link
            className="btn btn-primary w-full sm:w-auto md:w-[240px]"
            href="/signup"
          >
            Sign Up for This Class
          </Link>
        </section> */}
        </section>
        {peakPostures.postures.length > 0 && (
          <section className="w-full">
            <h3 className="text-3xl text-center">This Week&apos;s Peak Postures</h3>
            <p className="text-center mt-2 opacity-80">{peakPostures.intro}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              {peakPostures.postures.map(({ emoji, name, aka }) => {
                const body = (
                  <div className="card-body p-5 items-center text-center gap-2">
                    <span className="text-3xl">{emoji}</span>
                    <p className="font-semibold">{name}</p>
                    {aka && <p className="text-xs opacity-60">aka {aka}</p>}
                    {peakPostures.reelUrl && (
                      <span className="link link-primary text-sm">Watch on Instagram ↗</span>
                    )}
                  </div>
                );
                return peakPostures.reelUrl ? (
                  <a
                    key={name}
                    className="card bg-base-200 shadow-sm hover:shadow-md transition-shadow"
                    href={peakPostures.reelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {body}
                  </a>
                ) : (
                  <div key={name} className="card bg-base-200 shadow-sm">
                    {body}
                  </div>
                );
              })}
            </div>
          </section>
        )}
        <section>
        <h3 className="text-2xl">🧪 Methodologies</h3>
        <h4 className="text-1xl font-bold">🧘‍♀️ Meditation</h4>
          <p>Yoga offers a 2-5min meditation at the end of every session. This helps to calm your anxieties and work on your ability to stay present.</p>
          <a
            className="link link-hover"
            href="https://www.mayoclinic.org/tests-procedures/meditation/in-depth/meditation/art-20045858" target="_blank"
            rel="noopener noreferrer"
          >
            Benefits of Meditation • Mayo Clinic
          </a>
          <br />
          <br />
          <h4 className="text-1xl font-bold">😮‍💨 Breath to movement</h4>
          <p>Breath to movement is a technique that helps to connect the breath with the movement. This helps to create a flow and rhythm in the practice. It also helps to increase the intensity of the practice.</p>
          <p>By deepening our exhale breaths we specifically ask our focus to return to our physical body and this will help you move through each posture with intention.</p>
        </section>
      </main>
    </div>
  );
}
