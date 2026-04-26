(function () {
    const comingSoonText = 'COMING SOON';
    const comingSoonContainer = document.getElementById('comingSoonLetters');
    const teamTrack = document.getElementById('teamTrack');

    if (comingSoonContainer) {
        comingSoonContainer.innerHTML = '';

        const words = comingSoonText.split(' ');
        let charIndex = 0;

        words.forEach((word, wordIdx) => {
            const wordDiv = document.createElement('div');
            wordDiv.className = 'word-group';

            for (let charIdx = 0; charIdx < word.length; charIdx += 1) {
                const character = word[charIdx];
                const span = document.createElement('span');
                span.className = 'letter';
                span.textContent = character;
                span.style.setProperty('--i', charIndex);
                wordDiv.appendChild(span);
                charIndex += 1;
            }

            comingSoonContainer.appendChild(wordDiv);
        });
    }

    if (!teamTrack) {
        return;
    }

    const teamMembers = [
        { name: 'Abdulkader Al-Shanbour', role: 'Web developer', image: 'assets/Abdulkader.jpg' },
        { name: 'Riad Al-khateeb', role: 'Backend developer', image: 'assets/riad.jpg' },
        { name: 'Imad Al-Nosairat', role: 'Backend developer', image: 'assets/imad.jpg' },
        { name: 'Basel Refaee', role: 'Mobile developer', image: 'assets/basel.jpg' },
        { name: 'Hazem Jamous', role: 'Mobile developer', image: 'assets/hazem.jpg' }
    ];

    const renderCard = (member) => `
        <article class="team-card">
            <img class="team-photo" src="${member.image}" alt="${member.name}">
            <div class="team-name">${member.name}</div>
            <div class="team-role">${member.role}</div>
        </article>
    `;

    const cardsMarkup = teamMembers.map(renderCard).join('');
    teamTrack.innerHTML = `
        <div class="team-group">${cardsMarkup}</div>
        <div class="team-group" aria-hidden="true">${cardsMarkup}</div>
    `;
})();