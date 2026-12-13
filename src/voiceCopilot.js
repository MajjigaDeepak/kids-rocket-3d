import { computeMissionMetrics } from './solarSystem.js';

/**
 * Interactive Voice Co-Pilot for kids using Web Speech API + SpeechSynthesis
 * with instant tap/text fallback.
 */
export function createVoiceCopilot({
  planets,
  getCurrentPlanet,
  onSelectMission,
  onLaunch,
  onShowPlanetInfo,
  onDeployRover,
  onSwitchLens,
  onAimTarget,
  spaceStation
}) {
  const micBtn = document.getElementById('btn-mic');
  const voiceDrawer = document.getElementById('voice-drawer');
  const voiceStatus = document.getElementById('voice-status');
  const voiceReply = document.getElementById('voice-reply');
  const voiceTextInput = document.getElementById('voice-text-input');
  const voiceSendBtn = document.getElementById('btn-voice-send');
  const voiceCloseBtn = document.getElementById('btn-voice-close');

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  let listening = false;

  function speak(text) {
    voiceReply.textContent = text;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.98;
      u.pitch = 1.05;
      window.speechSynthesis.speak(u);
    }
  }

  function findPlanetInText(lower) {
    return planets.find(
      (p) => lower.includes(p.id) || lower.includes(p.name.toLowerCase())
    );
  }

  function handleCommand(rawText) {
    const text = (rawText || '').trim();
    if (!text) return;
    const lower = text.toLowerCase();
    voiceStatus.textContent = `You said: "${text}"`;

    const mentionedPlanet = findPlanetInText(lower);

    // 1. Asking about what's on a planet ("what's there in Mars", "tell me about Saturn")
    if (
      mentionedPlanet &&
      (lower.includes('what') ||
        lower.includes('about') ||
        lower.includes('unique') ||
        lower.includes('fact') ||
        lower.includes('teach') ||
        lower.includes('there in') ||
        lower.includes('on '))
    ) {
      onShowPlanetInfo(mentionedPlanet);
      speak(
        `${mentionedPlanet.name}: ${mentionedPlanet.tagline} ${mentionedPlanet.unique}`
      );
      return;
    }

    // 2. Mission / Travel ("I want to go to Mars", "Mission Jupiter", "Launch to Moon")
    if (
      mentionedPlanet &&
      (lower.includes('go') ||
        lower.includes('mission') ||
        lower.includes('fly') ||
        lower.includes('visit') ||
        lower.includes('launch') ||
        lower.includes('travel') ||
        lower.includes('take me'))
    ) {
      const origin = getCurrentPlanet();
      const metrics = computeMissionMetrics(origin, mentionedPlanet);
      onSelectMission(mentionedPlanet);
      const supersonic = lower.includes('supersonic') || lower.includes('boost') || lower.includes('fast');
      speak(
        `Mission ${mentionedPlanet.name} locked! Distance from ${origin.name} is ${metrics.kmFormatted}, which takes ${metrics.regularTime} at regular rocket speed. ${
          supersonic ? 'Engaging supersonic boost now!' : 'Launching now!'
        }`
      );
      onLaunch(supersonic);
      return;
    }

    // Bare planet name
    if (mentionedPlanet) {
      const origin = getCurrentPlanet();
      const metrics = computeMissionMetrics(origin, mentionedPlanet);
      onSelectMission(mentionedPlanet);
      speak(
        `${mentionedPlanet.name} selected! It is ${metrics.kmFormatted} from ${origin.name}. Say "launch" or "what's there in ${mentionedPlanet.name}"!`
      );
      return;
    }

    // 3. Space station
    if (lower.includes('station')) {
      onAimTarget(spaceStation);
      speak('Pointing your rocket toward the Orbital Space Station!');
      return;
    }

    // 4. Land Rover
    if (lower.includes('rover') || lower.includes('drive')) {
      onDeployRover();
      speak('Deploying your 3D Land Rover!');
      return;
    }

    // 5. Camera lens switches
    if (lower.includes('captain') || lower.includes('cockpit') || lower.includes('pilot')) {
      onSwitchLens('captain');
      speak('Switching to Captain Bridge View!');
      return;
    }
    if (lower.includes('solar') || lower.includes('map')) {
      onSwitchLens('solar');
      speak('Switching to full Solar System View!');
      return;
    }
    if (lower.includes('rocket view')) {
      onSwitchLens('rocket');
      speak('Switching to Rocket View!');
      return;
    }

    // 6. Launch / Start / Supersonic
    if (lower.includes('supersonic') || lower.includes('boost')) {
      onLaunch(true);
      speak('Supersonic boost engaged! Avoiding asteroids automatically!');
      return;
    }
    if (lower.includes('launch') || lower.includes('start') || lower.includes('blast off')) {
      onLaunch(false);
      speak('3, 2, 1, Blast off!');
      return;
    }

    speak(
      'Try saying "I want to go to Mars", "What is there in Mars?", "Supersonic boost", or "Deploy rover"!'
    );
  }

  function startListening() {
    voiceDrawer.classList.remove('hidden');
    if (!SpeechRec) {
      voiceStatus.textContent = 'Voice input ready — type or tap a command below!';
      return;
    }
    if (listening && recognition) {
      recognition.stop();
      return;
    }
    recognition = new SpeechRec();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    listening = true;
    micBtn.classList.add('mic-active');
    voiceStatus.textContent = 'Listening... Say e.g. "I want to go to Mars"!';

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      handleCommand(transcript);
    };
    recognition.onerror = () => {
      voiceStatus.textContent = 'Could not hear mic — tap a phrase or type below!';
    };
    recognition.onend = () => {
      listening = false;
      micBtn.classList.remove('mic-active');
    };
    recognition.start();
  }

  micBtn.addEventListener('click', startListening);
  voiceCloseBtn.addEventListener('click', () => voiceDrawer.classList.add('hidden'));
  voiceSendBtn.addEventListener('click', () => {
    handleCommand(voiceTextInput.value);
    voiceTextInput.value = '';
  });
  voiceTextInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      handleCommand(voiceTextInput.value);
      voiceTextInput.value = '';
    }
  });

  document.querySelectorAll('.voice-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      handleCommand(chip.dataset.cmd);
    });
  });

  return { handleCommand, speak };
}
