// Old Time Fiddle Practice Generator - Main App Logic

// Global state
let tunesData = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadTunesData();
    setupEventListeners();
});

// Load tunes from JSON
async function loadTunesData() {
    try {
        const response = await fetch('tunes.json');
        tunesData = await response.json();
    } catch (error) {
        console.error('Error loading tunes:', error);
        // Fallback inline data
        tunesData = getFallbackData();
    }
}

// Fallback data if JSON fails to load
function getFallbackData() {
    return {
        tunes: [
            { name: "Arkansas Traveler", difficulty: "beginner", key: "D", type: "reel" },
            { name: "Soldier's Joy", difficulty: "beginner", key: "D", type: "reel" },
            { name: "Old Joe Clark", difficulty: "beginner", key: "A", type: "breakdown" },
            { name: "Forked Deer", difficulty: "intermediate", key: "D", type: "breakdown" },
            { name: "Leather Britches", difficulty: "advanced", key: "D", type: "tune" }
        ],
        techniqueDrills: {
            beginner: ["Basic bowing practice", "Finger placement drills"],
            intermediate: ["Bow control exercises", "Double stops practice"],
            advanced: ["Bowing variations", "Improvisation"]
        }
    };
}

// Setup event listeners
function setupEventListeners() {
    document.getElementById('generateBtn').addEventListener('click', generatePracticePlan);
    document.getElementById('newPlanBtn').addEventListener('click', resetForm);
    document.getElementById('printBtn').addEventListener('click', printPlan);
}

// Generate practice plan
function generatePracticePlan() {
    const skillLevel = document.getElementById('skillLevel').value;
    const practiceTime = parseInt(document.getElementById('practiceTime').value);
    const tuning = document.getElementById('tuning').value;
    
    // Get selected focus areas
    const focusAreas = [];
    document.querySelectorAll('.checkbox-group input:checked').forEach(cb => {
        focusAreas.push(cb.value);
    });

    // Build the timeline
    const timeline = buildTimeline(skillLevel, practiceTime, focusAreas);
    
    // Get tune suggestions
    const suggestedTunes = getTuneSuggestions(skillLevel, tuning, 3);
    
    // Render the plan
    renderPlan(skillLevel, practiceTime, tuning, timeline, suggestedTunes);
    
    // Show results
    document.getElementById('inputSection').classList.add('hidden');
    document.getElementById('resultSection').classList.remove('hidden');
}

// Build timeline based on inputs
function buildTimeline(skillLevel, practiceTime, focusAreas) {
    const timeline = [];
    let remainingTime = practiceTime;
    
    // Warm up always first
    timeline.push({
        time: Math.min(5, Math.floor(practiceTime * 0.15)),
        title: "🎻 Warm Up",
        description: "Gentle scales and bowing exercises to get fingers moving"
    });
    remainingTime -= timeline[0].time;
    
    // Technique drills
    if (focusAreas.includes('technique') && remainingTime > 0) {
        const techTime = Math.max(5, Math.floor(remainingTime * 0.25));
        timeline.push({
            time: techTime,
            title: "🔧 Technique Drills",
            description: getTechniqueDrill(skillLevel)
        });
        remainingTime -= techTime;
    }
    
    // Repertoire building
    if (focusAreas.includes('repertoire') && remainingTime > 0) {
        const repTime = Math.max(10, Math.floor(remainingTime * 0.4));
        timeline.push({
            time: repTime,
            title: "🎵 Repertoire Practice",
            description: "Work on tunes you're learning — focus on expression and accuracy"
        });
        remainingTime -= repTime;
    }
    
    // Rhythm training
    if (focusAreas.includes('rhythm') && remainingTime > 0) {
        const rhythmTime = Math.max(5, Math.floor(remainingTime * 0.3));
        timeline.push({
            time: rhythmTime,
            title: "🥁 Rhythm Training",
            description: "Practice with a metronome or clap along to build solid timing"
        });
        remainingTime -= rhythmTime;
    }
    
    // Improvisation
    if (focusAreas.includes('improvisation') && remainingTime > 0) {
        timeline.push({
            time: remainingTime,
            title: "✨ Improvisation",
            description: "Try making up variations on a familiar tune"
        });
    }
    
    // Cool down
    if (practiceTime >= 30) {
        timeline.push({
            time: 5,
            title: "🌅 Cool Down",
            description: "Slow, easy playing to wind down"
        });
    }
    
    return timeline;
}

// Get technique drill based on skill
function getTechniqueDrill(skillLevel) {
    const drills = tunesData?.techniqueDrills?.[skillLevel] || {
        beginner: ["Basic bowing practice", "Scale exercises"],
        intermediate: ["Bow control", "Double stops"],
        advanced: ["Advanced bowing", "Improvisation"]
    };
    
    if (Array.isArray(drills)) {
        return drills[Math.floor(Math.random() * drills.length)];
    }
    return drills[Math.floor(Math.random() * drills.length)];
}

// Get tune suggestions
function getTuneSuggestions(skillLevel, tuning, count) {
    const allTunes = tunesData?.tunes || [];
    
    // Filter by skill level and tuning compatibility
    let filtered = allTunes.filter(tune => {
        const skillMatch = tune.difficulty === skillLevel || 
            (skillLevel === 'intermediate' && tune.difficulty === 'beginner');
        return skillMatch;
    });
    
    // If not enough, add from other difficulties
    if (filtered.length < count) {
        const others = allTunes.filter(t => !filtered.includes(t));
        filtered = [...filtered, ...others].slice(0, count);
    }
    
    // Shuffle and return
    return shuffleArray(filtered).slice(0, count);
}

// Shuffle array (Fisher-Yates)
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Render the plan
function renderPlan(skillLevel, practiceTime, tuning, timeline, tunes) {
    // Update meta info
    const skillLabels = { beginner: '🌱 Beginner', intermediate: '📈 Intermediate', advanced: '🔥 Advanced' };
    document.getElementById('displaySkill').textContent = skillLabels[skillLevel];
    document.getElementById('displayTime').textContent = `⏱️ ${practiceTime} min`;
    document.getElementById('displayTuning').textContent = `🎻 ${tuning}`;
    
    // Render timeline
    const timelineEl = document.getElementById('planTimeline');
    timelineEl.innerHTML = timeline.map(item => `
        <div class="plan-item">
            <div class="plan-time">${item.time} min</div>
            <div class="plan-content">
                <h4>${item.title}</h4>
                <p>${item.description}</p>
            </div>
        </div>
    `).join('');
    
    // Render tune suggestions
    const tuneListEl = document.getElementById('tuneList');
    tuneListEl.innerHTML = tunes.map(tune => `
        <div class="tune-card">
            <div>
                <div class="tune-name">${tune.name}</div>
                <div class="tune-key">Key of ${tune.key} • ${tune.type || 'tune'}</div>
            </div>
            <div class="tune-details">
                <span class="tune-difficulty ${tune.difficulty}">${tune.difficulty}</span>
            </div>
        </div>
    `).join('');
    
    // Show/hide premium upsell based on random chance (simulating tier)
    const premiumUpsell = document.getElementById('premiumUpsell');
    if (Math.random() > 0.5) {
        premiumUpsell.style.display = 'block';
    } else {
        premiumUpsell.style.display = 'none';
    }
}

// Reset form to create new plan
function resetForm() {
    document.getElementById('resultSection').classList.add('hidden');
    document.getElementById('inputSection').classList.remove('hidden');
}

// Print plan
function printPlan() {
    window.print();
}
