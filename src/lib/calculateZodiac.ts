export function calculateZodiac(answers: string[]) {
  const zodiac = [
    "Aries",
    "Taurus",
    "Gemini",
    "Cancer",
    "Leo",
    "Virgo",
    "Libra",
    "Scorpio",
    "Sagittarius",
    "Capricorn",
    "Aquarius",
    "Pisces",
  ];
  const randomIndex = Math.floor(Math.random() * zodiac.length);
  return zodiac[randomIndex];
}
