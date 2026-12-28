# CyBet

CyBet is a browser game that teaches students the basics of staying safe online. It has three short levels, each about a different skill: creating a strong password, judging everyday privacy situations and matching threats with the right protection.

The interface is in Turkish.

**React 19 · Vite**

## The idea

Children get accounts, phones and games long before anyone teaches them how to protect themselves. When the topic does come up, it is often a list of rules: use a strong password, don't click strange links. Students can repeat the rules and still give their password to a friend who promises a surprise.

CyBet turns those rules into decisions. The player isn't asked what phishing means. They get a message offering free diamonds in a game and have to decide what to do. The situations come from a student's own world: a flashlight app asking for location, a friend asking for an Instagram password, homework shared through a link.

### Who it could be for

| Question | Where I stand |
|---|---|
| Who plays it? | Secondary school students |
| Who brings it to them? | IT teachers, who need an activity that fits into one lesson |
| Why would a teacher choose it? | No installation, no accounts to create, and the whole game takes a few minutes |
| What would make it a product? | A teacher view that shows which topics a class struggles with |
| How could it earn money? | Free for students, with a paid class dashboard for schools |

The last two rows are ideas, not something I have tested. The first step would be a single class: let them play, then ask the same questions a week later and see what stayed.

## How the learning works

Each level uses a different kind of play, because each skill is different.

| Level | Skill | What the player does |
|---|---|---|
| 1. Strong password | Knowing and applying | Answers five questions, then writes a password and sees its strength change with every key |
| 2. Privacy detective | Judging | Reads situations drawn from a shuffled set and decides whether each is safe or dangerous |
| 3. Threat hunter | Connecting | Matches each threat with the protection that works against it |

Three choices apply across the game:

- **Every answer in the first two levels is explained right away**, whether it was right or wrong. A mistake is the best moment to learn, so it shouldn't wait for a results page.
- **The password meter says what is missing**, not only "weak". "Add a number" is something a student can act on.
- **Levels open in order**, so players meet the basics before they have to apply them.

Points, badges, streaks and a time limit keep the pace up, and a leaderboard adds some competition.

## Technical notes

CyBet is a small client-side app with no backend. Progress is kept in the browser's `localStorage` under the student number, so nothing is sent to a server. For a game played by students that is a comfortable starting point. The limit is that the leaderboard only shows people who played on the same browser.

A shared class leaderboard would need a backend, and with it nicknames instead of student numbers.

## Running it locally

```bash
git clone https://github.com/ibahars/Cyber.git
cd Cyber
npm install
npm run dev
```

The student number on the first screen can be any number.

## Author

**Bahar Işıklı** · [GitHub](https://github.com/ibahars)
