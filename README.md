
# BoliHisab AI
### Your Business. Your Voice. Your हिसाब.

BoliHisab AI is a voice-first sales recording prototype designed to help small shopkeepers and street vendors record daily sales easily.

Instead of typing everything, users can speak a sales command, review the details, and save the transaction.

## Problem

Many small business owners record sales using notebooks or memory. Typing into complicated applications can be difficult while serving customers.

## Solution

BoliHisab AI provides a simple voice-first interface that allows users to:

- Record sales using voice commands.
- Enter sales using text as an alternative.
- Review and confirm sales before saving.
- View total recorded sales for the day.
- View previous transactions.

## Example Voice Command

"I sold rice for 500 rupees."

The application identifies the product and amount, displays a confirmation, and saves the sale after the user approves it.

## Technology Stack

- React
- Vite
- JavaScript
- CSS
- Browser Speech Recognition API
- Browser Speech Synthesis API
- Local Storage
- Docker

## Supported Prototype Languages

- English (India)
- Hindi (India)

Additional Indian languages, including Marathi, Telugu, Lambadi, Kannada, Tamil, Gujarati and Bengali, are planned for future development and testing.

## Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/RathodArthi007/bolihisab-ai.git
   ```

2. Open the project folder:

   ```bash
   cd bolihisab-ai
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the application:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in your terminal.

## Run Using Docker

Make sure Docker Desktop is running.

Run:

```bash
docker compose up --build
```

Open:

http://localhost:5173

## Data Storage

This prototype uses browser Local Storage to save sales on the same browser and device.

It does not currently use a cloud database or provide cross-device synchronization.

## Current Limitations

- Voice recognition depends on browser and device support.
- English and Hindi are the currently configured prototype languages.
- Sales data is stored locally in the browser.
- The prototype records sales but does not calculate actual profit.

## Future Improvements

- Support more Indian regional languages.
- Add customer credit and inventory management.
- Add cloud database synchronization.
- Generate daily and monthly business reports.
- Improve voice recognition for regional accents.

## Project Goal

To make everyday business record-keeping simpler and more accessible through voice technology.

---

**BoliHisab AI — Your Business. Your Voice. Your हिसाब.**
