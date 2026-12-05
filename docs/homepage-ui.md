# Homepage UI maintenance

The homepage entry point and static content render as server components. Hero animation, commitment/approach tabs, section reveals, FAQs, project galleries, readiness feedback, forms and the solar lab have local client boundaries. React owns interaction state; the homepage has no generic event delegation or DOM class mutation.

## Styling

Standard homepage, FAQ, hero and navbar styling uses Tailwind utilities. The migration removed approximately 595 lines of global component CSS. Shared semantic tokens, typography/reset foundations, focus and selection behavior, scroll offsets, calculator/product styles, marquee keyframes and the sticky commitment sequence remain in core CSS because they still serve other components or specialized animation. Hero class names remain as semantic hooks for its existing GSAP code; their ordinary styles are utilities.

## Reading order

Hero → Solutions → Manufacturing → Industries → service keyword band → Projects → Clients → Approach → Commitments → Solar Lab → About → Team → Updates → FAQ → Readiness enquiry → Newsletter → Contact → Footer.

## Navigation

Five top-level destinations remain: Home, Solutions, Projects, Company and Contact. The consultation CTA is separate. Each grouped destination has a short description. Fine-pointer hover opens disclosures; leaving the group closes after 150 ms. Pointer entry into the panel cancels a scheduled close. Click, touch, Arrow Down, Escape and outside-click behavior remain available. Opacity/transform transitions use Tailwind and are disabled for reduced motion; React's inert and aria state controls accessibility.

## Adding projects

Edit `lib/projects.ts`. Each project has a unique id, title, summary, facts and a nonempty images array. The first image is the cover. Image sources, alternative text and captions belong to that project. Project galleries have no four-image limit inherited from the separate product catalogue.

The confirmed existing application uses greencoldstorage2.png as cover, followed by greencoldstorage1.png and greencoldstorage3.png. These remain labeled illustrative. Add actual project claims and image associations only when verified; no additional projects were invented.

Project image buttons open a local native dialog at the selected image. Previous/next and arrow keys wrap within that project. Thumbnails directly select an image. Escape and Close restore focus; single-image projects omit navigation. Image failure leaves recovery controls available. Native forms retain their normal validation, use local React feedback, and prepare enquiries through the shared contact configuration. Newsletter sign-up continues to explain its current availability rather than pretending to submit to a backend.

## Checks

Run `node --test tests/*.test.mjs`, `pnpm lint`, `pnpm exec tsc --noEmit` and `pnpm build`. `node scripts/check-homepage.mjs` exercises the static export at desktop, tablet and phone widths with an isolated headless browser. The separate solar viewer regression check remains `node scripts/check-solar-viewer.mjs`.
