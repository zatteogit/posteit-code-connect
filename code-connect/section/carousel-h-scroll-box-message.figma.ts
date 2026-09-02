// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18205-132347
// source=kit_posteit_current/pages/posteit-area/private/myposte/index.shtml
// component=carousel/h-scroll/box-message
import figma from 'figma'

const instance = figma.selectedInstance
const items = instance.getSlot('Items')

// Il breakpoint cambia misure, clipping e quantità visibile, non il markup.
const breakpoint = instance.getEnum('breakpoint', {
  xs: '',
  sm: '',
  md: '',
  lg: '',
})

export default {
  example: figma.code`
    <div
      class="row row-space slick-h-scroll-item-double equalize-wrap equalize-forced"
      aria-labelledby="carousel-heading-01"
    >
      ${items}
    </div>
  `,
  id: 'carousel-h-scroll-box-message',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
