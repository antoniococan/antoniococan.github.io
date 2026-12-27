window.addFeatures = () => {
    // Dated lists: show each year once ("Dec 2026", "Spring 2026" or just "2026")
    document.querySelectorAll('#publications-md ul, #talks-md ul, #teaching-md ul').forEach((list) => {
        const dates = [...list.children].map((item) => {
            const when = item.querySelector('.when');
            const match = when && when.textContent.trim().match(/^(?:(\S+) )?(\d{4})$/);
            return { when, part: (match && match[1]) || '', year: match ? match[2] : '' };
        });
        if (!dates.some((date) => date.year)) return;
        [...list.children].forEach((item, i) => {
            const { when, part, year } = dates[i];
            const isNew = i === 0 || dates[i - 1].year !== year;
            if (when && year) when.innerHTML = `<b>${isNew ? year : ''}</b> ${part}`;
            item.classList.toggle('new-year', isNew);
        });
        list.classList.add('by-year');
    });

    // Technical skills: one tag for each item between commas
    const heading = [...document.querySelectorAll('#home-md h4')].find((h) => h.textContent.trim() === 'Technical skills');
    const skills = heading && heading.nextElementSibling;
    if (skills && skills.tagName === 'P') {
        const tags = skills.textContent.split(',').map((skill) => {
            const tag = document.createElement('span');
            tag.textContent = skill.trim();
            return tag;
        });
        skills.replaceChildren(...tags);
        skills.classList.add('tags');
    }

    // Publications: "arXiv:2612.06146 · PDF" becomes two buttons
    document.querySelectorAll('#publications-md a[href*="arxiv.org/pdf/"]').forEach((pdf) => {
        const text = pdf.previousSibling;
        const match = text && text.nodeType === Node.TEXT_NODE && text.textContent.match(/arXiv:(\S+)\s*·\s*$/);
        if (!match) return;
        const arxiv = document.createElement('a');
        arxiv.href = `https://arxiv.org/abs/${match[1]}`;
        arxiv.textContent = `arXiv:${match[1]}`;
        arxiv.className = 'paper-button';
        pdf.className = 'paper-button';
        text.textContent = text.textContent.slice(0, match.index);
        pdf.before(arxiv);
    });

    // Back to top, on phones
    const top = document.createElement('a');
    top.href = '#page-top';
    top.className = 'to-top';
    top.setAttribute('aria-label', 'Back to top');
    top.innerHTML = '<i class="bi bi-arrow-up" aria-hidden="true"></i>';
    document.body.append(top);
    const update = () => top.classList.toggle('shown', window.scrollY > window.innerHeight * 1.5);
    window.addEventListener('scroll', update, { passive: true });
    update();
};
