// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18205-135334
// source=kit_posteit_current/pages/posteit/home.shtml
// component=carousel/h-scroll/news
import figma from 'figma'

const instance = figma.selectedInstance
const items = instance.getSlot('Items')

const breakpoint = instance.getEnum('breakpoint', {
  xs: '',
  sm: '',
  md: '',
  lg: '',
})

export default {
  example: figma.code`
    <div
      class="row slick-h-scroll-items equalize-group equalize-group-3"
      data-slick='{"regionLabel":"Etichetta accessibile del carosello"}'
    >
      ${items}
    </div>
  `,
  id: 'carousel-h-scroll-news',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
