# Treatment image prompts

Each treatment page shows a hero image (3:2). Until a custom image exists, the
page falls back to a real clinic photo from Cloudinary.

## How to add an image

1. Generate the image with the prompts below (ChatGPT / DALL·E, landscape 1536×1024).
2. Save it as `src/assets/tratamientos/<treatment-id>.png` (or `.jpg` / `.webp`),
   using the exact file name listed for each treatment.
3. Commit and push. Astro converts it to optimised WebP and also uses it as the
   page's social sharing image (Open Graph) and in the structured data.

The `alt` text is already defined in each treatment's Markdown frontmatter
(`image.alt`); update it if the generated image differs from the description.

## Shared style (prepended to every prompt)

> Photorealistic editorial photograph for a modern, premium dental clinic website
> in Spain. Bright, clean, natural daylight, soft shadows. Color palette: white,
> light grey, soft slate blue and natural skin tones, matching a minimal website
> with dark slate accents. Shallow depth of field, 50mm lens look, high detail.
> Landscape 3:2 composition with calm negative space. No text, no logos, no
> watermarks, no brand names, no visible blood, no needles, no surgical gore.
> People, if any, look natural and relaxed, Mediterranean / Spanish appearance.

## Prompts

| File name | Prompt (add after the shared style) |
|---|---|
| `implantes-dentales-huelva.png` | Close-up of a dental implant model on a clean white surface: a titanium implant screw with an abutment and a natural-looking ceramic crown, next to a realistic dental model of a lower jaw. Soft blue reflections, clinical yet warm. |
| `ortodoncia-invisible-huelva.png` | A smiling young adult woman holding a clear transparent dental aligner between her fingers near her face, in a bright modern dental clinic. Aligner in sharp focus, face softly blurred. |
| `carillas-dentales-huelva.png` | Close-up of a natural, healthy, confident smile of a woman in her thirties with even, natural white teeth (not overly white), soft lip tone, bright background. Focus on teeth, realistic enamel texture. |
| `ortodoncia-huelva.png` | Smiling teenager with discreet ceramic tooth-coloured braces, sitting in a modern dental chair, friendly and relaxed expression. Natural light, clinic softly blurred behind. |
| `blanqueamiento-dental-huelva.png` | Dentist's gloved hand holding a dental shade guide next to a smiling patient's teeth to compare tooth colour, bright clinic setting, focus on the shade guide and the teeth. |
| `protesis-dentales-huelva.png` | Elegant still life of a high-quality complete dental prosthesis (full upper and lower denture) and a ceramic dental bridge on a white tray, dental laboratory aesthetic, soft daylight. |
| `cirugia-oral-huelva.png` | A dentist in teal scrubs pointing at a panoramic dental X-ray on a monitor showing wisdom teeth, explaining it to a calm adult patient, modern clinic, focus on the screen. |
| `endodoncia-huelva.png` | Clean 3D medical illustration of a molar tooth in cross-section showing the pulp chamber and root canals, white and soft blue tones on a light background, educational and non-alarming. |
| `dentista-infantil-huelva.png` | A happy child around 7 years old sitting in a dental chair giving a thumbs up, female dentist in teal scrubs smiling beside them, playful but clean bright clinic. |
| `odontologia-general-huelva.png` | Female dentist in teal scrubs performing a routine dental check-up on a relaxed adult patient in a modern dental chair with a blue upholstery, overhead dental light, calm atmosphere. |

## Tips

- If ChatGPT adds text or logos, ask it to regenerate "without any text".
- Keep the clinic's real team in real photos only; avoid AI faces that could be
  mistaken for the doctors.
- Spanish health advertising rules forbid misleading before/after results:
  avoid "before/after" style compositions.
