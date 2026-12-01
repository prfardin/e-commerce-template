(() => {
    'use strict';

    const MOBILE_BREAKPOINT = 640;
    const isMobile = () => window.innerWidth < MOBILE_BREAKPOINT;

    function setAttributeOptions(element, attribute, options) {
        if (!element) return;
        const value = Object.entries(options)
            .map(([key, val]) => `${key}: ${val}`)
            .join('; ');
        element.setAttribute(attribute, value);
    }

    function updateResponsiveLayout() {
        const mobile = isMobile();

        document.querySelectorAll('[data-responsive-slideshow]').forEach((element) => {
            setAttributeOptions(element, 'uk-slideshow', {
                autoplay: true,
                'autoplay-interval': 3500,
                ratio: '16:7',
                'min-height': mobile ? 270 : 380,
                'max-height': mobile ? 270 : 380,
                velocity: 0.6,
                animation: 'slide'
            });

            const instance = UIkit.getComponent(element, 'slideshow');
            if (instance) {
                instance.$destroy();
                UIkit.slideshow(element);
            }
        });

        document.querySelectorAll('[data-responsive-slider]').forEach((element) => {
            setAttributeOptions(element, 'uk-slider', {
                autoplay: true,
                'autoplay-interval': 3500,
                ...(mobile ? { center: true } : {})
            });
            const instance = UIkit.getComponent(element, 'slider');
            if (instance) {
                instance.$destroy();
                UIkit.slider(element);
            }
        });

        document.querySelectorAll('[data-responsive-slide-item]').forEach((element) => {
            Object.assign(element.style, mobile ? {
                display: 'none'
            } : {
                display: '',
                position: 'absolute',
                zIndex: '1',
                width: '390px',
                left: '-50px',
                top: '30px'
            });
        });

        const brandSlider = document.querySelector('[data-responsive-brand-slider]');
        const brandList = document.querySelector('[data-responsive-brand-list]');

        if (brandSlider) {
            if (mobile) {
                setAttributeOptions(brandSlider, 'uk-slider', {
                    autoplay: true,
                    'autoplay-interval': 2000,
                    draggable: true,
                    center: true
                });
            } else {
                brandSlider.removeAttribute('uk-slider');
            }

            const instance = UIkit.getComponent(brandSlider, 'slider');
            if (instance) {
                instance.$destroy();
                if (mobile) UIkit.slider(brandSlider);
            }
        }

        if (brandList) brandList.classList.toggle('uk-slider-items', mobile);
    }

    function initActiveItemSlider(selector, randomRange) {
        const util = UIkit.util;
        const items = util.$$(selector + ' li');
        if (!items.length) return;

        util.on(items, 'mouseenter', (event) => {
            util.removeClass(items, 'tm-active');
            event.currentTarget.classList.add('tm-active');
        });

        util.on(selector, 'beforeitemshow', (event, item) => {
            const min = item.index + 1;
            const max = item.index + 1 + randomRange;
            const randomIndex = Math.floor(Math.random() * (max - min + 1)) + min;
            const index = util.getIndex('previous', items, randomIndex);

            util.removeClass(items, 'tm-active');
            if (items[index]) items[index].classList.add('tm-active');
        });
    }

    function initReadMore() {
        const checkbox = document.querySelector('#readMore');
        const content = document.querySelector('[data-read-more-content]');
        const label = document.querySelector('[data-read-more-label]');
        const icon = document.querySelector('[data-read-more-icon]');
        if (!checkbox || !content) return;

        const update = () => {
            const expanded = checkbox.checked;
            content.classList.toggle('uk-hidden', !expanded);
            if (label) label.textContent = expanded ? 'مشاهده کمتر' : 'بیشتر بخوانید';
            if (icon) {
                icon.setAttribute('uk-icon', `icon: ${expanded ? 'angle-up' : 'angle-down'}`);
                UIkit.icon(icon);
            }
        };

        checkbox.addEventListener('change', update);
        update();
    }


    function init() {
        updateResponsiveLayout();
        window.addEventListener('resize', updateResponsiveLayout, { passive: true });

        initActiveItemSlider('.tm-slider-top-sales', 3);
        initActiveItemSlider('.tm-slider-new-arrivals', 5);
        initActiveItemSlider('.tm-slider-history', 3);

        initReadMore();
        UIkit.update(document.body);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();
