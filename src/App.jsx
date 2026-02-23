import './App.css'
import { User } from './components/User'
import { User1 } from './components/User1'
import { Usser2 } from './components/Usser2'

export const App = () => {
  return (
    <>
      <div className='banner'>
        <User1 />
      </div>

      <div className='texto'>
        <Usser2 />
      </div>

      <div className='tarjetas'>
        <User imagen="/logo-devlens.svg" nombre="DevLens" description="Quickly inspect page layouts and visualize element boundaries." />
        <User imagen="/logo-style-spy.svg" nombre="StyleSpy" description="Instantly analyze and copy CSS from any webpage element." />
        <User imagen="/logo-speed-boost.svg" nombre="SpeedBoost" description="Optimizes browser resource usage to accelerate page loading." />
        <User imagen="/logo-json-wizard.svg" nombre="JSONWizard" description="Formats, validates, and prettifies JSON responses in-browser." />
        <User imagen="/logo-tab-master-pro.svg" nombre="TabMaster Pro" description="Organizes browser tabs into groups and sessions." />
        <User imagen="/logo-viewport-buddy.svg" nombre="ViewportBuddy" description="Simulates various screen resolutions directly within the browser." />
        <User imagen="/logo-markup-notes.svg" nombre="Markup Notes" description="Enables annotation and notes directly onto webpages for collaborative debugging." />
        <User imagen="/logo-grid-guides.svg" nombre="GridGuides" description="Overlay customizable grids and alignment guides on any webpage." />
        <User imagen="/logo-palette-picker.svg" nombre="Palette Picker" description="Instantly extracts color palettes from any webpage." />
        <User imagen="/logo-link-checker.svg" nombre="LinkChecker" description="Scans and highlights broken links on any page." />
        <User imagen="/logo-dom-snapshot.svg" nombre="DOM Snapshot" description="Capture and export DOM structures quickly." />
        <User imagen="/logo-console-plus.svg" nombre="ConsolePlus" description="Enhanced developer console with advanced filtering and logging." />
      </div>
    </>
  )
}
