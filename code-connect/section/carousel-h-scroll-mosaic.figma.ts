// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18205-133590
// source=kit_posteit_current/pages/posteit/home.shtml
// component=carousel/h-scroll/mosaic
import figma from 'figma'

const instance = figma.selectedInstance
const items = instance.getSlot('Items')

const breakpoint = instance.getEnum('breakpoint', {
  xs: '',
  sm: '',
})

export default {
  example: figma.code`
    <div class="row slick-h-scroll-items equalize-group equalize-group-4 equalize-forced">
      ${items}
    </div>
  `,
  id: 'carousel-h-scroll-mosaic',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
