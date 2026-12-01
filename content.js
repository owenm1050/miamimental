/*
  All the words and the branching live in this one file, so a question, an answer or a phone number can change without touching the code.
*/
const SCS = "https://miamioh.edu/life-at-miami/health-well-being/student-counseling-service";

const quiz = {
  q1: {
    step: 1,
    title: "How have you been feeling lately?",
    help: "Pick the one that fits best. There's no wrong answer.",
    options: [
      ["Stressed or overwhelmed", "q2"],
      ["Anxious, down, or just off", "q2"],
      ["Lonely or disconnected", "q2"],
      ["I'm worried about a friend", "r_friend"],
      ["I'm not okay right now", "r_crisis"],
    ],
  },
  q2: {
    step: 2,
    title: "How long has it been getting in the way?",
    help: "With class, sleep, relationships, or just feeling like yourself.",
    options: [
      ["A few days", "q3"],
      ["A couple of weeks or more", "r_scs"],
      ["I'm not sure", "q3"],
    ],
  },
  q3: {
    step: 3,
    title: "How would you like to start?",
    help: "You can always do more later.",
    options: [
      ["Talk to a person", "r_scs"],
      ["Try something low-pressure first", "r_events"],
      ["Read what it's like first", "r_read"],
    ],
  },
  all: {
    title: "Pick what fits",
    help: "Nothing here is a commitment. Tap one to see more.",
    options: [
      ["Talk to someone at Miami", "r_scs", "Student Counseling Service"],
      ["Try something low-pressure first", "r_events", "Dog therapy, horse therapy, workshops"],
      ["See what a first visit is like", "r_read", "Step by step"],
      ["Help a friend", "r_friend", "What to say and a message to send"],
      ["I'm not okay right now", "r_crisis", "Call or text 988"],
    ],
  },
  r_scs: {
    label: "Your first step",
    title: "Student Counseling Service",
    text: "SCS is Miami's own counseling service, right on campus. It's a place to talk through what's weighing on you. You don't need to be in crisis and you don't need the right words. \"I'm not sure what's wrong, I just feel off\" is a fine way to start.",
    facts: [
      ["Where", "2nd floor, Health Sciences and Wellness Facility"],
      ["Cost", "First visit free. First 3 sessions a year covered by student fees, then $25 (can be waived)"],
      ["Hours", "Mon to Fri, 8 a.m. to 5 p.m. in the school year"],
      ["Phone", "513-529-4634"],
    ],
    actions: [
      ["See what a first visit is like", "#first-visit"],
      ["Make an appointment", SCS],
    ],
  },
  r_events: {
    label: "Start smaller",
    title: "Dog therapy, horse therapy, and workshops",
    text: "SCS has dog therapy every Monday (2 to 3 p.m.) and Thursday (3 to 4 p.m.) in the Wellness Studio, room 2002, plus horse therapy days and free Wellness Studio programs. No sign-up. It's a low-pressure way to see the place before you book anything.",
    actions: [
      ["See this week's events", "#events"],
      ["What a first visit is like", "#first-visit"],
    ],
  },
  r_read: {
    label: "Read first",
    title: "What a first visit looks like",
    text: "Reading first counts as a first step. It covers booking, showing up, the first conversation, and what comes after.",
    actions: [
      ["Read the first visit", "#first-visit"],
      ["Common guesses", "#guesses"],
    ],
  },
  r_friend: {
    label: "For a friend",
    title: "How to help someone you're worried about",
    text: "You don't have to be a counselor. There are things you can say, a message you can send, and a plan if it's serious.",
    actions: [["See how to help", "#friends"]],
  },
  r_crisis: {
    label: "Right now",
    title: "Call or text 988.",
    text: "You can reach the 988 Suicide and Crisis Lifeline any time. If you are in immediate danger, call 911. When you're ready, Student Counseling Service is open Monday to Friday, 8 a.m. to 5 p.m. during the school year: 513-529-4634.",
    actions: [
      ["Call or text 988", "tel:988"],
      ["Call 911", "tel:911"],
    ],
  },
};
