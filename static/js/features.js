window.addFeatures = () => {
    // Past talks: show each year once
    const heading = [...document.querySelectorAll('#talks-md h4')].find((h) => h.textContent.trim() === 'Past talks');
    if (heading) {
        let last = '';
        [...heading.nextElementSibling.children].forEach((item) => {
            const when = item.querySelector('.when');
            const [month, year] = when.textContent.trim().split(' ');
            when.innerHTML = `<b>${year === last ? '' : year}</b> ${month}`;
            if (year !== last) item.classList.add('new-year');
            last = year;
        });
        heading.nextElementSibling.classList.add('by-year');
    }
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
