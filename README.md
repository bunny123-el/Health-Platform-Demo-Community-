
  # Health Platform Demo (Community)

  This is a code bundle for Health Platform Demo (Community). The original project is available at https://www.figma.com/design/t3HSlH5p4zBPNebPSEPRfo/Health-Platform-Demo--Community-.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## Google Maps Integration

  The Nearby Hospitals feature includes Google Maps integration for real-time hospital location display.

  ### Setup Instructions

  1. **Get a Google Maps API Key**:
     - Go to the [Google Cloud Console](https://console.cloud.google.com/)
     - Create a new project or select an existing one
     - Enable the following APIs:
       - Maps JavaScript API
       - Places API (optional, for enhanced location search)
       - Directions API (optional, for routing)

  2. **Add API Key to Environment**:
     - Copy `.env.example` to `.env`
     - Add your API key: `VITE_GOOGLE_MAPS_API_KEY=your_actual_api_key_here`

  3. **Restart Development Server**:
     - Stop the dev server (Ctrl+C)
     - Run `npm run dev` again

  ### Features

  - **Real-time Map Display**: Interactive Google Maps with hospital markers
  - **Geolocation**: Automatic detection of user's current location
  - **Hospital Markers**: Clickable markers with hospital information
  - **Directions Integration**: Get turn-by-turn directions to hospitals
  - **Disease-based Filtering**: Filter hospitals by medical specialty

  ### Without API Key

  If no API key is provided, the app will show a setup guide and continue to work with mock data and a placeholder map interface.
  