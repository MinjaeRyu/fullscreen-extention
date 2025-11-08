(function () {
    // If already in fullscreen, exit fullscreen
    if (
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.mozFullScreenElement ||
        document.msFullscreenElement
    ) {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
        return;
    }

    // Enter fullscreen
    var elem = document.documentElement;

    // Use standard API if available
    if (elem.requestFullscreen) {
        elem.requestFullscreen().catch((err) => console.error(err));
    }
    // Webkit (Chrome, Safari older versions)
    else if (elem.webkitRequestFullscreen) {
        elem.webkitRequestFullscreen();
    }
    // Firefox older versions
    else if (elem.mozRequestFullScreen) {
        elem.mozRequestFullScreen();
    }
    // IE/Edge older versions
    else if (elem.msRequestFullscreen) {
        elem.msRequestFullscreen();
    } else {
        console.warn("Fullscreen API is not supported in this browser.");
    }
})();
