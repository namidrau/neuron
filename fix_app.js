import fs from 'fs';

let content = fs.readFileSync('app/page.tsx', 'utf8');

// The replacement of useState etc may have failed if it wasn't matched exactly.
// Let's re-read and replace manually.
if (content.includes("const [showTutorial, setShowTutorial] = useState(false);")) {
  console.log("States already injected!");
} else {
  console.log("Regex failed, injecting states now.");
  const marker = "const [sidebarOpen, setSidebarOpen] = useState(true);";
  const toInject = `
  const [showTutorial, setShowTutorial] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(0);
  const [hideTutorial, setHideTutorial] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('hideTargetDigitsTutorial');
      if (stored === 'true') {
        setHideTutorial(true);
      }
    }
  }, []);

  const handleTargetDigitsClick = (e: React.MouseEvent) => {
    if (!hideTutorial) {
      e.preventDefault();
      setShowTutorial(true);
      setTutorialStep(0);
    }
  };

  const handleTutorialClose = () => {
    setShowTutorial(false);
  };

  const handleTutorialToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setHideTutorial(checked);
    if (typeof window !== 'undefined') {
      localStorage.setItem('hideTargetDigitsTutorial', checked ? 'true' : 'false');
    }
  };
`;
  content = content.replace(marker, marker + "\\n" + toInject);
}

fs.writeFileSync('app/page.tsx', content);
