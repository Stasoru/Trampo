// "Dedo" passando na água: a onda nasce do movimento do ponteiro.
export default async (page, s) => {
  const { width, height } = page.viewportSize();
  await page.mouse.move(width * (0.5 + 0.3 * Math.sin(s * 3)), height * (0.5 + 0.12 * Math.cos(s * 4)));
};
