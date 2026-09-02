// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18205-133210
// source=kit_posteit_current/pages/posteit-area/private/myposte/index.shtml
// component=carousel/h-scroll/promotion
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
      class="row row-space slick-h-scroll-item-double-optdevice-fullspace equalize-myp-mixedcard equalize-myp-mixedcard-1"
      aria-labelledby="carousel-heading-02"
    >
      ${items}
    </div>
  `,
  id: 'carousel-h-scroll-promotion',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
