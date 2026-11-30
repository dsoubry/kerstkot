(() => {
    if (location.pathname !== '/kerstkot/menu.html') return;

    fetch('https://kerstkot-statistieken.davidsoubry.workers.dev/visit', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            page: location.pathname,
            lang: navigator.language
        }),
        keepalive: true
    }).catch(() => {});
})();
