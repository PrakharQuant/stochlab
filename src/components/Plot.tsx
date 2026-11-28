import PlotlyModule from 'plotly.js-dist-min'
import createPlotlyComponentModule from 'react-plotly.js/factory'
import type { PlotParams } from 'react-plotly.js'

const Plotly = (PlotlyModule as any).default ?? PlotlyModule
const factoryFn =
  typeof createPlotlyComponentModule === 'function'
    ? createPlotlyComponentModule
    : (createPlotlyComponentModule as any).default

if (typeof factoryFn !== 'function') {
  throw new Error('react-plotly.js/factory did not export a function')
}

const PlotlyComponent = factoryFn(Plotly)

export default function Plot(props: PlotParams) {
  const { style, layout, useResizeHandler, ...rest } = props
  return (
    <div className="w-full min-w-0 overflow-hidden">
      <PlotlyComponent
        {...rest}
        useResizeHandler={useResizeHandler ?? true}
        style={{ width: '100%', height: '100%', ...style }}
        layout={{
          autosize: true,
          ...(layout || {}),
        }}
      />
    </div>
  )
}
