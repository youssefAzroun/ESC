// top 3 cards by rating on start page //

(async function () {
    const gridEl = document.querySelector(".challenge-grid");
    if (!gridEl) return;

    // 26: show a spinner instead of the static cards while the api loads
    const loaderEl = document.createElement("p");
    loaderEl.className = "loader";
    loaderEl.setAttribute("role", "status");
    loaderEl.innerHTML =
        '<span class="loader-spinner" aria-hidden="true"></span>Loading challenges…';
    gridEl.before(loaderEl);
    gridEl.hidden = true;

    try {
        const data = await getChallenges();
        const list = Array.isArray(data.challenges) ? data.challenges : [];
        const topThree = [...list]
        .sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0))
        .slice(0,3);

        if (topThree.length === 0) return;

        gridEl.innerHTML ="";
        topThree.forEach(function (challenge) {
            gridEl.appendChild(createChallengeCard(challenge));
        });
    } catch (error) {
        console.error("Failed to load top three challenges", error);
    } finally {
        // if the api failed the static cards are shown again
        loaderEl.remove();
        gridEl.hidden = false;
    }
})();