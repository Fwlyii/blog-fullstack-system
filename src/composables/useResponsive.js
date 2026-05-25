import { breakpointsTailwind, useBreakpoints } from '@vueuse/core'

export function useResponsive() {
  const breakpoints = useBreakpoints(breakpointsTailwind)

  return {
    isMobile: breakpoints.smaller('md'),
    isDesktop: breakpoints.greaterOrEqual('lg')
  }
}
