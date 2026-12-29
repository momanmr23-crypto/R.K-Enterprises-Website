(function () {
    var key = 'rk_cookie_consent';
    var bar = document.getElementById('rkCookieBar');

    if (!bar) {
        return;
    }

    function read() {
        try {
            return localStorage.getItem(key);
        } catch (error) {
            return null;
        }
    }

    var stored = read();
    if (stored) {
        gtag('consent', 'update', {
            'ad_storage': stored,
            'ad_user_data': stored,
            'ad_personalization': stored,
            'analytics_storage': stored
        });
    } else {
        bar.style.display = 'block';
    }

    window.rkSetConsent = function (value) {
        try {
            localStorage.setItem(key, value);
        } catch (error) {
        }
        gtag('consent', 'update', {
            'ad_storage': value,
            'ad_user_data': value,
            'ad_personalization': value,
            'analytics_storage': value
        });
        bar.style.display = 'none';
    };

    window.rkOpenCookieBar = function () {
        bar.style.display = 'block';
    };
})();
