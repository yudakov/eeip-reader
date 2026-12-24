// Кнопка полноэкранного режима eeip.online
(function () {
	let d = document;
	let on = (el, ev, h) => el.addEventListener(ev, h);
	let $ = (sel, par) => (par || d).querySelector(sel);
	let ce = (tag, args) => {
		let el = d.createElement(tag);
		if (args) {
			for (let key in args) {
				el[key] = args[key];
			}
		}
		return el;
	};

	let init = () => {
		let menu = $('div[class^="methodist_menu_root__"]');
		if (!menu) {
			setTimeout(init, 50);
			return;
		}

		let btnClass = $('button', menu).className;

		let btn = ce('button', {
			className: btnClass,
			title: 'Полный экран',
			innerHTML:
				'<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" class="bi bi-fullscreen" viewBox="0 0 16 16">' +
				'<path d="M1.5 1a.5.5 0 0 0-.5.5v4a.5.5 0 0 1-1 0v-4A1.5 1.5 0 0 1 1.5 0h4a.5.5 0 0 1 0 1zM10 .5a.5.5 0 0 1 .5-.5h4A1.5 1.5 0 0 1 16 1.5v4a.5.5 0 0 1-1 0v-4a.5.5 0 0 0-.5-.5h-4a.5.5 0 0 1-.5-.5M.5 10a.5.5 0 0 1 .5.5v4a.5.5 0 0 0 .5.5h4a.5.5 0 0 1 0 1h-4A1.5 1.5 0 0 1 0 14.5v-4a.5.5 0 0 1 .5-.5m15 0a.5.5 0 0 1 .5.5v4a1.5 1.5 0 0 1-1.5 1.5h-4a.5.5 0 0 1 0-1h4a.5.5 0 0 0 .5-.5v-4a.5.5 0 0 1 .5-.5"></path>' +
				'</svg>',
		});

		let place = ce('div');
		place.style.position = 'relative';
		place.appendChild(btn);
		
		menu.appendChild(place);

		on(place, 'click', (ev) => {
			if (d.fullscreenElement) d.exitFullscreen();
			else d.documentElement.requestFullscreen();
		});
	};

	if (d.fullscreenEnabled) {
		init();

		let prev = window.location.href;
		new MutationObserver(() => {
			let cur = window.location.href;
			if (cur !== prev) {
				prev = cur;
				let fs = d.fullscreenElement;
				if (fs)
					fs.scrollTo(0, 0);
			}
		}).observe(d.body, {
			subtree: true,
			childList: true,
		});
	}
})();
