import type { StaticImageData } from "next/image";
import { img } from "@/assets/images";
import type { PostSlug } from "@/lib/post-slugs";

export type Post = {
  slug: PostSlug;
  title: string;
  excerpt: string;
  category: "Pilates for Beginners" | "Travel & Lifestyle" | "Teacher Training";
  date: string; // ISO
  updated?: string;
  readMinutes: number;
  cover: StaticImageData;
  coverAlt: string;
  /** Lightweight markdown: ##, ###, -, 1., >, ![alt](image-key), [text](href) */
  body: string;
};

// Articles reproduced from the original balipilatesplus.com blog.
export const posts: Post[] = [
  {
    slug: "best-pilates-studio-in-bali-what-to-look-for",
    title: "Best Pilates Studio in Bali: What to Look For",
    excerpt:
      "Choosing a Pilates studio in Bali? Learn what separates classical training from a generic reformer class, plus what to ask before you book.",
    category: "Pilates for Beginners",
    date: "2026-09-30",
    readMinutes: 4,
    cover: img.principlesClass,
    coverAlt:
      "A teacher leading a group Reformer Pilates class at Bali Pilates Plus in Batu Belig, Seminyak",
    body: `Bali has more Pilates studios today than at any point in its history. For visitors searching "pilates near me" on arrival, and for residents deciding where to spend the next year of their practice, choosing the right Pilates studio in Bali is harder than it should be. Not every studio calling itself Pilates is teaching the same thing.

## Is every reformer class actually Pilates?

The reformer has become the most recognisable piece of Pilates equipment, and increasingly it's used for something else entirely: interval-style fitness classes, set to music, with little attention to alignment, breath, or sequencing. That format has its place. It is not the classical method, and it won't deliver the same results if what you're after is postural correction, injury rehabilitation, or genuine skill progression.

Before you book, it's worth knowing which one you're walking into.

## Who is actually teaching your Pilates class?

A studio's size or marketing budget says nothing about the quality of instruction inside it. What matters is the person leading the room: how many hours of training they completed, which certification body issued it, and whether they studied the full classical system or a shortened, modernised version of it.

A 300-hour Classical certification and a weekend reformer course both result in someone teaching a class called "Pilates." Only one of them prepares a teacher to assess an individual body and adjust a sequence in real time.

## What should you look for in a Pilates studio in Bali?

A few questions are worth asking any studio, Bali or otherwise:

- Are class sizes small enough for a teacher to actually see and correct your form?
- Will a teacher put hands on you when your alignment is off, or just call out counts?
- Are teacher credentials published somewhere you can check them?
- Is there an option to start with a private session or assessment before joining a group class, especially if you're new to Pilates or carrying an injury?

None of these are hard to find out. Studios confident in their training are usually happy to tell you about it.

## Bali Pilates Plus: Classical Pilates in Batu Belig, Seminyak

Bali Pilates Plus is a Classical Pilates studio in Batu Belig, Seminyak, offering group Reformer, Mat, and Private sessions for residents and visitors alike. We've been at our Batu Belig studio since 2025, after five years in Berawa from 2020.

Every teacher on our floor holds a Comprehensive Certification — not a single-apparatus shortcut, but training across the full classical system. If you're new to Pilates altogether, our Beginner Foundation class runs every Monday and Wednesday, built specifically to teach the fundamentals before you move into a mixed-level group.

Vianca Rechtman, our founder, was certified as a Classical Pilates teacher in 2015. She holds an 800-hour Classical Pilates certification and is a Master Teacher Trainer for EYT Pilates, certified in New York in 2022. She still teaches — and trains every EYT student directly, not through junior staff.

> I'm not interested in running a fitness trend. I'm interested in teaching people to move well, for the long term, in bodies that actually change over a lifetime.

## Frequently Asked Questions

### Do I need Pilates experience before joining a group Reformer class?

No. Group classes are taught with modifications for different levels, though if you're brand new or working around an injury, we'd recommend starting with a private session first.

### I've never done Pilates before — where should I start?

Our Beginner Foundation class, held every Monday and Wednesday, is built for exactly this. It covers the fundamentals of classical technique before you move into general group classes.

### What's the difference between Mat and Reformer?

Mat Pilates uses body weight and small props on the floor; Reformer uses a spring-loaded machine that adds resistance and support. Both teach the same classical principles — many students do both.

### Can visitors book single classes, or only packages?

Both are available. Visitors passing through Bali are welcome to drop in.

### How do I book a class at Bali Pilates Plus?

[Book online](/book-a-class), or WhatsApp Ani at reception on +62 812 4636 5125.

### Is there an offer for first-time clients?

Yes. Your first class is Rp 275,000. New clients can also choose a 3-class pack for Rp 840,000, or a 6-class pack — a straightforward way to try a few different classes and teachers before committing to a longer package. See the [pricelist](/pricelist) for current prices.

### Where is Bali Pilates Plus located?

Bali Pilates Plus is in Batu Belig, Seminyak, in Bali's Kuta Utara area. We moved here in 2025 after five years teaching from our previous studio in Berawa.

### What certification do Bali Pilates Plus teachers have?

Every teacher holds a Comprehensive Certification in the classical method. Our founder, Vianca Rechtman, was certified as a Classical Pilates teacher in 2015 and is a Master Teacher Trainer for EYT Pilates.

If you're in Bali and want to feel the difference between a class built on the classical method and one that just borrows the equipment, come try one — first class Rp 275,000, or a 3- or 6-class new client pack from Rp 840,000. [Book a class online](/book-a-class), WhatsApp Ani at reception on +62 812 4636 5125, or reach us at [studio@balipilatesplus.com](mailto:studio@balipilatesplus.com).`,
  },
  {
    slug: "travel-pilates-workout",
    title: "Transform Your Travels with Pilates: A 20-Minute Routine",
    excerpt:
      "A 20-minute Pilates mat workout you can do anywhere — hotel room, Airbnb, or airport lounge. No equipment needed. Relieves tight hips, activates your core and restores posture after long flights.",
    category: "Travel & Lifestyle",
    date: "2026-07-06",
    updated: "2026-08-27",
    readMinutes: 7,
    cover: img.villaClass,
    coverAlt:
      "Outdoor Pilates mat class in Bali — group hip flexor lunge stretch at a villa, Bali Pilates Plus",
    body: `Whether you're heading overseas for a holiday, traveling for work, or enjoying a weekend away, long flights, road trips, and sightseeing can leave your body feeling stiff, tight, and fatigued. Hours of sitting can lead to tight hips, poor posture, reduced circulation, and lower back discomfort. The good news? Just 20 minutes of Pilates can help you feel stronger, more mobile, and ready to enjoy your travels.

At Bali Pilates Plus, we believe movement is one of the best ways to care for your body while you're away from home. This simple Pilates mat routine requires no equipment, making it perfect for your hotel room, Airbnb, beach villa, or even a quiet corner of the airport lounge. In just 20 minutes, you'll improve spinal mobility, activate your deep core, release tight hips, and feel genuinely refreshed — no equipment, no excuses.

## Why is Pilates great while traveling?

Traveling often means spending hours sitting on planes, trains, or in cars. Even the most active holidays involve carrying luggage, walking on uneven ground, and sleeping in unfamiliar beds. Pilates helps counteract these challenges by restoring mobility, improving posture, and strengthening the muscles that support your spine. At Bali Pilates Plus, we teach the Classical Pilates method — a complete system built on breath, control, and precision that translates seamlessly to any space, anywhere in the world.

This routine moves your spine through all three planes of movement:

- Flexion & Extension (Cat-Cow, Pelvic Tilts)
- Rotation (Thread the Needle, Saw)
- Lateral Flexion (Mermaid)

Combined with deep core activation, glute strengthening, and hip mobility, you'll finish this workout feeling taller, stronger, and more comfortable.

## Your 20-minute travel Pilates routine

### Warm up

Before strengthening your body, gently prepare your spine and activate your deep stabilizing muscles.

**1. Pelvic Tilts (8–10 repetitions)**

- Lie on your back with your knees bent and feet hip-width apart.
- Inhale to prepare.
- Exhale and gently tilt your pelvis, flattening your lower back into the mat.
- Inhale to return to neutral.
- Move slowly and smoothly.

Benefits: Activates the deep core, improves pelvic awareness, and gently mobilizes the lumbar spine.

**2. Hip Sways (8–10 repetitions each side)**

- Stay lying on your back with your knees bent and feet hip-width apart.
- Extend your arms out to the sides in a T position, palms facing down.
- Inhale to prepare.
- Exhale as you slowly lower both knees to one side, keeping your upper body completely still.
- Press the opposite shoulder gently into the mat to prevent it from lifting.
- Turn your head to look towards the arm on the opposite side to your knees.
- Inhale to pause.
- Exhale as you bring your knees back through center and lower them to the other side, turning your head in the opposite direction.
- Continue alternating sides with slow, controlled movement.

Benefits: Releases tension through the lower back and hips, mobilizes the lumbar spine, and gently introduces thoracic rotation — the perfect preparation for deeper spinal movement.

**3. Cat-Cow Stretch (6–8 repetitions)**

- Come onto your hands and knees.
- Inhale as you lengthen your spine, lifting your chest and tailbone.
- Exhale as you round your spine, drawing your abdominals in.
- Continue flowing with your breath.

Benefits: Mobilizes the entire spine and relieves stiffness after traveling.

**4. Thread the Needle (4–5 repetitions each side)**

- Stay on your hands and knees.
- Inhale and reach one arm towards the ceiling.
- Exhale as you thread that arm underneath your body.
- Rest your shoulder and side of your head lightly on the mat.
- Return to the starting position before repeating on the opposite side.

Benefits: Improves thoracic rotation while releasing tension through the shoulders and upper back.

### Restore spinal mobility

**5. Spine Stretch Forward (6–8 repetitions)**

- Sit tall with your legs extended hip-width apart.
- If your hamstrings or lower back feel tight, sit on a small cushion or bend your knees with your feet flat on the floor. This allows your pelvis to sit more upright and gives your spine greater freedom to move.
- Reach your arms forward at shoulder height.
- Inhale to lengthen through the crown of your head.
- Exhale as you gently nod your chin and articulate your spine forward one vertebra at a time.
- Inhale at the end of the movement.
- Exhale as you slowly stack your spine back up.

Teaching tip: Stabilize your hips and pelvis while allowing your spine to move above them.

Benefits: Improves spinal articulation, lengthens the back body, and relieves tension after prolonged sitting.

**6. Saw (5 repetitions each side)**

- Sit with your legs slightly wider than hip-width apart.
- If sitting upright is difficult, sit on a small cushion or bend your knees with your feet on the floor.
- Extend your arms out to shoulder height.
- Inhale to sit tall and rotate your upper body.
- Exhale as you reach your front hand towards the outside of the opposite foot, imagining you're "sawing" past your little toe with three gentle pulses.
- Return to center before repeating on the other side.

Teaching tip: Keep your hips and pelvis stable while rotating and flexing through your spine.

Benefits: Improves thoracic mobility, stretches the hamstrings, and strengthens postural control.

**7. Mermaid Stretch (3–4 repetitions each side)**

- Sit comfortably with both legs folded to one side.
- Place one hand beside your hip.
- Reach the opposite arm overhead.
- Gently side bend and breathe deeply into the open side of your ribcage.

Benefits: Opens the ribs, lengthens the waist, and restores lateral flexibility.

![Teacher guiding a student through a seated mat stretch at Bali Pilates Plus](matCorrection)

### Strengthen your core

**8. Dead Bug (8–10 repetitions each side)**

- Lie on your back with your knees in tabletop and arms reaching towards the ceiling.
- Keep your pelvis stable.
- Slowly lower your opposite arm and leg.
- Return to center and alternate sides.

Benefits: Strengthens your deep core while maintaining spinal stability.

**9. Toe Taps (10 repetitions each leg)**

- Stay lying on your back with your knees in tabletop.
- Slowly lower one foot to tap the floor.
- Return to tabletop before alternating.

Benefits: Improves abdominal control and pelvic stability.

**10. Chest Curl (8–10 repetitions)**

- Place your hands behind your head with your elbows wide.
- Exhale and gently curl your head, neck, and shoulders from the mat.
- Inhale to hold briefly.
- Lower slowly with control.

Benefits: Strengthens the upper abdominals and prepares your body for the abdominal series.

**11. Single Leg Stretch (10 repetitions each side)**

- Stay lifted in your chest curl.
- Hug one knee towards your chest while extending the opposite leg.
- Switch sides with slow, controlled movements.
- Lower your head if your neck becomes tired.

Benefits: Builds deep abdominal strength and coordination.

**12. Double Leg Stretch (8 repetitions)**

- Hug both knees into your chest.
- Reach your arms overhead and legs away simultaneously.
- Circle your arms back around as you return.

Benefits: Challenges whole-body core strength and control.

**13. Forearm Plank (30–45 seconds)**

- Position your elbows directly beneath your shoulders.
- Extend your legs behind you.
- Draw your abdominals in and gently squeeze your glutes.
- Maintain one long line from head to heels.

Benefits: Strengthens your core, shoulders, and entire postural system.

### Wake up your glutes

After hours of sitting, your glute muscles often become less active. These exercises help switch them back on.

**14. Shoulder Bridge (10 repetitions)**

- Press through your heels to lift your hips.
- Pause briefly.
- Lower with control.

Benefits: Activates the glutes, hamstrings, and posterior chain.

**15. Clamshells (12–15 repetitions each side)**

- Lie on your side with knees bent.
- Keep your feet together.
- Lift your top knee while keeping your pelvis still.
- Lower slowly.

Benefits: Strengthens the glute medius and improves hip stability.

**16. Swimming (30 seconds)**

- Lie face down with your arms overhead.
- Lift the opposite arm and leg.
- Alternate sides with control.

Benefits: Strengthens the back, glutes, and postural muscles.

### Release tight hips

**17. Figure 4 Stretch (30–45 seconds each side)**

- Cross one ankle over the opposite knee.
- Hold behind your supporting thigh.
- Gently draw your leg towards your chest.

Benefits: Releases the glutes and deep hip muscles.

**18. Hip Flexor Stretch (30 seconds each side)**

- Step into a kneeling lunge.
- Gently tuck your pelvis underneath.
- Lean forward until you feel a stretch through the front of your hip.

Benefits: Opens tight hip flexors and improves posture.

### Finish your practice

**Standing Roll Down (3 repetitions)**

- After your hip stretches, bring your feet together and stand tall.
- Inhale to lengthen your spine.
- Exhale as you slowly roll down one vertebra at a time.
- Relax your arms and soften your knees if needed.
- Inhale at the bottom.
- Exhale as you slowly roll back up to standing.
- Repeat three times, allowing each repetition to feel smoother and more relaxed.

Benefits: Releases the entire spine, improves mobility, and leaves you feeling taller, lighter, and ready to enjoy your day.

## Tips for getting the most out of your travel Pilates workout

- Move slowly and with control rather than rushing.
- Coordinate every movement with your breath.
- Focus on quality over quantity.
- If a position feels uncomfortable, reduce the range of motion or modify as needed.
- Aim to complete this routine every day while traveling — even 20 minutes can make a noticeable difference.

## Frequently Asked Questions

### How often should I do Pilates while traveling?

If possible, perform this routine once a day. Even completing it every second day can help reduce stiffness, improve posture, and maintain your strength while you're away.

### Do I need any Pilates equipment?

No. This workout is designed to be completed using only your body weight. A yoga mat or towel is helpful but not essential.

### Is this Pilates workout suitable for beginners?

Yes. Most exercises can be modified to suit your mobility and strength. If you're new to Pilates, move slowly and only work within a comfortable range of motion.

### Why do my hips feel tight after traveling?

Long periods of sitting shorten the hip flexors and reduce circulation. The hip mobility and glute activation exercises in this routine help restore movement and improve posture.

### Can Pilates help reduce lower back pain after flying?

For many people, yes. Gentle spinal mobility, core activation, and hip stretching can help relieve the muscular stiffness that often develops during long flights. If you have persistent or severe back pain, consult your healthcare provider before starting any exercise program.

## Take Pilates wherever you go

One of the greatest things about Pilates is that you can practice it almost anywhere. A small amount of movement each day can have a big impact on how you feel throughout your travels. Whether you're exploring Europe, relaxing on a tropical island, or traveling for business, this 20-minute Pilates routine will help you move with greater ease, improve your posture, and keep your body feeling its best.

If you're based in Bali or planning a visit, we'd love to welcome you to Bali Pilates Plus. Our experienced Teachers offer private Pilates sessions and small group reformer classes to help you build strength, improve mobility, and move with confidence. [Book a class](/book-a-class).

If you're thinking about turning your practice into a profession, we offer [EYT certified Pilates teacher training in Bali](/pilates-teacher-training-bali) — an internationally recognized 300-hour program taught by Master Teacher Trainer Vianca Rechtman.

Safe travels — and remember, your Pilates practice can go wherever you do.`,
  },
  {
    slug: "choosing-pilates-teacher-training-bali",
    title: "Pilates Teacher Training in Bali: What to Look For Before You Enrol",
    excerpt:
      "Pilates Teacher Training in Bali: what to look for, and why choose Bali Pilates Plus and EYT Teacher Training.",
    category: "Teacher Training",
    date: "2026-06-30",
    updated: "2026-09-30",
    readMinutes: 5,
    cover: img.teacherTrainingGroup,
    coverAlt: "EYT Pilates Teacher Training group at Bali Pilates Plus, Seminyak",
    body: `Bali has become one of the most popular places in the world to do Pilates teacher training. The combination of immersive environment, focused time away from everyday life, and the growing number of programs on offer makes it genuinely appealing. If you're researching your options, you've probably already noticed that there are more choices now than there were even two years ago.

That's good for students. More choice means more access. But it also means the differences between programs matter more — because not every certification will take you where you want to go.

Before you book anything, here's what's worth understanding.

## The certification you choose defines the career you can build

Pilates instruction is not a regulated profession in most countries. That means anyone can technically call themselves a Pilates teacher. What it also means is that the quality of your training is the only thing that separates you in the eyes of a studio owner, a private client, or a gym looking to hire.

The programs available in Bali range from week-long intensives to structured 300-hour programs. Both produce a certificate. What they produce in the teacher is not the same thing.

A 300-hour certification built around a genuine apprenticeship — real teaching hours, observation, mentored self-practice, and a final exam — trains you to read a room, adapt to the body in front of you, and teach safely across different levels and needs. That is what studios hiring for full-time or senior instructor roles are looking for. It's also what gives you the confidence to build a private client base, work abroad, or eventually run your own classes.

The method matters too. Classical Pilates training teaches the complete original system — every exercise, the principles behind it, and the logic of how it progresses. When you understand the full system at that depth, you can teach the fundamentals and principles of the method to any client in any studio, not just a Classical one. You know why each exercise exists, how to build toward it and scale back from it, and how to meet the body in front of you where it actually is. That versatility comes from knowing the whole system — not a simplified version of it. A teacher trained only in modified or beginner-adapted work has a ceiling on what they can offer. A teacher with a Classical foundation doesn't.

If you want to deepen your personal practice and begin teaching at a basic level, a shorter course may serve that goal. But if you're building a real career in Pilates — one that gives you range, credibility, and the ability to teach anyone — the depth of your training is what determines the quality of your teaching.

## Who teaches you is the most important variable

The person delivering your training shapes everything: what you absorb, how you develop your teaching voice, and how you handle a client you haven't seen before. It's worth asking directly who will be teaching you, what their certification history is, and how long they've been training teachers — not just practising Pilates.

I'm Vianca Rechtman, Master Teacher Trainer for EYT Pilates and owner of Bali Pilates Plus. I completed an 800-hour comprehensive Classical Pilates certification and have owned and operated Pilates studios in Bali since 2015, and became an EYT certified Master Teacher Trainer in New York in 2022. Every student who comes through this program is trained by me — not handed to a junior instructor once the week starts.

![EYT Pilates Teacher Training at Bali Pilates Plus](teacherTrainingVianca)

My teaching style is supportive, hands-on and precise. I want you to leave the intensive with the exercises inside your body — not just in your notes. And I want you to understand not just what to teach, but why, and how to adjust it for whoever is in front of you.

## Mentorship doesn't end when the intensive does

One of the things that sets the EYT program apart is what happens after the 7-day intensive in Bali. Your 300-hour certification doesn't complete at the end of the week — it's where it begins. You leave with 40 in-studio hours behind you and 260 hours still to complete through your apprenticeship: teaching real clients, observing certified instructors, and building consistent self-practice.

Throughout those 300 hours, I'm available. Monthly objectives keep your study structured. The online curriculum library — where every exercise is taught on video by EYT's Director of Education, Jessica Spillane — gives you a resource to return to as your understanding deepens. You're not left to figure out your apprenticeship alone.

That ongoing mentorship is the part most people don't think to ask about when they're comparing programs. It's also the part that makes the biggest difference to what you become as a teacher.

## Six months of studio access at a working Bali studio

If you're staying in Bali after the intensive, Bali Pilates Plus is available to you as an apprentice teacher for six months at no additional cost. That means you're completing your observation and teaching hours inside an active, operating studio — watching real classes, working with real clients, and developing your eye in an environment that reflects exactly what you'll be stepping into as a qualified instructor.

Bali Pilates Plus has been running since 2015. It is not a pop-up or a venue rented for the duration of a course. When you train here, you're inside a real Pilates community.

## What this program costs

The course fee for the EYT Mat & Reformer certification is USD $3,650, with an Early registration 10% offer available for each intake. Payment plans are available with five monthly instalments.

Included: 40 hours of in-person seminars, hard copy manual, lifetime access to the online curriculum library, structured anatomy curriculum and monthly workshops, six months of free studio access for your apprenticeship hours, ongoing mentorship from me throughout your 300 hours, and your final exam and certification. Flights and accommodation are not included.

The EYT program is registered with the NPCP Pilates Association (U.S.A.) and teaches the Classical Pilates system — Beginner, Intermediate, and Advanced on both Mat and Reformer.

**2026 intake dates**

- November 19th–26th

**2027 intake dates**

- January 21st–28th
- May 6th–13th

## Frequently asked questions

### Do I need to have a Pilates practice before applying?

You need a consistent personal practice — minimum 6 months. You don't need to have taught before. The intensive is designed for practitioners who are ready to transition into teaching, not complete beginners.

### Is this program right for me if I want to teach internationally?

The NPCP is the most respected Pilates accreditation body in the United States and is increasingly recognised globally. Graduates have gone on to teach in Australia, Europe, the Middle East, the USA, Singapore, and across Indonesia. If you want to work anywhere in the world or plan to work in a Contemporary or Classical Pilates studio, NPCP recognition opens those doors.

### What happens after the 7-day intensive?

The intensive gives you your 40 in-person hours. After that, you complete your remaining hours through a structured apprenticeship — teaching real clients, observing, practising, and working with me as your mentor in Bali or your home country. The full programme typically takes 6–12 months. Your certification is issued when you pass your final exam.

### Can I pay in instalments?

Yes. Payment plans are available with five monthly instalments. Contact us at [discover@balipilatesplus.com](mailto:discover@balipilatesplus.com) to discuss the option that works for you.

If you're ready to become a Pilates teacher — properly trained, fully accredited, and supported by a working studio — reach out at [discover@balipilatesplus.com](mailto:discover@balipilatesplus.com) or visit the [training page](/pilates-teacher-training-bali) to apply for the 2026/2027 intakes.`,
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// Formatted from the ISO string directly: no Date construction during prerender.
export function formatPostDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
