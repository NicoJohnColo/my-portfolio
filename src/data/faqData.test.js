import { findAnswer, getAnswerById, FAQ_ITEMS, QUICK_REPLIES } from './faqData';

describe('NICO-BOT Knowledge Base matching', () => {
  test('answers OJT availability and schedule questions accurately', () => {
    const res = findAnswer('Are you available for a 500-hour OJT internship in January 2027?');
    expect(res.text).toMatch(/500-hour OJT/i);
    expect(res.text).toMatch(/January 2027/i);
    expect(res.text).toMatch(/6:00 AM–5:00 PM PHT/i);
  });

  test('answers specific project questions by name across all 13 portfolio projects', () => {
    expect(findAnswer('Tell me about Vocaboo metrics and Japan presentation').text).toMatch(
      /96\.0% lesson completion.*DE5016/is
    );
    expect(findAnswer('How does EventRegister QR check-in work?').text).toMatch(
      /HMAC-SHA256.*ER1\.<ticketCode>\.<hmac16>/is
    );
    expect(findAnswer('What is ChromaProof?').text).toMatch(/OKLCH.*WCAG.*APCA/is);
    expect(findAnswer('Tell me about ContextSwitch extension').text).toMatch(/Manifest V3/i);
    expect(findAnswer('What did you use in BookBud?').text).toMatch(/Kotlin Android.*Stripe/is);
    expect(findAnswer('How did CIT MedConnect+ handle double booking?').text).toMatch(/HTTP 409/i);
    expect(findAnswer('Tell me about Mactan Newtown 360° Figma challenge').text).toMatch(
      /Modern Coastal Light/i
    );
    expect(findAnswer('What did you build with ServiceNow and Ocean Haven?').text).toMatch(
      /GlideAJAX.*ReceiVo/is
    );
    expect(findAnswer('What is Wildcat Wayfinder or OpenCodeHub?').text).toMatch(
      /Wildcat Wayfinder.*OpenCodeHub/is
    );
  });

  test('answers behavioral, hardest bug, conferences, languages, and certificates questions', () => {
    expect(findAnswer('What is the hardest bug you solved?').text).toMatch(/HikariCP/i);
    expect(findAnswer('Why do you do both UI/UX and coding?').text).toMatch(/Figma/i);
    expect(findAnswer('What spoken languages do you know like Cebuano or Masbateño?').text).toMatch(
      /English, Tagalog, Cebuano, and Masbateño/i
    );
    expect(findAnswer('What conferences like DevFest or TekCon did you attend?').text).toMatch(
      /ICDTE 2026.*GDG Cebu DevFest 2025/is
    );
    expect(findAnswer('What AWS and PMI certifications do you have?').text).toMatch(
      /AWS Serverless Demonstrated.*CPMAI/is
    );
  });

  test('keeps quick replies and FAQ entries valid and returns fallback on empty/unknown queries', () => {
    expect(FAQ_ITEMS.length).toBeGreaterThanOrEqual(8);
    expect(QUICK_REPLIES.length).toBeGreaterThanOrEqual(5);
    expect(getAnswerById('vocaboo').text).toMatch(/ICDTE 2026/);
    expect(findAnswer('').text).toMatch(/didn't find an exact match/i);
    expect(findAnswer('xyzzy plugh qwerty').text).toMatch(/didn't find an exact match/i);
  });
});
