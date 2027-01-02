// Полноэкранный режим eeip.online
(function () {
	let d = document;
	let on = (el, ev, h) => el.addEventListener(ev, h);
	let $ = (sel, par) => (par || d).querySelector(sel);
	let $$ = (sel, par) => (par || d).querySelectorAll(sel);

	let element = (tag, args) => {
		let el = d.createElement(tag);
		if (args) {
			for (let key in args) {
				let value = args[key];
				if (key == 'childNodes') { // Дочерние узлы
					for (let i = 0, l = value.length; i < l; ++i)
						el.appendChild(value[i]);
				} else if (key == 'style') { // Стили
					for (let k in value) el.style[k] = value[k];
				} else if (key.indexOf('on') == 0) { // События
					let evnt = key.substr(2);
					on(el, evnt, (e) => value.call(el, e));
				} else { // Свойства
					el[key] = value;
				}
			}
		}
		return el;
	};

	let toggleFullscreen = () => {
		if (d.fullscreenElement) d.exitFullscreen();
		else d.documentElement.requestFullscreen();
	};

	let done = false;
	
	let fs_id = 'toggle_fullscreen';
		
	let init = () => {
		let menu = $('div[class^="methodist_menu_root__"]');
		if (!menu) {
			setTimeout(init, 50);
			return;
		}

		let button = $('div#' + fs_id);
		if (button) {
			return;
		}
		
		let btnClass = $('button', menu).className;

		button = element('div', {
			id: fs_id,
			childNodes: [
				element('button', {
					className: btnClass,
					title: 'Полный экран (F11)',
					innerHTML:
						'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">' +
						'<path d="M1.5 1a.5.5 0 0 0-.5.5v4a.5.5 0 0 1-1 0v-4A1.5 1.5 0 0 1 1.5 0h4a.5.5 0 0 1 0 1zM10 .5a.5.5 0 0 1 .5-.5h4A1.5 1.5 0 0 1 16 1.5v4a.5.5 0 0 1-1 0v-4a.5.5 0 0 0-.5-.5h-4a.5.5 0 0 1-.5-.5M.5 10a.5.5 0 0 1 .5.5v4a.5.5 0 0 0 .5.5h4a.5.5 0 0 1 0 1h-4A1.5 1.5 0 0 1 0 14.5v-4a.5.5 0 0 1 .5-.5m15 0a.5.5 0 0 1 .5.5v4a1.5 1.5 0 0 1-1.5 1.5h-4a.5.5 0 0 1 0-1h4a.5.5 0 0 0 .5-.5v-4a.5.5 0 0 1 .5-.5"></path>' +
						'</svg>',
				}),
			],
			onclick: toggleFullscreen
		});

		menu.appendChild(button);
		done = true;
	};

	function classifyDisciplines() {
			let disciplines = $$("div[class^='DisciplinesItem_root__']");
			for(let discipline of disciplines) {
				let deadline = $("span[class^='DisciplinesItem_deadline__']", discipline);
				let hasDeadline = deadline && deadline.textContent.length > 10;

				let classes = discipline.classList;
				classes.add((hasDeadline ? "has" : "no") + "-deadline");
				classes.remove((!hasDeadline ? "has" : "no") + "-deadline");
			}
	}
	
	function pageChanged() {
		let path = location.pathname.substr(1);
		if (path === "education") {
			classifyDisciplines();
		}
	}
	
	if (d.fullscreenEnabled) {
		init();

		on(d, 'keydown', (e) => {
			if (e.key === 'F11') {
				// Без этого escape не работает
				e.preventDefault();
				toggleFullscreen();
			}
		});

		let prev = location.href;
		pageChanged();
		
		new MutationObserver(() => {
			// Переход по history API
			let cur = location.href;
			if (cur !== prev) {
				prev = cur;
				let fs = d.fullscreenElement;
				if (fs) fs.scrollTo(0, 0);
				pageChanged();
			}

			// Пересоздание DOM
			if (done && !$('div#' + fs_id)) {
				done = false;
				init();
			}
		}).observe(d.body, {
			subtree: true,
			childList: true,
		});
	}
})();
